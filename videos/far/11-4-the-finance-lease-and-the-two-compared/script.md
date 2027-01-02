---
number: 11.4
title: The finance lease, // and the two compared
subtitle: The same rent, treated as a purchase
bear: scale
voice: Reece
spoken: shine
links: Lease Accounting: the chapter, practice questions, and simulations
---

## The lease that acts like a purchase (hook)

```screen
# A finance lease is treated __@h1 like a purchase__
[left 38]
image truck-loan 1:1 w=520
[right]
big @h2 As if you borrowed the money, // __@h2b and bought the asset__
list plain
- @h3 Interest __@h3b on what you owe__
- @h4 Amortization __@h4b of what you use__
--- @k0
# Delta leased __@k1 122 of its planes__
logo delta
[left 38]
image plane 1:1 w=500
[right]
table Kind of lease | Planes | Expense
- @k2 Operating | __@k2b 102__ | @k3 One cost
- @k4 Finance | __@k4b 20__ | @k5 __@k5b* Two costs__
small @k1 At the end of 2025, from Delta Air Lines' Form 10-K
```

A finance lease is a lease that's treated [h1] like a purchase. [h2] It's as if you borrowed the money, [h2b] and bought the asset with it. So you record [h3] interest [h3b] on what you owe, [h4] and amortization [h4b] of what you use. [k0] A company can have both kinds at once. At the end of 2025, Delta leased [k1] 122 of its planes. [k2] For [k2b] 102 of them, the lease was an operating lease, [k3] with one cost on the income statement. [k4] For the other [k4b] 20, it was a finance lease, [k5] with [k5b] two. [title] In this video, we'll [loan amort] take one truck through a finance lease, [life] and see how many years to use. Then we'll [chart] put both kinds of lease on one chart, [cash] follow the cash, [sheet notes] and read the balance sheet and the note. At the end, we'll set [compare] the two side by side, because that's how the exam likes to ask.

## As if you bought the truck (loan)

```screen
# Truck 7 has __@a0 the same rent as truck 8__
[left 38]
image contract 1:1 w=460
[right]
table The lease | Truck 8 | Truck 7
- @a2 Rent, for 5 years | $20,000 | $20,000
- @a3 Worth today, at 6% | $84,247 | $84,247
--- @d0
# The two trucks __@a1 differ in one promise__
table What Panda Industries promised | Truck 8 | Truck 7
- @a4 Value guaranteed at the end | $0 | __@a4b $10,000__
- @a6 What it expects to owe on that | $0 | __@a6b $0__
- @a7 (total) The lease liability | $84,247 | ((@a7+0.8 $84,247))
--- @x0
# The promise takes truck 7 __@x1 over the 90% line__
stack max=100000 Truck 7 is worth $100,000 today
- @x2 gray 84247 $84,247 ;; The rent, in today's money: __@x2b 84%__
- @x3 green 7473 $7,473 ;; The guarantee
- (mark) @x4 90000 90%
text @a5 So truck 8 is an operating lease, // and truck 7 is __@a5b* a finance lease__
--- @b0
# So truck 7 is __@b1 a loan and a truck__
buckets h=230
- @b2 ![coins] The lease liability
  - @b3 It works like a loan
  - @b4 So it has __@b4b* interest__
- @b5 ![delivery-truck] The right-of-use asset
  - @b6 It works like a truck you own
  - @b7 So it has __@b7b* amortization__
--- @c0
# The payment is __@c1 part interest, part debt__
journal December 31, Year 1
- @c2 Dr __@c2+0.2 Interest expense__ | 5,055
- @c4 Dr __@c4+0.2 Lease liability__ | 14,945
- @c5 Cr __@c5+0.2 Cash__ | 20,000
eq @c3 $84,247 × 6% = | @c3+0.6 $5,055
```

