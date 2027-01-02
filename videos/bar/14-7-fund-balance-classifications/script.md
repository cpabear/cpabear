---
number: 14.7
title: Fund balance in five layers
subtitle: How much of the money is really free?
bear: pie
voice: Gillian
spoken: shine
links: Fund Balances and Components: the chapter, practice questions, and a simulation
---

## The city is sitting on $5 million (hook)

```screen
# "The city is __@ti1=yellow* sitting on $5,000,000__"
[left 42]
image newspaper 1:1 w=520
[right]
big @a0 "Give it __@a1b back // to the taxpayers__"
--- @bs
# The number is real: it is __@ti2* fund balance__
[left 50]
doc Grizzly Falls General Fund ;; Balance sheet, December 31
- @a Fund balance | ((@ab=black $5,000,000))
[right]
list plain
- @g1 Some of it belongs to __@g1b a grant__
- @g2 Some of it __@g2b isn't even money__
- @q How much is __@q1* really free__?
```

The local paper in Grizzly Falls has a big story on the front page. It says that the city is [ti1] sitting on $5 million, [a0] and it should give the money [a1b] back to the taxpayers. [bs] The number is real. It's on the balance sheet of the city's General Fund, [a] and it's called [ti2] fund balance. [ab] $5 million. But the city couldn't give all of that back, even if it wanted to. [g1] Some of it belongs to [g1b] a grant, [g2] and some of it [g2b] isn't even money. [q] So how much is [q1] really free? [title] In this video, we'll sort that fund balance into [layers] five layers, and take a closer look at [outside] the top two, [inside] the next two, [rainy] and the money for a rainy day. Then we'll [calc] calculate each layer, [spend] see which one pays a bill first, [entry] and make the entries.

## Who could change the plan? (layers)

```screen
# Fund balance is __@ti1 what is left over__
cards join=-|= h=210
- @d1 ![coins] __@d1b What the fund has__ ;; Cash, supplies, and money coming in
- @d2 ![bills] __@d2b What it owes__ ;; Bills it still has to pay
- @d3 ![jar-plain] __@d3b* Fund balance__ ;; What is left
text @d4 The rule for it is called __@d4b GASB 54__
--- @five
# Five layers, from __@ti2 the tightest to the freest__
svg h=560
<g data-at="n"><rect x="0" y="0" width="1000" height="104" style="fill:var(--line)" /><rect x="0" y="0" width="1000" height="5" style="fill:var(--text)" /></g><text data-at="n" x="32" y="66" font-weight="500" hl="n1">Nonspendable</text><text data-at="n" x="968" y="66" text-anchor="end" ring="n0=black">$100,000</text><text data-at="n" x="1050" y="66" class="ax">Supplies, insurance</text>
<g data-at="r"><rect x="0" y="112" width="1000" height="104" style="fill:var(--track)" /><rect x="0" y="112" width="1000" height="5" style="fill:var(--quiet)" /></g><text data-at="r" x="32" y="178" font-weight="500" hl="r1">Restricted</text><text data-at="r" x="968" y="178" text-anchor="end" ring="r0=black">$900,000</text><text data-at="r" x="1050" y="178" class="ax">The state's bus shelters</text>
<g data-at="c"><rect x="0" y="224" width="1000" height="104" style="fill:var(--track)" /><rect x="0" y="224" width="1000" height="5" style="fill:var(--quiet)" /></g><text data-at="c" x="32" y="290" font-weight="500" hl="c1">Committed</text><text data-at="c" x="968" y="290" text-anchor="end" ring="c0=black">$1,200,000</text><text data-at="c" x="1050" y="290" class="ax">A new pool</text>
<g data-at="s"><rect x="0" y="336" width="1000" height="104" style="fill:var(--track)" /><rect x="0" y="336" width="1000" height="5" style="fill:var(--quiet)" /></g><text data-at="s" x="32" y="402" font-weight="500" hl="s1">Assigned</text><text data-at="s" x="968" y="402" text-anchor="end" ring="s0=black">$400,000</text><text data-at="s" x="1050" y="402" class="ax">Software, open orders</text>
<g data-at="u"><rect x="0" y="448" width="1000" height="104" style="fill:var(--tint)" /><rect x="0" y="448" width="1000" height="5" style="fill:var(--green)" /></g><text data-at="u" x="32" y="514" font-weight="500" hl="u1">Unassigned</text><text data-at="u" x="968" y="514" text-anchor="end" ring="u2">$2,400,000</text><text data-at="u" x="1050" y="514" class="ax">No plan at all</text>
--- @ask
# Ask __@ti3* who could change the plan__
table Layer | Who could change it?
- @w1 Restricted | @w1b __@w1c Only the state__
- @w2 Committed | @w2b __@w2c The council__, with another vote
- @w3 Assigned | @w3b __@w3c Whoever made the plan__
- @w4 Unassigned | @w4b __@w4c There is no plan__ to change
```

