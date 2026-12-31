---
number: 3.5
title: What frees a suspended loss: // a sale, a gift, or a death
subtitle: One loss, and four ways to let go of it
bear: lantern
links: At-risk and passive losses: the chapter, practice questions, and simulations
---

## Who gets the storage units? (hook)

```screen
[left 44]
image cash-chest 1:1 w=430
[right]
# Vince has $42,000 locked up. Who can open it?
list plain
- @h1 A stranger who wants to buy
- @h2 His sister, at the same price
- @h3 His daughter, as a gift
- @h4 Whoever is in his will
```

It's 2027, and Vince is tired of the storage units. They've cost him money, and there's $42,000 of losses in there that he's never been able to use. Now he wants out, and he has a few ways to do it. [h1] There's a stranger who wants to buy his share. [h2] His sister would buy it, too, for exactly the same price. [h3] He could give it to his daughter. [h4] Or he could just keep it, and leave it to somebody. It's the same share, and the same $42,000. But one of these gives him all of it right away, and one of them could waste most of it. [title] In this video, we'll try them one at a time, and see how much of the loss each one lets out.

## Why it is locked (rule)

```screen
# The loss comes out when his part is really over
cards 3 h=180
- @c1 ![loss-four-hurdles] :pie-chart: All of it ;; Not half of his share
- @c2 ![gift-estate-vault] :receipt: Taxed in full ;; Not a gift
- @c3 ![hurdles] :users: To an outsider ;; Not to family
note @w0 Until then, the units might still make it back ;; @w1 So the loss is not final
--- @facts
# If he sells it all, there is a gain, too
[left 68]
table His share of the storage units | 2027
- @f1 Adjusted basis | $50,000
- @f2 What it is worth | $62,000
- @f3 Losses still waiting | $42,000
[right]
image basis-two-way-tanks 1:1 w=360
```

In the netting video, that $42,000 couldn't touch what Vince earns at his print shop, because it's passive. But the law never says that the loss isn't real. It says to wait, [w0] because the units might still make the money back. [w1] So when do you know for sure? When he's completely out. That takes three things. [c1] He has to give up his whole share. [c2] The sale has to be taxed in full. [c3] And it has to go to somebody who isn't related to him. [facts] Here's what we need. [f1] His basis is $50,000, [f2] and his share is worth $62,000. The partnership has no debt. [f3] And all three of his investments break even this year, so he has no other passive income.

## A stranger buys it (sale)

```screen
# A real sale lets out all $42,000
[left 68]
table tight Sold to a stranger | Amount
- @s1 Price | $62,000
- @s2 His basis | (50,000)
- (total) @s3 Gain | $12,000
stack max=42000 His $42,000 of losses
- @s4 gray 12000 $12,000 ;; Covers the gain
- @s5 green 30000 $30,000 ;; Comes off anything, ==@s6 even wages==
[right]
image boat 1:1 w=360
```

First, the stranger. [s1] He pays $62,000, [s2] Vince's basis is $50,000, [s3] and there's a gain of $12,000. This is a full sale of everything, to an outsider, so the whole $42,000 is free. But it goes in order. [s4] The first $12,000 covers the gain. If he had other passive income, that would be next. [s5] And the last $30,000 isn't passive anymore. It can come off [s6] what he earns at the shop, or his interest, or anything else. But the $28,000 on the brewery stays where it is, because he hasn't sold that.

## His sister buys it (sister)

```screen
# The same price, and $30,000 stays locked
[left 66]
stack max=42000 Sold to a stranger
- gray 12000 $12,000 ;; Covers the gain
- green 30000 $30,000 ;; Comes off anything
stack max=42000 Sold to his sister
- @t2 gray 12000 $12,000 ;; Covers the gain
- @t3 (hatch) 30000 $30,000 ;; Waits until she sells to an outsider
[right]
image two-shops 1:1 w=370
```

Now change one thing. His sister buys it, for the same $62,000. The gain is still $12,000. But the units are still in the family, so nobody's really out. The loss isn't released. [t2] It can still cover the gain, because a gain on a passive investment is passive income, and that's what these losses are always good for. [t3] The other $30,000 stays locked. It doesn't go to his sister. It's still his, and it waits until she sells to somebody outside the family.

