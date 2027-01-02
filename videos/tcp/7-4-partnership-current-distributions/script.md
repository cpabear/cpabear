---
number: 7.4
title: Cash and property // out of a partnership
subtitle: Why there is no tax today, and where it went
bear: coins
voice: Gillian
spoken: shine
links: Partnerships: the chapter, a simulation, and practice questions
---

## No tax on $150,000 (hook)

```screen
# A partner can take property home __@ti1 with no tax__
[left 38]
image land-leaves-the-fence 1:1 w=450
[right]
big __@h1 A current distribution__
list
- @h2 Cash or property // from the partnership
- @h3 The partner __@h3b* stays a partner__
--- @nad
# Nadia has __@ti2 a quarter__ of Birch Partners
table __@tq What Nadia receives__ | Value
- @c Cash | __@c1 $30,000__
- @l Ten acres of land | __@l1 120,000__
- (total) @t From Birch Partners | ((@t1 $150,000))
--- @owe
# So __@ti3 who owes tax__ this year?
table Who | Gain this year
- @w1 Nadia | __@w1b $0__
- @w2 Birch Partners | __@w2b $0__
```

A partnership can hand cash and property to a partner, and often there's [ti1] no tax that day. This is [h1] a current distribution. [h2] The partner takes something home, [h3] and she's [h3b] still a partner tomorrow. [nad] Meet Nadia. She's one of [ti2] four equal partners in Birch Partners, and they grow trees. They have more land and cash than they need, so each partner [tq] takes some home. [c] Nadia gets [c1] $30,000 in cash, [l] and ten acres that are worth [l1] $120,000. [t] That's [t1] $150,000. [owe] So [ti3] how much tax does she owe? [w1] [w1b] Nothing. [w2] And Birch Partners [w2b] doesn't report a gain, either. [title] In this video, we'll see how that can be right. [compare] We'll look at the land's gain, [cash] work out her basis, [later] and find the tax that's waiting. [gain counts] Then we'll see what makes a gain now, [several] how property shares her basis, [lost] and what happens to basis that doesn't fit.

## Nobody reports the gain yet (compare)

```screen
# The land has __@ti1 a gain__ built into it
[left 62]
stack max=120000 The land is worth __@v $120,000__
- @b gray 55000 __@b1 $55,000__ ;; Birch Partners' basis
- @g green 65000 __@g1 $65,000__ ;; Gain
[right]
image land-with-old-price 1:1 w=400
--- @who
# Who reports the $65,000 __@ti2 this year__?
buckets h=230
- @s ![office] __@sb Out of an S corporation__
  - @s1 __@s1b=yellow The owners__, as if it were sold
- @p ![partners] __@pb Out of a partnership__
  - @p1 __@p1b* Nobody, yet__
--- @src
# One exception: __@ti3 who put the land in__?
buckets h=230
- @e1 ![land-deal] __@e1b Birch Partners bought it__
  - @e2 __@e2b No tax__ on handing it out
- @e3 ![swap-within-seven-years] __@e3b Another partner put it in__
  - @e4 Within __@e4b=yellow seven years__, // that partner may owe tax
```

Start with the land. [v] It's worth $120,000. [b] Birch Partners bought it years ago, and its basis, what it has invested for tax purposes, is [b1] $55,000. [g] The other [g1] $65,000 is [ti1] gain. [who] Who reports that [ti2] this year? [s] [sb] If this were an S corporation, [s1] handing over the land would be like selling it, and [s1b] the owners would report the gain. [p] [pb] A partnership is different. [p1] The partnership reports nothing, and Nadia doesn't, either. [p1b] Nobody does, yet. [src] There's one exception, and it depends on [ti3] who put the land in. [e1] [e1b] Birch Partners bought this land, [e2] so there's [e2b] no tax on handing it out. [e3] But suppose [e3b] another partner had put it in, with a gain already in it. [e4] If that was [e4b] less than seven years ago, that partner may owe tax now.

## Her basis goes to the cash first (cash)

