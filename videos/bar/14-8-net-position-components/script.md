---
number: 14.8
title: Net position in three parts
subtitle: What moves when a city borrows, builds, and gets a grant
bear: graduate
voice: Boyd
spoken: shine
links: Net Position and Components: the chapter, practice questions, and a simulation
---

## Did the new firehouse make the city richer? (hook)

```screen
# __@ti1* Net position__ is what a city owns, less what it owes
[left 44]
image city-net-worth 1:1 w=560
[right]
big @o1 Does a new firehouse // __@o1b raise it__?
text @o2 Let's watch one city build one
--- @bc
# Bear Creek: __@ti2=yellow nothing moved__
[left 42]
image fire-station 1:1 w=540
[right]
table Bear Creek, in millions | Net position
- @a Before it starts | ((@a1=black $30))
- @b After it sells $10 of bonds | ((@b1=black $30))
- @c After it spends $7 of that | ((@c1=black $30))
```

[ti1] Net position is what a city owns, less what it owes. So you'd think that [o1] a new firehouse [o1b] would raise it. [o2] Let's watch one city build one, and see. [bc] Bear Creek needs a new firehouse. [a] Before it starts, its net position is [a1] $30 million. [b] It sells $10 million of bonds, and its net position is [b1] $30 million. [c] It spends $7 million of that on the building, and its net position is still [c1] $30 million. So the city has a lot more cash, and then a lot more building, and that number [ti2] hasn't moved at all. [title] In this video, we'll split net position into [parts] its three parts, and watch what each one does when the city [borrow] borrows and [unspent] builds, [grant] gets a grant, [wear] wears things out, and pays its bills. Then we'll see [debt] which debt goes where, [free] why the last part can be negative, [work] and how to work out all three.

## Three parts of one number (parts)

```screen
# What the city owns, __@ti1 less what it owes__
cards join=-|= h=230
- @d1 ![whole-city-model] __@d1b What it owns__ ;; Buildings, roads, cash
- @d2 ![city-owes-list] __@d2b What it owes__ ;; Bonds, pensions, bills
- @d3 ![city-net-worth] __@d3b* Net position__ ;; What is left
text @d4 Then add __@d4b deferred outflows__, and subtract __@d4c deferred inflows__
--- @bar
# It comes in __@ti2* three parts__
svg h=220
<bar x="360" y="0" width="38" height="36" lines="3" class="gray" /><text x="416" y="30" class="sm">In capital assets</text><bar x="760" y="0" width="38" height="36" lines="3" class="dark" /><text x="816" y="30" class="sm">Restricted</text><bar x="1040" y="0" width="38" height="36" lines="3" class="green" /><text x="1096" y="30" class="sm">Unrestricted</text>
<text data-at="a" x="0" y="138">Bear Creek</text><bar x="360" y="85" width="690.8" lines="48" class="gray" data-at="a1" /><text data-at="a1" x="360" y="205" class="sm" hl="a1+0.6">$24</text><bar x="1080.8" y="85" width="48.4" lines="4" class="dark" data-at="a2" /><text data-at="a2" x="1080.8" y="205" class="sm" hl="a2+0.6">$2</text><bar x="1159.2" y="85" width="106.8" lines="8" class="green" data-at="a3" /><text data-at="a3" x="1159.2" y="205" class="sm" hl="a3+0.6">$4</text><text data-at="a" x="1296.0" y="138" font-weight="500">$30</text>
small @a0 Amounts in millions of dollars
--- @what
# What goes __@ti3 in each part__
buckets h=190
- @p1 ![new-bridge] __@p1b* Net investment // in capital assets__
  - @p1c Buildings and roads, less // __@p1d the debt that paid for them__
- @p2 ![padlock] __@p2b* Restricted__
  - @p2c __@p2d Outsiders or the law__ // say what it is for
- @p3 ![jar-plain] __@p3b* Unrestricted__
  - @p3c __@p3d Whatever is left__
```

