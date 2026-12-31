---
number: 5.1
title: Property for stock: // Section 351 with boot and debt
subtitle: One deed, three things in return, and two bases
bear: flag
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Three things for one deed (hook)

```screen
[left 44]
image section-351-control 1:1 w=430
[right]
# Polar gives her three things for one deed
table For Marisol's land | Amount
- @s All of Polar's stock | $120,000
- @c Cash | 30,000
- @d Polar takes over the mortgage | 50,000
- (total) @t What the land is worth | $200,000
```

Marisol has some land that's worth $200,000. She's putting it into a new company, Polar Inc., and she'll own the whole thing. [s] In return, Polar gives her its stock. [c] It gives her $30,000 in cash, too, that it borrowed from a bank. [d] And it takes over the $50,000 that she still owes on the land. [t] That's $200,000 in all, so it's a fair trade. But one of those three isn't taxed. One of them is. And the third one depends on how much she owed, and why. [title] In this video, we'll find out what she's taxed on. Then we'll find the basis on both sides, and that's what a lot of questions ask for.

## The gain can wait (wait)

```screen
# What has really changed?
svg h=470
<g data-at="own1"><text x="0" y="58" font-weight="500">Before</text><icon name="user" x="560" y="14" size="64" /><text class="sm" x="560" y="126" text-anchor="middle">Marisol</text><path d="M640 46H1320" stroke="var(--line)" stroke-width="5" /><icon name="land-plot" x="1400" y="14" size="64" /><text class="sm" x="1400" y="126" text-anchor="middle">The land</text></g>
<wave y="240" data-at="own2" />
<g data-at="own2"><text x="0" y="372" font-weight="500">After</text><icon name="user" x="560" y="328" size="64" /><text class="sm" x="560" y="440" text-anchor="middle">Marisol</text><path d="M640 360H900" stroke="var(--line)" stroke-width="5" /><icon name="building-2" x="980" y="328" size="64" /><text class="sm" x="980" y="440" text-anchor="middle">Polar Inc.</text><path d="M1060 360H1320" stroke="var(--line)" stroke-width="5" /><icon name="land-plot" x="1400" y="328" size="64" /><text class="sm" x="1400" y="440" text-anchor="middle">The land</text></g>
<g data-at="own3"><text class="sm" x="770" y="330" text-anchor="middle">100%</text></g>
text @rule Section 351 needs ==@rule+3.5 80% control== right afterward
--- @b
# The gain waits, and now it waits in two places
[left 66]
stack max=200 Marisol's stock in Polar
- @b1 gray 60 $60,000 ;; The land's old basis
- @b2 green 140 $140,000 ;; Gain, not taxed yet
stack @c max=200 Polar's land
- @c1 gray 60 $60,000 ;; The land's old basis
- @c2 green 140 $140,000 ;; Gain, not taxed yet
[right]
image equal-shares 1:1 w=370
```

Start with the stock. Say that it's all she gets, $200,000 of it, [own1] for land that cost her $60,000. That's a gain of $140,000. And when you trade one thing for another, you're usually taxed. But what really changed? She used to own the land, [own2] and now she owns a company that owns the land. In REG, the gain waited when somebody put land into a partnership, and it can wait here, too. [rule] The rule is Section 351, and it comes with a condition. The people who put in property have to control the company right afterward, with at least 80% of the stock. [own3] Marisol has all of it, so there's no tax today. [b] But look at her stock. [b1] It keeps the land's old basis, [b2] so the gain is still in there. [c] And Polar [c1] takes the same basis in the land, [c2] so it's in there, too.

## She takes some cash (boot)

```screen
# Cash is taxed, but never more than the gain
table If the land cost her | Realized gain | Boot | Taxed now
- @r1 $60,000 | $140,000 | @b1 $30,000 | ==@t1 $30,000==
- @r2 $190,000 | 10,000 | 30,000 | @t2 10,000
- @r3 $230,000 | @l3 (30,000) | 30,000 | @t3 0
text @sm Taxed now: the smaller of ==@sm+1 the boot and the gain==
```

