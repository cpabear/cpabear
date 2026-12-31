---
number: 12.1
title: Section 1231 and // the five-year lookback
subtitle: How an old loss changes the tax on a new gain
bear: watering-can
links: Gains and Losses on Asset Disposition: the chapter, its practice questions, and a simulation
---

## A gain with a past (hook)

```screen
[left 44]
image land-deal 1:1 w=430
[right]
# Why isn't all of it long-term?
table Iris sells her storage lot, 2027 | Gain
- @l Long-term capital gain | $30,000
- @o Ordinary income | 20,000
- (total) @t Total gain | $50,000
text @y The story starts in ==@y+1 2022==
```

Iris runs a landscaping business. In 2027, she sells the lot where she used to park her trucks. She's had it for 12 years, and her gain is [t] $50,000. That sounds like a long-term gain, [l] and most of it is. [o] But $20,000 of it is ordinary income, and she pays her regular rate on that. The reason has nothing to do with the lot. [y] It starts with something she did back in 2022, and she's forgotten all about it. [title] In this video, you'll see how an old loss can change the tax on a new gain. It's called the lookback, and on the exam, it's easy to walk right past it.

## Three kinds of property (kinds)

```screen
# What does she use it for?
buckets h=180
- @cap ![depreciation-recapture-bars] Capital ;; Investments, and her own things
  - @c1 Her shares of stock
  - @c2 Her own car
- @biz ![obbba-cost-recovery-flow] Section 1231 ;; Used in the business
  - @b1 The storage lot
  - @b2 A truck, held 3 years
- @ord ![qsbs-exclusion-shield] Ordinary ;; For sale, too new, or her own work
  - @o1 Plants for sale
  - @o2 A mower, held 8 months
  - @o3 A painting she made
small @day More than one year means at least a year and a day
```

Everything that you sell is one of three kinds. [cap] The first is capital property. That's what you hold as an investment, [c1] like shares of stock, and what you own just to use yourself, [c2] like a car. [ord] On the other side is ordinary property. [o1] The plants that Iris sells are inventory. [o2] It's also where you put a mower that she bought for the business only 8 months ago. [o3] And a painting that she made herself goes here, because it's her own work. [biz] The kind in the middle is the one we're here for, Section 1231 property. That's the land that a business uses, and the things that it depreciates, held for more than one year. [b1] So her lot is on the list, [b2] and so is an old truck. The law adds a few special cases, such as timber. [day] And count the days. If she buys something on April 10, and sells it on April 10 of the next year, that's exactly one year. She's one day short.

## The better of both (both)

```screen
# A loss on business property is worth more
stack max=24 A $24,000 loss on stock, with no gains to use it on
- @s1 gray 3 $3,000 ;; This year
- @s2 (hatch) 21 $21,000 ;; Waits
stack @tk max=24 A $24,000 loss on her trucks
- @t1 green 24 $24,000 ;; All of it, this year
text @g A net gain is usually ==@g+1.4 a long-term capital gain==
--- @net
# First, the year comes down to one number
table Iris's Section 1231 sales in 2026 | Gain or loss
- @a A corner of her land | $9,000
- @b An old loader | (15,000)
- (total) @n Net Section 1231 loss | ($6,000)
note @rec Recapture comes out before this step ;; It's the subject of the next video
```

So why does this kind get a name of its own? Because it gets the better of both. Go back to 2022. [tk] Iris sold two old trucks for less than their tax basis, and she lost $24,000. You'll remember from REG what that would be worth on stock. [s1] With no gains to use it on, she'd deduct $3,000 a year, [s2] and the rest would have to wait. But these were trucks, and she used them in her business. [t1] So it was an ordinary loss, and she deducted all of it right away. [g] And a net gain usually counts as a long-term capital gain, with the lower rates. [net] But you don't look at one sale at a time. You add up the whole year. In 2026, she had two. [a] She made $9,000 on a corner of her land, [b] and she lost $15,000 on an old loader. [n] So 2026 is a net loss of $6,000, and it's ordinary. [rec] One thing comes out before you do this, and that's recapture, on equipment sold at a gain. We'll get to it in the next video. Nothing in this one has any.

## The trick it stops (trick)

```screen
# Without a limit, waiting a year would pay
table A $20,000 loss, and a $20,000 gain | Same year | A year apart
- @a Tax saved on the loss, at 24% | @a1 $0 | @a2 $4,800
- @b Tax paid on the gain, at 15% | @b1 0 | @b2 (3,000)
- (total) @c Iris is ahead by | @c1 $0 | @c2 $1,800
text @law The law looks back ==@law+1.2 five years== before it calls a gain long-term
```

