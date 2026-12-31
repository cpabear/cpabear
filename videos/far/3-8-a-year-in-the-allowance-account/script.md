---
number: 3.8
title: A year in // the allowance account
subtitle: Aging, write-offs, recoveries, and the year-end adjustment
bear: piggy
voice: Rob
spoken: shine
strip: Write-offs | Recoveries | Aging target | Credit loss entry
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## One account, a whole year of entries (hook)

```screen
# One contra-asset tracks __@ti1 expected credit losses__
[left 44]
image allowance-aging-buckets 4:3 w=560
[right]
big @ce ASC 326: __@ce2* current expected // credit losses (CECL)__
list plain
- @h0 Records __@h0b* lifetime expected losses__ // from day one
- @h1 Reduces gross receivables to // __@h1b what you expect to collect__
--- @mv
# The allowance __@ti4 moves all year long__
[left 38]
image ledger 1:1 w=450
[right]
list plain
- @h1c Opens with a __@h1d credit balance__
- @h2 Drops when accounts are __@h2b written off__
- @h3 Rises when cash __@h3b comes back__
- @h4 Trued up to the __@h4b* aging target__
--- @yr
# Four events move the allowance __@ti2 through a year__
cards h=170
- @c1 ![invoice] __@c1b Write-offs__ ;; Remove bad bills
- @c2 ![check] __@c2b Recoveries__ ;; Cash comes back
- @c3 ![aging-piles] __@c3b Aging__ ;; Set the target
- @c4 ![report] __@c4b Year-end entry__ ;; Close the gap
--- @why
# The aging total is __@ti3=yellow* never the expense__ alone
buckets h=190
- @w1 ![plan] Balance sheet target
  - @w1b Ending allowance // from the __@w1c* aging schedule__
- @w2 ![receipts] Income statement expense
  - @w2b Whatever adjustment // __@w2c* reaches that target__
```

When a firm sells on credit, some buyers will never pay. [ce] Under ASC 326, the [ce2] current expected credit losses model, or CECL, one contra-asset tracks [ti1] those expected losses. [h0] You record [h0b] lifetime expected losses on day one, [h1] cutting gross receivables down to [h1b] what the firm expects to collect. [mv] That account [ti4] moves all year long. [h1c] It starts with an opening [h1d] credit balance. [h2] It drops when bad accounts are [h2b] written off. [h3] It rises when an old customer [h3b] pays after all. [h4] On December 31, you true it up to the [h4b] aging target. [yr] Follow those four events [ti2] through a year: [c1] [c1b] write-offs, [c2] [c2b] recoveries, [c3] [c3b] aging, and [c4] [c4b] the year-end entry. [why] Keep one rule first. [w1] Aging sets [w1b] the balance sheet [w1c] ending balance, [ti3] never the expense alone. [w2] Credit loss expense is [w2b] whatever entry [w2c] gets you there. [title] In this video, we'll trace [open] Kodiak Supply Co. from day one through [writeoffs] write-offs and [recoveries] a recovery, build [aging] an aging schedule with a bankrupt account, book [adjust] the year-end entry, solve [rollforward] a rollforward backward, and work [expedient] the practical expedient.

## Opening balances and the year's events (open)

```screen
# __@ti1 Kodiak Supply Co.__ opens Year 2
[left 38]
image warehouse 1:1 w=480
[right]
statement Kodiak Supply Co. ;; January 1, Year 2 |
- @s1 __@s1b Accounts receivable, gross__ | ((@v1 $480,000))
- @s2 Less: allowance for credit losses | ((@v2=black (18,000)))
- @s3 (double) __@s3b=arrow Accounts receivable, net__ | ((@v3 $462,000))
text @s4 The allowance carries a normal __@s4b* credit balance__
--- @tl
# Four events move the balance __@ti2 across Year 2__
timeline pad=0 0..13.5 w=290
- @tl year green 0..13 Year 2
- @t1 1.6 __@t1b January 1__ ;; Opening credit: // $18,000
- @t2 5.0 ^ __@t2b May__ ;; Write-offs total // $23,000
- @t3 8.8 __@t3b October__ ;; Recovery of // $3,000
- @t4 12.6 ^ __@t4b December 31__ ;; Aging target: // __@t4c $50,000__
```

