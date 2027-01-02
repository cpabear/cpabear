---
number: 5.7
title: Closing a C corporation: // one gain, taxed twice
subtitle: The company pays first, and then the owner does
bear: lantern
voice: Gillian
spoken: shine
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Everything goes to Marisol (hook)

```screen
# Closing a C corporation: __@a1 one gain, two taxes__
[left 38]
image lastday 1:1 w=450 | @mar Marisol
[right]
list plain
- @tr She traded her land // for __@tr1 Polar Inc.'s stock__
- @wt Her gain __@wt1 got to wait__
- @ow Now she owns it all, and __@ow1* she's closing it__
--- @has
# What does __@ti0 the company have__?
[left 36]
image empty-lot 1:1 w=430
[right]
table Polar Inc. has no debts | Amount
- @l Land | ((@l1=black $390,000))
- @c Cash | ((@c1=black 83,000))
- (total) @t All of it | ((@t1 $473,000))
--- @k
# How much of it __@ti2 does she keep__?
stack max=473 Marisol gets everything
- @k0 green 314.8 __@k1 $314,800__ ;; She keeps it
- @k2 gray 158.2 __@k3=yellow $158,200__ ;; Tax
text @w The company and the owner __@w1* both have a gain__
```

When a C corporation closes, [a1] one gain can be taxed twice. Take [mar] Marisol. [tr] She traded her land for [tr1] stock in Polar, [wt] and most of her gain [wt1] got to wait. Now it's years later. [ow] She owns the whole company, and [ow1] she's ready to stop. [has] So what does [ti0] the company have? [l] Polar still has that land, and it's worth [l1] $390,000 now. [c] It has [c1] $83,000 in cash, and no debts. [t] So that's [t1] $473,000, and all of it goes to her. [k] How much [ti2] does she keep? [k0] About two thirds, or [k1] $314,800. [k2] The other [k3] $158,200 is tax. [w] That's because two people have a gain here, the company and the owner, [w1] and they both have to pay. [title] In this video, we'll go through [company] the company's side, [owner] and then the owner's. Then we'll look at [loss] losses, [debt] at debts, [parent] and at the one kind of owner that pays nothing.

## First, the company (company)

```screen
# It is as if Polar Inc. __@ti1 sold everything__
[left 38]
image land-deal 1:1 w=450
[right]
list plain
- @n0 The company's tax __@n0b comes first__
- @n1 Nobody __@n1b bought anything__
- @n2 But the law taxes it __@n2b like a sale__
- @n4 Every piece counts, __@n4b even its good name__
- @n3 It's __@n3b* the last chance__ to tax the company
--- @gn
# So what is __@ti2 the company's gain__?
bridge h=390 $
- @v (start) What the land // is worth | ((@v1=black 390000))
- @b The company's // basis | ((@b1=black -90000))
- @g (total) Its gain | ((@g1 300000))
eq @t2 21% of $300,000 | @t3 **= __@t4 $63,000__ of tax**
--- @csh
# The tax comes out of __@ti3 the cash__
stack max=83 Polar Inc.'s cash: __@d1 $83,000__
- @d2 gray 63 __@d3=yellow $63,000__ ;; The company's tax
- @d4 green 20 __@d5 $20,000__ ;; For Marisol
```

[n0] Start with the company, because its tax [n0b] comes out of what she gets. When a corporation closes and gives away what it has, it's taxed [ti1] as if it sold every piece. [n1] Nobody [n1b] bought anything, [n2] but [n2b] that doesn't matter. [n4] And every piece counts, the land, the tools, and [n4b] even a good name that the company has built up, if somebody would pay for it. [n3] This is [n3b] the last chance to tax the company, because tomorrow there won't be one. [gn] So [ti2] what's its gain? [v] The land is worth [v1] $390,000. [b] Polar's basis is [b1] $90,000, from that first trade with Marisol. [g] So it has a gain of [g1] $300,000. [t2] A corporation pays 21%, [t3] so that's [t4] $63,000. [csh] And it has to pay that before it closes, [ti3] out of its cash. [d1] It had $83,000. [d2] Take off [d3] the $63,000, [d4] and that leaves [d5] $20,000 of cash for Marisol.

## Then, the owner (owner)

