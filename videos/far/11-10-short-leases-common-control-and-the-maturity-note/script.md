---
number: 11.10
title: Short leases, common control, // and the maturity note
subtitle: Three lease rules that are easy to miss
bear: laptop
voice: Reece
spoken: shine
links: Lease Accounting: the chapter, practice questions, and simulations
---

## Leases you will not find on the balance sheet (hook)

```screen
# ConocoPhillips leaves some leases __@a0 off its balance sheet__
logo conocophillips
[left 38]
image oil-pump 1:1 w=460
[right]
big @a1 It looks for oil and gas
list plain
- @a2 Most of its leases are __@a2b on the balance sheet__
- @a3 Some are not. In 2025, they cost it ((@a3b $65 million))
text @a4 The reason: they are __@a4b* short__
small From ConocoPhillips's Form 10-K for 2025
--- @th
# Three rules __@th0 that are easy to miss__
cards h=250
- @b1 ![big-copier] __@b1+0.3 Short leases__ ;; When you may leave them off
- @b2 ![goods-still-in-the-family] __@b2+0.3 Common control__ ;; When your landlord is family
- @b3 ![notes] __@b3+0.3 The maturity note__ ;; All the rent still to come
```

Almost every lease goes on the balance sheet. But some don't. Look at ConocoPhillips. [a1] It looks for oil and gas, and it rents a lot of what it needs. [a2] Most of those leases are [a2b] on its balance sheet. [a3] But in 2025, it spent [a3b] $65 million on leases that [a0] aren't. And that's allowed, [a4] because those leases are [a4b] short. [th] That's the first of [th0] three rules that are easy to miss. [b1] Short leases may stay off the balance sheet. [b2] Leases between companies that have the same owner get some rules of their own. [b3] And a note to the financial statements lists all the rent that's still to come. [title] In this video, we'll take them one at a time. First, [short] which leases are short enough, and [copier] what a copier costs when three months are free. Then [walls] the walls that you build in a building that your owner's other company owns, [leave] what happens to them if you leave, and [written] whether you can go by the written lease alone. And at the end, [note] the note, and [split] how it ties to the balance sheet.

## Which leases are short? (short)

```screen
# A short-term lease __@c0 passes two tests__
fork
- @c1 Is the term __@c1b 12 months or less__ // on day one? | @c1n No > On the balance sheet
- @c2 Are you __@c2b unlikely to buy it__? | @c2n No > On the balance sheet
- @c3 (end) It may stay off
--- @me
# If it stays off, __@d0 only the cost is left__
[left 38]
image big-copier 1:1 w=460
[right]
list plain
- @d1 __@d1b No asset__, and no lease liability
- @d2 Just lease expense, __@d2b the same every month__
- @d3 You choose it for a whole class of assets, // such as __@d3b all office equipment__
--- @fo
# Three leases __@e0=yellow that fail__
table The lease | Why it fails
- @e1 9 months, and you expect to renew for 6 | __@e1b=yellow The term is 15 months__
- @e2 10 months, and you expect to buy it | __@e2b=yellow The purchase__
- @e3 5 years, with 8 months left | __@e3b=yellow It was 5 years on day one__
```

So which leases count as short? [c0] There are two tests. [c1] First, on day one, is the lease term [c1b] 12 months or less? [c1n] If it isn't, the lease goes on the balance sheet. [c2] Second, can you buy the thing, and are you reasonably certain that you will? [c2b] You have to be unlikely to buy it. [c2n] If you expect to, it goes on the balance sheet, too. [c3] A lease that passes both may stay off. [me] Then the accounting [d0] is simple. [d1] There's [d1b] no right-of-use asset, and no lease liability. [d2] You only have lease expense, [d2b] the same amount every month. [d3] And you can't pick and choose. You decide for a whole class of assets, such as [d3b] all of your office equipment. [fo] Now here are three leases [e0] that fail. [e1] The first is for nine months, but you're reasonably certain to renew it for six more. [e1b] So the term is 15 months. [e2] The next one is for ten months, but you expect to buy the machine at the end. [e2b] That alone rules it out. [e3] And the last one has only eight months left. But it was a five-year lease on day one, [e3b] and day one is what counts.

## A copier with three free months (copier)

