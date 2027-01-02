---
number: 11.7
title: Index-based rent // and a renewal
subtitle: One lease, measured twice
bear: globe
voice: Gillian
spoken: shine
links: Lease Accounting: the chapter, its practice questions, and a simulation
---

## Two things can change (hook)

```screen
# Two things can change __@a0 during a lease__
[left 38]
image price-basket 1:1 w=480
[right]
list plain
- @a1 The rent, when it __@a1b follows a price index__
- @a2 The years, when you __@a2b may stay longer__
big @a3 Do you measure the liability again?
list plain
- @a4 For the index: __@a4b=yellow no__
- @a5 For the years: __@a5b* yes__
--- @be
# The Bellagio has __@be0 both in one lease__
logo mgm-resorts
timeline pad=0 0..50
- @b2 span green 0..30 30 years, from 2019
- @b3 span gray 30..40 10 more?
- @b4 span gray 40..50 And 10 more?
text @b1 MGM Resorts runs it, but __@b1b rents the building__
small MGM Resorts' Form 10-K for 2025
--- @in
# After ten years, the rent __@in0 follows an index__
logo mgm-resorts
list plain
- @c1 The first ten years: up __@c1b 2% a year__
- @c2 Then: "the __@c3=line greater of 2% and the CPI increase__"
- @c5 But only __@c5b up to a cap__
text @c4 CPI: the __@c4b* consumer price index__
small MGM Resorts' Form 10-K for 2025
```

Two things can change [a0] during a lease. [a1] One is the rent, when it [a1b] follows a price index. Prices go up, so your rent goes up. [a2] The other is the number of years, when you [a2b] may stay longer. [a3] So do you have to measure the lease liability again? [a4] If only the index moved, [a4b] no. [a5] If the years changed, [a5b] yes. [be] One famous building has [be0] both of these in its lease: the Bellagio, in Las Vegas. [b1] {MGM|M G M} Resorts runs the hotel, but it [b1b] rents the building. [b2] The lease began in 2019, for 30 years. [b3] Then {MGM|M G M} may stay for ten more, [b4] and then for another ten. [in] And look at how [in0] the rent goes up. [c1] For the first ten years, it's [c1b] 2% a year. [c2] After that, it goes up by [c3] 2%, or by the CPI if that's more, [c5] [c5b] up to a cap. [c4] The CPI is [c4b] the consumer price index, and it tracks what everyday things cost. [title] In this video, we'll follow a smaller lease for three years. We'll see [facts] what the contract says, and measure the liability on [dayone] day one. Then [index] the index goes up. We'll work out [before] what the company owes after two years. Then [plan] the plan changes, so we [again] measure again, see [why] why it's so much more, and look at [after] Year 3. At the end, there are [other] two more cases to know.

## The contract (facts)

```screen
# Polar Bakery Inc. __@d0 rents its building__
[left 38]
image baking 1:1 w=500
[right]
list plain
- @d1 Four years, from January 1, Year 1
- @d2 About __@d2b $80,000__ every December 31
- @d3 Then it __@d3b* may stay for four more__
- @d4 It can borrow at __@d4b 6%__
text @d5 None of the five tests is met: __@d5b an operating lease__
--- @re
# The rent __@re0 follows the CPI__
[left 38]
image price-basket 1:1 w=480
[right]
big @e1 The rent for a year is
eq @e1 $80,000 | @e2 × the index on January 1 | @e3 ÷ 200
text @e4 On day one, the index __@e4b is 200__
text @e5 So the rent for Year 1 is __@e5b* $80,000__
--- @ro
# This is __@ro0 what will happen__
timeline 0..8
- @f4 span green 0..4 The lease
- @f5 span gray 4..8 The four years it may add
- @f1 0 w=300 Year 1 begins ;; Index: __@f1b 200__
- @f2 1 ^ w=300 Year 2 begins ;; Index: __@f2b 205__
- @f3 2 w=300 Year 3 begins ;; Index: __@f3b 210__
text @f6 And on that last date, __@f6b* its plan changes__
```

