---
number: 6.7
title: Controlled foreign // corporations
subtitle: Taxed here on profits that stayed overseas
bear: biplane
voice: Wren
spoken: shine
links: C Corporations: the chapter, its practice questions, and a simulation
---

## Taxed with no cash (hook)

```screen
# A company overseas can be __@a0* controlled from here__
[left 38]
image parent-abroad 1:1 w=460
[right]
big @a1 It's called // __@a1b* a controlled foreign corporation__
list plain
- @a2 Or a CFC, for short
- @a3 Its U.S. owners pay tax // __@a3b=yellow before any cash comes home__
--- @case
# Grizzly Inc. got no cash, and __@b0=yellow owes $117,600__
[left 38]
image cash-chest 1:1 w=450
[right]
list plain
- @b1 It owns __@b1b 80%__ of Grizzly Europe Corp.
- @b2 Grizzly Europe Corp. // __@b2b made money in 2026__
- @b3 It __@b3b=yellow kept all of it__
```

Some foreign companies [a0] are controlled from the U.S. [a1] The tax law calls one of those [a1b] a controlled foreign corporation, [a2] or a {CFC|C F C}. [a3] And its U.S. owners pay tax on its profits [a3b] before any cash comes home. [case] Take Grizzly, a U.S. company. [b1] It owns [b1b] 80% of a company in Europe. [b2] That company [b2b] made money in 2026, [b3] and it [b3b] kept all of it. Grizzly didn't get a dollar. [b0] But it still owes the IRS $117,600. Why? [title] In this video, we'll find out. We'll see [test] who counts as an owner, [traps] and where people go wrong with that. Then we'll look at [subf] the income that's taxed in full, and [tested] the income that's taxed at a lower rate. We'll work out [bill] Grizzly's bill, take off [credit] the foreign tax, and [home] send the cash home. We'll finish with [export] sales to customers overseas.

## Who counts as an owner (test)

```screen
# There are __@c0 two steps__, and the order matters
[left 38]
image shareholders 1:1 w=450
[right]
list numbers
- @c1 Keep each U.S. owner // with __@c1b* at least 10%__
- @c2 Do the ones you kept have // __@c2b* more than 50%__ together?
text @c3 By votes, or by value
--- @who
# A U.S. owner can be __@d0 a person or a company__
list ticks
- (v@d1) A U.S. citizen, or someone who lives here
- (v@d2) A company, a partnership, or a trust formed here
- (x@d3) A company formed in another country
--- @try
# Try it on __@e0 a company in Norway__
stack max=100 Who owns it
- @e1 green 35 35% ;; Polar Inc., // a U.S. company
- @e2 green 20 20% ;; Maya, // a U.S. citizen
- @e3 gray 45 45% ;; People in Norway
list numbers
- @e4 At least 10%, and in the U.S.: __@e4b Polar Inc. and Maya__
- @e5 35% + 20% = __@e5b* 55%__, so it's a CFC
```

So how do you know if it's a {CFC|C F C}? [c0] There are two steps, and the order matters. [c1] First, go through the owners, and keep each U.S. owner [c1b] who has at least 10%. The law calls them U.S. shareholders. [c2] Then add up the ones you kept, and see if they have [c2b] more than 50% together. [c3] You can use the votes, or the value of the stock. [who] [d0] And a U.S. owner can be a person or a company. [d1] It can be a U.S. citizen, or somebody who lives here. [d2] It can also be a company, a partnership, or a trust that was formed here. [d3] But it can't be a company formed in another country. [try] [e0] Let's try it on a company in Norway. [e1] Polar, a U.S. company, has 35%. [e2] Maya, a U.S. citizen, has 20%. [e3] And people in Norway have the rest. [e4] [e4b] Polar and Maya both have at least 10%, so we keep them both. [e5] Add them up, [e5b] and it's 55%. So it's a {CFC|C F C}.

## Three easy mistakes (traps)

