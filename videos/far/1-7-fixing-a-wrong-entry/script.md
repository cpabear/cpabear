---
number: 1.7
title: Fixing a wrong entry
subtitle: Repairing mistakes and spotting errors that cancel out
bear: checklist
voice: Gillian
spoken: shine
links: Adjusting Journal Entries: the chapter, practice questions, and a simulation
---

## A payment that looked like a sale (hook)

```screen
# An old bill is paid, and it is posted __@h3=yellow as a sale__
[left 38]
image error-correction-eraser 1:1 w=500
[right]
list plain
- @h1 A customer pays __@h1b $4,500__ that it owed
- @h2 The clerk debits cash, // and __@h2b credits sales__
- @h4 An entry that fixes this is __@h4b* a correcting entry__
--- @two
# Some errors __@ti1 cancel out__, and some __@ti2=yellow never do__
buckets h=230
- @w1 ![dominoes] Interest left out
  - @w2 Next year is wrong __@w2b the other way__
- @w3 ![forgotten-tool] Depreciation left out
  - @w4 It stays wrong __@w4b=yellow until somebody fixes it__
--- @wh
# The fix depends on __@ti3 when you find the mistake__
timeline 0..3 pad=0
- @y1 year gray 0..1 Year 1
- @y2 year gray 1..2 Year 2
- @y3 year gray 2..3 Year 3
- @y0 0.5 w=300 The mistake
- @y4 1 ^ w=420 The books of Year 1 close
```

A customer sends Kodiak Supply Corp. [h1] a check for [h1b] $4,500, to pay an old bill. [h2] The clerk debits cash, and [h2b] credits sales. But [h3] it wasn't a sale. That sale was recorded months ago, and now it's in the books twice. [h4] An entry that fixes a mistake like this is called [h4b] a correcting entry. [two] And not every mistake behaves the same way. Some of them [ti1] cancel out, and some [ti2] never do. [w1] Leave out some interest this year, [w2] and next year is wrong by the same amount, [w2b] the other way. [w3] Leave out depreciation, [w4] and the books stay wrong [w4b] until somebody fixes them. [wh] The fix also depends on [ti3] when you find the mistake: [y1] [y0] in the same year, [y2] [y4] or after the books of that year have closed, [y3] or later still. [title] In this video, we'll fix Kodiak's mistakes one by one. We'll tell [diff] correcting entries from adjusting entries, and fix any entry [method] in three steps. Then comes [machine] a machine posted as a repair. After that, we'll see [accrual deferral] which errors cancel out, [noncb] which don't, and [when] how the date changes the fix.

## Correcting or adjusting? (diff)

```screen
# One fixes __@ti1 the timing__, and the other fixes __@ti2 a mistake__
buckets h=180
- @a0 ![calendar] __@a0b* Adjusting entry__
  - @a1 Nobody did anything wrong
  - @a2 Made at the end of a period
  - @a3 __@a3b Never__ uses cash
- @c0 ![eraser] __@c0b* Correcting entry__
  - @c1 Something was posted wrong, or not at all
  - @c2 Made when the mistake is found
  - @c3 __@c3b May__ use cash
--- @ex
# Ask __@ti3 why__ the entry is being made
table Debit and credit | Why | Kind
- @e1 Cash, Accounts receivable | @e1b A check was never posted | @e1c __@e1c Correcting__
- @e2 Interest receivable, Interest income | @e2b December's interest was earned | @e2c __@e2c* Adjusting__
- @e3 Supplies, Utilities expense | @e3b Supplies were posted as utilities | @e3c __@e3c=yellow Correcting__
```

At year-end, you'll make adjusting entries too, so don't mix up the two. [a0] [a0b] An adjusting entry fixes [ti1] the timing. [a1] Nobody did anything wrong. [a2] The period is over, and some income or expense belongs in it. [a3] It [a3b] never uses cash. [c0] [c0b] A correcting entry fixes [ti2] a mistake. [c1] Something was posted wrong, or wasn't posted at all. [c2] You make it whenever you find the mistake, [c3] and it [c3b] may use cash. [ex] So ask [ti3] why the entry is being made. [e1] Say you debit cash and credit receivables, [e1b] because a customer's check was never posted. [e1c] That's a correction. [e2] Now you debit interest receivable and credit interest income, [e2b] because December's interest has been earned. [e2c] That's an adjustment. [e3] The last one looks like an adjustment: debit supplies, credit utilities expense. [e3b] But it's there because supplies were posted to the wrong account. [e3c] So it's a correction.

