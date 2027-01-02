---
number: 2.22
title: What one transaction does // to the cash flow statement
subtitle: Six transactions, and every line that they touch
bear: coins
voice: Tegan
spoken: shine
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## One sale in three places (hook)

```screen
# One sale, and it shows up __@ti1 in three places__
[left 38]
image one-van 1:1 w=500
[right]
big @a1 Panda Foods sold a van for __@a1b $45,000__
table On the cash flow statement | Amount
- @a2 Net income | @a2b $10,000
- @a3 An adjustment | @a3b (10,000)
- @a4 Investing | @a4b 45,000
text @a5 Which one is __@a5b=yellow the money that came in__?
--- @six
# Panda Foods had __@sx0 six transactions like that__
cards h=190
- @c1 ![van] Sold a van
- @c2 ![warehouse] Bought a warehouse
- @c3 ![bond] Owed interest on bonds
- @c4 ![lease-agreement-clues] Paid on a lease
- @c5 ![bakery] Got cash from a bakery
- @c6 ![short-month-loan] Took short loans
```

One transaction can change several lines [ti1] on the cash flow statement at once. [a1] Say a grocery company, Panda Foods, sells a delivery van for [a1b] $45,000. [a2] The sale puts [a2b] $10,000 in net income. [a3] Then an adjustment takes [a3b] $10,000 back out. [a4] And then investing shows [a4b] $45,000. [a5] That's three numbers for one van. So which one is [a5b] the money that came in? [six] Panda Foods had [sx0] six transactions like that this year. [c1] It sold a van. [c2] It bought a warehouse. [c3] It owed interest on its bonds. [c4] It made a payment on a lease. [c5] It got cash from a bakery that it partly owns. [c6] And it took some short loans. [title] In this video, we'll start with [how] three questions to ask about any transaction. Then we'll take [van] the van, [wh] the warehouse, [bond] the interest, [lease] the lease, [bak] the bakery, and [net] the short loans. And at the end, we'll put [all] all six together.

## Three questions (how)

```screen
# The statement starts with __@ti1 net income__
[left 38]
image report 1:1 w=460
[right]
list plain
- @b1 This is __@b1b the indirect method__
- @b2 Net income is not cash, // so __@b2b* adjustments__ turn it into cash
- @b3 That gives you __@b3b operating__ cash
- @b4 __@b4b Investing__ and __@b4c financing__ come after that
--- @ask
# Ask __@as0 three questions__ about every transaction
buckets h=200
- @q1 ![tax-return] Is it in net income?
  - @q1b That is where the statement starts
- @q2 ![scale] Is the cash different?
  - @q2b If so, adjust for the difference
- @q3 ![cash] Where does the cash go?
  - @q3b Maybe investing or financing
--- @ck
# Then __@ck0* check it__ against the journal entry
[left 38]
image ledger 1:1 w=460
[right]
eq @k1 Operating | @k2 + investing | @k3 + financing
big @k4 It has to equal __@k4b* the cash in the entry__
```

Most companies use [b1] the indirect method, and it starts with [ti1] net income. [b1b] But net income isn't cash. [b2] So you make [b2b] adjustments, until you get to [b3] the cash from [b3b] operating activities. [b4] After that come [b4b] investing [b4c] and financing. [ask] So for any transaction, ask [as0] three questions. [q1] First, is it in net income? [q1b] If it is, it's in the statement from the very first line. [q2] Second, is the cash different from what's in net income? [q2b] If so, you need an adjustment. [q3] And third, where does the cash belong? [q3b] Some of it may go in investing or financing. [ck] Then [ck0] check your work. [k1] Add up operating, [k2] investing, [k3] and financing. [k4] For one transaction, they have to equal [k4b] the cash in its journal entry. If they don't, something's missing, or something's in there twice.

## Selling a van (van)

