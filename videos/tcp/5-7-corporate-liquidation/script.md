---
number: 5.7
title: Closing a C corporation: // one gain, taxed twice
subtitle: The company pays first, and then the owner does
bear: lantern
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Everything goes to Marisol (hook)

```screen
[left 44]
image lastday 1:1 w=430
[right]
# Marisol is closing Polar Inc.
table What Polar has | Amount
- @l Land | $390,000
- @c Cash | 83,000
- (total) @t All of it | $473,000
text @k! After tax, she keeps ==@k+0.8 $314,800==
```

A few videos ago, Marisol traded her land for stock in Polar, and most of her gain got to wait. Now it's years later. She owns the whole company, and she's ready to stop. [l] Polar has that land, and it's worth $390,000 now. [c] It has $83,000 in cash, and no debts. [t] So that's $473,000, and all of it goes to her. How much does she keep? [k] About two thirds. The other $158,200 is tax. [title] That's because two people have a gain here, the company and the owner, and they both have to pay. In this video, we'll go through each side. Then we'll look at losses, at debts, and at the one kind of owner that pays nothing.

## First, the company (company)

```screen
# The company is taxed as if it sold the land
[left 68]
bridge h=400 $
- @v (start) What the land is worth | 390000
- @b Polar's basis | -90000
- @g (total) green Polar's gain | 300000
eq @t1 $300,000 | @t2 × 21% | @t3 **= $63,000**
text @c Cash left for Marisol: $83,000 - $63,000 = ==@c2 $20,000==
[right]
image section-351-control 1:1 w=370
```

Start with the company, because its tax comes out of what she gets. When a corporation closes and gives away what it has, it's taxed as if it sold every piece. [v] The land is worth $390,000. [b] Polar's basis is $90,000, from that first trade with Marisol. [g] So it has a gain of $300,000. Nobody bought anything, and it doesn't matter. This is the last chance to tax the company, because tomorrow there won't be one. [t1] A corporation pays 21%, [t2] [t3] so that's $63,000. [c] And it has to pay that before it closes, out of the $83,000. [c2] That leaves $20,000 of cash for Marisol.

## Then, the owner (owner)

```screen
# Then the owner is taxed as if she sold her stock
bridge h=225 $
- (start) What the land is worth | 390000
- Polar's basis | -90000
- (total) Polar's gain | 300000
bridge h=255 $
- @a (start) What Polar had | 473000
- @x Polar's tax | -63000
- @b Her basis in the stock | -10000
- @g (total) green Marisol's gain | 400000
--- @same
# The same $300,000 is inside both of them
svg h=430
<g data-at="s1"><text x="0" y="36" font-weight="500">Polar's gain: $300,000</text></g>
<bar x="0" y="66" width="1254" class="green" data-at="s1" />
<g data-at="s2"><text x="0" y="246" font-weight="500">Marisol's gain: $400,000</text></g>
<bar x="0" y="276" width="1254" class="green" data-at="s2" />
<bar x="1266" y="276" width="414" class="gray" data-at="s2+0.6" />
<g data-at="s2+0.6"><text class="ax" x="0" y="402">The land went up</text><text class="ax" x="1266" y="402">Everything else</text></g>
text @e For a closing, don't look for E&P: ==@e+1.4 it's all payment for her stock==
```

Now here's Polar's side again, with Marisol's side under it. [a] Polar had $473,000. [x] Take off the tax that it paid, and she really gets $410,000, the land and the last of the cash. What did she give for it? Her stock. So it's as if she sold her shares for $410,000. [b] Her basis in them is only $10,000, from that first trade, [g] so she has a capital gain of $400,000. [same] Now put the two gains side by side. [s1] Polar was taxed because the land went up by $300,000. [s2] And her stock went up because the land did, so that same $300,000 is in her gain, too. That's what people mean by two levels of tax. [e] And notice that we didn't look at earnings and profits here, the way you would for a dividend. When a company closes, it's all payment for the stock.

