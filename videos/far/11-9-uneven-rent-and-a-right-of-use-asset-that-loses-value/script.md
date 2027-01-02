---
number: 11.9
title: Uneven rent, and a right-of-use // asset that loses value
subtitle: Two reasons why the asset and the liability differ
bear: fishing
voice: Wren
spoken: shine
links: Lease Accounting: the chapter, practice questions, and simulations
---

## The same at first, and then not (hook)

```screen
# They may start the same, __@a0 and then move apart__
[left 38]
image rou-asset-drift-scales 1:1 w=500
[right]
list plain
- @a1 The lease liability: __@a1b what you still owe__
- @a2 The right-of-use asset: __@a2b what you may still use__
big @a3 Two things move them apart
list plain
- @a4 __@a4b* Uneven rent__
- @a5 __@a5b=yellow* A loss in value__
--- @xp
# Xponential Fitness __@xp0 left some of its studios__
[left 38]
image exercise-bike 1:1 w=480
[right]
big @b1 In 2025, it wrote down its right-of-use // assets by __@b1b=yellow $6.8 million__
table End of 2025 | In millions
- @b2 Right-of-use assets | __@b2b $13.7__
- @b3 Lease liabilities | __@b3b* $18.9__
small Rounded, from Xponential Fitness's Form 10-K for 2025
```

On day one of an operating lease, two amounts [a0] may be the same. [a1] One is the lease liability, and that's [a1b] what you still owe. [a2] The other is the right-of-use asset, and that's [a2b] the space that you may still use. But then they move apart, [a3] and there are two reasons for it. [a4] The first is [a4b] uneven rent, such as rent that goes up every year. [a5] The second is that the asset [a5b] loses value. [xp] Look at Xponential Fitness, a company with several brands of fitness studios. It [xp0] got out of some of its studios. [b1] So in 2025, it wrote down its right-of-use assets by [b1b] $6.8 million. [b2] At the end of the year, those assets were [b2b] $13.7 million, [b3] and it still owed [b3b] $18.9 million on its leases. [title] In this video, we'll look at both reasons, with a studio and a gym. The studio's [rent] rent goes up every year. We'll work out [year1] its first year, then [years] all four, and see what changes when [down] the rent goes down. Then the gym [test] loses its customers. We'll test [loss] its asset, write it down, and work out [after] what the lease costs after that.

## The studio: rent that goes up (rent)

```screen
# Grizzly Fitness Inc. __@c0 rents a studio__
[left 38]
image coins 1:1 w=460
[right]
list plain
- @c1 Four years, and __@c1b an operating lease__
- @c2 Rent on December 31 of Year 1: __@c2b $30,000__
- @c3 Then __@c3b $10,000 more__ every year
- @c4 It can borrow at __@c4b 6%__
--- @da
# On day one, __@da0 the two are the same__
timeline 0..4
- @d1 1 w=300 Year 1 ends ;; __@d1+0.3 $30,000__
- @d2 2 w=300 Year 2 ends ;; __@d2+0.3 $40,000__
- @d3 3 w=300 Year 3 ends ;; __@d3+0.3 $50,000__
- @d4 4 w=300 Year 4 ends ;; __@d4+0.3 $60,000__
text @d5 Together, at 6%, they are worth ((@d5b $153,408)) today
text @d6 That is the liability, __@d6b and the asset__
--- @co
# But the cost __@co0 is the same every year__
columns h=330 $
- (legend) gray Rent paid
- (legend) green Lease cost
- @e1 Year 1 | 30000 | 45000
- @e2 Year 2 | 40000 | 45000
- @e3 Year 3 | 50000 | 45000
- @e4 Year 4 | 60000 | 45000
eq @e5 $180,000 | @e6 ÷ 4 years | @e7 = ((@e7+0.4 $45,000))
```

