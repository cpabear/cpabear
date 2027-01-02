---
number: 9.5
title: Partnerships 1: // formation and dividing income
subtitle: Who put in what, and who gets what
bear: dancing
voice: Brendon
spoken: shine
links: Partnership Accounting: the chapter, practice questions, and a simulation
---

## What a partnership is (hook)

```screen
# Each owner has __@ti1 an account of their own__
[left 42]
image owner-jars 4:3 w=580
[right]
big @pt A partnership
list plain
- @tw Two or more owners, // in business __@tw1 for profit__
- @no __@no1=yellow No shares of stock__
- @ca Each owner has // __@ca1* a capital account__
--- @ap
# Apple began __@ti2 as a partnership__
logo apple
stack max=100 Three partners split the company, April 1, 1976
- @jo gray 45 __@jo1 45%__ ;; Steve Jobs
- @wo gray 45 __@wo1 45%__ ;; Steve Wozniak
- @wa green 10 __@wa1 10%__ ;; Ronald Wayne
text @so The split is whatever __@so1* the partners agree on__
small Christie's, lot 242, January 23, 2026, and Sotheby's, lot 241, December 13, 2011
```

A partnership is [pt] a business with [tw] two or more owners, who run it together [tw1] for profit. [no] It has [no1] no shares of stock. Instead, [ca] each owner has [ca1] a capital account. It's [ti1] an account of their own, and it shows how much of the business is theirs. [ap] Apple began [ti2] as a partnership. On April 1, 1976, three people signed an agreement. [jo] Steve Jobs had [jo1] 45% of the company, [wo] and so did [wo1] Steve Wozniak. [wa] Ronald Wayne had [wa1] 10%. [so] The split doesn't have to be equal. It's whatever [so1] the partners agree on. [title] In this video, we'll look at [capital] those accounts, and at what happens when [formation bonus] partners put in cash, a building, or a skill. Then we'll divide a year's income [agreement layers] by the agreement, first in a good year, and then in [short] a bad one. After that come [loan] loans from partners, [twists] two changes that come up a lot, and [close] closing the year.

## One account for each owner (capital)

```screen
# __@ti1 Marco and Tara__ own a bakery
[left 44]
image partners 3:2 w=620 | @ma Marco | @ta Tara
[right]
big @den Den Partners
list plain
- @ma1 Two owners, so it has // __@ma2 two capital accounts__
--- @mv
# What moves __@ti2 a capital account__?
buckets h=210
- @up ![jar-pour] __@up1 It goes up__
  - @u1 What the partner __@u1b* puts in__
  - @u2 A share of __@u2b* the income__
- @dn ![take-out] __@dn1 It goes down__
  - @d1 What the partner __@d1b* takes out__
  - @d2 A share of __@d2b* any loss__
--- @vs
# The partners pay __@ti3 the income tax__
[left 38]
image tax-return 1:1 w=460
[right]
list plain
- @t1 The partnership files a return, // but it pays __@t1b=yellow no federal income tax__
- @t2 __@t2b The partners pay__ // on their shares
- @t3 So it has __@t3b* no income tax expense__
--- @lia
# Who has to pay __@ti4 the debts__?
table The owners | Liability for the debts | Their accounts
- @l1 General partners | __@l1b=yellow Unlimited__ | Capital accounts
- @l2 Members of an LLC | @l2 __@l2a Limited__ | @l2c __@l2b* The same__
small @l2 LLC: a limited liability company, here taxed as a partnership
```

Let's follow a small one. [ma] Marco and [ta] Tara [ti1] own a bakery together, [den] called Den Partners. [ma1] Two owners, so it has [ma2] two capital accounts. [mv] What moves [ti2] a capital account? [up] It goes [up1] up with [u1] what the partner [u1b] puts in, and [u2] with a share of [u2b] the income. [dn] It goes [dn1] down with [d1] what the partner [d1b] takes out, and [d2] with a share of [d2b] any loss. [vs] There's another difference from a regular corporation. [t1] A partnership files a tax return, but it pays [t1b] no federal income tax. [t2] The income passes through, and [t2b] the partners pay [ti3] the tax. [t3] So the partnership has [t3b] no income tax expense. [lia] And what if the business can't pay [ti4] its debts? [l1] A general partner has [l1b] unlimited liability, so the lenders can go after the partner's own house and savings. [l2] The owners of an LLC are called members, and their liability is [l2a] limited to what they put in. [l2c] But if the LLC is taxed as a partnership, it keeps its books [l2b] the same way.

