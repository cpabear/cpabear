---
number: 12.2
title: Form 1065: page 1 // or Schedule K
subtitle: One total, and a list of everything else
bear: books
links: General Partnership: the chapter, its practice questions, and a simulation
---

## A cost that nobody deducted (hook)

```screen
[left 44]
image food-bank 4:3 ;; Two bears in garden aprons handing a giant check to a volunteer in front of a food bank, with boxes of vegetables beside them
[right]
# Is the deduction lost?
table Cub Partners in 2026 |
- @a Gift to the food bank | $6,000
- @b On page 1 of its return | $0
- @c Tax that Cub pays | $0
```

Cub Partners is a garden center, with two equal partners, Hazel and Felix. [a] This year, it gave $6,000 to a food bank. The money's gone, and it's a real gift. [b] But on page 1 of Cub's tax return, where the deductions are, you won't find it. [c] And at the end, the return says that Cub owes nothing at all. So did they lose the deduction? And what's the return for, if there's no tax on it? [title] In this video, we'll take Cub's whole year, and deal it out, line by line, to the place where each number belongs.

## Where the numbers go (path)

```screen
# The return passes everything on
svg h=310
<trail y="172" stops="p1 160, k 610, k1 1060, own 1510" />
<g data-at="p1"><icon name="file-text" x="160" y="60" size="80" /><text x="160" y="242" text-anchor="middle" font-weight="500">Page 1</text><text x="160" y="290" text-anchor="middle" class="ax">One total</text></g>
<g data-at="k"><icon name="list" x="610" y="60" size="80" /><text x="610" y="242" text-anchor="middle" font-weight="500">Schedule K</text><text x="610" y="290" text-anchor="middle" class="ax">Every item for Cub</text></g>
<g data-at="k1"><icon name="split" x="1060" y="60" size="80" /><text x="1060" y="242" text-anchor="middle" font-weight="500">Schedule K-1</text><text x="1060" y="290" text-anchor="middle" class="ax">Each partner's share</text></g>
<g data-at="own"><icon name="user" x="1510" y="60" size="80" /><text x="1510" y="242" text-anchor="middle" font-weight="500">Form 1040</text><text x="1510" y="290" text-anchor="middle" class="ax">The partner's return</text></g>
text @due Due **March 15**, a month before the partners' own returns
```

A partnership files Form 1065, but it usually pays no federal income tax. The partners do. So the return's whole job is to pass things on. [p1] Page 1 takes the everyday business, and nets it into one number, called ordinary business income. [k] Schedule K has that number, and everything that didn't go into it. [k1] Then each partner gets a Schedule K-1, with a share of every item, [own] and puts those on a return of their own. [due] That's why it's due early. A partnership with a calendar year files by March 15, so the partners get their K-1s in time. If it needs longer, it can ask for six more months.

## One gain, two partners (why)

```screen
# Why not net everything into one number?
stack max=12000 Cub sells some stock for a $12,000 long-term gain
- @hz gray 6000 $6,000 ;; Hazel's share
- @fx green 6000 $6,000 ;; Felix's share
buckets
- @h1 Hazel has a $6,000 loss of her own ;; @h2 Nothing left to tax
- @f1 Felix has nothing to net it with ;; @f2 Pays tax on $6,000
text @test ==@test+0.4 Could two partners treat it differently?== Then it stays separate.
```

So why doesn't Cub just put everything on page 1? Here's why. Cub sold some stock that it held as an investment, and it has a long-term gain of $12,000. [hz] Half of that goes to Hazel, [fx] and half goes to Felix. [h1] Hazel had a bad year in the market, with a $6,000 capital loss of her own. She nets the two, [h2] and there's nothing left to tax. [f1] Felix has nothing to net it with, [f2] so he pays tax on his $6,000, at the rate for a long-term gain. If Cub had mixed that gain into its ordinary income, neither one of them could do that. [test] So here's the test, for every line. Could two partners treat this differently on their own returns? If they could, it's separately stated, on Schedule K. If they can't, it goes on page 1.

## The lines that look alike (pairs)

```screen
# Some items look alike, and land in different places
table | Page 1 | Schedule K
- @d Depreciation | @d1 Regular, and bonus | @d2 Section 179
- @s Gain on old equipment | @s1 Up to the depreciation taken | @s2 Above the original cost
- @m Meals with customers | @m1 Half | @m2 Half, as nondeductible
note @no Nobody can deduct a fine, or a ticket to a game ;; Report it on Schedule K, so each partner's basis goes down
```

