---
number: 6.12
title: Capitalize or deduct?
subtitle: Repairs, improvements, safe harbors, and loan costs
bear: watering-can
voice: Reece
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## Now, or over the years (hook)

```screen
# A business pays for something. __@ti1 What can it deduct?__
buckets h=230
- @a1 ![receipts] Deduct it
  - @a2 The cost comes off __@a2b* this year__
- @a3 ![warehouse] Capitalize it
  - @a4 The cost __@a4b* joins the basis__ of something
  - @a5 It comes off __@a5b over the years__
--- @po
# Polar Inc. spends __@ti2 $148,300__ in 2026
stack @po max=148300 On its warehouse, and on what is in it
- @p1 green 38100 $38,100 ;; __@p1b* Deducted right away__
- @p2 gray 110200 $110,200 ;; __@p2b Spread over the years__
```

When a business pays for something, [ti1] when can it deduct the cost? There are two answers. [a1] It can deduct it now, [a2] and the whole cost comes off [a2b] this year's income. [a3] Or it has to capitalize it. [a4] That means the cost [a4b] joins the basis of something that the business owns, [a5] and it comes off [a5b] over the years. Let's watch one company do this. [po] In 2026, Polar spends [ti2] $148,300 on its warehouse, and on what's in it. [p1] But it can only deduct [p1b] $38,100 right away. [p2] The rest is [p2b] spread over the years. [title] In this video, we'll go through those bills. We'll tell [line] a repair from an improvement, [jet] and see FedEx argue about that in court. Then there are two rules for small purchases, [supplies] one for supplies [safe] and one called a safe harbor, [ceil] with a trap in it. After that, it's [loans] the fees for a loan, and at the end, we'll add up [year] the whole year.

## A repair, or an improvement? (line)

```screen
# Three questions find __@ti1* an improvement__
fork
- @q1 Is it __@q1b better__ than it was? | @q1+1.4 Yes > Capitalize
- @q2 Did it __@q2b restore__ a big part? | @q2+1.4 Yes > Capitalize
- @q3 Is it ready for __@q3b a new use__? | @q3+1.4 Yes > Capitalize
- @q4 (end) It is a repair: __@q4b deduct it__
--- @im
# These three are __@ti2 improvements__
cards h=250
- @i1 ![builder] A loading dock ;; $30,000 // __@i1b Better__
- @i2 ![new-roof] A whole new roof ;; $48,000 // __@i2b A big part, restored__
- @i3 ![shop] A store in one corner ;; $22,000 // __@i3b A new use__
text @i4 They add __@i4b* $100,000__ to the basis of the warehouse
--- @re
# These two are __@ti3 repairs__
buckets h=230
- @r1 ![roof-leak] A patch over one leak
  - @r2 ((@r2b=black $1,500))
- @r3 ![wall-paint] New paint on the walls
  - @r4 ((@r4b=black $6,200))
text @r5 Polar Inc. deducts __@r5b* $7,700__ in 2026
```

Let's start with the building. When you work on something that you already own, ask three questions. [ti1] [q1] First, is it [q1b] better than it was? If so, you capitalize the cost. [q2] Did the work [q2b] restore a big part of it? [q3] Or did it get the thing ready for [q3b] a new use? A yes to any of them makes it an improvement. [q4] If it's no every time, you've only kept it working. That's a repair, so you [q4b] deduct it. [im] Polar makes [ti2] three improvements. [i1] It adds a loading dock for $30,000, so the warehouse is [i1b] better than it was. [i2] It puts on a whole new roof for $48,000, [i2b] and that restores a big part of the building. [i3] And it turns one corner into a store, for $22,000. That's [i3b] a new use. [i4] Together, they add [i4b] $100,000 to the basis of the warehouse. [re] It also makes [ti3] two repairs. [r1] Before the new roof went on, it had patched a leak, [r2] for [r2b] $1,500. [r3] And it painted the walls, [r4] for [r4b] $6,200. Neither one made the building better. [r5] So that's [r5b] $7,700 that Polar can deduct this year.

