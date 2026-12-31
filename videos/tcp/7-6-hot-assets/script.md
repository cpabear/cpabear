---
number: 7.6
title: Selling a partnership interest: // the gain and the hot assets
subtitle: More gain than the check says, and not all of it capital
bear: coffee
links: Partnerships: the chapter, a simulation, and practice questions
---

## A sale for almost nothing (hook)

```screen
# Commissioner v. Tufts, 1983
[left 66]
stack max=1851.5 What the apartments were worth in 1972
- @v gray 1400 $1,400,000, at most
stack max=1851.5 What the partnership owed on them
- @m green 1851.5 $1,851,500
text @p The partners got up to $250 each, for their expenses
[right]
image scorp-basis-waterfall 1:1 w=370
```

In 1972, a group of partners sold their shares of a partnership that owned an apartment complex in Texas. [v] The building was worth no more than $1,400,000. [m] The partnership had borrowed $1,851,500 to build it, and it couldn't make the payments. So the buyer took over the mortgage, [p] and he agreed to cover up to $250 of each partner's expenses. They said that the sale was a loss. The IRS said that it was a gain, and a big one, of almost $400,000. [title] In this video, we'll see how you can get almost no cash and still have a gain, and why part of a gain like that can be ordinary income.

## The whole argument (case)

```screen
# They disagreed about one number
table The sale in 1972 | The partners | The IRS
- @j1 What was realized | $1,400,000 | @j1b $1,851,500
- @j2 Basis in the property | (1,455,740) | @j2b (1,455,740)
- (total) @j3 Gain or loss | ($55,740) | @j3b ==@j3b+0.6 $395,760==
text @j4 The Supreme Court: count the whole debt
```

Here's the whole argument. [j1] The partners counted what the building was worth. [j2] Take away its basis, [j3] and that's a loss of $55,740. [j1b] The IRS counted the mortgage that the buyer took over, all of it. [j2b] The basis is the same, [j3b] and now there's a gain of $395,760. It went to the Supreme Court, and in 1983 the IRS won. [j4] When somebody takes over your debt, you count the whole debt. It doesn't matter what the property's worth.

## What did she get? (got)

```screen
# Getting rid of a debt is part of the price
[left 40]
image handover 1:1 w=430
[right]
table Faye sells her 20% | Amount
- @c Cash from Cole | $140,000
- @d! 20% of the $300,000 bank loan | 60,000
- (total) @t! What she realizes | ==@t+0.6 $200,000==
```

Now let's use that on an ordinary sale. Faye owns 20% of Den Partners, a design studio. She's selling all of it to Cole. [c] He pays her $140,000 in cash. So is that what she gets for it? [pause 2] In REG, a partner's share of the debt went into her basis. When she leaves, it comes back out. [d] Den owes the bank $300,000, so Faye's share is $60,000, and now that's Cole's problem. [t] She got $200,000.

## Her whole gain (gain)

```screen
# The debt is in both numbers, so count it in both
[left 68]
table The sale | Amount
- @a What she realizes | $200,000
- @b Her outside basis | (80,000)
- (total) @g Her gain | $120,000
note @n The usual mistake ;; Cash of $140,000 less $80,000 is a gain of $60,000, and that is too low
[right]
image partnership-basis-stepup 1:1 w=360
```

[a] Start with the $200,000. [b] Her outside basis on the day of the sale is $80,000, and that already has her year's income in it, up to that day. It has her $60,000 of debt in it, too. [g] So her gain is $120,000. [n] If you use only the cash, you get $60,000, and that's half of the real gain. The debt's already in her basis, so it has to be in the price, too.

## Why some of it is hot (hot)