Polar Bakery [d0] rents the building where it bakes. [d1] The lease is for four years, from January 1, Year 1. [d2] It pays [d2b] about $80,000 every December 31. [d3] And when the four years are over, it [d3b] may stay for four more. [d4] The rate inside the lease isn't known, so it uses the 6% [d4b] that it would pay to borrow. [d5] And none of the five tests is met, so this is [d5b] an operating lease. [re] Why only about $80,000? Because the rent [re0] follows the CPI. [e1] Each year, you take $80,000, [e2] times the index on January 1 of that year, [e3] divided by 200. [e4] And 200 is [e4b] what the index is on day one. [e5] So for Year 1, the rent is simply [e5b] $80,000. [ro] Here's [ro0] what will happen. [f4] Polar Bakery signs up for four years, [f5] with four more that it may add. [f1] The index starts at [f1b] 200. [f2] A year later, it's [f2b] 205. [f3] And when Year 3 begins, it's [f3b] 210. [f6] On that same date, [f6b] the bakery changes its plan.

## Day one (dayone)

```screen
# First, __@g0 how many years count?__
[left 38]
image bakery 1:1 w=480
[right]
table The years | Do they count?
- @g1 The first four | __@g1b Yes__ ;; It has to pay for them
- @g2 Four more | __@g2b=yellow Not now__ ;; It may still leave
text @g3 They count only if it is __@g3b* reasonably certain to stay__
--- @wh
# Which index __@wh0 do you use?__
[left 38]
image telescope 1:1 w=500
[right]
big @h1 Use the index __@h1b* on day one: 200__
list plain
- @h2 Do not guess __@h2b=yellow where prices will go__
- @h3 So every year counts as $80,000
--- @me
# Then __@me0 measure the liability__
eq @i1 $80,000 | @i2 × 3.465106 | @i3 = ((@i3+0.4 $277,208))
small @i2 Four payments, one at the end of each year, at 6%
journal January 1, Year 1
- @i4 Dr __@i4+0.3 Right-of-use asset__ | 277,208
- @i5 Cr __@i5+0.3 Lease liability__ | 277,208
```

On day one, Polar Bakery has to measure the liability. [g0] So how many years count? [g1] The first four do, [g1b] because it has to pay for them. [g2] The four more [g2b] don't count now. [g3] They would only count if the bakery were [g3b] reasonably certain to stay, and it isn't yet. [wh] Next, [wh0] which index do you use? [h1] You use the one you have [h1b] on day one, and that's 200. [h2] You may be sure that prices will go up, but [h2b] don't guess by how much. [h3] So for the liability, every year's rent is $80,000. [me] Now you can [me0] measure it. [i1] Take $80,000, [i2] times the 6% factor for four payments, 3.465106, [i3] and the liability is $277,208. [i4] Debit the right-of-use asset, because the bakery now has the use of the building. [i5] And credit the lease liability for the same amount.

## The index goes up (index)

```screen
# In Year 2, __@j0 the rent is higher__
[left 38]
image coins 1:1 w=460
[right]
big @j1 On January 1, Year 2, the index is __@j1b 205__
eq @j2 $80,000 × 205 | @j3 ÷ 200 | @j4 = ((@j4+0.4 $82,000))
--- @ex
# The extra $2,000 is __@ex0 an expense of Year 2__
stack max=82000 Rent for Year 2: $82,000
- @k1 gray 80000 $80,000 ;; Already in the liability
- @k2 green 2000 $2,000 ;; __@k2b Extra__
text @k3 The exam calls the extra __@k3b* variable lease cost__
text @k4 And the liability __@k4b does not change for it__
--- @fa
# It works the same way __@fa0 when prices fall__
table Index | Rent for the year | Lease cost | The liability
- @l1 205 | $82,000 | __@l1b $2,000 more__ | No change
- @l2 195 | __@l2b $78,000__ | __@l2c $2,000 less__ | __@l2d* No change__
```

A year goes by, and now [j0] the rent is higher. [j1] On January 1, Year 2, the index is [j1b] 205. [j2] So take $80,000, times 205, [j3] divided by 200, [j4] and the rent for Year 2 is $82,000. [ex] What do you do with the extra? [k1] $80,000 of this rent is already in the liability, from day one. [k2] The other $2,000 [k2b] isn't, [ex0] so it's simply an expense of Year 2. [k3] The exam calls it [k3b] variable lease cost. [k4] And the liability [k4b] doesn't change for it. You don't measure anything again. [fa] And what if [fa0] prices fall? [l1] We just saw the rent go up, and that made the lease cost [l1b] $2,000 more. [l2] If the index were 195, the rent would be [l2b] $78,000. Then the lease cost is [l2c] $2,000 less, [l2d] and the liability still doesn't change.

## What it owes after two years (before)