## FedEx and the jet engine (jet)

```screen
# FedEx sends out __@ti1 a jet engine__
logo fedex
[left 38]
image cargo-plane 1:1 w=500
[right]
list plain
- @j1 A shop __@j1b takes it apart__ and cleans it
- @j2 It __@j2b replaces worn parts__
- @j3 For one of the bigger engines, that cost // __@j3b about $1 million__ on average
--- @ar
# Is that a repair, or __@ti2 an improvement__?
logo fedex
buckets h=200
- @f1 ![cargo-plane] FedEx
  - @f2 It is a repair: __@f2b deduct it__
- @f3 ![statehouse] The IRS
  - @f4 It is an improvement: __@f4b capitalize it__
text @f5 FedEx paid __@f5b $70 million__ of tax and interest, and __@f6b sued to get it back__
--- @ct
# The court looked at __@ti3 the whole plane__
logo fedex
[left 38]
image courthouse 1:1 w=460
[right]
list plain
- @c1 The plane was not __@c1b worth much more__
- @c2 It would not __@c2b last much longer__
- @c3 The work __@c3b* only kept it running__
text @c4 FedEx won in 2003, and __@c4b again in 2005__
small FedEx Corp. v. United States, a federal court in Tennessee, 2003, and the appeals court, 2005
--- @wd
# Ask __@ti4* what the work did__, not what it cost
table Work on the heating |
- @x1 A new fan in the old system | __@x1b* Deduct__
- @x2 A whole new system | __@x2b* Capitalize__
- @x3 A bigger system, to heat a new part of the building | __@x3b* Capitalize__
```

That was an easy one. Here's a hard one, [ti1] from FedEx. Every few years, a jet engine comes off the plane, and goes to a shop. [j1] The shop [j1b] takes it apart, and cleans it. [j2] It [j2b] replaces the worn parts, and puts it back together. [j3] In the nineties, for one of the bigger engines, one visit cost [j3b] about a million dollars, on average. [ar] So is that a repair, or [ti2] an improvement? [f1] FedEx said [f2] it was a repair, [f2b] and deducted it. [f3] The IRS said [f4] it was an improvement, [f4b] and had to be capitalized. [f5] So FedEx paid [f5b] $70 million, for the tax and the interest on it, and then it [f6b] sued to get the money back. [ct] The court didn't look at the engine alone. It looked at [ti3] the whole plane. [c1] After a shop visit, the plane wasn't [c1b] worth much more. [c2] And it wouldn't [c2b] last much longer. [c3] The work [c3b] only kept it running, so it was a repair. [c4] FedEx won in 2003, and [c4b] won again on appeal. [wd] So even a repair can cost a million dollars. Ask [ti4] what the work did, and not what it cost. Take the heating in a building. [x1] If you put a new fan in the old system, you've kept it working. [x1b] Deduct it. [x2] If you put in a whole new system, you've restored a big part of the building, so you [x2b] capitalize it. [x3] And if it's a bigger one, to heat a new part of the building, that's better than before. You [x3b] capitalize that, too.

## Small things that get used up (supplies)

```screen
# Supplies need to pass only __@ti1* one test__
big @s0 The rule for __@s0b* materials and supplies__
cards h=230
- @s1 ![coins] Cheap ;; The item costs // __@s1b* $200 or less__
- @s2 ![calendar] Short-lived ;; It lasts // __@s2b* 12 months or less__
text @s3 Then it is deducted in the year that __@s3b it gets used__
--- @tr
# Polar Inc. tests __@ti2 three items__
cards h=250
- @t1 ![ladder] A ladder ;; $160, lasts 10 years // __@t1b* Deduct it__
- @t2 ![conveyor] Conveyor belts ;; $340, last 9 months // __@t2b* Deduct them__
- @t3 ![tool-cabinet] A tool cabinet ;; $600, lasts 10 years // __@t3b=yellow Fails both tests__
```