## Halfway out (part)

```screen
# He has to be out, and the gain has to be taxed
[left 68]
table If he sells | What is released
- @p1 Half of his share | @p1b Nothing
- @p2 All of it, paid over three years | @p2b A part each year, with the gain
note @p3 A third of the gain this year ;; @p4 A third of $42,000 = $14,000 released
[right]
image own-mirror 1:1 w=360
```

What if he does only part of it? [p1] If he sells half of his share, he's still in the business, [p1b] so nothing's released. [p2] What if he sells all of it, and the stranger pays him over three years? Then he's really out, but the gain comes in a little at a time, [p2b] and so do the losses. They follow the gain. [p3] If he reports a third of the gain this year, [p4] then a third of the $42,000 comes out. That's $14,000.

## He gives it away (gift)

```screen
# In a gift, the loss turns into basis
eq @g1 $50,000 | @g2 + $42,000 | @g3 = $92,000 of basis
svg h=330
<path d="M0 150H1680" stroke="var(--text)" stroke-width="3" data-at="g3" />
<g data-at="g4"><path d="M560 120V180" stroke="var(--text)" stroke-width="4" /><text x="560" y="232" text-anchor="middle" font-weight="500">$62,000</text><text class="ax" x="560" y="278" text-anchor="middle">Its value that day</text></g>
<g data-at="g3"><path d="M1120 120V180" stroke="var(--text)" stroke-width="4" /><text x="1120" y="232" text-anchor="middle" font-weight="500">$92,000</text><text class="ax" x="1120" y="278" text-anchor="middle">Her basis</text></g>
<text data-at="g5" x="1400" y="100" text-anchor="middle">A gain</text>
<text data-at="g6" x="280" y="100" text-anchor="middle">A loss</text>
<g data-at="g7"><rect data-fx="sweep" x="564" y="143" width="552" height="14" fill="var(--marker)" /><text x="840" y="100" text-anchor="middle" font-weight="500">Nothing</text></g>
<circle cx="560" cy="150" r="14" fill="var(--green)" data-at="g8" />
<text x="840" y="50" text-anchor="middle" data-at="g9">$30,000 never used</text>
```

Next, he gives it to his daughter. There's no sale, so there's no gain. And nobody deducts the $42,000. Not Vince, and not his daughter. So where does it go? [g1] It goes into the basis. He had $50,000, [g2] you add the $42,000 just before the gift, [g3] and she starts with $92,000. That sounds just as good. [g5] If she sells for more than $92,000, she has less gain to pay tax on. But look at what it's worth. It's worth less than her basis, [g4] so for a loss, she has to use the $62,000. [g6] She has a loss only if she sells for less than that. [g7] In between, she has nothing at all. [g8] So if she sells it for $62,000, the way he could have, she has no gain and no loss. $12,000 of the $42,000 saved her from a gain, [g9] and the other $30,000 never helps anybody.

## He keeps it to the end (try)

```screen
# How much goes on his last return?
[left 64]
table If he dies owning it | Amount
- @d1 His basis | $50,000
- @d2 What it is worth | $62,000
- @d3 Losses still waiting | $42,000
[right]
countdown
image keys 1:1 w=280
--- @work
# Death lets out only what the new basis does not cover
[left 68]
table On his final return | Amount
- @w1 Losses still waiting | $42,000
- @w2 The step-up, $62,000 - $50,000 | (12,000)
- (total) @w3 Deducted, against anything | $30,000
[right]
image seven-rentals 1:1 w=360
```

And the last one. Suppose that he keeps it, and he dies this year. [d1] His basis is $50,000, [d2] it's worth $62,000, [d3] and there's $42,000 waiting. Whoever gets it starts over, with a basis of what it's worth. So how much of the $42,000 can go on his final return? [stop] Stop the video here, and work it out. [pause 8] [work] [w1] Start with the $42,000. [w2] The new owner's basis goes up by $12,000, and nobody ever pays tax on that. So the law takes that much of the loss away. [w3] The other $30,000 goes on his last return, and it can come off anything. If you got $42,000, you treated it like a sale.

## Two more cases (others)