Grizzly Fitness [c0] rents a small studio. [c1] The lease runs for four years, and it's [c1b] an operating lease. [c2] The first rent is [c2b] $30,000, at the end of Year 1. [c3] After that, it goes up by [c3b] $10,000 every year. [c4] And Grizzly can borrow at [c4b] 6%. [da] On day one, bring each payment back to today: [d1] $30,000, [d2] $40,000, [d3] $50,000, [d4] and $60,000. [d5] Together, they're worth [d5b] $153,408. [d6] That's the lease liability, [d6b] and here it's the right-of-use asset, too, [da0] so the two are the same. [co] Now, what does the studio cost each year? [e1] The rent goes up [e2] every [e3] single [e4] year. But in an operating lease, [co0] the cost is the same every year. [e5] All the rent together is $180,000. [e6] Spread it over four years, [e7] and the cost is $45,000 a year.

## Year 1 of the studio (year1)

```screen
# First, __@f0 the liability__
table Year 1 | Lease liability
- @f1 At the start | $153,408
- @f2 Interest, at 6% | __@f2b 9,204__
- @f3 Rent paid | __@f3b (30,000)__
- @f4 (total) At the end | ((@f4b $132,612))
--- @as
# Then __@as0 the asset__
eq @g1 $45,000 | @g2 - $9,204 | @g3 = ((@g3b $35,796))
table Year 1 | Right-of-use asset
- @g4 At the start | $153,408
- @g5 The cost, less the interest | __@g5b (35,796)__
- @g6 (total) At the end | ((@g6b $117,612))
--- @ga
# The asset is __@ga0 $15,000 lower__
bridge h=390 $
- @h1 (start) The // liability | 132612
- @h2 Accrued // rent | ((@h2b -15000))
- @h3 (total) The // asset | 117612
eq @h4 Cost $45,000 | @h5 - paid $30,000 | @h6 = __@h6b $15,000__
--- @en
# The entry __@en0 for Year 1__
journal December 31, Year 1
- @i1 Dr __@i1+0.3 Lease expense__ | 45,000
- @i2 Dr __@i2+0.3 Lease liability__ | 20,796
- @i3 Cr __@i3+0.3 Right-of-use asset__ | 35,796
- @i4 Cr __@i4+0.3 Cash__ | 30,000
```

Take Year 1. Start with [f0] the liability, because it works like any loan. [f1] It was $153,408. [f2] Add the interest at 6%, [f2b] $9,204, [f3] and take off the rent, [f3b] $30,000. [f4] So at the end of Year 1, Grizzly owes [f4b] $132,612. [as] Now [as0] the asset. It goes down by whatever keeps the cost flat. [g1] The cost is $45,000. [g2] $9,204 of that is the interest, [g3] so the other [g3b] $35,796 has to come off the asset. [g4] It was $153,408, [g5] [g5b] and that leaves [g6] [g6b] $117,612. [ga] Look at the two now. [h1] The liability is $132,612, [h3] and the asset is [ga0] $15,000 lower. [h2] Where does that come from? [h4] The studio cost $45,000, [h5] and Grizzly paid $30,000. [h6] So [h6b] $15,000 of the cost isn't paid yet. [h2b] That's called accrued rent. [en] And here's [en0] the entry. [i1] Debit lease expense for the flat $45,000. [i2] Debit the lease liability for $20,796, which is the rent less the interest. [i3] Credit the right-of-use asset for $35,796, [i4] and credit cash for the $30,000.

## All four years (years)

```screen
# The gap grows, __@j0 and then it closes__
table End of | Rent paid | Liability | Asset | The gap
- @j1 Year 1 | $30,000 | $132,612 | $117,612 | __@j1b $15,000__
- @j2 Year 2 | __@j2a 40,000__ | 100,569 | 80,569 | __@j2b 20,000__
- @j3 Year 3 | __@j3a 50,000__ | 56,603 | 41,603 | __@j3b 15,000__
- @j4 Year 4 | __@j4a 60,000__ | 0 | 0 | __@j4b* 0__
--- @li
# The two lines __@li0 meet again at the end__
chart h=520 x=0..4 y=0..160000:40000 $ xt="0 Start, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4"
- @k1 line dark 0,153408 1,132612 2,100569 3,56603 4,0 at=2.7,125000 to=2.1 ;; Lease liability
- @k2 line green 0,153408 1,117612 2,80569 3,41603 4,0 at=0.75,50000 to=1.6 ;; Right-of-use asset
- @k3! ring 2,90569
- @k4! ring 4,0
```