Now for the things inside. If Polar had to capitalize every ladder, it'd be keeping track of them for years. [s0] So there's a rule for [s0b] materials and supplies, and an item has to pass [ti1] only one test. [s1] Either it costs [s1b] $200 or less, [s2] or it lasts [s2b] 12 months or less. [s3] If it passes, you deduct it in the year [s3b] that it gets used. [tr] Let's try [ti2] three things that Polar bought and used this year. [t1] The ladder will last ten years, but it only cost $160. So Polar can [t1b] deduct it. [t2] The belts for its conveyor cost $340, but they wear out in nine months, [t2b] so it can deduct those, too. [t3] The tool cabinet cost $600, and it'll last ten years. It [t3b] fails both tests. But there's still a way to deduct it.

## The safe harbor (safe)

```screen
# The other way is __@ti1 a safe harbor__
[left 38]
image tax-return 1:1 w=460
[right]
big @h1 The __@h1b* de minimis safe harbor__
list plain
- @h2 Polar Inc. chooses it on its return, // __@h2b every year__
- @h3 It deducts the same items __@h3b in its own books__
- @h4 It had that policy __@h4b on the first day__ // of the year
--- @lm
# The limit depends on __@ti2 the audit__
buckets h=230
- @l1 ![report] Audited statements
  - @l2 Up to __@l2b* $5,000__ for each item
  - @l3 The policy has to be __@l3b in writing__
- @l4 ![receipts] No audited statements
  - @l5 Up to __@l5b* $2,500__ for each item
small @l1 The exam says "applicable financial statement". Audited statements are one.
--- @pl
# Polar Inc. has __@ti3 audited statements__
table Limit: $5,000 for each item | Each | Deducted
- @m1 The tool cabinet | $600 | ((@m1b=black $600))
- @m2 Eight shelf units | 1,900 | ((@m2b=black 15,200))
- @m3 Three copiers | 4,100 | ((@m3b=black 12,300))
- (total) @m4 Together | | ((@m4b $28,100))
text @m5 Test __@m5b* each item__, never the total
```

[ti1] It's a safe harbor, which is a rule that keeps you safe if you follow it exactly. [h1] This one's called [h1b] the de minimis safe harbor. De minimis means too small to matter. It has three conditions. [h2] Polar has to choose it on its tax return, [h2b] every year. [h3] It has to deduct the same items [h3b] in its own books. [h4] And that has to have been its policy [h4b] from the first day of the year. [lm] How big can an item be? That depends on [ti2] the audit. [l1] If a company has audited financial statements, [l2] the limit is [l2b] $5,000 for each item, [l3] and the policy has to be [l3b] in writing. [l4] If it doesn't, [l5] the limit is [l5b] $2,500. [pl] Polar's statements [ti3] are audited, so it can go up to $5,000. [m1] The tool cabinet is fine, at [m1b] $600. [m2] It also bought eight shelf units for $1,900 each. That's [m2b] $15,200. [m3] And it bought three copiers for $4,100 each, [m3b] $12,300. [m4] So it deducts all of it, [m4b] $28,100. Isn't that way over the limit? No. [m5] You test [m5b] each item, and never the total.

## What if an item is over the limit? (ceil)

```screen
# Grizzly Inc. has __@ti1=yellow no audited statements__
table Limit: $2,500 for each item | Each | Deduct | Capitalize
- @n1 Eight shelf units | $1,900 | ((@n1b=black $15,200)) |
- @n2 Three copiers | 4,100 | ((@n2b=yellow 0)) | ((@n2c=black $12,300))
--- @cl
# Can it deduct __@ti2 part of a copier__?
stack @k0 max=4100 One copier: $4,100
- @k1 (hatch) 2500 $2,500 ;; __@k1b=yellow Not allowed, either__
- @k2 gray 1600 $1,600 ;; Over the limit
stack @k3 max=4100 What the rule says
- @k3 dark 4100 $4,100 ;; __@k3b Capitalize all of it__
text @k4 The limit is __@k4b* a ceiling__, not an allowance
--- @sm
# The same order, __@ti3 two deductions__
columns h=430 $
- @u1 Grizzly Inc.: no audit | ((@u1b=black 15200))
- @u2 green Polar Inc.: an audit | ((@u2b 27500))
small Eight shelf units at $1,900 and three copiers at $4,100
```

