---
number: 6.2
title: Gifts and the // dual basis rule
subtitle: One gift, and two numbers for basis
bear: birthday-cake
voice: Brendon
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## A gift brings a basis with it (hook)

```screen
# When you get a gift, __@ti1 a basis__ comes with it
[left 38]
image gift 1:1 w=470
[right]
big @bas Basis
list plain
- @sb What you __@sb+0.2 subtract from the price__ // when you sell
- @paid Usually, it is __@pd what you paid__
- @free For a gift, you start with // __@gb* the giver's basis__
--- @pel
# Some gifts come with __@ti2 two numbers__
logo peloton
[left 38]
image exercise-bike 1:1 w=460
[right]
text @made Peloton makes __@mk exercise bikes__
table The price of one share |
- @ipo September 2019 | ((@p29 $29.00))
- @jul July 1, 2022 | ((@p9=black $9.13))
small @src Peloton's prospectus, September 2019, // and Form 10-Q, December 2023
--- @zone
# What you report __@ti3 depends on your price__
logo peloton
svg h=470
<g data-at="v2"><text x="1053" y="36" text-anchor="middle" font-weight="500" ring="v2+0.4">$29.00</text><text class="ax" x="1053" y="92" text-anchor="middle">Your aunt paid</text></g>
<g data-at="v1"><text x="527" y="36" text-anchor="middle" font-weight="500" ring="v1+0.4">$9.13</text><text class="ax" x="527" y="92" text-anchor="middle">Worth at the gift</text></g>
<g data-at="lo" data-fx="sweep"><bar x="0" y="150" width="500" class="dark" /></g>
<g data-at="lo+0.3"><text x="0" y="270" font-weight="500" hl="lo+0.6">A loss</text><text class="ax" x="0" y="318">Below $9.13</text></g>
<g data-at="mid" data-fx="sweep"><bar x="554" y="150" width="472" class="hatch" /></g>
<g data-at="mid+0.3"><text x="554" y="270" font-weight="500" hl="nil=yellow">Nothing</text><text class="ax" x="554" y="318">In between</text></g>
<g data-at="hi" data-fx="sweep"><bar x="1080" y="150" width="500" class="green" /></g>
<g data-at="hi+0.3"><text x="1080" y="270" font-weight="500" hl="hi+0.6">A gain</text><text class="ax" x="1080" y="318">Above $29.00</text></g>
<g data-at="dual"><text x="0" y="440" hl="dual+0.4*">The dual basis rule</text></g>
```

When somebody gives you property, [ti1] a basis comes with it. [bas] Basis is the number that you [sb] subtract from the price when you sell, so it decides how much gain you pay tax on. [paid] Usually, it's [pd] what you paid. [free] But nobody pays for a gift, so you start with [gb] the giver's basis. [pel] And some gifts come with [ti2] two numbers. [made] Take Peloton, which makes [mk] exercise bikes. [ipo] In September 2019, it sold its first shares to the public, for [p29] $29 each. [jul] On July 1, 2022, a share closed at [p9] $9.13. [src] Those prices are real. [zone] Now we'll make up a gift. Say that your aunt bought one share [v2] for $29, and gave it to you on the day that it was worth [v1] $9.13. What do you report when you sell it? [ti3] It depends on your price. [hi] Above $29, you have a gain. [lo] Below $9.13, you have a loss. [mid] And in between, you have [nil] nothing at all. [dual] That's the dual basis rule. [title] In this video, we'll see [up] a gift that went up, [tax] what gift tax adds to its basis, and [down] a gift that went down. We'll [sales] sell that one at three prices, and see [hold] how long you've held it. Then we'll look at [spouse] a gift between husband and wife, and [draft] find three mistakes on a draft return.

## A gift that went up (up)

