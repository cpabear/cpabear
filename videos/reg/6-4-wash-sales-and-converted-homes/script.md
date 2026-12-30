---
number: 6.4
title: Wash sales and homes // turned into rentals
subtitle: Two losses that the tax law keeps back
bear: piggy
voice: Rob
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## A loss that you can't deduct (hook)

```screen
# Sell at a loss, and __@ti1 buy it right back__
[left 40]
image revolving-door 1:1 w=520
[right]
big @ws __@ws+0.2* A wash sale__
list plain
- @l1 You sell stock __@l1b at a loss__
- @l2 You buy the same stock __@l2b right away__
- @l3 So you __@l3b=yellow cannot deduct the loss__ __@yet yet__
--- @irs
# The IRS wrote about __@ti2 a loss like this__
stack @irs max=1000 100 shares that cost $1,000
- @i1 gray 600 __@i6 $600__ ;; Sold for
- @i2 (hatch) 400 __@i4 $400__ ;; The loss
text @mu The IRS __@mu+0.3 made up the example__
small IRS published guidance, 2008
--- @next
# The next day, __@ti3 a retirement account__ buys
[left 40]
image piggybank 1:1 w=440
[right]
list plain
- @n1 The same person's __@n1b retirement account__
- @n2 100 shares of __@n2b the same company__
- @n3 The $400 loss __@n3b=yellow* never gets deducted__
small IRS published guidance, 2008
```

If you sell stock at a loss, and [ti1] buy it right back, [ws] that's a wash sale. [l1] You really did sell [l1b] at a loss. [l2] But you bought the same stock [l2b] right away, so you still own what you owned before. [l3] And the tax law [l3b] won't let you deduct that loss yet. Usually, it only [yet] has to wait. But it can disappear, too. [irs] In 2008, the IRS wrote about [ti2] a loss like this. [mu] It made up the example, to explain the rule. [i1] Somebody sells 100 shares for [i6] $600. They cost $1,000, [i2] so the loss is [i4] $400. [next] The next day, [ti3] a retirement account buys. [n1] It belongs to [n1b] the same person, [n2] and it buys 100 shares of [n2b] the same company. [n3] That makes it a wash sale, and the $400 [n3b] never gets deducted, by anybody. [title] In this video, we'll see [window] the days around a sale, [count] what counts as buying back, and [carry] where the loss goes. We'll [partial] buy back only some of the shares, and [ira] use a retirement account. Then a home becomes a rental, so we'll find [home] the loss that's personal, [dep] its depreciation, and [sell] three prices for the house.

## Thirty days on each side (window)

```screen
# Nell wants __@ti1 a loss__ before the year ends
[left 40]
image nell-sells 1:1 w=520 | @nell Nell
[right]
big @kob 100 shares of Koala Inc.
list plain
- @k9 She paid __@k9b $9,000__ two years ago
- @k5 She sells on December 15, for __@k5b $5,000__
- @k4 That is __@k4b* a $4,000 loss__
--- @back
# Three weeks later, she is __@ti2 back where she was__
buckets h=200
- @b1 ![shares] Before December 15
  - @b1 100 shares of Koala Inc.
- @b2 ![shares] After January 5
  - @b2 100 shares of Koala Inc.
  - @b3 And __@b3b=yellow a $4,000 deduction?__
--- @win
# The law looks at 30 days __@ti3 before and after__
timeline 0..60 pad=120
- @w1 30 __@w1b December 15__ ;; She sells
- @w4 51 __@w4b January 5__ ;; She buys
- @w2 0 __@w2b November 15__
- @w3 60 __@w3b January 14__
- @wb span green 0..60 Buy in here, and it is a wash sale
text @yr The new year __@yrb does not stop it__
--- @early
# She can also buy __@ti4 too early__
[left 40]
image calendar 1:1 w=480
[right]
table If she buys on | Wash sale?
- @e1 December 1, before she sells | @e1b __@e1b+0.2=yellow Yes__
- @e2 January 14, 30 days after | @e2b __@e2b+0.2=yellow Yes__
- @e3 January 15, 31 days after | @e3b __@e3b+0.2 No__
```