Most lines are easy. Sales, wages, and the rent on the shop are the same for everybody, so they go on page 1. But the exam likes the ones that look alike. [d] Take depreciation. [d1] Regular depreciation goes on page 1, and so does bonus depreciation, because no partner has a limit on it. [d2] But Section 179 does have limits, and each partner has to check them again. So that one's separate. [s] Or say that Cub sells an old truck at a gain. [s1] The gain up to the depreciation it took is ordinary income, on page 1. [s2] Anything above the original cost is Section 1231 gain, and partners net that on their own. [m] With meals, [m1] half is a deduction, [m2] and the other half is nobody's. [no] The same goes for a fine, or tickets to a game. No partner can deduct those, so they aren't on page 1, and they aren't passed on as deductions. Schedule K lists them as nondeductible expenses, because they still bring down each partner's basis.

## Cub's whole year (try)

```screen
# What is Cub's ordinary business income?
[left 50]
doc Cub's 2026
- @l1 Sales | 400,000
- @l2 Cost of goods sold | 160,000
- @l3 Wages | 70,000
- @l4 Felix's pay, a set amount | 50,000
- @l5 Bonus depreciation | 36,000
- @l6 Meals with customers | 8,000
[right]
doc The rest of it
- @r1 Interest on savings | 2,000
- @r2 Long-term capital gain | 12,000
- @r3 Section 179 expense | 20,000
- @r4 Gift to the food bank | 6,000
- @r5 Fine paid to the state | 3,000
- @r6 Cash paid out to the partners | 30,000
[full]
countdown
```

Now here's Cub's whole year. [l1] It had sales, [l2] cost of goods sold, [l3] and wages. [l4] It paid Felix a set amount to run the shop, no matter how the year went. That's called a guaranteed payment, and the partnership deducts it. [l5] It took bonus depreciation, [l6] and it bought some meals. [r1] It earned interest, [r2] and it had that gain. [r3] It elected Section 179 on a small tractor. [r4] There's the gift, [r5] a fine, [r6] and $30,000 of cash that Hazel and Felix split. Only some of this goes on page 1. So what's Cub's ordinary business income? [stop] Stop the video here, and work it out. [pause 8]

## Dealing it out (deal)

```screen
# Page 1 nets down to $80,000
table tight | Amount | Page 1 | Schedule K
- @a Sales | 400,000 | @a1 $400,000 |
- @b Cost of goods sold | 160,000 | @b1 (160,000) |
- @c Wages | 70,000 | @c1 (70,000) |
- @d Felix's guaranteed payment | 50,000 | @d1 (50,000) | @d2 $50,000
- @e Bonus depreciation | 36,000 | @e1 (36,000) |
- @f Meals, half | 8,000 | @f1 (4,000) | @f2 4,000
- (total) @g Ordinary business income | | @g1 $80,000 |
--- @rest
# The other six all go to Schedule K
table tight | Schedule K | Why it is there
- @h Interest | 2,000 | Portfolio income
- @i Long-term capital gain | 12,000 | Partners net it with their own
- @j Section 179 | 20,000 | Each partner has a limit
- @k Gift to the food bank | 6,000 | Each partner has a limit
- @l Fine | 3,000 | Nobody can deduct it
- @n Cash to the partners | 30,000 | It isn't an expense
```

Let's deal it out. [a] Sales are the same for everybody, [a1] so they go on page 1. [b] So does the cost of what they sold, [b1] [c] and the wages. [c1] [d] Felix's guaranteed payment is a deduction on page 1, [d1] and it goes on Schedule K, too, [d2] because Felix has to report it as income. [e] Bonus depreciation, [e1] page 1. [f] And the meals get split. [f1] $4,000 is a deduction, [f2] and $4,000 is nondeductible. [g] That leaves [g1] $80,000. [rest] Everything else goes to Schedule K. [h] Interest is what the tax law calls portfolio income, even when it's from the business's own savings account. [i] The gain, you've seen. [j] Section 179 has a dollar limit and an income limit, and each partner checks them again. [k] And there's the gift. A partnership doesn't get a charitable deduction. Its partners do, and each one has a limit that depends on income. [l] Nobody can deduct the fine. [n] And the $30,000 isn't an expense at all. The partners were just taking out their own money.