```screen
# Take the liability __@m0 through two years__
table The year | Interest at 6% | Comes off | What is left
- @m1 Day one | | | __@m1b $277,208__
- @m2 Year 1 | __@m2b $16,633__ | __@m2c $63,367__ | __@m2d 213,841__
- @m3 Year 2 | __@m3b 12,830__ | __@m3c 67,170__ | ((@m3d 146,671))
text @m4 What comes off: __@m4b $80,000, less the interest__
--- @mi
# The mistake: __@mi0=yellow taking off the whole $82,000__
table Year 2 | Right | Wrong
- @n1 At the start | $213,841 | $213,841
- @n2 Interest | 12,830 | 12,830
- @n3 Payment | __@n3b (80,000)__ | __@n3c=yellow (82,000)__
- @n4 (total) At the end | ((@n4b $146,671)) | @n4c $144,671
text @n5 The extra $2,000 __@n5b was never in there__
--- @ck
# Check it: __@ck0 two payments are left__
timeline 2..4
- @o0 2 w=300 Today ;; The end of Year 2
- @o1 3 w=300 Year 3 ends ;; __@o1+0.3 $80,000__
- @o1b 4 w=300 Year 4 ends ;; __@o1b+0.3 $80,000__
eq @o2 $80,000 × 1.833393 = | @o3 ((@o3+0.4 $146,671))
small @o2 Two payments, one at the end of each year, at 6%
```

Soon the plan will change, so you need to know what the bakery owes just before that. [m0] Take the liability through the two years. [m1] On day one, it's [m1b] $277,208. [m2] In Year 1, the interest at 6% is [m2b] $16,633. [m4] The rest of the $80,000 [m4b] comes off the liability, [m2c] and that's $63,367. [m2d] $213,841 is left. [m3] In Year 2, the interest is [m3b] $12,830. [m3c] So $67,170 comes off, [m3d] and $146,671 is left. [mi] There's one mistake to watch for in Year 2. The bakery paid $82,000, and it's easy to [mi0] take all of that off. [n1] Start with what was left, [n2] and add the interest. [n3] The right payment here [n3b] is $80,000. [n4] [n4b] That gives you $146,671. [n3c] With $82,000, [n4c] you'd get $144,671. [n5] But the extra $2,000 [n5b] was never in the liability, so it can't come off it. [ck] You can check this in one step. [o0] At the end of Year 2, [ck0] two payments are left: [o1] one in a year, [o1b] and one in two years. [o2] Take $80,000 times the 6% factor for two payments, [o3] and it's $146,671 again.

## The plan changes (plan)

```screen
# Then Polar Bakery Inc. __@p0 puts in new ovens__
[left 38]
image oven 1:1 w=500
[right]
big @p1 January 1, Year 3
list plain
- @p2 The ovens cost __@p2b $300,000__
- @p3 They will last ten years
- @p4 They are built into the walls
text @p5 It is now __@p5b* reasonably certain to stay__
--- @si
# So now __@si0 six years are left__
timeline pad=0 0..8
- @q1 span gray 0..2 Two are over
- @q2 span green 2..4 Two to go
- @q3 span green 4..8 The four it will add
- @q4 2 w=300 Year 3 begins
- @q5 8 w=300 Year 8 ends
text @q6 And __@q6b* the liability is measured again__
--- @do
# It must be something __@do0 the company did__
table What happened | Count the years again?
- @s1 The ovens went in | __@s1b* Yes, the bakery did that__
- @s2 Other rents in town went up | __@s2b=yellow No, the market did that__
- @s3 The index went up | __@s3b=yellow No, and it is not about years__
```

Now it's January 1, Year 3, and the bakery [p0] puts in new ovens. [p1] [p2] They cost [p2b] $300,000. [p3] They'll last ten years, [p4] and they're built into the walls. Would you leave after two years, and leave all that behind? [p5] No. So the bakery is now [p5b] reasonably certain to stay. [si] And that changes [si0] the years. [q1] Two of them are over. [q4] As Year 3 begins, [q2] two are left from the first four, [q3] and now the four more count, too. [q5] That's six years, to the end of Year 8. [q6] When the years change like this, [q6b] you measure the liability again. [do] But not everything lets you count the years again. It has to be something important that [do0] the company did itself. [s1] Putting in the ovens [s1b] is a good example. [s2] What if other rents in town go up, so this lease looks cheap? [s2b] That's the market, and on its own, it isn't enough. [s3] The same goes for [s3b] the index.

## Measure it again (again)