```screen
# __@ti1 Cash first__, then the land
svg h=540
<g data-at="o" data-fx="fade"><column x="60" y="20" width="260" height="174" class="gray" /><column x="60" y="200" width="260" height="240" class="gray" /></g>
<text x="190" y="486" text-anchor="middle" font-weight="500" data-at="o">Nadia's outside basis</text><text class="ax" x="190" y="530" text-anchor="middle" data-at="o" hl="o1">$70,000</text>
<text class="ax" x="344" y="118" data-at="c2">$30,000</text><text class="ax" x="344" y="330" data-at="r" hl="r1">$40,000</text>
<g data-at="c" data-fx="fade"><column x="660" y="260" width="260" height="180" class="green" /></g>
<text x="790" y="486" text-anchor="middle" font-weight="500" data-at="c">Cash</text><text class="ax" x="790" y="530" text-anchor="middle" data-at="c" hl="c1">$30,000</text>
<g data-at="m" data-fx="fade"><column x="1240" y="200" width="260" height="240" class="green" /></g>
<g data-at="lm" data-fx="fade"><path d="M1200 110H1540" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 10" fill="none" /></g>
<text x="1370" y="80" text-anchor="middle" data-at="lm" hl="lm1">The partnership's, $55,000</text>
<text x="1370" y="486" text-anchor="middle" font-weight="500" data-at="lm">Land</text><text class="ax" x="1370" y="530" text-anchor="middle" data-at="m" hl="m1">$40,000</text>
<path d="M30 442H1540" stroke="var(--text)" stroke-width="3" />
--- @less
# She takes __@ti2 the smaller__ of two numbers
table Her basis in the land | Amount
- @n1 The partnership's basis | __@n1b $55,000__
- @n2 What is left of her own | ((@n2b $40,000))
text @no What the land is worth, $120,000, // __@no1* is not in the rule__
--- @big
# What if her basis were __@ti3 $100,000__?
table With more outside basis | Amount
- @x1 Outside basis | __@x1b $100,000__
- @x2 Cash | __@x2b (30,000)__
- @x3 Land, at the partnership's basis | __@x3b (55,000)__
- (total) @x4 Still in her interest | ((@x4b $15,000))
```

What basis does Nadia take in the land? That depends on [o] her outside basis, which is her own basis in her share of the partnership. After this year's income, it's [o1] $70,000. Now use it up, in order. [ti1] Cash goes first, always. [c] The [c1] $30,000 is less than her basis, so she's only getting her own money back. There's no gain. [c2] Take that off, [r] and [r1] $40,000 is left. [lm] The land goes next. Birch Partners had it [lm1] at $55,000, but she doesn't have that much. [m] So her basis in the land is [m1] $40,000. [less] That's the rule. She takes [ti2] the smaller of two numbers. [n1] One is the partnership's basis, [n1b] $55,000. [n2] The other is what's left of her own, [n2b] $40,000. [no] Notice that the $120,000 [no1] isn't in the rule at all. [big] Now, what if she'd started with [x1] [ti3] [x1b] $100,000? [x2] The cash takes [x2b] $30,000. [x3] The land takes the partnership's [x3b] $55,000, because that's the smaller number now. [x4] And the last [x4b] $15,000 stays in her partnership interest. There's still no gain.

## The gain is waiting (later)

```screen
# The gain waits until __@ti1 she sells the land__
table If she sells it for $120,000 | Amount
- @a1 Price | __@a1b $120,000__
- @a2 Her basis in the land | __@a2b (40,000)__
- (total) @a3 Her gain | ((@a3b $80,000))
--- @from
# It is a little __@ti2=yellow bigger__ than before
[left 62]
stack max=80000 Where the __@y0 $80,000__ comes from
- @y1 gray 65000 __@y1b $65,000__ ;; Gain that was there already
- @y2 green 15000 __@y2b $15,000__ ;; __@y2c Basis that did not fit__
text @y3 She also keeps the partnership's years: // it is __@y3b long-term__ at once
[right]
image coin-jar 1:1 w=400
```

So has Nadia gotten away with something? Not really. The gain just waits until [ti1] she sells the land. [a1] Say that she gets [a1b] $120,000 for it one day. [a2] In our first example, she took it with a basis of [a2b] $40,000. [a3] So she has an [a3b] $80,000 gain. [from] Where does [y0] that come from? [y1] [y1b] $65,000 was in the land already. [y2] The other [y2b] $15,000 is there because that much of the partnership's basis [y2c] didn't fit. So she didn't avoid the tax. She put it off, and it got [ti2] a little bigger. [y3] There's one nice thing. The years that the partnership owned the land count as hers, so the gain can be [y3b] long-term right away.

## When the cash is too much (gain)

```screen
# __@ti1=yellow Too much cash__ makes a gain now
table Her outside basis is $70,000 | Cash, $30,000 | Cash, $85,000
- @r1 Basis that the cash uses | @r1a $30,000 | @r1b __@r1c $70,000__
- @r2 Gain | @r2a 0 | @r2b ((@r2c $15,000))
- @r3 Her basis in the land | @r3a 40,000 | @r3b __@r3c 0__
--- @dr
# What if she draws money __@ti3 every month__?
table Another year for Nadia | Basis
- @d1 January 1 | __@d1b $6,000__
- @d2 Her share of the year's income | __@d2b 50,000__
- @d3 Draws, $3,000 a month | __@d3b (36,000)__
- (total) @d4 December 31 | ((@d4b $20,000))
text @d5 Draws are tested __@d5b* on the last day__ of the year
--- @nol
# Can she have __@ti2 a loss__?
[left 38]
image partners 1:1 w=450
[right]
big @q1 Not while // __@q1b she is a partner__
text @q2 Basis that is left over // __@q2b* stays in her interest__
```