## Putting in cash, or a building (formation)

```screen
# The first day: what does __@ti1 each partner put in__?
[left 42]
image put-in 4:3 w=580
[right]
table At fair value | Put in
- @m1 Marco's cash | ((@m2 $200,000))
- @b1 Tara's building | ((@b2 $220,000))
- @b3 Its mortgage | ((@b4=black (120,000)))
--- @net
# Tara's capital is the building __@ti2 less its mortgage__
stack @net max=220 The building, at its fair value of $220,000
- @s1 gray 120 __@s1b $120,000__ ;; Mortgage, which the partnership now owes
- @s2 green 100 __@s2b* $100,000__ ;; Tara's capital
--- @cost
# Forget __@ti5 what she paid__
[left 38]
image bakery 1:1 w=460
[right]
list plain
- @cost0 She paid __@cost1=yellow $150,000__, // years ago
- @cost2 It is worth // __@cost3* $220,000__ today
--- @ent
# The entry for __@ti3 Tara's building__
journal January 1, Year 1
- @j1 Dr __@j1b Building__ | 220,000
- @j2 Cr __@j2b Mortgage payable__ | 120,000
- @j3 Cr __@j3b* Tara, capital__ | 100,000
--- @bs
# Equity is __@ti4 one line for each partner__
statement Den Partners ;; Balance sheet, January 1, Year 1 | Amount
- @a1 Cash | $200,000
- @a2 Building | 220,000
- @a3 (double) Total assets | ((@a3b $420,000))
- @e1 Mortgage payable | $120,000
- @e2 __@e2b Marco, capital__ | 200,000
- @e3 __@e3b Tara, capital__ | 100,000
- @e4 (double) Total liabilities and capital | ((@e4b=black $420,000))
```

On the first day, [ti1] each partner puts something in, and it's recorded at fair value. [m1] Marco puts in [m2] $200,000 of cash. [b1] Tara puts in a building that's worth [b2] $220,000. [b3] It still has a mortgage of [b4] $120,000, and the partnership takes that over. [net] So Tara's capital is the building, [ti2] less its mortgage. [s1] The lender has a claim on [s1b] $120,000 of it, [s2] and the other [s2b] $100,000 is hers. [cost] You may also hear [ti5] what she paid. [cost0] Say that she bought it years ago, for [cost1] $150,000. Leave that out. [cost2] What counts is what it's worth today, [cost3] $220,000. [ent] Here's the entry for [ti3] her building. [j1] Debit [j1b] the building, at fair value. [j2] Credit [j2b] the mortgage, the partnership's debt now. [j3] And credit [j3b] Tara's capital for what's left. [bs] That gives us the first balance sheet. [a1] [a2] Cash and the building come to [a3] [a3b] $420,000. [e1] The mortgage is a liability. [e2] And equity is [ti4] one line for each partner: [e2b] $200,000 for Marco, [e3] and [e3b] $100,000 for Tara. [e4] The two sides [e4b] agree.

## When a partner brings a skill (bonus)