## Three steps for any repair (method)

```screen
# Compare __@ti1 what was posted__ with __@ti2 what was right__
[left 38]
image checklist 1:1 w=460
[right]
list numbers
- @m1 Write the entry that __@m1b was posted__
- @m2 Write the entry that __@m2b should have been__
- @m3 Post __@m3b* the difference__
--- @p1
# The check: only __@ti3 the credit is wrong__
table The customer's $4,500 | Posted | Right
- @p2 Debit | @p2 Cash | @p3 Cash
- @p4 Credit | @p4 __@p4b=yellow Sales revenue__ | @p5 __@p5b* Accounts receivable__
text @p6 Cash was right, so __@p6b leave it alone__
--- @f0
# This entry takes out the sale __@ti4 that never was__
journal The correction
- @f1 Dr __@f1b Sales revenue__ | ((@f1c=black 4,500))
- @f2 Cr __@f2b* Accounts receivable__ | ((@f2c=black 4,500))
--- @s0
# The next one has __@ti5=yellow two mistakes in it__
[left 38]
image receipts 1:1 w=460
[right]
table Supplies for next year, paid in cash | Posted | Right
- @s1 Supplies | | @s1b $3,200
- @s2 Utilities expense | @s2b __@s2b+0.3=yellow $2,300__ |
- @s3 Cash | @s3b __@s3b+0.3=yellow (2,300)__ | @s3c (3,200)
--- @g0
# This time, the fix __@ti6 needs cash__
journal The correction
- @g1 Dr __@g1b* Supplies__ | ((@g1c=black 3,200))
- @g2 Cr __@g2b Utilities expense__ | ((@g2c=black 2,300))
- @g3 Cr __@g3b Cash__ | ((@g3c 900))
--- @tb
# A trial balance __@ti7=yellow would not have warned you__
[left 38]
image scale 1:1 w=460
[right]
list plain
- @t1 Both wrong entries had // __@t1b equal debits and credits__
- @t2 So the totals __@t2b still agreed__
- @t3 You can also reverse the whole entry, // and __@t3b post it again__
```

Any wrong entry can be fixed in three steps. [m1] First, write down the entry that [ti1] [m1b] was posted. [m2] Then write the entry that [ti2] [m2b] should've been posted. [m3] The correction is [m3b] the difference between them. [p1] Try it on the customer's check. [p2] The clerk debited cash, [p3] and that's right. [p4] The clerk credited [p4b] sales. [p5] It should've been [p5b] accounts receivable. So only [ti3] the credit is wrong. [p6] And since cash was right, [p6b] you leave it alone. [f0] [f1] Debit [f1b] sales revenue for [f1c] $4,500, to take out the sale [ti4] that never was. [f2] Credit [f2b] accounts receivable for [f2c] $4,500, because the customer doesn't owe it anymore. [s0] The next entry has [ti5] two mistakes in it. Kodiak bought supplies for next year, and [s1] [s1b] paid $3,200 in cash. [s2] The clerk posted them to utilities expense, and also swapped two digits, [s2b] so the entry says $2,300. [s3] Cash went down by [s3b] $2,300, too, [s3c] and not by $3,200. [g0] So the fix [ti6] needs cash. [g1] Debit [g1b] supplies for the full [g1c] $3,200. [g2] Credit [g2b] utilities for the [g2c] $2,300 that never belonged there. [g3] And credit [g3b] cash for the [g3c] $900 that was missed. [tb] Would a trial balance have shown you any of this? [ti7] It wouldn't. [t1] Both wrong entries had [t1b] equal debits and credits, [t2] so the totals [t2b] still agreed. [t3] One more thing. Some companies reverse the whole wrong entry, [t3b] and then post the right one. The balances come out the same.

## A machine posted as a repair (machine)

```screen
# Kodiak Supply Corp. buys __@ti1 a $24,000 machine__
[left 38]
image factory-machine 1:1 w=480
[right]
list plain
- @k1 It starts work __@k1b on July 1, Year 1__
- @k2 It should last __@k2b 4 years__, // and then be worth __@k2c $4,000__
- @k3 The clerk posted it // to __@k3b=yellow repairs expense__
--- @q0
# First, make it __@ti2 an asset__
journal The correction
- @q1 Dr __@q1b* Machinery__ | ((@q1c=black 24,000))
- @q2 Cr __@q2b Repairs expense__ | ((@q2c=black 24,000))
text @q3 That is __@q3b=yellow only half the job__
--- @d0
# Then record the __@ti3 depreciation it missed__
eq @d1 $24,000 - $4,000 | @d2 = $20,000 | @d3 over 4 years = __@d3+0.5 $5,000 a year__
eq @d4 $5,000 | @d4+0.4 × 6/12 | @d5 = ((@d5+0.3 $2,500))
journal December 31, Year 1
- @d6 Dr __@d6b Depreciation expense__ | 2,500
- @d7 Cr __@d7b* Accumulated depreciation__ | 2,500
--- @b0
# Income before tax rises __@ti4 by $21,500__
bridge h=340 $
- @b1 (green) Repairs // taken out | +24,000
- @b2 Depreciation // put in | -2,500
- @b3 (total) Rise in // income | 21,500
```

