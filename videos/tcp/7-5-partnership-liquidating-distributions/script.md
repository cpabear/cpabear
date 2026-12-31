---
number: 7.5
title: Cashing a partner out: // liquidating distributions
subtitle: This time, all of the basis has to go somewhere
bear: jumping-for-joy
links: Partnerships: the chapter, a simulation, and practice questions
---

## Ivan retires (hook)

```screen
# Ivan is leaving Birch Partners
[left 48]
image handshake 1:1 w=430
[right]
table Ivan takes home | Value
- @c Cash | $20,000
- @i Young trees | 24,000
- @l Land | 95,000
- (total) @t All of it | $139,000
text @own His basis in Birch: **$96,000**
```

After thirty years of growing trees, Ivan is done. He's leaving Birch Partners, and he won't own any part of it after today. For his share, [c] the partnership gives him $20,000 in cash, [i] some young trees, [l] and some land. [t] It's worth $139,000. [own] Ivan has $96,000 of basis in his interest. All these years, that's what let him take things out without tax. But today his interest disappears. So where does the basis go? [title] In this video, we'll put every dollar of it into a box, and you'll see the one time when a partner gets to deduct a loss.

## One more rule than last time (rule)

```screen
# His basis cannot stay in the partnership
table | He stays a partner | He leaves
- @a Cash comes off first | Yes | @a1 Yes
- @b Too much cash is a gain | Yes | @b1 Yes
- @g Basis left over | Stays in his interest | @g1 ==@g1+0.6 Goes into the property==
- @d A loss | Never | @d1 Sometimes
```

In the last video, Nadia took some property and stayed. Most of those rules are the same when somebody leaves. [a] Cash comes off first, [a1] and [b] too much cash [b1] is a gain. [g] Here's what's different. If Nadia had any basis left over, it stayed in her interest. Ivan doesn't have an interest anymore. [g1] So whatever's left gets pushed into the property that he takes, even if that's more basis than the partnership had. [d] And if there's nowhere to push it, [d1] he might get a loss.

## Three boxes (boxes)

```screen
# Fill the boxes from left to right
svg h=590
<g data-at="b1" data-fx="fade"><column x="60" y="350" width="260" height="140" class="green" /></g>
<text x="190" y="544" text-anchor="middle" font-weight="500">Cash</text><g data-at="b1"><text class="ax" x="190" y="588" text-anchor="middle">$20,000</text></g>
<g data-at="b2!" data-fx="fade"><column x="560" y="378" width="260" height="112" class="green" /></g>
<g data-at="p2" data-fx="fade"><path d="M530 374H850" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 10" fill="none" /></g><g data-at="p2"><text x="690" y="342" text-anchor="middle">Birch's basis, $16,000</text></g>
<text x="690" y="544" text-anchor="middle" font-weight="500">Young trees</text><g data-at="b2!"><text class="ax" x="690" y="588" text-anchor="middle">$16,000</text></g>
<g data-at="b3!" data-fx="fade"><column x="1060" y="70" width="260" height="420" class="green" /></g>
<g data-at="p3" data-fx="fade"><path d="M1030 315H1350" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 10" fill="none" /></g><g data-at="p3"><text x="1374" y="327">Birch's basis,<tspan x="1374" dy="44">$25,000</tspan></text></g>
<text x="1190" y="544" text-anchor="middle" font-weight="500">Land</text><g data-at="b3!"><text class="ax" x="1190" y="588" text-anchor="middle">$60,000</text></g>
<path d="M30 492H1350" stroke="var(--text)" stroke-width="3" />
--- @add
# Every dollar has a box
[left 70]
table Ivan's $96,000 of basis | Birch had | Ivan takes
- @t1 Cash | $20,000 | $20,000
- @t2 Young trees | 16,000 | 16,000
- @t3 Land | 25,000 | ==@t3+1 60,000==
- (total) @t4 All of it | $61,000 | $96,000
text @wait The trees and the land are worth $43,000 more than his basis
[right]
image scorp-basis-waterfall 1:1 w=340
```