```screen
# Now __@t0 bring everything up to date__
table | On day one | On January 1, Year 3
- @t1 Payments left | 4 | __@t1b 6__
- @t2 The index | 200 | __@t2b 210__
- @t3 The rent | $80,000 | __@t3b $84,000__
- @t4 The rate | 6% | __@t4b 7%__
text @t5 The index alone changed nothing, // but __@t5b* now it goes in, too__
--- @ne
# The new liability is __@ne0 $400,389__
eq @u1 $80,000 × 210 | @u2 ÷ 200 | @u3 = ((@u3b $84,000))
eq @u4 $84,000 | @u5 × 4.766540 | @u6 = ((@u6+0.4 $400,389))
small @u5 Six payments, one at the end of each year, at 7%
--- @tw
# Two mistakes __@tw0=yellow leave something old in__
table If you got | You used | What is old
- @v1 $381,323 | $80,000 a year | __@v1b=yellow The index of day one__
- @v2 $413,055 | 6% | __@v2b=yellow The rate of day one__
```

So measure it again, and this time, [t0] bring everything up to date. [t1] On day one, there were four payments to make. Now [t1b] there are six. [t2] The index was 200, and now [t2b] it's 210. [t3] That makes the rent [t3b] $84,000. [t4] And the rate? By now, the bakery would pay [t4b] 7% to borrow for six years. [t5] This is the part that people forget. The index alone changed nothing. But once you measure again for another reason, [t5b] the new index goes in, too. [ne] Here's the math. [u1] $80,000, times 210, [u2] divided by 200, [u3] [u3b] is the new rent, $84,000. [u4] Take that $84,000, [u5] times the 7% factor for six payments, 4.766540, [u6] and the new liability is [ne0] $400,389. [tw] Two mistakes [tw0] leave something old in there. [v1] If you got $381,323, you used $80,000 a year, [v1b] so you kept the index of day one. [v2] And if you got $413,055, you used 6%, [v2b] and that's the rate of day one.

## Why it is so much more (why)

```screen
# Three things __@w0 moved the liability__
bridge h=400 $
- @w1 (start) Before | 146671
- @w2 The new // index | +7334
- @w3 Four more // years | ((@w3b +259050))
- @w4 The new // rate | ((@w4b=black -12666))
- @w5 (total) After | ((@w5+0.5 400389))
--- @jo
# The asset goes up __@jo0 by the same amount__
eq @x1 $400,389 | @x2 - $146,671 | @x3 = ((@x3+0.4 $253,718))
journal January 1, Year 3
- @x4 Dr __@x4+0.3 Right-of-use asset__ | 253,718
- @x5 Cr __@x5+0.3 Lease liability__ | 253,718
text @x6 There is __@x6b* no gain and no loss__
--- @ki
# Ask the five questions again
table Two of the five | Now | Met?
- @y1 75% of its life | 6 of the 30 years left: __@y1b 20%__ | No
- @y2 90% of its value | $400,389 of $1,500,000: __@y2b 27%__ | No
text @y3 So it is __@y3b* still an operating lease__
```

[w1] Before, the liability was $146,671. So why is it so much more now? [w0] Three things moved it. [w2] The new index adds $7,334, on the two payments that were already in there. [w3] The four more years [w3b] add $259,050, and that's nearly all of it. [w4] The higher rate takes [w4b] $12,666 off, because the payments are worth a little less today. [w5] And that brings you to $400,389. [jo] Now the entry. [x1] Take the new liability, [x2] less the old one, [x3] and it's $253,718 more. [x4] Debit [jo0] the right-of-use asset for that, because the bakery now has the use of the building for longer. [x5] And credit the lease liability. [x6] There's [x6b] no gain and no loss. [ki] The years changed, so you also have to ask again which kind of lease this is. [y1] The building will last 30 more years, and six of those are only [y1b] 20%. [y2] It's worth $1,500,000, so $400,389 is [y2b] 27% of that. And none of the other three is met. [y3] So it's [y3b] still an operating lease.

## Year 3 and after (after)