```screen
# __@ti1 Leo's aunt__ gives him shares of Bear Co.
[left 40]
image giving 1:1 w=520 | @leo Leo
[right]
list plain
- @cost She __@p20 paid $20,000__ for them
- @worth They are __@w30 worth $30,000__ // on the day of the gift
- @sell Leo sells them for __@s34 $34,000__
--- @easy
# Leo keeps __@ti2 his aunt's basis__
[left 40]
image shares 1:1 w=480
[right]
list plain
- @r30 The gift is __@r30+0.5 worth $30,000__
- @r20 That is __@atl* at least her basis__, $20,000
- @b1 So Leo's basis is __@c20 $20,000__, too
- @name It is called __@cb* a carryover basis__
--- @bar
# He pays tax on __@ti4 her growth__, too
stack @bar max=34000 Leo sells for $34,000
- @bas gray 20000 __@bas+0.2 $20,000__ ;; His basis
- @b2 green 10000 __@g10 $10,000__ ;; Growth before the gift
- @b3 green 4000 __@b3+0.2 $4,000__ ;; After
eq @bar $34,000 - $20,000 | @gain = ((@g14 $14,000))
text @noy __@yet Nobody had paid tax__ on that $10,000
--- @truck
# What counts is her __@ti3 adjusted basis__
[left 40]
image delivery-truck 1:1 w=480
[right]
table A truck from her business |
- @tc What it cost her | ((@c50=black $50,000))
- @td Depreciation she took | ((@d26 (26,000)))
- (total) @ta Her adjusted basis | ((@a24 $24,000))
--- @cmp
# So it counts as __@ti5 a gift that went up__
stack @cmp max=50000 What it is worth on the day of the gift
- @tv green 30000 __@v30 $30,000__
stack @cmp max=50000 Her adjusted basis
- @tb gray 24000 __@b24 $24,000__ ;; Leo's basis, too
text @not The $50,000 that she paid __@not2=yellow does not matter__
```

Start with a gift that went up. [leo] This is Leo, and [ti1] his aunt gives him some shares of Bear Co. [cost] She [p20] paid $20,000 for them, years ago. [worth] On the day of the gift, they're [w30] worth $30,000. [sell] Later, Leo sells them for [s34] $34,000. So what's his gain? [easy] Compare two numbers from the day of the gift. [r30] The shares were worth $30,000, [r20] and that's [atl] at least as much as his aunt's basis. When that's true, [ti2] you keep the giver's basis. [b1] So Leo's basis is [c20] $20,000. [name] It's called [cb] a carryover basis, because it carries over from her to him. [bar] He sells for $34,000. [bas] Subtract the $20,000, [gain] and he has a gain of [g14] $14,000. [b3] $4,000 of it happened after the gift. [b2] But the other [g10] $10,000 is [ti4] his aunt's growth. [noy] Nobody had paid tax on that [yet] yet, so Leo does. [truck] Now a trap. What counts is the giver's [ti3] adjusted basis. Say Leo's aunt gives him a truck from her business. [tc] It cost her [c50] $50,000, [td] but she's taken [d26] $26,000 of depreciation. [ta] So her adjusted basis is [a24] $24,000. [cmp] [tv] On the day of the gift, the truck is worth [v30] $30,000. [tb] That's more than [b24] $24,000, so it counts as [ti5] a gift that went up, and Leo's basis is $24,000. [not] What she paid for it [not2] doesn't matter anymore.

## What gift tax adds (tax)

```screen
# The giver may owe __@ti1 gift tax__
[left 40]
image tax-return 1:1 w=460
[right]
list plain
- @most Most people __@nev never pay it__
- @life There is a large __@exc lifetime exclusion__
- @used Leo's aunt has __@used+0.6=yellow used hers up__
--- @land
# So she pays gift tax on __@ti4 a gift of land__
[left 40]
image farmland 1:1 w=500
[right]
list plain
- @lb Her basis: __@l69 $69,000__
- @lv Worth __@l119 $119,000__ // on the day of the gift
- @lt Gift tax that she pays: __@l40 $40,000__
--- @frac
# Only the tax on __@ti2 the growth__ counts
eq @e1 $119,000 | @e2 - __@ex $19,000__ __@exn annual exclusion__ | @e3 = ((@t100 $100,000))
stack @e3 max=100000 The taxable gift
- @gr green 50000 __@g50 $50,000__ ;; Growth, from $69,000 to $119,000
- @hf gray 50000 $50,000 ;; The rest
text @hf The growth is __@hf2 half of the taxable gift__
--- @add
# So Leo adds __@ti3 half of the gift tax__
table Leo's basis in the land |
- @a1 His aunt's basis | $69,000
- @a2 Half of the $40,000 | ((@a20 20,000))
- (total) @a3 Leo's basis | ((@a89 $89,000))
--- @trap
# Watch out for __@ti5 two easy mistakes__
table What you do with the $40,000 | Leo's basis
- @m1 Add __@m1+0.4=yellow all of it__ | ((@m1c=black $109,000))
- @m2 Divide the growth by __@m2b=yellow the land's full value__ | ((@m2c=black 85,807))
- (total) @m3 Divide the growth by __@m3b* the taxable gift__ | ((@m89 $89,000))
text @none If a gift has not grown, there is __@none2 nothing to add__
```

