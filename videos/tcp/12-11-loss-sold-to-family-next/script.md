---
number: 12.11
title: A loss sold to family, // and what happens next
subtitle: Three resale prices, two traps, and the rule for gains
bear: books
voice: Boyd
spoken: shine
links: Related Party Transactions: the chapter, practice questions, and a simulation
---

## When a loss stays in the family (hook)

```screen
# A loss on a sale to family __@h1=yellow does not count__
[left 38]
image loss-stays-in-the-family 1:1 w=500
[right]
list plain
- @h0 You sell to __@h0b somebody related__ to you
- @h1 You cannot deduct __@h1c the loss__
big @h2 So where does the loss __@h2b* go next__?
--- @el
# Elena sells her land __@e0 to her brother, Marcus__
svg h=520
<g style="font-size:44px">
<g data-at="el+0.2"><picture name="polar-clerk" x="200" y="240" width="240" height="230" /><text x="200" y="306" text-anchor="middle" font-weight="500">Elena</text></g>
<g data-at="e0"><picture name="polar-portrait" x="1340" y="240" width="240" height="230" /><text x="1340" y="306" text-anchor="middle" font-weight="500">Marcus</text></g>
<arrow x="380" y="80" width="780" class="green" data-at="e0" text="The land" />
<g data-at="e1"><text x="200" y="376" text-anchor="middle">She paid <tspan font-weight="500">$160,000</tspan></text></g>
<g data-at="e2"><text x="1340" y="376" text-anchor="middle">He pays <tspan font-weight="500">$120,000</tspan></text></g>
<g data-at="e3"><text x="770" y="306" text-anchor="middle" hl="e3b">That is a fair price</text></g>
<g data-at="e4"><text x="200" y="480" font-weight="500" ring="e4b=black">$40,000 loss</text></g>
<g data-at="e5"><text x="520" y="480">Section 267:</text><text x="800" y="480" hl="e5b=yellow*">the loss is disallowed</text></g>
</g>
```

When you sell something at a loss to [h0] [h0b] somebody related to you, [h1] you can't deduct [h1c] the loss. [h2] But what happens to it after that? Sometimes the buyer gets to use it, and sometimes [h2b] nobody ever does. [el] Here's a case. Elena has some land, and she sells it to [e0] her brother, Marcus. [e1] She paid $160,000 for it, years ago. [e2] He pays her $120,000, [e3] and that's [e3b] a fair price today. [e4] So she has a loss of [e4b] $40,000. [e5] But a brother is related, even when the price is fair, so under {Section 267|Section two sixty-seven}, [e5b] the loss is disallowed. She deducts nothing. [title] In this video, we'll follow that $40,000. We'll see what happens if Marcus sells [high] at a high price, [middle] at a middle one, or [low] at a low one. Then we'll look at [clock] two traps, and at [spouse] what changes for a husband or wife, or for [group] two companies. And we'll finish with [building] the rule for gains.

## What Marcus starts with (start)

```screen
# His basis is __@b0 what he paid__
[left 38]
image polar-portrait 1:1 w=440
[right]
table What could his basis be? | Amount
- @b1 What Marcus paid | ((@b1b $120,000))
- @b2 What Elena paid | __@b2b=yellow $160,000__
text @b3 Her loss is __@b3b=yellow not__ added to his basis
--- @cp
# Her loss is like __@c0* a coupon__
[left 38]
image ticket 1:1 w=440
[right]
list plain
- @c0b Elena's disallowed loss: __@c0b+0.2 $40,000__
- @c1 Good only for __@c1b Marcus, on this land__
- @c2 Good only __@c2b against a gain__
- @c3 It can __@c3b=yellow never make a loss__, // or make one bigger
--- @ln
# Two prices cut the line into __@l3 three parts__
svg h=420
<g style="font-size:44px">
<path d="M40 200H1500" stroke="var(--text)" stroke-width="5" />
<g data-at="l1"><path d="M520 130V270" stroke="var(--text)" stroke-width="5" /><text x="520" y="104" text-anchor="middle" font-weight="500" ring="l1b=black">$120,000</text><text x="520" y="40" text-anchor="middle">Marcus paid</text></g>
<g data-at="l2"><path d="M1010 130V270" stroke="var(--text)" stroke-width="5" /><text x="1010" y="104" text-anchor="middle" font-weight="500" ring="l2b=black">$160,000</text><text x="1010" y="40" text-anchor="middle">Elena paid</text></g>
<g data-at="l3"><text x="280" y="340" text-anchor="middle" hl="l3+0.3">A low price</text></g>
<g data-at="l3+0.5"><text x="765" y="340" text-anchor="middle" hl="l3+0.8">A middle price</text></g>
<g data-at="l3+1"><text x="1260" y="340" text-anchor="middle" hl="l3+1.3">A high price</text></g>
</g>
```

