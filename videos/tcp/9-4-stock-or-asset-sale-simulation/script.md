---
number: 9.4
title: Sell the stock, // or the assets?
subtitle: Two offers for one bakery, and the bigger one pays less
bear: high-five
voice: Gillian
spoken: shine
links: Formation and Liquidation of Business Entities: the chapter, its practice questions, and a simulation
---

## Two offers (hook)

```screen
# There are two ways to sell __@ti1 a company__
cards h=300
- @w1 ![shares] Sell __@w1b the stock__ ;; @w1c The buyer gets the company itself
- @w2 ![three-assets-on-the-lawn] Sell __@w2b the assets__ ;; @w2c The buyer gets the things it owns
--- @g
# Greta's bakery has __@ti2 two offers__
[left 38]
image sell-the-bakery-whole 1:1 w=480
[right]
table Sun Bear Bakery Inc. | Price
- @o1 For the stock | ((@o1b=black $600,000))
- @o2 For the assets | ((@o2b=black $650,000))
- (total) @o3 More for the assets | ((@o3b $50,000))
--- @no
# The bigger offer leaves her with __@ti3=yellow less__
table What Greta keeps, after tax | Amount
- @k1 If she sells the stock | ((@k1b $500,000))
- @k2 If the bakery sells its assets | ((@k2b=black $472,800))
```

When you sell a company, [ti1] there are two ways to do it. [w1] You can sell [w1b] the stock, [w1c] and the buyer gets the company itself. [w2] Or the company can sell [w2b] its assets, [w2c] and the buyer gets the things that it owns. [g] Greta has a bakery called Sun Bear, and it's a C corporation. Polar wants to buy it, [ti2] and it's made her two offers. [o1] It'll pay [o1b] $600,000 for the stock, [o2] or [o2b] $650,000 for the assets. [o3] So the second offer is [o3b] $50,000 bigger. That's the one to take, isn't it? [no] No, it isn't. [k1] If she sells the stock, she keeps [k1b] $500,000 after tax. [k2] If the bakery sells its assets, she keeps only [k2b] $472,800. [ti3] It's a bigger price, and she ends up with less. [title] In this video, we'll work out both offers, one step at a time, and see why the buyer wants the one that she doesn't.

## Who gets the check? (who)

```screen
# First, ask __@ti1 who the seller is__
svg h=500
<g data-at="a0"><text x="0" y="113" font-weight="500" hl="a0b">Stock sale</text></g>
<trail y="100" stops="a0 560, a2 1480" />
<g data-at="a0"><text x="560" y="165" text-anchor="middle">Polar Inc. pays</text></g>
<g data-at="a2"><text x="1480" y="165" text-anchor="middle" hl="a2b">Greta</text></g>
<g data-at="b0"><text x="0" y="343" font-weight="500" hl="b0b">Asset sale</text></g>
<trail y="330" stops="b0 560, b1 1020, b2 1480" />
<g data-at="b0"><text x="560" y="395" text-anchor="middle">Polar Inc. pays</text></g>
<g data-at="b1"><text x="1020" y="395" text-anchor="middle" hl="b1b">The bakery</text></g>
<g data-at="b2"><text x="1480" y="395" text-anchor="middle" hl="b2b">Greta</text></g>
--- @s
# So an asset sale has __@ti2 two stops for tax__
cards h=300
- @s1 ![bakery] Stop 1: the bakery ;; It sold something, // so __@s1b it owes 21%__
- @s2 ![keys] Stop 2: Greta ;; The bakery closes, // and __@s2b she's taxed too__
text @s3 A stock sale __@s3b* skips the first stop__
```

Before you touch a number, [ti1] ask who the seller is. [a0] In a stock sale, [a0b] the stock belongs to Greta. [a2] So the check goes straight [a2b] to her. [b0] In an asset sale, [b0b] the ovens don't belong to Greta. They belong to the bakery. [b1] So the check goes [b1b] to the bakery first. [b2] Then the bakery closes, and [b2b] Greta gets what's left. [s] That's why an asset sale has [ti2] two stops for tax. [s1] The bakery sold something, [s1b] so it owes 21% of its gain. That's the tax rate for a C corporation. [s2] And when it closes and pays out the cash, that's called a liquidation, [s2b] and she's taxed, too. [s3] A stock sale [s3b] skips the first stop. The bakery itself didn't sell anything.

## Two different bases (bases)