Meet [ti1] Kodiak Supply Co., a wholesale hardware seller that gives buyers 30 days to pay. [s1] On January 1 of Year 2, [s1b] gross receivables are [v1] $480,000. [s2] Its allowance opens at [v2] $18,000, [s3] so [s3b] net receivables are [v3] $462,000. [s4] Because it cuts an asset, the allowance has a normal [s4b] credit balance. [tl] Here is [ti2] Year 2 on a timeline. [t1] We open on [t1b] January 1 at $18,000. [t2] By [t2b] May and through the year, Kodiak writes off $23,000 of bad accounts. [t3] In [t3b] October, a customer written off in Year 1 sends $3,000. [t4] On [t4b] December 31, aging calls for a [t4c] $50,000 ending balance.

## Mid-year write-offs (writeoffs)

```screen
strip 1
# A write-off removes __@ti1 one bad account__
[left 38]
image invoice 1:1 w=460
[right]
big @w1 In May, one shop // __@w1b closes for good__
list plain
- @w2 Unpaid bill: __@w2b $6,000__
- @w3 Kodiak Supply Co. takes it out // of __@w3b* both accounts__
- @w4 __@w4b=yellow* No expense__ is booked today
--- @je
# Debit the allowance, __@ti2=yellow* never expense__
journal May, Year 2
- @j1 Dr __@j1b Allowance for credit losses__ | 6,000
- @j2 Cr __@j2b Accounts receivable__ | 6,000
note @j3 Why zero income impact? ;; Expense was already booked when the __@j3b* allowance was built__.
--- @net
# Net receivables __@ti3* do not move__
table Effect of the $6,000 write-off | Before | After
- @n1 Accounts receivable, gross | $500,000 | @n2 ((@n2b $494,000))
- @n3 Less: allowance for credit losses | (18,000) | @n4 ((@n4b (12,000)))
- @n5 (total) __@n5b=arrow Accounts receivable, net__ | ((@n6=black $482,000)) | @n7 ((@n7b $482,000))
text @n8 Both drop by $6,000: __@n8b* net AR and net income stay flat__
--- @all
strip done 1 @a3 -$23,000
# Total write-offs __@ti4 tip the account into a debit__
[left 58]
tacct Allowance for credit losses
- @a1 right Jan 1 | 18,000
- @a2 left Write-offs | __@a2b 23,000__
- @a3 left (total) Debit balance | ((@a3b=black 5,000))
[right]
image empty-bucket 1:1 w=390
text @a4 Write-offs drained // all $18,000 and __@a4b* went $5,000 past zero__
```

Start with mid-year write-offs. [w1] In May, one shop [w1b] closes its doors for good, [w2] owing Kodiak [w2b] $6,000. [w3] Kodiak writes off [ti1] that specific bad account by pulling it out of [w3b] both accounts. [w4] Watch the classic exam trap: there is [w4b] no expense on this entry. [je] [j1] Debit [j1b] Allowance for credit losses for $6,000, [j2] and credit [j2b] Accounts receivable for $6,000. You [ti2] never hit expense here, [j3] because Kodiak already booked it when the [j3b] allowance was built. [net] Check the balance sheet before and after. [n1] Suppose gross receivables stood at $500,000, [n3] less the $18,000 allowance, [n5] [n5b] or [n6] $482,000 net. [n2] Afterward, gross drops to [n2b] $494,000 [n4] and the allowance drops to [n4b] $12,000. [n7] Net receivables stay right at [n7b] $482,000. They [ti3] do not move, [n8] and [n8b] net income stays flat too. [all] Now add up the full year. [a1] Opening was $18,000. [a2] Total write-offs hit [a2b] $23,000. [a4] That empties the account and goes [a4b] $5,000 past zero, [a3] leaving a [a3b] $5,000 debit. It has [ti4] tipped to the debit side.

## An unexpected recovery (recoveries)

