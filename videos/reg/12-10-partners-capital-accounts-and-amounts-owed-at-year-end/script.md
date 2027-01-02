---
number: 12.10
title: Partners' capital accounts, // and amounts owed at year-end
subtitle: Each partner's stake, and the bills that have to wait
bear: idea
voice: Gillian
spoken: shine
links: Reviewing Forms 1120-S and 1065: the chapter and its practice questions
---

## Two checks at year-end (hook)

```screen
# Every partner has __@a0 a capital account__
[left 38]
image partners 1:1 w=500
[right]
big @a1 What a partner __@a1b put in__, __@a1c earned__, // and __@a1d took out__
list plain
- @a2 The partnership keeps __@a2b one for each partner__
- @a3 It is on each partner's Schedule K-1, // __@a3b* in item L__
--- @b
# The partnership may also __@b0 owe its partners money__
[left 38]
image waiting-bill 1:1 w=480
[right]
big @b1 Rent, interest, or __@b1b pay for their work__
list plain
- @b2 Not paid by December 31?
- @b3 Then the deduction __@b3b* often has to wait__
```

Every partner in a partnership has [a0] a capital account. [a1] It's a running record of what that partner [a1b] put in, [a1c] earned, and [a1d] took out. [a2] The partnership keeps [a2b] one for each partner. [a3] And after each year, it reports the balance on Schedule K-1, the form that shows each partner's share of the year. It's [a3b] in item L. [b] There's a second thing to check at year-end, because the partnership may [b0] owe its own partners money. [b1] That could be rent, interest, or [b1b] pay for their work. [b2] And if it hasn't paid by December 31, [b3] the deduction [b3b] often has to wait. [title] In this video, we'll build one partner's account, from what he [puts] puts in to what [year] the year adds and takes away. We'll see why [basis] his basis is a different number, and why an account [below] can go below zero. Then we'll add up [total] all the partners. After that, we'll look at the bills that [wait] have to wait, and [two] the two kinds that don't. And we'll sort [five] five of them, and [fix] fix the return.

## What a partner puts in (puts)

```screen
# Three Paws Bakery __@m0 has three partners__
cards h=230
- @m1 ![brown-portrait] Ben ;; Owns __@m1b 50%__
- @m2 ![panda-portrait] Maya ;; Owns __@m2b 40%__
- @m3 ![polar-portrait] Leo ;; Owns __@m3b 10%__
--- @ov
# In 2026, Ben __@ov0 gives the bakery an oven__
[left 36]
image oven 1:1 w=440
[right]
big @o1 His capital account starts at __@o1b $24,000__
list plain
- @o2 The oven is worth __@o2b=yellow $22,000__
- @o3 Its tax basis is __@o3b $15,000__
- @o4 Item L uses __@o4b* the tax basis__, never the value
- @o5 So his account __@o5b goes up by $15,000__
--- @ln
# What if the oven __@ln0 came with a loan__?
[left 36]
image loan 1:1 w=440
[right]
eq @l2 $15,000 | @l3 - $5,000 | @l4 = ((@l4+0.3=black $10,000))
list plain
- @l5 If the bakery takes over a loan, __@l5b subtract it__
- @l6 Ben's oven has no loan, // so __@l6b all $15,000 goes in__
```

This is Three Paws Bakery, and it [m0] has three partners. [m1] Ben owns [m1b] 50%, [m2] Maya owns [m2b] 40%, [m3] and Leo owns [m3b] just 10%. We'll build Ben's capital account for 2026. [ov] That year, Ben [ov0] gives the bakery an oven. [o1] His account starts at [o1b] $24,000. [o2] The oven is worth [o2b] $22,000. [o3] But its tax basis, which is what he paid, less the depreciation that he's taken, is only [o3b] $15,000. [o4] Item L always uses [o4b] the tax basis, and never what something is worth. [o5] So his account [o5b] goes up by $15,000. [ln] What if the oven [ln0] came with a loan? Say that Ben still owed $5,000 on it, and the bakery took that over. [l2] Then you'd start with $15,000, [l3] take off the $5,000, [l4] and add just $10,000. [l5] So if the bakery takes over a loan, [l5b] you subtract it. [l6] But Ben's oven has no loan, [l6b] so all $15,000 goes in.