Marcus starts with [b0] what he paid. [b1] That's his basis, his cost for tax, [b1b] $120,000. [b2] It's not [b2b] the $160,000 that Elena paid, [b3] and her loss isn't [b3b] added to it. [cp] But he does get something extra. Think of her [c0b] $40,000 as [c0] a coupon. [c1] It's good only for [c1b] Marcus, and only on this land. [c2] He can use it [c2b] against a gain. [c3] But it can [c3b] never make a loss for him, or make one bigger. [ln] So two prices matter. [l1] One is what Marcus paid, [l1b] $120,000. [l2] The other is what Elena paid, [l2b] $160,000. They cut the line [l3] into three parts, and what the coupon is worth depends on where his own sale lands.

## He sells for more than she paid (high)

```screen
# Marcus sells to a stranger for __@m0 $190,000__
bridge h=400 $
- @m1 (start) Price | 190000
- @m2 His basis | -120000
- @m3 (total) His gain | 70000
- @m4 Elena's loss | -40000
- @m5 (total) He is taxed on | 30000
--- @chk
# Look at it as __@k0 one family__
[left 38]
image family-tree-two-rules 1:1 w=480
[right]
eq @k1 $190,000 | @k2 - $160,000 | @k3 = ((@k3b $30,000))
text @k1 What the land sold for, // less what Elena paid
big @k4 All $40,000 of the coupon __@k4b* was used__
```

Say that Marcus sells the land to a stranger, for [m0] [m1] $190,000. [m2] Take off his basis, $120,000, [m3] and his gain is $70,000. [m4] Now he uses the coupon, and all $40,000 of it comes off. [m5] So he's taxed on only $30,000. [chk] Does that make sense? Look at the two of them as [k0] one family. [k1] The land left the family for $190,000. [k2] It came in for $160,000. [k3] So the family as a whole made [k3b] $30,000, and that's what gets taxed. [k4] The whole coupon [k4b] was used.

## He sells for something in between (middle)

```screen
# Now the price is __@n0 $135,000__
bridge h=400 $
- @n1 (start) Price | 135000
- @n2 His basis | -120000
- @n3 (total) His gain | 15000
- @n4 Elena's loss | -15000
- @n5 (total) He is taxed on | 0
--- @rest
# He used $15,000 of it. __@o0 What about the rest__?
[left 34]
image ticket 1:1 w=420
[right]
stack max=40000 Elena's $40,000 loss
- @o1 green 15000 __@o1b $15,000__ ;; Used
- @o2 gray 25000 __@o2b $25,000__ ;; Gone
list plain
- @o3 He cannot __@o3b=yellow save it__ for later
- @o4 She cannot __@o4b=yellow have it back__
```

Now say that the price is only [n0] [n1] $135,000. [n2] Take off the same basis, [n3] and his gain is $15,000. [n4] The coupon can only bring a gain down to zero, so he uses just $15,000 of it. [n5] He's taxed on nothing. [rest] So [o0] what about the rest? [o1] He used [o1b] $15,000, [o2] and the other [o2b] $25,000 is gone. [o3] Marcus can't [o3b] save it for another year, [o4] and Elena can't [o4b] have it back.

## He sells for less than he paid (low)

