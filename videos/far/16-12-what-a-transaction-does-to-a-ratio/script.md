---
number: 16.12
title: What a transaction does // to a ratio
subtitle: Up, down, or no change, in three steps
bear: pie
voice: Wren
spoken: shine
links: Financial Ratio Analysis: the chapter and its practice questions
---

## Three steps for any ratio (hook)

```screen
# A ratio is __@a0 one number over another__
[left 38]
image scale 1:1 w=480
[right]
big @a1 The current ratio
eq @a2 Current assets | @a3 ÷ current liabilities
list plain
- @a4 A company does something. // Does the ratio go __@a5* up, or down__?
--- @b
# Three steps __@b0 give you the answer__
cards h=240
- @b1 ![ledger] 1. The entry ;; What does it __@b1b debit and credit__?
- @b2 ![scale] 2. Top and bottom ;; Which one __@b2b moves__?
- @b3 ![calculator-tape] 3. The numbers ;; If both move, __@b3b try it__
```

A ratio is just [a0] one number over another. [a1] Take the current ratio. [a2] It's current assets [a3] over current liabilities. [a4] Now a company pays a bill, or signs a lease. Does the ratio [a5] go up, or go down? You don't need to learn a long list for that. [b] Three steps [b0] give you the answer. [b1] First, think of the entry. [b1b] What does it debit, and what does it credit? [b2] Then look at the top and the bottom of the ratio, and see [b2b] which one moves. [b3] And if both of them move, [b3b] try it with numbers. [title] In this video, we'll follow one shop. We'll start with [facts] its ratios. Then the shop will [bill] pay a bill, [small] do a few smaller things, and [buyback] buy back its own shares. We'll count [lifo] its tents in two ways, and at the end, [lease] it will sign a lease.

## The shop before anything happens (facts)

```screen
# Polar Outfitters Inc. __@c0 sells tents and boots__
[left 38]
image gear-shop 1:1 w=500
[right]
list plain
- @c1 Current assets: __@c1b $300,000__
- @c2 Half of that is __@c2b cash and receivables__, // and half is inventory
- @c3 Other assets, such as its building: __@c3b $300,000__
--- @d
# Here is __@d0 who pays for it__
stack max=600 What it has: $600,000
- @d1 green 300 $300,000 ;; Current assets
- @d2 gray 300 $300,000 ;; Other assets
stack max=600 Who paid for it: $600,000
- @d3 dark 200 $200,000 ;; Current liabilities
- @d4 gray 100 $100,000 ;; Long-term debt
- @d5 green 300 $300,000 ;; Equity
--- @e
# These are its ratios __@e0 before anything happens__
table Polar Outfitters Inc. | __@e0b In thousands__ | Ratio
- @e1 Current ratio | 300 ÷ 200 | __@e1b 1.50__
- @e2 Quick ratio, __@e2b without inventory__ | @e2c 150 ÷ 200 | __@e2d 0.75__
- @e3 Debt-to-equity | 300 ÷ 300 | __@e3b 1.00__
- @e4 Return on equity (ROE), // normally on __@e5 average equity__ | 60 ÷ 300 | __@e4b 20%__
```

Meet Polar Outfitters, a shop that [c0] sells tents and boots. [c1] It has [c1b] $300,000 of current assets. [c2] Half of that is [c2b] cash and receivables, and the other half is inventory. [c3] It also has [c3b] $300,000 of other assets, like its building. [d] So who [d0] pays for all of that? [d1] [d2] It has $600,000 of assets. [d3] $200,000 comes from current liabilities, like the bills from its suppliers. [d4] $100,000 is long-term debt. [d5] And the owners have $300,000 of equity. [e] Now the ratios, [e0] before anything happens. [e0b] We'll count in thousands, to keep the numbers short. [e1] The current ratio is 300 over 200, [e1b] 1.50. [e2] The quick ratio [e2b] leaves out the inventory, [e2c] so it's 150 over 200, [e2d] 0.75. [e3] Debt-to-equity is all of the debt, 300, over the equity, 300, so it's [e3b] 1.00. [e4] The shop earned 60 this year, so its return on equity is 60 over 300, [e4b] 20%. [e5] You'd normally use the year's average equity there, but we'll keep it simple.

## The shop pays a bill (bill)