```screen
# The entry has __@ti1 the cash and the gain__
[left 56]
journal Panda Foods sells a van
- @j1 Dr Cash | 45,000
- @j2 Dr Accumulated depreciation | 55,000
- @j3 Cr Delivery equipment | 90,000
- @j4 Cr Gain on sale | 10,000
[right]
list plain
- @j5 The van's book value: __@j5b $35,000__
- @j6 The gain: __@j6b $10,000__ more than that
--- @vt
# All of the cash goes __@vt0* in investing__
[left 38]
image one-van 1:1 w=460
[right]
table The van | Amount
- @v1 Net income | @v1b $10,000
- @v2 Take out the gain | @v2b __@v2c=yellow (10,000)__
- (total) @v3 Operating | @v3b 0
- @v4 Investing | @v4b 45,000
- (total) @v5 Total cash | ((@v5b $45,000))
--- @tw
# Why take the gain out? It would __@tw0=yellow count twice__
stack max=55000 If you leave the gain in
- @w1 gray 10000 $10,000 ;; Operating
- @w2 green 45000 $45,000 ;; Investing
stack max=55000 If you take it out
- @w3 green 45000 $45,000 ;; Investing
text @w4 The $45,000 __@w4b* already has the gain in it__
--- @lo
# With a loss, you __@lo0* add it back__
table The same van | Sold for $45,000 | Sold for $29,000
- @x1 Net income | $10,000 | @x1b __@x1c=yellow ($6,000)__
- @x2 Adjustment | (10,000) | @x2b __@x2c 6,000__
- (total) @x3 Operating | 0 | @x3b 0
- @x4 Investing | 45,000 | @x4b ((@x4c 29,000))
```

Start with the van. [j1] Panda Foods gets $45,000 in cash. [j2] The van had $55,000 of accumulated depreciation, [j3] and it had cost $90,000. [j5] So on the books, it was worth [j5b] $35,000. [j4] The company got $10,000 more than that, [j6] and that's [j6b] the gain. [ti1] Now, trace it through the statement. [vt] [v1] The gain is in net income, [v1b] so we start with $10,000. [v2] But selling vans isn't how this company earns its living, so the gain doesn't belong in operating cash. [v2b] [v2c] Take it out. [v3] [v3b] Operating is zero. [v4] Then put the whole price, [v4b] $45,000, [vt0] in investing. [v5] The total is [v5b] $45,000, and that matches the cash in the entry. [tw] What if you forgot to take out the gain? [w1] You'd have $10,000 in operating, [w2] and $45,000 in investing. That's $55,000, and nobody paid that much. [tw0] You counted the gain twice. [w3] Take it out, and only $45,000 is left. [w4] The price [w4b] already has the gain in it. [lo] Now, say the van sold for only $29,000. [x1] [x1b] That's $6,000 less than its book value, so there's [x1c] a loss. [x2] The loss made net income smaller, but no cash went out for it. [x2b] So [lo0] you add back [x2c] $6,000. [x3] [x3b] Operating is zero again, [x4] and investing has [x4b] the whole price, [x4c] $29,000.

## Buying a warehouse (wh)

```screen
# It pays part now, and __@ti1 owes the seller__ the rest
[left 38]
image seller-loan 1:1 w=480
[right]
journal Panda Foods buys a warehouse
- @m1 Dr Building | 300,000
- @m2 Cr Cash | 70,000
- @m3 Cr Note payable to the seller | 230,000
list plain
- @m4 The note __@m4b=yellow never was cash__
--- @wt
# Only the __@wt0* $70,000__ goes on the statement
[left 50]
big @n1 On the statement
text @n2 Investing: __@n2b $70,000 paid__
[right]
big @n3 In the disclosures
text @n4 A building for a note: __@n4b $230,000__
[full]
text @n5 No gain, no expense: __@n5b nothing in net income__
--- @cm
# What if __@cm0 a bank__ lends the $230,000?
table The warehouse | The seller lends it | A bank lends it
- @o1 Investing | @o1b ($70,000) | @o1c __@o1d=yellow ($300,000)__
- @o2 Financing | @o2b 0 | @o2c __@o2d=yellow 230,000__
- (total) @o3 Total cash | @o3b ($70,000) | @o3c ($70,000)
text @o4 Ask whether the cash __@o4b* came to Panda Foods first__
```

Next, Panda Foods buys a warehouse [m1] for $300,000. [m2] It pays $70,000 now. [m3] For the other $230,000, it signs [ti1] a note to the seller, a promise to pay later. [m4] That $230,000 [m4b] never was cash. The company got a building and a debt. [wt] So ask the three questions. [n5] Is it in net income? [n5b] No, and so there's nothing to adjust. [n1] Where does the cash go? [n2] Buying a building is investing, [n2b] and the cash was [wt0] $70,000. [n3] The rest goes in the disclosures, [n4] where readers can see that the company [n4b] took on a debt for a building. [cm] But what if it borrowed the $230,000 [cm0] from a bank? [o1] With the seller's note, [o1b] investing was $70,000, [o2] and financing was [o2b] zero. [o2c] With a bank, $230,000 of cash comes in first, and that's [o2d] financing. [o1c] Then all [o1d] $300,000 goes out to the seller, and that's investing. [o3] [o3b] The cash goes down by $70,000 [o3c] both ways. [o4] The sections are different, because this time the money really did [o4b] come to Panda Foods first.