```screen
# In Year 3, __@z0 nothing is extra__
columns h=400 $ stacked
- (legend) gray In the liability
- (legend) green Extra
- @z1 Year 1 | 80000 | 0
- @z2 Year 2 | 80000 | 2000
- @z3 Year 3 | 84000 | 0
text @z4 The $84,000 is __@z4b* in the liability now__
--- @ye
# At the end of Year 3, it owes __@ye0 $344,416__
table Year 3 | Lease liability
- @A1 At the start | $400,389
- @A2 Interest, __@A2b at 7%__ | 28,027
- @A3 Payment | (84,000)
- @A4 (total) At the end | ((@A4+0.4 $344,416))
--- @fo
# From now on, __@fo0 count from 210__
big @B1 Say the index is 215 as Year 4 begins
eq @B2 $80,000 × 215 ÷ 200 = $86,000
eq @B3 $86,000 | @B4 - $84,000 | @B5 = ((@B5+0.4 $2,000))
text @B6 The extra is $2,000, __@B6b=yellow not $6,000__
```

So what does Year 3 look like? [z1] In Year 1, the lease cost was $80,000. [z2] In Year 2, there was the extra $2,000. [z3] In Year 3, the rent is $84,000, and [z0] nothing is extra, [z4] because all of it [z4b] is in the liability now. [ye] What does the bakery owe a year later? [A1] Start with $400,389. [A2] The interest is now [A2b] at 7%, so that's $28,027. [A3] Take off the payment of $84,000, [A4] and it owes [ye0] $344,416. [fo] And what if the index keeps going up? [B1] Say it's 215 as Year 4 begins. [B2] Then the rent is $86,000. [B3] The extra is that $86,000, [B4] less the $84,000 in the liability, [B5] and that's $2,000. [B6] It's [B6b] not $6,000. You [fo0] count from 210 now, because that's the index you used when you measured again.

## Two more cases (other)

```screen
# A new rate __@C0 is not for every change__
table What changed | Measure again? | A new rate?
- @C1 The years | Yes | __@C1b Yes__
- @C2 It now expects to buy | Yes | __@C2b Yes__
- @C3 What it expects to owe // on a guarantee | Yes | __@C3b=yellow No, the old rate__
- @C4 Only the index | __@C4b=yellow No__ |
--- @va
# A short lease may __@va0 not be so short__
[left 38]
image one-van 1:1 w=500
[right]
big @D1 The bakery rents a van for __@D1b 9 months__
list plain
- @D2 It may keep it for __@D2b 6 more__
- @D3 And it is reasonably certain to
eq @D4 9 + 6 = 15 months
text @D5 Over 12 months, so it __@D5b* goes on the balance sheet__
```

Here are two more cases to know. First, when you measure again, a new rate [C0] isn't for every change. [C1] If the years change, [C1b] you need a new rate. [C2] It's the same when [C2b] you now expect to buy the thing you lease. [C3] But if what changes is the amount you expect to owe on a residual value guarantee, [C3b] you keep the old rate. [C4] And for the index alone, [C4b] you don't measure again at all. [va] Second, a short lease may [va0] not be so short. [D1] The bakery rents a van for [D1b] nine months. A lease of 12 months or less can stay off the balance sheet. [D2] But it may keep the van [D2b] for six more, [D3] and it's reasonably certain to do that. [D4] So count 15 months. [D5] That's over 12, and the van's lease [D5b] goes on the balance sheet.

## One lease, measured twice (recap)

```screen
# One lease, __@rr measured twice__
recap
- @r1 :calendar: Day one | @r1b The index you have, __@z1* never a guess__
- @r2 :trending-up: Only the index moves | @r2b An expense, __@z2* and the same liability__
- @r3 :minus: What comes off | @r3b The rent of day one, __@z3* less the interest__
- @r4 :hourglass: The years change | @r4b Measure again, __@z4* if the company did it__
- @r5 :refresh-cw: Measure again | @r5b New years, index, and rate, __@z5* all three__
- @r6 :scale: The entry | @r6b Asset and liability, __@z6* no gain or loss__
```

Let's put it all together. One lease, [rr] measured twice. [r1] On day one, [r1b] use the index that you have, [z1] and never guess. [r2] When only the index moves, [r2b] the extra is an expense, [z2] and the liability stays the same. [r3] What comes off the liability [r3b] is the rent you measured on day one, [z3] less the interest. [r4] When the years change, [r4b] measure again, [z4] as long as it's something the company did. [r5] And when you measure again, [r5b] bring the years, the index, and the rate up to date, [z5] all three. [r6] Then in the entry, [r6b] the asset and the liability change by the same amount, [z6] with no gain or loss.

## Keep going (outro)

[links] So when a question gives you a price index, ask one thing first: did the years change, too? If they didn't, leave the liability alone. [next] In the next video, one lease comes with extras: maintenance, a broker, and money from the landlord.