The last time, we sorted the money in one fund. Now it's the whole city, with its buildings and its long-term debt. [d1] Take everything [d1b] it owns, [d2] and [ti1] subtract everything [d2b] it owes. [d3] What's left is [d3b] net position. [d4] Two smaller things go in as well. You add [d4b] deferred outflows, and subtract [d4c] deferred inflows. [bar] [a] For Bear Creek, that comes to $30 million, [a0] and it's in [ti2] three parts: [a1] $24 million, [a2] $2 million, [a3] and $4 million. [what] So what goes [ti3] in each one? [p1] The first is called [p1b] net investment in capital assets. [p1c] You take the buildings and roads, and subtract [p1d] the debt that paid for them. [p2] The second is [p2b] restricted. [p2c] That's money that [p2d] outsiders or the law control. Here, it's a gift for the parks. [p3] And the last one is [p3b] unrestricted. [p3c] You don't add it up. It's [p3d] whatever is left.

## The bonds go in with the building (borrow)

```screen
# Before the bonds: __@ti1 how we got $24 million__
[left 40]
image firehouse 1:1 w=460
[right]
table In millions | Before
- @x1 Capital assets, less depreciation | ((@x1b=black $40))
- @x2 What it still owes on them | ((@x2b=black (16)))
- (total) @x3 In capital assets | ((@x3b $24))
--- @sold
# The bonds are sold, and __@ti2 nothing is built yet__
[left 40]
image bond-sale 1:1 w=480
[right]
table In millions | Bonds sold
- @y1 Capital assets | ((@y1b=black $40))
- @y2 Debt, with the new bonds | ((@y2b=black (26)))
- (total) @y3 If you took off all of it | __@y3b=yellow* $14__
text @y4 That is $10 too low: the cash // is __@y4b still in the bank__
--- @fix
# Leave out the debt for __@ti3* money not spent yet__
table In millions | Bonds sold | $7 spent
- @e1 Capital assets | $40 | @f1 ((@f1b=black $47))
- @e2 Debt | (26) | @f2 ((@f2b=black (26)))
- @e3 Debt for money not spent yet | ((@e3b=black 10)) | @f3 ((@f3b=black 3))
- (total) @e4 In capital assets | ((@e4b $24)) | @f4 ((@f4b $24))
```

Now let's do the firehouse. Before the bonds, Bear Creek has [x1] [x1b] $40 million of capital assets, after depreciation. [x2] It still owes [x2b] $16 million on them, [x3] and [ti1] that's how we got [x3b] $24 million. [sold] Then it sells the bonds, [ti2] but it hasn't built anything yet. [y1] So its capital assets are still [y1b] $40 million. [y2] Its debt goes up by 10, to [y2b] $26 million. [y3] If you took off all of that debt, you'd get [y3b] $14 million. [y4] That's 10 too low, because the cash from the bonds is [y4b] still in the bank. [fix] So here's the rule. [ti3] Leave out the debt for money that isn't spent yet. [e1] Start with 40. [e2] Take off 26. [e3] Add back [e3b] the 10 that's still in the bank, [e4] and you get [e4b] $24 million again. [f1] Later, the city spends 7 of the 10, so it has [f1b] $47 million of capital assets. [f2] It still owes [f2b] 26. [f3] But now there's only [f3b] $3 million in the bank. Add that back, [f4] and it's [f4b] $24 million one more time.

## Where the other $3 million goes (unspent)

```screen
# The cash and its debt __@ti1* stay together__
[left 38]
image locked-fund 1:1 w=460
[right]
table Restricted, in millions | Amount
- @g1 The gift for parks | ((@g1b=black $2))
- @g2 Bond money in the bank | ((@g2b=black 3))
- @g3 The debt that goes with it | ((@g3b=black (3)))
- (total) @g4 Restricted | ((@g4b $2))
--- @spl
# What if you __@ti2=yellow split them up__?
table In millions | Split up | Together
- @h1 In capital assets | $24 | $24
- @h2 Restricted | __@h2b=yellow $5__ | @h2c ((@h2d $2))
- @h3 Unrestricted | __@h3b=yellow 1__ | @h3c ((@h3d 4))
- (total) @h4 Net position | $30 | $30
text @h5 Put the cash in one part without its debt, // and __@h5b=yellow two parts are wrong__
```

So what happens to that $3 million, and to the debt that we left out? They [ti1] stay together. [g1] Restricted already has [g1b] $2 million for the parks. [g2] The [g2b] bond money can only be used for the firehouse, so it's restricted, too. [g3] And [g3b] the debt that goes with it lands in the same place. [g4] They cancel, so restricted is still [g4b] $2 million. [spl] A lot of people [ti2] split them up. [h1] They get the first part right. [h2] Then they put the cash in restricted, and forget the debt. So restricted looks like [h2b] $5 million, [h2c] when it's really [h2d] 2. [h3] And since unrestricted is whatever is left, it looks like [h3b] $1 million, [h3c] when it's really [h3d] 4. [h4] The total is still right, so nothing warns you. [h5] But [h5b] two of the three parts are wrong.