```screen
strip 2
# In October, an old customer __@ti1 pays after all__
[left 38]
image cash 1:1 w=460
[right]
big @rc1 __@rc1b $3,000__ arrives from // a Year 1 write-off
list plain
- @rc2 Step 1: __@rc2b* undo the write-off__ // to put the bill back
- @rc3 Step 2: __@rc3b* record the cash__ // like any payment
- @rc4 __@rc4b=yellow* Never credit revenue__ or a gain
--- @rje
# A recovery takes __@ti2 two journal entries__
journal October, Year 2
- @r1 Dr __@r1b Accounts receivable__ | 3,000
- @r2 Cr __@r2b Allowance for credit losses__ | 3,000
- @r3 Dr __@r3b Cash__ | 3,000
- @r4 Cr __@r4b Accounts receivable__ | 3,000
text @r5 Going through AR keeps the __@r5b customer's payment history__
--- @rnet
# What does a recovery do to __@ti3 net receivables__?
table After reinstating and collecting $3,000 | Change
- @rn1 Accounts receivable, gross | $0 (up $3,000, then down $3,000)
- @rn2 Allowance for credit losses | +$3,000 credit
- @rn3 (total) __@rn3b=arrow Accounts receivable, net__ | ((@rn4 -$3,000))
- @rn5 Cash | ((@rn6 +$3,000))
text @rn7 Total assets stay flat, and __@rn7b* net income stays flat__
--- @rt
strip done 2 @t4 +$3,000
# Before year-end, the allowance sits at a __@ti4* $2,000 debit__
[left 58]
tacct Allowance for credit losses
- @t1 right Jan 1 | 18,000
- @t2 left Write-offs | 23,000
- @t3 right Recoveries | __@t3b 3,000__
- @t4 left (total) Unadjusted | ((@t4b=black 2,000))
[right]
list plain
- @t5 Credits: __@t5b $21,000__
- @t6 Debits: __@t6b $23,000__
- @t7 Net balance: // __@t7b=yellow* $2,000 debit__
```

In October, a shop written off in Year 1 [ti1] pays after all, [rc1] sending [rc1b] $3,000. [rc2] Take two steps. First, [rc2b] undo the write-off to put the account back. [rc3] Second, [rc3b] record the cash. [rc4] A recovery [rc4b] never creates revenue or a gain. [rje] Here are the [ti2] two entries. [r1] Debit [r1b] Accounts receivable for $3,000, [r2] and credit [r2b] Allowance for credit losses for $3,000. [r3] Next, debit [r3b] Cash, [r4] and credit [r4b] Accounts receivable for $3,000. [r5] Going through receivables keeps [r5b] the customer's payment record intact. [rnet] Check the balance sheet effect. [rn1] Gross receivables go up and down by $3,000. [rn2] The allowance rises by $3,000, [rn3] [rn3b] so [ti3] net receivables fall [rn4] $3,000, [rn5] while cash rises [rn6] $3,000. [rn7] Total assets and [rn7b] net income stay flat. [rt] Update the T-account. [t1] Opening $18,000 [t3] plus the [t3b] $3,000 recovery [t5] gives [t5b] $21,000 of credits, [t2] against [t6] [t6b] $23,000 of debits. [t4] Right before adjustment, Kodiak holds a [t4b] [ti4] $2,000 debit, [t7] [t7b] still $2,000 under zero.

## Year-end aging and a bankrupt account (aging)

