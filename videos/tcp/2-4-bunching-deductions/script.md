---
number: 2.4
title: Bunching: // two years of deductions in one
subtitle: The same gifts, on a different date
bear: jumping-for-joy
voice: Boyd
spoken: shine
---

## A check every December (hook)

```screen
# __@ti1 Bunching__ is two years of gifts in one
[left 40]
image fire-station 1:1 w=500
[right]
big @a0 Arlo gives to his fire company
list plain
- @a1 __@a1b $8,000__, every December
- @a2 It is a charity, and __@a2b the gift is real__
--- @tb
# But his gift takes __@ti2=yellow nothing off his tax__
table What he deducts | With the gift | Without it
- @i If he itemizes | __@i1 $15,150__ | $8,000
- @s The standard deduction | __@s1 $16,100__ | $16,100
- (total) @t The larger one | ((@t1=black $16,100)) | ((@t2=black $16,100))
```

There's a way to get more out of the gifts you already make. It's called [ti1] bunching, and it means that you put two years of gifts into one year. Here's why it works. [a0] Arlo gives money to his volunteer fire company. [a1] Every December, he writes them a check for [a1b] $8,000. [a2] It's a charity, and [a2b] the money's a real gift. So how much does it take off his tax? [tb] [i] If he itemizes, with that gift, he has [i1] $15,150 of deductions. [s] But the standard deduction is [s1] $16,100, and he can take that instead. So he takes the larger one. [t] That's [t1] $16,100 with the gift, and [t2] $16,100 without it. So the gift does [ti2] nothing for his tax. [title] Now, he could give the same money, to the same fire company, and take more than $1,200 off his tax. All he has to change is the date. In this video, we'll see [line] the line that he never gets over, [little] a small deduction that he does get, and [bunch] what happens when he puts both gifts in one year. Then we'll look at [fund] a fund that spreads the money out, [medical] the same idea with medical bills, and [who] who this doesn't help.

## Just under the line (line)

```screen
# The first 0.5% of his income __@ti1=yellow* does not count__
stack max=8000 Arlo's gift, if he itemizes: __@f0 $8,000__
- @f1 (hatch) 850 __@f1b $850__
- @f2 green 7150 __@f2b $7,150__ ;; What he can deduct
text @f3 Since 2026, gifts have a floor: __@f3b 0.5% of AGI__, // and his AGI is __@f4b $170,000__
--- @dr
# Each year, he stops __@ti2 just short of the line__
svg h=570
<g transform="translate(0 -90)">
<path d="M0 560H1500" stroke="var(--text)" stroke-width="3" />
<column x="40" y="400" width="240" height="160" class="gray" data-at="sa" /><column x="40" y="257" width="240" height="139" class="green" data-at="g" />
<column x="800" y="400" width="240" height="160" class="gray" data-at="y2" /><column x="800" y="257" width="240" height="139" class="green" data-at="y2" />
<g data-at="sa"><text x="310" y="484" hl="sa1">$8,000</text><text class="ax" x="310" y="528">State and local tax</text></g>
<g data-at="g"><text x="310" y="346" hl="g1">$7,150</text><text class="ax" x="310" y="390">Gift, after the floor</text></g>
<g data-at="y2"><text x="1070" y="484">$8,000</text><text x="1070" y="346">$7,150</text></g>
<g data-at="ln"><path d="M0 238H1500" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="0" y="206" hl="ln1">Standard deduction: $16,100</text></g><text class="ax" x="800" y="206" data-at="y3!" hl="y4">Still $16,100, to keep it simple</text>
<text class="ax" x="160" y="612" text-anchor="middle">2026</text><text class="ax" x="920" y="612" text-anchor="middle">2027</text>
<g data-at="un!"><text x="310" y="288" font-weight="500" hl="un1">$950 short</text></g>
</g>
```