[nell] This is Nell. It's December, and she'd like [ti1] a loss for her tax return. [k9] Two years ago, she paid [k9b] $9,000 for 100 shares of [kob] Koala. [k5] On December 15, she sells them for [k5b] $5,000, [k4] so she's lost [k4b] $4,000. [back] Then, on January 5, she buys 100 shares back. So what has changed? [b1] She had 100 shares before, [b2] and she has 100 shares now. She's [ti2] back where she was. [b3] The only new thing would be [b3b] the deduction. That's why the law doesn't allow it. [win] So how close is too close? [w1] Start from the day of the sale, [w1b] December 15. [ti3] Go back 30 days, [w2] to [w2b] November 15, and go forward 30 days, [w3] to [w3b] January 14. [wb] With the day of the sale, that's 61 days. [w4] Nell bought on [w4b] January 5, so it's a wash sale. [yr] And the new year [yrb] doesn't stop it. [early] People forget the days before the sale. [e1] Say Nell buys 100 more shares on December 1, and then sells the old ones. [ti4] She bought too early, and [e1b] it's a wash sale. [e2] January 14 is day 30, so [e2b] that's still inside. [e3] On January 15, [e3b] she's free to buy.

## What counts as buying it back (count)

```screen
# It has to be __@ti1 substantially identical__
cards h=220
- @c1 ![shares] The same stock ;; __@c1b=yellow A wash sale__
- @c2 ![contract] An option to buy it ;; __@c2b=yellow A wash sale__
- @c3 ![share-price] A competitor's stock ;; __@c3b Not a wash sale__
--- @gain
# The rule stops losses, __@ti2 never gains__
table She sells and buys right back | On her tax return
- @g1 Sold at __@g1b a loss__ | @g1c __@g1d=yellow No loss yet__
- @g2 Sold at __@g2b a gain__ | @g2c __@g2d Taxed now__
text @g3 The basis of her new shares is simply __@g3b what she paid__
--- @coin
# The rule was written for __@ti3 stock and securities__
[left 40]
image digital-coin 1:1 w=440
[right]
big @btc What about __@btb bitcoin__?
list plain
- @bt1 It is __@bt1b not a security__
- @bt2 Congress has looked at __@bt2b changing the rule__
- @bt3 Check the law __@bt3b=yellow* for the year of the sale__
```

What does she have to buy? The law says stock that's [ti1] substantially identical. [c1] So Koala shares count, of course, and [c1b] that's a wash sale. [c2] An option to buy Koala shares [c2b] counts, too. [c3] But stock in a competitor is a different company, so [c3b] it's not identical. Nell could buy that on the same day. [gain] And [ti2] the rule only stops losses. [g1] When she sells at [g1b] a loss and buys right back, [g1c] she gets [g1d] no loss yet. [g2] When she sells at [g2b] a gain and buys right back, [g2c] the gain is [g2d] taxed now, as always. [g3] The basis of her new shares is simply [g3b] what she paid. [coin] The rule was written for [ti3] stock and securities. [btc] So what about bitcoin? [bt1] It's a digital asset, and [bt1b] not a security. When we made this video, the rule didn't [btb] cover it, so you could still deduct that loss. [bt2] But Congress has looked at [bt2b] changing that. [bt3] So check the law [bt3b] for the year of the sale.

## Where the loss goes (carry)

```screen
# The loss moves into __@ti1 the new shares__
stack max=9400 The basis of Nell's new shares
- @s1 gray 5400 __@s1b $5,400__ ;; What she paid on January 5
- @s2 green 4000 __@s2b $4,000__ ;; The loss that has to wait
eq @s3 $5,400 + $4,000 | = ((@s3b $9,400))
text @s4 A higher basis means __@s4b a smaller gain later__
--- @time
# Her __@ti2 two years__ come along, too
timeline 0..30 pad=120
- @h1 0 __@h1b December 2024__ ;; She buys
- @h2 24 w=300 December 2026 ;; She sells
- @h3 30 June 2027 ;; She sells for good
- @h4 span green 0..24 The old shares: 2 years
- @h4b span green 24.7..30 The new
text @h5 The new shares are __@h5b* long-term__ from the first day
--- @june
# In June, she sells them for __@ti3 $10,000__
[left 40]
image suitcase-shares 1:1 w=500
[right]
table On her tax returns | Gain
- @j1 December | ((@j1b=black $0))
- @j2 June: $10,000 - $9,400 | ((@j2b 600))
- (total) @j3 In all | ((@j3b $600))
--- @bank
# Is that fair? __@ti4 Follow the cash__
stack @bank max=15000 She paid $14,400
- @m1 gray 9000 __@m1b $9,000__ ;; The old shares
- @m2 gray 5400 __@m2b $5,400__ ;; The new shares
stack @bank max=15000 She got $15,000
- @m3 green 5000 __@m3b $5,000__ ;; The old shares
- @m4 green 10000 __@m4b $10,000__ ;; The new shares
text @m5 She is ahead by __@m5b* $600__, and she is __@m6* taxed on $600__
```