Now a bigger one. Kodiak bought [ti1] a $24,000 machine. [k1] It started work [k1b] on July 1, Year 1. [k2] It should last [k2b] four years, and then be worth [k2c] $4,000. [k3] But the clerk posted the whole cost to [k3b] repairs expense. [q0] The first step is to make it [ti2] an asset. [q1] Debit [q1b] machinery for [q1c] $24,000, [q2] and credit [q2b] repairs expense for [q2c] $24,000. [q3] It's easy to stop here, but that's [q3b] only half the job. [d0] If the machine is an asset, it also needs [ti3] depreciation, and nobody recorded any. [d1] Take the cost less the $4,000 it'll be worth, [d2] which is $20,000. [d3] Spread over four years, that's $5,000 a year. [d4] But it only worked from July to December, six months out of twelve. [d5] So Year 1 gets $2,500. [d6] Debit [d6b] depreciation expense, [d7] and credit [d7b] accumulated depreciation. [b0] What does all that do to income? [b1] Taking out the repairs adds $24,000. [b2] The depreciation takes back $2,500. [b3] So Year 1's income before tax goes up [ti4] by $21,500.

## An error that cancels out (accrual)

```screen
# At year-end, __@ti1 $9,000 of interest__ is left out
timeline -0.5..6.5 pad=0
- @i0 year gray -0.5..3 Year 1
- @i2 year gray 3..6.5 Year 2
- @i1 3 ^ w=380 December 31 ;; $9,000 owed, and not recorded
- @i3 4.4 w=380 January 10 ;; $9,000 paid
text @i4 So Year 2 is charged for __@i4b=yellow Year 1's interest__
--- @co
# One year is __@ti2 too high__, and the next is __@ti3 too low__
columns h=300 $
- (legend) gray Right
- (legend) green Posted
- @r1 Income before tax, // Year 1 | 80,000 | @r1b ((@r1c=black 89,000))
- @r2 Income before tax, // Year 2 | 95,000 | @r2b ((@r2c=black 86,000))
text @r3 The two years add up to __@r3b* $175,000__ either way
--- @ta
# By the end of Year 2, __@ti4 the balance sheet is right again__
table What is wrong, and by how much | Year 1 | Year 2
- @s1 Income | @s1b $9,000 too high | @s1c $9,000 too low
- @s2 Retained earnings, December 31 | @s2b $9,000 too high | @s2c __@s2d* Right__
- @s3 Interest payable, December 31 | @s3b $9,000 too low | @s3c __@s3d* Right__
text @s4 This is __@s4b* a counterbalancing error__
```

Those mistakes were all found in the year they were made. What if nobody notices? [i0] At the end of Year 1, Kodiak owes the bank [i1] [ti1] $9,000 of interest, and doesn't record it. [i2] Year 2 begins. [i3] On January 10, it pays the $9,000, [i4] and records all of it as an expense of Year 2. So Year 2 is charged for [i4b] Year 1's interest. [co] Look at what that does, before tax. [r1] Year 1's income should be $80,000. [r1b] With $9,000 of interest missing, it's [ti2] too high, at [r1c] $89,000. [r2] Year 2's should be $95,000. [r2b] It has $9,000 of interest that isn't its own, so it's [ti3] too low, at [r2c] $86,000. [r3] But add up the two years, and it's [r3b] $175,000 either way. [ta] Now follow it on the statements. [s1] Income is [s1b] $9,000 too high in Year 1, [s1c] and $9,000 too low in Year 2. [s2] So retained earnings are [s2b] too high at the end of Year 1, [s2c] but at the end of Year 2, [s2d] they're right. [s3] Interest payable is [s3b] too low at the end of Year 1. [s3c] A year later, the bill has been paid, so that's [s3d] right, too. [ti4] The balance sheet has fixed itself. [s4] That's why it's called [s4b] a counterbalancing error.