```screen
# Tara also brings __@ti1 experience__
[left 38]
image mixer 1:1 w=470
[right]
list plain
- @h1 She has been a baker // __@h1b for 20 years__
- @h2 So they agree on // __@h2b equal shares__ of the capital
- @h3 But a skill is __@h3b=yellow* not an asset__ // that the partnership can record
--- @st
# So __@ti2 Marco gives Tara a bonus__
stack @st max=300 What they put in: __@st1 $300,000__
- @p1 gray 200 $200,000 ;; Marco
- @p2 gray 100 $100,000 ;; Tara
stack @q1 max=300 Split into equal shares: still $300,000
- @q1 gray 150 __@q1b $150,000__ ;; Marco
- @q2 gray 100 $100,000 ;; Tara
- @q3 green 50 __@q3b* $50,000__ ;; Tara's bonus, from Marco
--- @je
# __@ti3 The bonus method__, on day one
journal Both contributions, with equal shares
- @k1 Dr Cash | 200,000
- @k1 Dr Building | 220,000
- @k2 Cr Mortgage payable | 120,000
- @k3 Cr __@k3b Marco, capital__ | 150,000
- @k4 Cr __@k4b Tara, capital__ | 150,000
```

What if Tara also brings [ti1] experience? [h1] Say that she's been a baker [h1b] for 20 years, [h2] so they agree on [h2b] equal shares of the capital. [h3] But her skill is [h3b] not an asset that the partnership can record. [st] So the total stays at what they put in, [st1] $300,000, [p1] [p2] and only the split changes. [q1] Each of them starts with [q1b] $150,000. [q2] Tara put in $100,000, [q3] so she gets [q3b] $50,000 more. [ti2] That's a bonus, and it comes out of Marco's capital. [je] This is [ti3] the bonus method. [k1] The cash and the building go in as before, [k2] and so does the mortgage. [k3] Marco's capital is [k3b] $150,000, [k4] and [k4b] so is Tara's. For the rest of this video, though, we'll go without the bonus.

## What the agreement says (agreement)

```screen
# No word about profits? __@ti1* Equal shares__
[left 38]
image lunch-half 1:1 w=470
[right]
big @e0 Net income of $140,000
list plain
- @p1 Marco put in // __@p1b twice as much money__
- @w1 Tara works there // __@w1b full time__
- @s1 Each of them gets __@s1b* $70,000__
--- @los
# And what about __@ti2 a loss__?
fork
- @q1 Does it say how to __@q1b share profits__? ;; Yes: 60% to Marco, and 40% to Tara | @q1n No > Equal shares
- @q2 (no) Does it say how to __@q2b share losses__? ;; Not a word about them | @q3 No > __@q3b* Use the profit ratio__
- (end) Do what it says
--- @lay
# This time, __@ti3 they write it down__
[left 38]
image layer-cake 1:1 w=480
[right]
list numbers
- @l1 A salary, for __@l1b* the work__
- @l2 Interest, for __@l2b* the money__ // that they put in
- @l3 Then __@l3b* what is left__
--- @doc
# The three layers __@ti4 in their agreement__
doc Partnership agreement ;; Den Partners
- @d1 Salary, Marco | $20,000
- @d2 Salary, Tara | $60,000
- @d3 Interest on capital at January 1 | 10%
- @d4 The rest | 60:40
```

In its first year, the bakery earns [e0] $140,000. Who gets what? Start with an agreement that says nothing about profits. [p1] Marco put in [p1b] twice as much money, [w1] and Tara works there [w1b] full time. It makes no difference. [s1] If the agreement is silent, they get [ti1] equal shares, [s1b] $70,000 each. [los] And what if the year ends [ti2] with a loss? Ask two questions. [q1] First, does the agreement say how to [q1b] share profits? [q1n] If it doesn't, they share a loss in equal shares, too. But say that it does, 60 to 40. [q2] Then ask if it says how to [q2b] share losses. Here, there's not a word about them. [q3] So losses use [q3b] the same ratio as profits, 60 to 40. [lay] So this time, Marco and Tara [ti3] write it all down, in three layers. [l1] First, a salary allowance, for [l1b] the work. [l2] Second, interest on capital, for [l2b] the money. [l3] And third, [l3b] what's left. [doc] Here's what's [ti4] in their agreement. [d1] Marco's salary is $20,000, [d2] and Tara's is $60,000. [d3] Interest is 10% of each one's capital on January 1. [d4] And the rest goes 60% to Marco, and 40% to Tara.

