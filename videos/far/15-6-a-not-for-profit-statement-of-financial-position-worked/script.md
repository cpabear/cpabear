---
number: 15.6
title: A not-for-profit statement of // financial position, worked
subtitle: Eight mistakes, and three questions that find them
bear: checklist
voice: Gillian
spoken: shine
links: Not-for-Profit Statement of Financial Position: the chapter, practice questions, and simulations
---

## The balance sheet of a not-for-profit (hook)

```screen
# A statement of financial position __@ti1 is a balance sheet__
cards h=230
- @h1 ![safe] __@h1+0.3 What it has__ ;; Its assets
- @h2 ![bills] __@h2+0.3 What it owes__ ;; Its liabilities
- @h3 ![donation-jar] __@h3+0.3 What is left__ ;; Its net assets
text @h4 Net assets come in two classes, because // __@h4b* donors can limit__ what their money is for
--- @ya
# Yale has a lot, and __@ti2 can spend much less__
[left 34]
image university 1:1 w=400
text @y4 An endowment is __@y4b invested, to last__
[right]
columns h=300 $
- (legend) gray Billions of dollars, June 30, 2026
- @y1 Assets | ((@y1b=black 69.5))
- @y2 Endowment | ((@y2b=black 53.3))
- @y3 For the next year's // general expenses | ((@y3b 4.7))
small Rounded, from Yale University's audited statements, year ended June 30, 2026
```

A not-for-profit's balance sheet is called a statement of [ti1] financial position. It shows [h1] what the organization has, [h2] what it owes, and [h3] what's left, which is called its net assets. [h4] And net assets come in two classes, because [h4b] donors can limit what their money is for. [ya] On June 30, 2026, Yale University had [y1] [y1b] $69.5 billion of assets. [y2] But [y2b] $53.3 billion of that was its endowment, [y4] which is money that's [y4b] invested, to last. [y3] For its general expenses in the next year, Yale says that it could use [y3b] $4.7 billion. That's [ti2] a lot less. [title] In this video, we'll take [trial] a set of books with eight mistakes in it. We'll fix [pledge worth] the amounts that are wrong, [early] the cash that isn't revenue yet, and [classes] the money in the wrong class. Then we'll [total] add it all up, [finished] prepare the statement, and look at [endow] endowments that end, or lose value.

## The books, and eight documents (trial)

```screen
# Panda Nature Center is __@ti1 a small not-for-profit__
[left 38]
image nature-center 1:1 w=500
[right]
list plain
- @p1 Visitors come for __@p1b the ducks and the trails__
- @p2 The bookkeeper has finished // __@p2b the books for Year 1__
--- @tb
# Debits equal credits: __@t5 $1,490,000__
table tight December 31, Year 1 | Debit | Credit
- @t1 Cash | $350,000 |
- @t1b __@t1b+0.3 Pledge receivable__ | 140,000 |
- @t1c Investments | 400,000 |
- @t1d Land, buildings, and equipment, net | 600,000 |
- @t2 Accounts payable and note payable | | ((@t2b=black $280,000))
- @t3 Net assets __@t3b without donor restrictions__ | | 900,000
- @t4 Net assets __@t4b with donor restrictions__ | | 310,000
- (total) @t5 Total | $1,490,000 | $1,490,000
--- @bal
# It balances, and __@ti2=yellow it is wrong__
[left 38]
image level-but-wrong 1:1 w=500
[right]
big A trial balance cannot show
list plain
- @b1 An amount in __@b1b=yellow* the wrong account__
- @b2 Something that __@b2b=yellow* nobody recorded__
--- @docs
# Eight documents, and __@ti3 three questions__
buckets h=150
- @g1 ![calculator-tape] __@g1+0.4 Is it the right amount?__
  - @g1a A pledge
  - @g1b A broker's statement
  - @g1c A deed for some land
- @g2 ![hourglass] __@g2+0.4 Is it revenue yet?__
  - @g2a A grant letter
  - @g2b A list of members
- @g3 ![signpost] __@g3+0.4 Is it the right class?__
  - @g3a An endowment gift
  - @g3b A bill for a truck
  - @g3c A vote of the board
```

