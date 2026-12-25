---
number: 6.5
title: Start-up costs // and buying a business
subtitle: What one price pays for, and what it costs to open the doors
bear: balloons
---

## What else did he buy? (hook)

```screen
[left 44]
image toy-store 4:3 ;; A bear standing in the middle of an old toy store with a pencil and a notepad, counting what is on the shelves
[right]
# Hugo pays $500,000 for a toy store
table What he can count | Worth
- @c Cash in the bank | $10,000
- @r Money customers owe | 24,000
- @t Toys | 100,000
- @e Shelves and equipment | 150,000
- (total) @s Total | $284,000
```

Hugo has just bought a toy store, and he paid $500,000 for it. So he walks around with a notepad, and he counts what he got. [c] There's $10,000 in the bank. [r] A few customers owe the store $24,000. [t] There are $100,000 of toys, [e] and $150,000 of shelves and equipment. [s] That's $284,000. So what did he pay the other $216,000 for? [title] In this video, we'll find it, and we'll see how he gets it back. Then we'll watch his sister open a store from nothing, and that has rules of its own.

## Pour the price in (pour)

```screen
# Goodwill gets whatever is left
bridge h=470 lines=2 $
- @p (start) Price | 500000
- @c Cash // [q:Class I] | -10000
- @r Receivables // [q:Class III] | -24000
- @t Inventory // [q:Class IV] | -100000
- @e Equipment // [q:Class V] | -150000
- @l List, covenant // [q:Class VI] | -96000
- @g (total) green Goodwill // [q:Class VII] | 120000
```

[p] Picture the $500,000 as water in a jug, and a row of buckets, one for each kind of asset. You pour in a fixed order, and a bucket takes only as much as those assets are worth. [c] The first bucket is cash. [r] {Class II|Class two} would be securities that trade on a market, but the store hasn't got any. So next, it's receivables, [t] then inventory, [e] and then everything else that you'd put your hands on, like equipment, or a building. Now come the things that you can't touch. [l] The store has a customer list that's worth $60,000. And the seller signed a covenant not to compete, so she can't open another toy store down the street. That's worth $36,000. [g] Every bucket is full, and there's still $120,000 in the jug. That goes in the last one, goodwill. It's called the residual method, because goodwill is what's left over. And each of those numbers is Hugo's basis. What the seller paid for any of it doesn't matter to him.

## Fifteen years (amortize)

```screen
# It all comes back over 15 years
stack @all max=216000 What Hugo cannot touch: $216,000
- @a gray 60000 $60,000 ;; Customer list
- @b gray 36000 $36,000 ;; Covenant
- @g green 120000 $120,000 ;; Goodwill
eq @m $216,000 ÷ 180 months | @m2 **= $1,200 a month**
note @cov The covenant lasts 3 years ;; @cov2! It still takes 15, like the rest
```

And there's his $216,000. [all] It's everything that he can't touch. [a] A list, [b] a promise, [g] and goodwill. They're called Section 197 intangibles, and they all get the same treatment. [m] You amortize them, straight-line, over 15 years. That's 180 months, [m2] so it's $1,200 a month, starting with the month that he buys the store. If he buys it in July, he deducts 6 months this year, and that's $7,200. Here's where people slip. [cov] The seller's promise is only good for 3 years. So does Hugo write it off over 3? [pause 1] [cov2] No. It came with the business, so it takes 15 years, too. And notice that goodwill is in there. In FAR, a public company never amortizes goodwill. On a tax return, you do.

## A store that isn't open yet (kinds)

```screen
# Two kinds of cost before the doors open
timeline 0..12 pad=70
- @jan 0 January
- @op 3 ^ April 1: open
- 12 December
- @pre span gray 0..3 Getting ready
- @post span green 3..12 Ordinary expenses
buckets
- @org Organizational ;; Creating the company
  - @o1 A lawyer, for the LLC agreement
  - @o2 The state's filing fee
- @st Start-up ;; Getting ready to open
  - @s1 Market research
  - @s2 Training, and ads for the opening
```

Now his sister, Wren. She doesn't buy a store. She and a friend start one. [jan] She spends the winter getting ready, [op] and on April 1, she opens the doors. [post] After that, wages and ads are ordinary expenses. [pre] But before that, there's no business yet, so she can't just deduct them. They fall into two kinds. [org] Organizational costs create the company itself. [o1] That's the lawyer who writes the agreement for their LLC, [o2] and the fee that she pays to the state. [st] Start-up costs get the store ready. [s1] She pays for market research. [s2] She trains the people who'll work there, and she runs some ads for the opening. Don't add the two together. Each kind goes through the same rule on its own.

## Five thousand dollars, or less (rule)

```screen
# Over $50,000, the $5,000 shrinks
svg h=420
<path class="gr" d="M200 330H1640" />
<path data-at="flat" data-fx="draw" d="M200 90H750" fill="none" stroke="var(--text)" stroke-width="7" pathLength="1000" style="stroke-dasharray:1000 1000" />
<path data-at="slope" data-fx="draw" d="M750 90L1300 330" fill="none" stroke="var(--green)" stroke-width="7" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g data-at="flat" data-fx="fade"><text x="180" y="103" text-anchor="end">$5,000</text><text x="200" y="48" class="ax">What you can deduct in the first year</text></g>
<text x="180" y="343" text-anchor="end">$0</text>
<text x="200" y="386">$45,000</text>
<text data-at="slope" data-fx="fade" x="750" y="386" text-anchor="middle">$50,000</text>
<text data-at="gone" data-fx="fade" x="1300" y="386" text-anchor="middle">$55,000</text>
<text x="1640" y="386" text-anchor="end" class="ax">Total cost</text>
text @rest The rest is spread over **180 months**, from the month she opens
```