Keep going, and watch the gap. [j1] After Year 1, it's [j1b] $15,000. [j2] In Year 2, the rent is [j2a] $40,000. That's still less than the cost, so the gap grows to [j2b] $20,000. [j3] In Year 3, the rent is [j3a] $50,000. Now it's more than the cost, and the gap goes back to [j3b] $15,000. [j4] And in Year 4, the last rent of [j4a] $60,000 [j0] closes it. [j4b] Everything is zero. [li] You can see it in a chart, too. [k1] The liability is the line on top, and it only ends when the last rent is paid. [k2] The asset is below it, all the way down. [k3] They're furthest apart after Year 2, [k4] and [li0] they meet again when the lease ends.

## What if the rent goes down? (down)

```screen
# Turn it around: __@l0 the rent goes down__
[left 38]
image coins-down 1:1 w=480
[right]
list plain
- @l1 Year 1: __@l1b $60,000__
- @l2 Then $50,000, $40,000, __@l2b and $30,000__
text @l3 It is still $180,000, // so the cost is __@l3b* still $45,000 a year__
--- @pr
# Now the asset is __@pr0 $15,000 higher__
bridge h=390 $
- @m1 (start) The // liability | 107958
- @m2 Prepaid // rent | ((@m2b +15000))
- @m3 (total) The // asset | 122958
eq @m4 Paid $60,000 | @m5 - cost $45,000 | @m6 = __@m6b $15,000__
--- @fr
# If the first year is free, __@A6b* the liability goes up__
text @A0 No rent in Year 1, __@A0b then $60,000 a year__
table Year 1 | Liability | Asset
- @A1 At the start | $151,303 | $151,303
- @A2 Interest, at 6% | __@A2b 9,078__ |
- @A3 Rent paid | __@A3b 0__ |
- @A4 $45,000 less the interest | | __@A4b (35,922)__
- @A5 (total) At the end | ((@A5b $160,381)) | __@A5c $115,381__
--- @ru
# So __@ru0 compare the cost with the cash__
buckets h=200
- @n1 ![coins] The rent goes up
  - @n2 The cost is ahead
  - @n3 Accrued rent: __@n3b the asset is lower__
- @n4 ![coins-down] The rent goes down
  - @n5 The cash is ahead
  - @n6 Prepaid rent: __@n6b* the asset is higher__
```

What if you turn it around, and [l0] the rent goes down? [l1] Say Grizzly pays [l1b] $60,000 in Year 1, [l2] then $50,000, $40,000, [l2b] and $30,000. [l3] That's still $180,000 in all, so the cost is [l3b] still $45,000 a year. [pr] At the end of Year 1, [m1] the liability is $107,958, [m3] and the asset is $122,958. [pr0] This time, it's the asset that's higher. [m2] Why? [m4] Grizzly paid $60,000, [m5] and the cost was only $45,000. [m6] So it paid [m6b] $15,000 ahead. [m2b] That's called prepaid rent. [fr] And what if the first year is free? [A0] Say there's no rent in Year 1, [A0b] and then it's $60,000 a year. [A1] Today, that's worth $151,303. [A2] In Year 1, the liability gets its interest, [A2b] $9,078, [A3] but no payment [A3b] takes anything off. [A5] So the liability [A6b] goes up, [A5b] to $160,381. [A4] The asset still goes down, [A4b] because the year still costs $45,000, [A5c] and it ends at $115,381. [ru] So for any uneven rent, [ru0] compare the cost with the cash. [n1] When the rent goes up, [n2] the cost is ahead of the cash. [n3] That's accrued rent, and [n3b] the asset is lower than the liability. [n4] When the rent goes down, [n5] the cash is ahead. [n6] That's prepaid rent, and [n6b] the asset is higher.

## The gym loses its customers (test)