## A good year, in three layers (layers)

```screen
# Start with __@ti1 the first two layers__
stack max=82 Marco
- @s gray 20 __@s1 $20,000__ ;; Salary
- @i gray 20 __@i1 $20,000__ ;; 10% of $200,000
stack max=82 Tara
- @s gray 60 __@s2 $60,000__ ;; Salary
- @i gray 10 __@i2 $10,000__ ;; 10% of $100,000
--- @lf
# Then divide __@ti3 what is left__
stack max=140 Net income of $140,000
- @lf gray 80 __@lf1 $80,000__ ;; Salaries
- @lf gray 30 __@lf2 $30,000__ ;; Interest
- @r green 30 __@r0 $30,000__ ;; The rest
eq @r1 Marco, 60% | @r1+0.5 = __@r1b $18,000__
eq @r2 Tara, 40% | @r2+0.5 = __@r2b $12,000__
--- @sch
# It is easier __@ti2 in a schedule__
table Layer | Marco | Tara | Total
- @t1 Salary | $20,000 | $60,000 | ((@t1b=black $80,000))
- @t2 Interest, 10% | 20,000 | 10,000 | ((@t2b=black 30,000))
- @t3 The rest, 60:40 | 18,000 | 12,000 | ((@t3b 30,000))
- @t4 (double) __@t4b=arrow Share of income__ | ((@t5 $58,000)) | ((@t6 $82,000)) | ((@t7* $140,000))
```

Now go back to the good year, and start with [ti1] the first two layers. [s] Salary is [s1] $20,000 for Marco, and [s2] $60,000 for Tara. [i] Interest is 10% of Marco's $200,000, or [i1] $20,000, and 10% of Tara's $100,000, or [i2] $10,000. [lf] The bakery earned $140,000. The salaries use up [lf1] $80,000 of it, and the interest uses up [lf2] $30,000. [r] So [ti3] what's left is [r0] $30,000. [r1] Marco gets 60% of it, [r1b] $18,000, [r2] and Tara gets 40%, [r2b] $12,000. [sch] It's easier to check [ti2] in a schedule, with a column for the total. [t1] Salaries take [t1b] $80,000, [t2] and interest takes [t2b] $30,000. [t3] What's left is always net income, minus the layers above it, [t3b] $30,000. [t4] Then [t4b] add down. Marco gets [t5] $58,000, and Tara gets [t6] $82,000. And across the bottom, you have to be back at net income, [t7] $140,000. If you aren't, you missed something.

## A year that comes up short (short)

```screen
# What if there is __@ti1 not enough__?
[left 38]
image last-slice 1:1 w=470
[right]
table A bad year | Amount
- @n1 Net income | ((@n1b $90,000))
- @n2 Salaries and interest | ((@n2b=black (110,000)))
- @n3 (double) Short by | ((@n3b ($20,000)))
--- @sch
# Then the last layer is __@ti2=yellow* negative__
table Layer | Marco | Tara | Total
- @a1 Salary | $20,000 | $60,000 | $80,000
- @a1 Interest, 10% | 20,000 | 10,000 | 30,000
- @a2 The rest, 60:40 | ((@a3 (12,000))) | ((@a4 (8,000))) | ((@a2b (20,000)))
- @a5 (double) Share of income | ((@a5b $28,000)) | ((@a6 $62,000)) | $90,000
text @a1 Salary and interest are given out __@w1* in full__, every time
```

Now the version that catches people. Say that the bakery earns only [n1] [n1b] $90,000. [n2] The salaries and the interest add up to [n2b] $110,000, so there's [ti1] not enough. [n3] The bakery is [n3b] $20,000 short. What do you do? [sch] The mistake is to cut the allowances down to $90,000. [a1] Give out the salaries and the interest [w1] in full, as if nothing had happened. [a2] Then the last layer is [ti2] negative, [a2b] negative $20,000. Split it 60 to 40, like any other remainder. [a3] Marco loses $12,000 of it, and [a4] Tara loses $8,000. [a5] So Marco ends up with [a5b] $28,000, and Tara with [a6] $62,000. The last layer makes the total fit.