```screen
# Polar Outfitters Inc. __@f0 pays its suppliers__
[left 38]
image check 1:1 w=460
[right]
journal Polar Outfitters Inc.
- @f1 Dr __@f1b Accounts payable__ | 100,000
- @f2 Cr __@f2b Cash__ | 100,000
text @f3 The top and the bottom // __@f3b* both lose $100,000__
--- @g
# The current ratio __@g0 goes up__
columns h=380 lines=1
- @g1 Before: // 300 ÷ 200 | ((@g1b=black 1.50))
- @g2 green After: // 200 ÷ 100 | ((@g2b 2.00))
--- @h
# But the quick ratio __@h0=yellow goes down__
columns h=380 lines=1
- @h1 Before: // 150 ÷ 200 | ((@h1b=black 0.75))
- @h2 green After: // 50 ÷ 100 | ((@h2b 0.50))
--- @i
# In the current ratio, the bottom __@i0 shrinks more__
stack max=300 Top: from 300 to 200
- @i1 green 200 200 ;; Left
- @i2 (hatch) 100 100 ;; Paid: __@i2b one third__
stack max=300 Bottom: from 200 to 100
- @i3 gray 100 100 ;; Left
- @i4 (hatch) 100 100 ;; Paid: __@i4b one half__
text @i5 The same payment is a bigger part of __@i5b* the smaller number__
--- @ii
# In the quick ratio, the top __@ii0 shrinks more__
stack max=300 Top: from 150 to 50
- @ii1 green 50 50 ;; Left
- @ii2 (hatch) 100 100 ;; Paid: __@ii2b two thirds__
stack max=300 Bottom: from 200 to 100
- @ii3 gray 100 100 ;; Left
- @ii4 (hatch) 100 100 ;; Paid: __@ii4b one half__
--- @j
# Above 1 and below 1 are __@j0 opposites__
table Both move by the same amount | Above 1 | Below 1
- @j1 Both go down, like paying a bill | __@j1b* Up__ | __@j1c=yellow* Down__
- @j2 Both go up, like a short-term loan | __@j2b=yellow* Down__ | __@j2c* Up__
text @j3 Working capital, the top minus the bottom, __@j3b doesn't change__
```

First, the shop [f0] pays its suppliers $100,000. [f1] Debit [f1b] accounts payable, [f2] and credit [f2b] cash. [f3] So current assets and current liabilities [f3b] both lose $100,000. Both parts of the ratio move, so try the numbers. [g] [g1] The current ratio was 300 over 200, [g1b] 1.50. [g2] Now it's 200 over 100, and that's [g2b] 2.00. [g0] It went up. [h] Now try the quick ratio. [h1] It was 150 over 200, [h1b] 0.75. [h2] Now it's 50 over 100, [h2b] 0.50. [h0] It went down, and it was the same payment. [i] So why is that? [i1] In the current ratio, the top goes from 300 to 200, [i2] so it loses [i2b] a third. [i3] The bottom goes from 200 to 100, [i4] so it loses [i4b] half. [i0] The bottom shrinks more, so the ratio goes up. [i5] The same payment is always a bigger part of [i5b] the smaller number. [ii] In the quick ratio, the smaller number is on the top. [ii1] It goes from 150 to 50, [ii2] so it loses [ii2b] two thirds. [ii3] The bottom [ii4] still loses [ii4b] half. [ii0] So the top shrinks more, and the ratio goes down. [j] That gives you a rule, and it has [j0] two sides. [j1] When both parts go down by the same amount, a ratio above 1 goes [j1b] up, and a ratio below 1 goes [j1c] down. [j2] When both go up, like with a short-term loan, it's the other way around. Above 1 goes [j2b] down, and below 1 goes [j2c] up. [j3] And working capital is current assets minus current liabilities. That [j3b] doesn't change at all.

## Smaller things, every day (small)

