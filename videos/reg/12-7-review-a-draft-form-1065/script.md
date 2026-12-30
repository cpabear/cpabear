---
number: 12.7
title: Simulation: // review a draft Form 1065
subtitle: Hollowstone Surveying, one line at a time
bear: laptop
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Check the draft against the facts (hook)

```screen
# To review a return, __@ti1 check it against the facts__
[left 38]
image tax-return 1:1 w=480
[right]
big @a1 Form 1065 is a partnership's return
list plain
- @a2 Somebody drafts it
- @a3 You __@a3b* find what is wrong__, and fix it
text @a4 Each partner's own return // __@a4b copies from it__
--- @wn
# You __@ti2 fix nine numbers__ in this draft
[left 38]
image exhibits 1:1 w=500
[right]
big @w1 The software printed __@w1b three messages__
list plain
- @w2 They mention __@w2b two__ of the nine
- @w3 The other __@w3b=yellow* seven are up to you__
```

When a tax return is drafted, somebody has to review it. That means you [ti1] check it against the facts. [a1] Form 1065 is the return of a partnership. [a2] One person drafts it, [a3] and another one [a3b] finds what's wrong, and fixes it. [a4] And it matters more than once, because each partner's own return [a4b] copies from it. [wn] In this simulation, you [ti2] fix nine numbers in a draft. [w1] The software checked it, and printed [w1b] three messages. [w2] They mention [w2b] two of the nine. [w3] The other [w3b] seven are up to you. [title] In this video, we'll work the whole simulation. We'll see [view] what's on the screen, and start with [lorna] the software's warning. Then we'll move [health] a partner's insurance, clean up [page1] page 1, and see [total] what the total was hiding. After that comes [se] the self-employment line, and [hana] one partner's K-1. And at the end, we'll [messages] answer all three messages.

## What is on the screen (view)

```screen
# The client measures land, and __@ti4 you review its return__
[left 38]
image client-visit 1:1 w=460
[right]
big @cl Hollowstone Surveying LP
list plain
- @cl2 LP stands for __@cl2b limited partnership__
- @cl3 It is the return __@cl3b* for 2026__
--- @par
# It has __@ti1 three partners__
cards h=290
- @han ![hana] __@han+0.2 Hana Brekke__ ;; General partner. // 45%, and __@han2 works there__
- @ste ![stefan] __@ste+0.2 Stefan Vrabel__ ;; General partner. // 45%, and __@ste2 works there__
- @lor ![lorna] __@lor+0.2 Lorna Abernethy__ ;; __@lor3* Limited partner__. // 10%, and __@lor2 put in $100,000__
--- @shot
# There are __@ti2 three exhibits__ and nine answers
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,228,940,1018 ;; 1
- @colb (until@first) box 1314,1076,520,620 ;; 2
- @first box 1314,1076,520,86 ;; 2
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Your answers ;; The first one // __@firstb waits__
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @ex
# Ask __@ti3 two questions__ about each amount
cards h=230
- @e1 ![form] __@e1+0.2 The draft__ ;; What the preparer // did with it
- @e2 ![ledger] __@e2+0.2 The ledger__ ;; __@e2b* How much__ is it?
- @e3 ![contract] __@e3+0.2 The agreement__ ;; __@e3b* What__ is it, really?
```

The client is [cl] Hollowstone Surveying LP. It measures land. [cl2] LP stands for [cl2b] limited partnership. [cl3] Somebody drafted its return [cl3b] for 2026, and [ti4] you review it. [par] It has [ti1] three partners. [han] Hana Brekke is a general partner with 45%, and she [han2] works there full time. [ste] Stefan Vrabel also has 45%, and he [ste2] works full time, too. [lor] Lorna Abernethy is [lor3] a limited partner with 10%. She [lor2] put in $100,000, and she doesn't help run it. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] At the top are [ti2] three exhibits, [open] and each one opens beside the task. [colb] You type the correct amounts in this column. [first] The first one is the total of page 1. It depends on other lines, so [firstb] we'll come back to it. [ex] The exhibits go together. For each amount, ask [ti3] two questions. [e1] The draft shows what the preparer did with it. [e2] The ledger says [e2b] how much it is. [e3] And the partnership agreement says [e3b] what it really is.