So picture three boxes: cash, trees, and land. Birch doesn't owe anybody any money, so there's no debt to worry about. And Ivan takes only his own share of the trees, so nobody's trading inventory for land. [b1] The cash box takes $20,000. That leaves $76,000. [p2] The trees go next. Birch grows them to sell, so they're inventory, and Birch's basis in them is $16,000. Inventory can take that much, and not a dollar more. [b2] So the box is full at $16,000, and there's $60,000 left. [p3] The land's last. Birch's basis in it is only $25,000. How much does Ivan take? [pause 3] [b3] All $60,000. Land doesn't have a lid on it. [add] Look at the two columns. [t1] The cash is the same, [t2] the trees are the same, [t3] and the land soaks up the rest. [t4] He's used all $96,000, so there's no gain, and there's no loss. [wait] Not yet, anyway. The trees and the land are worth $43,000 more than his basis in them, and that waits until he sells.

## Two fields (fields)

```screen
# Extra basis goes where the gain is
table The land is two fields | Creek field | Hill field | Both
- @f1 Birch's basis | $15,000 | $10,000 | $25,000
- @f2 Value | 25,000 | 70,000 | 95,000
- @f3 Gain inside | 10,000 | 60,000 | 70,000
- @f4 Share of the extra $35,000 | @f4b! 5,000 | @f4c! 30,000 | @f4d! 35,000
- (total) @f5! Ivan's basis | $20,000 | $40,000 | $60,000
```

What if the land is two separate fields? Then he has to split the $60,000. [f1] Each field starts with Birch's basis. That uses up $25,000, and there's another $35,000 to hand out. Who gets it? It goes to the property that's gone up in value, so look at the gain inside each one. [f2] [f3] The creek field has $10,000 of gain, and the hill field has $60,000. That's 1 to 6. [f4] So split the $35,000 the same way. [f4b] $5,000 goes to the creek, [f4c] and $30,000 goes to the hill. [f4d] [f5] That's $20,000 and $40,000. It only goes up to each field's value this way. If there were still some left after that, you'd split it by value.

## When there is a loss (loss)

```screen
# Take the land away, and there is no box left
[left 66]
stack max=96 Ivan's basis, $96,000
- @s1 gray 50 $50,000 ;; Cash
- @s2 gray 16 $16,000 ;; Trees
- @s3! (hatch) 30 $30,000 ;; Nowhere to go
text @s4 That is a ==@s4+0.8 $30,000 capital loss==
[right]
image partnership-basis-stepup 1:1 w=370
--- @only
# A partner has a loss only when all of this is true
[left 64]
list ticks
- @k1 His whole interest ends
- @k2 He gets nothing but cash, receivables, and inventory
- @k3 Their basis is less than his own
text @w With one old wheelbarrow, ==@w+2 there is no loss==
[right]
image partners 1:1 w=380
```

Now take the land away. Say that Birch gives him $50,000 in cash, and the same trees. [s1] The cash takes $50,000 of his basis. [s2] The trees take $16,000, and they're full. [s3] That leaves $30,000, and there's no box for it. [s4] So it's a loss, and it's capital. [only] That's the one time it happens. [k1] His whole interest has to end. [k2] He can't get anything except cash, unrealized receivables, and inventory. [k3] And their basis has to be less than his. [w] So if Birch throws in one old wheelbarrow, there's no loss. The wheelbarrow takes the whole $30,000 of basis, and he'd have to sell it to get his loss.

## When there is a gain (gain)

```screen
# Too much cash is still a gain
[left 68]
table Ivan's basis is $96,000 | Amount
- @g1 Cash | $110,000
- @g2 His basis | (96,000)
- (total) @g3 Capital gain | $14,000
text @g4 Nothing is left for the trees or the land, so their basis is ==@g4+3 zero==
[right]
image basis-two-way-tanks 1:1 w=360
```

The other way around is easier. [g1] Say that he gets $110,000 in cash, and the trees and the land, too. [g2] His basis covers $96,000 of the cash. [g3] So he has a gain of $14,000 today. [g4] And there's nothing left for the other two boxes, so he takes the trees and the land at zero. He'll pay for that when he sells them.

## What he takes with him (later)