```screen
# Sometimes __@k0 nothing moves__
buckets h=210
- @k1 ![cash] A customer pays
  - @k1a Cash up, and receivables down
  - @k1b Both ratios: __@k1c no change__
- @k4 ![bills] The shop writes off a receivable
  - @k4a Receivable down, and allowance down
  - @k4b Both ratios: __@k4c no change__
--- @kk
# When it sells a tent, __@k2 look at the quick ratio__
table Polar Outfitters Inc. sells a tent for cash | Current ratio | Quick ratio
- @k2a At __@k2d its cost__ | __@k2b No change__ | __@k2c* Goes up__
- @k3 At __@k3a a profit__ | __@k3b* Goes up__ | __@k3c* Goes up__
text @k5 Inventory __@k5b* is never in the quick ratio__, and cash always is
--- @l
# A dividend changes it __@l0 twice__
[left 42]
image shareholders 4:3 w=540
[right]
list plain
- @l1 Declared: $50,000 // of __@l1b new current liabilities__
- @l3 300 ÷ 250 = __@l3b=yellow* 1.20__, down from 1.50
- @l2 Paid: __@l2b* like any other bill__
--- @m
# For a loan of $100,000, ask __@m0 when it is due__
buckets h=210
- @m1 ![short-month-loan] Due in six months
  - @m2 Top and bottom __@m2b both go up__
  - @m3 400 ÷ 300 = __@m3b=yellow* 1.33__
- @m4 ![bank] Due in five years
  - @m5 __@m5b Only the top__ goes up
  - @m6 400 ÷ 200 = __@m6b* 2.00__
```

Now some smaller things. Sometimes [k0] nothing moves. [k1] Say that a customer pays. [k1a] Cash goes up, and receivables go down by the same amount. Both are current, and both are quick, [k1b] so there's [k1c] no change. [k4] Or the shop writes off a receivable. [k4a] The receivable goes down, and so does the allowance, so the net amount is the same. [k4b] Again, there's [k4c] no change. [kk] Selling a tent is different. [k2a] Say that it sells one for just [k2d] what it cost. Inventory turns into cash. The current ratio [k2b] doesn't change, [k2] but the quick ratio [k2c] goes up. [k5] That's because inventory [k5b] is never in it. [k3] And if there's [k3a] a profit, more cash comes in than the tent cost, so [k3b] [k3c] both go up. [l] A dividend moves the ratio [l0] twice. [l1] On the day that it's declared, say for $50,000, it's [l1b] a new current liability. [l3] The bottom goes up to 250, so the current ratio falls to [l3b] 1.20. [l2] On the day that it's paid, it's [l2b] like any other bill. [m] And for a loan, ask [m0] when it's due. Say that the shop borrows $100,000. [m1] If it's due in six months, [m2] the top and the bottom [m2b] both go up, [m3] and the current ratio falls to [m3b] 1.33. [m4] If it's due in five years, [m5] [m5b] only the top goes up, [m6] and the ratio rises to [m6b] 2.00.

## The shop buys its own shares (buyback)

```screen
# The shop __@n0 buys back shares__
[left 38]
image company-buys-its-shares 1:1 w=500
[right]
journal Polar Outfitters Inc.
- @n1 Dr __@n1b Treasury stock__ | 100,000
- @n2 Cr __@n2b Cash__ | 100,000
text @n3 Assets and equity go down. // The debt __@n3b* doesn't change__
--- @o
# It looks weaker __@o0 to a lender__
table Polar Outfitters Inc. | Before | After
- @o1 Current ratio, 200 ÷ 200 | 1.50 | ((@o1b=black 1.00))
- @o2 Debt-to-equity, 300 ÷ 200 | 1.00 | ((@o2b=black 1.50))
text @o3 Less cash, and the same debt on __@o3b=yellow* less equity__
--- @p
# But return on equity __@p0 goes up__
columns h=380 lines=1
- @p1 Before: // 60 ÷ 300 | ((@p1b=black 20%))
- @p2 green After: // 60 ÷ 200 | ((@p2b 30%))
text @p3 The shop __@p3b* didn't earn one dollar more__
--- @pp
# Below zero, these ratios __@pp0=yellow stop working__
[left 38]
image tilted-scale 1:1 w=480
[right]
list plain
- @pp1 Big buybacks, or big losses, can // push equity __@pp1b below zero__
- @pp2 Then ROE and debt-to-equity // __@pp2b=yellow mean nothing__
- @pp3 Use __@pp3b* debt-to-assets__: it has // no equity in it
```

