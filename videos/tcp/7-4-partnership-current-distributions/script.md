---
number: 7.4
title: Cash and property // out of a partnership
subtitle: Why there is no tax today, and where it went
bear: coins
links: Partnerships: the chapter, a simulation, and practice questions
---

## No tax on $150,000 (hook)

```screen
# What does Nadia owe on this?
[left 48]
image farmland 1:1 w=430
[right]
table Nadia receives | Value
- @c Cash | $30,000
- @l Ten acres of land | 120,000
- (total) @t From Birch Partners | $150,000
text @z She stays a partner
```

Nadia is one of four equal partners in Birch Partners. They grow trees. This year, they've got more land and more cash than they need, so each partner takes some home. [c] Nadia gets $30,000 in cash, [l] and ten acres that are worth $120,000. [t] That's $150,000. [z] She isn't leaving. It's a current distribution, which just means that she's still a partner tomorrow. So how much tax does she owe? Nothing. And Birch doesn't report a gain, either. [title] In this video, we'll see how that can be right, what she gives up for it, and when it stops working.

## The same land, from another company (compare)

```screen
# Nobody reports the land's gain yet
[left 68]
stack max=120 The land, worth $120,000
- @b gray 55 $55,000 ;; Birch's basis
- @g (hatch) 65 $65,000 ;; Gain
table Who reports the $65,000? | This year
- @s An S corporation | @s1 The owners do
- @p A partnership | @p1 ==@p1+0.5 Nobody==
[right]
image scorp-basis-waterfall 1:1 w=360
```

Start with the land. [b] Birch bought it years ago, and its basis is $55,000. If a partner had put it in, another rule could apply, and that's in unit 10. [g] The other $65,000 is gain. [s] If Birch were an S corporation, handing over that land would be like selling it, [s1] and the owners would report the gain this year. We saw that with Cole's forklift. [p] A partnership's different. [p1] It reports nothing, and Nadia doesn't, either. But the tax law doesn't forget about a gain like that. It keeps track of it, and what it uses is basis.

## Pour out the cash first (cash)

```screen
# Pour her basis into the cash, and then into the land
svg h=590
<g data-at="o" data-fx="fade"><column x="60" y="50" width="280" height="180" class="gray" /><column x="60" y="236" width="280" height="234" class="gray" /></g>
<g data-at="o"><text x="200" y="524" text-anchor="middle" font-weight="500">Outside basis</text><text class="ax" x="200" y="570" text-anchor="middle">$70,000</text></g>
<g data-at="c"><text class="ax" x="364" y="152">$30,000</text></g><g data-at="m!"><text class="ax" x="364" y="364">$40,000</text></g>
<g data-at="c" data-fx="fade"><column x="700" y="290" width="280" height="180" class="green" /></g>
<g data-at="c"><text x="840" y="524" text-anchor="middle" font-weight="500">Cash</text><text class="ax" x="840" y="570" text-anchor="middle">$30,000</text></g>
<g data-at="m!" data-fx="fade"><column x="1340" y="236" width="280" height="234" class="green" /></g>
<g data-at="lm" data-fx="fade"><path d="M1310 140H1650" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 10" fill="none" /></g>
<g data-at="lm"><text x="1480" y="108" text-anchor="middle">Birch's basis, $55,000</text></g>
<g data-at="lm"><text x="1480" y="524" text-anchor="middle" font-weight="500">Land</text></g><g data-at="m!"><text class="ax" x="1480" y="570" text-anchor="middle">$40,000</text></g>
<path d="M30 472H1650" stroke="var(--text)" stroke-width="3" />
small @no The land's value, $120,000, is not used
```

In REG, we worked out a partner's outside basis. It's her own basis in her interest. [o] After this year's income, Nadia's is $70,000. Now pour it out, in order. [c] Cash goes first, always. The $30,000 is less than her basis, so she's only getting her own money back. There's no gain, and she has $40,000 left. [lm] The land goes next. Birch had it at $55,000. So what's her basis in the land? [pause 3] [m] It's $40,000, because that's all she has left. She takes the smaller of the two numbers: Birch's basis, or what's left of her own. [no] Notice that we didn't use the $120,000. The land's value has nothing to do with it.