```screen
# Birch's history comes home with him
timeline 0..10
- @y0 0 ^ Ivan leaves
- @y5 5 ^ Five years
- @y1 span green 0..5 Ordinary gain on the trees
- @y2 span gray 5..10 Depends on how he holds them
table The other property | When he sells it
- @z1 Unrealized receivables | Always ordinary
- @z2 The land, held as an investment | @z2b Birch's years count as his
```

One more thing goes home with him, and it's the kind of income. [y0] Ivan isn't in the tree business now. Maybe he plants them behind his house, just to look at. [y1] If he sells them within five years, the gain is still ordinary. [y5] [y2] After that, it depends on how he's been holding them. [z1] Receivables that nobody's paid tax on are worse. Those are ordinary forever. [z2] And the land? He gets credit for the time that Birch owned it. [z2b] If they bought it ten years ago, it's long-term on the day that he gets it.

## Back at the partnership (birch)

```screen
# With a Section 754 election, Birch adjusts, too
[left 68]
table What happens to the partner | Birch's other property
- @e1 Has a gain | Basis goes up
- @e2 Takes less basis than Birch had | Basis goes up
- @e3 Has a loss | @e3b Basis goes down
- @e4 Takes more basis than Birch had | @e4b Basis goes down
text @e5 Ivan took $35,000 more, so Birch's other land goes ==@e5+4 down $35,000==
[right]
image two-partners 1:1 w=360
```

What does all of this do to Birch? If it doesn't have a Section 754 election, usually nothing. If it does have one, then it has to balance things out. [e1] When a partner has a gain, Birch's other property gets that much more basis. [e2] The same goes for a partner like Nadia, who took land at less than Birch's basis. [e3] And it runs backward. A loss [e3b] takes basis away from Birch, [e4] and so does a partner who takes more basis [e4b] than Birch had. [e5] That's Ivan. His land went from $25,000 to $60,000, so Birch takes $35,000 off the land that it keeps. If those cuts came to more than $250,000, Birch would have to make them even with no election.

## The whole thing (recap)

```screen
# Empty his basis into the boxes
[left 66]
recap
- @r1 Cash | @r1b First, and a gain if it is too much
- @r2 Receivables and inventory | @r2b Up to the partnership's basis
- @r3 Other property | @r3b All that is left
- @r4 No other property | @r4b What is left is a capital loss
[right]
image one-van 1:1 w=360
```

So here's the order. [r1] Cash first, [r1b] and it's a gain if it's more than his basis. [r2] Receivables and inventory next, [r2b] but never above the partnership's basis. [r3] Then everything else [r3b] takes all of what's left. [r4] And if there isn't anything else, [r4b] what's left is a capital loss.

## One from the book (question)

Here's one from the book, with the same three boxes. They want the basis in the land. You'll have more basis than the partnership did, so don't let that scare you. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The land takes all that is left
[left 54]
table Alex's outside basis | Amount
- @a1 Before the distribution | $90,000
- @a2 Cash | (20,000)
- @a3 Inventory, at Grizzly's basis | (30,000)
- (total) @a4 Into the land | $40,000
[right]
answers
- @ok $40,000
- @x1 $50,000 ;; What the land is worth
- @x2 $60,000 ;; Skips the cash
- @x3 $70,000 ;; Skips the inventory
```

[a1] Alex has $90,000 of basis. [a2] The cash takes $20,000. [a3] The inventory takes $30,000, and that's the partnership's basis, not the $32,000 it's worth. [a4] So the land gets [ok] $40,000. The partnership only had $25,000 in it, and that's fine. [x1] $50,000 is what the land's worth, and you don't need it. [x2] $60,000 never took off the cash. [x3] And $70,000 skipped a box. It went from the cash to the land, and left the inventory with nothing.

## Where to go next (outro)

Ivan's basis is all in boxes now, and he's a happy man with a truck full of trees. [links] There's a simulation on cpabear.com where a partner's cashed out of a lumber mill with cash, receivables, inventory, and two pieces of land. It's free, and so is the chapter. [next] In the next video, a partner leaves in a different way. She sells her interest to somebody else, and part of her gain turns out to be ordinary income. [date] See you there.