So why isn't Arlo over the line? Because he can't deduct all of [f0] his $8,000 gift. [f3] Starting in 2026, there's a floor under gifts when you itemize. The first [f3b] half of 1% of your {AGI|A G I} [ti1] doesn't count. Arlo's {AGI|A G I} is [f4b] $170,000. [f1] So for him, the first [f1b] $850 doesn't count, [f2] and [f2b] $7,150 is left. [dr] Now let's stack up his year. He's single. [sa] He pays [sa1] $8,000 of state and local taxes. [g] His gift adds [g1] $7,150. [ln] And here's [ln1] the standard deduction, $16,100. [un] He's [un1] $950 short. [y2] And next year, he does the same thing. [y3] The standard deduction goes up a little each year, but we'll keep it at [y4] $16,100, so that it's easy to follow. So that's who you're looking for: somebody who stops [ti2] just short of the line every year, and never gets over it.

## A little for everyone (little)

```screen
# A small deduction __@ti1 if you don't itemize__
[left 36]
image donation-jar 1:1 w=430
[right]
list plain
- @l0 It starts in __@l0b 2026__, too
- @l1 On top of the __@l1b standard deduction__
- @l2 Up to __@l2b $1,000__, or __@l2c $2,000__ on a joint return
--- @wh
# It has to be __@ti2 cash, right to a charity__
table What Arlo gives | Does it count?
- @a Cash, right to a public charity | __@a1 Yes__
- @b Clothes, or shares of stock | __@b1=yellow No__
- @c Cash to a donor-advised fund | __@c1=yellow No__
--- @bt
# So the number to beat is __@ti3 $34,200__
table Arlo gives $8,000 each year | 2026 | 2027
- @d1 The standard deduction | __@d1b $16,100__ | $16,100
- @d2 The small one, for cash | __@d2b 1,000__ | 1,000
- (total) @d3 Each year | __@d3b $17,100__ | __@d3c $17,100__
eq @f Two years: | @f2 **$34,200**
```

Now, I left one thing out. There's another new rule, [l0] and it also starts in [l0b] 2026. If you [ti1] don't itemize, you can still deduct a little for charity. [l1] You get it on top of [l1b] the standard deduction. [l2] It's up to [l2b] $1,000, or [l2c] $2,000 on a joint return. [wh] But not every gift counts. [a] It has to be [ti2] cash, and it has to go right to a public charity, like the fire company. So for Arlo, [a1] yes. [b] Clothes, or shares of stock? [b1] No. [c] And it can't go to something called a donor-advised fund. [c1] We'll see what that is in a minute. [bt] So if he keeps giving the way he does now, what does he deduct? [d1] He gets [d1b] $16,100, [d2] plus [d2b] $1,000. [d3] That's [d3b] $17,100 this year, [d3c] and $17,100 next year. [f] Over two years, [f2] that's $34,200. [ti3] So that's the number to beat.

## Both gifts in one year (bunch)