```screen
# __@f0=yellow Exactly half__ isn't enough
stack max=100 Polar Inc. and one owner in Norway
- @f1 green 50 50% ;; Polar Inc.
- @f2 gray 50 50% ;; The owner in Norway
text @f3 It has to be __@f3b* more than 50%__, so this is __@f3c=yellow not a CFC__
--- @small
# Small owners __@g0=yellow don't count__
stack max=100 Polar Inc., and two U.S. citizens who aren't related
- @g1 green 45 45% ;; Polar Inc.
- @g2 (hatch) 8 8%
- @g2+0.2 (hatch) 8 8%
- @g3 gray 39 39% ;; People in Norway
text @g4 Together it looks like __@g4b=yellow 61%__
text @g5 Keep only the 10% owners: __@g5b* 45%__, so this is __@g5c=yellow not a CFC__
--- @nine
# Six owners, and __@h0=yellow nobody counts__
stack max=100 Six U.S. citizens who aren't related, with 9% each
- @h1 (hatch) 54 54% ;; The six of them
- @h2 gray 46 46% ;; People in Norway
text @h3 None of them has 10%, so it's __@h3b* 0%__, and __@h3c=yellow not a CFC__
```

There are three easy mistakes here. Here's the first. [f1] Say that Polar has 50%, [f2] and somebody in Norway has the other 50%. [f0] Exactly half isn't enough. [f3] It has to be [f3b] more than 50%, [f3c] so this isn't a {CFC|C F C}. [small] The second mistake is to add up everybody. [g1] Here, Polar has 45%. [g2] Two U.S. citizens, who aren't related, have 8% each, [g3] and people in Norway have the rest. [g4] It looks like [g4b] 61% is owned here. [g0] But small owners don't count. Nobody with 8% gets past step one. [g5] So you only keep Polar, at [g5b] 45%, [g5c] and it isn't a {CFC|C F C}. [nine] The third one is the strangest. [h1] Six U.S. citizens have 9% each, so they own 54%. [h2] That's more than half. [h3] But none of them has 10%, [h0] so nobody counts. [h3b] You're at zero, [h3c] and it isn't a {CFC|C F C}.

## Income that's taxed in full (subf)

```screen
# The first kind is __@i0* Subpart F income__
[left 38]
image suitcase 1:1 w=440
[right]
big @i1 It's easy to move // to a country with low taxes
list plain
- @i2 __@i2b Interest, dividends__, // __@i2c rent, and royalties__
- @i3 Some sales and services // __@i3b for a related company__
--- @rel
# Here's a sale __@j0 for a related company__
svg h=400
<g data-at="j1"><picture name="canoe-shop" x="230" y="270" width="250" height="240" /><text x="230" y="340" text-anchor="middle" font-weight="500">Grizzly Inc.</text><text class="ax" x="230" y="392" text-anchor="middle">Makes canoes here</text></g>
<road y="170" from="400" to="650" data-at="j2" />
<g data-at="j2"><picture name="office" x="820" y="270" width="210" height="240" /><text x="820" y="340" text-anchor="middle" font-weight="500">Grizzly Europe Corp.</text><text class="ax" x="820" y="392" text-anchor="middle">Only resells these</text></g>
<road y="170" from="990" to="1240" data-at="j3" />
<g data-at="j3"><picture name="ship" x="1400" y="270" width="240" height="220" /><text x="1400" y="340" text-anchor="middle" font-weight="500">Other countries</text></g>
<text data-at="j4" x="1115" y="120" text-anchor="middle" hl="j4+0.3*">Subpart F</text>
--- @fullr
# Subpart F income is __@k0* taxed in full__
[left 38]
image tax-return 1:1 w=430
[right]
list plain
- @k1 U.S. shareholders report // __@k1b their share, every year__
- @k2 __@k2b=yellow No special deduction__
- @k3 For a C corporation, // it's taxed at __@k3b* 21%__
```

Once it's a {CFC|C F C}, two kinds of income are taxed here every year. [i0] The first is called Subpart F income, after a part of the tax law. [i1] It's mostly income that's easy to move to a country with low taxes. [i2] Think of [i2b] interest and dividends, [i2c] or rent and royalties. [i3] It also covers some sales and services [i3b] for a related company. [rel] [j0] Here's one of those. [j1] Grizzly makes canoes in the U.S. [j2] It sells them to its company in Europe. That company didn't make those canoes. [j3] It just sells them again, in other countries. [j4] That profit could've been Grizzly's, so it's usually Subpart F income. [fullr] So what happens to it? [k1] The U.S. shareholders report [k1b] their share, every year. [k0] And it's taxed in full. [k2] [k2b] There's no special deduction. [k3] So for a C corporation, [k3b] that's 21%.