```screen
# It is as if she __@ti1 sold her stock__
[left 36]
image shares 1:1 w=430
[right]
table Marisol, when it closes | Amount
- @a The land | ((@a1=black $390,000))
- @x The cash that's left | ((@x1=black 20,000))
- (total) @ab All that she gets | ((@ab1=black $410,000))
- @b Her basis in the stock | ((@b1=black (10,000)))
- (total) @g Her gain | ((@g1 $400,000))
--- @same
# The __@ti2 same $300,000__ is inside both of them
svg h=430
<g data-at="s1"><text x="0" y="36" font-weight="500" hl="s1b">The company's gain: $300,000</text></g>
<bar x="0" y="66" width="1179" class="green" data-at="s1" />
<g data-at="s2"><text x="0" y="246" font-weight="500" hl="s2b">Marisol's gain: $400,000</text></g>
<bar x="0" y="276" width="1179" class="green" data-at="s3" />
<bar x="1191" y="276" width="389" class="gray" data-at="s2+0.6" />
<g data-at="s3+0.3"><text class="ax" x="0" y="402" hl="s3+0.8">The land went up</text></g><g data-at="s2+0.6"><text class="ax" x="1191" y="402">Everything else</text></g>
text @e That's __@e1* two levels of tax__
--- @noep
# When it closes, __@ti3 don't look for E&P__
cards h=270
- @h1 ![check] A payment while it runs ;; E&P first, // so __@h1b a dividend__
- @h2 ![closed-store] The last payment ;; Payment __@h2b* for her stock__, // so a capital gain
--- @rd
# What if Reed had bought __@ti4 a quarter of it__?
[left 36]
image polar-portrait 1:1 w=410
[right]
table Reed, when it closes | Amount
- @j1 A quarter of the $410,000 | ((@j1b=black $102,500))
- @j2 What he paid for his stock | ((@j2b=black (110,000)))
- (total) @j3 His loss | ((@j3b=black ($7,500)))
text @j4 Each owner uses __@j4b* their own basis__
```

Now Marisol. What did she give for all of this? Her stock. So it's as if [ti1] she sold her shares. [a] For them, she gets [a1] the land, worth $390,000, [x] and [x1] the last $20,000 of cash. [ab] That's [ab1] $410,000. [b] Her basis in the shares is only [b1] $10,000, from that first trade, [g] so she has a capital gain of [g1] $400,000. [same] Now put the two gains side by side. [s1] Polar was taxed [s1b] on $300,000, because the land went up. [s2] Marisol is taxed [s2b] on $400,000. [s3] Her stock went up because the land did, so [ti2] that same $300,000 is in her gain, too. [e] That's what people mean by [e1] two levels of tax. [noep] And notice that we [ti3] didn't look at {E&P|E and P}, the earnings and profits. [h1] When a company pays its owner while it's running, that comes first, [h1b] and there can be a dividend. [h2] But when it closes, [h2b] it's all payment for the stock. [rd] What if she weren't the only owner? Say that last year, Reed bought [ti4] a quarter of her stock, for $110,000. When Polar closes, [j1] he gets a quarter of everything, or [j1b] $102,500. [j2] Take off [j2b] what he paid, [j3] and he has [j3b] a loss of $7,500. It's a capital loss, because it's as if he sold his shares. [j4] So each owner uses [j4b] their own basis. One of them can have a gain, and the other one a loss.

## What's left (total)

```screen
# __@ti1=yellow A third of it__ goes to tax
table Who pays | Gain | Rate | Tax
- @p Polar Inc. | $300,000 | 21% | @p1 ((@p2=black $63,000))
- @m Marisol | $400,000 | __@m0 23.8%__ | @m1 ((@m2=black 95,200))
- (total) @t Total | | | @t1 ((@t2 $158,200))
small @r 23.8% is __@r1 20%__, and __@r2 3.8%__ on investment income
--- @hand
# But can she __@ti2 pay it__?
stack max=95.2 Her cash from the company
- @c1 green 20 __@c1b $20,000__
stack @c2 max=95.2 Her tax
- @c2 gray 95.2 __@c2b=yellow $95,200__
text @c3 She may have to __@c3b sell the land__
--- @wy
# What if the company __@ti4 sells the land first__?
table Marisol gets | The land | Cash only
- @o1 The company's tax | $63,000 | @o1a ((@o1b $63,000))
- @o2 Marisol's tax | 95,200 | @o2a ((@o2b 95,200))
- @o3 Cash in her hands | 20,000 | @o3a ((@o3b* 410,000))
--- @new
# Her basis in the land __@ti3 starts over__
[left 36]
image deed 1:1 w=430
[right]
table If she sells the land | Amount
- @z1 The price | $390,000
- @z2 Her basis | ((@z2b (390,000)))
- (total) @z3 Any more gain | ((@z3b $0))
text @z4 The waiting __@z4b is over__
```