Let's start with what it is. [d1] Take [d1b] what the fund has, which is cash, supplies, and money that's coming in. [d2] Subtract [d2b] the bills that it still has to pay. [d3] What's [ti1] left over is [d3b] fund balance. [d4] The Governmental Accounting Standards Board has a rule for it, called [d4b] GASB 54. [five] The rule has five layers, from [ti2] the tightest to the freest. [n] At the top, there's [n0] $100,000 of supplies, and insurance that's paid ahead. You can't pay anybody with that, so it's [n1] nonspendable. [r] Then there's [r0] $900,000 from the state, for bus shelters. That's [r1] restricted. [c] Next, the council set aside [c0] $1.2 million for a new pool. That's [c1] committed. [s] The finance director plans to spend [s0] $400,000 on software, and on a few orders that are still open. That's [s1] assigned. [u] And at the bottom is what's left, with no plan at all. That's [u1] unassigned, [u2] $2.4 million. [ask] So how do you tell the last four apart? Ask [ti3] who could change the plan. [w1] For the bus shelters, [w1b] [w1c] only the state could do it. [w2] For the pool, [w2b] [w2c] the council could, but it would take another vote. [w3] For the software, [w3b] it's [w3c] whoever made the plan. [w4] And at the bottom, [w4b] [w4c] there's no plan to change.

## The top two layers (outside)

```screen
# __@ti1* Nonspendable__: nothing to pay with
[left 40]
image inventory-not-spendable 1:1 w=500
[right]
list plain
- @b1 Supplies, and insurance __@b1b paid ahead__
- @b2 A loan that comes back __@b2b in ten years__
- @b3 Land that the city holds __@b3b to sell__
text @b4 Is the money from it already promised? // Then it goes in __@b4b* that layer instead__
--- @prin
# Or it has to __@ti2* stay whole__
[left 40]
image permanent-principal 1:1 w=480
[right]
big @p1 A gift of ((@p1b=black $1,000,000)) for the library
list plain
- @p2 The city may spend __@p2b only what it earns__
- @p3 The $1,000,000 is __@p3b* nonspendable__
- @p4 The earnings are __@p4b* restricted__
--- @res
# __@ti3* Restricted__: somebody else ties it up
cards h=220
- @r1 ![bank] __@r1b A lender, // a donor__ ;; In the contract
- @r2 ![state-aid-river] __@r2b The state__ ;; In its grant
- @r3 ![law-books] __@r3b A constitution__ ;; In the text
- @r4 ![fuel-tax-for-roads] __@r4b A tax law__ ;; Only for roads
text @r5 The last one is called __@r5b* enabling legislation__
```

Now a closer look at the top two, because the city can't change either one by itself. [b1] [ti1] Nonspendable is about what the thing is. It could be supplies, or insurance that's [b1b] paid ahead. [b2] It could be a loan that comes back [b2b] in ten years, [b3] or land that the city is holding [b3b] to sell. [b4] But what if the money from the loan or the land is already promised to something? Then it goes in [b4b] that layer instead. [prin] Some money is nonspendable because it has to [ti2] stay whole. [p1] Say that somebody gives the city [p1b] $1 million for the library, [p2] and says that the city may spend [p2b] only what it earns. [p3] Then the $1 million itself is [p3b] nonspendable, [p4] and the earnings are [p4b] restricted. [res] Money is [ti3] restricted when somebody with power over the city ties it up. [r1] It could be [r1b] a lender or a donor. [r2] It could be [r2b] the state, when it gives a grant. [r3] It could be written into [r3b] a constitution. [r4] Or it could be [r4b] the city's own law that created a tax, if that law says what the tax is for, and the courts would make the city follow it. [r5] That's called [r5b] enabling legislation.

## A vote, or just a plan? (inside)