```screen
# There are __@ti1 two bases__, so don't mix them up
text @d Basis is __@d2 what you paid__, less any depreciation
cards h=300
- @b1 ![shares] Greta's stock: __@b1b $100,000__ ;; What she put in
- @b2 ![oven] The bakery's assets: __@b2b $250,000__ ;; What it paid, less depreciation
--- @as
# What does the bakery __@ti2 own__?
table | Basis | Worth today
- @l1 Ovens | @l1b ((@l1c=black $50,000)) | @l1d ((@l1e=black $200,000))
- @l2 Land for a second shop | @l2b ((@l2c=black 200,000)) | @l2d ((@l2e=black 300,000))
- @l3 Goodwill | @l3b ((@l3c=black 0)) | @l3d ((@l3e=black 150,000))
- (total) @l4 Total | @l4b ((@l4c=black $250,000)) | @l4d ((@l4e=black $650,000))
text @l3a Goodwill: __@l3f the name, and the customers who come back__
```

You'll also need [ti1] two bases. [d] Basis is [d2] what you paid for something, less any depreciation that you've deducted. [b1] Greta started the bakery with [b1b] $100,000, so that's her basis in the stock. [b2] The bakery has a basis of its own, in the things that it bought. That's [b2b] $250,000. Here's [as] where that comes from. [ti2] The bakery owns three things. [l1] Its ovens have a basis of only [l1b] [l1c] $50,000, because of all the depreciation, [l1d] but they're worth [l1e] $200,000. [l2] It has some land for a second shop. [l2b] It paid [l2c] $200,000, [l2d] and it's worth [l2e] $300,000. [l3] And it has goodwill. [l3a] That's the value of [l3f] its name, and of the customers who keep coming back. [l3b] The bakery built that itself, so the basis is [l3c] zero, [l3d] and it's worth [l3e] $150,000. [l4] Add them up. [l4b] The basis is [l4c] $250,000, [l4d] and the value is [l4e] $650,000, which is just what Polar offered.

## The first offer: the stock (stock)

```screen
# The stock sale is taxed __@ti1 once__
[left 34]
image shares 1:1 w=420
[right]
table Greta sells her stock | Amount
- @p The price | ((@pb=black $600,000))
- @q Her basis in the stock | ((@qb=black (100,000)))
- (total) @r Her gain | ((@rb=black $500,000))
- @t Her tax, at 20% | ((@tb=black $100,000))
--- @kp
# What does Greta __@ti2 keep__?
stack max=650 The stock sale: $600,000
- @m1 green 500 __@m1b $500,000__ ;; Greta keeps this
- @m2 gray 100 __@m2b $100,000__ ;; Her tax
text @m3 The bakery itself __@m3b* pays nothing__
```

Let's take the stock first, because it's short. [p] The price is [pb] $600,000. [q] Take off Greta's basis in the stock, [qb] $100,000, [r] and her gain is [rb] $500,000. [t] Say that she pays 20% on every gain. That's [tb] $100,000 of tax, [ti1] and it's the only tax. [kp] So what does she [ti2] keep? [m1] She keeps [m1b] $500,000, [m2] and [m2b] $100,000 goes to tax. [m3] The bakery [m3b] pays nothing. It has a new owner now, but it still has the same ovens, with the same basis.

## The second offer: the assets (assets)

```screen
# Stop 1: __@ti1 the bakery__ sells everything
[left 34]
image selling-off-the-shop 1:1 w=420
[right]
table Inside the bakery | Amount
- @p The price | ((@pb=black $650,000))
- @q Its basis in the assets | ((@qb=black (250,000)))
- (total) @r Its gain | ((@rb=black $400,000))
- @t Its tax, at 21% | ((@tb $84,000))
--- @rc
# Does __@ti4 the kind of gain__ matter here?
table The bakery's gain | Amount | Tax rate
- @rc1 Ovens: __@rc7 depreciation recapture__ | $150,000 | @rc4 __21%__
- @rc2 Land | 100,000 | @rc4 __21%__
- @rc3 Goodwill | 150,000 | @rc4 __21%__
text @rc5 A C corporation pays __@rc6* the same rate on every kind__
--- @lf
# So how much is __@ti2 left for Greta__?
[left 34]
image cash 1:1 w=420
[right]
table After the sale | Amount
- @u1 The bakery's cash | ((@u1b=black $650,000))
- @u2 Its tax | ((@u2b=black (84,000)))
- (total) @u3 Left for Greta | ((@u3b $566,000))
--- @st
# Stop 2: __@ti3 Greta__ gets what's left
[left 34]
image keys 1:1 w=420
[right]
table The bakery closes | Amount
- @v1 What she gets | ((@v1b=black $566,000))
- @v2 Her basis in the stock | ((@v2b=black (100,000)))
- (total) @v3 Her gain | ((@v3b=black $466,000))
- @v4 Her tax, at 20% | ((@v4b=black $93,200))
- (total) @v5 She keeps | ((@v5b $472,800))
```