```screen
# Polar Offices Inc. __@f0 rents a copier__
text @f5 12 months, no renewal, and no purchase: __@f5b* a short-term lease__
timeline 0..12
- @f1 span gray 0..3 Year 1: free
- @f2 span green 3..12 Year 2: $2,000 a month
- @f1 0 w=260 October 1
- @f2b 3 w=260 January 1
- @f3 12 w=260 September 30
text @f4 In Year 1, it pays nothing. So is __@f4b=yellow the cost zero__, too?
--- @av
# No: it uses the copier __@g0 for all 12 months__
[left 38]
image calendar 1:1 w=460
[right]
eq @g1 9 payments × $2,000 = | @g2 __@g2b $18,000__
eq @g3 $18,000 ÷ 12 months = | @g4 ((@g4b $1,500)) a month
--- @yr
# So each year __@h0 gets its own months__
columns h=380 $
- (legend) gray Paid
- (legend) green Lease expense
- @h1 Year 1: 3 months | 0 | ((@h1b 4500))
- @h2 Year 2: 9 months | 18000 | ((@h2b=black 13500))
--- @en
# Year 1: an expense, __@i0 and no payment yet__
journal December 31, Year 1
- @i1 Dr __@i1+0.3 Lease expense__ | 4,500
- @i2 Cr __@i2+0.3 Accrued rent__ | 4,500
text @i3 The accrued rent is paid off __@i3b in Year 2__
```

Let's do one. Polar Offices [f0] rents a copier on October 1, for 12 months. [f5] It won't renew, and it can't buy the copier. So this is [f5b] a short-term lease, and Polar Offices keeps it off the balance sheet. [f1] The first three months are free. [f2] [f2b] Then, from January on, the rent is $2,000 a month, [f3] until the end of September. [f4] So in Year 1, Polar Offices pays nothing. [f4b] Does that mean the copier costs nothing in Year 1? [av] No, because it uses the copier [g0] for all 12 months. [g1] There are nine payments of $2,000. [g2] That's [g2b] $18,000. [g3] Spread it over 12 months, [g4] and the cost is [g4b] $1,500 a month. [yr] Now [h0] give each year its own months. [h1] Year 1 has three, so the expense is [h1b] $4,500, and nothing is paid. [h2] Year 2 has nine. The expense is [h2b] $13,500, and the whole $18,000 is paid. [en] Here's the entry for Year 1. [i1] Debit lease expense for $4,500, [i2] and credit accrued rent. [i0] It's a cost that isn't paid yet. [i3] And when the rent is paid [i3b] in Year 2, that accrued rent goes away.

## When your landlord is family (walls)

```screen
# One owner, __@j0 on both sides of the lease__
tree
- @j1 Polar Holdings Inc.
  - @j2 Polar Offices Inc. ;; __@j2b Rents__ the building
  - @j3 Polar Realty LLC ;; __@j3b Owns__ the building
text @j4 The two are under __@j4b* common control__
--- @bu
# Polar Offices Inc. __@k0 builds walls__
[left 38]
image inside-walls 1:1 w=480
[right]
list plain
- @k1 They cost __@k1b $120,000__
- @k2 They will last __@k2b 10 years__
- @k3 The lease is for __@k3b 3 years__
text @k4 How many years do you use?
--- @ye
# With common control, __@l0 use the life of the walls__
columns h=360 $
- @l1 gray A stranger's building: // over 3 years | ((@l1b=black 40000))
- @l2 green The family's building: // over 10 years | ((@l2b 12000))
text @l3 This rule is for __@l3b* every company__, public or private
```

The second rule is for a lease inside a family of companies. [j1] Polar Holdings owns two of them. [j2] Polar Offices [j2b] rents a building, [j3] and Polar Realty [j3b] owns it. So [j0] the same owner is on both sides of the lease. [j4] That's called [j4b] common control. [bu] Now Polar Offices [k0] builds walls inside that building. [k1] They cost [k1b] $120,000, [k2] and they'll last for [k2b] ten years. [k3] But the lease is only for [k3b] three. [k4] So over how many years do you spread the cost? [ye] In a stranger's building, you'd use the shorter one. [l1] You have to be out in three years, so it's [l1b] $40,000 a year. [l2] But here, the family gets to use the walls for as long as they last. So [l0] you go by the life of the walls, and it's [l2b] $12,000 a year. That goes on for as long as Polar Offices keeps using the building. [l3] And this rule isn't a choice. It's for [l3b] every company, public or private.

## If you leave the building (leave)

```screen
# After Year 3, __@m0 Polar Offices Inc. moves out__
[left 38]
image left-but-still-has-keys 1:1 w=460
[right]
table The walls | Amount
- @m1 Cost | $120,000
- @m2 Three years of $12,000 | __@m2b (36,000)__
- @m3 (total) Still on the books | ((@m3b $84,000))
--- @ta
# The walls __@n0 stay in the family__
journal End of Year 3
- @n1 Dr __@n1+0.3 Equity__ | 84,000
- @n2 Dr __@n2+0.3 Accumulated amortization__ | 36,000
- @n3 Cr __@n3+0.3 Leasehold improvements__ | 120,000
text @n4 It goes through equity. __@n4b=yellow* It is not a loss__
```