## The year, and what he takes out (year)

```screen
# Next comes __@y0 his share of the year__
table Ben's 50% of the year | His capital account
- @y1 Ordinary business income | ((@y1b $40,000))
- @y2 Tax-exempt interest | ((@y2b 1,000))
- @y3 Section 179 deduction | ((@y3b=black (10,000)))
- @y4 A city fine | ((@y4b=black (1,000)))
- @y5 (total) The year adds | ((@y5b $30,000))
--- @ex
# Two of those __@ex0 never reach his tax bill__
buckets h=200
- @e1 ![city-bond] __@e1+0.3 Tax-exempt interest__
  - @e1b Nobody is taxed on it
  - @e2 But the money is his, // so the account __@e2b* goes up__
- @e3 ![bills] __@e3+0.3 A city fine__
  - @e3b Nobody can deduct it
  - @e4 But the money is gone, // so the account __@e4b* goes down__
--- @dd
# Then Ben __@dd0 takes something out__
cards h=220
- @d1 ![cash] Cash ;; __@d1b $20,000__
- @d2 ![one-van] An old van ;; Worth $14,000 // __@d2b* Tax basis: $9,000__
eq @d3 $20,000 | @d4 + $9,000 | @d5 = ((@d5+0.3=black $29,000))
text @d6 This is called __@d6b a distribution__
--- @br
# Here is __@br0 Ben's whole year__
bridge h=400 $
- @b1 (start) January 1 | ((@b1b=black 24000))
- @b2 The oven | ((@b2b +15000))
- @b3 His share // of the year | ((@b3b +30000))
- @b4 What he // took out | ((@b4b=black -29000))
- @b5 (total) December 31 | ((@b5b 40000))
```

Next comes [y0] his share of the year. [y1] Half of the bakery's ordinary business income, which is its everyday profit, is [y1b] $40,000. [y2] His share of some tax-exempt interest adds [y2b] $1,000. [y3] The Section 179 deduction, for equipment that's written off at once, takes away [y3b] $10,000. [y4] And his share of a city fine takes away [y4b] $1,000. [y5] So in all, the year adds [y5b] $30,000. [ex] But two of those [ex0] never reach his tax bill. Why do they count? [e1] Take the tax-exempt interest. [e1b] Nobody is taxed on it. [e2] But the money belongs to Ben, so his account [e2b] goes up. [e3] And take the fine. [e3b] Nobody can deduct it. [e4] But that money is gone, so his account [e4b] goes down. [dd] Later in the year, Ben [dd0] takes something out. [d1] He takes [d1b] $20,000 in cash, [d2] and an old van. It's worth $14,000, but the bakery's basis in it is [d2b] $9,000, and once again, you use the basis. [d3] So that's $20,000, [d4] plus $9,000, [d5] or $29,000 in all. [d6] What a partner takes out is called [d6b] a distribution. [br] Now look at [br0] Ben's whole year. [b1] He starts at [b1b] $24,000. [b2] The oven adds [b2b] $15,000. [b3] His share of the year adds [b3b] $30,000. [b4] He takes out [b4b] $29,000. [b5] And he ends at [b5b] $40,000. That's the number that goes in item L.

## His basis is another number (basis)

```screen
# A capital account is __@q0=yellow not his basis__
[left 38]
image two-books 1:1 w=480
[right]
big @q1 His basis in the partnership // is called __@q1b* outside basis__
list plain
- @q2 It limits __@q2b the losses he can deduct__
- @q3 It decides if __@q3b cash he takes out is taxed__
- @q4 It also counts __@q4b* his share of the debt__
--- @st
# The bakery owes a bank __@st0 $120,000__
stack max=100000 Ben's capital account: $40,000
- @s1 gray 40000 __@s1b $40,000__ ;; What we just built
stack max=100000 Ben's outside basis
- @s2 gray 40000 $40,000 ;; The same amount
- @s3 green 60000 __@s3b $60,000__ ;; His 50% of the loan
eq @s4 $40,000 + $60,000 | @s5 = ((@s5+0.3 $100,000))
--- @mv
# So __@mv0 what moves each one__?
table For Ben | Capital account | Outside basis
- @v1 What he puts in | Yes | @v1b Yes
- @v2 What he earns | Yes | @v2b Yes
- @v3 What he takes out | Yes | @v3b Yes
- @v4 His share of the debt | __@v4b=yellow No__ | @v4c __@v4c+0.2* Yes__
--- @by
# One more gap: __@by0 a partner who bought in__
[left 36]
image seat-for-sale 1:1 w=460
[right]
big @by1 Say you buy __@by1b another partner's share__
list plain
- @by2 You take over __@by2b their capital account__
- @by3 But your outside basis __@by3b* starts with the price__
```