## Interest that is an expense (loan)

```screen
# They sound __@ti1=yellow like costs__
[left 38]
image pay-stubs 1:1 w=460
[right]
list plain
- @k1 A salary allowance, // and interest on capital
- @k1b Only steps in // __@k1c dividing net income__
- @k1d __@k1e=yellow* Not an expense__
--- @k2
# A loan from a partner __@ti2 is different__
[left 38]
image friend-loan 1:1 w=500
[right]
big @k2a Marco lends __@k2b $60,000__, at 5%
list plain
- @k3 The loan is __@k3b* a liability__
- @k4 The interest is __@k4b* an expense__
--- @is
# It comes off __@ti3 before you divide__
statement Den Partners ;; The bottom of the income statement | Year 1
- @n1 Income before interest on the loan | $143,000
- @n2 __@n2b Interest expense__, 5% of $60,000 | (3,000)
- @n3 (double) Net income | ((@n3b $140,000))
text @n4 No __@n4b=yellow* salary allowances__ here
```

We've been saying salary and interest, as if they were [ti1] costs. [k1] In this agreement, they're not. [k1b] They're only steps in [k1c] dividing net income, [k1d] so neither one is [k1e] an expense. [k2] A loan from a partner [ti2] is different. [k2a] Say that in January, Marco also lends the bakery [k2b] $60,000, at 5%. [k3] His loan is [k3b] a liability, not capital, [k4] and the interest is [k4b] an expense. [is] On the income statement, [n1] the bakery has $143,000 before that interest. [n2] Take off [n2b] $3,000 for Marco's loan, [n3] and net income is [n3b] $140,000. [ti3] That's the number you divide. [n4] And you won't find the [n4b] salary allowances anywhere on this page.

## Two common changes (twists)

```screen
# Interest on __@ti1 the average balance__
timeline 0..12
- @a span gray 0..6 __@a1 $200,000__
- @b span dark 6..12 __@b1 $240,000__
- @a 0 January 1
- @b0 6 __@b0b July 1__ ;; Marco adds $40,000
- @b 12 December 31
eq @w $200,000 × 6/12 + $240,000 × 6/12 | @w2 = __@w3 $220,000__
eq @x 10% of $220,000 | @x2 = __@x3* $22,000__
--- @bon
# Tara runs the bakery, and __@ti2 gets a bonus__
[left 38]
image bonus-cake 1:1 w=480
[right]
list plain
- @bo1 25% of net income // __@bo2* after the bonus__
- @wr Not 25% of $140,000: // that is __@wr1=yellow before the bonus__
--- @f0
# Divide by __@ti3 one plus the rate__
eq @f $140,000 × 0.25 ÷ 1.25 | @f2 = __@f3* $28,000__
stack max=140 Net income of $140,000
- @rest gray 112 __@rest1 $112,000__ ;; Net income after the bonus
- @bb green 28 __@bb1 $28,000__ ;; Tara's bonus, 25% of $112,000
text @nx The bonus is __@nx1=yellow* not an expense__
```

An agreement may have other terms, and two of them come up a lot. The first is interest on [ti1] the average balance, instead of the balance on January 1. [a] Say that Marco has [a1] $200,000 in the business until [b0] [b0b] July 1, and then he puts in $40,000 more. [b] That makes [b1] $240,000. [w] Each balance counts for its share of the year, 6 months out of 12, [w2] and the average is [w3] $220,000. [x] At 10%, [x2] his interest is [x3] $22,000. [bon] The second is a bonus for the partner who runs the business. Say that Tara [ti2] gets one: [bo1] 25% of net income [bo2] after the bonus. [wr] So it isn't just 25% of $140,000. That would be measured [wr1] before the bonus. [f0] [f] Multiply by 0.25, and then divide by [ti3] one plus the rate, 1.25. [f2] The bonus is [f3] $28,000. [rest] Check it. [rest1] $112,000 is left after the bonus, [bb] and 25% of that is [bb1] $28,000. [nx] It's one more step in dividing the income, [nx1] not an expense. The rest goes through the other layers.