## What's left (total)

```screen
# A third of it goes to tax
table | Gain | Rate | Tax
- @p Polar | $300,000 | 21% | @p1 $63,000
- @m Marisol | $400,000 | 23.8% | @m1 95,200
- (total) @t Total | | | @t1 $158,200
note @c She gets $20,000 of cash, and owes $95,200 ;; @c2 Her basis in the land is $390,000, so she can sell it with no more gain
```

[p] [p1] Polar pays $63,000. [m] For Marisol, say that she has a lot of other income. Then her rate is 20%, and 3.8% more, because this is investment income. [m1] That's $95,200. [t] [t1] Together, it's $158,200, a third of what the company had. Now look at what she has in her hands. [c] She owes $95,200, and she only got $20,000 of cash. So she may have to sell the land to pay her tax. [c2] The good news is that her basis in it is what it's worth, $390,000. Both of the gains have been taxed, so if she sells it for that, there's no more gain. That's the end of the waiting.

## When something went down (loss)

```screen
# When the company closes, a loss counts, too
[left 68]
eq @w $10,000 value | @w2 - $60,000 basis | @w3 **= $50,000 loss**
table If Polar gives away an old machine | Loss it can use
- @a As a dividend | @a1 $0
- @b When it closes | @b1 ==@b1+0.6 $50,000==
[right]
image milk-dividend 1:1 w=360
--- @m
# But not if she put it in just before the end
timeline 0..8 pad=170 w=440
- @s span green 3..8 The last five years
- @m 5 Machine goes in ;; Three years before
- @c 8 Polar closes
table Where the machine came from | Loss it can use
- @d Polar bought it | @d1 $50,000
- @e Marisol put it in, for stock | @e1 $0
note @r When one owner has more than half ;; @r2 If the machine goes to that owner alone, the loss doesn't count
```

What if something in the company has gone down? Say that Polar also has an old machine. [w] It's worth $10,000, [w2] and its basis is $60,000, [w3] so there's a $50,000 loss in there. [a] In a dividend, [a1] the company gets nothing for that. [b] But when it closes, [b1] the loss counts, and it comes off the gain on the land. There are two limits, though, and they're both about somebody who owns more than half of the stock, like Marisol. [m] Say that she put the machine into Polar herself, for stock, three years [c] before the end. [s] That's inside the last five years. [d] [d1] If Polar had bought it, the loss would be fine. [e] But when it came in from an owner, for stock, [e1] the whole loss is gone. The law doesn't want people to bring in old losses just before they close. [r] The second limit is about who gets it. [r2] If there are other owners, and the machine goes only to her, that loss is gone, too.

## With a mortgage (try)

```screen
[left 58]
# Wren closes a company with a mortgage
table What we know | Amount
- @v The building is worth | $500,000
- @b The company's basis in it | $180,000
- @m The mortgage on it | $150,000
- @s Wren's basis in her stock | $90,000
[right]
countdown Find three numbers
image equal-shares 1:1 w=280
```

Your turn, with a debt this time. Wren owns all of another C corporation, and she's closing it. [v] It has a building that's worth $500,000, [b] with a basis of $180,000. [m] There's a $150,000 mortgage, and Wren takes it over. [s] Her basis in the stock is $90,000. The company has just enough cash to pay its own tax, so there's nothing else for her. Find the company's gain, Wren's gain, and her basis in the building. [stop] Stop the video here, and work it out. [pause 8]

## The debt is on her side (solved)

```screen
# The mortgage comes off Wren's side
table | The company | Wren
- @v Worth | @v1 $500,000 | @v2 $500,000
- @m The mortgage | @m1 0 | @m2 (150,000)
- @b Basis | @b1 (180,000) | @b2 (90,000)
- (total) @g Gain | @g1 $320,000 | @g2 $260,000
- @k Basis in the building | | @k1 ==@k1+0.6 $500,000==
small @o If the mortgage was $600,000, the company would use $600,000 as the value
```