```screen
# The city chose both, but __@ti1 only one took a vote__
table | Committed | Assigned
- @c1 Who decides | @c1a __@c1b The highest body__ | @c1c It, or __@c1d someone it picks__
- @c2 How | @c2a __@c2b Ordinance, resolution__ | @c2c __@c2d No vote needed__
- @c3 To undo it | @c3a __@c3b The same kind of vote__ | @c3c __@c3d A new plan__
text @c4 The vote has to come __@c4b* before year-end__. // The exact amount __@c4c can come later__.
--- @usual
# Two things are usually __@ti2 assigned__
buckets h=230
- @o1 ![purchase-order-reserve] __@o1b Orders that are still open__
  - @o2 They are called __@o2b* encumbrances__
  - @o3 They __@o3b=yellow don't get a layer__ of their own
  - @o4 To be paid from a grant? __@o4b Restricted__
- @g1 ![township-deficit-plan] __@g1b Next year's budget gap__
  - @g2 The city will spend more // than it expects to __@g2b bring in__
--- @lim
# But you can __@ti3 only assign what is there__
stack max=350000 Next year's gap is $350,000
- @l1 green 250000 __@l1b $250,000__ ;; All that is left, so assign this
- @l2 (hatch) 100000 __@l2b=yellow $100,000__ ;; There is nothing to assign
text @l3 An assignment can't push // unassigned __@l3b* below zero__
```

The next two are easy to mix up, because the city chose both of them. But [ti1] only one took a vote. [c1] Who decides? [c1a] For committed, it's [c1b] the highest body that the city has, such as the council. [c1c] For assigned, it can be the council, or [c1d] anybody that the council picks for the job. [c2] How do they do it? [c2a] Committed takes [c2b] an ordinance or a resolution. [c2c] Assigned [c2d] doesn't need a vote. [c3] And to undo it, [c3a] committed takes [c3b] the same kind of vote, [c3c] and assigned just takes [c3d] a new plan. [c4] One more thing about that vote. It has to come [c4b] before year-end. They can work out [c4c] the exact amount later. [usual] Two things are usually [ti2] assigned. [o1] One is ordinary money for [o1b] orders that are still open. [o2] You may know those as [o2b] encumbrances. [o3] They [o3b] don't get a layer of their own. [o4] So an order that the state's grant will pay for stays [o4b] restricted. [g1] The other is for [g1b] next year's budget gap, [g2] when the city plans to spend more than it expects to [g2b] bring in. [lim] But there's a limit. Say that next year's gap is $350,000, and after everything else, [l1] there's only [l1b] $250,000 left. [ti3] Then that's all you can assign. [l2] The other [l2b] $100,000 isn't there. [l3] An assignment can't push unassigned [l3b] below zero.

## The rainy day money (rainy)

```screen
# Rainy day money is __@ti1=yellow never just assigned__
[left 42]
image rainy-day-water-tank 1:1 w=500
[right]
big @y1 It sounds like a plan, // so it __@y1b looks assigned__
text @y2 A rule of its own says that it __@y2b can't be__
--- @how
# It depends on __@ti2 how it was set up__
table How it was set up | Layer
- @r1 A state law requires it | @r1b __@r1c* Restricted__
- @r2 An ordinance, for a declared disaster | @r2b __@r2c* Committed__
- @r3 An ordinance, for any short year | @r3b __@r3c=yellow* Unassigned__
- @r4 An informal policy | @r4b __@r4c=yellow* Unassigned__
--- @gf
# Grizzly Falls has __@ti3 an informal policy__
stack max=2400000 Unassigned: $2,400,000
- @f1 dark 500000 __@f1b* $500,000__ ;; For a rainy day
- @f2 green 1900000 __@f2b $1,900,000__ ;; Everything else
--- @min
# A minimum balance is __@ti4=yellow not a layer, either__
[left 42]
image tax-shelter 1:1 w=460
[right]
big @m1 "Always keep enough // for __@m1b two months__ of spending"
list plain
- @m2 It is for __@m2b nothing in particular__
- @m3 So it __@m3b* stays in unassigned__
- @m4 The city explains it __@m4b in the notes__
```

