---
number: 9.3
title: One liquidation, // three entities
subtitle: The same land and the same cash, taxed three ways
bear: scale
---

## Closing the gate (hook)

```screen
[left 44]
image open-gate 1:1 w=430
[right]
# Nina is closing Black Bear Orchards
table What it owns | Worth today
- @land Land that cost $100,000 | $300,000
- @cash Cash | 42,000
- (total) @all It all goes to Nina | $342,000
text @q What does the tax cost?
--- @dep
# It depends on the entity
[left 68]
table The same closing | Tax now
- @o1 C corporation | $86,000
- @o2 S corporation | 52,400
- @o3 Partnership | 0
[right]
image boat 1:1 w=360
```

Nina is closing Black Bear Orchards. [land] It owns some land that cost $100,000, and it's worth $300,000 now. [cash] It also has $42,000 in the bank. [all] Nina will take all of it, and that's the end of the company. [q] So how much tax is there? [dep] That depends on what kind of entity it is. [o1] If it's a C corporation, the answer is $86,000. [o2] If it's an S corporation, it's $52,400. [o3] And if it's a partnership, it's nothing at all, at least for now. [title] In this video, we'll close the same company three times, and find out where each of those numbers comes from.

## Two places to look (lanes)

```screen
# The property makes one trip, and tax can hit it twice
svg h=590
<g data-at="co"><icon name="building" x="700" y="0" size="46" /><text class="sm" x="700" y="92" text-anchor="middle">Leaves the company</text></g>
<g data-at="ow"><icon name="user" x="1380" y="0" size="46" /><text class="sm" x="1380" y="92" text-anchor="middle">Reaches the owner</text></g>
<g data-at="c0"><text x="0" y="193" font-weight="500">C corporation</text></g>
<trail y="180" stops="c1 700, c2 1380" />
<g data-at="c1"><text class="sm" x="700" y="240" text-anchor="middle">Taxed at 21%</text></g>
<g data-at="c2"><text class="sm" x="1380" y="240" text-anchor="middle">Taxed again</text></g>
<g data-at="s0"><text x="0" y="353" font-weight="500">S corporation</text></g>
<trail y="340" stops="s1 700, s2 1380" />
<g data-at="s1"><text class="sm" x="700" y="400" text-anchor="middle">A gain, but no tax</text></g>
<g data-at="s2"><text class="sm" x="1380" y="400" text-anchor="middle">Taxed once, on all of it</text></g>
<g data-at="p0"><text x="0" y="513" font-weight="500">Partnership</text></g>
<trail y="500" stops="p1 700, p2 1380" />
<g data-at="p1"><text class="sm" x="700" y="560" text-anchor="middle">No gain</text></g>
<g data-at="p2"><text class="sm" x="1380" y="560" text-anchor="middle">Usually nothing yet</text></g>
```

When a company closes, its property makes one trip. [co] It leaves the company, [ow] and it reaches the owner. So there are two places where tax can happen, and you check them in that order. [c0] Take a C corporation. [c1] It's taxed as if it sold everything at today's value. [c2] Then the owner is taxed, too, on what she gets. That's two levels of tax. [s0] An S corporation starts out the same way. [s1] It also acts as if it sold everything. But it doesn't pay the tax. The gain passes through, [s2] so the owner pays, and only once. [p0] A partnership is the odd one out. [p1] It doesn't act as if it sold anything. [p2] And most of the time, the partner isn't taxed yet, either.

## First, the company (company)

```screen
# First stop: what happens inside the company
table | C corporation | S corporation | Partnership
- @g Gain on the land | @g1 $200,000 | @g2 $200,000 | @g3 $0
- @t Tax at 21% | @t1 $42,000 | @t2 $0 | $0
- @k Cash left | @k1 $0 | @k2 $42,000 | $42,000
small @as The S corporation was never a C corporation. The partnership has no debt.
```

Now let's put the numbers in, one row at a time. We'll start inside the company. [g] The land cost $100,000, and it's worth $300,000. [g1] So the C corporation has a gain of $200,000, [g2] and the S corporation has the same one. [g3] The partnership has none. [t] Who pays tax on that? [t1] The C corporation does, at 21%, and that's $42,000. [t2] The other two don't pay anything. [k] And look at what that does to the bank account. [k1] The C corporation's cash is gone, [k2] and the others still have theirs. [as] I'm keeping two of these simple. The S corporation was never a C corporation, or it could owe a tax of its own, on built-in gains. And in the partnership, these numbers are Nina's share, and she put in only cash.