Now the assets. [ti1] The bakery is the seller, so start there. [p] It gets [pb] $650,000. [q] Its basis is [qb] $250,000, [r] so its gain is [rb] $400,000. [t] At 21%, [tb] the tax is $84,000. [rc] Does it matter [ti4] what kind of gain it is? [rc1] The gain on the ovens is there only because of old depreciation. That's called [rc7] depreciation recapture, and some owners pay more on it. [rc2] The land [rc3] and the goodwill don't have any. [rc5] But for a C corporation, it makes no difference. [rc4] It's 21% [rc6] on every kind of gain. [lf] So how much is [ti2] left for Greta? [u1] The bakery has [u1b] $650,000 in cash. [u2] It pays [u2b] its tax, [u3] and [u3b] $566,000 is left. [st] Now go to [ti3] Greta. [v1] The bakery closes, and she gets [v1b] the $566,000. [v2] Take off her own basis, [v2b] the $100,000, [v3] and her gain is [v3b] $466,000. [v4] At 20%, that's [v4b] $93,200 of tax. [v5] $566,000, less her tax, [v5b] is $472,800.

## Where did the extra money go? (compare)

```screen
# The extra $50,000 went to __@ti1 the first tax__
stack max=650 The stock sale: $600,000
- @a1 green 500 __@a1b $500,000__ ;; Greta keeps this
- @a2 gray 100 $100,000 ;; Her tax
stack @b0 max=650 The asset sale: $650,000
- @b1 green 472.8 __@b1b $472,800__ ;; Greta keeps this
- @b2 dark 84 __@b2b $84,000__ ;; Bakery's tax
- @b3 gray 93.2 $93,200 ;; Her tax
--- @df
# So she ends up with __@dfb=yellow $27,200 less__
table The asset sale, compared with the stock sale | Amount
- @j1 The price is bigger | ((@j1b=black $50,000))
- @j2 But the bakery has to pay a tax | ((@j2b=black (84,000)))
- @j3 Her own tax is a little smaller | ((@j3b=black 6,800))
- (total) @j4 The change in what she keeps | ((@j4b* ($27,200)))
--- @ev
# What is the asset offer __@ti2 really worth to her__?
table To compare it with a stock offer | Amount
- @e1 The asset offer | ((@e1b=black $650,000))
- @e2 The bakery's tax | ((@e2b=black (84,000)))
- (total) @e3 It's like a stock offer of | ((@e3b* $566,000))
text @e5 Her own tax works __@e5b the same way__ in both
text @e4 And Polar Inc. offered __@e4b $600,000__ for the stock
```

Put the two side by side. [a1] From the stock sale, she keeps [a1b] $500,000, [a2] after a tax of $100,000. [b0] The asset sale starts with more money. [b1] But she keeps [b1b] $472,800, [b3] because there are two taxes now. [b2] The bakery's tax took [b2b] $84,000, and that's more than [ti1] the extra $50,000. [df] You can check it this way. [j1] The price went up by [j1b] $50,000. [j2] The bakery's tax took [j2b] $84,000. [j3] Her own tax went down a little, by [j3b] $6,800, because she got less cash. [j4] So in the end, she has [dfb] [j4b] $27,200 less. [ev] Here's a quick way to compare two offers like these. Ask what the asset offer is [ti2] really worth to her. [e1] Start with [e1b] the price, [e2] and take off [e2b] the company's tax. [e3] What's left is [e3b] $566,000. [e5] Her own tax works [e5b] the same way in both sales, so that's as good as a stock offer of $566,000. [e4] And Polar will pay [e4b] $600,000 for the stock. So the stock offer wins.

## Why the buyer wants the assets (buyer)