So where does the $4,000 go? [ti1] Into the new shares. [s1] Nell paid [s1b] $5,400 for them. [s2] Add [s2b] the $4,000 that has to wait, [s3] and her basis is [s3b] $9,400. [s4] A higher basis means [s4b] a smaller gain later, or a bigger loss. That's how she gets it back. [time] And [ti2] her two years come along, too. [h1] She bought the old shares in [h1b] December 2024. [h2] She sold them in December 2026, [h3] and she sells the new ones in June. [h4] But the holding period of [h4b] the new shares includes the time that she had the old ones. [h5] So they're [h5b] long-term from the first day. [june] Now Nell sells them for [ti3] $10,000, and this time, she doesn't buy them back. [j1] In December, she reported [j1b] nothing. [j2] In June, she takes $10,000, less $9,400, and reports [j2b] $600. [j3] So she's taxed on [j3b] $600 in all. [bank] Is that fair? [ti4] Follow the cash. [m1] She paid [m1b] $9,000, [m2] and then [m2b] $5,400. [m3] She got [m3b] $5,000, [m4] and then [m4b] $10,000. [m5] She's ahead by [m5b] $600, and she's [m6] taxed on $600. So the loss was never gone. It had to wait until she sold for good.

## If she buys back only some (partial)

```screen
# She sells 100, and buys back __@ti1 only 25__
svg h=460
<many name="file-text" count="100" across="25" x="0" y="0" size="46" step="60" green="25" data-at="p1" />
<g data-at="p1"><text x="0" y="310" font-weight="500" hl="p1b">25 bought back</text><text class="ax" x="0" y="362">Their loss has to wait</text></g>
<g data-at="p2"><text x="600" y="310" font-weight="500" hl="p2b">75 not bought back</text><text class="ax" x="600" y="362">She deducts their loss now</text></g>
--- @split
# Go __@ti2 share by share__
stack @split max=4000 The $4,000 loss is __@q0 $40 a share__
- @q1 (hatch) 1000 __@q1b $1,000__ ;; 25 shares
- @q2 green 3000 __@q2b $3,000__ ;; 75 shares
text @q3 This year, she deducts __@q3b* $3,000__
--- @newb
# The waiting part goes into __@ti3 the 25 new shares__
table Her basis in the 25 new shares |
- @r1 25 shares at $54 | ((@r1b=black $1,350))
- @r2 The loss on 25 shares | ((@r2b 1,000))
- (total) @r3 Basis | ((@r3b $2,350))
--- @many
# So start with __@ti4 how many she bought back__
table She buys back | Deducted now | Added to a basis
- @u0 0 shares | ((@u0b $4,000)) | $0
- @u25 25 shares | ((@u25b $3,000)) | @u25c __@u25c+0.2 $1,000__
- @u100 100 shares | $0 | @u100 ((@u100b $4,000))
```

What if Nell sells all 100 shares, and [ti1] in January she buys back only 25? [p1] The loss on [p1b] the 25 that she replaced has to wait. [p2] But the loss on [p2b] the other 75 is hers now. [split] So go [ti2] share by share. She lost $4,000 on 100 shares, and that's [q0] $40 on each one. [q1] For 25 shares, that's [q1b] $1,000, and it isn't allowed yet. [q2] For the other 75, it's [q2b] $3,000, [q3] and [q3b] she deducts that this year. [newb] The $1,000 goes into [ti3] the 25 new shares. [r1] They cost $54 each, so [r1b] $1,350. [r2] Add [r2b] the $1,000, [r3] and her basis is [r3b] $2,350. [many] So on the exam, start with [ti4] how many shares were bought back. [u0] If it's none, she deducts [u0b] the whole loss now. [u25] If it's 25, she deducts [u25b] $3,000, [u25c] and the rest goes into basis. [u100] And if it's all 100, [u100b] the whole loss goes into basis.