A deal like that is asking for trouble. Say that Iris has a truck that's down $20,000, and some land that's up $20,000. Her rate is 24% on ordinary income, and 15% on long-term gains. [a] [b] If she sells them both in the same year, [a1] [b1] they cancel out, [c] [c1] and there's no tax at all. But what if she sells the truck this year, and the land next year? [a2] The loss saves her $4,800. [b2] The gain costs her only $3,000. [c2] She hasn't made a cent, and she's $1,800 ahead. So everybody would sell their losers one year, and their winners the next. [law] That's why there's a lookback. When you have a net gain, you look at the five years before it. If you deducted net losses in those years, this year's gain pays them back first, and that part is ordinary income.

## Six years (six)

```screen
# The new gain pays back the old losses first
svg h=590
<path d="M280 262H1462" stroke="var(--text)" stroke-width="3" />
<g data-at="y22"><g transform="translate(0 640) scale(1 -1)"><column x="302" y="267" width="130" height="106" class="dark" /></g><text x="367" y="419" text-anchor="middle">($24,000)</text></g>
<text class="ax" x="367" y="506" text-anchor="middle">2022</text>
<text data-at="o22!" x="367" y="576" text-anchor="middle" font-weight="500">$24,000</text>
<g data-at="y23"><text class="ax" x="572" y="240" text-anchor="middle">$0</text></g>
<text class="ax" x="572" y="506" text-anchor="middle">2023</text>
<text data-at="o23!" x="572" y="576" text-anchor="middle" font-weight="500">24,000</text>
<g data-at="y24"><column x="712" y="214" width="130" height="44" class="gray" /><text x="777" y="192" text-anchor="middle">$10,000</text></g>
<text class="ax" x="777" y="506" text-anchor="middle">2024</text>
<text data-at="o24!" x="777" y="576" text-anchor="middle" font-weight="500">14,000</text>
<g data-at="y25"><text class="ax" x="982" y="240" text-anchor="middle">$0</text></g>
<text class="ax" x="982" y="506" text-anchor="middle">2025</text>
<text data-at="o25!" x="982" y="576" text-anchor="middle" font-weight="500">14,000</text>
<g data-at="y26"><g transform="translate(0 560) scale(1 -1)"><column x="1122" y="267" width="130" height="26" class="dark" /></g><text x="1187" y="339" text-anchor="middle">($6,000)</text></g>
<text class="ax" x="1187" y="506" text-anchor="middle">2026</text>
<text data-at="o26!" x="1187" y="576" text-anchor="middle" font-weight="500">20,000</text>
<g data-at="y27"><column x="1327" y="32" width="130" height="132" class="gray" /><text x="1392" y="12" text-anchor="middle">$50,000</text></g>
<g data-at="y27"><column x="1327" y="170" width="130" height="88" class="gray" /></g>
<rect data-at="ord!" x="1327" y="170" width="130" height="88" fill="#ffffff" /><column data-at="ord!" x="1327" y="170" width="130" height="88" class="green" />
<g data-at="ord!"><text x="1483" y="200" font-weight="500">$20,000</text><text class="ax" x="1483" y="242">Ordinary</text></g>
<g data-at="lt!"><text x="1483" y="90" font-weight="500">$30,000</text><text class="ax" x="1483" y="132">Long-term</text></g>
<text class="ax" x="1392" y="506" text-anchor="middle">2027</text>
<text data-at="o27!" x="1392" y="576" text-anchor="middle" font-weight="500">0</text>
<text x="0" y="576" font-weight="500">Still owed</text>
<path class="gr" d="M0 530H1462" />
```

Here are six years of Iris's results, and there were no losses before them. Up is a net gain, and down is a net loss. The row at the bottom is like a tab at a store. [y22] In 2022, she deducted $24,000 at her regular rate, [o22] so that's what she owes. [y23] [o23] In 2023, nothing happened. [y24] Then in 2024, she had a net gain of $10,000. All of it was ordinary income that year, so it paid down the tab, [o24] and she still owed $14,000. That's the step that people forget. [y25] [o25] There was nothing in 2025, [y26] and then came the $6,000 loss. [o26] So she's at $20,000. [y27] And now it's 2027, and she's sold the lot. [ord] The first $20,000 of the gain pays off the tab, so that part is ordinary. [lt] The other $30,000 is a long-term capital gain. [o27] And the tab is clear.

## You try it (try)

```screen
# What if she waits for January 2028?
[left 60]
table The same lot, sold a little later |
- @g Gain in January 2028 | $50,000
- @n Other sales in 2027 or 2028 | None
- @o Results for 2022 to 2026 | As before
[right]
countdown How much is ordinary?
image delivery-truck 1:1 w=280
--- @done
# By January, 2022 is too old to count
timeline 2022..2028 pad=80
- @w1 span row=2 gray 2022..2027 2022 to 2026, looking back from 2027
- @w2 span green 2023..2028 2023 to 2027, looking back from 2028
- @e1 2022.5 $14,000 ;; Still owed from 2022
- @e2 2026.5 $6,000 ;; Still owed from 2026
table If she sells in | Ordinary | Long-term
- @a December 2027 | $20,000 | $30,000
- @b January 2028 | @b1 $6,000 | @b2 $44,000
```