## Interest on bonds (bond)

```screen
# The expense is not __@ti1 what it paid__
[left 38]
image bond 1:1 w=460
[right]
list plain
- @p0 Panda Foods sold bonds // to investors __@p0b years ago__
- @pa Interest expense this year: __@pab $52,000__
- @p1 Interest it paid in cash: __@p1b $42,000__
- @pc So where is __@pcb=yellow the other $10,000__?
--- @pw
# It has __@pw0* two parts__, and neither one is cash
table The other $10,000 | Amount
- @p2 Interest it __@p4 has not paid yet__ | @p2b $6,000
- @p3 This year's part of __@p3c the discount__ | @p3b 4,000
- (total) @p6 In the expense, but not in cash | @p6b $10,000
text @p5 The discount: it sold the bonds // __@p5b for less than it will pay back__
text @p7 A little of that gap is __@p7b expense every year__
--- @bt
# Add back what __@bt0* was not paid__
[left 38]
image calculator-tape 1:1 w=460
[right]
table Interest on the bonds | Amount
- @r1 Net income | @r1b ($52,000)
- @r2 Add back: not paid yet | @r2b 6,000
- @r3 Add back: the discount | @r3b 4,000
- (total) @r4 Operating | ((@r4b ($42,000)))
text @r5 Interest paid is __@r5b* operating__, not financing
```

The third one is interest. [p0] Panda Foods sold some bonds to investors [p0b] years ago. [pa] This year, its interest expense is [pab] $52,000. [ti1] But it didn't pay that much. [p1] It paid [p1b] $42,000 in cash. [pc] So where's [pcb] the other $10,000? [pw] It has [pw0] two parts. [p2] [p2b] First, there's $6,000 of interest that Panda Foods owes, [p4] and hasn't paid yet. [p3] [p3b] And $4,000 comes from [p3c] a discount. [p5] When the company sold the bonds, it got [p5b] less than it'll have to pay back. [p7] That gap is a cost, too, so a little of it goes [p7b] into interest expense every year. And no cash goes out for it this year. [p6] [p6b] Together, that's the $10,000. [bt] So here's the trace. [r1] Net income has the whole expense, [r1b] minus $52,000. [r2] Add back the $6,000 [r2b] that it still owes. [r3] Add back the $4,000 [r3b] from the discount. [bt0] Neither one was paid. [r4] Now operating is [r4b] minus $42,000, the same as the cash. [r5] And it stays there. The bonds are a debt, but under U.S. GAAP, interest that you pay is [r5b] operating.

## Paying on a lease (lease)

```screen
# One payment, __@ti1 two sections__
[left 38]
image lease-or-buy-van 1:1 w=480
[right]
journal Lease payment on delivery vans
- @s1 Dr Interest expense | 8,000
- @s2 Dr Lease liability | 42,000
- @s3 Cr Cash | 50,000
list plain
- @s4 This is __@s4b a finance lease__, // and it works like a loan
--- @lt
# The __@lt0 kind of lease__ decides
table The $50,000 payment | Finance lease | Operating lease
- @t1 Operating | @t1b __@t1c ($8,000)__ | @t1d __@t1e ($50,000)__
- @t2 Financing | @t2b __@t2c (42,000)__ | @t2d 0
- (total) @t3 Total cash | @t3b ($50,000) | @t3c ($50,000)
text @t4 An operating lease is treated __@t4b* like rent__
```

Fourth, Panda Foods leases some delivery vans, [s3] and it pays $50,000 this year. [s4] It's [s4b] a finance lease, so it works like a loan. [s1] $8,000 of the payment is interest. [s2] The other $42,000 pays down what it owes. [ti1] So one payment goes in two sections. [lt] [t1] [t1b] The interest is in net income, and it was paid in cash, so there's nothing to adjust. It's [t1c] $8,000 of operating cash. [t2] [t2b] The rest pays back a debt, and that's [t2c] financing. [t3] Together, they're [t3b] $50,000. [lt0] But check which kind of lease it is. [t1d] If it were an operating lease, all [t1e] $50,000 would be operating, [t2d] with nothing in financing. [t3c] The cash is the same. [t4] An operating lease is just treated [t4b] like rent.

