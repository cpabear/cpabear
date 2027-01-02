---
number: 7.7
title: The buyer's side: // the Section 754 election
subtitle: Why Cole is taxed on something he already paid for
bear: scale
voice: Reece
spoken: shine
links: Partnerships: the chapter, a simulation, and practice questions
---

## Cole's first K-1 (hook)

```screen
# __@ti1 A Section 754 election__ helps a buyer
[left 38]
image swap-partners 1:1 w=450
[right]
list
- @h1 The buyer pays // __@h1b today's value__
- @h2 The partnership keeps // __@h2b=yellow its old basis__
- @h3 So the buyer can be taxed // on __@h3b a gain already paid for__
--- @k1
# Why is this on __@ti2 Cole's K-1__?
[left 38]
image worried 1:1 w=450
[right]
doc __@kd Schedule K-1__ ;; From Den Partners
- @k2 Partner | __@k2b Cole__
- @k3 Share of profit | __@k3b 20%__
- @k4 Ordinary income | __@k4b=yellow $40,000__
text @paid He already __@paid1* paid Faye__ for it
```

When somebody buys into a partnership, [ti1] a Section 754 election can save them from a strange tax. [h1] The buyer pays [h1b] today's value. [h2] But inside the partnership, everything keeps [h2b] its old basis. [h3] So the buyer can be taxed on [h3b] a gain that they've already paid for. [k1] That's what happened to [ti2] [k2] [k2b] Cole. In the last video, he bought [k3] [k3b] Faye's 20% of Den Partners, a design studio. Part of the price was for unpaid bills. Now the clients have paid them, and here's Cole's first [kd] Schedule K-1. [k4] It says that he has [k4b] $40,000 of ordinary income from those bills. [paid] But he already [paid1] paid Faye for them. It's like being taxed on a gift card that you bought yourself. [title] In this video, we'll see [gap] why that happens, [fill does] and how the election fixes it. [who end] Then we'll look at who can use it, [loss] and when you get the same adjustment without asking.

## Two numbers for one buyer (gap)

```screen
# Cole's __@ti1 two numbers__ __@nm=yellow do not match__
svg h=540
<g data-at="p" data-fx="fade"><column x="230" y="146" width="320" height="294" class="gray" /></g><text x="200" y="290" text-anchor="end" data-at="p">Cash</text><text class="ax" x="200" y="334" text-anchor="end" data-at="p" hl="p1">$140,000</text>
<g data-at="pl" data-fx="fade"><column x="230" y="20" width="320" height="120" class="gray" /></g><text x="200" y="70" text-anchor="end" data-at="pl">Debt</text><text class="ax" x="200" y="114" text-anchor="end" data-at="pl" hl="pl1">$60,000</text>
<text x="390" y="486" text-anchor="middle" font-weight="500" data-at="o" hl="ta">His outside basis</text><text class="ax" x="390" y="530" text-anchor="middle" data-at="ob" hl="ob">$200,000</text>
<g data-at="i2" data-fx="fade"><column x="870" y="272" width="320" height="168" class="gray" /></g>
<text x="1030" y="486" text-anchor="middle" font-weight="500" data-at="i" hl="sh">His share of inside basis</text><text class="ax" x="1030" y="530" text-anchor="middle" data-at="i2" hl="i2">$80,000</text>
<text x="1030" y="240" text-anchor="middle" data-at="i3" hl="i3">20% of $400,000</text>
<g data-at="g" data-fx="fade"><path d="M580 20H1190" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 10" fill="none" /></g>
<text x="1216" y="146" font-weight="500" data-at="g" hl="g1">$120,000 gap</text>
<path d="M190 442H1220" stroke="var(--text)" stroke-width="3" />
--- @fx
# The election __@ti2 fills the gap__
table Cole's adjustment | Amount
- @f1 His outside basis | __@f1b $200,000__
- @f2 His share of inside basis | __@f2b (80,000)__
- (total) @f3 Section 754 adjustment | ((@f3b $120,000))
```