Here's the rule. [flat] In the year that the business begins, you can deduct up to $5,000 of each kind. [rest] The rest gets spread over 180 months, starting with the month that it opens. So $5,000 now, and a little every month. But that $5,000 is meant for small businesses. [slope] Once the total goes over $50,000, it shrinks, a dollar for every dollar. [gone] At $55,000, it's gone. Then you spread all of it, and you deduct nothing up front.

## You try Wren's first year (try)

```screen
# What can Wren deduct this year?
[left 60]
table tight Wren's store | Amount
- @a Organizational costs | $8,600
- @b Start-up costs | $51,800
- @c Opens | April 1
[right]
countdown
--- @done
# Each kind goes through on its own
table tight | Organizational | Start-up
- @t1 Total cost | @o1 $8,600 | @s1 $51,800
- @t2 Deduct now | @o2 5,000 | @s2 3,200
- @t3 Left to spread | @o3 $3,600 | @s3 $48,600
- @t4 Each month | @o4 $20 | @s4 $270
- @t5 April to December | @o5 180 | @s5 2,430
- (total) @t6 This year | @o6 $5,180 | @s6 $5,630
```

So here are Wren's numbers. [a] She has $8,600 of organizational costs, [b] and $51,800 of start-up costs. [c] The store opens on April 1. What can she deduct this year, for each kind? [stop] Stop the video here, and work it out. [pause 8] [done] Take them one at a time. [t1] The organizational costs [o1] are $8,600. [t2] That's nowhere near $50,000, [o2] so she gets the full $5,000. [t3] That leaves [o3] $3,600, [t4] and over 180 months, [o4] it's $20 a month. [t5] She's open for 9 months, [o5] so that's $180. [t6] All together, [o6] it's $5,180. Now the start-up costs. [s1] $51,800 is $1,800 over the line, [s2] so her $5,000 comes down to $3,200. [s3] She has $48,600 left, [s4] and that's $270 a month. [s5] 9 months of it is $2,430. [s6] So she deducts $5,630. If you'd put the two together, you'd be over $55,000, and she'd have lost the $5,000 completely.

## Two that follow their own rules (others)

```screen
# Borrowing and selling shares are different
table Wren also pays | What happens to it
- @l $7,200 to get a 5-year loan | @l2 $120 a month, over the loan
- @p She pays the loan off early | @p2 Deduct what's left
- @b A broker, to sell shares in the store | @b2 Never deducted
```

There are two more costs that may turn up in the same list, and they don't belong with the others. [l] Wren pays $7,200 in fees to get a 5-year loan. [l2] Those get spread over the loan, not over 180 months, so it's $120 a month. [p] And if she pays the loan off early, [p2] she deducts whatever is left that year. [b] Then say that she pays a broker to find investors, and sell them a share of the store. [b2] That's never deducted. It isn't organizational, and it isn't start-up. The exam likes to slip it in with the legal fees.

## All of it on one screen (recap)

```screen
# What happens to each cost?
recap
- @r1 One price for a business | @r1b In order, with goodwill last
- @r2 List, covenant, goodwill | @r2b Over 15 years
- @r3 Organizational, start-up | @r3b Up to $5,000 each, then 180 months
- @r4 Over $50,000 | @r4b The $5,000 shrinks
- @r5 Loan fees | @r5b Over the life of the loan
```

So here's all of it. [r1] When one price buys a whole business, [r1b] fill the classes in order, and goodwill gets the rest. [r2] The things that you can't touch [r2b] come back over 15 years, even if a covenant is shorter. [r3] Before a new business opens, [r3b] each kind of cost gets its own $5,000, and the rest goes over 180 months. [r4] Over $50,000, [r4b] that $5,000 shrinks. [r5] And loan fees [r5b] go with the loan.

## Your turn (question)

Here's one from the book. A bakery is about to open, and it has both kinds of costs. The question only asks about one of them. Watch the month that it opens. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A smaller deduction now, and four months more
[left 54]
table Start-up: $53,600 | Amount
- @a $5,000, less $3,600 | $1,400
- @b Each month: $52,200 ÷ 180 | $290
- @c September to December | 1,160
- (total) @d $1,400 + $1,160 | $2,560
[right]
answers
- @x1 $1,400 ;; Leaves out the four months
- @ok $2,560
- @x2 $4,880 ;; Takes a full year
- @x3 $6,080 ;; Never shrinks the $5,000
```

The start-up costs are $53,600. That's $3,600 over $50,000, [a] so the bakery can only deduct $1,400 now. [b] That leaves $52,200, and over 180 months, it's $290 a month. It opened on September 1, [c] so it gets 4 months this year, or $1,160. [d] Add the two, [ok] and it's $2,560. [x1] $1,400 stops halfway, and leaves out the 4 months. [x2] $4,880 takes all 12 months, but the bakery wasn't open yet. [x3] And $6,080 takes the full $5,000. What about the $3,000 of legal fees? Those are organizational. They have their own $5,000, so they don't touch this answer.

## Where to go next (outro)

So when you see one big number, ask what's inside it, and then ask how each part comes back. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on organizational, start-up, and loan costs. [next] In the next video, we'll take a year of gains and losses, and cancel them out until there's one number left. [date] See you there.
