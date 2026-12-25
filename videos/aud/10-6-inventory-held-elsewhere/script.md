---
number: 10.6
title: Inventory you cannot see: // warehouses, consignments, // and goods in transit
subtitle: Who owns it matters more than where it is
bear: biplane
question: MCQ-AUD-00702
links: Auditing Inventory and Cost of Sales: the chapter, practice questions, and simulations
---

## The count came up short (hook)

```screen
# Where is the rest of Cub's inventory?
stack max=1005000 What you counted
- @cnt 620000 $620,000 ;; In Cub's warehouse
stack max=1005000 What the balance sheet says
- @bs 620000 $620,000
- @gap (hatch) 385000 $385,000 ;; Where is it?
```

Cub Entertainment sells board games. You just counted every box in its warehouse, and it came to [cnt] $620,000. [bs] The balance sheet says $1,005,000. [gap] So $385,000 isn't here. Is that fraud? Not yet. Maybe it's somewhere else. And here's another problem. Some of what you just counted doesn't even belong to Cub. [title] In this video, we'll go and find the rest of it. For every box, we'll ask who owns it, and then how you know that it's really there.

## A map of the goods (map)

```screen
# The boxes are in more than one place
svg h=560
<path d="M100 362H1580" stroke="var(--line)" stroke-width="4" />
<g data-at="pub"><icon name="building" x="300" y="30" size="72" /><text x="364" y="58" font-weight="500">Public warehouse</text><text class="ax" x="364" y="104">$250,000</text></g>
<g data-at="con"><icon name="store" x="1090" y="30" size="72" /><text x="1154" y="58" font-weight="500">Maple Toys</text><text class="ax" x="1154" y="104">$80,000, on consignment</text></g>
<g data-at="own"><rect x="42" y="326" width="96" height="72" fill="#ffffff" /><icon name="factory" x="90" y="330" size="64" /><text x="90" y="458" text-anchor="middle" font-weight="500">Supplier</text></g>
<g data-at="inb"><rect x="392" y="326" width="96" height="72" fill="#ffffff" /><icon name="truck" x="440" y="330" size="64" /><text x="440" y="458" text-anchor="middle" font-weight="500">Coming in</text><text class="ax" x="440" y="504" text-anchor="middle">$45,000</text></g>
<g data-at="own"><rect x="774" y="308" width="132" height="108" fill="#ffffff" /><icon name="warehouse" x="840" y="312" size="100" /><text x="840" y="458" text-anchor="middle" font-weight="500">Cub's warehouse</text><text class="ax" x="840" y="504" text-anchor="middle">$620,000</text></g>
<g data-at="outb"><rect x="1192" y="326" width="96" height="72" fill="#ffffff" /><icon name="truck" x="1240" y="330" size="64" /><text x="1240" y="458" text-anchor="middle" font-weight="500">Going out</text><text class="ax" x="1240" y="504" text-anchor="middle">$55,000</text></g>
<g data-at="own"><rect x="1542" y="326" width="96" height="72" fill="#ffffff" /><icon name="store" x="1590" y="330" size="64" /><text x="1590" y="458" text-anchor="middle" font-weight="500">Customer</text></g>
```

So let's draw a map. [own] Here's Cub's warehouse, between the companies that it buys from and the customers that it sells to. [pub] Cub rents space in a public warehouse, and it says that there's $250,000 of games in there. [con] It's sent $80,000 of games to a shop called Maple Toys, on consignment. [inb] There's $45,000 on a truck, coming in from a supplier. [outb] And there's $55,000 on its way out to customers. All of that was true on the night of December 31. So which of these belong on Cub's balance sheet?

## Who owns a moving truck? (transit)

```screen
# The terms decide who owns it on the road
svg h=470
<g data-at="trip"><icon name="factory" x="500" y="10" size="60" /><text class="ax" x="548" y="52">Seller</text><icon name="store" x="1560" y="10" size="60" /><text class="ax" x="1514" y="52" text-anchor="end">Buyer</text></g>
<g data-at="fs"><text x="0" y="172" font-weight="500">FOB shipping point</text></g><g data-at="fs" data-fx="fade"><bar x="560" y="120" width="940" class="green" /></g><text data-at="fsb" data-fx="fade" x="560" y="246">The buyer's, all the way</text>
<g data-at="fd"><text x="0" y="332" font-weight="500">FOB destination</text></g><g data-at="fd" data-fx="fade"><bar x="560" y="280" width="940" class="gray" /></g><text data-at="fdb" data-fx="fade" x="560" y="406">The seller's, until it arrives</text>
<g data-at="ye" data-fx="fade"><path d="M1030 70V430" stroke="var(--text)" stroke-width="5" /><text x="1030" y="52" text-anchor="middle" font-weight="500">December 31</text></g>
--- @cub
# Three trucks were on the road that night
table  | Terms | Whose is it? | Cub counts
- @k1 Coming in | FOB shipping point | @k1a Cub's | @k1b $45,000
- @k2 Going out | FOB shipping point | @k2a The customer's | @k2b $0
- @k3 Going out | FOB destination | @k3a Cub's | @k3b $30,000
```