So is that Ben's basis in the partnership? [q0] No. It's a different number. [q1] A partner's basis is called [q1b] outside basis. [q2] It limits [q2b] the losses that he can deduct. [q3] And if he takes out cash, it decides [q3b] whether that cash is taxed. [q4] It also counts one thing that a capital account never does: [q4b] his share of the debt. [st] The bakery owes a bank [st0] $120,000. For now, that's its only debt. [s1] Ben's capital account is [s1b] $40,000. [s2] For his outside basis, start with that same $40,000, [s3] and add his half of the loan, [s3b] $60,000. [s4] Together, [s5] that's $100,000. [mv] So [mv0] what moves each one? [v1] What he puts in [v1b] moves both of them. [v2] So does what he earns, [v2b] and that includes the losses. [v3] And so does [v3b] what he takes out. [v4] But his share of the debt [v4b] is never in his capital account. [v4c] It's only in his outside basis. [by] There can be one more gap, for [by0] a partner who bought in. [by1] Say that you buy [by1b] another partner's share. [by2] You take over [by2b] their capital account, just as it is. [by3] But your outside basis [by3b] starts with the price that you paid.

## An account below zero (below)

```screen
# Now look at __@my0 Maya's capital account__
[left 34]
image salary-or-draw 1:1 w=420
[right]
table Maya, 40% | 2026
- @n1 January 1 | $6,000
- @n2 Her share of the year | 24,000
- @n3 Cash that she took out | (55,000)
- @n4 (total) December 31 | ((@n4b=black ($25,000)))
--- @zz
# Is that __@zz0 a mistake__?
svg h=420
<text class="ax" x="400" y="34" text-anchor="middle" data-at="z0">$0</text>
<path d="M400 52V330" stroke="var(--text)" stroke-width="3" data-at="z0" />
<g data-at="z1"><bar x="100" y="90" width="300" class="gray" /></g>
<g data-at="z1"><text x="440" y="134" hl="z1b=yellow">Her capital account: -$25,000</text></g>
<g data-at="z2"><bar x="100" y="225" width="576" class="green" /></g>
<g data-at="z2"><text x="716" y="269" hl="z2b">Her 40% of $120,000: $48,000</text></g>
<g data-at="z3"><text x="400" y="400" ring="z3b">Her outside basis: $23,000</text></g>
--- @wy
# She took out cash that __@wy0 the bakery had borrowed__
[left 38]
image preparer 1:1 w=480
[right]
list
- (x@r1) @r1 __@r1b=yellow Don't change__ the account to zero
- (x@r2) @r2 __@r2b=yellow Don't add__ the loan to it
- (v@r3) @r3 __@r3b* Leave it__, and write down why
text @r4 Only outside basis __@r4b can never be below zero__
```

Now look at [my0] Maya's capital account. [n1] It starts the year at $6,000. [n2] Her 40% of the year adds $24,000. [n3] Then she takes out $55,000 in cash. [n4] And that leaves her [n4b] $25,000 below zero. [zz] So is that [zz0] a mistake? [z0] Here's zero. [z1] Her capital account is [z1b] $25,000 under it. [z2] But her share of the loan, 40% of $120,000, is [z2b] $48,000. [z3] Add that, and her outside basis is [z3b] $23,000. So no, it's not a mistake. [wy] She just took out cash that [wy0] the bakery had borrowed. So if you review this return, and the software warns you about her account, [r1] [r1b] don't change it to zero. [r2] [r2b] Don't add the loan to it, either. [r3] [r3b] Leave it, and write down why. [r4] A capital account can go below zero. [r4b] Outside basis never can.

## All the partners together (total)