```screen
strip 3
# Sort accounts by age, and __@ti1 pull out outliers__
[left 44]
image allowance-aging-buckets 4:3 w=560
[right]
big @bk Dec 31 gross AR: __@bk2 $540,000__
list plain
- @bk3 ASC 326 pools accounts with // __@bk3b* shared risk__
- @bk4 Pinecrest Builders owes __@bk4b $40,000__ // (over 90 days) and is bankrupt
- @bk5 Pull it out and measure it // __@bk5b* by itself__
--- @ind
# Measure Pinecrest Builders __@ti2 by itself__
[left 38]
image worried 1:1 w=440
[right]
table Pinecrest Builders ($40,000 owed) | Amount
- @p1 Expected to collect (25%) | ((@p1b=black $10,000))
- @p2 Expected loss (__@p2c* 75%__) | ((@p2b $30,000))
text @p3 Use the __@p3b* expected loss rate__, not the collection rate
--- @pool
# Age the remaining __@ti3 $500,000__ shared pool
table tight December 31, Year 2 (shared pool) | Balance | Loss rate | Allowance
- @g1 Current | $300,000 | 1% | @g1b $3,000
- @g2 1 to 30 days past due | 120,000 | 5% | @g2b 6,000
- @g3 31 to 90 days past due | 50,000 | 10% | @g3b 5,000
- @g4 Over 90 days (ex. Pinecrest) | 30,000 | 20% | @g4b 6,000
- @g5 (total) __@g5b=arrow Shared pool subtotal__ | $500,000 | | ((@g5c $20,000))
--- @tot
strip done 3 @st2 $50,000
# Required ending allowance: __@ti4* $50,000__
stack max=50000 Required allowance at December 31, Year 2
- @st1 gray 20000 __@st1b $20,000__ ;; Shared pool ($500,000)
- @st2 green 30000 __@st2b $30,000__ ;; Pinecrest Builders ($40,000)
eq @st3 $20,000 + $30,000 | @st4 = ((@st4b $50,000))
--- @trap
# Two aging traps that __@ti5=yellow cost easy points__
table What went wrong | Required allowance
- @tr1 Left Pinecrest inside // the 20% pool too | ((@tr1b=black $58,000)) ;; __@tr1c=yellow Double-counts $8,000__
- @tr2 Used the 25% collection // rate as the loss rate | ((@tr2b=black $30,000)) ;; __@tr2c=yellow $20,000 too low__
- @tr3 (total) __@tr3b=arrow Pull out, then apply 75%__ | ((@tr3c $50,000))
--- @pct
# One single rate works __@ti6 the exact same way__
[left 38]
image scale 1:1 w=440
[right]
big @pc1 Percentage of receivables approach
eq @pc2 $500,000 × 4% | @pc3 = ((@pc3b $20,000))
text @pc4 Still gives the __@pc4b* required ending balance__, // never the expense by itself
```

Now it's December 31, and [bk] gross receivables are [bk2] $540,000. [bk3] Under ASC 326, you estimate losses in pools with [bk3b] shared risk. [bk4] One over-90-day buyer, Pinecrest Builders, owes [bk4b] $40,000 and filed for bankruptcy. It no longer fits the pool. [bk5] So [ti1] pull it out and measure it [bk5b] by itself. [ind] Look at Pinecrest [ti2] alone. [p1] Kodiak expects to collect 25%, or [p1b] $10,000. [p2] So the expected loss is [p2c] 75%, [p2b] or $30,000. [p3] Check whether a problem gives the collection rate or [p3b] the loss rate. [pool] Now age the other [ti3] $500,000. [g1] Current balances of $300,000 at 1% need [g1b] $3,000. [g2] One to 30 days at 5% need [g2b] $6,000. [g3] Thirty-one to 90 days at 10% need [g3b] $5,000. [g4] The $30,000 left over 90 days at 20% needs [g4b] $6,000. [g5] [g5b] The pool totals [g5c] $20,000. [tot] Add both parts: [st1] [st1b] $20,000 for the pool [st2] plus [st2b] $30,000 for Pinecrest [st3] [st4] gives a [ti4] required balance of [st4b] $50,000. [trap] Dodge [ti5] two traps here. [tr1] Leaving Pinecrest in the 20% pool gives [tr1b] $58,000 and [tr1c] counts $8,000 twice. [tr2] Using the 25% collection rate gives [tr2b] $30,000, [tr2c] $20,000 too low. [tr3] [tr3b] Pull it out, apply 75%, and land on [tr3c] $50,000. [pct] And if a question skips the aging table and gives one single rate, it works [ti6] the exact same way. [pc1] Under the percentage of receivables approach, [pc2] 4% of the $500,000 pool [pc3] gives [pc3b] $20,000. [pc4] Either way, that number is [pc4b] the ending balance you need, not the expense.

## The year-end credit loss entry (adjust)