## A check from a bakery (bak)

```screen
# Panda Foods owns __@ti1 30% of a bakery__
[left 38]
image bakery-partners-split 1:1 w=480
[right]
list plain
- @u1 It uses __@u1b the equity method__
- @u2 Its share of this year's earnings: // __@u2b $20,000__, in net income
- @u3 The bakery sent it a check: // __@u3b $45,000__
- @u4 So what are the __@u4b=yellow other $25,000__?
--- @bs
# Count __@bs0 all the years so far__
stack max=75000 Its share of the earnings so far
- @y1 gray 60000 $60,000 ;; Last year and this year
stack max=75000 The checks so far
- @y2 gray 30000 $30,000 ;; Last year
- @y3 green 30000 $30,000 ;; This year, from earnings
- @y4 dark 15000 $15,000 ;; This year, past them
--- @sp
# So this year's check __@sp0 goes in two sections__
buckets h=230
- @y5 ![baking] From earnings: $30,000
  - @y5b __@y5c* Operating__
- @y6 ![coin-move] Past the earnings: $15,000
  - @y6b __@y6c* Investing__
  - @y6d Its own money, coming back
text @y7 This is called __@y7b the cumulative earnings approach__
--- @bu
# Operating should end at __@bu0 $30,000__
[left 38]
image bakery 1:1 w=460
[right]
table The bakery | Amount
- @z1 Net income | @z1b $20,000
- @z2 Adjustment | @z2b __@z2c 10,000__
- (total) @z3 Operating | @z3b 30,000
- @z4 Investing | @z4b 15,000
- (total) @z5 Total cash | ((@z5b $45,000))
```

The fifth one is the hardest. Panda Foods owns [ti1] 30% of a bakery, [u1] and it uses [u1b] the equity method. That means it puts 30% of whatever the bakery earns in its own net income, [u2] even if no cash comes in. This year, that's [u2b] $20,000. [u3] But the bakery also sent it a check, for [u3b] $45,000. [u4] So what are the [u4b] other $25,000? [bs] To find out, look at [bs0] every year so far. [y1] Over two years, Panda Foods' share of the earnings is $60,000. [y2] Last year's check was $30,000. That leaves $30,000 of earnings that it hasn't been paid. [y3] So $30,000 of this year's check comes from earnings, [y4] and $15,000 goes past them. [sp] So [sp0] split the check. [y5] The $30,000 from earnings [y5b] is [y5c] operating. [y6] And the $15,000 past them [y6b] is [y6c] investing, [y6d] because it's like getting some of your own money back. [y7] This is called [y7b] the cumulative earnings approach. [bu] Now the trace. [z1] Net income has [z1b] $20,000. [z2] But operating should end at [bu0] $30,000. [z2b] So the adjustment adds [z2c] $10,000, [z3] [z3b] and that gets you there. [z4] Put the other [z4b] $15,000 in investing. [z5] And it all comes to [z5b] $45,000, the same as the check.

## Loans for 60 days (net)

```screen
# Short loans can be __@ti1 one line__
[left 38]
image short-month-loan 1:1 w=460
[right]
list plain
- @d0 It is busy, so it borrows // __@d0b for 60 days at a time__
- @d1 It borrowed __@d1b $400,000__ in all
- @d2 It paid back __@d2b $340,000__
- @d2c Normally, financing has __@d2c+0.3 two lines__
- @d3 Here, it can have one: __@d3b* $60,000__
--- @ne
# You can do that only if __@ne0 three things are true__
cards h=200
- @e1 ![cycle] Quick ;; __@e1b In and out fast__
- @e2 ![cash] Large ;; __@e2b Big amounts__
- @e3 ![calendar] Short ;; __@e3b* 3 months or less__
text @e4 Count from __@e4b the day it borrowed__
--- @ng
# A six-month loan needs __@ng0=yellow two lines__
table In financing | 60-day loans | Six-month loans
- @f1 Borrowed | | @f1b $400,000
- @f2 Paid back | | @f2b (340,000)
- (total) @f3 In all | @f3b $60,000 | @f3c $60,000
```