## Start with the warning (lorna)

```screen
# The warning is about __@ti1 $6,000__
[left 38]
image lorna 1:1 w=500 | @n0 Lorna
[right]
big @n1 Distributions, on line 19a
list plain
- @n2 The draft has __@n2b=yellow $156,000__
- @n3 The ledger has __@n3b $150,000__
text @n4 The preparer wrote that Lorna's $6,000 // is "__@n4b=line a distribution of her capital__"
--- @ag
# What does __@ti4 the agreement__ say?
doc Partnership agreement ;; Hollowstone Surveying LP
- @ag1 Hana, for her services | __@ag1b $72,000 a year__
- @ag2 Stefan, for his services | __@ag2b $48,000 a year__
- @ag3 Hana's health insurance | __@ag3b $14,000 for 2026__
- @ag4 Lorna, on her $100,000 | __@ag4b* 6% a year__
text @ag5 Each one is owed __@ag5b* whether or not there is income__
--- @is
# So is it __@ti2 a distribution__?
buckets h=230
- @d1 ![coins] A distribution
  - @d2 The general partners // __@d2b decide__ when, // and how much
- @g1 ![cash] __@g1b* A guaranteed payment__
  - @g2 It is owed // __@g2b even with no income__
  - @g3 Lorna's is for the use // __@g3b* of her capital__
--- @la
# Two answers, and __@ti3 a third line moves__
table Schedule K | Draft | Correct
- @l1 Line 19a, distributions | __@l1a $156,000__ | ((@l1b $150,000))
- @l2 Line 4b, guaranteed payments for capital | __@l2a 0__ | ((@l2b 6,000))
text @l3 Page 1 deducts it, so // income __@l3b* goes down by $6,000__
```

Start with the software's warning, because it's about [ti1] $6,000, and that's an easy amount to find. [n1] It's on the line for distributions. [n2] The draft says [n2b] $156,000, [n3] and the ledger says [n3b] $150,000. [n0] The $6,000 went to Lorna. [n4] The preparer called it [n4b] a distribution of her capital, and added it in. [ag] But what does [ti4] the agreement say? It promises four things. [ag1] Hana gets [ag1b] $72,000 a year for her services. [ag2] Stefan gets [ag2b] $48,000 for his. [ag3] The partnership pays for [ag3b] Hana's health insurance. [ag4] And Lorna gets [ag4b] 6% a year on the $100,000 that she put in. That's our $6,000. [ag5] And each one is owed [ag5b] whether or not there's income. [is] So is Lorna's payment [ti2] a distribution? [d1] With a distribution, [d2] the general partners [d2b] decide when to pay it, and how much. [g1] [g1b] A guaranteed payment is different. [g2] It's owed [g2b] even with no income. So that's what this is, [g3] and it's for the use [g3b] of her capital. [la] That fixes two answers. [l1] Distributions go from [l1a] 156,000 [l1b] down to $150,000. [l2] And guaranteed payments for capital go from [l2a] zero [l2b] to $6,000. And [ti3] a third line moves, too. [l3] A guaranteed payment is a deduction on page 1, so the income [l3b] goes down by $6,000.

## Insurance on the wrong line (health)

```screen
# Hana's insurance is on __@ti1=yellow the wrong line__
[left 38]
image doctor 1:1 w=460
[right]
big @h1 The draft has $14,000 // in __@h1b employee benefits__
list plain
- @h2 Hana is __@h2b* a partner__, // and not an employee
- @h3 The agreement promises it // __@h3b whether or not there is income__
--- @hb
# So it is __@ti2 a guaranteed payment__, too
table Line 4a, guaranteed payments for services | Amount
- @s1 Hana's pay | __@s1a $72,000__
- @s2 Stefan's pay | __@s2a 48,000__
- @s3 Hana's health insurance | __@s3a* 14,000__
- (total) @s4 Correct (the draft had $120,000) | ((@s4a $134,000))
--- @hc
# Page 1 would __@ti3=yellow not show you this one__
table Page 1 | Draft | Correct
- @p1 Line 10, guaranteed payments | $120,000 | __@p1b $140,000__
- @p2 Line 19, employee benefits | 14,000 | __@p2b 0__
- (total) @p3 Both lines | $134,000 | $140,000
text @p4 The only change in the total is __@p4b* Lorna's $6,000__
```