```screen
# The buyer gets __@ti1 a new basis__, only if it buys the assets
table Polar Inc. buys | The basis in the assets
- @n1 The stock | ((@n1b=black $250,000)) ;; The old basis stays
- @n2 The assets | ((@n2b=black $650,000)) ;; What it paid
- (total) @n3 More to deduct, over time | ((@n3b $400,000))
--- @fa
# How fast can it __@ti2 deduct the price__?
table | What it paid | When it's deducted
- @f1 Ovens | $200,000 | @f1b __@f1c All in the first year__
- @f2 Goodwill | 150,000 | @f2b __@f2c Over 15 years: $10,000 a year__
- @f3 Land | 300,000 | @f3b __@f3c Not until it's sold__
--- @ol
# And what about __@ti3 old problems__?
[left 38]
image bills 1:1 w=450
[right]
list plain
- @h1 Buy the stock ;; __@h1b Old debts__ and __@h1c lawsuits__ come along
- @h2 Buy the assets ;; Most of them __@h2b stay with the seller__
--- @wa
# Each side __@ti4 wants a different deal__
cards h=300
- @wa1 ![consultant] The buyer: __@wa1b the assets__ ;; A new basis, and fewer old problems
- @wa2 ![owner-works-the-oven] The owner: __@wa2b the stock__ ;; One tax, and not two
text @wa3 So they bargain over __@wa3b* the price__
```

So why would Polar pay more for the assets? Because of [ti1] basis. [n1] If it buys the stock, nothing changes inside the bakery, [n1b] so the basis stays at $250,000. [n2] If it buys the assets, its basis is what it paid, [n2b] $650,000. [n3] That's [n3b] $400,000 more to deduct. [fa] But it can't [ti2] deduct all of it at once. [f1] The ovens are equipment, [f1b] so bonus depreciation lets it deduct [f1c] the whole price in the first year. [f2] Goodwill never gets a bonus. [f2b] It's spread over 15 years, [f2c] and that's $10,000 a year. [f3] And land isn't depreciated at all, [f3b] so that cost waits [f3c] until the land is sold. [ol] There's one more reason, and it's [ti3] old problems. [h1] When you buy a company's stock, [h1b] its old debts [h1c] and its lawsuits come with it. [h2] When you buy only the assets, [h2b] most of those stay with the seller. [wa] So each side [ti4] wants a different deal. [wa1] The buyer usually wants [wa1b] the assets. [wa2] The owner of a C corporation usually wants to sell [wa2b] the stock, because it's taxed only once. [wa3] And what they really talk about is [wa3b] the price.

## What if it's an S corporation? (scorp)

```screen
# An S corporation's gain __@ti1 passes through__
text @z An S corporation __@zb pays no tax here__. Greta does
table @x0 The bakery's gain | Amount | Greta's tax
- @x1 Ovens: __@x1b ordinary income__ | @x1c $150,000 | @x1d ((@x1e=black $52,500)) ;; at 35%
- @x2 Land and goodwill: capital gain | @x2c 250,000 | @x2d ((@x2e=black 50,000)) ;; at 20%
- (total) @x3 Total | @x3b ((@x3c=black $400,000)) | @x3d ((@x3e=black $102,500))
--- @up
# Her basis __@ti2 goes up first__
table Greta's stock | Amount
- @y1 Her basis before | ((@y1b=black $100,000))
- @y2 The gain that passed through | ((@y2b=black 400,000))
- (total) @y3 Her new basis | ((@y3b $500,000))
- @y4 The cash she gets | ((@y4b=black $650,000))
- (total) @y5 One more gain, when it closes | ((@y5b=black $150,000))
- @y6 The tax on it, at 20% | ((@y6b=black $30,000))
--- @sc
# Now the bigger offer __@ti3 wins__
table If it's an S corporation | Amount
- @c1 She keeps, from the stock sale | ((@c1b=black $500,000))
- (label) @c2 The asset sale
- @c3 The price | ((@c3b=black $650,000))
- @c4 Her tax: $102,500 + $30,000 | ((@c4b=black (132,500)))
- (total) @c5 She keeps, from the asset sale | ((@c5b* $517,500))
```