```screen
# An old loss keeps the lock that it came with
buckets h=180
- @o1 ![rental] He starts working at the brewery
  - @o2 It makes him $18,000 in 2028
  - @o3 The old loss covers that
  - @o4 $10,000 is still passive
- @o5 ![landlord] A loss stopped by basis
  - @o6 Lyle's $60,000 at the boatyard
  - @o7 He sells all of his stock
  - @o8 It is gone
```

Two more, because the exam likes them. Go back to the brewery, where Vince has $28,000 waiting. [o1] What if he starts working there himself, for more than 500 hours a year? The business isn't passive anymore, but the old losses still are. [o2] Say his share makes $18,000 in 2028. [o3] The old losses can cover that, because it's the same business. [o4] But the other $10,000 can't touch what he earns at the print shop. [o5] And do you remember Lyle, from the last video? [o6] He had $60,000 stuck at the boatyard, at the basis limit. That's a different lock. [o7] If he sells all of his stock, those losses don't come out. [o8] They're gone. So he should add basis before he sells.

## All four (recap)

```screen
# The same $42,000, let go four ways
svg h=580
<text x="0" y="48" font-weight="500" data-at="k1">A stranger</text>
<g data-at="k1"><bar x="400" y="8" width="357" height="56" class="gray" data-at="k1" /><bar x="769" y="8" width="900" height="56" class="green" data-at="k1" /><text class="ax" x="400" y="108">$12,000, the gain</text><text class="ax" x="769" y="108">$30,000, anything</text></g>
<text x="0" y="198" font-weight="500" data-at="k2">His sister</text>
<g data-at="k2"><bar x="400" y="158" width="357" height="56" class="gray" data-at="k2" /><bar x="769" y="158" width="900" height="56" class="hatch" data-at="k2" /><text class="ax" x="400" y="258">$12,000, the gain</text><text class="ax" x="769" y="258">$30,000 waits</text></g>
<text x="0" y="348" font-weight="500" data-at="k3">A gift</text>
<g data-at="k3"><bar x="400" y="308" width="1269" height="56" class="hatch" data-at="k3" /><text class="ax" x="400" y="408">$42,000 of basis, and some of it may be wasted</text></g>
<text x="0" y="498" font-weight="500" data-at="k4">A death</text>
<g data-at="k4"><bar x="400" y="458" width="357" height="56" class="hatch" data-at="k4" /><bar x="769" y="458" width="900" height="56" class="green" data-at="k4" /><text class="ax" x="400" y="558">$12,000 is gone</text><text class="ax" x="769" y="558">$30,000, anything</text></g>
```

So here they are together. [k1] The stranger opens all of it. $12,000 covers the gain, and $30,000 comes off anything. [k2] His sister lets out only enough to cover the gain. [k3] A gift gives nobody a deduction. It turns into basis, and some of that can be wasted. [k4] And a death lets out what's left after the step-up. So when you see a sale in a question, the first thing to check is who's buying.

## One from the book (question)

Here's one from the chapter. Skyler sells everything, for what it's worth. Read who the buyer is, and then read what kind of income the question asks about. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A brother is not an outsider
[left 54]
table Skyler's sale | Amount
- @a1 Losses still waiting | $40,000
- @a2 Cover the gain, which is passive | (10,000)
- (total) @a3 Still locked | $30,000
- @a4 Against nonpassive income | $0
[right]
answers
- @ok $0
- @x1 $10,000 ;; That is passive income
- @x2 $30,000 ;; Treats him as a stranger
- @x3 $40,000 ;; Skips the gain, too
```

The buyer is Skyler's brother, so nothing's released. [a1] There's $40,000 waiting, [a2] and $10,000 of it covers the gain. [a3] The other $30,000 stays locked. [a4] And against nonpassive income, [ok] it's zero. Now the wrong answers. [x1] The $10,000 is used, but the gain that it covers is passive income. [x2] $30,000 is the right answer if a stranger buys it. [x3] And $40,000 lets everything out, and forgets about the gain.

## Where to go next (outro)

So before you use a suspended loss, ask how the owner let go. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you let out one couple's suspended losses. [next] We gave those storage units away without asking about one thing, the gift tax. In the next video, we'll find out which gifts count for it, and which ones never do. [date] See you there.