Cole has [ti1] two numbers. [o] One is his outside basis, which is his own basis in his interest. [p] He paid [p1] $140,000 in cash, [pl] and he took over Faye's share of the bank loan, [pl1] $60,000. [ob] So that's $200,000. [i] The other one is his share of the inside basis. That's the partnership's basis in everything that it owns. For Den Partners, it adds up to [i3] $400,000, [i2] so Cole's 20% is $80,000. Nobody changed it when Faye sold, so the two numbers [nm] don't match. [g] There's a gap of [g1] $120,000. When the partnership sells something, the gain is measured from [sh] the short column, but Cole paid for [ta] the tall one. [fx] A Section 754 election [ti2] fills the gap. [f1] Take his outside basis, [f1b] $200,000, [f2] subtract his share of the inside basis, [f2b] $80,000, [f3] and that's his adjustment, [f3b] $120,000.

## One asset at a time (fill)

```screen
# It goes __@ti1 where the gain is__
table Cole's 20% | Inside basis | Value | Adjustment
- @a1 Cash | @a1a $20,000 | @a1b $20,000 | @a1c __@a1d $0__
- @a2 Unpaid bills | @a2a 0 | @a2b 40,000 | @a2c __@a2d 40,000__
- @a3 Equipment | @a3a 10,000 | @a3b 20,000 | @a3c __@a3d 10,000__
- @a4 Land | @a4a 50,000 | @a4b 120,000 | @a4c __@a4d 70,000__
- (total) @a5 All of it | @a5a $80,000 | @a5b $200,000 | @a5c ((@a5d $120,000))
--- @grp
# It goes to __@ti2 two groups__ of property
stack max=120000 Cole's adjustment: __@b0 $120,000__
- @b1 green 50000 __@b1b $50,000__ ;; Property that makes ordinary income
- @b2 gray 70000 __@b2b $70,000__ ;; Property that makes capital gain
text @b3 These were __@b3b* Faye's two numbers__ when she sold
```

So where does the $120,000 go? You hand it out one asset at a time, [ti1] to match the gain that Cole paid for. [a1] [a1a] [a1b] The cash has no gain, [a1c] so it gets [a1d] nothing. [a2] [a2a] His share of the bills has a basis of zero, [a2b] and it's worth $40,000, [a2c] so [a2d] $40,000 goes there. [a3] [a3a] [a3b] [a3c] The equipment gets [a3d] $10,000. [a4] [a4a] [a4b] [a4c] The land gets [a4d] $70,000. [a5] [a5a] [a5b] [a5c] And it adds up to [a5d] $120,000. [grp] When you do this on the exam, sort the property into [ti2] two groups first. [b1] Bills and equipment make ordinary income when they're sold, and they get [b1b] $50,000 of [b0] the $120,000. [b2] The land makes a capital gain, and it gets [b2b] $70,000. [b3] If you watched the last video, you know [b3b] those two numbers. Faye paid tax on them when she sold, and now Cole gets basis for them.

## What it does for him (does)

```screen
# With the election, __@ti1 the bills are not income__ to Cole
table When the clients pay | No election | Election
- @c1 His share of the income | @c1a $40,000 | @c1b $40,000
- @c2 His adjustment for the bills | @c2a 0 | @c2b __@c2c (40,000)__
- (total) @c3 Taxed this year | @c3a __@c3c=yellow $40,000__ | @c3b ((@c3d $0))
--- @slow
# Some of it __@ti2 works slowly__
buckets h=230
- @v1 ![invoice] __@v1b Bills, $40,000__
  - @v2 Helps __@v2b right away__
- @v3 ![drum-machine] __@v3b Equipment, $10,000__
  - @v4 Extra __@v4b depreciation__
- @v5 ![farmland] __@v5b Land, $70,000__
  - @v6 When __@v6b it is sold__
--- @sale
# The land is sold: __@ti4 who has a gain__?
table Den Partners sells it for $600,000 | Cole's 20% | The others' 80%
- @y1 Share of the $350,000 gain | @y1a __@y1c $70,000__ | @y1b __@y1d $280,000__
- @y2 Adjustment for the land | @y2a __@y2c (70,000)__ | @y2b __@y2d 0__
- (total) @y3 Taxed | @y3a ((@y3c $0)) | @y3b __@y3d=yellow $280,000__
--- @n
# Without it, he gets the $40,000 back __@ti3=yellow late__
table Cole's $40,000 | When | Kind
- @n1 He is taxed on it | @n1a __@n1c This year__ | @n1b __@n1d Ordinary income__
- @n2 He has less gain | @n2a __@n2c When he sells__ | @n2b __@n2d Usually capital__
```