One thing can raise the basis of a gift, and it's [ti1] gift tax. The giver pays it. [most] Most people [nev] never do, [life] because there's a large [exc] lifetime exclusion. [used] But say Leo's aunt has used hers up. [land] Then she gives him [ti4] some land. [lb] Her basis is [l69] $69,000, [lv] and it's worth [l119] $119,000. [lt] She pays [l40] $40,000 of gift tax. [frac] Does Leo add all of that to his basis? No. He adds only the tax on [ti2] the growth. [e1] So take the value of the land, [e2] and subtract [exn] the annual exclusion, [ex] $19,000 in 2026, which is free of gift tax. [e3] That leaves a taxable gift of [t100] $100,000. [gr] While his aunt had it, its value grew by [g50] $50,000. [hf] That's [hf2] half of the taxable gift. [add] So Leo takes [ti3] half of the tax. [a1] He starts with his aunt's basis, $69,000. [a2] He adds half of the $40,000, and that's [a20] $20,000. [a3] So his basis in the land is [a89] $89,000. [trap] There are [ti5] two easy mistakes here. [m1] One is adding the whole tax. That comes out [m1c] too high. [m2] The other is dividing the growth by [m2b] the full value of the land. That comes out [m2c] too low. [m3] You divide it by [m3b] the taxable gift, and get [m89] $89,000. [none] And if a gift hasn't grown at all, there's [none2] nothing to add.

## A gift that went down (down)

```screen
# There is __@ti1 a loss__ inside this gift
[left 40]
image loss-inside 1:1 w=500
[right]
big @kod Shares of Kodiak Corp.
list plain
- @kp Leo's aunt __@k20 paid $20,000__
- @kw On the day of the gift, // they are __@k14 worth $14,000__
- @kl So they have lost __@k6 $6,000__
--- @why
# You cannot __@ti2 give away a loss__
buckets h=210
- @w1 ![share-drop] Before the gift
  - @w1 The shares went down // __@o1 while his aunt owned them__
  - @w2 She never sold them, // so she __@o2=yellow never took the loss__
- @w3 ![gift] After the gift
  - @w3 Leo __@o3 did not own them__ // when they went down
  - @w4 So he __@o4=yellow* cannot take it, either__
--- @rule
# So the basis __@ti3 waits for the price__
svg h=430
<g data-at="v1"><text x="527" y="36" text-anchor="middle" font-weight="500" ring="m14">$14,000</text><text class="ax" x="527" y="92" text-anchor="middle">Worth at the gift</text></g>
<g data-at="v2"><text x="1053" y="36" text-anchor="middle" font-weight="500" ring="m20">$20,000</text><text class="ax" x="1053" y="92" text-anchor="middle">His aunt's basis</text></g>
<g data-at="lz" data-fx="sweep"><bar x="0" y="150" width="500" class="dark" /></g>
<g data-at="lz+0.3"><text x="0" y="270" font-weight="500">A loss</text><text x="0" y="326" hl="u2*">He uses $14,000</text></g>
<g data-at="nz" data-fx="sweep"><bar x="554" y="150" width="472" class="hatch" /></g>
<g data-at="nz+0.3"><text x="554" y="270" font-weight="500">No gain, no loss</text><text x="554" y="326" hl="u3=yellow*">He uses neither</text></g>
<g data-at="gz" data-fx="sweep"><bar x="1080" y="150" width="500" class="green" /></g>
<g data-at="gz+0.3"><text x="1080" y="270" font-weight="500">A gain</text><text x="1080" y="326" hl="u1*">He uses $20,000</text></g>
```

Now the other kind. His aunt also gives him shares of Kodiak Corp. [kod] [kp] She [k20] paid $20,000 for these, too. [kw] But on the day of the gift, they're only [k14] worth $14,000. [kl] So there's [ti1] a loss inside this gift, [k6] $6,000. [why] Can Leo take that loss on his own return? [w1] The shares went down [o1] while his aunt owned them. [w2] If she'd sold them, the loss would've been hers. But she [o2] never did. [w3] And Leo [o3] didn't own them when they went down. [w4] So he [o4] can't take it, either. The tax law [ti2] won't let you give somebody else your loss. [rule] Here's how it stops you. It makes the basis [ti3] wait for the price. Put every price that Leo could get on one line. [v1] Here's the value on the day of the gift, [m14] $14,000. [v2] And here's his aunt's basis, [m20] $20,000. [gz] If he sells for more than her basis, he has a gain, and [u1] he uses her $20,000. [lz] If he sells for less than the value at the gift, he has a loss, and [u2] he uses the $14,000. [nz] In between, there's no gain and no loss, and [u3] he uses neither one.