Now for the one that people miss. Lots of cities keep some money for a rainy day. [y1] It sounds like a plan, so [y1b] it looks assigned. [y2] But it has a rule of its own, and the rule says that it [y2b] can't be. It's [ti1] never just assigned. [how] The layer depends on [ti2] how the money was set up. [r1] If a state law requires it, [r1b] it's [r1c] restricted. [r2] If the council passes an ordinance, and says that the money is only for something rare, like a declared disaster, [r2b] it's [r2c] committed. [r3] But what if the ordinance lets them use it in any year when money's a little short? That happens all the time, [r3b] so it stays in [r3c] unassigned, even with an ordinance. [r4] And if there's only an informal policy, [r4b] that's [r4c] unassigned, too. [gf] Grizzly Falls has [ti3] an informal policy like that. [f1] It calls [f1b] $500,000 its rainy day money, [f2] and it all stays in unassigned, [f2b] with everything else. [min] A minimum balance is [ti4] not a layer, either. [m1] Plenty of cities promise to keep enough money for [m1b] two months of spending. [m2] But that money is for [m2b] nothing in particular. [m3] So it [m3b] stays in unassigned, [m4] and the city explains the policy [m4b] in the notes.

## Start with the total (calc)

```screen
# Take out four, and __@ti1 the rest is unassigned__
[left 40]
image calculator-tape 1:1 w=480
[right]
table Grizzly Falls General Fund | Amount
- @k1 Total fund balance | ((@k1b=black $5,000,000))
- @k2 Supplies and insurance | ((@k2b=black (100,000)))
- @k3 The state's grant | ((@k3b=black (900,000)))
- @k4 The pool | ((@k4b=black (1,200,000)))
- @k5 Software and open orders | ((@k5b=black (400,000)))
- (total) @k6 Unassigned | ((@k6b $2,400,000))
--- @oth
# In any other fund, the leftover is __@ti2* assigned__
[left 42]
image pavement-crew 1:1 w=480
[right]
table A road fund | Amount
- @h1 Total fund balance | ((@h1b=black $700,000))
- @h2 Restricted, by the state's gasoline tax | ((@h2b=black (620,000)))
- (total) @h3 Assigned, to roads | ((@h3b $80,000))
--- @neg
# What if a fund __@ti3 spent more than it had__?
table What is left over | General Fund | Any other fund
- @e1 Above zero | @e1a __@e1b Unassigned__ | @e1c __@e1d Assigned__
- @e2 Below zero | @e2a __@e2b Unassigned__ | @e2c __@e2d=yellow* Unassigned__
text @e3 In any other fund, unassigned is __@e3b* always a negative number__
```

If you have to calculate the layers, don't try to find unassigned. It's [ti1] whatever is left. [k1] Start with the total, [k1b] $5 million. [k2] Take out what isn't spendable, [k2b] $100,000. [k3] Take out what's restricted, [k3b] $900,000. [k4] Then committed, [k4b] $1.2 million, [k5] and assigned, [k5b] $400,000. [k6] And there's the [k6b] $2.4 million. [oth] This only works in the General Fund, though. In any other fund, the leftover is [ti2] assigned. [h1] Say that a road fund has [h1b] $700,000, [h2] and [h2b] $620,000 of it comes from a tax that state law keeps for roads. [h3] The other [h3b] $80,000 is assigned to roads, because roads are why the fund is there. [neg] So what if a fund has [ti3] spent more than it had? [e1] When the leftover is above zero, [e1a] the General Fund calls it [e1b] unassigned, [e1c] and any other fund calls it [e1d] assigned. [e2] When it's below zero, [e2a] [e2b] both of them [e2c] call it [e2d] unassigned. [e3] So if you see unassigned in any other fund, it's [e3b] always a negative number.

## Which layer pays the bill? (spend)

```screen
# Which money __@ti1 goes first__?
buckets h=230
- @s1 ![padlock] __@s1b Restricted, or the rest?__
  - @s2 The city __@s2b sets its own policy__
  - @s3 Usually, __@s3b* restricted goes first__
- @s4 ![which-jar-first] __@s4b Then, the rest__
  - @s5 Committed first, then assigned, // and __@s5b unassigned last__
  - @s6 That is __@s6b* the default__, if the city // has no policy of its own
--- @bill
# A road bill for __@ti2 $550,000__
svg h=600
<path d="M0 529.5H1500" stroke="var(--text)" stroke-width="3" />
<column x="0" y="0" width="260" height="258" class="gray" data-at="a1" /><column x="0" y="264" width="260" height="172" class="gray" data-at="a2" /><column x="0" y="442" width="260" height="86" class="gray" data-at="a3" />
<text data-at="a1" x="290" y="44">$300,000 restricted</text><text data-at="a2" x="290" y="308">$200,000 committed</text><text data-at="a3" x="290" y="486">$100,000 assigned</text>
<column x="860" y="43" width="260" height="258" class="green" data-at="p1" /><column x="860" y="307" width="260" height="172" class="green" data-at="p2" /><column x="860" y="485" width="260" height="43" class="green" data-at="p3" />
<text data-at="p1" x="1150" y="87" hl="p1+0.5">$300,000</text><text data-at="p2" x="1150" y="351" hl="p2+0.5">$200,000</text><text data-at="p3" x="1150" y="514" hl="p3+0.5">$50,000</text>
<text x="0" y="590" font-weight="500">Set aside for roads</text><text data-at="p1" x="860" y="590" font-weight="500">Paid for the bill</text>
text @p4 The unassigned money? __@p4b* Not touched__
```