Now the cash. With the stock, she hasn't cashed in anything. With this $30,000, she has. Anything that she gets besides stock has a name. It's called boot. [r1] Her gain on the whole trade is $140,000. That's the realized gain, what she'd have on a sale. [b1] The boot is $30,000. [t1] And that's what's taxed. The other $110,000 keeps waiting. [r2] Now say that the land had cost her $190,000. Her gain on the whole trade is only $10,000. [t2] So that's all she's taxed on, even though she got $30,000 in cash. You can't be taxed on more gain than you have. [r3] And if it cost her $230,000, [l3] she has a loss. A loss never counts here, [t3] with boot or without. [sm] So take the smaller one, the boot or the gain.

## Polar takes over the mortgage (debt)

```screen
# A mortgage usually counts only above her basis
[left 66]
stack max=90 She owes $50,000
- (mark) @n 60 Basis: $60,000
- @m gray 50 $50,000 ;; Not taxed
stack @big max=90 If she owed $80,000
- (mark) @big2 60 Basis: $60,000
- @u gray 60 $60,000 ;; Not taxed
- @o green 20 $20,000 ;; Taxed now
text @zero A basis can't go below zero
[right]
image tax-return 1:1 w=370
```

Next, the mortgage. [m] Marisol owed $50,000, and now Polar does. Isn't that as good as cash? In a way, it is. But so much property comes with a loan on it that a lot of owners could never move into a company if this were taxed. So a mortgage usually isn't boot. [n] You only compare it with her basis. $50,000 is less than $60,000, so it doesn't add anything to her tax. [big] But what if she owed $80,000? [big2] Now it goes past her basis, [u] [o] by $20,000. And that part is taxed today. Here's why. The mortgage comes off the basis of her stock. If you take $80,000 off $60,000, you're below zero, and [zero] there's no such thing as a basis below zero. So whatever goes over is gain.

## Two bases (bases)

```screen
# The cash and the debt come off her side only
table With the $50,000 mortgage | Her stock | Polar's land
- @b Marisol's basis in the land | $60,000 | $60,000
- @c The cash | (30,000) |
- @d The mortgage | (50,000) |
- @g The gain that is taxed | 30,000 | @g2 30,000
- (total) @t Basis | $10,000 | @p $90,000
--- @ck
# The gain that is left should still be there
[left 66]
stack max=140 Her gain at the start: $140,000
- @k2 green 110 $110,000 ;; Still waiting
- @k1 gray 30 $30,000 ;; Taxed now
stack @k3 max=140 Her stock: worth $120,000
- @k5 green 110 $110,000 ;; Still waiting
- @k4 gray 10 $10,000 ;; Basis
[right]
image refund-check 1:1 w=370
```

Now go back to the $50,000 mortgage, and we'll find both bases. [b] They each start with her basis in the land. [c] From her stock, take off the cash, [d] and the mortgage. She's already had the benefit of both. [g] Then add the gain that she's taxed on, so it isn't taxed again. [t] That leaves $10,000. Polar's side is shorter. [g2] Her basis, plus the gain that she's taxed on. [p] $90,000. The cash and the mortgage don't come off there. And here's a way to check yourself. [ck] She started with a gain of $140,000. [k1] $30,000 of it is taxed, [k2] so $110,000 should still be waiting. Is it? [k3] Her stock is worth $120,000. [k4] Take off its basis, [k5] and there it is. If yours doesn't match, something got left out.

## Why did she borrow it? (why)

```screen
# The same trade, with three different debts
table What she owed | On the cash | On the debt | Taxed now
- @r1 $50,000, an old mortgage | $30,000 | $0 | $30,000
- @r2 $80,000, an old mortgage | 30,000 | 20,000 | 50,000
- @r3 $50,000, borrowed for a boat | @c3 30,000 | @d3! 50,000 | @t3! 80,000
note @bo! Polar got nothing out of the boat ;; @why! No business purpose, so ==@why+1 all of it is boot==
```

So here's what we've got. [r1] With a $50,000 mortgage, she's taxed on $30,000, and it's all from the cash. [r2] With $80,000, the cash and the extra debt both count, so it's $50,000. Now change the reason. [r3] Say that she owned the land free and clear. A week before the trade, she borrows $50,000 against it, and she buys a boat. Then Polar takes over the loan, [c3] and gives her the same $30,000 in cash. How much of the loan is taxed? [pause 1.5] It's under her basis, so you might say none of it. But look at what she did. [bo] She took $50,000 out for herself, and left the company with the bill. [why] When a debt has no business purpose, or it's there to avoid tax, the whole debt is boot. [d3] So that's all $50,000, [t3] and $80,000 with the cash. When a question tells you why somebody borrowed, that's the reason it's in there.