```screen
# He puts __@ti1 both gifts in 2026__
svg h=660
<path d="M0 560H1500" stroke="var(--text)" stroke-width="3" />
<column x="40" y="400" width="240" height="160" class="gray" /><column x="40" y="257" width="240" height="139" class="gray" />
<column x="40" y="97" width="240" height="156" class="green" data-at="mv" />
<text x="310" y="500">$8,000 tax</text><text x="310" y="320" hl="gf1">$7,150 gift</text><text class="ax" x="310" y="366">After the $850 floor</text>
<g data-at="mv"><text x="310" y="186" hl="mv2">$8,000 more</text></g>
<g data-at="tp!"><text x="160" y="68" text-anchor="middle" font-weight="500" hl="tp1">$23,150</text></g><g data-at="it!"><text x="310" y="68" font-weight="500" hl="it1">He itemizes</text></g>
<column x="800" y="400" width="240" height="160" class="gray" /><bar x="800" y="257" width="240" height="139" class="hatch" data-at="ng" />
<g data-at="ng"><text class="ax" x="1070" y="340" hl="ng1">No gift</text></g>
<text x="1070" y="500">$8,000 tax</text>
<path d="M0 238H1500" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" />
<g data-at="st!"><text x="800" y="206" font-weight="500" hl="st1">The standard deduction: $16,100</text></g>
<text class="ax" x="160" y="612" text-anchor="middle">2026</text><text class="ax" x="920" y="612" text-anchor="middle">2027</text>
--- @cmp
# Over two years, he deducts more
table Arlo's deductions | $8,000 each year | $16,000 in 2026
- @tb 2026 | $17,100 | __@tb1 $23,150__
- @tc 2027 | 17,100 | __@tc1 16,100__
- (total) @td Two years | __@td0 $34,200__ | ((@td1 $39,250))
eq @m __@m1 $5,050__ more | @n × 24% | @o = __@o1 $1,212__ less tax
--- @thr
# Three years in one is __@ti3 even better__
table Arlo's deductions | $8,000 each year | $24,000 in 2026
- @r1 2026 | $17,100 | __@r1b $31,150__
- @r2 2027 | 17,100 | __@r2b 16,100__
- @r3 2028 | 17,100 | 16,100
- (total) @r4 Three years | __@r4b $51,300__ | ((@r4c $63,350))
text @r5 That is __@r5b $12,050 more__, and one floor instead of three
```

So let's move the date. [mv] Next December's [mv2] $8,000, he gives this December, [ti1] too. Now look at 2026. He already lost [gf1] the $850 on the first gift, so the second one counts in full. [tp] That's [tp1] $23,150, and he's way over the line. [it] So this year, [it1] he itemizes. What about next year? [ng] He gives [ng1] nothing, so he only has his taxes. [st] But that's fine, because he [st1] takes the standard deduction. [cmp] Now compare the two plans. [tb] If he bunches, he deducts [tb1] $23,150 in 2026. [tc] Next year, it's [tc1] $16,100. He can't add anything to it, because he didn't give anything that year. [td] Before, he had [td0] $34,200. Now it's [td1] $39,250. [m] So that's [m1] $5,050 more. [n] He's in the 24% bracket both years, [o] and that takes [o1] $1,212 off his tax. And it's the same gift. [thr] And what if he puts in three years? [r1] Then he deducts [r1b] $31,150 in 2026. [r2] In the next two years, [r3] it's [r2b] $16,100 each. [r4] If he gives every year, he has [r4b] $51,300. This way, it's [r4c] $63,350. [r5] So that's [r5b] $12,050 more, and he loses the floor only once. [ti3] It's even better than two.

## A fund in the middle (fund)

```screen
# A __@ti1 donor-advised fund__ spreads it out
svg h=600
<picture name="wait-for-next-year" x="110" y="310" width="230" height="250" /><text x="110" y="366" text-anchor="middle" font-weight="500">Arlo</text>
<arrow x="250" y="164" width="350" class="green" data-at="in" text="$16,000 in 2026" size="36" />
<g data-at="fd"><picture name="donation-jar" x="780" y="310" width="230" height="250" /><text x="780" y="366" text-anchor="middle" font-weight="500">Donor-advised fund</text><text class="ax" x="780" y="414" text-anchor="middle" hl="fd1">A public charity</text></g>
<arrow x="950" y="90" width="350" class="gray" data-at="g1" text="$8,000 in 2026" size="36" />
<arrow x="950" y="238" width="350" class="gray" data-at="g2" text="$8,000 in 2027" size="36" />
<g data-at="fc"><picture name="fire-station" x="1460" y="310" width="240" height="250" /><text x="1460" y="366" text-anchor="middle" font-weight="500" hl="fc1">Fire company</text></g>
<g data-at="dd"><text x="250" y="520" font-weight="500" hl="dd1">He deducts this, in 2026</text></g>
<g data-at="nd"><text x="950" y="520" font-weight="500" hl="nd1">He can't deduct these</text></g>
--- @no
# The fund can't pay for __@ti2=yellow something he owes or gets__
cards h=250
- @k1 ![handshake] A pledge ;; He __@k1b=yellow already promised__ that money
- @k2 ![charity-dinner] A ticket to the dinner ;; He __@k2b=yellow gets something__ for it
--- @os
# In 2027, __@ti4 a little cash__ still counts
[left 34]
image cash 1:1 w=430
[right]
list plain
- @o4 He takes __@o4b the standard deduction__
- @o5 Money from the fund: __@o5b=yellow no deduction__
- @o6 __@o6b $1,000 of cash__, right to a charity: // on top of the standard deduction
```