```screen
# Maya also gets __@gp0 $20,000 for running the kitchen__
[left 34]
image mixer 1:1 w=420
[right]
big @g1 A __@g1b* guaranteed payment__: // she gets it with or without a profit
list plain
- @g2 It is pay, so it is __@g2b=yellow not in her capital account__
- @g3 The bakery deducts it __@g3b before it splits the profit__
- @g4 And paying it __@g4b is not a distribution__
--- @tt
# Now __@tt0 add up all three accounts__
table Capital account | December 31, 2026
- @t1 Ben | $40,000
- @t2 Maya | (25,000)
- @t3 Leo | 10,000
- @t4 (total) All three partners | ((@t4b $25,000))
--- @mm
# Schedule M-2 has to __@mm0 show the same total__
table Schedule M-2, for the whole bakery | 2026
- @k1 January 1 | $38,000
- @k2 Put in: Ben's oven | 15,000
- @k3 The year, __@k3b without Maya's $20,000__ | 60,000
- @k4 Taken out | (88,000)
- @k5 (total) December 31 | ((@k5b $25,000))
```

Maya also gets [gp0] $20,000 a year for running the kitchen. [g1] She gets that with or without a profit, so it's called [g1b] a guaranteed payment. [g2] It's pay for her work, so it's [g2b] not in her capital account. [g3] The bakery deducts it [g3b] before it splits the profit. [g4] And when it pays her, [g4b] that's not a distribution. [tt] Now [tt0] add up all three accounts. [t1] Ben ends at $40,000. [t2] Maya ends $25,000 below zero, [t3] and Leo ends at $10,000. [t4] Together, that's [t4b] $25,000. [mm] Schedule {M-2|M two} follows the capital of the whole bakery, and it has to [mm0] show the same total. [k1] Together, the three accounts start at $38,000. [k2] Ben's oven adds $15,000. [k3] The year adds $60,000, [k3b] without Maya's pay. [k4] The partners take out $88,000, [k5] and it ends at [k5b] $25,000. The two agree.

## Bills that have to wait (wait)

```screen
# The bakery and its partners __@ow0 count money differently__
buckets h=210
- @w1 ![bakery] The bakery
  - @w1b Uses __@w1c the accrual method__
  - @w2 Deducts a bill when __@w2b it owes it__
- @w3 ![panda-portrait] Its partners
  - @w3b Use __@w3c the cash method__
  - @w4 Count income when __@w4b they are paid__
--- @tl
# In December, it owes __@tl0 Leo some rent__
timeline 0..2 pad=0
- @u1 year gray 0..1 December 2026
- @u2 year green 1..2 January 2027
- @u3 1 ^ w=300 December 31 ;; The rent is owed
- @u4 1.5 ^ w=300 January 15 ;; The rent is paid
text @u5 Leo is taxed on it __@u5b in 2027__, when he is paid
--- @yy
# So the bakery __@yy0 has to wait, too__
[left 38]
image seesaw 1:1 w=480
[right]
big @u7 __@u7b* The matching rule__ // for related parties
list plain
- @u8 Without it: deducted __@u8b=yellow in 2026__, // and taxed __@u9=yellow a year later__
- @u6 With it: deducted and taxed __@u6b in 2027__
--- @rl
# Who is __@rl0 related__?
table The business is | Related if you own | Rent to a 10% owner
- @r1 A partnership | __@r1b* Any share at all__ | @r1c Waits
- @r2 An S corporation | __@r2b* Any share at all__ | @r2c Waits
- @r3 Most C corporations | __@r3b=yellow More than 50%__ | @r3c __@r3d Does not wait__
```

Now for the second check, bills that aren't paid yet. The bakery and its partners [ow0] count money differently. [w1] The bakery [w1b] uses [w1c] the accrual method. [w2] It normally deducts a bill when [w2b] it owes it, paid or not. [w3] But its partners [w3b] use [w3c] the cash method. [w4] They count income when [w4b] they're paid. [tl] Say that the bakery owes [tl0] Leo some rent. [u1] [u3] It's owed on December 31, 2026, [u2] [u4] and paid on January 15, 2027. [u5] Leo is taxed on it [u5b] in 2027, when he gets it. [yy] So the bakery [yy0] has to wait, too. [u7] That's [u7b] the matching rule for related parties. [u8] Without it, a business could deduct its owner's rent [u8b] in 2026, and the owner would be taxed [u9] a year later. People could do that on purpose, every year. [u6] With the rule, it's deducted and taxed [u6b] in 2027. [rl] But who is [rl0] related? [r1] In a partnership, a partner with [r1b] any share at all. So Leo's 10% is enough, [r1c] and his rent waits. [r2] In an S corporation, it's the same for [r2b] any shareholder. [r2c] The rent waits. [r3] But in most C corporations, a shareholder needs [r3b] more than 50% of the stock. [r3c] So with a 10% owner, [r3d] the rent doesn't wait.