What if the bakery had always been an S corporation? [z] Then [zb] it doesn't pay the tax. [ti1] The gain passes through to Greta. [x0] And now the kind of gain matters. [x1] The ovens are worth more than their basis only because of old depreciation, so that gain is recapture, and it's [x1b] ordinary income. [x1c] It's $150,000. [x1d] Say that she pays 35% on that, [x1e] $52,500. [x2] The land and the goodwill are taxed as capital gains. [x2c] That's $250,000, [x2d] and at 20%, it's [x2e] $50,000. [x3] So [x3b] [x3c] all $400,000 is taxed, and [x3d] she pays [x3e] $102,500. [up] Next comes the important part. She's been taxed on that gain, so [ti2] her basis goes up first. [y1] It was [y1b] $100,000. [y2] Add [y2b] $400,000, [y3] and it's [y3b] $500,000. [y4] The bakery closes, and she gets [y4b] $650,000, [y5] so she has one more gain of [y5b] $150,000. [y6] At 20%, that's [y6b] $30,000. [sc] So how did she do? [c1] The stock sale is the same as before. [c1b] She'd keep $500,000. [c2] With the asset sale, [c3] she gets [c3b] $650,000, [c4] and pays [c4b] $132,500 in all. [c5] She keeps [c5b] $517,500. This time, [ti3] the bigger offer really is better, because there's only one level of tax.

## The finished page (finished)

```screen
# Greta's two offers, __@ti1 on one page__
table Sun Bear Bakery Inc., a C corporation | Stock | Assets
- @g1 The price | @g1a ((@g1c=black $600,000)) | @g1b ((@g1d=black $650,000))
- @g2 The bakery's tax, at 21% | @g2a ((@g2c=black 0)) | @g2b ((@g2d=black (84,000)))
- (total) @g3 What Greta gets | @g3a ((@g3c=black $600,000)) | @g3b ((@g3d=black $566,000))
- @g4 Her tax, at 20% of her gain | @g4a ((@g4c=black (100,000))) | @g4b ((@g4d=black (93,200)))
- (total) @g5 What Greta keeps | @g5a ((@g5c* $500,000)) | @g5b ((@g5d=black $472,800))
--- @sl
# Three places where people __@ti2=yellow slip__
list numbers
- @i1 They compare __@i1b=yellow the two prices__, and stop
- @i2 They tax Greta on __@i2b=yellow $650,000__ ;; She gets only __@i2c $566,000__
- @i3 They take off __@i3b=yellow the bakery's basis__ from her cash ;; Her own is __@i3c $100,000__
```

Here's the whole thing [ti1] on one page. [g1] Start with the price, [g1a] [g1c] $600,000 for the stock, [g1b] [g1d] and $650,000 for the assets. [g2] Then, the bakery's own tax. [g2a] [g2c] There's none in the stock sale, because Greta is the seller, [g2b] [g2d] and $84,000 in the asset sale. [g3] That gives you what Greta gets, [g3a] [g3c] $600,000, [g3b] [g3d] or $566,000. [g4] Next, take off her basis, and tax the gain at 20%. [g4a] [g4c] That's $100,000, [g4b] [g4d] or $93,200. [g5] And at the bottom is what she keeps, [g5a] [g5c] $500,000 from the stock, [g5b] [g5d] and $472,800 from the assets. [sl] There are three places where people [ti2] slip. [i1] They compare [i1b] the two prices, and stop there. [i2] They tax Greta on [i2b] the whole $650,000, when she only gets [i2c] $566,000. [i3] Or they subtract [i3b] the bakery's basis from her cash. Hers is a different number, and it's [i3c] the $100,000.

## What to remember (recap)

```screen
# Four things to __@ti1 check__ before you answer
recap
- @r1 :user: Who is the seller? | @r1b Stock: __@r1c* the owner__. Assets: the company
- @r2 :layers: What kind of entity? | @r2b A C corporation __@r2c* pays 21% first__
- @r3 :scale: What do you compare? | @r3b What __@r3c* the owner keeps__, not the price
- @r4 :shopping-cart: What does the buyer want? | @r4b The assets, for __@r4c a new basis__
```

So the next time somebody has two offers, [ti1] check four things. [r1] Who's the seller? [r1b] In a stock sale, it's [r1c] the owner. In an asset sale, it's the company. [r2] What kind of entity is it? [r2b] A C corporation [r2c] pays 21% before the owner gets anything. An S corporation or a partnership usually doesn't. [r3] What do you compare? [r3b] It's what [r3c] the owner keeps, and not the price. [r4] And what does the buyer want? [r4b] It usually wants the assets, [r4c] for the new basis, so it may pay more to get them.

## Where to go next (outro)

[links] And states have taxes of their own, so a real seller would work those out, too. [next] In the next video, three owners haven't picked an entity yet, and we'll help each of them choose. Happy studying.