A lot of cities have money for the same thing in more than one layer. So which money [ti1] goes first? It's two steps. [s1] First, is it [s1b] restricted money, or the rest? [s2] The city [s2b] sets its own policy for that. [s3] Most of them spend [s3b] the restricted money first, while it still has something to pay for. [s4] Then comes [s4b] the rest. [s5] Committed goes first, then assigned, and [s5b] unassigned last. [s6] That's [s6b] the default, if the city has no policy of its own. [bill] Say that a different city gets a road bill for [ti2] $550,000. [a1] For roads, it has $300,000 restricted, [a2] $200,000 committed, [a3] and $100,000 assigned. Its policy is to spend restricted money first. [p1] So all $300,000 of that goes. [p2] Then all $200,000 of the committed money. [p3] That leaves $50,000 to pay, and it comes from assigned. [p4] So the bill [p4b] never touches the unassigned money. The free money stays free for as long as it can.

## Moving money between layers (entry)

```screen
# The council votes __@ti1 for the pool__
[left 64]
journal Grizzly Falls General Fund
- @j1 Dr Fund balance: __@j1b unassigned__ | 1,200,000
- @j2 Cr Fund balance: __@j2b committed__ | 1,200,000
text @j3 No revenue, no expenditure, // and __@j3b* the same total__
[right]
image budget-becomes-law 4:3 w=440
--- @diff
# At year-end, __@ti2 move only the difference__
[left 46]
table Supplies, nonspendable | Amount
- @x1 On the shelf now | ((@x1b=black $60,000))
- @x2 Already in the layer | ((@x2b=black (45,000)))
- (total) @x3 Move | ((@x3b $15,000))
[right]
journal The entry
- @x4 Dr Unassigned | 15,000
- @x5 Cr Nonspendable | 15,000
```

When money moves from one layer to another, you make an entry. Take the council's vote [ti1] for the pool. [j1] Debit [j1b] unassigned, [j2] and credit [j2b] committed. If the council cancels the pool, turn that around. [j3] Nothing came in, and nothing went out, so it's [j3b] the same total. [diff] Then at year-end, each layer has to match what's really there. So you [ti2] move only the difference. [x1] Say that there are [x1b] $60,000 of supplies on the shelf. [x2] The layer already has [x2b] $45,000, from last year. [x3] So move [x3b] $15,000. [x4] Debit unassigned, [x5] and credit nonspendable.

## Look for who said so (recap)

```screen
# Who said so?
recap
- @z1 :package: It can't be spent | @z1b __@z1c* Nonspendable__
- @z2 :lock: An outsider or a law said so | @z2b __@z2c* Restricted__
- @z3 :gavel: The top body voted | @z3b __@z3c* Committed__
- @z4 :clipboard-list: Someone has a plan | @z4b __@z4c* Assigned__
- @z5 :wallet: Nobody has said anything | @z5b __@z5c* Unassigned__
```

So don't look at what the money is for. Look at who said so. [z1] If it can't be spent, [z1b] it's [z1c] nonspendable. [z2] If an outsider or a law said so, [z2b] it's [z2c] restricted. [z3] If the council voted on it, [z3b] it's [z3c] committed. [z4] If it's somebody's plan, [z4b] it's [z4c] assigned. [z5] And if nobody has said anything, [z5b] it's [z5c] unassigned.

## Where to go next (outro)

[links] The paper had the right total. But only $2.4 million of it was free, and the city calls $500,000 of that its rainy day money. [next] In the next video, we'll do the same kind of sorting for a whole city, with its buildings and its debt.