## Two kinds that don't wait (two)

```screen
# First, __@gg0 a guaranteed payment__ doesn't wait
[left 34]
image salary-or-draw 1:1 w=420
[right]
big @h1 Maya's $20,000, paid in January 2027
table Who | Counts it in
- @h2 The bakery deducts it | __@h2b 2026__
- @h3 Maya is taxed on it | __@h3b 2026__
text @h4 The years __@h4b* already match__
--- @bn
# Second, __@bn0 a bonus that is paid soon enough__
big @i1 For an employee who __@i1b owns no part__ of the business
timeline 0..6 pad=0
- @i1 0 w=300 December 31, 2026 ;; The bonus is owed
- @i2 span green 0..2.5 __@i2b* 2½ months__
- @i3 2.5 w=300 __@i3b March 15, 2027__ ;; The last day
- @i4 span gray 2.5..6 Later
list plain
- @i5 Paid by then: __@i5b deducted in 2026__
- @i6 Paid later: __@i6b=yellow deducted when it is paid__
```

Two kinds of bills don't wait. The first is [gg0] a guaranteed payment. [h1] Say that the bakery pays Maya's $20,000 in January 2027. [h2] It still deducts that in 2026, [h2b] the year when it owed it. [h3] And Maya is taxed on it [h3b] in 2026, too, even though the money hasn't come yet. [h4] So [h4b] the years already match. [bn] The second is [bn0] a bonus that's paid soon enough. [i1] This one is for an employee who [i1b] owns no part of the business. [i2] It has to be paid within [i2b] two and a half months after the year ends. [i3] Here, that means by [i3b] March 15, 2027. [i5] If it's paid by then, [i5b] the bakery deducts it in 2026. [i4] [i6] And if it's paid later, [i6b] it's deducted when it's paid.

## Five bills, one by one (five)

```screen
# The bakery owes __@fv0 five bills__ on December 31, 2026
table What it owes | Paid in 2027 | Amount
- @f1 Rent to Leo, for a storeroom | January 15 | $9,000
- @f2 Interest to Ben, on a loan now paid back | January 15 | 2,000
- @f3 Maya's guaranteed payment | January 15 | 20,000
- @f4 A bonus for Nora, a baker | February 10 | 7,000
- @f5 A bonus for Sam, a cashier | April 20 | 3,000
- @f6 (total) All five | | ((@f6b=black $41,000))
--- @an
# So which ones are __@an0 deducted in 2026__?
table The bill | Why | In 2026
- @c1 Leo's rent | A partner, __@c1b even with 10%__ | @c1c ((@c1c+0.2=black $0))
- @c2 Ben's interest | __@c2b A partner__ | @c2c ((@c2c+0.2=black 0))
- @c3 Maya's pay | __@c3b A guaranteed payment__ | @c3c ((@c3c+0.2 20,000))
- @c4 Nora's bonus | Not an owner, __@c4b and on time__ | @c4c ((@c4c+0.2 7,000))
- @c5 Sam's bonus | Not an owner, __@c5b=yellow but too late__ | @c5c ((@c5c+0.2=black 0))
- @c6 (total) Deducted | | ((@c6b $27,000))
```