```screen
# What if he gets only __@p0 $105,000__?
[left 38]
image share-drop 1:1 w=460
[right]
eq @p1 $105,000 | @p2 - $120,000 | @p3 = ((@p3b ($15,000)))
list plain
- @p4 He can deduct __@p4b his own $15,000 loss__
- @p5 There is no gain, so // the coupon is __@p5b=yellow worth nothing__
- @p6 All $40,000 of it __@p6b=yellow is gone__
--- @add
# Do not __@p7=yellow add the two losses__
table Marcus's return | Amount
- @p8 His own loss | ($15,000)
- @p9 Elena's loss | @p9b __@p9b+0.2=yellow 0__
- (total) @p10 What he reports | ((@p10b ($15,000)))
--- @sd
# One loss, and __@q0 three prices__
table Marcus sells for | $105,000 | $135,000 | $190,000
- @q1 Realized gain or loss | ($15,000) | $15,000 | $70,000
- @q2 Disallowed loss that he uses | 0 | (15,000) | (40,000)
- (total) @q3 Recognized gain or loss | @q3a ((@q3a+0.2 ($15,000))) | @q3b ((@q3b+0.2 $0)) | @q3c ((@q3c+0.2 $30,000))
- @q4 Disallowed loss that is gone | @q4a ((@q4a+0.2=black $40,000)) | @q4b ((@q4b+0.2=black $25,000)) | @q4c ((@q4c+0.2=black $0))
```

What if the land keeps falling, and he gets only [p0] [p1] $105,000? [p2] He paid $120,000, [p3] so he has a loss, [p3b] $15,000. [p4] That one [p4b] is his own, and he sold to a stranger, so he can deduct it, up to the usual limit for capital losses. [p5] But there's no gain, so the coupon is [p5b] worth nothing. [p6] All $40,000 of Elena's loss [p6b] is gone. [add] A common mistake is to [p7] add the two together. [p8] His own loss counts, [p9] but Elena's [p9b] never does, [p10] so he reports [p10b] $15,000, and nothing more. [sd] So here are [q0] all three prices. [q1] Always start with his own gain or loss. That's what the exam calls the realized gain or loss. [q2] Then use the disallowed loss, but never go past zero. [q3] What's left is the recognized gain or loss, which is what he reports. It's [q3a] a loss of $15,000, [q3b] nothing, [q3c] or a gain of $30,000. [q4] And look at what's lost. [q4a] At the low price, it's all $40,000, [q4b] in the middle it's $25,000, [q4c] and at the high price, nothing.

## What Elena could have done (instead)

```screen
# How could Elena __@w0 keep her loss__?
buckets h=220
- @w1 ![note-given-to-daughter] Sell inside the family
  - @w1b __@w1c=yellow No deduction__ for her
  - @w1d Marcus may use it, __@w1e or may not__
- @w2 ![land-deal] Sell to a stranger
  - @w2b She has her __@w2c* whole $40,000 loss__
  - @w3 Marcus can buy __@w3b some other land__
--- @who
# Not every relative __@wa counts as family__
[left 32]
image tempted-to-buy-from-cousin 1:1 w=430
[right]
table Related | Not related
- @wb Brothers and sisters | @wf Cousins
- @wc A husband or wife | @wg Aunts and uncles
- @wd Parents, and up | @wh Nieces and nephews
- @we Children, and down | @wi In-laws
```

Could Elena [w0] have kept her loss? [w1] When she sells inside the family, [w1b] [w1c] she deducts nothing, [w1d] and Marcus may use it, [w1e] or he may not. [w2] If she sells to a stranger, [w2b] she has [w2c] her whole $40,000 loss. [w3] And if Marcus still wants land, he can buy [w3b] some other land. Give that advice before the sale, because nobody can fix it after. [who] And not every relative [wa] counts as family here. [wb] Brothers and sisters do, [wc] and so does a husband or wife. [wd] So do parents and grandparents, [we] and children and grandchildren. [wf] But cousins don't, [wg] or aunts and uncles, [wh] or nieces and nephews, [wi] or in-laws. So if Elena sold to a cousin at a fair price, she could deduct her loss.

## Two traps for the buyer (clock)