In the last video, Panda Industries rented truck 8 from Kodiak Corporation. Now here's truck 7, with [a0] the same rent: [a2] $20,000 a year, for five years. [a3] At 6%, that's worth the same $84,247. [d0] But the two trucks [a1] differ in one promise. [a4] Panda guarantees that at the end, truck 7 will be worth [a4b] at least $10,000. [a6] It doesn't expect to [a6b] pay anything for that, [a7] so the two liabilities are the same. [x0] But the promise matters for the kind of lease. The truck itself is worth $100,000. [x2] The rent alone is [x2b] 84% of that. [x3] The guarantee is worth $7,473 today, and it takes the lease [x1] over [x4] the 90% line. [a5] So truck 8 is an operating lease, and truck 7 is [a5b] a finance lease. [b0] That makes truck 7 [b1] a loan and a truck. [b2] The lease liability [b3] works like a loan, [b4] so it has [b4b] interest. [b5] And the right-of-use asset [b6] works like a truck that Panda owns, [b7] so it has [b7b] amortization. [c0] Start with the payment, at the end of Year 1. Like any loan payment, it's [c1] part interest, and part debt. [c2] Debit interest expense, for a year of borrowing. [c3] That's 6% of $84,247, or $5,055. [c4] Debit the lease liability for the rest, because Panda owes less now. [c5] And credit cash for the whole $20,000.

## The asset gets its own cost (amort)

```screen
# The asset goes down __@d1 by the same amount each year__
columns h=400 $
- (legend) green Right-of-use asset, at the end of the year
- @d2 Start | 84247
- @d4 Year 1 | 67398
- @d4+0.4 Year 2 | 50549
- @d4+0.8 Year 3 | 33700
- @d4+1.2 Year 4 | 16850
- @d5 Year 5 | 0
eq @d3 $84,247 ÷ 5 years = | @d3b ((@d3b+0.4 $16,849))
--- @e0
# So there is __@e1 a second entry__
journal December 31, Year 1
- @e2 Dr __@e2+0.2 Amortization expense__ | 16,849
- @e3 Cr __@e3+0.2 Right-of-use asset__ | 16,849
text @e4 In an operating lease, it depends on the interest. // Here, it is __@e5* simply straight-line__
--- @f0
# Truck 7 __@f1 costs more in Year 1__
stack max=22000 Truck 8: operating lease
- @f2 gray 20000 $20,000 ;; Lease expense
stack max=22000 Truck 7: finance lease
- @f3 green 5055 $5,055 ;; Interest
- @f4 green 16849 $16,849 ;; Amortization
eq @f5 $5,055 + $16,849 = | @f6 ((@f6+0.4 $21,904))
--- @s0
# Only __@s1* the asset__ makes the difference
table Behind the cost of Year 1 | Truck 8 | Truck 7
- @s2 Interest on the liability | $5,055 | __@s2+1 $5,055__
- @s3 Off the asset | __@s4 14,945__ | __@s5 16,849__
- @s6 (total) The cost | $20,000 | ((@s6+0.6 $21,904))
```

Next, the asset. It goes down [d1] by the same amount each year. [d2] It starts at $84,247. [d3] Divide that by five years, [d3b] and it's $16,849 a year. [d4] So the asset comes down in even steps, [d5] until nothing is left. [e0] That needs [e1] a second entry. [e2] Debit amortization expense, because a year of the truck is used up, [e3] and credit the asset. [e4] In an operating lease, you had to work this number out from the interest. Here, it's [e5] simply straight-line. [f0] Now compare the two trucks in Year 1. [f2] Truck 8 costs $20,000. [f3] Truck 7 has $5,055 of interest, [f4] and $16,849 of amortization. [f5] Together, [f6] that's $21,904. So the same rent [f1] costs more in Year 1. [s0] Why? Both trucks have the same liability, [s2] so the interest is the same, too. It's [s1] the asset that makes the difference. [s3] For truck 8, only [s4] $14,945 comes off, to keep the cost at $20,000. [s5] For truck 7, it's an even fifth of the asset. [s6] So its cost is higher.

