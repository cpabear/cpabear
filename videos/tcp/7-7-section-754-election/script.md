---
number: 7.7
title: The buyer's side: // the Section 754 election
subtitle: Why Cole is taxed on something he already paid for
bear: scale
links: Partnerships: the chapter, a simulation, and practice questions
---

## Cole's first K-1 (hook)

```screen
# Why is this on Cole's K-1?
[left 44]
image partnership-basis-stepup 1:1 w=430
[right]
doc Schedule K-1 ;; Den Partners
- Partner | Cole
- Share of profit | 20%
- (hl@k+1) @k Ordinary income | $40,000
[full]
text @paid He already paid Faye for this income
```

In the last video, Cole bought Faye's 20% of Den Partners, a design studio. Part of the price was for a stack of bills that the clients hadn't paid yet. A few months later, the clients pay. Then Cole gets his first K-1, [k] and it says that he has $40,000 of ordinary income from those bills. [paid] But he already paid Faye for them. It's like buying a $40 gift card, using it, and being told that the $40 is income. [title] In this video, we'll see why that happens, the election that fixes it, and the time when you get the same treatment whether you want it or not.

## Two numbers for one buyer (gap)

```screen
# Cole's two numbers do not match
svg h=590
<g data-at="p" data-fx="fade"><column x="230" y="196" width="340" height="294" class="gray" /></g><g data-at="p"><text x="195" y="340" text-anchor="end">Cash</text><text class="ax" x="195" y="384" text-anchor="end">$140,000</text></g>
<g data-at="pl" data-fx="fade"><column x="230" y="70" width="340" height="120" class="gray" /></g><g data-at="pl"><text x="195" y="120" text-anchor="end">Debt</text><text class="ax" x="195" y="164" text-anchor="end">$60,000</text></g>
<g data-at="pl"><text x="400" y="544" text-anchor="middle" font-weight="500">What Cole paid</text><text class="ax" x="400" y="588" text-anchor="middle">$200,000</text></g>
<g data-at="i" data-fx="fade"><column x="930" y="322" width="340" height="168" class="gray" /></g>
<g data-at="i"><text x="1100" y="544" text-anchor="middle" font-weight="500">His share of Den's basis</text><text class="ax" x="1100" y="588" text-anchor="middle">$80,000</text></g>
<g data-at="g" data-fx="fade"><path d="M620 70H1270" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 10" fill="none" /></g>
<g data-at="f!" data-fx="fade"><column x="930" y="76" width="340" height="240" class="green" /></g>
<g data-at="g"><text x="1310" y="196" font-weight="500">$120,000 gap</text></g><g data-at="f!"><text class="ax" x="1310" y="240">The election fills it</text></g>
<path d="M190 492H1310" stroke="var(--text)" stroke-width="3" />
```

Every partner has two numbers. One is his outside basis. [p] Cole paid $140,000 in cash, [pl] and he took over Faye's $60,000 share of the bank loan, so his is $200,000. The other one is his share of the inside basis. That's the partnership's own basis in the things that it owns. [i] For Den, it adds up to $400,000, so 20% is $80,000, and nobody changed it when Faye sold. [g] There's a gap of $120,000, and that gap's the whole problem. When Den sells something, the gain is measured from the short column. Cole paid for the tall one. [f] A Section 754 election fills in the gap.

## Fill it, one asset at a time (fill)

```screen
# The adjustment goes where the gain is
table Cole's 20% | Den's basis | Value | Adjustment
- @a1 Cash | $20,000 | $20,000 | 0
- @a2 Unpaid bills | 0 | 40,000 | @a2b! $40,000
- @a3 Equipment | 10,000 | 20,000 | @a3b! 10,000
- @a4 Land | 50,000 | 120,000 | @a4b! 70,000
- (total) @a5 All of it | $80,000 | $200,000 | @a5b! $120,000
```