```screen
# Trap 1: his clock __@r0* starts again__
[left 38]
image holding-clock-restarts 1:1 w=460
[right]
list plain
- @r1 Elena owned the land for __@r1b six years__
- @r2 Marcus starts at __@r2b zero__
- @r3 He sells it for $190,000, // __@r3b after eight months__
- @r4 His $30,000 gain is __@r4b=yellow short-term__
--- @gift
# Trap 2: he gives the land __@s0 to his daughter__
[left 38]
image gift-with-baggage 1:1 w=460
[right]
list plain
- @s1 She takes over __@s1b his $120,000 basis__
- @s2 The coupon __@s2b=yellow stays behind__
eq @s3 $190,000 | @s3+0.4 - $120,000 | @s4 = ((@s4b $70,000))
text @s5 She is taxed on __@s5b=yellow all of it__
--- @wash
# A wash sale __@t0 works another way__
table What happens | A wash sale | A sale to family
- @t1 Who owns it now | __@t1b You do__ | __@t1c Somebody related__
- @t2 What it covers | @t2b __@t2b+0.2 Stock and securities__ | @t2c __@t2c+0.2* Any property__
- @t3 Your loss goes to | @t3b __@t3b+0.2 Your new shares__ | @t3c __@t3c+0.2 The buyer's coupon__
- @t4 The holding period | @t4b __@t4b+0.2 Carries on__ | @t4c __@t4c+0.2=yellow Starts again__
```

There are two traps for the buyer. The first is his holding period, which is how long he's owned it. [r1] Elena had the land for [r1b] six years. [r0] But the clock starts again, [r2] so Marcus begins [r2b] at zero. [r3] If he sells it for $190,000 [r3b] after only eight months, [r4] his $30,000 gain is [r4b] short-term, and it's taxed at the higher, ordinary rates. [gift] The second trap is a gift. Say that Marcus doesn't sell. He gives the land [s0] to his daughter. [s1] She takes over [s1b] his $120,000 basis. [s2] But the coupon [s2b] stays behind, because only the first buyer can use it. [s3] If she sells for $190,000, [s4] her gain is [s4b] $70,000, [s5] and she's taxed on [s5b] all of it. [wash] Don't mix this up with [t0] a wash sale. [t1] There, [t1b] you buy the same thing back yourself. Here, [t1c] somebody related has it. [t2] A wash sale is [t2b] only about stock and securities. [t2c] This rule covers any property, even bitcoin. [t3] In a wash sale, your loss goes into [t3b] your new shares. [t3c] Here, it turns into a coupon for the buyer. [t4] And the holding period [t4b] carries on in a wash sale, [t4c] but it starts again here.

## If the buyer is a husband or wife (spouse)

```screen
# What if she sells it to __@v0 her husband__?
[left 38]
image wedding 1:1 w=460
[right]
table Section 1041 | Her husband
- @v1 Elena's loss | $0
- @v2 His basis | @v2b ((@v2c $160,000))
- @v3 His holding period | @v3b __@v3c* Keeps her six years__
--- @vt
# Now he sells it __@v4 for $105,000__
table If Elena's buyer was | Her brother | Her husband
- @v5 Price from a stranger | $105,000 | $105,000
- @v6 Basis | (120,000) | __@v6b (160,000)__
- (total) @v7 His loss | @v7a ((@v7a+0.2=black ($15,000))) | @v7b ((@v7b+0.2 ($55,000)))
text @v8 A loss between husband and wife __@v8b* moves to the buyer__
text @v9 A former one counts too, __@v9b for a year after the marriage ends__
```

What if the buyer is [v0] her husband, and not her brother? Then another rule takes over, {Section 1041|Section ten forty-one}. [v1] Elena still has no loss. [v2] But her husband takes [v2b] [v2c] her basis, $160,000, even though he paid less. [v3] And he also [v3b] [v3c] keeps her six years. [vt] Now say that he sells it, [v4] [v5] to a stranger, for $105,000. [v6] The price is the same as before, [v6b] but his basis is higher. [v7] Her brother had [v7a] a loss of $15,000. [v7b] Her husband has a loss of $55,000, and it's long-term. [v8] So between a husband and wife, the loss [v8b] moves to the buyer. [v9] The same goes for a former husband or wife, [v9b] for a year after the marriage ends.

## When two companies are related (group)