So how much is the tax? [p] Polar [p1] pays [p2] $63,000. [m] For Marisol, say that she has a lot of other income. [r] Then her rate is [r1] 20%, [r2] and 3.8% more, because this is investment income. [m0] So that's 23.8%, [m1] or [m2] $95,200. [t] [t1] Together, it's [t2] $158,200, [ti1] a third of what the company had. [hand] But can she [ti2] pay it? [c1] The company gave her [c1b] $20,000 of cash, [c2] and she owes [c2b] $95,200. [c3] So she may have to [c3b] sell the land to pay her tax. [wy] What if [ti4] the company sells the land first, and hands her the cash? [o1] Its gain is the same, [o1a] so its tax is [o1b] the same. [o2] She gets the same value for her stock, [o2a] so her tax [o2b] is the same, too. [o3] The difference is [o3a] the cash. Now she has [o3b] $410,000 of it, and that's enough to pay. [new] And if she does take the land? Then her basis [ti3] starts over. [z1] Say that she sells the land for what it's worth. [z2] Her basis is [z2b] $390,000, too, [z3] so there's [z3b] no more gain. Both of the gains have been taxed, [z4] and the waiting [z4b] is over.

## When something went down (loss)

```screen
# What if the company also has __@ti1 a loss__?
[left 34]
image broken-melter 1:1 w=400
[right]
table An old machine | Amount
- @w What it's worth | $10,000
- @wb The company's basis | (60,000)
- (total) @w3 The loss | ((@w3b=black ($50,000)))
text @a1 In a dividend, it can use __@a2b=yellow $0__
text @b1 When it closes, it can use __@b2b $50,000__
--- @sav
# Then the loss __@ti2 comes off the gain__
bridge h=390 $
- @e1 (start) Gain on // the land | 300000
- @e2 Loss on // the machine | ((@e2b=black -50000))
- @e3 (total) Taxed | ((@e3b 250000))
eq @e4 21% of $50,000 | @e5 **= __@e5b $10,500__ less tax**
--- @lim
# But there are __@ti3 two limits__ for a big owner
text @y0 They are for an owner with __@y0b more than half__ of the stock
list numbers
- @y1 She put the machine in, for stock, // in __@y1b=yellow the last five years__ ;; __@y1c Even the later loss__ is gone
- @y2 Or it goes __@y2b=yellow to her alone__, // and not to the other owners
text @y3 Then the company's loss __@y3b=yellow doesn't count__
```

What if something in the company has gone down? Say that Polar [ti1] also has an old machine. [w] It's worth $10,000, [wb] and its basis is $60,000, [w3] so there's a [w3b] $50,000 loss in there. [a1] If Polar handed it out as a dividend, the company would get [a2b] nothing for that loss. [b1] But when it closes, [b2b] the loss counts. [sav] So [ti2] it comes off the gain on the land. [e1] [e2] Take [e2b] the $50,000 off the $300,000, [e3] and the company is taxed on [e3b] $250,000. [e4] At 21%, [e5] that saves it [e5b] $10,500. [lim] There are [ti3] two limits, though, [y0] and they're both about somebody who owns [y0b] more than half of the stock, like Marisol. [y1] Say that she put the machine into Polar herself, for stock, and that was in [y1b] the last five years. Then none of the loss counts, [y1c] even the part that came after that. The law doesn't want people to bring in old losses just before they close. [y2] And the second one is about who gets it. Say that there are other owners, and the machine goes [y2b] only to her. [y3] In both of these, [y3b] the company's whole loss is gone.

## With a mortgage (debt)

```screen
# Wren's company has __@ti1 a mortgage__
[left 36]
image building-with-its-debt 1:1 w=430
[right]
table What the company has | Amount
- @v A building, worth | ((@v1=black $500,000))
- @b The company's basis in it | ((@b1=black 180,000))
- @m The mortgage on it | ((@m1=black 150,000))
- @s Wren's basis in her stock | ((@s1=black 90,000))
text @en Its cash only pays __@en1 its own tax__
--- @cs
# The company's side __@ti2 doesn't change__
bridge h=400 $
- @c1 (start) What the // building is worth | ((@c1b=black 500000))
- @c2 The company's // basis | ((@c2b=black -180000))
- @c3 (total) Its gain | ((@c3b 320000))
--- @ws
# The mortgage comes off __@ti3 Wren's side__
bridge h=400 $
- @d1 (start) What she // gets | ((@d1b=black 500000))
- @d2 The mortgage // she takes over | ((@d2b=black -150000))
- @d3 Her basis in // the stock | ((@d3b=black -90000))
- @d4 (total) Her gain | ((@d4b 260000))
--- @wb
# And what is __@ti4 her basis in the building__?
stack max=500 The full value: __@f1 $500,000__
- @f2 green 350 __@f2b $350,000__ ;; What she got, after the debt
- @f3 gray 150 __@f3b $150,000__ ;; The debt she still has to pay
text @o A mortgage of __@o1 $600,000__? // Then the company uses __@o2* the mortgage as the value__
```