But there's a problem with that. [fc] The fire company [fc1] counts on a check every year, and now there's nothing next December. That's what [ti1] a donor-advised fund is for. [fd] The fund is run by [fd1] a public charity. [in] He puts the whole $16,000 in this year, [dd] and he deducts it [dd1] this year, just as if he'd given it to the fire company. Then he asks the fund to send money to them. [g1] They get $8,000 this December, [g2] and $8,000 next December. [nd] He [nd1] can't deduct those, because he already did. [no] And there are two things that [ti2] the fund can't pay for. [k1] It can't pay a pledge, because that's money that [k1b] he already promised. [k2] And it can't buy his ticket to the charity's dinner, because [k2b] he gets something for it. [os] Now, what about that small deduction, in 2027? [o4] He takes [o4b] the standard deduction that year. [o5] The money that comes out of the fund [o5b] doesn't count, [o6] but if he also gives [o6b] $1,000 of cash himself, right to a charity, he can [ti4] deduct that, too.

## The same idea, with medical bills (medical)

```screen
# Medical bills have __@ti1 a floor, too__
[left 66]
stack max=17000 Walt and his wife, in 2026
- @a gray 11000 __@a1 $11,000__ ;; Already paid
- @h green 6000 __@h1 $6,000__ ;; Hearing aids
- (mark) @f 12750 $12,750
list plain
- @f0 The floor is __@f1 7.5% of AGI__: $170,000 × 7.5%
- @v Over the floor: $17,000 - $12,750 = __@v1 $4,250__
[right]
image medicine 1:1 w=400
--- @wt
# If they wait until January, __@ti2=yellow* they get nothing__
table Hearing aids bought in | December | January
- @q1 Bills in 2026 | __@q1b $17,000__ | $11,000
- @q2 Bills in 2027 | $4,000 | __@q2b $10,000__
- @q3 The floor, each year | $12,750 | __@q3b $12,750__
- (total) @q4 What they can deduct | ((@q4b $4,250)) | __@q4c=yellow $0__
--- @el
# Look at what they have __@ti4 already paid__
cards h=250
- @e1 ![height-bar] Over the floor ;; Have more care __@e1b this year__
- @e2 ![waiting-bill] Far under it ;; Push care __@e2b into a bigger year__
--- @cc
# A medical bill counts __@ti3 when it is paid__
table What they do on December 31 | Counts in 2026?
- @c1 Put the hearing aids on a credit card | __@c1b Yes__
- @c2 Pay ahead for care in 2027 | __@c2b=yellow No__
- @c3 Pay a bill with money from an HSA | __@c3b=yellow Never__
```