So where does the $120,000 go? It can't just float over the whole company. You hand it out, one asset at a time, to match the gain that Cole paid for. [a1] There's no gain in the cash. [a2] His share of the bills has a basis of zero, and it's worth $40,000, [a2b] so $40,000 goes there. [a3] The equipment [a3b] gets $10,000. [a4] And the land [a4b] gets $70,000. [a5] That adds up to [a5b] the $120,000. If you watched the last video, you've seen these three numbers. They were Faye's gain. She paid tax on it when she sold, and now Cole gets basis for it.

## What it does for him (does)

```screen
# With the election, the bills are not income to Cole
table When the clients pay | No election | With the election
- @b1 Cole's share of the income | $40,000 | $40,000
- @b2 His adjustment for the bills | 0 | @b2b! (40,000)
- (total) @b3 Taxed this year | $40,000 | @b3b! ==@b3b+0.6 $0==
--- @slow
# Some of the adjustment works slowly
[left 68]
table Cole's adjustment | When it helps him
- @v1 Unpaid bills, $40,000 | When the clients pay
- @v2 Equipment, $10,000 | As extra depreciation
- @v3 Land, $70,000 | When Den sells the land
[right]
image scorp-basis-waterfall 1:1 w=360
--- @n
# Without the election, he gets it back late
table The $40,000 of bills | When | Kind of income
- @n1 Taxed to Cole | This year | @n1b Ordinary
- @n2 Comes back, as less gain | When he sells his interest | @n2b Probably capital
```

Go back to that K-1. [b1] The clients pay, and Cole's share is $40,000 either way. [b2] Without an election, there's nothing to take off, [b3] and he's taxed on all of it. [b2b] With the election, he takes off his own $40,000, [b3b] and he's taxed on nothing. [slow] [v1] So the bills help him right away. [v2] The equipment's slower, because he gets another $10,000 of depreciation over time. [v3] And if Den sells the land for what it's worth today, his gain is zero, because he already has basis for all of it. [n] Now to be fair, Cole isn't robbed without the election. [n1] He's taxed on the $40,000 this year, but that raises his outside basis, [n2] so he gets it back when he sells his interest. That could be twenty years from now. And he pays [n1b] at ordinary rates today, while what he gets back [n2b] is probably capital.

## Who gets it (who)

```screen
# One election covers two kinds of events
table | The adjustment is for
- @w1 Somebody buys or inherits an interest | @w1b ==@w1b+0.6 Only the new partner==
- @w2 A partner takes property out | @w2b Every partner who stays
--- @el
# The partnership decides, and it is hard to undo
cards h=180
- @e1 ![basis-two-way-tanks] :file-pen-line: Den decides ;; Cole cannot make the election himself
- @e2 ![one-van] :calendar-range: It keeps going ;; Every later sale, death, and distribution
- @e3 ![mailbox] :lock: It stays on ;; Until the IRS agrees to end it
text @e4 So he should ask ==@e4+1.5 before he agrees on a price==
```

Who else gets this? Nobody. [w1] When somebody buys an interest, or inherits one, [w1b] the adjustment belongs only to that new partner. The other partners keep the basis they had. [w2] We've already seen the other half of this election, when Nadia and Ivan took land home. [w2b] That one changes the property that's left, so it's for everybody who stays. [el] And here's the catch. [e1] Cole can't make this election. Only Den can, on its own tax return. [e2] Once it's made, it covers every sale, every death, and every distribution after that. [e3] It doesn't stop until the IRS says that it can. [e4] So Cole should ask for it before he agrees on a price. After that, the other partners don't have much reason to do him a favor.

## Does the sale end the partnership? (end)

```screen
# A sale does not end the partnership
timeline 0..12
- @s1 span gray 0..12 Den's tax year goes on
- @s2 6 ^ Cole buys 20% ;; June 30
text @s3 Older books: a sale of 50% or more ended it. ==@s3+3 Not anymore.==
```

One quick thing before we go on. [s1] When Faye sold to Cole, nothing stopped for Den. [s2] It keeps its tax year, its depreciation, and its elections. [s3] Some older books say that if half of a partnership is sold within a year, the partnership ends for tax. Congress got rid of that rule. Today, even a sale of 70% doesn't end it, as long as somebody carries on the business in a partnership.