```screen
strip 4
# Crossing zero makes the expense __@ti1* $52,000__
[left 58]
tacct Allowance for credit losses
- @e1 right Jan 1 | 18,000
- @e2 left Write-offs | 23,000
- @e3 right Recoveries | 3,000
- @e4 left Unadjusted | 2,000
- @e5 right Expense | ((@e5b 52,000))
- @e6 right (total) Dec 31 | 50,000
[right]
big @e7 Two steps to $50,000
list plain
- @e8 __@e8b $2,000__ clears // the debit to zero
- @e9 __@e9b $50,000__ builds // the ending credit
--- @je
strip done 4 @j2 $52,000
# Record the __@ti2 December 31 adjusting entry__
journal December 31, Year 2
- @j1 Dr __@j1b Credit loss expense__ | 52,000
- @j2 Cr __@j2b Allowance for credit losses__ | 52,000
note @j3 Balance sheet drives expense ;; Aging sets the __@j3b* ending allowance__, and expense plugs the gap.
--- @stm
# Where both numbers land __@ti3 on the statements__
statement Kodiak Supply Co. ;; Year 2 statements |
- @b1 (label) __@b1b Balance sheet, December 31__ |
- @b2 > Accounts receivable, gross | $540,000
- @b3 > Less: allowance for credit losses | (50,000)
- @b4 (total) > __@b4b=arrow Accounts receivable, net__ | ((@b4c $490,000))
- @b5 (label) __@b5b Income statement, Year 2__ |
- @b6 > __@b6b Credit loss expense__ | ((@b6c $52,000))
--- @cmp
# Compare a credit start with __@ti4 a debit start__
svg h=420
<g><line x1="280" y1="56" x2="280" y2="255" style="stroke:var(--line);stroke-width:3" /><line x1="280" y1="322" x2="280" y2="410" style="stroke:var(--line);stroke-width:3" /><text x="280" y="34" text-anchor="middle" style="fill:var(--quiet)">Zero</text></g>
<g><line x1="1400" y1="56" x2="1400" y2="410" style="stroke:var(--line);stroke-width:3" /><text x="1400" y="34" text-anchor="middle" style="fill:var(--quiet)">Target: $50,000</text></g>
<text x="414" y="118" data-at="c1">From $6,000 credit</text>
<g data-at="c1"><bar x="414" y="142" width="980" class="gray" height="68" /></g>
<text x="1390" y="118" text-anchor="end" font-weight="500" data-at="c1" hl="c1b">Expense: $44,000</text>
<text x="235" y="298" data-at="c2">From $2,000 debit</text>
<g data-at="c2"><bar x="235" y="322" width="1159" class="green" height="68" /></g>
<text x="1390" y="298" text-anchor="end" font-weight="500" data-at="c2" hl="c2b">Expense: $52,000</text>
--- @mist
# What if Kodiak Supply Co. __@ti5=yellow books $50,000 straight__?
[left 38]
image jar-pour 1:1 w=440
[right]
table December 31, Year 2 | Right | Mistake
- @m1 Unadjusted debit | ($2,000) | ($2,000)
- @m2 Credit loss expense | 52,000 | ((@m2b=black 50,000))
- @m3 (total) Ending allowance | $50,000 | ((@m3b $48,000))
text @m4 Expense is __@m4b=yellow $2,000 too low__, // and net AR is __@m4c=yellow* $2,000 too high__
```

Now close the T-account. [e1] Opening $18,000, [e2] write-offs of $23,000, [e3] and recoveries of $3,000 [e4] leave a $2,000 debit. [e6] Aging calls for a $50,000 credit. [e7] Cross zero in two steps. [e8] First, [e8b] $2,000 gets back to zero. [e9] Then [e9b] $50,000 builds the ending credit. [e5] So expense is [e5b] [ti1] $52,000. [je] Book the [ti2] December 31 entry. [j1] Debit [j1b] Credit loss expense for $52,000, [j2] and credit [j2b] Allowance for credit losses for $52,000. [j3] Aging locks in [j3b] the ending allowance, and expense plugs the gap. [stm] See where both land [ti3] on the statements. [b1] On the [b1b] balance sheet, [b2] gross receivables of $540,000 [b3] less the $50,000 allowance [b4] [b4b] gives [b4c] $490,000 net. [b5] On the [b5b] income statement, [b6] [b6b] expense is [b6c] $52,000. [cmp] Change one fact. [c1] Had write-offs been just $15,000, Kodiak would hold a $6,000 credit, needing only [c1b] $44,000 of expense. [c2] From a [ti4] $2,000 debit, it takes [c2b] $52,000. [mist] What if someone [ti5] books $50,000 straight? [m1] From a $2,000 debit, [m2] adding [m2b] $50,000 [m3] ends at [m3b] $48,000. [m4] Expense is [m4b] $2,000 too low, and net receivables are [m4c] $2,000 too high.