You can do the same thing with medical bills. They only count if you itemize, and they have [ti1] a floor, too. [f0] It's [f1] 7.5% of {AGI|A G I}. Walt and his wife itemize, and their {AGI|A G I} is $170,000. [f] So their floor is $12,750. [a] They've paid [a1] $11,000 this year, and that's all under the floor, so it gets them nothing. Now Walt needs hearing aids, [h] for [h1] $6,000. If he buys them in December, they have $17,000 of bills. [v] So [v1] $4,250 is over the floor, and they can deduct that. [wt] And what if he waits until January? [q1] Their bills in 2026 would be $11,000, and not [q1b] $17,000. [q2] In 2027, they expect $4,000 of other bills, so with the hearing aids, that's [q2b] $10,000. [q3] Both years are under [q3b] the floor. [q4] So in December, it's [q4b] $4,250, and in January, it's [q4c] nothing. [ti2] That's a big difference for a few days. [el] So near the end of the year, look at what they've [ti4] already paid. [e1] If they're over the floor, every new bill counts in full, so they should have more care [e1b] this year. [e2] And if they're far under it, they should push what they can [e2b] into a bigger year. [cc] So what counts as [ti3] paid in December? [c1] He can put the hearing aids on a credit card on December 31, and [c1b] that counts. [c2] But he can't pay now for care that they'll get next year. [c2b] That doesn't count yet. [c3] And if he pays with a health savings account, that money was never taxed, so he can [c3b] never deduct it.

## When it doesn't help (who)

```screen
# Bunching helps people who are __@ti1 close to the line__
table Who | Without bunching | With bunching
- @w1 Just under, like Arlo | His gifts add __@w1a $1,000 a year__ | __@w1b $5,050 more__ over two years
- @w2 Far over, with a big mortgage | Each gift __@w2a already counts__ | __@w2b Only one floor__ saved
- @w3 Far under, with small gifts | The standard deduction | __@w3b=yellow Nothing more__
--- @ov
# Far over the line, he saves __@ti3 one floor__
table A big mortgage, and two years of gifts | $10,000 a year | $20,000 in one
- @v0 AGI | __@v0b $400,000__ | $400,000
- @v1 Gifts | __@v1b $20,000__ | $20,000
- @v2 The floor, at $2,000 a year | __@v2b (4,000)__ | __@v2c (2,000)__
- (total) @v3 What he can deduct | __@v3b $16,000__ | ((@v3c $18,000))
```

So does this work for everybody? No. It works for people who are [ti1] close to the line. [w1] Arlo stops just under it. His gifts add only [w1a] $1,000 a year, so bunching gets him [w1b] $5,050 more. [w2] But what if somebody has a big mortgage, and is far over the line every year? Then each gift [w2a] already counts, and bunching saves [w2b] only one floor. [w3] And if somebody's far under the line, two years of small gifts still won't get them over it. So they get [w3b] nothing more. [ov] Here's the one with the big mortgage. [v0] His {AGI|A G I} is [v0b] $400,000, and he gives $10,000 a year. [v1] Over two years, that's [v1b] $20,000. [v2] He loses a $2,000 floor each year, [v2b] $4,000 in all, [v3] so he deducts [v3b] $16,000. If he gives it all in one year, he loses [v2c] only $2,000, [ti3] one floor, and he deducts [v3c] $18,000. That's better, but it isn't much.

## Four steps (recap)

```screen
# __@ti1 Four steps__ to bunch deductions
[left 34]
image two-gifts-in-one-year 1:1 w=450
[right]
list numbers
- @a __@a1 Find the line__ ;; The standard deduction, or 7.5% of AGI
- @b __@b1 See if they stop just short__ ;; Every year
- @c __@c1 Move what they can choose__ ;; Into the year __@c2 with the higher rate__
- @d __@d1 Add up both years__ ;; The second one will look worse
```

So here's what to do, in [ti1] four steps. [a] First, [a1] find the line. For gifts, it's the standard deduction. For medical bills, it's 7.5% of {AGI|A G I}. [b] Then [b1] see if they stop just short of it every year. [c] If they do, [c1] move the things that they can choose, like gifts, and care that can wait. And if one year has [c2] a higher rate, put them in that one. [d] And always [d1] add up both years. The second one will look worse, but it's the total that counts.

## Where to go next (outro)

[links] [next] So now you know when to give. In the next video, we'll look at what to give. Arlo wrote a check, and if he owns any stock, that might have been a mistake.