Now put a debt in. Wren owns all of another C corporation, and she's closing it. [v] It has a building that's worth [v1] $500,000, [b] with a basis of [b1] $180,000. [m] There's [ti1] a [m1] $150,000 mortgage, and Wren takes it over. [s] Her basis in the stock is [s1] $90,000. [en] The company has just enough cash to pay [en1] its own tax, so there's nothing else for her. [cs] Do the company first. [c1] It's taxed as if it sold the building for [c1b] $500,000. [ti2] The mortgage doesn't change that. [c2] Take off [c2b] its basis, [c3] and the gain is [c3b] $320,000. [ws] Now [ti3] Wren. [d1] She gets [d1b] the same building, [d2] but she gets [d2b] the debt, too, so take that off. [d3] Then take off [d3b] her basis in the stock, [d4] and her gain is [d4b] $260,000. [wb] And what's [ti4] her basis in the building? [f1] It's the full $500,000. [f2] She got [f2b] $350,000 of value, [f3] and she still has to pay [f3b] that mortgage, so don't take it off again. [o] There's one time when a mortgage does change the company's side. If it's more than the building is worth, [o1] say $600,000, [o2] the company uses the mortgage as the value.

## When a company owns it (parent)

```screen
# What if the owner is __@ti1 another corporation__?
[left 36]
image pocket-to-pocket 1:1 w=430
[right]
list plain
- @i1 The parent has __@i1b at least 80%__ of the stock
- @i2 __@i2b* Nobody is taxed__: // not the company, and not the parent
- @i3 The property went __@i3b from one pocket to another__
--- @cmp
# But nothing __@ti2 starts over__, either
table | A person | A parent with 80%
- @b Basis in the property | @b1 __@b1b What it's worth__ | @b2 __@b2b* The same as before__
- @n Old losses and E&P | @n1 __@n1b Gone__ | @n2 __@n2b* Go to the parent__
--- @min
# The parent has 90%, and __@ti3 Otis has 10%__
[left 34]
image panda-portrait 1:1 w=380
[right]
table He gets a small lot | The company | Otis
- @q1 What it's worth | $50,000 | $50,000
- @q2 Basis | ((@q2b=black (20,000))) | @q3 ((@q3b=black (15,000)))
- (total) @q4 Gain | ((@q4b $30,000)) | @q5 ((@q5b $35,000))
```

One kind of owner is different. Say that the owner isn't a person, but [ti1] another corporation, a parent, [i1] and it has [i1b] at least 80% of the stock. [i2] Now the company isn't taxed on what it gives to its parent, [i2b] and the parent isn't taxed, either. Why not? Nothing has left the corporate family. [i3] The property moved [i3b] from one pocket to another. [cmp] But nobody was taxed, so [ti2] nothing starts over. [b] With a person, [b1] the basis becomes [b1b] what the property is worth. [b2] A parent [b2b] keeps the old one, and the gain is still in there. [n] With a person, [n1] the company's old losses and its {E&P|E and P} [n1b] are gone. [n2] With a parent, [n2b] they move up. [min] And if somebody else has the rest, they don't get this rule. Say that the parent has 90%, [ti3] and Otis has 10%. The company gives him a small lot. [q1] It's worth $50,000, [q2] and the company's basis is [q2b] $20,000. [q4] So the company is taxed on [q4b] $30,000. [q3] His basis in his stock is [q3b] $15,000, [q5] so he's taxed on [q5b] $35,000. And if the lot had gone down, the company couldn't use that loss.

## The whole thing (recap)

```screen
# Two sales that __@ti1 never happened__
recap
- @r1 :building-2: The company | @r1b As if it __@r1c* sold everything__
- @r2 :user-round: The owner | @r2b As if they __@r2c* sold the stock__
- @r3 :trending-down: A loss | @r3b It counts, __@r3c* with two limits__
- @r4 :landmark: A mortgage | @r4b Comes off __@r4c* the owner's side__
- @r5 :scroll-text: The owner's new basis | @r5b __@r5c* What it's worth__
- @r6 :network: A parent with 80% | @r6b __@r6c* No tax__, and the same basis
```

So when a C corporation closes, picture two sales that [ti1] never happened. [r1] The company [r1b] [r1c] sold everything that it had, [r2] and the owner [r2b] [r2c] sold the stock. The company pays its tax first, and the owner is taxed on what's left. [r3] A loss [r3b] counts for the company, [r3c] unless one of the two limits fits. [r4] A mortgage [r4b] comes off [r4c] the owner's side. [r5] The owner's new basis [r5b] is [r5c] what the property is worth. [r6] And a parent with 80% [r6b] pays [r6c] no tax, and keeps the same basis.

## Where to go next (outro)

[links] So before you close a company, find both gains, and find the cash to pay for them. [next] In the next video, the company doesn't close. Somebody buys it, because it has big losses from the past. We'll see how much of those they can really use.