```screen
# Here, both of them __@x0 are companies__
[left 38]
image goods-still-in-the-family 1:1 w=480
[right]
list plain
- @x1 Bruin Corp. owns __@x1b 75% of Lodge Corp.__
- @x2 Year 1: it sells some land to Lodge Corp.
- @x2c The loss is ((@x2b=black $50,000))
--- @wait
# The loss __@x3* waits__ until the land leaves the group
timeline 0..3 pad=0
- @x3 year gray 0..2 The $50,000 loss waits
- @x5 year green 2..3 Year 3
list plain
- @x6 Lodge Corp. sells the land __@x6a to a stranger__
- @x7 Now Bruin Corp. __@x6b* deducts its $50,000__
```

And what if [x0] both of them are companies? Then they may be a group. That means that [x1] one of them owns [x1b] more than half of the other, and here it's 75%. [x2] In Year 1, Bruin Corp. sells some land to Lodge Corp. [x2c] at a loss of [x2b] $50,000. [wait] That loss isn't gone, and it isn't a coupon, either. [x3] It waits. [x5] In Year 3, [x6] Lodge Corp. sells the land [x6a] to a stranger. Now the land has left the group, [x7] so Bruin Corp. [x6b] deducts its own $50,000.

## When there's a gain instead (building)

```screen
# Now Marcus sells a building __@y0 to his own company__
[left 38]
image commercial-building-sold 1:1 w=480
[right]
list plain
- @y0b With a gain, the tax is __@y0c never in doubt__
- @y0d The question is __@y0e* at what rate__
- @y1 He owns __@y1b 60% of Kodiak Corp.__
--- @sum
# How big is __@y1c his gain__?
[left 38]
image office 1:1 w=480
[right]
eq @y2 $250,000 | @y3 - $70,000 | @y4 = ((@y4b=black $180,000))
text @y2+0.3 His cost, less depreciation, is his basis
eq @y5 $420,000 | @y5+0.4 - $180,000 | @y6 = ((@y6b $240,000))
text @y5 The price, less his basis, is his gain
--- @cmp
# The same gain, __@z0 with two buyers__
stack max=240000 If a stranger buys it
- @z1 dark 70000 __@z1b $70,000__ ;; Taxed at up to 25%
- @z2 gray 170000 __@z2b $170,000__ ;; Taxed at up to 20%
text @z1c The $70,000 is __@z1d unrecaptured Section 1250 gain__
stack max=240000 If Kodiak Corp. buys it, under Section 1239
- @z3 green 240000 __@z3b* $240,000__ ;; All ordinary income, up to 37%
--- @why
# Why is the rule __@zw0 so hard on him__?
[left 38]
image own-mirror 1:1 w=460
[right]
list plain
- @zw1 He would pay __@zw1b a low rate__ on the gain
- @zw2 His company would depreciate __@zw2b the full $420,000__
- @zw3 That comes off __@zw3b ordinary income__
- @zw4 And he is __@zw4b* on both sides__ of the sale
--- @inst
# He can't __@ab0=yellow spread the gain out__, either
[left 38]
image building-and-four-payments 1:1 w=460
[right]
list plain
- @ab1 Kodiak Corp. pays him __@ab1b over four years__
- @ab2 All $240,000 is taxed __@ab2b=yellow in Year 1__
- @ab3 The only way out is to show that // __@ab3b avoiding tax wasn't a main reason__
--- @land
# The land under it is __@ac0 a separate sale__
[left 38]
image farmland 1:1 w=460
[right]
list plain
- @ac1 Say that the land has __@ac1b a $60,000 gain__
- @ac2 Nobody can __@ac2b depreciate land__
- @ac3 So that gain __@ac3b* keeps its low rate__, // as a Section 1231 gain
```