## Two assets at once (try)

```screen
[left 60]
# This time, she puts in a truck, too
table tight Marisol gives | Worth | Basis
- @l Land, no mortgage | $200,000 | $60,000
- @k A truck | 50,000 | 70,000
- (label) @x She gets
- @s Stock | $220,000 |
- @c Cash | 30,000 |
[right]
countdown How much is taxed?
image empty-lot 1:1 w=280
```

Here's one for you. Start over, and forget about the mortgage. [l] She gives Polar the land, [k] and this time, a truck. It's worth less than her basis, so there's a loss in it. [x] [s] She gets $220,000 of stock, [c] and $30,000 of cash. How much is she taxed on? One hint. The cash isn't all for the land. [stop] Stop the video here, and work it out. [pause 8]

## Each one by itself (solved)

```screen
# Split the cash first, then test each asset
[left 70]
table | Land: 80% | Truck: 20%
- @c Share of the cash | @c1 $24,000 | @c2 $6,000
- @g Gain or loss | @g1 $140,000 | @g2 ($20,000)
- (hl@t2) @t Taxed now | @t1 $24,000 | @t2 $0
- @b Polar's basis | @b1 $84,000 | @b2 $70,000
note @w If you got $30,000 ;; You treated the two as one
[right]
image gift-estate-vault 1:1 w=340
```

You can't lump them together. Each one is its own trade, so split the cash by what they're worth. The land is 80% of the $250,000, and the truck is 20%. [c] [c1] So the land gets $24,000 of the cash, [c2] and the truck gets $6,000. [g] [g1] The land has plenty of gain, [t] [t1] so all of its $24,000 is taxed. [g2] The truck has a loss, [t2] so its $6,000 isn't taxed at all. She's taxed on $24,000. [w] If you got $30,000, you treated them as one thing. [b] And Polar takes them one at a time, too. [b1] The land's basis goes up by the $24,000, [b2] and the truck's stays where it was.

## The whole thing (recap)

```screen
# Find the gain first, and then the two bases
[left 66]
recap
- @r1 Boot | @r1b Taxed, up to the gain
- @r2 Debt | @r2b Taxed only above her basis
- @r3 Debt with no business purpose | @r3b All of it is boot
- @r4 Basis of her stock | @r4b Old basis - boot - debt + gain taxed
- @r5 Polar's basis | @r5b Old basis + gain taxed
[right]
image deed 1:1 w=360
```

Here it is on one screen. [r1] Boot is taxed, [r1b] up to the gain. [r2] A debt is taxed [r2b] only when it's more than her basis, [r3] unless there's no business purpose for it. [r3b] Then it's all boot. [r4] For her stock, take the old basis, [r4b] subtract what she's already gotten, and add the gain that's taxed. [r5] For the company, [r5b] take the old basis and add the gain. That's all.

## One from the book (question)

Now one from the chapter. Casey puts land into Grizzly Inc., and there's cash and a mortgage in this one, too. It asks about Grizzly's side. Compare the mortgage with Casey's basis before you do anything else. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Both parts of the gain go into Grizzly's basis
[left 54]
table Grizzly's land | Amount
- @a1 Casey's basis | $50,000
- @a2 Taxed on the cash | 10,000
- @a3 Debt above the basis | 20,000
- (total) @a4 Grizzly's basis | $80,000
[right]
answers
- @x5 $50,000 ;; Adds no gain
- @x6 $60,000 ;; Leaves out the mortgage
- @x7 $70,000 ;; Leaves out the cash
- @ok $80,000
```

[a1] Casey's basis is $50,000. Is there boot? [a2] Yes, $10,000 of cash. The gain is much bigger than that, so all $10,000 is taxed. Then the mortgage. It's $70,000, for a good business purpose, [a3] and that's $20,000 more than the basis. So that's taxed, too. Casey is taxed on $30,000, [a4] and Grizzly's basis is [ok] $80,000. Now the wrong answers. [x5] $50,000 is Casey's old basis, with no gain added. [x6] $60,000 adds the cash, but it forgets that the mortgage is over the basis. [x7] And $70,000 catches the mortgage, and forgets the cash.

## Where to go next (outro)

So when somebody trades property for stock, look for the cash, look at the debt, and ask why they borrowed. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] In the next video, Marisol won't be the only owner. We'll see how somebody else's shares can make her whole gain taxable. [date] See you there.