## Five years, or ten? (life)

```screen
# Who has the truck __@g1 when the lease ends?__
buckets h=230
- @g2 ![truck-leaving] It goes back to Kodiak Corp.
  - @g3 Use __@g3b the lease term: 5 years__
  - @g4 Or its useful life, if shorter
- @g5 ![old-truck] Panda Industries keeps it
  - @g6 Use __@g6b its useful life: 10 years__
--- @i0
# Say it can buy the truck __@i1 for only $6,000__
[left 38]
image truck-key 1:1 w=500
[right]
big @i1b The truck will be worth // much more than that
text @i1c So it is __@i1d* reasonably certain to buy__
--- @p0
# So the price __@p1* goes into the lease payments__
table Worth today, at 6% | Amount
- @i2 Five payments of $20,000 | $84,247
- @i3 $6,000, at the end of Year 5 | __@i3+0.6 4,484__
- @i4 (total) The asset | ((@i4+0.5 $88,731))
--- @j0
# Then the years __@j1* are not the lease's__
[left 38]
image hourglass 1:1 w=440
[right]
table $88,731, spread over | Each year
- @j2 The lease, 5 years | __@j3=yellow $17,746__
- @j4 Its life, 10 years | ((@j5 $8,873))
text @j6 The same goes for a lease // that __@j7* passes the title__ at the end
```

Why five years? Truck 7 has ten years of life left. So ask who has the truck [g1] when the lease ends. [g2] If it goes back to Kodiak, then five years is all that Panda gets. [g3] Use [g3b] the lease term, [g4] or the useful life, if that's shorter. [g5] But if Panda keeps the truck, it'll use it for all ten years. [g6] So use [g6b] its useful life. [i0] Say that the lease lets Panda buy the truck at the end [i1] for only $6,000. [i1b] It'll be worth much more than that, [i1c] so Panda is [i1d] reasonably certain to buy. [p0] Then the price [p1] goes into the lease payments. [i2] The rent is worth $84,247 today, [i3] and the $6,000 is worth $4,484. [i4] So the asset starts at $88,731. [j0] And now the years [j1] aren't the lease's. [j2] Five years would give you [j3] $17,746 a year, and that's wrong. [j4] Ten years gives you [j5] $8,873. [j6] It's the same when the lease [j7] passes the title to Panda at the end.

## Both leases on one chart (chart)

```screen
# The finance lease __@l1 costs more early__, __@l2* and less later__
chart h=540 x=1..5 y=16000..24000:2000 $ xt="1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @l3 line dark 1,20000 5,20000 at=4,21600 dur=1.2 ;; Truck 8, operating
- @l4 line green 1,21904 2,21007 3,20057 4,19050 5,17982 at=2.5,22500 to=2.05 dur=2 ;; Truck 7, finance
- @l5! ring 1,21904
- @l5 note 1.28,23000 ;; $21,904
- @l6! ring 5,17982
- @l6 note 4.72,17000 ;; $17,982
--- @fr0
# The exam calls it __@fr1 front-loaded__
columns h=430 $ stacked
- (legend) gray Amortization
- (legend) green Interest
- @fr2 Year 1 | 16849 | 5055
- @fr3 Year 2 | 16849 | 4158
- @fr3+0.5 Year 3 | 16849 | 3208
- @fr3+1.0 Year 4 | 16850 | 2200
- @fr3+1.5 Year 5 | 16850 | 1132
text @fr4 Only __@fr5* the interest__ shrinks
--- @m0
# But the total __@m1* is the same__
table tight | Interest | Amortization | Truck 7 | Truck 8
- @m2 Year 1 | $5,055 | $16,849 | $21,904 | $20,000
- @m3 Year 2 | 4,158 | 16,849 | 21,007 | 20,000
- @m3+0.4 Year 3 | 3,208 | 16,849 | 20,057 | 20,000
- @m3+0.8 Year 4 | 2,200 | 16,850 | 19,050 | 20,000
- @m3+1.2 Year 5 | 1,132 | 16,850 | 17,982 | 20,000
- @m4 (total) Total | $15,753 | $84,247 | __@m5 $100,000__ | __@m6 $100,000__
```