Go back to that K-1. [c1] [c1a] [c1b] The clients pay, and Cole's share is $40,000 either way. [c2] [c2a] Without an election, there's nothing to take off, [c3] [c3a] and he's taxed on [c3c] all of it. [c2b] With the election, he takes off [c2c] his own $40,000, [c3b] and he's taxed on [c3d] nothing. So [ti1] the bills aren't income to him. [slow] The rest of it [ti2] works more slowly. [v1] [v1b] The bills help him [v2] [v2b] right away. [v3] [v3b] The equipment gives him [v4] another $10,000 of [v4b] depreciation, over time. [v5] [v5b] And the land waits until [v6] [v6b] it's sold. [sale] Say that Den Partners sells the land for today's price, $600,000. [ti4] Who has a gain? [y1] The whole gain is $350,000, and Cole's 20% of it is [y1a] [y1c] $70,000. [y2] He takes off [y2a] [y2c] his $70,000 for the land, [y3] [y3a] and he's taxed on [y3c] nothing. [y1b] The other partners have 80%, or [y1d] $280,000. [y2b] They didn't buy anything from Faye, so they get [y2d] no adjustment. [y3b] They're taxed on [y3d] all of it. [n] Now, to be fair, Cole does get his money back without the election. It just comes [ti3] late. [n1] He's taxed on $40,000 [n1a] [n1c] this year, and that raises his outside basis. [n2] So he has $40,000 less gain [n2a] [n2c] when he sells his interest. That could be twenty years from now. And the kind is different, too. [n1b] He pays tax on [n1d] ordinary income now, [n2b] and what he saves later is [n2d] usually capital gain.

## Who gets it (who)

```screen
# Whose adjustment __@ti1 is it__?
buckets h=230
- @w1 ![handover] __@w1b Somebody gets an interest__
  - @w2 By buying it, // or __@w2b inheriting it__
  - @w3 __@w3b* Only the new partner__
- @w4 ![land-leaves-the-fence] __@w4b A partner takes property out__
  - @w5 Like Nadia's land, // or Ivan's
  - @w6 __@w6b* Every partner who stays__
--- @heir
# What if somebody __@ti3 inherits__ 20%?
[left 62]
table The partnership owns only land | Amount
- @x1 20% of its __@x1a value at the death__ | __@x1b $100,000__
- @x2 20% of the partnership's basis | __@x2b (30,000)__
- (total) @x3 The heir's adjustment | ((@x3b $70,000))
text @x4 The gain from __@x4b before the death__ // is not taxed to the heir
[right]
image inherited-partner-seat 1:1 w=400
--- @el
# The partnership makes __@ti2 the election__
[left 38]
image three-signers 1:1 w=450
[right]
list numbers
- @e1 Cole __@e1b=yellow cannot make it__ himself
- @e2 It goes with __@e2b the partnership's return__
- @e3 It covers every __@e3b later sale, // death, and distribution__
- @e4 It stays on until // __@e4b the IRS agrees to end it__
text @e5 So ask __@e5b* before you agree on a price__
```

Who else gets this adjustment? [ti1] Nobody. [w1] It happens when [w1b] somebody gets an interest from another partner, [w2] by buying it, or by [w2b] inheriting it. [w3] And it belongs to [w3b] only that new partner. The others keep the basis that they had. [w4] The same election covers [w4b] property that a partner takes out, [w5] like the land that Nadia and Ivan took home. [w6] That one changes the property that's left, so it's for [w6b] every partner who stays. [heir] Take somebody who [ti3] inherits an interest. Say that it's 20% of a partnership that owns only land, with no debt. [x1] The heir's basis starts at [x1a] the value on the day of death, [x1b] $100,000. [x2] But 20% of the partnership's old basis is only [x2b] $30,000. [x3] With the election, the heir gets an adjustment of [x3b] $70,000. [x4] So when the land is sold, the gain from [x4b] before the death isn't taxed to the heir. [el] And here's the catch. [e1] Cole [e1b] can't make [ti2] this election himself. [e2] The partnership makes it, with [e2b] its own return for the year of the sale. [e3] After that, it covers [e3b] every later sale, death, and distribution. [e4] And it doesn't stop until [e4b] the IRS agrees to end it. So the other partners may not want it. [e5] That's why Cole should ask [e5b] before he agrees on a price.

## Does the sale end the partnership? (end)