## Income at a lower rate (tested)

```screen
# The second kind is __@l0* net CFC tested income__
[left 38]
image canoe-machine 1:1 w=450
[right]
big @l1 Most of // __@l1b the rest of the profit__
list plain
- @l2 Like canoes that it // __@l2b makes and sells in Europe__
- @l3 A C corporation // __@l3b* deducts 40% of it__
--- @rate
# The 40% deduction __@m0* lowers the rate__
stack max=100 $100 of tested income
- @m1 (hatch) 40 $40 ;; Deducted
- @m2 green 60 $60 ;; Taxed at 21%
text @m3 21% of $60 is $12.60, so the rate is __@m3b* 12.6%__
--- @indiv
# A person usually __@n0=yellow doesn't get the 40%__
table Tested income of $100,000 | Polar Inc. | Maya
- @n1 Deducted | $40,000 | @n2 __@n2+0.2=yellow $0__
- (total) @n3 Taxed | $60,000 | @n3b $100,000
--- @oldnew
# __@o0 The rules changed__ for years after 2025
table Tested income | Before | Now
- @o1 Its name | @o1b GILTI | @o1c __@o1c+0.2* NCTI__
- @o2 The deduction | @o2b 50% | @o2c __@o2c+0.2* 40%__
- @o3 Foreign tax that counts | @o3b 80% | @o3c __@o3c+0.2* 90%__
- @o4 10% return on equipment left out | @o4b Yes | @o4c __@o4c+0.2* No__
```

[l0] The second kind is net {CFC|C F C} tested income. [l1] That's most of [l1b] the rest of the profit, [l2] like the profit on canoes that the company [l2b] makes and sells in Europe itself. It's taxed every year, too. [l3] But a C corporation [l3b] gets to deduct 40% of it. [rate] So say that there's $100. [m1] Grizzly deducts $40, [m2] and pays 21% on the other $60. [m3] That's $12.60. [m0] So the deduction lowers the rate [m3b] to 12.6%. [indiv] But that's only for a C corporation. [n1] On $100,000, Polar deducts $40,000. [n0] Maya is a person, so she usually doesn't get the 40%. [n2] She deducts nothing, [n3] and while Polar is taxed on $60,000, [n3b] she's taxed on the whole $100,000. [oldnew] [o0] And be careful with older books, because the rules changed for years after 2025. [o1] This used to be called [o1b] {GILTI|guilty}. [o1c] Now it's {NCTI|N C T I}. [o2] The deduction was [o2b] 50%, [o2c] and now it's 40%. [o3] The part of the foreign tax that counts was [o3b] 80%, [o3c] and now it's 90%. [o4] And a company used to leave out a 10% return [o4b] on its buildings and equipment. [o4c] It can't do that anymore.

## Working out the bill (bill)

```screen
# What did __@p0 Grizzly Europe Corp.__ make?
cards h=250
- @p1 ![bond] Interest ;; $250,000 // __@p1b Subpart F income__
- @p2 ![canoe-rack] Canoes it made and sold ;; $750,000 // __@p2b Tested income__
text @p3 No foreign tax for now, and __@p3b=yellow no dividend__
--- @share
# Grizzly Inc. reports __@q0* its 80% share__
table What Grizzly Inc. reports | Subpart F | Tested income
- @q1 80% share | @q1b $200,000 | @q1c $600,000
- @q2 The 40% deduction | @q2b 0 | @q2c __@q2c+0.2* (240,000)__
- (total) @q3 Taxed | @q3b $200,000 | @q3c $360,000
--- @tax
# So that's __@r0 the $117,600__
table Grizzly Inc.'s U.S. tax | Amount
- @r1 Subpart F income | $200,000
- @r2 Tested income, after 40% off | 360,000
- (total) @r3 Taxable income | $560,000
- @r4 Tax at 21% | ((@r4+0.3 $117,600))
text @r5 On profits that __@r5b=yellow stayed in Europe__
```