Here's the expense for all five years. [l3] Truck 8, the operating lease, is a flat line at $20,000. [l4] Truck 7 starts above it, [l5] at $21,904, and comes down every year, [l6] to $17,982. So a finance lease [l1] costs more early, [l2] and less later. [fr0] The exam calls that [fr1] front-loaded, and here's the reason. [fr2] In Year 1, Panda owes the most, so the interest is at its highest. [fr3] As it pays off the debt, there's less interest every year. The amortization never moves. [fr4] So it's only [fr5] the interest that shrinks. [m0] But now add up the years. [m2] In Year 1, truck 7 costs $21,904, and truck 8 only $20,000. [m3] In Years 4 and 5, truck 7 costs less. [m4] And over the whole lease, [m5] it's $100,000, [m6] the same as truck 8. The kind of lease changes [m1] when the cost shows up, and never how much there is.

## Where does the cash go? (cash)

```screen
# The same $20,000, __@n1 in different places__
stack max=20000 Truck 8: operating lease
- @n2 gray 20000 $20,000 ;; Operating activities
stack max=20000 Truck 7: finance lease
- @n3 gray 5055 $5,055 ;; Operating activities
- @n4 green 14945 $14,945 ;; __@n5 Financing activities__
--- @oc0
# So operating cash __@oc1 looks better with a finance lease__
[left 38]
image cash 1:1 w=480
[right]
table Operating cash paid in Year 1 | Amount
- @oc2 Truck 8, operating | $20,000
- @oc3 Truck 7, finance | (5,055)
- @oc4 (total) The difference | ((@oc4+0.5 $14,945))
text @oc5 It is not saved. It is __@oc6* in financing__.
--- @o0
# Delta's leases __@o1 split the same way__
logo delta
table Cash paid in 2025 | Operating activities | Financing activities
- @o2 Operating leases | __@o2+0.5 $981 million__ |
- @o3 Finance leases | __@o3+0.5 $36 million__ | @o4 __@o4+0.4* $114 million__
small @o1 For all of its leases, airports and ground equipment included. // From Delta Air Lines' Form 10-K for 2025
--- @p0
# On day one, __@p1 no cash moved__
[left 38]
image delivery-truck 1:1 w=500
[right]
list ticks
- (x@p2) @p2 Investing activities ;; Nothing was paid for the truck
- (x@p3) @p3 Financing activities ;; Nothing was borrowed in cash
- (v@p4) @p4 A noncash disclosure ;; __@p5* A right-of-use asset of $84,247__
```

Now follow the cash. Panda pays $20,000 for each truck, but it goes [n1] in different places on the statement of cash flows. [n2] For the operating lease, it's all in operating activities, because it's rent. [n3] For the finance lease, only the interest is in operating activities. [n4] The other $14,945 pays down a debt, so it goes in [n5] financing activities. [oc0] That's why operating cash [oc1] looks better with a finance lease. [oc2] Truck 8 took $20,000 out of it, [oc3] and truck 7 took only $5,055. [oc4] But the other $14,945 [oc5] wasn't saved. It's [oc6] one section down. [o0] Delta's leases [o1] split the same way. In 2025, it paid [o2] $981 million on its operating leases, all in operating activities. [o3] On its finance leases, it put $36 million of interest there, [o4] and $114 million of principal in financing. [p0] What about the first day, when Panda got the truck? [p1] No cash moved. [p2] So nothing goes in investing activities, [p3] and nothing goes in financing. [p4] It's a noncash disclosure: [p5] Panda got a right-of-use asset, in exchange for a lease liability.

## On the balance sheet (sheet)