One thing does make a gain right away, and that's [ti1] too much cash. Keep the same land, but give her $85,000 in cash. [r1] [r1a] Before, the cash used $30,000 of her basis. [r1b] Now it uses all [r1c] $70,000. [r2] [r2a] What about the rest of the money? [r2b] That's a [r2c] $15,000 gain, usually a capital gain. [r3] [r3a] The land comes last, and there's nothing left for it. [r3b] So her basis in the land is [r3c] zero. [dr] When do you run this test? Many partners draw money [ti3] every month, ahead of their share of the income. Say that Nadia starts another year with a basis of [d1] only [d1b] $6,000, [d3] and draws $3,000 a month. That's [d3b] $36,000. Is most of it a gain? [d5] No. Draws like that are tested [d5b] on the last day of the year. [d2] By then, [d2b] $50,000 of income is in her basis, [d4] so it covers every draw, and [d4b] $20,000 is left. [nol] Could it go the other way, and give her [ti2] a loss? [q1] Not [q1b] in a current distribution. [q2] She's still a partner, so any basis that's left over just [q2b] stays in her interest.

## What counts as cash (counts)

```screen
# Two other things __@ti1 count as cash__
buckets h=230
- @k1 ![shares] __@k1b Marketable securities__
  - @k2 Stock in a public company, // at __@k2b what it is worth__
- @k3 ![partners-share-the-load] __@k3b A smaller share of debt__
  - @k4 The partnership pays off a loan, // and __@k4b her share goes down__
--- @both
# Her share of the debt __@ti2 uses basis__, too
table Birch Partners pays off a __@m0 $40,000__ loan | Nadia's basis
- @m1 Outside basis | __@m1b $70,000__
- @m2 Cash | __@m2b (30,000)__
- @m3 Her 25% of the loan | __@m3b=yellow (10,000)__
- (total) @m4 Left for the land | ((@m4b $30,000))
text @m5 Whenever the debt changes, // look at __@m5b* her share__
```

Two other things [ti1] count as cash, even when they don't look like it. [k1] One is [k1b] marketable securities, [k2] like stock in a public company. Generally, they count at [k2b] what they're worth. [k3] The other one is [k3b] debt, and it's easy to miss. Her outside basis includes her share of what the partnership owes. [k4] If the partnership pays off a loan, [k4b] her share goes down, and the tax law treats that as if somebody handed her the money. [both] So go back to the $30,000 of cash, and say that Birch Partners also pays off [m0] a $40,000 loan that day. [m1] She starts with [m1b] $70,000. [m2] Take off [m2b] the cash. [m3] Her 25% of the loan is [m3b] $10,000, [ti2] so take that off, too. [m4] Now only [m4b] $30,000 is left for the land. [m5] Whenever a partnership's debt changes, look at what happens to [m5b] her share.

## More than one kind of property (several)

```screen
# __@ti0 Young trees__ take basis __@ti1 before land__
bridge h=400 $
- @i0 (start) Outside basis | __@i0b 70,000__
- @i1 Cash | __@i1b -30,000__
- @i2 Young trees | __@i2b -12,000__
- @i3 (total) Left for the land | ((@i3b 28,000))
--- @keep
# The trees __@ti2 stay inventory__ for five years
buckets h=230
- @j1 ![five-year-gate] __@j1b Sold within five years__
  - @j2 __@j2b=yellow Ordinary income__, // even if she kept them
- @j3 ![land-deal] __@j3b The land__
  - @j4 Usually __@j4b a capital gain__
--- @two
# First, cut a field down to __@ti3 its value__
table The ten acres | Value | Partnership's basis | After the cut
- @t1 North field | @t1a __@t1d $30,000__ | @t1b $45,000 | @t1c __@t1e $30,000__
- @t2 South field | @t2a 90,000 | @t2b 10,000 | @t2c __@t2e 10,000__
- (total) @t3 Both | @t3a $120,000 | @t3b __@t3d $55,000__ | @t3c __@t3e $40,000__
text @nd Nadia has only __@nd1* $28,000__
--- @spl
# Then share the rest __@ti4 by basis__
table The ten acres | After the cut | Still too much | Nadia's basis
- @u1 North field | @u1a __@u1d $30,000__ | @u1b __@u1e (9,000)__ | @u1c ((@u1f $21,000))
- @u2 South field | @u2a __@u2d 10,000__ | @u2b __@u2e (3,000)__ | @u2c ((@u2f $7,000))
- (total) @u3 Both | @u3a $40,000 | @u3b __@u3e ($12,000)__ | @u3c __@u3f $28,000__
```