## When it is a loss (loss)

```screen
# It works backward when the property has lost value
[left 70]
table Seth buys 10% of Birch Partners | Birch | Seth's 10%
- @l1 Inside basis | $900,000 | @l1b $90,000
- @l2 Value, and what he pays | (600,000) | @l2b (60,000)
- (total) @l3 Built-in loss | $300,000 | $30,000
text @l3b! Seth's adjustment is ==@l3b+0.6 ($30,000)==
[right]
image partners 1:1 w=340
--- @must
# Does the buyer get an adjustment?
flow
- @m1 Is there a Section 754 election? | Yes > Up or down | No
- @m2 Is there a big built-in loss? ;; More than $250,000 | No > No adjustment
- @m3 (end) Down, and nobody gets to choose
small @m4 Or when the buyer alone would take on a loss of more than $250,000
```

So far, the election's been good news. Now turn it around. Birch Partners bought land at the top of the market. [l1] Its property has a basis of $900,000, [l2] and it's worth $600,000. Seth buys 10%, and Birch has no debt. [l1b] His share of the basis is $90,000, [l2b] and he pays $60,000. [l3] So what's his adjustment? [pause 3] [l3b] It's $30,000 down. Otherwise, he could deduct a loss that happened before he got there. [must] And here's the part that surprises people. [m1] Suppose that Birch never made an election. You'd think there's no adjustment. [m2] But when the partnership's basis is more than $250,000 above the value of its property, [m3] the adjustment's required. Birch is $300,000 above, so Seth's basis comes down. There's a second test, too. [m4] It's also required if the buyer alone would be handed a loss of more than $250,000.

## The whole thing (recap)

```screen
# What does the buyer get?
[left 66]
recap
- @r1 Outside basis | @r1b Cash, plus his share of the debt
- @r2 Share of inside basis | @r2b Did not change in the sale
- @r3 The adjustment | @r3b The first one less the second
- @r4 When | @r4b With an election, or a big loss
- @r5 For whom | @r5b Only the buyer
[right]
image two-partners 1:1 w=360
```

Here's the whole thing. [r1] Find what the buyer paid, [r1b] with his share of the debt. [r2] Find his share of the inside basis, [r2b] which the sale didn't change. [r3] The adjustment is [r3b] the first one minus the second, up or down. [r4] He gets it [r4b] when there's an election, or when there's a built-in loss of more than $250,000. [r5] And it's [r5b] only his.

## One from the book (question)

Now one from the book. Read the first sentence twice, and then look at the two totals before you decide that it doesn't matter. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A big loss makes the adjustment required
[left 54]
text @a1 $1,500,000 - $1,100,000 = $400,000
text @a3 Over $250,000, so it has to be made
table Pat, at 25% | Amount
- @a4 What he paid | $275,000
- @a5 25% of $1,500,000 | (375,000)
- (total) @a6 Adjustment | ($100,000)
[right]
answers
- @ok ($100,000)
- @x1 ($400,000) ;; The whole partnership's loss
- @x2 $0 ;; No election, but a big loss
- @x3 $100,000 ;; The wrong direction
```

There's no election. So first, ask if there has to be an adjustment anyway. [a1] The basis is $1,500,000, and the value's $1,100,000, so that's a loss of $400,000. [a3] It's over $250,000, so yes. [a4] Pat paid $275,000, and there's no debt. [a5] A quarter of the inside basis is $375,000. [a6] [ok] So it's negative $100,000. [x1] $400,000 is everybody's loss, and Pat only gets a share. [x2] Zero is the trap in that first sentence. [x3] And positive $100,000 would give Pat more basis for property that's gone down.

## Where to go next (outro)

If you ever buy into a partnership, ask about this before you sign. [links] There's a simulation on cpabear.com where you work out both sides of one sale, the seller's hot assets and the buyer's adjustment. It's free, and so is the chapter. [next] In the next video, you're the reviewer again. You'll have a partner's K-1 in one hand, and a draft of the basis schedule in the other, and they don't agree. [date] See you there.