The next one has no message. The partnership paid $14,000 for Hana's health insurance, and the draft has it on [ti1] the wrong line. [h1] It's in [h1b] employee benefits. [h2] But Hana's [h2b] a partner, and a partner isn't an employee. [h3] And the agreement promises to pay it [h3b] whether or not there's income. [hb] So it's [ti2] a guaranteed payment, too. This one's for her services. [s1] Hana's pay is [s1a] 72,000, [s2] and Stefan's is [s2a] 48,000. That's the $120,000 in the draft. [s3] Add [s3a] her insurance, [s4] and line 4a is [s4a] $134,000. [hc] Now look at page 1, because it [ti3] wouldn't show you this mistake. [p1] Line 10 goes up to [p1b] 140,000, with both kinds of guaranteed payments. [p2] Line 19 goes [p2b] down to zero. [p3] Together, the two lines hardly move. [p4] The only change is [p4b] Lorna's $6,000. The insurance was deducted, just in the wrong place.

## What does not belong on page 1 (page1)

```screen
# Two kinds of income on __@ti1=yellow the wrong page__
[left 38]
image shares 1:1 w=460
[right]
big @o1 Line 7, other income: $12,200
list plain
- @o2 Interest on savings: __@o2b $3,200__
- @o3 A gain on stock: __@o3b $9,000__
text @o4 Each partner's own return // __@o4b* taxes them in its own way__
--- @q
# Only __@ti2 $4,000__ of line 21 stays
stack @q0 max=19.5 Line 21 in the draft: $19,500
- @q1 green 4 __@q1b $4,000__ ;; Half of the // client meals
- @q2 gray 4 __@q2b=yellow $4,000__ ;; The other half
- @q3 gray 2.5 __@q3b=yellow $2,500__ ;; The fine
- @q4 gray 5 __@q4b=yellow $5,000__ ;; A gift // to charity
- @q5 gray 4 __@q5b=yellow $4,000__ ;; Loss on // a truck
--- @tr
# Why does __@ti3 the truck__ leave?
[left 38]
image survey-truck 1:1 w=500
[right]
list plain
- @t1 They used it in the business // for __@t1b four years__, and sold it at a loss
- @t2 That is __@t2b* a Section 1231 loss__, // on line 10 of Schedule K
- @t3 Each partner adds it to // __@t3b their own Section 1231 gains and losses__
--- @gif
# The partners __@ti5 share the gift__
[left 38]
image donation 1:1 w=460
[right]
big @gi1 A partnership __@gi1b=yellow does not deduct__ a gift
list plain
- @gi2 Hana and Stefan: __@gi2b $2,250__ each
- @gi3 Lorna: __@gi3b $500__
text @gi4 Each one deducts it // __@gi4b* on their own return__
--- @ka
# Which lines do __@ti4 we fill in__?
table Schedule K | Draft | Correct
- @k1 Line 13a, cash contributions | $0 | ((@k1b $5,000))
- @k2 Line 18c, nondeductible expenses | 0 | ((@k2b 6,500))
text @k3 Half of the meals, $4,000, // and __@k3b the fine, $2,500__
```

Page 1 is only for the ordinary income of the business, and the draft has things there that don't belong. [o1] Line 7 has $12,200 of income on [ti1] the wrong page. [o2] It's [o2b] $3,200 of interest, [o3] and [o3b] a $9,000 gain on stock. [o4] Those go on Schedule K, because each partner's own return [o4b] taxes them in its own way. [q] Next, there's line 21. [q0] The draft has $19,500 there, and [ti2] only $4,000 of it stays. [q1] That's [q1b] half of the client meals. [q2] The other [q2b] half isn't deductible. [q3] Neither is [q3b] the fine, for an expired license. [q4] The gift [q4b] to charity goes to the partners, [q5] and so does the loss on [q5b] a survey truck. [tr] Why does [ti3] the truck leave? [t1] They used it in the business for [t1b] four years, and sold it at a loss. [t2] That makes it [t2b] a Section 1231 loss, on line 10 of Schedule K. [t3] Each partner puts it together with [t3b] their own Section 1231 gains and losses. [gif] It's the same with [ti5] the gift. [gi1] A partnership [gi1b] doesn't deduct one. [gi2] Hana and Stefan each get 45% of it, [gi2b] $2,250, [gi3] and Lorna gets [gi3b] $500. [gi4] Each of them can deduct it [gi4b] on their own return, within limits of their own. [ka] So which lines do [ti4] we fill in? [k1] The gift is on line 13a, [k1b] $5,000. [k2] And line 18c has the nondeductible costs, [k2b] $6,500. [k3] That's half of the meals, and [k3b] the fine. Nobody deducts them, but they do lower each partner's basis.