What if there's more than one kind of property? Forget about the loan, and say that each partner also gets [ti0] some young trees that are grown for sale. That's inventory. [i0] She starts with [i0b] $70,000. [i1] The cash takes [i1b] $30,000. [i2] The trees come next, because inventory gets its basis [ti1] before land does. They had a basis of [i2b] $12,000 in the partnership, and she takes all of it. [i3] That leaves [i3b] $28,000 for the land. [keep] Those trees come with a catch. To Nadia, [ti2] they stay inventory for five years. [j1] [j1b] If she sells them before that, [j2] the profit is [j2b] ordinary income, even if she just kept them in her yard. [j3] [j3b] The land is different. [j4] When she sells it, it's usually [j4b] a capital gain. [two] Now suppose that the ten acres are two fields. [t3] [t3a] [t3b] Together, the partnership's basis is [t3d] $55,000, [nd] and Nadia has only [nd1] $28,000. So which field gives up basis? [t1] [t1a] Look at the north field first. It's worth [t1d] $30,000, [t1b] and its basis is $45,000. [t1c] When a basis is higher than the value, [ti3] cut it down to the value, [t1e] $30,000. [t2] [t2a] [t2b] The south field's basis is already below its value, [t2c] so it stays at [t2e] $10,000. [t3c] That's [t3e] $40,000 in all. [spl] [u3] [u3a] [u3b] It's still [u3e] $12,000 too much. Share that [ti4] by the basis they have now, [u1] [u1a] [u1d] 30 [u2] [u2a] [u2d] to 10. [u1b] So the north field gives up [u1e] $9,000, [u1c] and ends at [u1f] $21,000. [u2b] The south field gives up [u2e] $3,000, [u2c] and ends at [u2f] $7,000. [u3c] And there's her [u3f] $28,000.

## The basis that did not fit (lost)

```screen
# __@ti1 $15,000__ of basis did not fit
stack max=55000 __@zt The partnership's basis__ in the ten acres: __@z0 $55,000__
- @z1 green 40000 __@z1b $40,000__ ;; Nadia's basis
- @z2 (hatch) 15000 __@z2b $15,000__ ;; Where does it go?
--- @elec
# Is there __@ti2 a Section 754 election__?
buckets h=230
- @f1 ![hourglass] __@f1b No election__
  - @f2 The $15,000 __@f2b=yellow is gone__
- @f3 ![partnership-basis-stepup] __@f3b With an election__
  - @f4 Birch Partners __@f4b* adds $15,000__ // to __@f5* the land that it still has__
```

One last question, and it's about [zt] the partnership. Go back to the first example, with the cash and ten acres of land. [z0] The partnership's basis in the land was $55,000, [z1] and Nadia took only [z1b] $40,000. [z2] So where does [ti1] [z2b] the other $15,000 go? [elec] That depends on [ti2] a Section 754 election. It's a choice that the partnership makes on its tax return. [f1] [f1b] Without one, [f2] the $15,000 [f2b] is just gone. [f3] [f3b] With one, [f4] the partnership [f4b] adds the $15,000 to the basis of [f5] the land that it still has. That helps all of the partners who share in that land.

## The whole thing (recap)

```screen
# Use up her basis __@ti1 in this order__
recap
- @g1 :banknote: Cash, securities, and debt relief | @g1b A gain only __@g1c* above her basis__
- @g2 :package: Receivables and inventory | @g2b __@g2c* Before__ other property
- @g3 :land-plot: Other property | @g3b __@g3c* The smaller__ of two numbers
- @g4 :trending-down: A loss | @g4b __@g4c* Never__, while she is still a partner
```

So here's [ti1] the order. [g1] Cash goes first, with public stock and any debt that she's rid of. [g1b] There's a gain only when that's [g1c] more than her basis. [g2] Then come receivables and inventory, [g2b] [g2c] before anything else. [g3] Then other property, like land. [g3b] Each time, she takes [g3c] the smaller number: the partnership's basis, or what's left of her own. [g4] And there's [g4b] [g4c] never a loss while she's still a partner.

## Where to go next (outro)

[links] Nadia went home with $150,000, and she's still a partner. [next] In the next video, somebody leaves for good. Then all of the basis has to go somewhere, and it can even turn into a loss. [date] See you then.