Now we can work out Grizzly's bill. [p0] In 2026, its company in Europe made $1 million. [p1] $250,000 of that was interest, [p1b] so it's Subpart F income. [p2] The other $750,000 came from canoes that it made and sold there, [p2b] so it's tested income. [p3] Say that there's no foreign tax for now. [p3b] And remember, there was no dividend. [share] Grizzly owns 80%, [q0] so it only reports 80%. [q1] [q1b] That's $200,000 of Subpart F income, [q1c] and $600,000 of tested income. [q2] [q2b] There's no deduction on the first one. [q2c] On the second, Grizzly deducts 40%, and that's $240,000. [q3] [q3b] So it's taxed on all of the first one, [q3c] and on $360,000 of the second. [tax] Now put them together. [r1] It's taxed on $200,000, [r2] and on $360,000, [r3] so that's $560,000. [r4] At 21%, [r0] the tax is $117,600. [r5] And it's all on profits [r5b] that stayed in Europe.

## Take off the foreign tax (credit)

```screen
# What if Europe __@s0=yellow taxed it, too__?
[left 38]
image twice-sliced-pie 1:1 w=430
[right]
big @s1 Say Grizzly Inc.'s share // of that tax is __@s1b $60,000__
list plain
- @s2 It's all on tested income
- @s3 Grizzly Inc. gets credit for __@s3b* 90%__
--- @gross
# First, __@t0 add the tax back__
table Tested income, Grizzly Inc.'s share | Amount
- @t1 After the foreign tax | $540,000
- @t2 Add back the foreign tax | 60,000
- (total) @t3 What Grizzly Inc. reports | $600,000
- @t4 The 40% deduction | (240,000)
- (total) @t5 Taxed | $360,000
--- @net
# Then take off __@u0* 90% of it__
bridge h=400 $
- (start) @u1 21% of // $360,000 | 75600
- @u2 90% of // $60,000 | -54000
- (total) @u3 U.S. tax | 21600
text @u4 The other __@u4b=yellow $6,000 is lost__
--- @four
# At __@v0* 14% or more__, the U.S. tax is gone
table Foreign tax on $600,000 | Amount
- @v1 At a 14% rate | $84,000
- @v2 90% of it is a credit | $75,600
- @v3 U.S. tax before the credit | $75,600
- (total) @v4 U.S. tax left | ((@v4+0.3 $0))
```

That was with no foreign tax. [s0] But what if Europe taxed it, too? [s1] Say that Grizzly's share of that tax [s1b] is $60,000, [s2] and it's all on the tested income. [s3] Then Grizzly gets credit for [s3b] 90% of it. [gross] You do that in two steps. [t0] First, you add the tax back. [t1] After the foreign tax, Grizzly's share of the tested income is only $540,000. [t2] Add back the $60,000, [t3] and it reports $600,000, just like before. That's called the gross-up. [t4] It deducts 40% of that, [t5] so it's taxed on $360,000. [net] Then you take off the credit. [u1] The U.S. tax on that is $75,600. [u2] [u0] 90% of the foreign tax is $54,000. [u3] So on its tested income, Grizzly owes $21,600. [u4] What about the other $6,000? [u4b] That's lost. There's no carryover for tested income. [four] So how high does the foreign rate have to be, before there's no U.S. tax left? [v1] Try 14%. On $600,000, that's $84,000. [v2] 90% of that is $75,600. [v3] And that's exactly the U.S. tax. [v4] So there's nothing left to pay. [v0] At 14% or more, the credit usually covers all of it.

## The cash comes home (home)

```screen
# In 2027, it pays __@w0 a dividend__
[left 38]
image new-chest 1:1 w=430
[right]
big @w1 Grizzly Inc. gets $400,000
list plain
- @w2 Those profits were __@w2b taxed in 2026__
- @w3 So now the U.S. tax is __@w3b* $0__
- @w4 They're called // __@w4b* previously taxed earnings__
```