## A grant does change it (grant)

```screen
# A grant __@ti1* raises net position__
svg h=400
<bar x="360" y="0" width="38" height="36" lines="3" class="gray" /><text x="416" y="30" class="sm">In capital assets</text><bar x="760" y="0" width="38" height="36" lines="3" class="dark" /><text x="816" y="30" class="sm">Restricted</text><bar x="1040" y="0" width="38" height="36" lines="3" class="green" /><text x="1096" y="30" class="sm">Unrestricted</text>
<text data-at="b0" x="0" y="138">Before</text><bar x="360" y="85" width="690.8" lines="48" class="gray" data-at="b0" /><text data-at="b0" x="360" y="205" class="sm">$24</text><bar x="1080.8" y="85" width="48.4" lines="4" class="dark" data-at="b0" /><text data-at="b0" x="1080.8" y="205" class="sm">$2</text><bar x="1159.2" y="85" width="106.8" lines="8" class="green" data-at="b0" /><text data-at="b0" x="1159.2" y="205" class="sm">$4</text><text data-at="b0" x="1296.0" y="138" font-weight="500" ring="b0+0.8=black">$30</text>
<text data-at="b1" x="0" y="313">The grant comes</text><bar x="360" y="260" width="690.8" lines="48" class="gray" data-at="b1" /><text data-at="b1" x="360" y="380" class="sm">$24</text><bar x="1080.8" y="260" width="223.6" lines="16" class="dark" data-at="b1" /><text data-at="b1" x="1080.8" y="380" class="sm" hl="b3">$8</text><bar x="1334.4" y="260" width="106.8" lines="8" class="green" data-at="b1" /><text data-at="b1" x="1334.4" y="380" class="sm">$4</text><text data-at="b1" x="1471.2" y="313" font-weight="500" ring="b2">$36</text>
text @b4 The state says what it is for, // so all of it is __@b5* restricted__
--- @bld
# Building the bridge __@ti2 only moves it__
svg h=400
<bar x="360" y="0" width="38" height="36" lines="3" class="gray" /><text x="416" y="30" class="sm">In capital assets</text><bar x="760" y="0" width="38" height="36" lines="3" class="dark" /><text x="816" y="30" class="sm">Restricted</text><bar x="1040" y="0" width="38" height="36" lines="3" class="green" /><text x="1096" y="30" class="sm">Unrestricted</text>
<text data-at="k0" x="0" y="138">The grant comes</text><bar x="360" y="85" width="690.8" lines="48" class="gray" data-at="k0" /><text data-at="k0" x="360" y="205" class="sm">$24</text><bar x="1080.8" y="85" width="223.6" lines="16" class="dark" data-at="k0" /><text data-at="k0" x="1080.8" y="205" class="sm">$8</text><bar x="1334.4" y="85" width="106.8" lines="8" class="green" data-at="k0" /><text data-at="k0" x="1334.4" y="205" class="sm">$4</text><text data-at="k0" x="1471.2" y="138" font-weight="500">$36</text>
<text data-at="k1" x="0" y="313">The bridge is built</text><bar x="360" y="260" width="866.0" lines="60" class="gray" data-at="k2" /><text data-at="k2" x="360" y="380" class="sm" hl="k2+0.4">$30</text><bar x="1256.0" y="260" width="48.4" lines="4" class="dark" data-at="k1" /><text data-at="k1" x="1256.0" y="380" class="sm" hl="k1+0.4">$2</text><bar x="1334.4" y="260" width="106.8" lines="8" class="green" data-at="k1" /><text data-at="k1" x="1334.4" y="380" class="sm">$4</text><text data-at="k3" x="1471.2" y="313" font-weight="500" ring="k3+0.3">$36</text>
text @k4 Less cash, and one more bridge: // __@k5* the same total__
--- @ent
# The same thing, __@ti3 in two entries__
[left 62]
journal The grant comes, in millions
- @j1 Dr Cash | 6
- @j2 Cr __@j2b* Grant revenue__ | 6
journal The bridge is built
- @j3 Dr __@j3b* Bridge__ | 6
- @j4 Cr Cash | 6
[right]
image new-bridge 1:1 w=420
```