Let's start with the trucks. [trip] A truck leaves the seller, and a few days later, it gets to the buyer. [ye] On December 31, it's somewhere in between. So who owns what's on it? It depends on the terms. [fs] If it's FOB shipping point, [fsb] it belongs to the buyer as soon as it leaves. [fd] If it's FOB destination, [fdb] it still belongs to the seller until it gets there. [cub] Now look at Cub. [k1] The truck coming in is FOB shipping point, and Cub's the buyer. [k1a] [k1b] So it's Cub's, even though it hasn't arrived. [k2] One of the trucks going out has the same terms, but this time, Cub's the seller. [k2a] [k2b] So it stopped being Cub's when it left. [k3] The other one is FOB destination, [k3a] [k3b] so those games are still Cub's. How do you know? You look at the shipping documents, and you check the dates and the terms.

## Somebody else's shelf (consignment)

```screen
# A shop can hold goods that it does not own
[left 50]
doc Consignment agreement ;; Cub Entertainment and Maple Toys
- @g1 Games sent to the shop | $80,000
- @g2 (hl@g2+0.5) Owned by | Cub, until sold
- @g3 Unsold games | Go back to Cub
[right]
note @o1 Cub's games at Maple Toys ;; @o2 Count them in: $80,000
note @i1 Otter's puzzles in Cub's warehouse ;; @i2 Leave them out: $20,000
```

Next, Maple Toys. [g1] It has $80,000 of Cub's games on its shelves. [g2] But look at the agreement. The shop doesn't buy them. It just tries to sell them for Cub, [g3] and if they don't sell, they go back. So they still belong to Cub. [o1] You won't see them in Cub's warehouse, [o2] but you count them in. Now turn that around. [i1] In the corner of Cub's own warehouse, there are some puzzles. They belong to a company called Otter, and Cub's trying to sell them for Otter. You counted them this morning, because they were there. [i2] But they aren't Cub's, so $20,000 has to come out. Where it sits doesn't matter. Who owns it does.

## How do you know it is there? (warehouse)

```screen
# Ask the warehouse, and then decide if that is enough
[left 42]
image depot 4:3 ;; A huge public warehouse with pallets from many companies, and an auditor at the gate handing over a letter
[right]
doc Confirmation ;; Sent straight to the auditor
- @c1 Held for | Cub Entertainment
- @c2 Quantity | Agrees
- @c3 Condition | Good
--- @more
# When is the letter not enough?
flow
- @q1 Is the warehouse independent of the client? | No > @n1 Do more than confirm
- @q2 Is it a small part of total assets? | No > @n2 Do more than confirm
- @fin (end) A confirmation may be enough
note @what What is more? ;; @what2 Go and watch a count, or read a report on the warehouse's controls
```

Now for the public warehouse. We know that it's Cub's. But is it really there? You can write to the warehouse, and ask. [c1] It tells you what it's holding for Cub, [c2] how much there is, [c3] and what shape it's in. And the answer comes straight to you, and not through Cub. When the warehouse is independent, that's good evidence. [more] But a letter's only as good as the person who signs it. [q1] So who owns that warehouse? [n1] If it's somebody close to the client, you need more than a letter. [q2] And how much is in there? [n2] If it's a large part of everything the company has, you need more, too. [fin] If you get past both, the letter may be enough. [what] So what does more look like? [what2] You could go there, and watch them count. Or you could read another auditor's report on the warehouse's controls, called a SOC 1 report. And if Cub borrowed against those goods, you may want to write to the lender, too.

## Does it add up? (bridge)

```screen
# From what you counted to what Cub owns
bridge h=430 $
- @b1 (start) You counted | 620000
- @b2 Otter's puzzles | -20000
- @b3 Public warehouse | +250000
- @b4 Maple Toys | +80000
- @b5 On trucks | +75000
- @b6 (total) Cub owns | 1005000
note @b7 It agrees with the balance sheet ;; There was nothing missing
```