Panda Nature Center is [ti1] a small not-for-profit. [p1] Families come to see [p1b] its ducks and walk its trails. [p2] Its bookkeeper has finished [p2b] the books for Year 1. [tb] To keep it short, the year's revenue and expenses are already in net assets. [t1] There's cash. There's [t1b] a pledge, which is a donor's promise to give, [t1c] then investments, [t1d] and property. [t2] The center owes [t2b] $280,000. [t3] Its net assets are $900,000 [t3b] without donor restrictions, [t4] and $310,000 [t4b] with them. [t5] So the two sides are equal. [bal] But that doesn't make them [ti2] right. A trial balance can't show you [b1] an amount in [b1b] the wrong account, [b2] or something that [b2b] nobody recorded. [docs] So we open the year-end file. It has eight documents, each one shows a mistake, and we'll ask [ti3] three questions. [g1] Is it the right amount? We'll ask that about [g1a] a pledge, [g1b] a broker's statement, [g1c] and a deed for some land. [g2] Is it revenue yet? That's for [g2a] a grant letter, [g2b] and a list of members. [g3] And is it in the right class of net assets? We'll check [g3a] a gift to the endowment, [g3b] a bill for a truck, [g3c] and a vote of the board.

## A pledge that pays in two years (pledge)

```screen
# A pledge for __@ti1 a butterfly house__
[left 38]
image butterfly-house 1:1 w=500
[right]
doc The pledge
- @p1 The donor will give | $140,000
- @p2 (hl@p2+0.4) Payable | In two years
text @p3 In the books: __@p3b=yellow* $140,000__
--- @w0
# It is worth __@ti2 $100,000 today__
stack max=140 The $140,000 pledge, __@w2b in two years__
- @w4 green 100 __@w4+0.6* $100,000__ ;; Today's value
- @w5 gray 21 $21,000 ;; Discount
- @w1 dark 19 $19,000 ;; Not expected
eq @w1b $140,000 - $19,000 | @w2 = $121,000
eq @w3 __@w3+0.3 At 10%__: $121,000 ÷ 1.1 ÷ 1.1 | @w4 = $100,000
text @w6 First __@w6b what will not come__, and then __@w7 the discount__
--- @je
# The fix takes __@ti3 $40,000__ out of revenue
journal December 31, Year 1
- @j1 Dr __@j1+0.3 Contributions with donor restrictions__ | 40,000
- @j2 Cr __@j2+0.3 Allowance for uncollectible pledges__ | 19,000
- @j3 Cr __@j3+0.3 Discount on pledges receivable__ | 21,000
text @n1 Each year, some of the discount // becomes __@n1b* contribution revenue__, not interest
```

First, [p1] a donor has promised $140,000 for [ti1] a butterfly house, [p2] to be paid in two years. There are no conditions, so it's revenue now. But the bookkeeper [p3] recorded [p3b] all $140,000. [w0] That's too much, for two reasons. [w1] The center doesn't expect to collect $19,000 of it. [w1b] Take that off, [w2] and $121,000 is left. Then, money that comes [w2b] in two years is worth less than money today. [w3] At a rate of 10%, divide by 1.1 for each year, [w4] and it's worth [ti2] $100,000 now. [w5] The difference is a discount of $21,000. [w6] Keep that order. Take off [w6b] what won't come, [w7] and then discount the rest. [je] [j1] So debit contributions with donor restrictions, because that revenue was [ti3] $40,000 too high. The class was right, since the gift is for a butterfly house. [j2] Credit an allowance, [j3] and credit a discount. Both of them bring down the receivable. [n1] Over the two years, the discount turns into revenue. That's [n1b] more contribution revenue, though, not interest.

## Investments, and free land (worth)