## The same thing with prepayments (deferral)

```screen
# A year of insurance __@ti1 covers two years' books__
timeline 0..24 pad=0
- @n0 year gray 0..12 Year 1
- @n1 year gray 12..24 Year 2
- @n2 span green 6..18 $16,000 of insurance
- @n3 6 ^ w=300 July 1
- @n4 18 ^ w=300 June 30
text @n5 Half of it, __@n5b $8,000__, is Year 1's expense, and nobody recorded it
--- @in
# Year 2 ends up with __@ti2=yellow all of it__
table Insurance expense | Year 1 | Year 2 | Both
- @o1 Right | @o1 $8,000 | @o1 $8,000 | @o1b $16,000
- @o2 Posted | @o2b __@o2b+0.3=yellow 0__ | @o2c __@o2c+0.3=yellow 16,000__ | @o2d ((@o2d+0.3 16,000))
--- @un
# It works for __@ti3 revenue__, too
table Service revenue, $12,000 collected November 1 for 6 months | Year 1 | Year 2 | Both
- @u1 Right | @u1b $4,000 | @u1c $8,000 | @u1c $12,000
- @u2 Posted | @u2b __@u2b+0.3=yellow 12,000__ | @u2c __@u2c+0.3=yellow 0__ | @u2d ((@u2d+0.3 12,000))
text @u3 At the end of Year 1, unearned revenue is __@u3b $8,000 too low__
```

Prepayments work the same way. [n0] On July 1 [n1] [n3] of Year 1, [n2] Kodiak paid $16,000 for [n4] twelve months of insurance. So [ti1] it covers half of Year 1, and half of Year 2. [n5] Year 1's half is [n5b] $8,000, and nobody recorded it as an expense. [in] [o1] The right answer is $8,000 in each year, [o1b] and $16,000 in all. [o2] What the books have is [o2b] nothing in Year 1. Then the policy runs out, [o2c] and Year 2 gets [ti2] all $16,000. [o2d] The total is the same. So this one cancels out as well. [un] And it works for [ti3] revenue. On November 1, Kodiak collected $12,000 for six months of service. [u1] Two of those months are in Year 1, [u1b] so $4,000 belongs there, [u1c] and $8,000 belongs in Year 2. [u2] But the clerk called [u2b] all $12,000 revenue on the first day, [u2c] and left nothing for Year 2. [u2d] Again, the total is right, and both years are wrong. [u3] And at the end of Year 1, a liability is missing. Unearned revenue is [u3b] $8,000 too low.

## An error that never cancels (noncb)

```screen
# What if __@ti1=yellow depreciation__ is left out?
[left 38]
image forgotten-tool 1:1 w=480
[right]
list plain
- @v1 In Year 1, Kodiak Supply Corp. // skips __@v1b $5,000 of depreciation__
- @v2 In Year 2, it records // __@v2b only Year 2's $5,000__
- @v3 Nothing in Year 2 __@v3b=yellow makes up for it__
--- @ac
# Accumulated depreciation is __@ti2=yellow $5,000 behind, every year__
columns h=330 $
- (legend) gray Right
- (legend) green Posted
- @x1 End of Year 1 | 5,000 | @x1b 0
- @x2 End of Year 2 | 10,000 | @x2b 5,000
- @x3 End of Year 3 | 15,000 | @x3b 10,000
text @x4 And retained earnings are __@x4b=yellow $5,000 too high__, each time
--- @nf
# Somebody has to __@ti3 fix it__
journal Found in Year 2, before tax
- @z1 Dr __@z1b* Retained earnings__ | ((@z1c=black 5,000))
- @z2 Cr __@z2b* Accumulated depreciation__ | ((@z2c=black 5,000))
text @z3 Year 2's own depreciation __@z3b does not change__
```

Now for an error that never cancels. [v1] Say that in Year 1, Kodiak forgets [v1b] $5,000 of [ti1] depreciation on its trucks. [v2] In Year 2, it remembers, and records [v2b] Year 2's $5,000. [v3] But nothing in Year 2 [v3b] makes up for the year that was missed. [ac] You can see it in accumulated depreciation. [x1] At the end of Year 1, it should be $5,000, [x1b] and it's zero. [x2] After Year 2, it should be $10,000, [x2b] and it's $5,000. [x3] After Year 3, it should be $15,000, [x3b] and it's $10,000. So it's [ti2] $5,000 behind, every year. [x4] Each year-end, retained earnings are [x4b] $5,000 too high. [nf] That goes on until the trucks are gone, or until somebody [ti3] fixes it. [z1] In Year 2, you'd debit [z1b] retained earnings for [z1c] $5,000, because Year 1's income was too high, and that's where Year 1's income went. [z2] Then credit [z2b] accumulated depreciation for [z2c] $5,000. [z3] Year 2's own depreciation [z3b] doesn't change.