Next, start over from the first numbers. The shop [n0] buys back $100,000 of its own shares. [n1] Debit [n1b] treasury stock, which makes equity smaller, [n2] and credit [n2b] cash. [n3] So assets and equity go down, and the debt [n3b] doesn't change. [o] Look at it [o0] the way a lender would. [o1] In the current ratio, only the top goes down. 200 over 200 is [o1b] 1.00. [o2] In debt-to-equity, only the bottom goes down. 300 over 200 is [o2b] 1.50. [o3] There's less cash, and the same debt sits on [o3b] less equity. [p] But look at [p0] return on equity. [p1] It was 60 over 300, [p1b] 20%. [p2] Now it's 60 over 200, [p2b] 30%. [p3] That looks better, but the shop [p3b] didn't earn one dollar more. Only the bottom got smaller. [pp] And there's a limit. [pp1] If a company buys back a lot of shares, or loses a lot, equity can fall [pp1b] below zero. [pp2] You can't divide by that and learn anything, [pp0] so return on equity and debt-to-equity [pp2b] mean nothing. [pp3] Look at [pp3b] debt-to-assets in their place.

## Two ways to count the tents (lifo)

```screen
# The shop buys three tents, and __@q0 sells two__
[left 38]
image tagged-tents 1:1 w=480
[right]
big @q1 The price __@q1b keeps going up__
list plain
- @q2 The first tent cost __@q2b $100__
- @q3 The second cost __@q3b $150__
- @q4 The third cost __@q4b $200__
--- @r
# LIFO sells __@r0 the newest cost__ first
table Two tents sold, one left | LIFO | FIFO
- @r1 Cost of goods sold | __@r1b $350__ | @r3 __@r3b $250__
- @r2 Inventory, the one that is left | __@r2b $100__ | @r4 __@r4b $200__
text @r6 The __@r6a LIFO reserve__: $200 - $100 = __@r6b* $100__
text @r7 Back to FIFO's cost: $350 - $100 = __@r7b* $250__
small @r5 LIFO: last-in, first-out; FIFO: first-in, first-out
--- @s
# So LIFO moves __@s0 three ratios__
buckets h=210
- @s1 ![share-drop] Lower than with FIFO
  - @s2 __@s2b=yellow* Gross margin__: the cost is higher
  - @s3 __@s3b=yellow* Current ratio__: the inventory is lower
- @s4 ![tent-count] Higher than with FIFO
  - @s5 __@s5b* Inventory turnover__: a bigger top, // and a smaller bottom
text @s6 The quick ratio is the same, and so are __@s6b* the tents__
```

Sometimes a ratio moves, and nothing really happened. The shop buys three tents, and [q0] sells two of them. [q1] But the price [q1b] keeps going up. [q2] The first tent cost [q2b] $100, [q3] the second [q3b] $150, [q4] and the third [q4b] $200. [r] With [r5] LIFO, last-in, first-out, [r0] the newest costs are sold first. [r1] So the two tents cost [r1b] $350, [r2] and the one that's left is the old one, at [r2b] $100. [r3] With FIFO, first-in, first-out, the two tents cost [r3b] $250, [r4] and the one that's left is at [r4b] $200. [r6] The gap in the inventory is called [r6a] the LIFO reserve, [r6b] here $100. Add it to LIFO's inventory, and you have FIFO's. [r7] And take its increase, here all $100, off LIFO's cost. That gives you [r7b] FIFO's $250. [s] So when prices go up, LIFO changes [s0] three ratios. [s1] Two are lower. [s2] [s2b] Gross margin is lower, because the cost of goods sold is higher. [s3] And [s3b] the current ratio is lower, because there's less inventory on the top. [s4] One is higher. [s5] [s5b] Inventory turnover is the cost of goods sold over the average inventory, so it has a bigger top and a smaller bottom. [s6] The quick ratio has no inventory in it, so it's the same. And the shop sold the same two [s6b] tents.

## The shop signs a lease (lease)