```screen
# Investments go __@ti1 at fair value__
[left 38]
image share-price 1:1 w=460
[right]
table The broker's statement |
- @i1 In the books, at cost | $400,000
- @i2 Fair value at year-end | ((@i2b $430,000))
text @i3 No donor restricted them
--- @ie
# The gain is in __@i6* the statement of activities__
journal December 31, Year 1
- @i4 Dr __@i4+0.3 Investments__ | 30,000
- @i5 Cr __@i5+0.3 Investment return__ | 30,000
text @i7 A not-for-profit has __@i7b=yellow* no other comprehensive income__
--- @ld
# A neighbor gave land, and __@ti2=yellow nobody recorded it__
[left 38]
image forest-lot 1:1 w=480
[right]
table The deed |
- @l1 In the books | $0
- @l2 Fair value, from an appraiser | ((@l2b $80,000))
text @l0 A gift with __@l0b no conditions__, // and __@l0c no restrictions__
--- @le
# A gift of land is revenue, __@ti3 like cash__
journal October, Year 1
- @l3 Dr __@l3+0.3 Land__ | 80,000
- @l4 Cr __@l4+0.3 Contributions of nonfinancial assets__ | 80,000
text @l5 In the statement of activities, // __@l5b* a line of its own__
```

Next is the broker's statement. [i1] The books have the investments at cost, $400,000. [i2] They're stocks and bonds, though, and a not-for-profit reports those [ti1] at fair value. That's [i2b] $430,000. [i3] And no donor restricted them. [ie] [i4] So debit investments for $30,000, [i5] and credit investment return, without donor restrictions. [i7] There's [i7b] no other comprehensive income here, even for bonds, so the gain goes [i6] in the statement of activities. [ld] Then there's a deed. [l0] In October, a neighbor gave the center some land, with [l0b] no conditions, and [l0c] no restrictions. [l1] But [ti2] nobody recorded it. [l2] An appraiser says it was worth [l2b] $80,000. [le] So [l3] debit land, [l4] and credit contributions of nonfinancial assets. It's revenue, [ti3] like a gift of cash. [l5] But gifts of things get [l5b] a line of their own, so that a reader can see how much of the revenue wasn't money.

## Cash that is not revenue yet (early)

```screen
# A grant with __@ti1 a condition__
[left 38]
image foundation-grant 1:1 w=480
[right]
doc Grant letter
- @g1 Paid in advance | __@g1b $40,000__
- @g2 If accredited by June 30 | Keep it
- @g3 If not | Send it back
list
- (v@c1) @c1 __@c1+0.3 A barrier__ to get past
- (v@c2) @c2 __@c2+0.3 A right of return__
--- @ge
# Until then, the cash is __@ti2* a liability__
journal December 31, Year 1
- @ge1 Dr __@ge1+0.3 Contributions without donor restrictions__ | 40,000
- @ge2 Cr __@ge2+0.3 Refundable advance__ | 40,000
text @ge3 Accredited in Year 2? // __@ge3b Then it becomes revenue__
--- @du
# The members paid __@ti3 for next year__
[left 38]
image members-gate 1:1 w=480
[right]
table Dues, December |
- @d1 Paid for Year 2 | $20,000
- @d3 Admission, and a magazine | __@d3b About $20,000__
text @d4 So the dues are __@d4b* an exchange__, not a gift
--- @de
# The center has not __@ti4 earned the dues yet__
journal December 31, Year 1
- @de1 Dr __@de1+0.3 Membership dues revenue__ | 20,000
- @de2 Cr __@de2+0.3 Dues received in advance__ | 20,000
text @de3 Paying __@de3b more than it is worth__? // The extra is a contribution
```

The second question is whether it's revenue yet. [g1] A foundation sent [g1b] $40,000 for general costs, and the bookkeeper recorded a contribution. But read [ti1] the letter. [g2] The center keeps the money only if it's accredited, which means approved by an outside group, by June 30 of Year 2. [g3] If it isn't, the money goes back. [c1] That's a barrier, [c2] and a right of return, so the grant is conditional. [ge] The center has the cash, but it can't call it revenue. [ge1] So debit the revenue, to take it out, [ge2] and credit a refundable advance. That's [ti2] a liability. [ge3] If the center gets accredited in Year 2, [ge3b] it becomes revenue then. [du] The list of members has the same problem. [d1] In December, they paid $20,000 of dues [ti3] for Year 2. [d3] For that, they'll get admission and a magazine, [d3b] worth about what they paid. [d4] So this is [d4b] an exchange, like any sale, [de] and the center hasn't [ti4] earned it yet. [de1] Debit the revenue, [de2] and credit dues received in advance, which is another liability. [de3] If members pay [de3b] much more than the benefits are worth, the extra is a contribution.

## A restriction comes from a donor (classes)