That was all about losses. Now Marcus has a building, and he sells it at a gain, [y0] to his own company. [y0b] The gain is taxed, [y0c] and nobody doubts that. [y0d] The question is [y0e] at what rate. [y1] The company is Kodiak Corp., and he owns [y1b] 60% of it. [sum] So how big is [y1c] his gain? [y2] The building cost $250,000, [y3] and he's taken $70,000 of straight-line depreciation, [y4] so his basis is [y4b] $180,000. [y5] The price is $420,000, [y6] so his gain is [y6b] $240,000. [cmp] Now compare [z0] two buyers. [z1] If a stranger buys it, [z1b] $70,000 of the gain comes from depreciation, so it's [z1c] [z1d] unrecaptured {Section 1250|Section twelve fifty} gain, taxed at up to 25%. [z2] The other [z2b] $170,000 is taxed at up to 20%. [z3] But if Kodiak Corp. buys it, {Section 1239|Section twelve thirty-nine} makes [z3b] all $240,000 ordinary income. [why] Why is it [zw0] so hard on him? [zw1] Without this rule, he'd pay [zw1b] a low rate on the gain. [zw2] Then his company would depreciate [zw2b] the full $420,000, [zw3] and take that off [zw3b] ordinary income. [zw4] And he's [zw4b] on both sides of the sale, so he could do it whenever he liked. [inst] There's more. He can't [ab0] spread the gain out. [ab1] Say that Kodiak Corp. pays him [ab1b] over four years. With a stranger, he could report the gain as the money comes in. [ab2] Here, all $240,000 is taxed [ab2b] in Year 1. [ab3] The only way out is to show that [ab3b] avoiding tax wasn't a main reason for the sale. [land] The land under the building is [ac0] a separate sale. [ac1] Say that it has [ac1b] a $60,000 gain. [ac2] Nobody can [ac2b] depreciate land, [ac3] so that gain [ac3b] keeps its low rate, as a {Section 1231|Section twelve thirty-one} gain.

## The two rules, side by side (both)

```screen
# One rule for losses, __@ad0 and one for gains__
table The question | Section 267 | Section 1239
- @ad1 What does it stop? | __@ad1b A loss__ | __@ad1c A low rate on a gain__
- @ad2 Which property? | __@ad2b Any__ | __@ad2c What the buyer depreciates__
- @ad3 A sister sells to a brother? | __@ad3b Yes__ | __@ad3c=yellow No__
- @ad4 An owner sells to their company? | __@ad4b Yes__ | __@ad4c Yes__
- @ad5 Do a partner's shares count? | __@ad5b Yes__ | __@ad5c=yellow No__
```

So there's one rule for losses, [ad0] and one for gains. [ad1] Section 267 stops [ad1b] a loss. Section 1239 stops [ad1c] a low rate on a gain. [ad2] The first covers [ad2b] any property. The second covers only [ad2c] what the buyer can depreciate. [ad3] If a sister sells to her brother, [ad3b] the first rule applies, [ad3c] but the second doesn't, because there's no company. [ad4] If an owner sells to a company that they control, [ad4b] [ad4c] both can apply. [ad5] And when you count shares, a partner's count [ad5b] for a loss, [ad5c] but not for a gain.

## The whole thing on one screen (recap)

```screen
# Follow the loss __@rt to the next sale__
recap
- @r1z :tag: The buyer's basis | @r1y __@r1x* What the buyer paid__
- @r2z :ticket: The seller's loss | @r2y Only cuts a gain, __@r2x* down to zero__
- @r3z :clock: The holding period | @r3y __@r3x* Starts again__, and a gift loses the coupon
- @r4z :users: A husband or wife | @r4y __@r4x* Takes over__ the basis and the time
- @r5z :building-2: Two companies | @r5y The loss __@r5x* waits__
- @r6z :trending-up: A gain | @r6y Ordinary, if the company // __@r6x* can depreciate it__
```

So after a sale to family, [rt] follow the loss to the next sale. [r1z] The buyer's basis is [r1y] [r1x] what the buyer paid. [r2z] The seller's loss [r2y] only cuts a gain, [r2x] down to zero. [r3z] The holding period [r3y] [r3x] starts again, and a gift loses the coupon. [r4z] A husband or wife is different, and [r4y] [r4x] takes over the basis and the time. [r5z] Between two companies, [r5y] the loss [r5x] waits. [r6z] And a gain on a sale to your own company [r6y] is ordinary, if the company [r6x] can depreciate what it bought.

## The end of the series (outro)

[links] So when you see a loss inside a family, write down two prices, what the seller paid and what the buyer paid. Then look at the next sale. And that's the last video in the TCP series. If there's a topic that you're still not sure about, go back to it, and take it one scene at a time. [date] Thank you for studying with us, and good luck on TCP.