## What the total was hiding (total)

```screen
# Now __@ti1 page 1 again__
table Page 1, corrected | Amount
- @c1 Receipts from surveying | __@c1b $1,240,000__
- @c2 Wages | __@c2b (410,000)__
- @c3 Guaranteed payments | __@c3b (140,000)__
- @c4 Rent and depreciation | __@c4b (104,000)__
- @c5 Half of the client meals | __@c5b (4,000)__
- (total) @c6 Line 23, ordinary business income | ((@c6b $582,000))
--- @off
# The draft was off by __@ti3=yellow only $2,700__
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @of1 In the draft: __@of1b $584,700__
- @of2 Correct: __@of2b $582,000__
text @of3 It looks __@of3b=yellow* almost right__
--- @hid
# The mistakes __@ti2=yellow* hid each other__
svg h=520
<path d="M760 10V400" stroke="var(--line)" stroke-width="4" data-at="hid" />
<bar x="272" y="40" width="488" class="gray" data-at="v1" /><text x="800" y="82" data-at="v1" hl="v1b">-$12,200: line 7 was too high</text>
<bar x="760" y="170" width="620" class="green" data-at="v2" /><text x="720" y="212" text-anchor="end" data-at="v2" hl="v2b">Line 21 was too high: +$15,500</text>
<bar x="520" y="300" width="240" class="gray" data-at="v3" /><text x="800" y="342" data-at="v3" hl="v3b">-$6,000: Lorna's payment was missing</text>
<text x="760" y="490" text-anchor="middle" font-weight="500" data-at="v4" hl="v4b">$584,700 in the draft, and $582,000 correct</text>
text @v5 Check __@v5b* each line__, and not only the total
```

Now do [ti1] page 1 again, from the top. [c1] Receipts, [c1b] 1,240,000. [c2] Take off [c2b] the wages, [c3] [c3b] the guaranteed payments, [c4] [c4b] rent and depreciation, [c5] and [c5b] half of the meals. [c6] Ordinary business income is [c6b] $582,000, the first answer on the list. [off] [of1] The draft had [of1b] $584,700, [of2] and the right answer is [of2b] 582,000. So it was off by [ti3] only $2,700. [of3] If you'd checked the total first, it would've looked [of3b] almost right. [hid] Why so close? Because the mistakes [ti2] hid each other. [v1] Line 7 was too high, and fixing it takes off [v1b] $12,200. [v2] Line 21 was too high as well, and that's a deduction, so fixing it adds [v2b] $15,500. [v3] And Lorna's payment was missing. It takes off [v3b] $6,000. [v4] Put them together, and you get [v4b] from 584,700 to 582,000. [v5] So check [v5b] each line, and not only the total.

## Who pays self-employment tax? (se)