## What she gave up (later)

```screen
# The gain waits until she sells the land
[left 68]
table If she sells it for $120,000 | Amount
- @a1 Price | $120,000
- @a2 Her basis in the land | (40,000)
- (total) @a3 Her gain | $80,000
stack max=80 Where the $80,000 comes from
- @b1! gray 65 $65,000 ;; Gain that was there already
- @b2! green 15 $15,000 ;; Basis that did not fit
[right]
image partnership-basis-stepup 1:1 w=360
```

So has she gotten away with something? Not really. Her outside basis is down to zero, and one day she'll sell the land. [a1] Say that she gets $120,000 for it. [a2] Take away her $40,000 of basis, [a3] and she has an $80,000 gain. But there was only $65,000 of gain in the land before. [b1] So she reports all of that, [b2] plus another $15,000, because that much of Birch's basis didn't fit. She didn't avoid the tax. She put it off, and it got a little bigger.

## When the cash is too much (gain)

```screen
# She has a gain only when the cash is more than her basis
table Her outside basis is $70,000 | Cash of $30,000 | Cash of $85,000
- @r1 Basis used by the cash | $30,000 | @r1b $70,000
- @r2 Gain | 0 | @r2b! ==@r2b+0.5 15,000==
- @r3 Her basis in the land | 40,000 | @r3b! 0
note @no Never a loss ;; She is still a partner, so any basis left over stays with her
```

There's one thing that makes a gain right away, and that's too much cash. [r1] Give her $85,000 in cash, with the same land. [r1b] Her basis covers $70,000 of it. [r2] What about the rest? [pause 2] [r2b] It's a $15,000 gain, usually capital. [r3] And the land comes last, so there's nothing left for it. [r3b] Its basis is zero. Could it go the other way, and give her a loss? [no] Not in a current distribution. She's still a partner, so whatever basis is left just stays in her interest. Losses have to wait for the next video.

## What counts as cash (counts)

```screen
# Two things count as cash
buckets h=180
- @k1 ![basis-two-way-tanks] Marketable securities
  - @k1a Stock that anyone can sell
  - @k1b Generally in at its value
- @k2 ![one-van] A smaller share of the debt
  - @k2a Birch pays off a $40,000 loan
  - @k2b ==@k2b+1 Nadia's 25% is $10,000==
--- @both
# The loan uses up basis before the land does
[left 68]
table Nadia's outside basis | Amount
- @m1 Before anything happens | $70,000
- @m2 Cash | (30,000)
- @m3 Her share of the loan that is gone | (10,000)
- (total) @m4! Left for the land | $30,000
[right]
image partners 1:1 w=360
```

Now, two things count as cash even when they don't look like it. [k1] One is marketable securities, like [k1a] stock in a public company. [k1b] Generally, that counts at its value. [k2] The other one's debt, and it's easy to miss. Her outside basis includes her share of what Birch owes. [k2a] Say that Birch pays off a $40,000 loan on the same day. [k2b] Nadia had 25% of that, so her share of the debt drops by $10,000. The tax law treats that as if somebody handed her $10,000. [both] So do it again. [m1] She starts with $70,000. [m2] Take off the cash, [m3] and take off the $10,000 of debt. [m4] Now there's only $30,000 left for the land. If a question mentions a loan, look at what happened to her share.

## More than one thing in the box (several)

```screen
# Inventory fills up before the land
[left 68]
bridge h=430 $
- @i0 (start) Outside basis | 70,000
- @i1 Cash | -30,000
- @i2 Young trees | -12,000
- @i3 (total) Left for the land | 28,000
[right]
image two-partners 1:1 w=370
--- @two
# Two fields share the shortfall
table The ten acres | Value | Birch's basis | Down to value | Nadia's basis
- @t1 North field | $30,000 | $45,000 | @v1! $30,000 | @w1! $21,000
- @t2 South field | 90,000 | 10,000 | @v2! 10,000 | @w2! 7,000
- (total) @t3 Both | $120,000 | $55,000 | @v3! $40,000 | @w3! $28,000
```