But what if it leaves? Say that [m0] Polar Offices moves out after Year 3. [m1] The walls cost $120,000. [m2] Three years have come off, and that's [m2b] $36,000. [m3] So [m3b] $84,000 is still on the books. [ta] The walls stay behind, with Polar Realty. [n0] So they stay in the family. It's as if Polar Offices gave them back to its owner. [n1] So you debit equity for the $84,000. [n2] Debit the accumulated amortization, [n3] and credit the improvements, to take them off the books. [n4] The $84,000 goes through equity, [n4b] and it's not a loss on the income statement.

## Can you go by the written lease? (written)

```screen
# In a family, __@o0 not everything is in writing__
[left 38]
image family-papers 1:1 w=500
[right]
list plain
- @o1 The lease says: __@o1b 3 years__
- @o2 The owner says: __@o2b "Stay as long as you like"__
text @o3 Normally, you look for __@o3b every term // that the law would enforce__
--- @wh
# Some may __@p0 use the written terms alone__
buckets h=210
- @p1 ![family] Private companies, // and most nonprofits
  - @p2 __@p2b* They may choose it__
- @p3 ![office] Public companies
  - @p4 __@p4b=yellow* They may not__
text @p5 Nor may a nonprofit __@p5b=yellow whose bonds are sold to the public__
--- @tw
# Keep __@q0 the two rules__ apart
table With common control | Private | Public
- @q1 Spread improvements over their own life | __@q1b Must__ | __@q1c Must__
- @q2 Use the written terms alone | __@q2b May__ | __@q2c=yellow* May not__
```

Common control has one more rule. In a family, [o0] not everything gets written down. [o1] The lease may say [o1b] three years, [o2] while the owner says, [o2b] "Stay as long as you like." So what's the real lease? [o3] Normally, you have to look for [o3b] every term that the law would enforce, and that can take a lawyer. [wh] So there's a shortcut. [p0] You use the written terms, and nothing else. [p1] Private companies can have it, and so can most nonprofits. [p2] [p2b] They may choose it. [p3] But public companies can't. [p4] [p4b] They still have to look at everything. [p5] The same goes for a nonprofit that borrowed from the public, [p5b] through bonds that a city or a state sold for it. [tw] So [q0] keep the two rules apart. [q1] Spreading the walls over their own life is for everybody, [q1b] private [q1c] and public. [q2] Using the written terms alone is a choice, [q2b] and only if you're not [q2c] a public company.

## The maturity note (note)

```screen
# What you owe, __@R0 and when you pay__
buckets h=210
- @R1 ![scale] The balance sheet
  - @R2 What you owe __@R2b today__
- @R3 ![notes] The note
  - @R4 When __@R4b* the cash goes out__
text @R5 The copier is in neither one, since it has __@R5b no lease liability__
--- @st
# The note lists __@r0 all the rent still to come__
table Polar Offices Inc., end of Year 1 | Payments
- @r1 Year 2 | $80,000
- @r2 Year 3 | 60,000
- @r3 Year 4 | 60,000
- @r3+0.5 Year 5 | 60,000
- @r3+1 Year 6 | 60,000
- @r4 Thereafter | __@r4b 120,000__
- @r5 (total) Total payments | ((@r5b $440,000))
--- @di
# Then take out __@s0 the interest__
bridge h=400 $
- @s1 (start) The // payments | 440000
- @s2 Imputed // interest | ((@s2b -86189))
- @s3 (total) The lease // liability | 353811
text @s4 Now it ties to __@s4b* the balance sheet__
--- @co
# ConocoPhillips shows __@t0 each kind on its own__
logo conocophillips
table End of 2025, in millions | Operating | Finance
- @t1 Payments | __@t1+0.3 $1,045__ | $904
- @t2 Imputed interest | __@t2+0.3 (95)__ | (103)
- @t3 (total) Lease liabilities | __@t3+0.3 $950__ | @t4 __@t4b $801__
small From ConocoPhillips's Form 10-K for 2025
```