Now give the same order to Grizzly Inc., which has [ti1] no audited statements. Its limit is $2,500. [n1] The shelves are under that, so Grizzly deducts [n1b] $15,200. [n2] But a copier costs $4,100, which is over the limit. So for the copiers, it deducts [n2b] nothing, and capitalizes [n2c] $12,300. [cl] Here's the trap. [ti2] Could Grizzly deduct part of each copier? [k0] You might think [k1] that the first $2,500 is allowed, [k2] and only the last $1,600 isn't. But the answer's [k1b] no. [k3] When an item goes over the limit, Grizzly has to [k3b] capitalize all of it, the whole $4,100. [k4] The limit is [k4b] a ceiling, and not an allowance. An item fits under it, or it doesn't. [sm] So the same shelves and copiers give you [ti3] two different answers. [u1] With no audit, Grizzly deducts [u1b] $15,200. [u2] With one, Polar deducts [u2b] $27,500.

## Fees for a loan (loans)

```screen
# Polar Inc. borrows for __@ti1 five years__
[left 38]
image bank 1:1 w=470
[right]
doc What the loan cost ;; April 1, 2026
- @b1 Points, a fee paid up front | ((@b1b=black $6,000))
- @b2 Commitment fee | ((@b2b=black 2,500))
- @b3 The lawyer for the loan papers | ((@b3b=black 3,500))
- (total) @b4 Loan costs | ((@b4b $12,000))
--- @wh
# Loan costs belong to __@ti2* the loan__
buckets h=200
- @w1 ![contract] A lawyer for the loan
  - @w2 Spread over __@w2b* the loan__
- @w3 ![warehouse] A lawyer for buying a building
  - @w4 Part of the basis of __@w4b* the building__
--- @mo
# So spread them over __@ti3 60 months__
eq @o1 $12,000 ÷ 60 months | @o1+0.8 = ((@o1b=black $200 a month))
blocks 12 ;; January 2026 | December 2026
- @o2 gray 3
- @o3 green 9
eq @o4 $200 × 9 months | @o4+0.8 = ((@o4b $1,800 in 2026))
--- @ep
# What if it pays off the loan __@ti4 early__?
timeline pad=0 0..24
- @e0 year gray 0..12 2026
- @e0 year gray 12..24 2027
- @e1 span green 3..12 9 months: $1,800
- @e2 span green 12..21 9 months: $1,800
- @e3 21 ^ w=380 __@e3b September 30, 2027__ ;; The loan is paid off
eq @e4 $12,000 - $3,600 | @e4+0.8 = ((@e4b=black $8,400)) not yet deducted
text @e6 No loan is left, so __@e6b* all of it comes off now__
eq @e5 In 2027: $1,800 + $8,400 | @e5+0.8 = ((@e5b $10,200))
```

To pay for the work, [ti1] Polar takes out a five-year loan on April 1. Borrowing isn't free, even before the interest. [b1] The bank charges points, which is a fee that you pay up front, and that's [b1b] $6,000. [b2] There's a commitment fee, for promising the money, [b2b] $2,500. [b3] And a lawyer writes the loan papers, for [b3b] $3,500. [b4] Altogether, it's [b4b] $12,000. [wh] You can't deduct that right away, and it isn't part of the warehouse, either. It belongs to [ti2] the loan. [w1] Watch this with lawyers. When a lawyer works on a loan, [w2] you spread the fee over [w2b] the loan. [w3] When a lawyer helps you buy a building, [w4] the fee is part of the basis of [w4b] the building. [mo] So Polar spreads the $12,000 over [ti3] five years, or 60 months. [o1] That's [o1b] $200 a month. [o2] In 2026, there was no loan from January to March. [o3] That leaves nine months, [o4] so Polar deducts [o4b] $1,800. [ep] And what if it pays off the loan [ti4] early? [e0] [e1] It has deducted nine months in 2026, [e2] and nine more in 2027, [e3] when it pays everything back on [e3b] September 30. [e4] That leaves [e4b] $8,400 that it hasn't deducted yet. [e6] With no loan left, there's nothing to spread it over. So [e6b] all of it comes off right then. [e5] In 2027, that makes [e5b] $10,200.