## When her IRA buys them (ira)

```screen
# What if __@ti1 her IRA__ buys the shares?
[left 40]
image ira-shares 1:1 w=520
[right]
big @ira Her IRA ;; Her own individual retirement account
list plain
- @x1 Nell __@x1b sells__ from her regular account
- @x2 Her IRA __@x2b buys__ within 30 days
- @x3 It is __@x3b=yellow still a wash sale__
--- @gone
# This time, the loss __@ti2 has nowhere to go__
table The $4,000 loss | If Nell buys | If her IRA buys
- @y1 Deducted this year | $0 | ((@y1b=black $0))
- @y2 Added to a basis | ((@y2b $4,000)) | @y2c __@y2d=yellow $0__
- @y3 Deducted later | __@y3b Yes__ | @y3c __@y3d=yellow* Never__
text @y4 It is the same for __@y4b a traditional or a Roth IRA__
--- @ask
# So ask about __@ti3 every account__
[left 48]
image client-visit 16:9 w=640
[right]
list plain
- @k1a Did you sell __@k1c at a loss__?
- @k2a Did any account of yours // __@k2c buy the same thing__?
- @k3a Your IRA __@k3c counts, too__
- @k3d So does an account // of __@k3e your husband or wife__
```

Now, back to the case from the IRS. What if Nell sells, and it's [ti1] her IRA that buys the shares? [ira] That's her own individual retirement account. [x1] She [x1b] sells from her regular account, [x2] and the IRA [x2b] buys within 30 days. [x3] But [x3b] it's still a wash sale. [gone] And this time, the loss [ti2] has nowhere to go. [y1] Either way, she deducts [y1b] nothing this year. [y2] When Nell buys the shares herself, [y2b] $4,000 goes into their basis. [y2c] When her IRA buys them, the IRS says that [y2d] nothing is added, not to the shares, and not to her basis in the IRA. [y3] So one loss [y3b] comes back later, [y3c] and the other one [y3d] never does. [y4] It doesn't matter if it's [y4b] a traditional IRA, or a Roth. [ask] So ask about [ti3] every account. [k1a] Did the client sell [k1c] at a loss? [k2a] And did any account [k2c] buy the same thing? [k3a] A client may not know that [k3c] an IRA counts, [k3d] and that [k3e] a husband's or a wife's account does, too.

## A home with a loss inside (home)

```screen
# Nell turns __@ti1 her home__ into a rental
[left 40]
image leaving-home 1:1 w=520
[right]
list plain
- @a1 She paid __@a1b $480,000__
- @a2 She __@a2b lived there__ for years
- @a3 In October 2026, she moves out // and __@a3b rents it out__
--- @land
# First, take out __@ti2 the land__
table | She paid | Worth in October 2026
- @b4 House and land | $480,000 | $420,000
- @b5 Land | __@b5b=yellow (80,000)__ | __@b5c=yellow (90,000)__
- (total) @b6 The house | ((@b6b $400,000)) | ((@b6c $330,000))
--- @pers
# The house lost value __@ti3 while it was her home__
stack @pers max=400000 The house cost $400,000
- @d1 gray 330000 __@d1b $330,000__ ;; Worth when she rents it out
- @d2 (hatch) 70000 __@d2b $70,000__ ;; Lost
text @d3 This part is a personal loss, and __@d3b=yellow* nobody can deduct it__
--- @diff
# After that day, __@ti4 other rules__ apply
buckets h=210
- @p1 ![house] Her home
  - @p1b __@p1b+0.2 No depreciation__
  - @p1c A loss __@p1c+0.4=yellow never counts__
- @p2 ![rental] Her rental
  - @p2b She __@p2b+0.2 deducts depreciation__
  - @p2c A loss __@p2c+0.4 can count__
```