On December 31, 2026, the bakery owes [fv0] five bills. [f1] It owes Leo $9,000 of rent, for a storeroom. [f2] It owes Ben $2,000 of interest, on a loan that it's already paid back. [f3] And it owes Maya her $20,000. It pays all three on January 15. [f4] It also owes a $7,000 bonus to Nora, a baker, who's paid on February 10, [f5] and a $3,000 bonus to Sam, a cashier, who's paid on April 20. [f6] In all, that's [f6b] $41,000. [an] So which ones are [an0] deducted in 2026? [c1] Leo is a partner, [c1b] even with 10%, so his rent waits. [c1c] That's zero. [c2] Ben is [c2b] a partner, too, so his interest waits. [c2c] Zero again. [c3] Maya's is [c3b] a guaranteed payment, so it doesn't wait. [c3c] That's $20,000. [c4] Nora isn't an owner, [c4b] and the bonus came on time. [c4c] That's another $7,000. [c5] Sam isn't an owner, either, [c5b] but April 20 is too late. [c5c] So that's zero for 2026. [c6] The bakery deducts [c6b] $27,000.

## Fix the return (fix)

```screen
# The draft return __@dr0=yellow deducted all five__
[left 36]
image marked-return 1:1 w=440
[right]
eq @x1 $41,000 | @x2 - $27,000 | @x3 = ((@x3+0.3 $14,000))
list plain
- @x4 Its deductions are $14,000 __@x4b too high__
- @x5 So its profit is $14,000 __@x5b too low__
--- @cp
# The fix reaches __@cp0 the capital accounts__, too
cards h=200
- @p1 ![bakery] The bakery's profit ;; Goes up by __@p1b $14,000__
- @p2 ![brown-portrait] Ben's 50% of that ;; __@p2b $7,000__
- @p3 ![ledger] His capital account ;; $40,000 + $7,000 // = __@p3b* $47,000__
--- @mo
# Schedule M-1 explains __@mo0 why the books differ__
buckets h=200
- @j1 ![calendar] __@j1+0.3 2026__
  - @j2 The books deduct $14,000, // and the return does not
  - @j3 Schedule M-1 __@j3b* adds $14,000__
- @j4 ![cash] __@j4+0.3 2027, when it is paid__
  - @j5 The return deducts $14,000, // and the books do not
  - @j6 Schedule M-1 __@j6b* takes off $14,000__
```

Now, the draft return [dr0] deducted all five bills. [x1] That's $41,000, [x2] and only $27,000 is right. [x3] So it's $14,000 off. [x4] The deductions are [x4b] too high, [x5] and the profit is [x5b] too low. [cp] And the fix reaches [cp0] the capital accounts, too. [p1] The bakery's profit goes up by [p1b] $14,000. [p2] Ben's half of that is [p2b] $7,000. [p3] So his capital account doesn't end at $40,000 any more. It ends at [p3b] $47,000. [mo] The bakery's own books still show all five bills as costs of 2026. So Schedule {M-1|M one} has to explain [mo0] why the books differ from the return. [j1] In 2026, [j2] the books deduct the $14,000, and the return doesn't. [j3] So the schedule [j3b] adds it. [j4] In 2027, when those bills are paid, [j5] it's the other way around. [j6] So the schedule [j6b] takes it off.

## Both checks on one screen (recap)

```screen
# Two checks at year-end
recap
- @z1 :scale: In and out | @z1b At __@z1c* tax basis__, never at value
- @z2 :landmark: Debt | @z2b Only in __@z2c* outside basis__
- @z3 :circle-minus: Below zero | @z3b Fine, __@z3c* if outside basis is not__
- @z4 :link: All partners | @z4b Add up to __@z4c* Schedule M-2__
- @z5 :users: Owed to a partner | @z5b Deducted __@z5c* when the partner counts it__
- @z6 :clock: No waiting | @z6b __@z6c* Guaranteed payments__, and staff bonuses // paid by March 15
```

Here are both checks on one screen. [z1] What a partner puts in or takes out [z1b] goes in at [z1c] its tax basis, never at its value. [z2] Debt [z2b] counts only in [z2c] outside basis. [z3] An account below zero [z3b] is fine, [z3c] as long as outside basis isn't. [z4] All the partners' accounts [z4b] add up to [z4c] Schedule {M-2|M two}. [z5] A bill that's owed to a partner [z5b] is deducted [z5c] when the partner counts it as income. [z6] And two kinds don't wait: [z6b] [z6c] guaranteed payments, and staff bonuses paid by March 15.

## Where to go next (outro)

[links] So before you deduct a bill that hasn't been paid, look at who it's owed to. [next] In the next video, we'll follow cash as it comes out of a partnership, and see when a partner is taxed on it.