## Polar's whole year (year)

```screen
# Now add up __@ti1 2026__
table | Paid | Deducted now
- @y1 New roof, loading dock, and store | $100,000 | ((@y1b=yellow $0))
- @y2 Patch and paint | 7,700 | ((@y2b=black 7,700))
- @y3 Ladder and belts | 500 | ((@y3b=black 500))
- @y4 Tool cabinet, shelves, and copiers | 28,100 | ((@y4b=black 28,100))
- @y5 Loan costs | 12,000 | ((@y5b=black 1,800))
- (total) @y6 Polar Inc. | ((@y6b=black $148,300)) | ((@y6c $38,100))
--- @rs
# Where did __@ti2 the other $110,200__ go?
buckets h=230
- @z1 ![warehouse] The warehouse
  - @z2 __@z2b* $100,000__ joined its basis
  - @z3 __@z3b Depreciation__ starts this year
- @z4 ![bank] The loan
  - @z5 __@z5b* $10,200__ is still waiting
  - @z6 It comes off __@z6b $200 a month__
```

Let's add up [ti1] Polar's year. [y1] The roof, the dock, and the store are improvements, so [y1b] nothing comes off right away. [y2] The patch and the paint are repairs, [y2b] $7,700. [y3] The ladder and the belts are supplies, [y3b] $500. [y4] The cabinet, the shelves, and the copiers fit in the safe harbor, [y4b] $28,100. [y5] And for the loan, it's nine months, [y5b] $1,800. [y6] So Polar paid [y6b] $148,300, and it deducts [y6c] $38,100. [rs] The other [ti2] $110,200 isn't lost. [z1] [z2] $100,000 of it is [z2b] in the basis of the warehouse. [z3] That comes off as [z3b] depreciation, a little every year, starting in 2026. [z4] [z5] And [z5b] $10,200 is waiting with the loan. [z6] It comes off [z6b] $200 a month, or all at once if Polar pays the bank back early.

## Six rules to keep (recap)

```screen
# __@ti1 Now__, or over the years?
recap
- @g1 :hammer: Improvement | Better, restored, or a new use: __@g1b* capitalize__
- @g2 :wrench: Repair | Only keeps it working: __@g2b* deduct__
- @g3 :package: Supplies | __@g3b* $200 or less__, or 12 months or less
- @g4 :shield-check: Safe harbor | __@g4b* $5,000 an item__ with an audit, or $2,500
- @g5 :ban: Over the limit | __@g5b=yellow* Capitalize all__ of the item
- @g6 :landmark: Loan costs | Over the loan, and __@g6b* the rest at payoff__
```

So here's how to decide. [ti1] [g1] If the work made something better, restored a big part, or gave it a new use, you [g1b] capitalize it. [g2] If it only kept it working, you [g2b] deduct it. [g3] Supplies come off if they cost [g3b] $200 or less, or last 12 months or less. [g4] The safe harbor goes up to [g4b] $5,000 an item with an audit, and $2,500 without one. [g5] If an item is over the limit, [g5b] capitalize all of it. [g6] And loan costs are spread over the loan, with [g6b] the rest deducted when it's paid off.

## Where to go next (outro)

[links] The next time you see a bill, ask what the money did. Did it keep something working, make it better, or pay for a loan? [next] Polar's new roof still has to come off its taxes somehow. In the next video, we'll see how. It's about {MACRS|makers}, the tax law's system for depreciation.