```screen
# Next year's rent __@q1=yellow is not all current__
[left 38]
image calendar 1:1 w=460
[right]
big Truck 7: it owes __@q0a $69,302__
table At the end of Year 1 | Amount
- @q2 The payment in Year 2 | $20,000
- @q3 Interest for Year 2 | __@q3+0.5 (4,158)__
- @q4 (total) Current portion | ((@q4+0.5 $15,842))
text @q5 It is __@q6* the principal in the next payment__
--- @r0
# The rest __@r1 is noncurrent__
stack max=69302 Truck 7's lease liability at the end of Year 1
- @r2 green 15842 $15,842 ;; Current
- @r3 gray 53460 $53,460 ;; Noncurrent
eq $15,842 + $53,460 = | @r4 ((@r4+0.4 $69,302))
text @r5 An operating lease liability __@r6* is split the same way__
--- @s0
# One balance sheet, __@s1 both kinds of lease__
statement Panda Industries ;; Its two trucks, December 31 | Year 1
- (label) Assets
- @s2 > __@s2+0.3 Operating lease right-of-use asset__ | $69,302
- @s3 > __@s3+0.3 Finance lease right-of-use asset__ | ((@s3b=black $67,398))
- (label) Liabilities, current and noncurrent
- @s4 > __@s4+0.3 Operating lease liability__ | $69,302
- @s5 > __@s5+0.3 Finance lease liability__ | $69,302
--- @k0
# The two kinds __@k1* never share a line__
[left 38]
image three-folders 1:1 w=480
[right]
big @k2 Each on __@k2b a line of its own__
text @k3 Or in with other items, // and __@k4 the notes say where__
```

Next, the balance sheet. At the end of Year 1, Panda owes [q0a] $69,302 on truck 7. How much of that is current? [q2] The next payment is $20,000, but [q1] not all of it counts. [q3] $4,158 is interest for Year 2, and Year 2 hasn't happened yet. [q4] So the current portion is $15,842. [q5] That's [q6] the principal in the next payment. [r0] The rest [r1] is noncurrent. [r2] $15,842 [r3] and $53,460 [r4] make up the whole liability. [r5] For an operating lease, [r6] you split it the same way. [s0] Now put [s1] both trucks on the balance sheet. [s2] After Year 1, the operating lease asset is $69,302. [s3] The finance lease asset is lower, [s3b] at $67,398, because more of it was amortized. [s4] But the liabilities [s5] are the same, because both work like a loan. [k0] And the two kinds of lease [k1] never share a line. [k2] Panda can give each one [k2b] a line of its own. [k3] Or it can put them in with other items, [k4] and say in the notes where they are.

## What the note adds (notes)

```screen
# The note lists __@t1 every payment to come__
table tight At the end of Year 1 | Truck 8, operating | Truck 7, finance
- @t2 Year 2 | $20,000 | $20,000
- @t2+0.4 Year 3 | 20,000 | 20,000
- @t2+0.8 Year 4 | 20,000 | 20,000
- @t2+1.2 Year 5 | 20,000 | 20,000
- @t3 (total) Payments to come | $80,000 | $80,000
- @t4 Less: interest | (10,698) | (10,698)
- @t5 (total) Lease liability | $69,302 | ((@t5+0.5 $69,302))
--- @ii0
# That interest is __@ii1 still to come__
columns h=370 $
- (legend) green Interest in each year
- @ii2 Year 2 | 4158
- @ii2+0.5 Year 3 | 3208
- @ii2+1.0 Year 4 | 2200
- @ii2+1.5 Year 5 | 1132
eq All four years = | @ii3 ((@ii3+0.4 $10,698))
text @ii4 The exam calls it __@ii5* imputed interest__
--- @u0
# It is called __@u1 a maturity analysis__
[left 38]
image report 1:1 w=460
[right]
list plain
- @u2 The full payments, __@u2b not discounted__
- @u3 Each of the next five years, // __@u3b then the rest in one amount__
- @u4 The two kinds of lease, __@u4b apart__
- @u5 And how it all ties // __@u5b* to the balance sheet__
```