A grant is different, because nobody has to pay it back. [b0] Here's Bear Creek, still at $30 million. [b1] Now the state gives it $6 million for a bridge, and the city meets all of its conditions. That's revenue, so [ti1] net position goes up, [b2] to $36 million. [b4] The state says what it's for, so all of it is [b5] restricted. [b3] That part is now $8 million. [bld] [k0] Then the city builds the bridge. [k1] The cash is gone, so restricted goes back to $2 million. [k2] But there's a new bridge, with no debt on it, so the first part goes up to $30 million. [k3] The total is still $36 million. [k4] The city has less cash and one more bridge, [k5] so spending the grant [ti2] only moved it. [ent] And here it is [ti3] in two entries. [j1] When the grant comes, debit cash, [j2] and credit [j2b] grant revenue. Revenue raises the total. [j3] When the bridge is built, debit [j3b] the bridge, [j4] and credit cash. That's one asset for another, so the total stays put.

## Wear, and a bond payment (wear)

```screen
# A year of wear __@ti1=yellow lowers the total__
svg h=400
<bar x="360" y="0" width="38" height="36" lines="3" class="gray" /><text x="416" y="30" class="sm">In capital assets</text><bar x="760" y="0" width="38" height="36" lines="3" class="dark" /><text x="816" y="30" class="sm">Restricted</text><bar x="1040" y="0" width="38" height="36" lines="3" class="green" /><text x="1096" y="30" class="sm">Unrestricted</text>
<text data-at="c0" x="0" y="138">The bridge is built</text><bar x="360" y="85" width="866.0" lines="60" class="gray" data-at="c0" /><text data-at="c0" x="360" y="205" class="sm">$30</text><bar x="1256.0" y="85" width="48.4" lines="4" class="dark" data-at="c0" /><text data-at="c0" x="1256.0" y="205" class="sm">$2</text><bar x="1334.4" y="85" width="106.8" lines="8" class="green" data-at="c0" /><text data-at="c0" x="1334.4" y="205" class="sm">$4</text><text data-at="c0" x="1471.2" y="138" font-weight="500">$36</text>
<text data-at="c1" x="0" y="313">A year of wear</text><bar x="360" y="260" width="778.4" lines="54" class="gray" data-at="c1" /><text data-at="c1" x="360" y="380" class="sm" hl="c1+0.5">$27</text><bar x="1168.4" y="260" width="48.4" lines="4" class="dark" data-at="c1" /><text data-at="c1" x="1168.4" y="380" class="sm">$2</text><bar x="1246.8" y="260" width="106.8" lines="8" class="green" data-at="c1" /><text data-at="c1" x="1246.8" y="380" class="sm">$4</text><text data-at="c2" x="1383.6" y="313" font-weight="500" ring="c2+0.3">$33</text>
text @c3 No cash went out, but the city // __@c4* used up $3 million__ of what it owns
--- @pay
# A bond payment __@ti2 only moves it__
svg h=400
<bar x="360" y="0" width="38" height="36" lines="3" class="gray" /><text x="416" y="30" class="sm">In capital assets</text><bar x="760" y="0" width="38" height="36" lines="3" class="dark" /><text x="816" y="30" class="sm">Restricted</text><bar x="1040" y="0" width="38" height="36" lines="3" class="green" /><text x="1096" y="30" class="sm">Unrestricted</text>
<text data-at="d0" x="0" y="138">A year of wear</text><bar x="360" y="85" width="778.4" lines="54" class="gray" data-at="d0" /><text data-at="d0" x="360" y="205" class="sm">$27</text><bar x="1168.4" y="85" width="48.4" lines="4" class="dark" data-at="d0" /><text data-at="d0" x="1168.4" y="205" class="sm">$2</text><bar x="1246.8" y="85" width="106.8" lines="8" class="green" data-at="d0" /><text data-at="d0" x="1246.8" y="205" class="sm">$4</text><text data-at="d0" x="1383.6" y="138" font-weight="500">$33</text>
<text data-at="d1" x="0" y="313">A bond payment</text><bar x="360" y="260" width="836.8" lines="58" class="gray" data-at="d2" /><text data-at="d2" x="360" y="380" class="sm" hl="d2+0.4">$29</text><bar x="1226.8" y="260" width="48.4" lines="4" class="dark" data-at="d2" /><text data-at="d2" x="1226.8" y="380" class="sm">$2</text><bar x="1305.2" y="260" width="48.4" lines="4" class="green" data-at="d3" /><text data-at="d3" x="1305.2" y="380" class="sm" hl="d3+0.4">$2</text><text data-at="d4" x="1383.6" y="313" font-weight="500" ring="d4+0.3">$33</text>
text @d5 More of it is in buildings, // and __@d6=yellow less of it is free__
```