```screen
# An endowment gift is __@ti1 with donor restrictions__
[left 38]
image coin-sprout 1:1 w=470
[right]
big @e1 A family gave __@e1b $150,000 in cash__
list plain
- @e2 Invest it __@e2b forever__
- @e3 Spend only __@e3b what it earns__
--- @ef
# The bookkeeper put it __@e4=yellow in the wrong class__
table The family's $150,000 | In the books | Corrected
- @e6 Its net assets | Without // donor restrictions | __@e6b* With // donor restrictions__
- @e5 The cash itself | With all the // other cash | __@e5b* On a line // of its own__
--- @tr
# The truck __@ti2 ends a restriction__
[left 38]
image nature-truck 1:1 w=500
[right]
table The truck |
- @r1 A donor's gift, to buy one | $50,000
- @r2 What the truck cost | ((@r2b=black $60,000))
- @r3 Released, now that it is in use | ((@r3b $50,000))
text @r4 The other $10,000 __@r4b=yellow was never restricted__
--- @rj
# A release moves money __@ti5 from one class to the other__
journal May, Year 1
- @r5 Dr __@r5+0.3 Net assets with donor restrictions__ | 50,000
- @r6 Cr __@r6+0.3 Net assets without donor restrictions__ | 50,000
text @r7 __@r7b No asset or liability__ changes, // and there is __@r7c no new revenue__
--- @bo
# A vote of the board is __@ti3=yellow not a restriction__
[left 38]
image board 1:1 w=500
[right]
big @b1 The board saved $75,000 // __@b1b for more land__
list plain
- @b2 It can __@b2b change its mind__
- @b3 So it stays __@b3b* without donor restrictions__
--- @yb
# At Yale, __@ti4 the board chose__ some of the endowment
stack max=53.3 Yale's endowment: __@y0 $53.3 billion__
- @y5 gray 43.2 __@y5b $43.2 billion__ ;; Donors restricted it
- @y6 green 10.1 __@y6b* $10.1 billion__ ;; Yale's board chose it
text @y7 Nearly all of the board's part // is __@y7b without donor restrictions__
small Rounded, from Yale University's audited statements, June 30, 2026
```

The third question is the class, and a restriction has to come from a donor, not from the center itself. [e1] A family gave [e1b] $150,000 in cash. The center has to invest it [e2] [e2b] forever, [e3] and can spend only [e3b] what it earns. So that's a permanent endowment, and its class is [ti1] with donor restrictions. [ef] The bookkeeper put it [e4] in the wrong class. [e6] The $150,000 has to come out of net assets without donor restrictions, and [e6b] go into the class with them. [e5] The cash was in with all the other cash. But the center can't spend it, so it gets [e5b] a line of its own. [tr] Next, the truck. [r1] A donor once gave $50,000 to buy one. In May, the center bought a truck [r2] for [r2b] $60,000, and put it to work. That's what the donor wanted, so [ti2] the restriction ends, [r3] and the center releases [r3b] $50,000. The bookkeeper missed that. [r4] Release only the gift, because the other $10,000 [r4b] was never restricted. [rj] [r5] Debit net assets with donor restrictions, [r6] and credit net assets without them. That [ti5] moves the money across. [r7] But [r7b] no asset or liability changes, and there's [r7c] no new revenue, because the gift was revenue when it came in. [bo] Last, the board. [b1] It voted to save $75,000 [b1b] to buy more land, and the bookkeeper called that restricted. It's [ti3] not. [b2] The board can [b2b] change its mind next month, [b3] so move it back to [b3b] the class without donor restrictions. [yb] You can see that rule at Yale, in its [y0] $53.3 billion endowment. [y5] Donors restricted [y5b] $43.2 billion of its endowment. [y6] The other [y6b] $10.1 billion is there because [ti4] the board chose to put it there, [y7] and nearly all of that is reported [y7b] without donor restrictions.

## Add up all eight (total)