What if there's more than one kind of property? Go back to the $30,000 of cash, and forget about the loan. [i0] [i1] But this time, each partner also gets some young trees that Birch grows for sale. That's inventory. [i2] Nadia's share has a basis of $12,000 to Birch, and inventory gets its basis before land does. So she takes all $12,000. [i3] That leaves $28,000 for the land. [two] Now split those ten acres into two fields. [t1] [t2] [t3] Birch's basis in them is $55,000 together, and she only has $28,000. Which field gives up basis? [v1] First, cut any field that has a basis above its value, down to that value. That's the north field. [v2] [v3] Now they add up to $40,000, and it's still $12,000 too much. [w1] Split that by the basis they have left, 30 to 10. So the north field loses $9,000 more, [w2] and the south field loses $3,000. [w3] And there's her $28,000.

## The basis that got lost (lost)

```screen
# What happens to the basis that did not fit?
stack max=55 The ten acres in the first example: Birch's basis, $55,000
- @a green 40 $40,000 ;; Nadia's basis
- @b (hatch) 15 $15,000 ;; Lost
flow
- @f Does Birch have a Section 754 election? | No > It is gone
- @g (end) Birch adds $15,000 to the basis of its other land
```

One last question, and it's about Birch. In the first example, [a] the land had a basis of $55,000, and Nadia took only $40,000. [b] So where's the other $15,000? [f] If Birch doesn't do anything, it's just gone. But a partnership can make what's called a Section 754 election. [g] Then Birch adds the $15,000 to the basis of the land that it still has. That helps all of the partners, and we'll come back to that election in a few videos.

## The whole thing (recap)

```screen
# Pour out her basis in this order
[left 66]
recap
- @r1 Cash, securities, and debt relief | @r1b Gain only above her basis
- @r2 Receivables and inventory | @r2b Before other property
- @r3 Other property | @r3b The smaller of two numbers
- @r4 A loss | @r4b Never, while she is still a partner
[right]
image mailbox 1:1 w=360
```

So here's the order. [r1] Cash goes first, with public stock and any debt that she's rid of. [r1b] There's a gain only when that's more than her basis. [r2] Then receivables and inventory, [r2b] and [r3] then everything else. [r3b] Each time, she takes the partnership's basis, or what's left of her own, whichever is smaller. [r4] And there's never a loss [r4b] while she's still a partner.

## One from the book (question)

Now one from the book, with some cash and one piece of land. They give you the partnership's basis in the land, and they give you its value. You won't need both. Do it in order. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Take off the cash, then compare
[left 54]
table Alex's outside basis | Amount
- @a1 Before the distribution | $40,000
- @a2 Cash | (15,000)
- (total) @a3 Left for the land | $25,000
text @a4 The partnership's basis is $45,000, so he takes ==@a4+2 $25,000==
[right]
answers
- @ok $25,000
- @x1 $40,000 ;; Skips the cash
- @x2 $45,000 ;; Skips the limit
- @x3 $55,000 ;; The value, as from a corporation
```

[a1] Alex starts with $40,000. [a2] The cash comes off first, [a3] and that leaves $25,000. [a4] The partnership's basis in the land is $45,000. He takes the smaller one, [ok] so it's $25,000. [x1] $40,000 forgets to take off the cash. [x2] $45,000 just copies the partnership's basis, and he doesn't have that much. [x3] And $55,000 is what the land's worth. You'd use that if this came from a corporation.

## Where to go next (outro)

Nadia went home with $150,000, and she's still a partner. [links] There's a simulation on cpabear.com with three partners who take out different things on the same day, and a loan that gets paid off. It's free, and so is the chapter. [next] In the next video, somebody leaves for good. Then all of the basis has to go somewhere, and it can even turn into a loss. [date] See you there.