In 2027, the cash finally comes home. [w0] Grizzly Europe pays a dividend, [w1] and Grizzly gets $400,000 of it. Does it pay tax again? [w2] No, because those profits were already [w2b] taxed in 2026. [w3] So this time, [w3b] the U.S. tax is zero. [w4] The exam calls them [w4b] previously taxed earnings. The point is that the tax comes once. It just comes early.

## Sales to customers overseas (export)

```screen
# What if Grizzly Inc. __@x0 sells from here__?
svg h=400
<g data-at="x1"><picture name="canoe-shop" x="300" y="270" width="260" height="250" /><text x="300" y="340" text-anchor="middle" font-weight="500">Grizzly Inc.</text><text class="ax" x="300" y="392" text-anchor="middle">Makes canoes here</text></g>
<road y="170" from="500" to="1130" around="820" class="green" data-at="x2" />
<g data-at="x2"><picture name="ship" x="820" y="270" width="250" height="220" /></g>
<g data-at="x3"><picture name="polar-portrait" x="1330" y="270" width="230" height="240" /><text x="1330" y="340" text-anchor="middle" font-weight="500">Foreign customers</text><text class="ax" x="1330" y="392" text-anchor="middle">Use them overseas</text></g>
--- @fd
# That profit gets __@y0* a deduction, too__
table Profit on sales to foreign customers | Amount
- @y1 Profit | $1,000,000
- @y2 Deduct 33.34% | (333,400)
- (total) @y3 Taxed | $666,600
- @y4 Tax at 21% | ((@y4+0.3 $139,986))
text @y5 It's called __@y5b* FDDEI__. Older books say FDII
--- @rates
# So the same $100 can have __@z0 three rates__
columns h=360 max=25
- @z1 Subpart F // income | 21%
- @z2 Sales to foreign // customers | 14%
- @z3 Tested // income | 12.6%
```

There's one more rule that goes with this. [x0] What if Grizzly skips the company in Europe, and sells from here? [x1] It makes the canoes in the U.S., [x2] and ships them [x3] to customers in other countries. Congress wants companies to do that, [fd] so [y0] a C corporation gets a deduction on that profit, too. [y1] Say that it's $1 million. [y2] Grizzly deducts 33.34%, [y3] so it's taxed on $666,600. [y4] The tax is $139,986, and that's about 14%. [y5] The long name is foreign-derived deduction eligible income, [y5b] or {FDDEI|F D D E I}. Older books call it {FDII|F D I I}. [rates] So now you have three rates, side by side. [z0] [z1] Subpart F income is taxed at 21%. [z2] Sales from here to foreign customers come out at about 14%. [z3] And tested income is at 12.6%, before any credit.

## The whole thing (recap)

```screen
# __@rq Is it a CFC__, and what's taxed?
recap
- @r1 :users: Step one | @r1b Keep U.S. owners with __@r1c* at least 10%__
- @r2 :pie-chart: Step two | @r2b Do they have __@r2c* more than 50%__?
- @r3 :percent: Subpart F income | @r3b __@r3c* Taxed in full__
- @r4 :factory: Tested income | @r4b A C corporation __@r4c* deducts 40%__
- @r5 :receipt: Foreign tax on it | @r5b Add it back, then __@r5c* credit 90%__
- @r6 :hand-coins: A later dividend | @r6b __@r6c* Not taxed again__
```

So let's put it together. [rq] Is it a {CFC|C F C}? [r1] First, [r1b] keep the U.S. owners [r1c] with at least 10%. [r2] Then ask if they have [r2b] [r2c] more than 50% together. If they do, two kinds of income are taxed every year. [r3] Subpart F income [r3b] [r3c] is taxed in full. [r4] On tested income, [r4b] a C corporation [r4c] deducts 40%. [r5] If there's foreign tax on that, [r5b] add it back, [r5c] and then credit 90% of it. [r6] And when the cash comes home later, [r6b] [r6c] it isn't taxed again.

## Where to go next (outro)

[links] So don't look for a dividend. Look at who owns the company, and what kind of income it has. [next] In the next video, we'll come back home, and start on S corporations. An owner puts some property into the company, and later takes some out, and only one of those trips is taxed. [date] Bring a pencil for that one.