## Then, the owner (owner)

```screen
# Second stop: what happens to Nina
table | C corporation | S corporation | Partnership
- @r She receives | @r1 $300,000 | @r2 $342,000 | $342,000
- @b Her basis | @b1 80,000 | @b2 280,000 | @b3 80,000
- (total) @n Her gain | @n1 $220,000 | @n2 $62,000 | @n3 None
text @pass The $200,000 that passed through ==@pass+1 raises her basis first==
```

Now go to Nina's side. [r] What does she get? [r1] From the C corporation, just the land, because the cash went to the tax. [r2] From the other two, she gets the land and the cash. That's $342,000. [b] Next, you need her basis. She put in $80,000, and that's the same in all three. [b1] For the C corporation, it stays $80,000. [b3] For the partnership, too. [b2] But the S corporation's $200,000 passed through to her, and she's taxed on it. [pass] So it goes into her basis first, before you do anything else. That makes it $280,000. [n] Now find her gain. [n1] With the C corporation, it's $220,000. [n2] With the S corporation, it's $62,000, on top of the $200,000 that passed through. [n3] And with the partnership, there isn't one. A partner has a gain only when the cash is more than her basis, and $42,000 isn't more than $80,000.

## The bill (bill)

```screen
# The same company, and three different bills
[left 66]
stack max=86 C corporation: $86,000
- @c1 gray 42 $42,000 ;; The company, at 21%
- @c2 green 44 $44,000 ;; Nina, at 20% of $220,000
stack max=86 S corporation: $52,400
- @s1 green 52.4 $52,400 ;; Nina, at 20% of $262,000
text @p Partnership: **$0**, for now
[right]
image land-deal 1:1 w=370
```

Say that Nina pays 20% on every gain that she reports. With the C corporation, [c1] the company paid $42,000, [c2] and she pays 20% of $220,000, which is $44,000. That's $86,000, on land that's worth $300,000. With the S corporation, she has two gains, the $200,000 and the $62,000. [s1] 20% of that is $52,400. It's the same growth in value, but it's only taxed once. [p] And with the partnership, she pays nothing this year.

## Late, not free (later)

```screen
# The partnership's tax is late, not gone
table | C corporation | S corporation | Partnership
- @v Nina's basis in the land | @v1 $300,000 | $300,000 | @v3 $38,000
- @w Her gain if she sells it | @w1 None | None | @w3 $262,000
eq @e $80,000 | @e2 - $42,000 | @e3 **= $38,000**
```

So is the partnership a free pass? Look at the land that she's holding now. [v] What's her basis in it? [v1] With the two corporations, it's $300,000. The gain has been taxed already, so she starts fresh at today's value. [e] The partnership is different. She takes her own $80,000, [e2] subtracts the $42,000 of cash, [e3] and whatever's left goes to the land. [v3] That's only $38,000. [w] Now say that she sells the land next week for $300,000. [w1] With a corporation, there's no gain. [w3] With the partnership, she has $262,000 of it. And that's exactly what the S corporation taxed the first time. So the tax didn't go away. It waited for her to sell.

## When it can't wait (limits)

```screen
# Two times when a partner doesn't wait
table From the partnership | Her $80,000 basis | So she has
- @a $100,000 of cash, and land | @a1 $20,000 too small | @a2 A $20,000 gain
- @l $42,000 of cash, and inventory | @l1 $28,000 left over | @l2 A $28,000 loss
text @only The loss needs ==@only+1.2 nothing but cash, receivables, and inventory==
```

There are two times when a partner doesn't wait. [a] The first is a lot of cash. Say that Nina gets $100,000 in cash, and then the land. [a1] Her basis is only $80,000, [a2] so she has a $20,000 gain right away. [l] The second is a loss. This time there's no land. She gets the $42,000 of cash, and some inventory that cost the partnership $10,000. The cash brings her basis down to $38,000. Land could take all of that. But inventory can't have a higher basis than the partnership had, so it stops at $10,000. [l1] That leaves $28,000 with nowhere to go, [l2] and it's a capital loss. [only] She gets that loss only when there's nothing in the box but cash, inventory, and unrealized receivables.