So let's put it together. [b1] You counted $620,000. [b2] Take out Otter's puzzles, because they aren't Cub's. [b3] Add what's in the public warehouse, [b4] and what's at Maple Toys. [b5] Then add two of the trucks. That's $45,000 coming in, and $30,000 going out. [b6] And you get $1,005,000. [b7] That's what the balance sheet says. So nothing was missing. It just wasn't all in one place.

## One more question (value)

```screen
# It is there, and it is Cub's, but what is it worth?
[left 50]
table One slow game | Each
- @v1 What Cub paid | $14
- @v2 What it sold for in January | $12
- @v3 Cost to sell it | - $2
- (total) @v4 Net realizable value | $10
[right]
eq @v5 $4 too high | × 5,000 games | @v6 **= $20,000**
note @v7 Ask who would know ;; The sales team, and the aging report
```

Before you go, there's one more thing to ask. What's it worth? [v1] Cub paid $14 each for one of these games. [v2] In January, it sold some of them for $12, [v3] and it cost $2 to sell each one. [v4] So it only gets to keep $10. Inventory can't stay on the books for more than that. [v5] That's $4 too much on every game, and Cub has 5,000 of them. [v6] So there's a write-down of $20,000. A count won't tell you that, and neither will a confirmation. [v7] So ask the people in sales and production what isn't selling, and look at how long each game has been sitting there.

## In or out? (try)

```screen
# What does Kodiak own on December 31?
[left 68]
table tight Kodiak's goods | Amount
- @t1 At a painter's shop, to be finished | $50,000
- @t2 Bought FOB destination, still on a truck | 15,000
- @t3 At a store, on consignment | 22,000
- @t4 Sold FOB shipping point, already gone | 8,000
[right]
countdown Four places
--- @done
# Two are in, and two are out
table Kodiak's goods | Amount | In or out?
- @a1 At a painter's shop | $50,000 | @d1 In
- @a2 Bought, still on a truck | 15,000 | @d2 Out
- @a3 At a store, on consignment | 22,000 | @d3 In
- @a4 Sold, already gone | 8,000 | @d4 Out
- (total) @a5 Kodiak owns | [g:$72,000] |
```

Your turn. Here are four things that Kodiak doesn't have in its own building. [t1] [t2] [t3] [t4] For each one, is it in Kodiak's inventory on December 31? And what's the total? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The painter's just working on them. [d1] They're still Kodiak's, so they're in. [a2] Kodiak bought these FOB destination, and they haven't arrived. [d2] They're still the seller's, so they're out. [a3] Goods out on consignment still belong to Kodiak, [d3] so they're in. [a4] And the last ones became the customer's when they left. [d4] So they're out. [a5] Altogether, that's $72,000.

## Four questions for every box (recap)

```screen
# Ask these four, in this order
recap
- @r1 Whose is it? | The terms, and the agreements
- @r2 Is it there? | Confirm it, or go and look
- @r3 Is the letter enough? | Not if the holder is related
- @r4 What is it worth? | Cost, or net realizable value
```

[r1] So first, ask whose it is. For a truck, look at the terms. For a shop, look at the agreement. [r2] Then ask if it's there. Write to whoever's holding it, or go and look. [r3] If that's somebody close to the company, or it's a lot of inventory, do more than write. [r4] And then ask what it's worth, because owning it doesn't mean that anyone will buy it.

## One from the book (question)

Here's one from the book. Panda's goods are in somebody else's warehouse, and the confirmation came back clean. Look at who owns that warehouse, and at how much is in it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Look at who signed the letter
[left 42]
table The warehouse |
- @a Controlled by | <The CEO
- @b Holds | <35% of assets
- @c The letter alone | <[g:Not enough]
[right]
answers
- @ok Perform added procedures... ;; Go and see it for yourself
- @x1 Accept the confirmation... ;; The holder is not independent
- @x2 Obtain a written representation... ;; It is the same person again
- @x3 Modify the opinion... ;; Nobody has stopped you yet
```

[a] The warehouse belongs to a company that the CEO controls. [b] And it holds 35% of everything that Panda has. Either one of those would be a reason to do more, and here you've got both. [c] So the letter isn't enough by itself. [ok] You'd go there, and watch a count. [x1] If you accepted the confirmation, you'd really be taking the CEO's word for it. [x2] A written representation is the same thing. It's another letter from the same person. You do get those, but they never replace a test that you could've done yourself. [x3] And it's too early to change the opinion. Nothing's stopping you from getting the evidence. You'd only get there if they wouldn't let you in, and there was no other way to find out.

## Where to go next (outro)

So the count wasn't short. You were just standing in one of five places. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll look at things that stay put, property and equipment, and follow what was bought and what was sold. [date] See you there.