## Solving backward for missing write-offs (rollforward)

```screen
strip off
# In Year 3, solve backward for __@ti1 missing write-offs__
[left 38]
image magnifier 1:1 w=440
[right]
table Allowance rollforward, Year 3 | Amount
- @f1 Beginning balance (Jan 1) | $50,000
- @f2 Add: credit loss expense | 34,000
- @f3 Add: recoveries | 4,000
- @f4 Less: write-offs | __@f4b=yellow Unknown__
- @f5 (total) Ending balance (Dec 31) | $46,000
--- @br
# Credits add in; __@ti2 only write-offs drain it__
bridge h=360 $
- @b1 (start) Jan 1 | 50,000
- @b2 Expense | +34,000
- @b3 Recoveries | +4,000
- @b4! Write-offs | -42,000
- @b5 (total) Dec 31 | 46,000
eq @b6 $50,000 + $34,000 + $4,000 - $46,000 | @b7 = ((@b7b $42,000))
--- @dw
# Direct write-off is __@ti3=yellow* not GAAP__ when losses are material
buckets h=190
- @d1 ![plan] Allowance method (CECL)
  - @d1b Year 3 expense: __@d1c* $34,000__
  - @d1d Matches losses to // the __@d1e period of sale__
- @d2 ![bills] Direct write-off method
  - @d2b Write-offs less recoveries: // __@d2c=yellow $38,000__ ($42,000 - $4,000)
  - @d2d Waits for default: // __@d2e=yellow wrong period__
```

Simulations also run the T-account backward for [ti1] missing write-offs. [f1] In Year 3, Kodiak starts at $50,000. [f2] Expense is $34,000, [f3] and recoveries add $4,000. [f5] Ending allowance is $46,000. [f4] What are the [f4b] unknown write-offs? [br] Build the bridge. [b1] Start at $50,000, [b2] add $34,000 of expense, [b3] and add $4,000 of recoveries: $88,000 in. [b5] Only $46,000 stays at December 31, [b6] and [ti2] only write-offs pull it down. [b4] [b7] Subtract $46,000 from $88,000, and write-offs are [b7b] $42,000. [dw] Notice one quick contrast. [d1] Under CECL, Year 3 expense is [d1b] [d1c] $34,000, [d1d] putting losses in [d1e] the period of sale. [d2] Direct write-off would book [d2b] write-offs less recoveries, [d2c] $38,000, [d2d] waiting for default in [d2e] the wrong period. When losses are material, direct write-off is [ti3] not GAAP.

## The practical expedient (expedient)

```screen
# Current trade AR: __@ti1 the practical expedient__
[left 38]
image weigh-dates 1:1 w=450
[right]
big @pe1 CECL shortcut: skip the forecast
list plain
- @pe2 For __@pe2b* current trade AR and contract assets__ // from customer contracts
- @pe3 Assumes Dec 31 conditions // __@pe3b* stay the same__
- @pe4 __@pe4b=yellow Still adjust__ history for // today, and __@pe4c disclose__ it
--- @priv
# Private entities get __@ti2 one extra election__
[left 38]
image mailbox 1:1 w=440
[right]
big @pr1 Use __@pr1b* subsequent cash collections__
list plain
- @pr2 Allowed __@pr2b=yellow* only__ with // the practical expedient
- @pr3 Paid by the __@pr3b* cutoff date__? // Needs zero allowance
- @pr4 Cutoff is on or before statements // are __@pr4b ready to issue__
--- @fac
# __@ti5 $200,000__ at 3%, with __@f14 $140,000 paid__ by Feb 20
stack max=200000 December 31 current trade AR: $200,000
- @fa1 green 140000 __@fa1b $140,000__ ;; Paid Jan 1 to Feb 20, Year 3
- @fa2 gray 60000 __@fa2b $60,000__ ;; Still unpaid on Feb 20
text @fa3 Historical rate adjusted for Dec 31 conditions: __@fa3b* 3%__
--- @pbe
# Same receivables, __@ti3 two different allowances__
table Public vs. private entity (3% rate) | Public company | Private company
- @c1 Practical expedient elected? | Yes | Yes
- @c2 Subsequent collections excluded? | __@c2b=yellow No__ | __@c2c* Yes ($140,000)__
- @c3 Balance needing allowance | $200,000 | @c3b $60,000
- @c4 (total) __@c4b=arrow Required allowance (3%)__ | ((@c4c=black $6,000)) | @c4d ((@c4e $1,800))
--- @scope
# Watch the __@ti4 scope and disclosures__
buckets h=190
- @sc1 ![calendar] What must be disclosed
  - @sc1b Policy election for // the __@sc1c practical expedient__
  - @sc1d Private entities: both elections // plus the __@sc1e* cutoff date__
- @sc2 ![loan] What is not eligible
  - @sc2b __@sc2c=yellow* Long-term notes receivable__
  - @sc2d Loans outside // customer revenue contracts
```