```screen
# The software noticed __@ti1 a limited partner__
[left 38]
image laptop 1:1 w=460
[right]
big @f0 Line 14a: self-employment income
list plain
- @f01 The preparer left Lorna in "because // __@f01b=line the partnership's business is surveying__"
- @f02 The kind of business // __@f02b=yellow* is not the test__
--- @ft
# The test is __@ti4 the kind of partner__
table What counts on line 14a? | Share of income | Pay for services
- @f1 Hana and Stefan, general partners | __@f1a Yes__ | __@f1b Yes__
- @f2 Lorna, limited partner | __@f2a=yellow* No__ | __@f2b Yes__
text @f3 Her $6,000 is for her __@f3b=yellow capital__, so it does not count
--- @g
# So Lorna's share __@ti2 comes out__
stack @m0 max=582 Ordinary business income: $582,000
- @m1 green 261.9 __@m1b $261,900__ ;; Hana, 45%
- @m2 green 261.9 __@m2b $261,900__ ;; Stefan, 45%
- @m3 (hatch) 58.2 __@m3b=yellow $58,200__ ;; Lorna
--- @ln
# Then add the __@ti5 pay for services__
table Line 14a, self-employment income | Amount
- @x1 Hana's and Stefan's income | __@x1b $523,800__
- @x2 Line 4a, pay for services | __@x2b 134,000__
- (total) @x3 Correct (the draft had __@x4b=yellow $704,700__) | ((@x3b $657,800))
--- @wh
# What if Lorna's $6,000 were __@ti3 for work__?
[left 38]
image lorna-maps 1:1 w=500
[right]
table Her $6,000 is for | Capital | Work
- @z1 Its line | __@z1a 4b__ | __@z1b* 4a__
- @z2 On line 14a? | __@z2a No__ | __@z2b* Yes__
- @z3 Is it deducted? | __@z3a Yes__ | __@z3b Yes__
```

The second message says that line 14a includes [ti1] a limited partner. [f0] That's the line for self-employment income. [f01] The preparer left Lorna in, because [f01b] the partnership's business is surveying. [f02] But the kind of business [f02b] isn't the test. [ft] Here, the test is [ti4] the kind of partner. [f1] For general partners like Hana and Stefan, [f1a] their share of the income counts, [f1b] and so does pay for their services. [f2] For a limited partner, the share of income generally [f2a] doesn't count. [f2b] Only pay for services does. [f3] And Lorna's $6,000 is for [f3b] her capital, not for any work. [g] So take [m0] the $582,000, [m1] and keep [m1b] Hana's 45%, [m2] and [m2b] Stefan's. [m3] [m3b] Lorna's part [ti2] comes out. [ln] [x1] That leaves [x1b] $523,800. [x2] Add line 4a, [ti5] the pay for services, [x2b] $134,000. [x3] And line 14a is [x3b] $657,800. The draft had [x4b] 704,700. [wh] Now change one fact. What if Lorna drew the maps, and the $6,000 were [ti3] for that work? [z1] Then it wouldn't be [z1a] on line 4b. It would be [z1b] on 4a, with the pay for services. [z2] And it wouldn't be [z2a] left out of line 14a. It would be [z2b] in there, even for a limited partner. [z3] Page 1 deducts it [z3a] either way, [z3b] so the total wouldn't tell you.

## One partner's K-1 (hana)

```screen
# The last two are on __@ti1 Hana's K-1__
[left 38]
image hana 1:1 w=500 | @kh Hana
[right]
big @b1 Box 1, ordinary business income
list plain
- @b11 Her share is 45% of $582,000
- @b12 That is __@b1b* $261,900__
--- @bx
# Her insurance __@ti3 belongs in box 14A__
stack @b3 max=347.9 Hana's self-employment income
- @b3 green 261.9 __@b3b $261,900__ ;; Her share // of the income
- @b4 green 72 __@b4b $72,000__ ;; Her pay
- @b5 green 14 __@b5b $14,000__ ;; Insurance
text @bs In all: __@bsb* $347,900__
--- @bt
# On the wrong line, it __@ti4=yellow left $14,000 out__
table Hana's Schedule K-1 | Draft | Correct
- @b6 Box 1, ordinary business income | __@b6a $263,115__ | ((@b6b $261,900))
- @b7 Box 14A, self-employment income | __@b7a 335,115__ | ((@b7b 347,900))
--- @pr
# The partners have to __@ti2 add up to the return__
table Self-employment | Share of income | For services | Box 14A
- @r1 Hana | $261,900 | $86,000 | __@r1b $347,900__
- @r2 Stefan | 261,900 | 48,000 | __@r2b 309,900__
- @r3 Lorna | Left out | 0 | __@r3b 0__
- (total) @r4 Line 14a | $523,800 | $134,000 | __@r4b* $657,800__
```