```screen
# Grizzly Fitness Inc. __@o0=yellow closes a gym__
[left 38]
image failed-store 1:1 w=500
[right]
big @o1 December 31, Year 2 // of a five-year operating lease
list plain
- @o2 Three rents left: __@o2b $50,000 a year__
- @o3 The liability, at 6%: __@o3b $133,651__
- @o4 The right-of-use asset: __@o4b $133,651__
text @o5 The closing is a sign // that __@o5b* the asset may have lost value__
--- @qu
# The test has __@qu0 two questions__
stairs
- @p1 Is the cash // less than the books? | @p1+1.2 No > No loss
- @p2 Is the fair value // less, too? | @p2+1.2 No > No loss
- @p3 (end) Write it down
--- @on
# First: __@on0 how much cash is still to come?__
stack max=133651 On the books: $133,651
- @q1 gray 110000 __@q1b $110,000__ ;; The cash, added up
- @q2 (hatch) 23651 __@q2b=yellow Too little__
text @q3 Add up the cash. __@q3b* Do not discount it__
--- @tw
# Then: __@tw0 what is it worth today?__
stack max=133651 On the books: $133,651
- @r1 gray 72000 __@r1b $72,000__ ;; Its fair value
- @r2 green 61651 ((@r2b $61,651)) ;; The impairment loss
```

Now the second reason. Grizzly also rents a gym downtown. People stop coming, and Grizzly [o0] closes it. [o1] It's the end of Year 2, and the lease was for five years. [o2] So three rents are left, [o2b] $50,000 a year. [o3] The liability is [o3b] $133,651, [o4] and the asset is [o4b] the same. Closing the gym is a sign that [o5] the asset [o5b] may have lost value. So you have to test it, just as you'd test a building or a machine. [qu] The test has [qu0] two questions. [p1] Is the cash that it will still bring in less than the amount on the books? [p2] If so, is the fair value less, too? [p3] Then you write it down. [on] Take the first question: [on0] how much cash is still to come? Grizzly can rent the space to somebody else. [q1] That would bring in [q1b] $110,000 over the three years. [q3] You just add that up, [q3b] and you don't discount it. [q2] It's less than $133,651, [q2b] so it's too little, and you go on. [tw] Now the second question: [tw0] what is the right to use the space worth today? [r1] Its fair value is [r1b] $72,000. [r2] So the impairment loss is the rest, [r2b] $61,651.

## Write down the asset, and only the asset (loss)

```screen
# The loss comes off __@s0 the asset__
journal December 31, Year 2
- @s1 Dr __@s1+0.3 Impairment loss__ | 61,651
- @s2 Cr __@s2+0.3 Right-of-use asset__ | 61,651
--- @ow
# It __@ow0 still owes all of its rent__
columns h=400 $
- @t1 green The asset | 72000
- @t2 gray The liability | ((@t2b=black 133651))
text @t3 An empty gym __@t3b* does not change what you owe__
--- @ne
# You __@ne0=yellow never write it back up__
[left 38]
image gym-weights 1:1 w=480
[right]
list plain
- @u1 In Year 3, the gym is popular again
- @u2 The asset could be worth __@u2b more than before__
text @u3 It makes no difference: // __@u3b* $72,000 is the new starting point__
```

Here's the entry. [s1] Debit an impairment loss for $61,651, [s2] and [s0] credit the right-of-use asset. [ow] And the liability? It doesn't change, because Grizzly [ow0] still owes all of its rent. [t1] The asset is down to $72,000, [t2] and the liability is [t2b] still $133,651. [t3] An empty gym [t3b] doesn't change what you owe to the landlord. [ne] What if things get better? [u1] Say that in Year 3, everybody wants that space again, [u2] and the right to use it is worth [u2b] more than it is now. [u3] Under U.S. GAAP, you [ne0] never write it back up. [u3b] The $72,000 is the new starting point.

## What the lease costs after that (after)