Now change one fact. It's December of 2027, Iris hasn't sold the lot yet, and the buyer would be happy to close in January. [g] The gain is the same, [n] there's nothing else to net with it, [o] and the older years are just as they were. How much of the $50,000 would be ordinary? [stop] Stop the video here, and work it out. [pause 8] [done] It's only $6,000. [w1] From 2027, the five years run from 2022 to 2026. [w2] But from 2028, they run from 2023 to 2027. [e1] So 2022 is off the list, and the $14,000 that she never paid back is gone for good. [e2] Only the $6,000 is left. [a] In December, $20,000 would've been ordinary. [b] In January, [b1] it's $6,000, [b2] and the rest is long-term. At her rates, that saves her $1,260. So before a client closes a sale, check how old the losses are.

## Whose history? (whose)

```screen
# The lookback follows the owner
svg h=230
<g data-at="pa"><icon name="building-2" x="240" y="10" size="84" /><text x="240" y="146" text-anchor="middle" font-weight="500">The partnership</text><text class="ax" x="240" y="192" text-anchor="middle">Never had a loss</text></g>
<road y="52" from="400" to="1280" data-at="k" />
<text data-at="k" x="840" y="112" text-anchor="middle">Her share of a Section 1231 gain, $50,000</text>
<g data-at="ir"><icon name="user" x="1440" y="10" size="84" /><text x="1440" y="146" text-anchor="middle" font-weight="500">Iris</text><text class="ax" data-at="ir!" x="1440" y="192" text-anchor="middle">Losses of her own</text></g>
list numbers
- @n1! Net it with her own sales ;; If she has any this year
- @n2! Look back at her own losses ;; ==@n2+1.2 $20,000 is ordinary==
```

One more change. Say that she never sold the lot. [k] Instead, in 2027, she gets a Schedule K-1 from a partnership that she's in, and it shows her share of a Section 1231 gain, $50,000. [pa] That partnership has never had a loss. So is she safe? [pause 1.5] [ir] No. It isn't the partnership's history that matters. It's hers. [n1] She nets the gain with her own sales for the year, if she has any. [n2] Then she looks back at her own losses, and $20,000 is ordinary, just like before. An S corporation works the same way. A C corporation doesn't. It does all of this on its own return.

## In order (recap)

```screen
# Five steps, always in this order
[left 66]
recap
- @r1 Is it Section 1231 property? | @r1b Used in a business, more than a year
- @r2 Take out recapture | @r2b Ordinary income
- @r3 Net the whole year | @r3b A net loss is ordinary, so stop here
- @r4 Look back five years | @r4b Ordinary, up to the losses still owed
- @r5 Whatever is left | @r5b Long-term capital gain
[right]
image moving 1:1 w=360
```

So here's the order. [r1] First, is it Section 1231 property? [r1b] It's used in a business, and it's been held for more than a year. [r2] Take out any recapture, [r2b] because that's ordinary no matter what. [r3] Then net the whole year. [r3b] If it's a loss, it's ordinary, and you're done. [r4] If it's a gain, look back five years, [r4b] and pay back any old losses first. [r5] Whatever's left [r5b] is a long-term capital gain.

## One from the book (question)

Here's one from the chapter, and it's about the very first step. There are four things here, with four different owners. Each one's been held for three years, so ask what the owner does with it, and where it came from. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one does a business use?
[left 42]
table What it is | To its owner
- @a Lumber | Goods for sale
- @b Shares | An investment
- @c Copyright | Their own work
- @d Cattle | Used to breed
[right]
answers
- @ok Cattle held for breeding by a rancher
- @x1 A copyright held by the author... ;; Ordinary, for the one who wrote it
- @x2 Lumber held for sale by... ;; Inventory
- @x3 Shares of a supplier held by... ;; A capital asset
```

[a] The lumber is there to be sold, [x2] so it's inventory. [b] The shares belong to a business, but it isn't using them. [x3] They're an investment, so they're capital. [c] The copyright is the tricky one. [x1] But the author wrote that book, so it's their own work, just like the painting. [d] That leaves the cattle. The rancher doesn't keep these to sell them. They're for breeding, so they work for the business. [ok] So that's another of the special cases. Animals held for breeding, dairy, or work can be Section 1231 property. Cattle have to be held for 24 months, and three years is plenty. Chickens never count.

## Where to go next (outro)

So before you call a gain long-term, look back five years. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a lookback of its own. [next] In the next video, we'll go back to the step that comes first, and that's recapture. One oven has two possible prices, and the price decides what kind of gain it is. [date] See you there.