The second loss is in [ti1] Nell's home. [a1] She paid [a1b] $480,000 for it, [a2] and she [a2b] lived there for years. [a3] In October 2026, she moves out, and [a3b] rents it to somebody else. [land] Before anything else, [ti2] take out the land, because you don't depreciate land. [b4] She paid $480,000 for everything, [b5] and [b5b] $80,000 of that was land. [b6] So the house cost her [b6b] $400,000. When she rents it out, the land is worth [b5c] $90,000, and the house, only [b6c] $330,000. [pers] So the house has lost value, [ti3] and it happened while it was her home. [d1] It's still worth [d1b] $330,000, [d2] and it has lost [d2b] $70,000. [d3] That's a personal loss, like the one on a used car, and [d3b] you can't deduct it. [diff] But from the day that it's a rental, [ti4] other rules apply. [p1] While it was her home, [p1b] she had no depreciation, [p1c] and a loss could never count. [p2] Now it's a rental, so [p2b] she deducts depreciation, [p2c] and a loss can count. That's why the law has to keep the $70,000 out.

## What she can depreciate (dep)

```screen
# For depreciation, use __@ti1 the lower number__
[left 40]
image scale 1:1 w=460
[right]
table __@dd The house on that day__ |
- @f1 Her adjusted basis | ((@f1b=black $400,000))
- @f2 What it is worth | ((@f2b $330,000))
eq @f3 $330,000 ÷ 27.5 | @f4 = ((@f4b* $12,000)) a year
--- @wrong
# Why not __@ti2 the $400,000__?
stack @wrong max=400000 What she would depreciate, over 27.5 years
- @g4 green 330000 __@g4b $330,000__ ;; What she rents out
- @g5 (hatch) 70000 __@g5b=yellow $70,000__ ;; Personal
text @g6 Every year, she would deduct __@g6b=yellow a little of her personal loss__
--- @first
# The first year starts in __@ti3 the middle of October__
timeline pad=0 0..12
- @o1 9.5 __@o1b Mid-October__ ;; Any day in October
- @o2 span green 9.5..12 2.5 months
- @first year gray 0..12 2026
eq @o3 $12,000 × 2.5/12 | @o4 = ((@o4b* $2,500)) for 2026
```

It starts with depreciation. On [dd] the day that a home becomes a rental, you compare two numbers, and use [ti1] the lower one. [f1] Nell's adjusted basis is [f1b] $400,000. [f2] The house is worth [f2b] $330,000, so that's the one. [f3] You depreciate a rental house over 27 and a half years, [f4] so a full year is [f4b] $12,000. [wrong] What would happen if she used [ti2] the $400,000? [g4] The first [g4b] $330,000 is fine. [g5] But the other [g5b] $70,000 is the personal loss. [g6] She'd be deducting [g6b] a little of it every year. [first] And the first year isn't a full one. For buildings, you use the mid-month convention, so October counts as [ti3] half a month. [o1] Start in [o1b] the middle of October, [o2] and there are two and a half months left. [o3] Of the $12,000, [o4] she deducts [o4b] $2,500 for 2026.

## Three prices for the house (sell)