The balance sheet shows what the payments are worth today. The note shows [t1] every payment to come. [t2] For each truck, that's $20,000 a year for four more years, [t3] or $80,000. [t4] Then take away the interest that's still inside them, $10,698, [t5] and you're back at the liability, $69,302. [ii0] That interest is [ii1] still to come. [ii2] It's what Panda will record in Years 2 through 5, [ii3] and it adds up to $10,698. [ii4] The exam calls it [ii5] imputed interest. [u0] The whole table is called [u1] a maturity analysis. [u2] The payments in it are [u2b] not discounted. [u3] It shows each of the next five years, [u3b] and then the rest in one amount. [u4] It keeps the two kinds of lease [u4b] apart, [u5] and it ties them [u5b] to the balance sheet.

## The two, side by side (compare)

```screen
# One rent, __@v1 two sets of numbers__
table In Year 1 | Truck 8, operating | Truck 7, finance
- @v2 Expense | $20,000 | __@v2b $21,904__
- @v3 Operating cash paid | __@v3b $20,000__ | $5,055
- @v4 Financing cash paid | 0 | __@v4b $14,945__
- @v5 Asset at the end | __@v5b $69,302__ | $67,398
- @v6 Liability at the end | $69,302 | $69,302
--- @w0
# Check __@w1=yellow which one comes first__
[left 38]
image scale 1:1 w=480
[right]
big @w2 An operating lease, // __@w2b compared with a finance lease__
list plain
- @w3 Expense in Year 1: __@w3b lower__
- @w6 Expense in Year 5: __@w6b higher__
- @w4 Operating cash paid: __@w4b higher__
- @w5 Expense in all: __@w5b* the same__
```

So here's one rent, with [v1] two sets of numbers. [v2] In Year 1, the finance lease has [v2b] the higher expense. [v3] But the operating lease takes [v3b] more cash out of operating activities, [v4] because it has [v4b] nothing in financing. [v5] It ends the year with [v5b] the bigger asset, [v6] and the liabilities match. [w0] When a question compares the two, check [w1] which one comes first. Say that it asks about [w2] an operating lease, [w2b] compared with a finance lease. [w3] Then the expense in Year 1 is [w3b] lower, [w6] but by Year 5, it's [w6b] higher. [w4] The operating cash paid is [w4b] higher every year. Turn the question around, and all three answers turn around, too. [w5] But over the whole lease, the expense is [w5b] the same either way.

## The whole thing on one screen (recap)

```screen
# The finance lease, and the two compared
recap
- @y1 :layers: Two costs | @y1b __@z1* Interest and amortization__
- @y2 :calendar: How many years | @y2b The lease term, __@z2* or the life if you keep it__
- @y3 :trending-down: The pattern | @y3b More early, __@z3* the same in total__
- @y4 :banknote: Cash paid | @y4b Interest in operating, __@z4* principal in financing__
- @y5 :scale: Balance sheet | @y5b The two kinds __@z5* on separate lines__
- @y6 :file-text: The note | @y6b Every payment to come, __@z6* not discounted__
```

Here's the whole thing. [y1] A finance lease has [y1b] two costs, [z1] interest and amortization. [y2] Amortize over [y2b] the lease term, [z2] or over the asset's life, if you'll keep it. [y3] The cost is [y3b] higher early and lower later, [z3] but the total is the same. [y4] Of the cash you pay, [y4b] the interest is in operating activities, [z4] and the principal is in financing. [y5] On the balance sheet, [y5b] the two kinds [z5] are on separate lines. [y6] And the note [y6b] lists every payment to come, [z6] not discounted.

## Where to go next (outro)

[links] So two trucks can cost exactly the same, and still look different in every statement. When you compare two companies, find out how they lease. [next] In the next video, we'll work through four lease liabilities, each with a catch of its own.