```screen
# From now on, __@v0 the cost has two parts__
eq @v1 $72,000 ÷ 3 years = | @v2 __@v2b $24,000__
small @v1 The asset, the same amount every year
eq @v3 $133,651 × 6% = | @v4 __@v4b $8,019__
small @v3 The interest on the liability
eq @v5 $24,000 + $8,019 | @v6 = ((@v6+0.4 $32,019))
--- @mi
# Three ways __@mi0=yellow to get Year 3 wrong__
table If you got | You used | The mistake
- @w1 $28,320 | 6% of the $72,000 | __@w1b=yellow Interest is on the liability__
- @w2 $24,000 | The asset alone | __@w2b=yellow The interest is missing__
- @w3 $50,000 | The old flat cost | __@w3b=yellow A write-down ends that__
--- @sh
# The cost __@sh0 gets smaller every year__
columns h=340 $ stacked
- (legend) gray Off the asset
- (legend) green Interest
- @x1 Year 3 | 24000 | 8019
- @x2 Year 4 | 24000 | 5500
- @x3 Year 5 | 24000 | 2830
text @x4 It is still __@x4b one line, and an operating lease__
--- @ck
# Check it: __@ck0 the cost equals the rent__
bridge h=390 $
- @y1 (start) The // loss | 61651
- @y2 Year 3 | +32019
- @y3 Year 4 | +29500
- @y4 Year 5 | +26830
- @y5 (total) Three // rents | ((@y5+0.5 150000))
```

After a write-down, the lease doesn't cost the same every year anymore. [v0] The cost has two parts now. [v1] The asset goes down by the same amount each year. That's $72,000 over three years, [v2] or [v2b] $24,000. [v3] Then you add the interest on the liability. 6% of $133,651 [v4] is [v4b] $8,019. [v5] Put the two together, [v6] and Year 3 costs $32,019. [mi] There are three ways [mi0] to get this wrong. [w1] If you got $28,320, you took 6% of the asset. [w1b] But interest is always on the liability. [w2] If you got $24,000, [w2b] the interest is missing. [w3] And if you got $50,000, you kept the old flat cost, [w3b] and a write-down puts an end to that. [sh] Look at the years that are left. [x1] The part from the asset stays at $24,000. [x2] The interest shrinks, [x3] so the whole cost [sh0] gets smaller every year. That's how a finance lease behaves. [x4] But this is [x4b] still an operating lease, with one line on the income statement. [ck] And you can check it. [y1] Take the loss of $61,651, [y2] and add the cost of Year 3, [y3] Year 4, [y4] and Year 5. [y5] It's $150,000, and that's [ck0] exactly the three rents that were left.

## Two reasons for a gap (recap)

```screen
# Two reasons __@rr for a gap__
recap
- @r1 :equal: The cost | @r1b All of the rent, __@z1* the same every year__
- @r2 :trending-up: The rent goes up | @r2b Accrued rent, __@z2* and a lower asset__
- @r3 :trending-down: The rent goes down | @r3b Prepaid rent, __@z3* and a higher asset__
- @r4 :search: The test | @r4b The cash, added up. __@z4* Then the fair value__
- @r5 :triangle-alert: The loss | @r5b Off the asset, __@z5=yellow* and never back up__
- @r6 :chart-column: The cost after that | @r6b An even part, __@z6* plus the interest__
```

So there are two reasons [rr] for a gap. [r1] In an operating lease, the cost is [r1b] all of the rent, [z1] the same every year. [r2] When the rent goes up, [r2b] you have accrued rent, [z2] and the asset is lower. [r3] When it goes down, [r3b] you have prepaid rent, [z3] and the asset is higher. [r4] When the asset may have lost value, [r4b] look at the cash first, added up, [z4] and then at the fair value. [r5] The loss comes [r5b] off the asset, [z5] and it never goes back up. [r6] And after that, the cost is [r6b] an even part of the asset, [z6] plus the interest.

## What comes next (outro)

[links] In a question like this, always work out the liability first. It acts like a loan, whatever happens to the asset. [next] In the next video, we'll look at leases that are short, leases inside a family of companies, and the note that lists all the rent to come.