Now let the rest of the year go by. [c0] Bear Creek is at $36 million. Its buildings and roads lose $3 million to depreciation. [c1] That comes out of the first part, so it drops to $27 million, [c2] and [ti1] the total drops with it, to $33 million. [c3] No cash went out, but the city [c4] used up some of what it owns. [pay] [d0] Next, the city has to make a bond payment. [d1] It pays back $2 million, with cash that wasn't set aside for anything. [d2] It owes less on its buildings, so the first part goes up by 2, to $29 million. [d3] But the free cash is gone, so unrestricted goes down by 2, to $2 million. [d4] The total is the same, $33 million. So a payment [ti2] only moves it, too. [d5] That's how a city can do everything right, and still watch [d6] its free money shrink. It's putting that money into buildings.

## Does the debt belong with a building? (debt)

```screen
# __@ti1 What did the money pay for__?
big @y Something that the city owns or can use: // __@y0b* it goes with the capital assets__
cards h=230
- @y1 ![fire-station] __@y1b The bonds__ ;; For the firehouse
- @y2 ![bond] __@y2b The premium__ ;; On those bonds
- @y3 ![over-budget-police-car] __@y3b A lease__ ;; For police cars
--- @n
# Anything else __@ti3=yellow* lowers unrestricted__
cards h=230
- @n1 ![township-deficit-plan] __@n1b A bad year__ ;; A loan to get through it
- @n2 ![pension-nest-egg] __@n2b Pensions__ ;; Promised, but not saved
- @n3 ![public-school] __@n3b Somebody else's__ ;; A school district's building
text @n4 It isn't on the city's books, // so the debt has __@n4b nothing to go with__
--- @both
# One bond issue can __@ti2 pay for two things__
[left 44]
image one-bond-two-projects 1:1 w=520
[right]
big @q1 $9,000,000 of bonds
list plain
- @q2 ((@q2b=black $7,500,000)) built a library: // __@q2c it goes with the capital assets__
- @q3 ((@q3b=black $1,500,000)) paid for training: // __@q3c it lowers unrestricted__
```

The hard part is knowing which debt goes with the capital assets. Forget what the debt is called, and ask [ti1] what the money paid for. [y] If it paid for something that the city owns, or has the right to use, [y0b] it goes in the first part. [y1] That's [y1b] the bonds for the firehouse. [y2] It's also [y2b] the premium on those bonds, because that's part of what the city owes. [y3] And it's [y3b] a lease, because the right to use those cars is an asset, too. [n] Anything else [ti3] comes out of unrestricted. [n1] If the city borrowed to [n1b] get through a bad year, there's no building to show for it. [n2] What it owes for [n2b] pensions goes here, and that can be huge. [n3] And what if it borrowed to put up [n3b] somebody else's building, such as a school that the school district owns? [n4] That isn't on the city's books, so the debt has [n4b] nothing to go with. [both] One bond issue can also [ti2] pay for two things. [q1] Say that a city sells $9 million of bonds. [q2] It spends [q2b] $7.5 million on a library, [q2c] and that debt goes with the capital assets. [q3] It spends [q3b] $1.5 million on training. That bought nothing that lasts, [q3c] so it lowers unrestricted.

## Free doesn't mean extra (free)

```screen
# What is in the last __@ti1 $2 million__?
bridge h=430 $ Unrestricted, in millions
- @h1 (start) Free cash | ((@h1b=black 7))
- @h2 Pensions | ((@h2b=black -5))
- @h3 (total) Today | ((@h3b 2))
--- @neg
# It can be __@ti2* less than zero__
[left 42]
image underwater-but-afloat 1:1 w=520
[right]
eq @u1 $7 | @u1+0.5 - $12 | @u2 = ((@u2+0.3=black -$5))
text @u3 That doesn't mean __@u3b out of cash__
text @u4 It means __@u4b* promises that // it hasn't saved for__
--- @pool
# What about the council's __@ti3 pool money__?
buckets h=220
- @i1 ![budget-becomes-law] __@i1b In the fund__
  - @i2 Committed, by a vote
- @i3 ![whole-city-model] __@i3b For the whole city__
  - @i4 __@i4b* Unrestricted__: the council // can change its own mind
```