[v] [v1] The company is taxed as if it sold the building for $500,000. [m] [m1] The mortgage doesn't change that. [b] [b1] So take off its basis, [g] [g1] and the gain is $320,000. [v2] Wren gets the same building, [m2] but she gets the debt, too, so take that off. [b2] Then her stock, [g2] and her gain is $260,000. [k] And her basis in the building [k1] is the full $500,000. She still has to pay that mortgage, so don't take it off again. [o] There's one time when a mortgage does change the company's side. If it's more than the building is worth, use the mortgage as the value.

## When a company owns it (parent)

```screen
# A parent with 80% doesn't pay, and nothing starts over
table | A person | A parent with 80%
- @g The company's gain | @g1 Taxed | @g2 Not taxed
- @o The owner's gain | @o1 Taxed | @o2 Not taxed
- @b Basis in the property | @b1 What it's worth | @b2 The same as before
- @n Old losses and E&P | @n1 Gone | @n2 Go to the parent
```

One kind of owner is different. Say that the owner isn't a person, but another corporation, and it has at least 80% of the stock. [g] [g1] [g2] Now the company isn't taxed on what it gives to its parent, [o] [o1] [o2] and the parent isn't taxed, either. Why not? Nothing has left the corporate family. The property moved from one pocket to another. [b] [b1] But nobody was taxed, so the basis can't go up. [b2] The parent keeps the old one, and the gain is still in there. [n] [n1] The old losses and the E&P [n2] move up to the parent, too.

## The whole thing (recap)

```screen
# Two sales that never happened
table | The company | A person who owns it
- @a As if | @a1 It sold everything | @a2 They sold the stock
- @b A gain | @b1 Taxed at 21% | @b2 Capital gain
- @c A loss | @c1 Counts, most of the time | @c2 Capital loss
- @d A mortgage | @d1 The lowest value to use | @d2 Comes off what they got
```

So when a C corporation closes, picture two sales. [a] [a1] The company sold everything that it had, [a2] and the owner sold the stock. [b] [b1] The company pays its tax first, [b2] and the owner is taxed on what's left. [c] [c1] A loss counts for the company, unless somebody has more than half, and one of those two limits fits. [c2] For the owner, it's a capital loss. [d] [d1] And a mortgage sets the lowest value that the company can use, [d2] and it comes off what the owner got.

## One from the book (question)

Here's one from the chapter. Panda Industries closes, and Kim takes some land with a mortgage on it. It asks for Panda's gain, so be careful which numbers are Panda's. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The mortgage is more than the land is worth
[left 54]
table Panda's land | Amount
- @a What it's worth | $100,000
- @m The mortgage | $130,000
- (label) @u Use the bigger one |
- @v Value to use | $130,000
- @b Panda's basis | (40,000)
- (total) @g Panda's gain | $90,000
[right]
answers
- @x0 $0 ;; Nothing left for Kim
- @x3 $30,000 ;; Only the extra debt
- @x6 $60,000 ;; Uses the real value
- @ok $90,000
```

[a] The land is worth $100,000, [m] but there's $130,000 owed on it. [u] So Panda has to use the bigger one. [v] $130,000, [b] less its basis of $40,000, [g] [ok] is $90,000. Panda got to use that borrowed money, and it won't be the one that pays it back. Kim's basis and the cash don't matter here. They're for Kim's side. Now the wrong answers. [x0] Zero says that land with too much debt is worth nothing, so there's no gain. [x3] $30,000 counts only the part of the debt that's over the value. [x6] And $60,000 uses what the land is really worth.

## Where to go next (outro)

So before you close a company, find both gains, and find the cash to pay for them. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this. [next] In the next video, the company doesn't close. Somebody buys it, because it has big losses from the past. We'll see how much of those they can really use. [date] See you there.