One newer CECL rule shows up often: [ti1] the practical expedient for short-term receivables. [pe1] Under current U.S. GAAP, any firm may skip a macro forecast [pe2] for [pe2b] current trade receivables and contract assets from customer contracts. [pe3] It assumes December 31 conditions [pe3b] stay the same over the asset's short life. [pe4] It must [pe4b] still adjust past rates for current conditions and [pe4c] disclose it. [priv] A private company or not-for-profit gets [ti2] one extra election: [pr1] [pr1b] subsequent cash collections. [pr2] That option works [pr2b] only alongside the practical expedient. [pr3] Balances collected by the [pr3b] cutoff date need zero allowance, [pr4] up to when statements are [pr4b] ready to issue. [fac] Test both on [ti5] $200,000 of current trade receivables [fa3] at a [fa3b] 3% loss rate. [fa1] Customers pay [f14] [fa1b] $140,000 by February 20, Year 3, [fa2] leaving [fa2b] $60,000 unpaid. [pbe] Compare the two entities. [c1] Both elect the practical expedient. [c2] The public firm [c2b] cannot deduct later collections, [c3] so 3% of $200,000 [c4] [c4b] equals [c4c] $6,000. [c2c] The private firm excludes the $140,000 paid, [c3b] applies 3% to $60,000, [c4d] and books [c4e] $1,800. [ti3] Same bills, two allowances. [scope] Catch [ti4] scope and disclosures. [sc1] Disclose [sc1b] [sc1c] the practical expedient, [sc1d] and private entities disclose both elections plus [sc1e] the cutoff date. [sc2] Never use either shortcut on [sc2b] [sc2c] long-term notes receivable [sc2d] or non-customer loans.

## The whole thing on one screen (recap)

```screen
# A full year in __@ti1 the allowance account__
recap
- @r1 :scissors: Write-offs | __@z1* No expense__, and net AR stays flat
- @r2 :undo-2: Recoveries | Reinstate AR and allowance, __@z2* no gain__
- @r3 :users: Bankrupt outliers | Pull from pool; measure __@z3* by itself__
- @r4 :calculator: Year-end expense | Move unadjusted (watch __@z4* debits__) to target
- @r5 :search: Rollforward plug | Opening + expense + recoveries - ending = __@z5* write-offs__
- @r6 :mail-check: Practical expedient | Skip forecast; private firms may cut __@z6* paid bills__
```

Here is [ti1] the whole year on one screen. [r1] Write-offs bring [z1] no expense and leave net receivables flat. [r2] Recoveries undo the write-off before cash, with [z2] no gain. [r3] Pull bankrupt buyers out of the pool and measure each [z3] by itself. [r4] Check for a credit or [z4] debit before plugging year-end expense to the target. [r5] Run the rollforward backward when [z5] write-offs are missing. [r6] And use the practical expedient, with private firms able to exclude [z6] bills paid before the cutoff.

## Where to go next (outro)

Track the allowance T-account before touching December 31, and every CECL entry clicks. [links] The full Cash and Receivables chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, a buyer signs a note with no interest or a low rate, and we'll split the sale from the loan and sort out nontrade receivables. [date] See you there.