## Closing the year (close)

```screen
# Partners __@ti1 take money out__ during the year
[left 38]
image take-out 1:1 w=470
[right]
big @o1 Tara took out __@o1b $40,000__
list plain
- @o2 It goes to her __@o2b* drawing account__
- @o3 It is __@o3b=yellow* not an expense__
- @o4 It does not change // __@o4b how income is divided__
--- @je
# First, __@ti2 divide the income__
journal December 31, Year 1
- @j1 Dr __@j1b Income summary__ | 140,000
- @j2 Cr __@j2b Marco, capital__ | 58,000
- @j3 Cr __@j3b Tara, capital__ | 82,000
--- @cl
# Then __@ti4 close the drawings__
journal December 31, Year 1
- @j4 Dr __@j4b Tara, capital__ | 40,000
- @j5 Cr __@j5b Tara, drawing__ | 40,000
text @j6 Marco took out $38,000: __@j6b the same entry__
--- @sc
# What __@ti3 each partner__ has at the end
statement Den Partners ;; Changes in partners' capital, Year 1 | Marco | Tara | Total
- @v1 January 1 | $200,000 | $100,000 | $300,000
- @v2 __@v2b Share of income__ | 58,000 | 82,000 | 140,000
- @v3 __@v3b Drawings__ | (38,000) | (40,000) | (78,000)
- @v4 (double) December 31 | ((@v4b=black $220,000)) | ((@v5 $142,000)) | ((@v6 $362,000))
```

Partners don't wait for December to get paid. They [ti1] take money out during the year. [o1] Say that Tara took out [o1b] $40,000. [o2] Each time, debit her [o2b] drawing account. [o3] It's [o3b] not an expense, [o4] and it doesn't change [o4b] how the income is divided. [je] At the end of the year, [ti2] divide the income. [j1] Debit [j1b] income summary, because that closes out the year's income. [j2] Credit [j2b] Marco's capital, and [j3] [j3b] Tara's, for their shares. [cl] Then [ti4] close the drawings. [j4] Debit [j4b] Tara's capital, because she has that much less in the business, and [j5] credit [j5b] her drawing account, to bring it back to zero. [j6] Marco took out $38,000, so he gets [j6b] the same entry. [sc] Now look at [ti3] each partner. [v1] Tara started with $100,000, [v2] had [v2b] $82,000 of income, [v3] and took out [v3b] $40,000. [v4] That leaves her with [v5] $142,000. Marco has [v4b] $220,000. Together, that's [v6] $362,000, the equity on the balance sheet.

## The whole thing on one screen (recap)

```screen
# From the first day to the last
recap
- @r1 :building-2: Put something in | __@r1b* Fair value__, less its debt
- @r2 :scroll-text: No word about profits | __@r2b* Equal shares__
- @r3 :layers: Salary and interest | __@r3b* In full__, and never an expense
- @r4 :chart-pie: The rest | The agreed ratio, __@r4b* even if negative__
- @r5 :hand-coins: A partner's loan | A liability, __@r5b* with an expense__
- @r6 :wallet: Drawings | __@r6b* Out of capital__, not income
```

Here it is, from the first day to the last. [r1] When a partner puts something in, record it at [r1b] fair value, less any debt that comes with it. [r2] If the agreement says nothing about profits, use [r2b] equal shares. [r3] If it has salaries and interest, give them out [r3b] in full, and never call them an expense. [r4] The rest goes by the agreed ratio, [r4b] even if it's negative. [r5] A partner's loan is a liability, [r5b] with a real interest expense. [r6] And drawings come [r6b] out of capital, not income.

## Where to go next (outro)

[links] So when you see a partnership, don't look for shares of stock. Read the agreement, and follow each partner's account. [next] In the next video, a new partner joins the bakery, a partner leaves, and in the end, the whole business closes.