## When you find it (when)

```screen
# The missing $9,000 of interest: __@ti1 when is it found?__
stairs
- @w1 Have the books of // Year 1 closed? | @w1n No > Record the interest
- @w2 Have the books of // Year 2 closed? | @w2n No > Fix retained earnings
- @w3 (end) No entry
--- @j0
# Found in Year 1, it is __@ti2 an ordinary accrual__
journal December 31, Year 1
- @j1 Dr __@j1b Interest expense__ | 9,000
- @j2 Cr __@j2b* Interest payable__ | 9,000
text @j3 Nothing has closed yet, so __@j3b* Year 1 comes out right__
--- @l0
# Found in Year 2, it goes __@ti3 to retained earnings__
journal During Year 2, after the interest was paid
- @l1 Dr __@l1b* Retained earnings__ | ((@l1c=black 9,000))
- @l2 Cr __@l2b Interest expense__ | ((@l2c=black 9,000))
text @l3 With tax at 25%, retained earnings change by // __@l3b* $6,750__, the part that is left after tax
--- @th
# Found in Year 3, it needs __@ti4 no entry__
[left 38]
image old-folder 1:1 w=460
[right]
list plain
- @o1 Retained earnings are __@o1b* already right__
- @o2 But if Year 1 and Year 2 are shown // next to Year 3, __@o2b=yellow they are still wrong__
- @o3 So those two columns __@o3b are corrected__
```

Go back to the $9,000 of interest. What you write depends on [ti1] when it's found. [w1] Have the books of Year 1 closed? [w1n] If not, just record the interest. [w2] If they have, have the books of Year 2 closed? [w2n] If not, the fix goes to retained earnings. [w3] And if they have, there's no entry to make. [j0] Here's each one. In Year 1, it's [ti2] an ordinary accrual. [j1] Debit [j1b] interest expense for $9,000, [j2] and credit [j2b] interest payable, because Kodiak still owes it. [j3] Nothing has closed yet, so [j3b] Year 1 comes out right. [l0] In Year 2, you can't touch Year 1's interest expense, because that account has closed [ti3] to retained earnings. [l1] So you debit [l1b] retained earnings for [l1c] $9,000. [l2] And you credit [l2b] interest expense for [l2c] $9,000, because Year 2 was charged for interest that wasn't its own. [l3] If you're given a tax rate, retained earnings change by the amount after tax. At 25%, that's [l3b] $6,750. [th] In Year 3, both years have closed, and [o1] retained earnings are [o1b] already right. So there's [ti4] no entry. [o2] But look at the income statements of Year 1 and Year 2. If they're shown again next to Year 3, [o2b] they're still wrong, [o3] so those columns [o3b] are corrected.

## The whole thing on one screen (recap)

```screen
# Fixing a wrong entry, on one screen
recap
- @z1 :calendar: Adjusting entry | @z1 Fixes __@zz1* the timing__, and never uses cash
- @z2 :eraser: Correcting entry | @z2 Posts __@zz2* the difference__ from the right entry
- @z3 :cog: An asset expensed | @z3 Move the cost, and __@zz3* add the depreciation__
- @z4 :repeat: Accruals, prepayments | @z4 Two years wrong, then __@zz4* it cancels out__
- @z5 :triangle-alert: Depreciation left out | @z5 Wrong __@zz5* until it is fixed__
- @z6 :lock: The year has closed | @z6 The fix goes to __@zz6* retained earnings__
```

Here's fixing a wrong entry on one screen. [z1] An adjusting entry fixes [zz1] the timing, and never uses cash. [z2] A correcting entry fixes a mistake. Compare what was posted with what was right, and post [zz2] the difference. [z3] If an asset was expensed, move the cost, and [zz3] add the depreciation. [z4] If an accrual or a prepayment was left out, two years are wrong, and then [zz4] it cancels out. [z5] If depreciation was left out, the books stay wrong [zz5] until it's fixed. [z6] And once the year has closed, the fix goes to [zz6] retained earnings.

## Where to go next (outro)

[links] That's fixing a wrong entry. [next] In the next video, we'll take one company's trial balance, adjust it, and build all of its statements.