Let's look inside that last [ti1] $2 million. [h1] Bear Creek has [h1b] $7 million of cash that nobody has a claim on. [h2] But it also owes [h2b] $5 million for pensions, [h3] so only [h3b] $2 million is left. [neg] And this part can be [ti2] less than zero. [u1] Say that the city owed $12 million for pensions, and not 5. [u2] Then it would be minus $5 million. Lots of governments look like that. [u3] It doesn't mean that they're [u3b] out of cash. [u4] It means that they've made [u4b] promises that they haven't saved for. [pool] One more trap. Remember the council that set aside [ti3] money for a pool? [i1] [i1b] In the fund, [i2] we called that committed. [i3] But [i3b] for the whole city, there's no such thing. [i4] The council can change its own mind, so the money is [i4b] unrestricted. Only outsiders and the law can make it restricted.

## Work out all three (work)

```screen
# Step 1: __@ti1 get the total__
[left 40]
image books-close 1:1 w=460
[right]
table Bear Creek at year-end, in millions | Amount
- @m1 Capital assets, less depreciation | ((@m1b=black $50))
- @m2 Cash | ((@m2b=black 12))
- @m3 Bonds | ((@m3b=black (24)))
- @m4 Pensions | ((@m4b=black (5)))
- (total) @m5 Net position | ((@m5b $33))
--- @st2
# Steps 2 to 4: __@ti2 find the leftover last__
table In millions | How | Amount
- @v1 In capital assets | @v1b $50 - ($24 - __@v1e $3 not spent__) | @v1c ((@v1d $29))
- @v2 Restricted | @v2b $2 gift + $3 bond cash - $3 debt | @v2c ((@v2d 2))
- @v3 Unrestricted | @v3b $33 - $29 - $2 | @v3c ((@v3d 2))
- (total) @v4 Net position | | $33
```

Let's put it together, and work out all three at year-end. Step 1, [ti1] get the total. [m1] Capital assets are [m1b] $50 million, after depreciation. [m2] There's [m2b] $12 million of cash in all. [m3] The city owes [m3b] $24 million on its bonds, [m4] and [m4b] $5 million for pensions. [m5] So net position is [m5b] $33 million. [st2] Step 2, do [v1] the capital assets. [v1b] Take the 50, and subtract the bonds. But [v1e] $3 million of bond money still isn't spent, so leave that much out. [v1c] That leaves [v1d] $29 million. [v2] Step 3, restricted. [v2b] The parks gift is 2, and the bond cash and its debt cancel. [v2c] So that's [v2d] $2 million. [v3] And step 4, [ti2] the leftover. [v3b] 33, minus 29, minus 2, [v3c] is [v3d] $2 million. [v4] Those are the same three parts that we ended with before.

## Four steps, in order (recap)

```screen
# The leftover comes last
recap
- @r1 :scale: Net position | @r1b What it owns, __@r1c* less what it owes__
- @r2 :building-2: In capital assets | @r2b Less the debt that has been __@r2c* spent on them__
- @r3 :lock: Restricted | @r3b __@r3c* Outsiders or the law__, less the debt for it
- @r4 :wallet: Unrestricted | @r4b __@r4c* What is left__, even below zero
```

So always go in this order. [r1] First, the total. [r1b] That's what the city owns, [r1c] less what it owes. [r2] Then the capital assets, [r2b] less the debt that's really been [r2c] spent on them. [r3] Then restricted. [r3b] Look for [r3c] outsiders or the law, and take off any debt that goes with that cash. [r4] And [r4b] unrestricted is [r4c] what's left, even if it's below zero.

## Where to go next (outro)

[links] So, did the firehouse make Bear Creek richer? No. It had $30 million before, and $30 million after. The grant is what made it richer. [next] In the next video, a city rents a building, pays for software by the year, and trades its old bonds for new ones. We'll see how each of those looks in the fund, and for the whole city.