```screen
# A few years later, she __@ti0 sells the house__
[left 40]
image sold-house 1:1 w=520
[right]
list plain
- @t0 She has deducted __@t0b $30,000__ of depreciation
- @tl The prices are still __@tlb without the land__
--- @two
# Now the house has __@ti1 two numbers__
table The house | For a loss | For a gain
- @t1 Start with | ((@t1b $330,000)) | ((@t1c $400,000))
- @t2 Depreciation | (30,000) | __@t2b (30,000)__
- (total) @t3 Her basis | ((@t3b $300,000)) | ((@t3c $370,000))
--- @three
# Below, above, or __@ti2 in between__
svg h=560
<g data-at="v1"><text x="250" y="36" text-anchor="middle" font-weight="500" ring="v1b">$290,000</text></g><pointer from="250 62" to="250 128" class="dark" data-at="v1+0.4" bend="0" />
<g data-at="v3"><text x="790" y="36" text-anchor="middle" font-weight="500" ring="v3b">$350,000</text></g><pointer from="790 62" to="790 128" class="gray" data-at="v3+0.4" bend="0" />
<g data-at="v2"><text x="1330" y="36" text-anchor="middle" font-weight="500" ring="v2b">$390,000</text></g><pointer from="1330 62" to="1330 128" class="green" data-at="v2+0.4" bend="0" />
<bar x="0" y="150" width="500" class="dark" /><bar x="554" y="150" width="472" class="hatch" /><bar x="1080" y="150" width="500" class="green" />
<text class="ax" x="527" y="282" text-anchor="middle">$300,000</text><text class="ax" x="1053" y="282" text-anchor="middle">$370,000</text>
<g data-at="u1"><text x="0" y="400">$290,000 - $300,000</text><text x="0" y="458" font-weight="500" hl="u1b*">A $10,000 loss</text></g>
<g data-at="u3"><text x="554" y="400">In between</text><text x="554" y="458" font-weight="500" hl="u3b=yellow*">No gain, no loss</text></g>
<g data-at="u2"><text x="1080" y="400">$390,000 - $370,000</text><text x="1080" y="458" font-weight="500" hl="u2b*">A $20,000 gain</text></g>
--- @trap
# The mistake is to use __@ti3 one basis for everything__
stack @trap max=80000 __@z9 $370,000__ - $290,000 = __@z0=yellow $80,000__
- @z1 green 10000 __@z1b $10,000__ ;; The rental
- @z2 (hatch) 70000 __@z2b=yellow $70,000__ ;; Lost while she lived there
text @z3 Only __@z3b* the first $10,000__ happened while it was a rental
```

A few years later, Nell [ti0] sells the house. [t0] By then, she's deducted [t0b] $30,000 of depreciation. [tl] And we're still [tlb] leaving out the land. [two] And now, it has [ti1] two numbers for basis. [t1] For a loss, start with [t1b] the lower one again, $330,000. For a gain, start with [t1c] her own $400,000. [t2] Take off [t2b] the same depreciation from both, [t3] and you get [t3b] $300,000 for a loss, and [t3c] $370,000 for a gain. [three] If you know the rule for gifts, this works the same way. [v1] At [v1b] $290,000, she's below both numbers. [u1] Subtract $300,000, and she has [u1b] a $10,000 loss. [v2] At [v2b] $390,000, she's above both. [u2] Subtract $370,000, and she has [u2b] a $20,000 gain. [v3] And at [v3b] $350,000, she's [ti2] in between, [u3] so there's [u3b] no gain and no loss. [trap] The mistake is to use [ti3] one basis for everything. If you took [z9] $370,000 for that first sale, you'd get a loss of [z0] $80,000. [z1] The first [z1b] $10,000 is right. [z2] But the other [z2b] $70,000 is the personal loss, and it's back in. [z3] Only [z3b] the first part happened while the house was a rental.

## Both losses on one screen (recap)

```screen
# Where does each loss go?
recap
- @r1 :calendar-days: Wash sale | Bought back within __@k1* 30 days__
- @r2 :arrow-right-left: Where the loss goes | Into the basis of __@k2* the new shares__
- @r3 :list: Only some bought back | Split the loss __@k3* share by share__
- @r4 :piggy-bank: Bought by an IRA | The loss is __@k4=yellow* gone__
- @r5 :house: Home to rental | For a loss, the lower of __@k5* basis or value__
- @r6 :trending-up: Home to rental | For a gain, __@k6* her own basis__
```

Here's the whole thing. [r1] It's a wash sale if she buys within [k1] 30 days, before or after. [r2] The loss goes into the basis of [k2] the new shares, and the holding period comes along. [r3] If she buys back only some, split the loss [k3] share by share. [r4] If her IRA buys them, the loss is [k4] gone. [r5] When a home becomes a rental, use the lower of [k5] its basis or its value for a loss, and for depreciation, too. [r6] For a gain, use [k6] her own basis. Both times, take off the depreciation.

## Where to go next (outro)

So when a loss isn't allowed, ask where it went. It may be waiting in a basis, or it may be gone. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about wash sales. [next] In the next video, somebody starts a business, and somebody else buys one, and we'll see what they can deduct. [date] See you there.