```screen
# A sale __@ti1 does not end__ the partnership
timeline 0..12 pad=60
- @s1 span gray 0..12 The partnership's tax year goes on
- @s2 6 ^ __@s2b Cole buys 20%__ ;; June 30
text @s3 Older books: a sale of 50% or more ended it. __@s3b=yellow Not anymore.__
text @s4 Even after a sale of 70%, // __@s4b* the business goes on__
```

One more question about the sale. When Faye sold to Cole, [ti1] did the partnership end? No. [s2] [s2b] The sale is in the middle of the year, [s1] and nothing stops for Den Partners. It keeps its tax year, its depreciation, and its elections. [s3] Some older books say that if half of a partnership is sold within a year, the partnership ends for tax. [s3b] Congress got rid of that rule. [s4] Today, even a sale of 70% doesn't end it, as long as [s4b] the partners keep carrying on the business in a partnership.

## When it is a loss (loss)

```screen
# Sometimes the adjustment __@ti1=yellow goes down__
table Birch Partners has no debt | All of it | __@l0 Seth's 10%__
- @l1 Inside basis | @l1a __@l1c $900,000__ | @l1b __@l1d $90,000__
- @l2 Value | @l2a __@l2c (600,000)__ | @l2b __@l2d (60,000)__
- (total) @l3 Loss that is already there | @l3a __@l3c $300,000__ | @l3b ((@l3d=black $30,000))
text @l4 Seth's adjustment is __@l4b $30,000, down__
--- @must
# Down, __@ti2=yellow even without an election__
buckets h=230
- @m1 ![sunken-building] __@m1b The whole partnership__
  - @m2 Basis is above value by // more than __@m2b $250,000__
- @m3 ![seat-for-sale] __@m3b The buyer alone__
  - @m4 The buyer's share of a loss is // more than __@m4b $250,000__
text @m5 Birch Partners is __@m5b $300,000__ above, // so Seth __@m5c* has to adjust__
```

So far, the adjustment has gone up. Now say that land prices have dropped, and Seth is buying [l0] 10% of Birch Partners. [l1] [l1a] Its property has a basis of [l1c] $900,000, [l2] [l2a] and it's worth only [l2c] $600,000. [l1b] Seth's share of the basis is [l1d] $90,000, [l2b] and he pays [l2d] $60,000. [l3] [l3a] The partnership has [l3c] $300,000 of loss in it, [l3b] and his share would be [l3d] $30,000. But that loss happened before he got there, so he shouldn't be able to deduct it. [l4] His adjustment [ti1] goes [l4b] down, by $30,000. [must] And this part surprises people. The adjustment down can be required [ti2] even if the partnership never made an election. There are two tests, and either one is enough. [m1] The first looks at [m1b] the whole partnership. [m2] Is its basis above its value by more than [m2b] $250,000? [m3] The second looks at [m3b] the buyer. [m4] If everything were sold at today's value, would the buyer's share be a loss of more than [m4b] $250,000? [m5] Birch Partners is [m5b] $300,000 above, so Seth [m5c] has to adjust.

## The whole thing (recap)

```screen
# __@ti1 What does the buyer get__?
recap
- @r1 :wallet: Outside basis | @r1b The price, plus __@r1c* a share of the debt__
- @r2 :building-2: Share of inside basis | @r2b __@r2c* Did not change__ in the sale
- @r3 :minus: The adjustment | @r3b __@r3c* The first less the second__
- @r4 :file-pen-line: When | @r4b With an election, or a loss __@r4c* over $250,000__
- @r5 :user: For whom | @r5b __@r5c* Only the buyer__
```

So [ti1] what does the buyer get? [r1] Find the outside basis. [r1b] That's the price, plus [r1c] a share of the debt. [r2] Find the buyer's share of the inside basis, [r2b] which [r2c] didn't change in the sale. [r3] The adjustment is [r3b] [r3c] the first one less the second, up or down. [r4] It happens [r4b] when there's an election, or [r4c] when there's a built-in loss of more than $250,000. [r5] And it's for [r5b] [r5c] only the buyer.

## Where to go next (outro)

[links] If you ever buy into a partnership, ask about this before you sign. [next] In the next video, you're the reviewer again. You'll have a partner's K-1 in one hand, and a draft of the basis schedule in the other, and they don't agree. [date] Before you go, say today's main idea out loud.