The last one is easier. [d0] When its stores are busy, Panda Foods borrows from a bank [d0b] for 60 days at a time. [d1] Over the year, it borrowed [d1b] $400,000 [d2] and paid back [d2b] $340,000. That's all financing. Normally, you'd show two lines, [d2c] one for the cash in and one for the cash out. [ti1] But here, it can show just one line, [d3] for the difference, [d3b] $60,000. [ne] That's allowed only if [ne0] three things are true. [e1] The money comes in and goes out [e1b] quickly. [e2] The amounts are [e2b] large. [e3] And the loans are for [e3b] three months or less. [e4] You count that from [e4b] the day it borrowed, not from the end of the year. [ng] So what if the loans were for six months? Then it needs [ng0] both lines, [f1] [f1b] $400,000 borrowed, [f2] and [f2b] $340,000 paid back. [f3] [f3b] The total's the same [f3c] either way.

## All six together (all)

```screen
# Each row ends at __@ti1 the cash in its entry__
table tight In thousands | Net income | Adjust | Operating | Investing | Financing | Cash
- @g1 Van | $10 | ($10) | | $45 | | @g1b __@g1c $45__
- @g2 Warehouse | | | | (70) | | @g2b __@g2c (70)__
- @g3 Interest | (52) | 10 | (42) | | | @g3b __@g3c (42)__
- @g4 Lease | (8) | | (8) | | (42) | @g4b __@g4c (50)__
- @g5 Bakery | 20 | 10 | 30 | 15 | | @g5b __@g5c 45__
- @g6 Loans | | | | | 60 | @g6b __@g6c 60__
- (total) @g7 In all | @g7a ($30) | @g7b $10 | @g7c ($20) | @g7d ($10) | @g7e $18 | ((@g7f ($12)))
--- @di
# Two more things go __@di0 in the disclosures__
[left 38]
image notes 1:1 w=440
[right]
list plain
- @i0 Interest it paid __@i0b in cash__
- @i1 Bonds $42,000, and lease $8,000: // __@i1b* $50,000__
- @i2 The part of the warehouse // that it still owes: __@i2b* $230,000__
```

So let's put all six together, in thousands. [ti1] Every row ends at the cash in its own entry. [g1] [g1b] The van brought in [g1c] 45. [g2] [g2b] The warehouse took [g2c] 70. [g3] [g3b] The interest took [g3c] 42, [g4] [g4b] and the lease took [g4c] 50. [g5] [g5b] The bakery sent [g5c] 45, [g6] [g6b] and the short loans brought in [g6c] 60. [g7] Now read across the bottom. These six took [g7a] 30 from net income. [g7b] The adjustments added 10, [g7c] so operating is minus 20. [g7d] Investing is minus 10, [g7e] and financing is plus 18. [g7f] So cash went down by 12. Add up the last column, and you get minus 12 again. [di] And don't forget [di0] the disclosures. [i0] The company has to say how much interest it paid [i0b] in cash. [i1] That's $42,000 on the bonds and $8,000 on the lease, or [i1b] $50,000. [i2] And it has to tell readers about the [i2b] $230,000 that it still owes for the warehouse.

## The whole thing on one screen (recap)

```screen
# One transaction, __@ti1 every line that it touches__
recap
- @l1 :truck: Van | @l1b Take out the gain: __@l1c* the whole price is investing__
- @l2 :warehouse: Warehouse | @l2b A note to the seller __@l2c* is never cash__
- @l3 :percent: Interest | @l3b Add back __@l3c* what was not paid__
- @l4 :key: Lease | @l4b A finance lease __@l4c* goes in two sections__
- @l5 :croissant: Bakery | @l5b Cash past the earnings __@l5c* is investing__
- @l6 :calendar: Loans | @l6b One line, __@l6c* for three months or less__
```

Remember the van, with its three numbers? [l1] [l1b] The gain comes out of net income, and [l1c] the whole price is the money that came in. [l2] With the warehouse, [l2b] the note to the seller [l2c] never was cash. [l3] For the interest, [l3b] add back [l3c] whatever wasn't paid. [l4] A payment on a finance lease [l4b] goes in [l4c] two sections. [l5] With the bakery, [l5b] cash that goes past the earnings is [l5c] investing. [l6] And short loans can be [l6b] one line, if they're for [l6c] three months or less. [ti1] So follow each one all the way through, and check it against the cash.

## Where to go next (outro)

[links] Now you've seen the cash flow statement from every side. [next] In the next video, we'll start at the top of the balance sheet, with cash. One company's list says $100,000, and it's wrong. [date] See if you can guess why.