## Three prices, three answers (sales)

```screen
# Find __@ti1 the zone__ first, and then subtract
svg h=560
<g data-at="s2"><text x="250" y="36" text-anchor="middle" font-weight="500" ring="p11">$11,000</text></g><pointer from="250 62" to="250 128" class="dark" data-at="s2+0.4" bend="0" />
<g data-at="s3"><text x="790" y="36" text-anchor="middle" font-weight="500" ring="p17">$17,000</text></g><pointer from="790 62" to="790 128" class="gray" data-at="s3+0.4" bend="0" />
<g data-at="s1"><text x="1330" y="36" text-anchor="middle" font-weight="500" ring="p23">$23,000</text></g><pointer from="1330 62" to="1330 128" class="green" data-at="s1+0.4" bend="0" />
<bar x="0" y="150" width="500" class="dark" /><bar x="554" y="150" width="472" class="hatch" /><bar x="1080" y="150" width="500" class="green" />
<text class="ax" x="527" y="282" text-anchor="middle">$14,000</text><text class="ax" x="1053" y="282" text-anchor="middle">$20,000</text>
<g data-at="r2"><text x="0" y="400">$11,000 - $14,000</text></g><g data-at="r2b"><text x="0" y="458" font-weight="500" hl="l3*">A $3,000 loss</text></g>
<g data-at="r3"><text x="554" y="400">In between</text><text x="554" y="458" font-weight="500" hl="zero=yellow*">Nothing</text></g>
<g data-at="r1"><text x="1080" y="400">$23,000 - $20,000</text></g><g data-at="r1b"><text x="1080" y="458" font-weight="500" hl="g3*">A $3,000 gain</text></g>
--- @mid
# __@ti2 Why nothing__ in the middle?
[left 40]
image signpost 1:1 w=480
[right]
cap @t1 Leo sells for $17,000
list plain
- @t1 Try $20,000, and you get __@q1 a loss__
- @t2 But a loss __@q2 has to use $14,000__
- @t3 Try $14,000, and you get __@q3 a gain__
- @t4 But a gain __@q4 has to use $20,000__
- @t5 So he reports __@q5* nothing__
--- @lost
# Leo's loss __@ti3 starts at the gift__
eq @lo1 $20,000 - $11,000 | @lo2 = ((@lo2+0.3=black $9,000))
stack @d1 max=20000 His aunt paid $20,000, and Leo sells for $11,000
- @d1 gray 11000 $11,000 ;; What Leo gets
- @d2 green 3000 __@n3 $3,000__ ;; Leo's loss
- @d3 (hatch) 6000 __@n6=yellow $6,000__ ;; Nobody's loss
text @ev __@ev2 Nobody ever deducts__ the $6,000 from before the gift
```

Let's sell the shares three times. [s1] First, for [p23] $23,000. That's above both numbers, so it's a gain. [r1] Subtract his aunt's $20,000, [r1b] and the gain is [g3] $3,000. [s2] Next, for [p11] $11,000. That's below both numbers, so it's a loss. [r2] This time, use the $14,000, [r2b] and the loss is [l3] $3,000. [s3] And for [p17] $17,000? That's in between. [r3] So Leo reports [zero] nothing. Always find [ti1] the zone first. [mid] But [ti2] why nothing? Try it both ways. [t1] Use his aunt's $20,000, and you get [q1] a loss. [t2] But a loss [q2] has to use $14,000. [t3] So use that, and you get [q3] a gain. [t4] But a gain [q4] has to use $20,000. [t5] Neither one works, so he reports [q5] nothing. [lost] Now look again at the sale for $11,000. [lo1] His aunt paid $20,000, so the shares have lost [lo2] $9,000 in all. [d1] Who gets to deduct that? [d2] Leo takes only [n3] the $3,000 that they lost [ti3] after the gift. [d3] The other [n6] $6,000 came before it, [ev] and [ev2] nobody ever deducts that.

## How long he has held it (hold)