## Try one (try)

```screen
[left 56]
# How much gain does the owner report?
table tight Cub Co. is closing | Amount
- @f1 Land, worth today | $250,000
- @f2 The land's basis | 150,000
- @f3 Cash, before any tax | 21,000
- @f4 Owner's basis | 120,000
[right]
countdown
image section-351-control 1:1 w=280
```

Now you try one, before we go to the book. Cub is closing. [f1] It has land that's worth $250,000, [f2] with a basis of 150,000, [f3] and it has $21,000 of cash. [f4] The owner's basis is $120,000. How much gain does the owner report if it's a C corporation, an S corporation, and a partnership? [stop] Stop the video here, and work out all three. [pause 8]

## Three answers (solved)

```screen
# The S corporation's owner reports the most
table | C corporation | S corporation | Partnership
- @p Passed through | @p1 None | @p2 $100,000 | @p3 None
- @r Received | @r1 $250,000 | @r2 271,000 | $271,000
- @b Basis | @b1 120,000 | @b2 220,000 | 120,000
- (total) @t Gain reported | @t1 $130,000 | @t2 $151,000 | @t3 None
text @but But the C corporation paid ==@but+1.2 $21,000 of its own==
```

The company's gain is $100,000. [p] [p1] With a C corporation, it's taxed inside, so the tax takes all $21,000 of the cash. [r] [r1] The owner gets the land, for $250,000. [b] [b1] Take off the basis, [t] [t1] and the gain is $130,000. [p2] With an S corporation, the $100,000 passes through. [b2] So the basis goes up to $220,000. [r2] The owner gets the land and the cash, $271,000. That's another $51,000 of gain, [t2] and $151,000 in all. [p3] And with a partnership, [t3] there's none, because the cash is less than the basis. Did you notice that the S corporation's owner reports the most? [but] It's still the cheaper way out, because the C corporation paid a tax of its own.

## The whole thing (recap)

```screen
# Two levels, one level, or later
table | C corporation | S corporation | Partnership
- @x1 The company | Pays 21% | Passes it on | No gain
- @x2 The owner | Taxed again | Taxed once | Usually not yet
- @x3 Basis in land | Its value | Its value | What is left
text @part A partner has a gain only when ==@part+1.2 cash is more than basis==
```

Here it is in three rows. [x1] First, the company. A C corporation pays. An S corporation passes its gain through. A partnership has none. [x2] Then, the owner. In both corporations, she compares what she gets with her stock basis, and the S corporation raises that basis first. [part] In a partnership, she has a gain only when the cash is more than her basis. [x3] And last, the property. From a corporation, it comes at today's value. From a partnership, it takes what's left of her own basis, so the tax comes later.

## One from the book (question)

Now one from the chapter. It's a partnership, and there's no land in this one. The partner's name is Taylor. Follow her basis, and watch what each asset can take. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Taylor has basis with nowhere to go
[left 52]
table What takes Taylor's basis | Amount
- @a1 Her basis | $90,000
- @a2 Cash | (20,000)
- @a3 Inventory, at Cub's basis | (15,000)
- (total) @a4 Capital loss | $55,000
[right]
answers
- @ok $55,000
- @x0 $0 ;; Puts it all on the inventory
- @x4 $45,000 ;; Uses the $25,000 value
- @x7 $70,000 ;; Leaves out the inventory
```

First, can she have a loss at all? She gets only cash and inventory, so yes. [a1] Taylor starts with $90,000 of basis. [a2] The cash takes $20,000 of it. [a3] The inventory takes $15,000, because that was the partnership's basis, and it can't take any more. [a4] That leaves $55,000, [ok] and that's her capital loss. Now the wrong answers. [x0] Zero would be right if she'd been given land, because land takes whatever's left. [x4] $45,000 takes off what the inventory is worth, and you need its basis. [x7] And $70,000 stops after the cash, and forgets the inventory.

## Where to go next (outro)

So when a company holds land that has gone up, a partnership is the easiest one to leave. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] In the next video, somebody wants to buy the company instead of closing it. We'll work through a full simulation: sell the stock, or sell the assets? [date] See you there.