```screen
# The shop __@t0 rents a warehouse__ for five years
[left 38]
image warehouse 1:1 w=480
[right]
journal Polar Outfitters Inc.
- @t1 Dr __@t1b Right-of-use asset__ | 150,000
- @t2 Cr __@t2b Lease liability__ | 150,000
text @t3 __@t3b* $25,000__ of it is due within a year
--- @u
# The lease adds debt, but __@u0 no equity__
stack max=450 Debt: $450,000
- @u1 gray 300 $300,000 ;; Before the lease
- @u2 green 150 $150,000 ;; The lease
stack max=450 Equity: $300,000
- @u3 gray 300 $300,000 ;; No change
text @u4 Debt-to-equity: 450 ÷ 300 = __@u4b* 1.50__, up from 1.00
--- @x
# And the current ratio __@x0=yellow goes down__
buckets h=210
- @x1 ![warehouse] The top: current assets
  - @x2 The new asset __@x2b isn't current__
  - @x3 So it stays at 300
- @x4 ![calendar] The bottom: current liabilities
  - @x5 __@x5b $25,000__ is due within a year
  - @x6 So it goes from 200 to 225
text @x7 300 ÷ 225 = __@x7b=yellow* 1.33__, down from 1.50
--- @v
# The type of lease __@v0 changes EBITDA__
[left 34]
image contract 1:1 w=420
[right]
list plain
- @v1 EBITDA: earnings before interest, // taxes, depreciation, and amortization
- @v2 Operating lease: one cost, __@v2b=yellow* inside EBITDA__
- @v3 Finance lease: interest and amortization, // which EBITDA __@v3b* leaves out__
--- @w
# The same rent gives __@w0 two different numbers__
columns h=380 $ lines=1
- @w1 EBITDA // before the lease | 120000
- @w2 After, as an // operating lease | ((@w2b=black 80000))
- @w3 green After, as a // finance lease | ((@w3b 120000))
text @w4 The rent is __@w4b* $40,000 a year__ either way
```

Last, the shop [t0] rents a warehouse for five years. Any lease longer than twelve months goes on the balance sheet. [t1] Debit [t1b] a right-of-use asset, $150,000, [t2] and credit [t2b] a lease liability. [t3] Of that, [t3b] $25,000 is due within a year. [u] So [u1] the shop's debt was $300,000, [u2] and the lease adds $150,000. [u3] But equity [u0] doesn't change. [u4] So debt-to-equity goes up, to [u4b] 1.50. [x] What about the current ratio? [x1] Look at the top. [x2] The new asset [x2b] isn't current, [x3] so the top stays at 300. [x4] Now look at the bottom. [x5] The [x5b] $25,000 is current, because it's due within a year, [x6] so the bottom goes from 200 to 225. [x7] The ratio [x0] goes down, to [x7b] 1.33. [v] So far, both types of lease do the same. But they're different [v0] in EBITDA. [v1] That's earnings before interest, taxes, depreciation, and amortization. [v2] An operating lease has one cost, the rent, and it's [v2b] inside EBITDA. [v3] A finance lease has interest and amortization, and EBITDA [v3b] leaves both of them out. [w] [w1] Say that EBITDA was $120,000. [w4] The rent is [w4b] $40,000 a year. [w2] With an operating lease, EBITDA falls to [w2b] $80,000. [w3] With a finance lease, it stays at [w3b] $120,000. [w0] It's the same warehouse, and the same rent.

## Which way does it go? (recap)

```screen
# Which way __@rt does it go__?
recap
- @r1a :receipt: Pay a bill | @r1c Above 1, up. __@r1d* Below 1, down__
- @r2a :tent: Sell inventory | @r2c The quick ratio __@r2d* goes up__
- @r3a :calendar: Declare a dividend | @r3c The current ratio __@r3d* goes down__
- @r4a :refresh-cw: Buy back shares | @r4c Debt-to-equity and ROE __@r4d* go up__
- @r5a :layers: LIFO, as prices go up | @r5c __@r5d* Turnover up__, margin down
- @r6a :warehouse: Sign a lease | @r6c Debt-to-equity up, __@r6d* current ratio down__
```

So, which way [rt] does it go? [r1a] Pay a bill, [r1c] and a ratio above 1 goes up, and one [r1d] below 1 goes down. [r2a] Sell inventory, [r2c] and the quick ratio [r2d] goes up. [r3a] Declare a dividend, [r3c] and the current ratio [r3d] goes down. [r4a] Buy back shares, [r4c] and debt-to-equity and return on equity both [r4d] go up. [r5a] With LIFO, as prices go up, [r5c] [r5d] turnover is higher, and margin is lower. [r6a] And when you sign a lease, [r6c] debt-to-equity goes up, and [r6d] the current ratio goes down.

## Ask what moved (outro)

[links] So don't learn that list by heart. Think of the entry, look at the top and the bottom, and try it with small numbers. [next] The next video is the last one in FAR. A company misses its plan, and you'll find out why.