```screen
# The holding period __@ti1 follows the basis__
[left 40]
image clock-gift 1:1 w=520
[right]
list plain
- @long More than one year is __@lt long-term__
- @her Use his aunt's basis, // and __@tk* her time is added__ to his
- @his Use the value at the gift, // and __@st* his time starts that day__
--- @dates
# __@ti2 The same shares__, sold in March 2026
timeline 0..10 pad=110
- @buy 0 __@y19 2019__ ;; His aunt buys
- @gave 6.6 __@oct October 2025__ ;; The gift
- @sold 10 __@mar March 2026__ ;; Leo sells
- @ga span row=2 green 0..10 At a gain, her time counts
- @lo span row=1 gray 6.6..10 At a loss, only his
list plain
- @ga At a gain: __@glt* long-term__
- @lo At a loss: 5 months, so __@lsh=yellow* short-term__
--- @trap
# Her time counts, but __@ti3 is it enough__?
stack @trap max=12 His aunt bought the shares just before the gift
- @five gray 5 __@h5 5 months__ ;; Hers
- @four green 4 __@h4 4 months__ ;; His
- @nine (hatch) 3 3 months ;; Missing
text @nine Nine months in all, so even a gain is __@n9=yellow* short-term__
text @inh Only __@inh2 inherited property__ is always long-term
```

Now, is it long-term or short-term? [long] [lt] More than one year is long-term. So when does Leo's time start? [her] [ti1] The holding period follows the basis. When he uses his aunt's basis, [tk] her time is added to his. [his] When he uses the value at the gift, his time [st] starts that day. [dates] Say that [buy] she bought the Kodiak shares in [y19] 2019. [gave] She gave them to Leo in [oct] October 2025, [sold] and he sells them in [mar] March 2026. [ga] If it's a gain, he's using her basis, so all of her years count. It's [glt] long-term. [lo] If it's a loss, he has only his own five months, and that's [lsh] short-term. They're [ti2] the same shares, on the same day. [trap] But don't write long-term every time. Add up the months, and see [ti3] if it's enough. Say his aunt had the shares for only [five] [h5] 5 months, [four] and Leo had them for [h4] 4 more. [nine] That's 9 months, so even a gain is [n9] short-term. [inh] The one that's always long-term is [inh2] inherited property.

## Between husband and wife (spouse)

```screen
# Now Leo gives shares __@ti1 to his wife__
[left 40]
image spouse-gift 120:109 w=520 | @no Nora
[right]
big @pol Shares of Polar Inc.
list plain
- @l50 Leo's basis is __@j50 $50,000__
- @l35 They are worth __@j35 $35,000__
- @alw Nora takes __@al* his basis, always__, // and __@tim his time__ is added to hers
--- @bro
# To his brother, or __@ti2 to his wife__?
table | __@hb His brother__ | Nora
- @br Sold later for | $32,000 | $32,000
- @b1 Basis for the loss | ((@c35=black $35,000)) | @b1n ((@c50 $50,000))
- (total) @b2 __@b2+0.4=arrow Loss__ | ((@x3=black $3,000)) | @b2n ((@x18 $18,000))
text @wh Between spouses, __@whl* the whole loss comes along__
--- @pays
# It is the same __@ti3 even if she pays him__
[left 40]
image spouse-sale 1:1 w=520
[right]
list plain
- @q1 Nora pays Leo __@z35 $35,000__
- @q2 Leo reports __@z0=yellow no gain or loss__
- @q3 Her basis is still __@z50 $50,000__, // __@z6=yellow not what she paid__
--- @form
# The rule covers __@ti5 a former spouse__, too
[left 40]
image wedding 1:1 w=440
[right]
big @form When the transfer is // __@form+1.8* part of the divorce__
list plain
- @fm1 __@fm1+0.3 No gain or loss__ for the one who gives
- @fm2 And the other one __@fm2+0.3 takes the same basis__
--- @div
# In a divorce, __@ti4 ask about the basis__
cards h=230
- @dv1 ![cash] $100,000 in cash ;; __@nt No tax waiting__
- @dv2 ![shares] $100,000 in shares ;; A basis of __@v20 $20,000__, // so __@v80=yellow* $80,000 of gain__ is waiting
```