The last two answers are on [ti1] Hana's K-1. [kh] A K-1 tells each partner what to put on their own return. [b1] Box 1 is her share of ordinary business income. [b11] It's 45% of the 582,000. [b12] That's [b1b] $261,900. [bx] Then there's box 14A, her self-employment income. [b3] It starts with [b3b] the same 261,900. [b4] Add [b4b] her pay, $72,000. [b5] And add [b5b] the insurance, 14,000, because [ti3] that belongs here, too. [bs] In all, that's [bsb] $347,900. [bt] So compare both boxes. [b6] In box 1, the draft had [b6a] 263,115, [b6b] a little too much. [b7] In box 14A, it had [b7a] 335,115, [b7b] and that's too little. The insurance was on the wrong line, so it [ti4] left $14,000 out of what she pays self-employment tax on. [pr] Then prove it. The partners have to [ti2] add up to the return. [r1] Hana has [r1b] 347,900. [r2] Stefan has the same share of income, and pay of 48,000, so [r2b] 309,900. [r3] Lorna [r3b] has none. [r4] Together, that's [r4b] $657,800, and it's exactly line 14a.

## Three messages, three endings (messages)

```screen
# What happens to __@ti1 each message__?
table The message | What you do
- @y1 Line 19a is not the ledger's amount | __@y1b Move Lorna's $6,000__
- @y2 Line 14a includes a limited partner | __@y2b Take her share out__
- @y3 Receipts are over $250,000 | __@y3b* Nothing is wrong__
--- @inf
# The third one is __@ti3 only information__
[left 38]
image filing-cabinet 1:1 w=460
[right]
big @y4 Receipts are over $250,000, // so three more parts are needed
list plain
- @y5 __@y5b Schedule L__: the balance sheet
- @y6 __@y6b Schedule M-1__: books to return
- @y7 __@y7b Schedule M-2__: the partners' capital
text @y8 Read each message // __@y8b* before you change anything__
--- @no
# Do not __@ti2=yellow* type over the answer__
[left 38]
image old-computer 1:1 w=460
[right]
big @u1 Type 150,000 on line 19a, // and __@u1b the warning goes away__
list plain
- @u2 But Lorna's $6,000 // is then __@u2b=yellow nowhere on the return__
- @u3 __@u3b* Fix what was entered__, and run it again
```

So what happens to [ti1] each message? [y1] For the first, you [y1b] move Lorna's $6,000, and the warning goes away by itself. [y2] For the second, you [y2b] take her share out. [y3] And the third says that receipts are over $250,000. [y3b] Nothing's wrong there. [inf] It's [ti3] only information. [y4] A partnership of that size has to fill in three more parts. [y5] [y5b] Schedule L is its balance sheet. [y6] [y6b] Schedule {M-1|M one} goes from the books to the return. [y7] And [y7b] Schedule {M-2|M two} follows the partners' capital. [y8] So read each message [y8b] before you change anything. [no] And don't just [ti2] type over the answer. [u1] You could type 150,000 on line 19a, and [u1b] the warning would go away. [u2] But Lorna's $6,000 would be [u2b] nowhere on the return. [u3] So [u3b] fix what was entered, and run it again.

## Six habits for a review (recap)

```screen
# __@ti1 Six habits__ for the next Form 1065
recap
- @i1 :message-square-warning: Read the message | Find __@i1b* the exact amount__ behind it
- @i2 :file-text: Open the agreement | Owed without income? __@i2b* A guaranteed payment__
- @i3 :user-x: Look for partners' benefits | A partner is __@i3b=yellow* not an employee__
- @i4 :move-right: Clear page 1 | Taxed in a special way? __@i4b* Schedule K__
- @i5 :hard-hat: Check line 14a | A limited partner has __@i5b* only pay for services__
- @i6 :sigma: Add up the K-1s | They have to __@i6b* match the return__
```

Here are [ti1] six habits to take with you. [i1] Read the message, and find [i1b] the exact amount behind it. [i2] Open the agreement. If a payment is owed even without income, it's [i2b] a guaranteed payment. [i3] Look for partners' benefits, because a partner [i3b] isn't an employee. [i4] Clear page 1. What each partner's return taxes in its own way goes on [i4b] Schedule K. [i5] Check line 14a, where a limited partner has [i5b] only pay for services. [i6] And add up the K-1s, because they have to [i6b] match the return.

## Where to go next (outro)

A return can agree with itself and still be wrong, so go back to the agreement and the ledger each time. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, there's another draft, and the software has a message on almost every page. We'll find the paper that clears each one. [date] See you there.