```screen
# What would be ordinary income if Den sold it?
svg h=430
<building x="0" y="0" width="1640" height="320" />
<text x="820" y="136" text-anchor="middle" font-weight="500">Den Partners</text>
<g data-at="in" data-fx="fade"><icon name="banknote" x="190" y="186" size="100" /><text x="190" y="374" text-anchor="middle" font-weight="500">Cash</text></g>
<g data-at="in" data-fx="fade"><icon name="receipt" x="610" y="186" size="100" /></g><g data-at="h1!"><icon name="receipt" x="610" y="186" size="100" class="green" /></g><g data-at="in" data-fx="fade"><text x="610" y="374" text-anchor="middle" font-weight="500">Unpaid bills</text></g><g data-at="u"><text class="ax" x="610" y="420" text-anchor="middle">$200,000</text></g>
<g data-at="in" data-fx="fade"><icon name="printer" x="1030" y="186" size="100" /></g><g data-at="h2!"><icon name="printer" x="1030" y="186" size="100" class="green" /></g><g data-at="in" data-fx="fade"><text x="1030" y="374" text-anchor="middle" font-weight="500">Equipment</text></g><g data-at="h2"><text class="ax" x="1030" y="420" text-anchor="middle">Recapture only</text></g>
<g data-at="in" data-fx="fade"><icon name="trees" x="1460" y="186" size="100" /><text x="1460" y="374" text-anchor="middle" font-weight="500">Land</text></g>
text @st If Faye stayed, her share of the bills would be ==@pull ordinary income==
text @h3 Inventory is hot, too, all of it
```

Now, a partnership interest is a capital asset. So is all $120,000 a capital gain? [in] Think about what's inside. Den uses the cash method, so when it finishes a job and sends a bill, it doesn't report any income until the client pays. [u] Right now, there's $200,000 of work that's been done and billed, and nobody's paid tax on it. [st] If Faye stayed, her share would be ordinary income. If she could sell her interest and call it a capital gain, she'd turn her paycheck into a capital gain. So the tax law looks inside, [pull] and it pulls out what would be ordinary if Den sold everything. We call those the hot assets, and there are three kinds. [h1] Unpaid bills are the first. The formal name is unrealized receivables. [h2] The second is recapture, on equipment that's been depreciated. [h3] And the third is inventory, all of it, even if it's gone down in value. Den doesn't have any.

## Cut them out first (cut)

```screen
# Look inside Den, and take 20% of each gain
table Den Partners | Basis | Value | Gain | Faye's 20%
- @r1 Cash | $100,000 | $100,000 | 0 | 0
- @r2 Unpaid bills | 0 | 200,000 | $200,000 | @r2b! $40,000
- @r3 Equipment | 50,000 | 100,000 | 50,000 | @r3b! 10,000
- @r4 Land | 250,000 | 600,000 | 350,000 | @r4b! 70,000
- (total) @r5 All of it | $400,000 | $1,000,000 | $600,000 | @r5b! $120,000
--- @bar
# The hot part comes out of the gain first
[left 68]
stack max=120 Faye's gain, $120,000
- @s1 green 50 $50,000 ;; Unpaid bills and equipment
- @s3 gray 70 $70,000 ;; Land
table Faye reports | Amount
- @o1 Ordinary income | $50,000
- @o2 Capital gain | 70,000
- (total) @o3 Her gain | $120,000
[right]
image basis-two-way-tanks 1:1 w=360
```

So look inside. [r1] The cash has no gain in it. [r2] The bills have a basis of zero, so all $200,000 is gain. [r2b] Faye's 20% is $40,000. [r3] The equipment has $50,000 of gain. Den bought it for more than it's worth today, so all of that gain is recapture, [r3b] and her share's $10,000. [r4] The land has $350,000, [r4b] and her share's $70,000, but land isn't hot. [r5] And when you add up her share, [r5b] there's the same $120,000. [bar] Here's her whole gain in one bar. Cut the hot part out first. [s1] $40,000 for the bills and $10,000 for the equipment make $50,000. [s3] What's left is $70,000, and that's all from the land. [o1] So she has $50,000 of ordinary income, [o2] and $70,000 of capital gain. [o3] The sale didn't get any bigger. We only split it.

## Even in a loss (loss)