There's one kind of gift that never has two numbers. [no] Nora is Leo's wife, [pol] and [ti1] he gives her some shares of Polar Inc. [l50] His basis is [j50] $50,000, [l35] and they're worth only [j35] $35,000. [alw] But between husband and wife, there's no dual basis. Nora takes [al] Leo's basis, whatever the shares are worth, and [tim] his time is added to hers. [bro] Does it matter? [br] Say the shares are sold later, for $32,000. If Leo had given them to [hb] his brother, [b1] the basis for the loss would be [c35] $35,000, [b2] and the loss would be [x3] $3,000. [b1n] [ti2] With Nora, the basis is [c50] $50,000, [b2n] and the loss is [x18] $18,000. [wh] Between spouses, [whl] the whole loss comes along. [pays] And it's the same [ti3] even if she pays him. [q1] Say Nora buys the shares from Leo, for [z35] $35,000. [q2] He reports [z0] no gain or loss. [q3] And her basis is still [z50] $50,000, [z6] not what she paid. [form] The rule covers [ti5] a former spouse, too, when the transfer is part of the divorce. [fm1] There's no gain or loss, [fm2] and the basis stays the same. [div] So in a divorce, [ti4] ask about the basis. [dv1] Say one of them gets $100,000 in cash, with [nt] no tax waiting. [dv2] The other gets shares that are worth $100,000, with a basis of [v20] $20,000. That isn't an even split, because [v80] $80,000 of gain comes with the shares.

## Three mistakes on a draft (draft)

```screen
# Somebody drafted __@ti1 Leo and Nora's tax return__
[left 34]
image form 1:1 w=420
[right]
doc Draft ;; Sales of stock, 2026
- @f1 Bear Co., for $34,000 | __@w1 $4,000 gain__
- @f2 Kodiak Corp., for $17,000 | __@w2 $3,000 loss__
- @f3 Polar Inc., for $32,000 | __@w3 $3,000 loss__
--- @fix
# Every line uses __@ti2 the wrong basis__
table | The draft used | It should be
- @g1 Bear Co. | __@u1=yellow $30,000__, the value at the gift | @g1b ((@k1 $14,000 gain))
- @g2 Kodiak Corp. | __@u2=yellow $20,000__, his aunt's basis | @g2b ((@k2 No gain or loss))
- @g3 Polar Inc. | __@u3=yellow $35,000__, the value at the gift | @g3b ((@k3 $18,000 loss))
--- @order
# Ask __@ti3 in this order__
fork
- @o1 Is it from a husband or a wife? | @o1b Yes > Use __@v1 their basis__
- @o2 Is it worth at least the giver's basis? | @o2b Yes > Use __@v2 the giver's basis__
- @o3 (end) Then __@v3 wait for the price__
```

Now let's use all of it at once. Somebody drafts [ti1] Leo and Nora's tax return, and asks us to check it. [f1] Bear Co., with [w1] a $4,000 gain. [f2] Kodiak Corp., sold for $17,000, with [w2] a $3,000 loss. [f3] And Nora's Polar shares, with [w3] a $3,000 loss. The subtraction is right on all three, but [fix] they all use [ti2] the wrong basis. [g1] The Bear Co. shares went up, so [u1] the value at the gift doesn't matter. [g1b] With his aunt's $20,000, the gain is [k1] $14,000. [g2] The Kodiak shares went down, and Leo's price is in the middle, so [u2] her basis doesn't work there. [g2b] Leo reports [k2] nothing. [g3] And Nora got her shares from her husband, so [u3] forget the value. [g3b] Her loss is [k3] $18,000. [order] So ask [ti3] in this order. [o1] Is it from a husband or a wife? [o1b] Then use [v1] their basis. [o2] If not, was it worth at least the giver's basis? [o2b] Then use [v2] the giver's. [o3] And if it was worth less, [v3] wait for the price, since the price decides which number to use.

## The whole thing on one screen (recap)

```screen
# What is the basis of a gift?
recap
- @r1 :trending-up: Worth at least the giver's basis | __@z1* The giver's basis__
- @r2 :landmark: The giver paid gift tax | Add the tax on __@z2* the growth__
- @r3 :trending-down: Worth less, and sold | The giver's basis __@z3* for a gain__, // the value at the gift __@z4* for a loss__
- @r4 :circle-slash: Sold in between | __@z5=yellow* No gain, no loss__
- @r5 :clock: Holding period | It __@z6* follows the basis__
- @r6 :house: From a husband or a wife | __@z7* Always their basis__
```

Here's the whole thing. [r1] If a gift is worth at least the giver's basis, use [z1] the giver's basis. [r2] If the giver paid gift tax, add the part for [z2] the growth. [r3] If it's worth less, look at the price. Use the giver's basis [z3] for a gain, and the value at the gift [z4] for a loss. [r4] In between, there's [z5] nothing to report. [r5] The holding period [z6] follows the basis. [r6] And from a husband or a wife, it's [z7] always their basis.

## Where to go next (outro)

[links] So when somebody gives you something, say thank you, and then ask about their basis. [next] In the next video, the property comes from somebody who died, and all of these rules change.