The third rule is about a note. [R1] The balance sheet tells a reader [R2] what you owe [R2b] today. [R3] But the reader also wants to know [R0] when you'll pay. [R4] So there's a note that shows when [R4b] the cash goes out. [R5] The copier isn't in it, by the way. A short-term lease that you keep off the balance sheet has [R5b] no lease liability. [st] Here's the note of Polar Offices, at the end of Year 1. It [r0] lists all the rent that's still to come. [r1] Next year, it pays $80,000. [r2] Then it pays $60,000 [r3] in each of the next four years. That makes five years, each on a line of its own. [r4] Everything after that is one line, called "thereafter," and here it's [r4b] $120,000. [r5] In all, that's [r5b] $440,000. These are the real payments, with no discount. [di] So they're more than the liability, and the note has to explain why. [s1] Start with the $440,000. [s2] Then take out [s0] the interest that's hidden in those payments, [s2b] $86,189. It's called imputed interest. [s3] And that leaves the lease liability, $353,811. [s4] Now the note ties to [s4b] the balance sheet. [co] You can see it in a real one. [t1] ConocoPhillips had $1,045 million of operating lease payments to come. [t2] Take out the interest, [t3] and it owed $950 million. [t4] Its finance leases have [t0] a column of their own, [t4b] because the two are never mixed.

## Now, or later? (split)

```screen
# How much of it __@u0 is current__?
list plain
- @u1 The liability: __@u1b $353,811__, at 6%
- @u2 The next payment: __@u2b $80,000__
eq @u3 $353,811 × 6% = | @u4 __@u4b $21,229__
small @u3 Interest in Year 2
eq @u5 $80,000 - $21,229 = | @u6 ((@u6b $58,771))
--- @ba
# The balance sheet __@v0 shows both parts__
statement Polar Offices Inc. ;; Part of the balance sheet, December 31, Year 1 | Amount
- (label) Current liabilities
- @v1 > __@v1+0.3 Operating lease liability__ | $58,771
- (label) Noncurrent liabilities
- @v2 > __@v2+0.3 Operating lease liability__ | 295,040
text @v3 Together: __@v3b* $353,811__, as in the note
--- @el
# The notes __@w0 say more, too__
cards h=220
- @w1 ![receipts] __@w1+0.3 The cost__ ;; Operating, finance, // short-term, and variable
- @w2 ![calendar] __@w2+0.3 The averages__ ;; Years left, // and the discount rate
- @w3 ![handshake] __@w3+0.3 New leases__ ;; Assets you got // __@w3b without paying cash__
```

One more step. On the balance sheet, you split the liability into two parts. [u0] How much of it is current? [u1] The liability is [u1b] $353,811, [u2] and next year's payment is [u2b] $80,000. But don't put $80,000 there, because part of that payment is interest. [u3] Take 6% of the liability. [u4] That's [u4b] $21,229 of interest in Year 2. [u5] Only the rest of the payment lowers what you owe. [u6] So the current part is [u6b] $58,771. [ba] And here's how [v0] it looks. [v1] $58,771 is current, [v2] and the other $295,040 is noncurrent. [v3] Put them together, and you're back at [v3b] $353,811, as in the note. [el] The notes [w0] have a few more things. [w1] They show what the leases cost, by kind, and that includes the short-term ones. [w2] They give two averages: how many years are left, and the discount rate. [w3] And they show the right-of-use assets that came from new leases, [w3b] since no cash was paid for those on day one.

## Three rules to remember (recap)

```screen
# Three rules __@rr to remember__
recap
- @x1 :clock: Short leases | @x1b 12 months or less on day one, __@z1* and no purchase__
- @x2 :calendar: Free months | @x2b The cost is __@z2* the same every month__
- @x3 :building-2: Common control | @x3b Spread the walls __@z3* over their own life__
- @x4 :log-out: If you leave | @x4b The rest goes __@z4* through equity__
- @x5 :file-text: Written terms alone | @x5b A choice, __@z5=yellow* but not for public companies__
- @x6 :list: The maturity note | @x6b The payments, less interest, __@z6* are the liability__
```

So here are [rr] the rules to remember. [x1] A short lease has a term of [x1b] 12 months or less on day one, [z1] and you don't expect to buy. [x2] If some months are free, [x2b] the cost is still [z2] the same every month. [x3] With common control, [x3b] you spread the walls [z3] over their own life. [x4] If you leave, [x4b] the rest goes [z4] through equity. [x5] Going by the written terms alone is [x5b] a choice, [z5] but not for public companies. [x6] And in the maturity note, [x6b] the payments, less the interest, [z6] are the liability.

## What comes next (outro)

[links] That's the end of our videos about leases. If one rule is still unclear, read its part of the chapter, and work through the examples there. [next] In the next video, we start on income taxes, and on why a company's books and its tax return often disagree. [date] See you there.