```screen
# The first five __@ti1 change the total__
table | Without donor // restrictions | With donor // restrictions | Total
- @r0 In the books | $900,000 | $310,000 | $1,210,000
- @r1 Pledge | | (40,000) | (40,000)
- @r2 Investments | 30,000 | | 30,000
- @r3 Land | 80,000 | | 80,000
- @r4 Grant | (40,000) | | (40,000)
- @r5 Dues | (20,000) | | (20,000)
- (total) @s1 So far | $950,000 | $270,000 | ((@s1b $1,220,000))
--- @three
# The last three __@ti2 do not__
table | Without donor // restrictions | With donor // restrictions | Total
- @three So far | $950,000 | $270,000 | $1,220,000
- @r6 Endowment gift | (150,000) | 150,000 | __@z+0.1 0__
- @r7 Truck | 50,000 | (50,000) | __@z+0.7 0__
- @r8 Board's savings | 75,000 | (75,000) | __@z+1.3 0__
- (total) @r9 Corrected | ((@r9b $925,000)) | ((@r9c $295,000)) | ((@r9d $1,220,000))
```

Now add them up. [r0] The books started with $900,000, and $310,000. [r1] The pledge takes $40,000 out of the second column. [r2] The gain on investments [r3] and the land go into the first, [r4] and the grant [r5] and the dues come out of it. [ti1] Each of those changed an asset or a liability, so it changed the total too. [s1] It's [s1b] $1,220,000 so far. [three] Now the last three. [r6] The endowment gift moves one way, [r7] and the truck's release [r8] and the board's savings move the other. [z] In the total column, each one is zero. Moving money between the classes [ti2] doesn't change the total. [r9] So the center ends with [r9b] $925,000 without donor restrictions, [r9c] and $295,000 with them. That's still [r9d] $1,220,000.

## The finished statement (finished)

```screen
# The center has __@a6b $1,560,000 of assets__
statement Panda Nature Center ;; Statement of financial position | Year 1
- @a1 Cash | $200,000
- @a2 Pledge receivable, __@a2+0.3 net__ | 100,000
- @a3 Investments, __@a3+0.3 at fair value__ | 430,000
- @a4 __@a4+0.3* Cash restricted for endowment__ | 150,000
- @a5 Land, buildings, and equipment, net | 680,000
- (total) @a6 Total assets | $1,560,000
--- @ln
# On the other side, it __@tl owes $340,000__
statement Panda Nature Center ;; Statement of financial position | Year 1
- @l1 Accounts payable and note payable | $280,000
- @l2 __@l2+0.3 Dues received in advance__ | 20,000
- @l3 __@l3+0.3 Refundable advance__ | 40,000
- (total) @l4 Total liabilities | $340,000
--- @n0
# Its net assets are __@nt2 $1,220,000__
statement Panda Nature Center ;; Statement of financial position | Year 1
- Total liabilities | $340,000
- @n1 Net assets __@n1b without donor restrictions__ | 925,000
- @n2 Net assets with donor restrictions | 295,000
- (total) @nt Total net assets | $1,220,000
- (double) @n3 Total liabilities and net assets | $1,560,000
--- @nr
# The notes say __@ti4 what donors limited__
stack max=295 With donor restrictions: $295,000
- @d1 dark 150 __@d1+0.4 $150,000__ ;; The endowment
- @d2 gray 100 __@d2+0.4 $100,000__ ;; The pledge
- @d3 gray 45 __@d3+0.4 $45,000__ ;; Other gifts
text @d4 The endowment is __@d4b kept forever__, // and the pledge comes __@d5 in two years__
--- @lq
# How much can it use for __@ti3 general expenses__?
bridge h=300 $
- @q1 (start) Financial // assets | 880000
- @q2 Limited // by donors | -295000
- @q3 Saved by // the board | -75000
- @q4 (total) Available // within a year | ((@q4+0.6* 510000))
text @q5 Land, buildings, and equipment // are __@q5+0.3=yellow not financial assets__
```