## Ways to miss it (wrong)

```screen
# If you got something else
table If you got | You probably
- @x1 $130,000 | Left out what Cub paid Felix
- @x2 $74,000 | Deducted the gift
- @x3 $60,000 | Deducted the Section 179 expense
- @x4 $50,000 | Deducted the cash to the partners
```

If you got something else, find it here. [x1] $130,000 leaves out Felix's pay. It goes on Schedule K, but page 1 still deducts it. [x2] $74,000 deducts the gift, [x3] and $60,000 deducts the Section 179 expense. Those are real deductions, just not here. [x4] And $50,000 deducts the cash that they took out. That's never a deduction, for anybody.

## What each partner gets (k1)

```screen
# Schedule K splits into two K-1s
table tight | Schedule K | Hazel | Felix
- @o Ordinary business income | $80,000 | @o1 $40,000 | $40,000
- @gp Guaranteed payment | 50,000 | @gp1 | 50,000
- @in Interest | 2,000 | @in1 1,000 | 1,000
- Long-term capital gain | 12,000 | 6,000 | 6,000
- Section 179 | 20,000 | 10,000 | 10,000
- (hl@gift) @ch Gift to the food bank | 6,000 | @ch1 3,000 | 3,000
- @nd Nondeductible expenses | 7,000 | @nd1 3,500 | 3,500
- @di Distributions | 30,000 | 15,000 | 15,000
```

Now Schedule K turns into two K-1s. [o] Hazel and Felix are equal partners, [o1] so each of them gets half of the $80,000. They pay tax on it, no matter how much cash they took out. [gp] The guaranteed payment is [gp1] all Felix's. [in] Then the rest splits down the middle, [in1] line by line, and each one keeps its own name. [ch] And here's that gift. [ch1] [gift] Each of them gets $3,000 of it, to deduct under their own limits. So nobody lost the deduction. It just went home with the partners. [nd] The nondeductible expenses are the $4,000 of meals and the $3,000 fine, [nd1] and they bring down each partner's basis. [di] So do the distributions.

## Three questions for any line (recap)

```screen
# Three ways to Schedule K, and one to page 1
flow
- @f1 Is it an income or expense item? | No > @f1b Distribution
- @f2 Is it a cost that nobody can deduct? | Yes > @f2b Nondeductible
- @f3 Could two partners treat it differently? | Yes > @f3b Separately stated
- @f4 (end) Page 1
```

So for any line, ask three questions. [f1] Is it even an income or expense item? If the partners just took out cash, [f1b] it's a distribution. [f2] Is it a cost that nobody can deduct? A fine, or the other half of the meals, [f2b] goes on Schedule K as nondeductible. [f3] And could two partners treat it differently? Then [f3b] it's separately stated. [f4] Whatever's left goes on page 1.

## Your turn (question)

Now you try one from the book. Kodiak Partners has four items, and only one of them belongs on page 1. Two of them are about new equipment, so read those closely. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one is the same for every partner
[left 52]
table Kodiak's item | On a partner's return
- @a Gain on the land | Nets with others like it
- @b Interest | Portfolio income
- @c Section 179 | Limits apply again
- (hl@ok) @d Bonus depreciation | Nothing to check
[right]
answers
- @x1 Gain on sale of land used in... ;; Section 1231 gain
- @x2 Interest earned on the partnership's... ;; Portfolio income
- @x3 Section 179 expense on equipment... ;; A limit for each partner
- @ok Bonus depreciation on equipment... ;; The same for everybody
```

Ask the third question about each one. Could two partners treat it differently? [a] The land was used in the business for five years, so it's a Section 1231 gain. [x1] Each partner nets that with their own, so it's separate. [b] The interest came from the business's own bank account, and that doesn't matter. [x2] It's still portfolio income. [c] Now the two about equipment. Section 179 has limits, [x3] and each partner has to apply them again. [d] But bonus depreciation doesn't. Every partner gets it the same way, [ok] so it goes on page 1, along with the regular depreciation.

## Where to go next (outro)

So page 1 has whatever's the same for everybody, and Schedule K has the rest. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort a whole trial balance. [next] In the next video, we'll go back to Felix. He gets $50,000 from Cub, even in a year when it loses money, and we'll see what that does to his taxes, and to Hazel's. [date] See you there.