```screen
# A loss on the sale does not cool them off
table Faye's basis is | $80,000 | $230,000
- @q1 What she realizes | $200,000 | $200,000
- @q2 Her gain or loss | 120,000 | @q2b (30,000)
- @q3 Ordinary income | 50,000 | @q3b! 50,000
- @q4 Capital gain or loss | 70,000 | @q4b! ==@q4b+0.5 (80,000)==
small @q5 A capital loss covers capital gains, and then $3,000 of other income a year
```

What if she loses money on the sale? Say that she bought in a few years ago, at a high price, so her basis is $230,000. [q1] She still gets $200,000. [q2] [q2b] So she's down $30,000. Is there any ordinary income? [pause 3] There is. [q3] The hot assets inside of Den didn't change, [q3b] so that's still $50,000. Now what has to happen for everything to come out at a loss of $30,000? [q4] [q4b] She needs a capital loss of $80,000. It's a bad trade. [q5] The $50,000 is taxed at full rates this year. The capital loss can only cover capital gains, and then $3,000 a year of anything else.

## Two ideas that do not work (ideas)

```screen
# The ordinary part is hard to get away from
[left 68]
table What Faye tries | What happens
- @i1 Gets paid over five years | @i1b The hot part is still taxed this year
- @i2 Waits for the clients to pay first | @i2b The same income is on her K-1
[right]
image one-van 1:1 w=360
```

If you're Faye, you might try to plan around this. [i1] What if Cole pays her over five years? She can spread out the capital gain. [i1b] But the hot part's still taxed in the year of the sale. [i2] And what if she waits for the clients to pay their bills before she sells? [i2b] Then there's nothing hot about the bills, but her share of that income comes to her on a K-1. It's ordinary either way. What she can do is know about it before she agrees on a price.

## The whole thing (recap)

```screen
# Total first, then the hot part, then the rest
[left 66]
recap
- @z1 What she realizes | @z1b Cash, and her share of the debt
- @z2 Her total gain or loss | @z2b Less her outside basis
- @z3 Ordinary income | @z3b Her share of the gain in the hot assets
- @z4 Capital gain or loss | @z4b Whatever makes the total work
[right]
image partners 1:1 w=360
```

So do it in this order. [z1] Add up what she realizes, [z1b] and don't forget her share of the debt. [z2] Subtract her basis, [z2b] and that's the total. [z3] Take out her share of the gain in the hot assets, [z3b] and that's ordinary. [z4] The capital part is whatever's left, [z4b] and it can go below zero.

## One from the book (question)

Now one from the book. They want two amounts, the ordinary income and the capital gain. There's some debt in there. And there's a sentence about a Section 754 election, so decide whether you need it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Total gain, then the inventory's share
[left 54]
table Sam's sale | Amount
- @a1 Cash | $90,000
- @a2 His share of the debt | 20,000
- @a3 His outside basis | (60,000)
- (total) @a4 Total gain | $50,000
- @a5 Ordinary: 25% of $60,000 | 15,000
- @a6 Capital: the rest | 35,000
[right]
answers
- @ok $15,000; $35,000
- @x1 $0; $50,000 ;; Skips the hot asset
- @x2 $15,000; $15,000 ;; Skips the debt
- @x3 $25,000; $25,000 ;; Uses value, not gain
```

[a1] Sam gets $90,000 in cash, [a2] and he's rid of $20,000 of debt. [a3] Take off his $60,000 of basis, [a4] and the total's $50,000. [a5] The inventory went up by $60,000, and a quarter of that is $15,000. That's ordinary. [a6] [ok] So $35,000 is capital. [x1] $0 and $50,000 never looked inside. [x2] $15,000 and $15,000 left out the debt. [x3] And $25,000 is a quarter of what the inventory's worth. You only want its gain. The Section 754 election's for the buyer, so Sam can ignore it.

## Where to go next (outro)

Faye got one check, and two kinds of income. [links] There's a simulation on cpabear.com where you work out both sides of a sale like this, and the seller ends up with a loss. It's free, and so is the chapter. [next] In the next video, we'll sit down with the buyer. Cole paid for a share of those unpaid bills. So when the clients finally pay, does he get taxed on money that he already paid for? [date] See you there.