Here's the finished statement. [a1] Cash is $200,000. [a2] The pledge is net, [a3] and the investments are at fair value. [a4] The endowment's cash is on its own line, [a5] and property has the new land in it. [a6] That's [a6b] $1,560,000. [ln] [l1] On the other side is what the center owes: $280,000 of bills and a note, [l2] the $20,000 of dues that came early, [l3] and the $40,000 that it may have to give back. [l4] That's [tl] $340,000 of liabilities. [n0] Under them are the net assets. [n1] The ones without donor restrictions [n1b] include the money that the board saved. [n2] Then come the ones with them. [nt] The statement has to show their total, too, [nt2] $1,220,000. [n3] And the two sides agree. [nr] The notes tell you [ti4] what donors limited: [d1] $150,000 for the endowment, [d2] $100,000 for the pledge, [d3] and $45,000 of other gifts, which the books already had right. [d4] The endowment is [d4b] kept forever, and the pledge won't be paid [d5] for two years. [lq] Another note says how much the center can use for [ti3] its general expenses within a year. [q1] It starts with $880,000 of financial assets, [q5] so there's no land or building. [q2] Take out what donors limited, [q3] and what the board saved, [q4] and $510,000 is left.

## Endowments that end, or lose value (endow)

```screen
# A term endowment __@ti1 has an end__
timeline 0..12 pad=0
- @x1 1 January 1, Year 1 ;; A gift of $100,000
- @x3 11 January 1, Year 6 ;; $100,000 is released
- @x2 span green 1..11 Invested for five years
list plain
- @x2b During the term: __@x2c with donor restrictions__
- @x4 After it: spend it, __@x4b* unless the donor named a purpose__
--- @uw
# An endowment can be __@ti2 underwater__
[left 38]
image below-the-line 1:1 w=500
[right]
table A permanent endowment |
- @u1 The original gift | $1,000,000
- @u2 Its fair value now | ((@u2b=black $920,000))
- (total) @u3 Unrealized loss | __@u3b $80,000__
--- @ul
# The loss stays __@ti3 with donor restrictions__
journal Bruin Community Foundation
- @u4 Dr __@u4+0.3 Unrealized loss on endowment investments__ | 80,000
- @u5 Cr __@u5+0.3 Investment in endowment__ | 80,000
text @u6 In the notes: __@u6b the fair value__, __@u6c the original gifts__, // __@u6d the shortfall__, and the board's __@u6e spending policy__
```

Not every endowment lasts forever. [x1] Say that a donor gives Bruin Community Foundation $100,000, [x2] to be invested for five years. That's [ti1] a term endowment. [x2b] For five years, it's [x2c] with donor restrictions. [x3] Then the term ends, and the $100,000 is released. [x4] Bruin can spend it on anything, [x4b] unless the donor named a purpose. [uw] And an endowment can lose value. [u1] A donor gave Bruin $1,000,000 to keep forever, [u2] and after the market fell, it's worth [u2b] $920,000. When the value's below the original gift, it's called [ti2] underwater. [u3] Here, it's [u3b] $80,000 below. [ul] [u4] So debit an unrealized loss, [u5] and credit the investment. That loss is in the class [ti3] with donor restrictions, and the endowment stays there too. [u6] The notes give [u6b] the fair value, [u6c] the original gifts, [u6d] how far below it is, and [u6e] the board's policy on spending.

## What each document tells you (recap)

```screen
# What each document __@ti1 tells you__
recap
- @r1 :calendar-clock: Pledge over years | @r1b __@r1b+0.2* Expected cash__, then today's value
- @r2 :trending-up: Investments, donated land | @r2b __@r2b+0.2* Fair value__
- @r3 :undo-2: Condition not met, or dues paid early | @r3b __@r3b+0.2* A liability__
- @r4 :sprout: Endowment gift | @r4b __@r4b+0.2* With donor restrictions__, cash apart
- @r5 :truck: Asset put to use | @r5b Release __@r5b+0.2* only the gift__
- @r6 :vote: Vote of the board | @r6b __@r6b+0.2 Without donor restrictions__
```

So here's [ti1] what each document tells you. [r1] For a pledge over a few years, [r1b] take the cash you expect, and then its value today. [r2] Investments and donated land [r2b] go at fair value. [r3] If a condition isn't met, or the dues are for next year, [r3b] the cash is a liability. [r4] An endowment gift [r4b] is with donor restrictions, and its cash is kept apart. [r5] When the thing that a gift paid for is put to use, [r5b] release the gift, and nothing more. [r6] And what a board votes to save [r6b] stays without donor restrictions.

## Where to go next (outro)

[links] When you see a trial balance on the exam, don't trust it just because it balances. Check it against the documents. [next] In the next video, a donor gives money that can never be spent, and we'll see what the charity may do with what it earns.
