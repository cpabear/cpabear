---
number: 3.8
title: A year in // the allowance account
subtitle: Aging, write-offs, recoveries, and the year-end adjustment
bear: piggy
voice: Gillian
spoken: shine
strip: Write-offs | Recovery | Aging | Expense
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## One account, a whole year (hook)

```screen
# The allowance for credit losses __@ti1* moves all year__
text @df What a company __@df1 does not expect to collect__ from its customers
buckets h=210
- @in ![jar-pour] __@in+0.3 It goes up__
  - @in1 With __@in1b the expense__
  - @in2 When a customer // __@in2b pays after all__
- @ou ![use-it-or-lose-it] __@ou+0.3 It goes down__
  - @ou1 When a bill // __@ou1b is written off__
--- @tm
# __@tm+0.2 T-Mobile's__ allowance, through 2025
logo t-mobile
bridge h=330 $
- @m1 (start) Start of // 2025 | 176
- @m2 Expense | ((@m2b=black +694))
- @m3 Written // off | ((@m3b=black -654))
- @m4 On bills // it bought | ((@m4b=black +10))
- @m5 (total) End of // 2025 | ((@m5b 226))
small In millions, on its accounts receivable, from T-Mobile's Form 10-K for 2025, Note 4
--- @x
# The expense is __@x1* a number of its own__
logo t-mobile
table T-Mobile in 2025 | In millions
- @x2 __@x2+0.3 Written off__ | $654
- @x3 __@x3+0.3 In the allowance at year-end__ | 226
- @x4 (total) __@x4+0.3=arrow The expense__ | ((@x4b $694))
```

When a company sells on credit, some of that money never comes in. [df] The allowance for credit losses is the part that it [df1] doesn't expect to collect. And that number [ti1] moves all year. [in] It goes up [in1] with [in1b] the expense that the company records, [in2] and when somebody [in2b] pays after all. [ou] It goes down [ou1] when a customer's bill [ou1b] is written off. [tm] Here's a real one. T-Mobile's customers owe it for their monthly bills. [m1] It started 2025 with an allowance of $176 million. [m2] Its expense for the year added [m2b] $694 million. [m3] It wrote off [m3b] $654 million. [m4] Some bills that it bought from another company [m4b] added $10 million. [m5] And it ended the year at [m5b] $226 million. [x] So there are three numbers here. [x2] One is what it wrote off. [x3] One is what's in the allowance at the end. [x4] And the expense, [x4b] $694 million, [x1] isn't either of those. [title] In this video, we'll follow one company's allowance through a year, [open] from January 1. We'll write off [writeoffs] a bill, [recoveries] get some money back, [aging] find out how much the allowance needs, and [adjust] record the expense. Then we'll [rollforward] work backward, and [expedient] use a shortcut.

## Where the year starts (open)

```screen
# __@ti1 Kodiak Supply Co.__ sells tools to builders
[left 38]
image tool-cabinet 1:1 w=480
[right]
big @a1 They have __@a1b 30 days to pay__
list plain
- @a2 Some of them __@a2b never will__
- @a3 Nobody knows __@a3b which ones__
--- @bs
# On January 1, it expects to collect __@ti2* $462,000__
statement Kodiak Supply Co. ;; Balance sheet, January 1 | Year 2
- @s1 __@s1+0.3 Accounts receivable__ | ((@s1b=black $480,000))
- @s2 __@s2+0.3 Less: allowance for credit losses__ | ((@s2b=black (18,000)))
- @s3 (double) __@s3+0.3 Accounts receivable, net__ | $462,000
text @s4 The allowance lowers an asset, so it is normally __@s4b* a credit__
```

[ti1] Kodiak Supply Company sells tools to builders. [a1] It gives them [a1b] 30 days to pay. [a2] Most of them will, and some of them [a2b] never will. [a3] But on the day of a sale, nobody knows [a3b] which ones. [bs] So here's its balance sheet on January 1 of Year 2. [s1] Builders owe it [s1b] $480,000. [s2] The allowance is [s2b] $18,000. [s3] So it expects to collect [ti2] $462,000. [s4] The allowance lowers an asset, so its normal balance is [s4b] a credit.

## A bill that will never be paid (writeoffs)

```screen
strip 1
# In May, one customer __@ti1 closes for good__
[left 38]
image closed-office 1:1 w=480
[right]
big @w1 It owes __@w1b $6,000__
list plain
- @w2 Kodiak Supply Co. __@w2b* writes off__ the bill
- @w3 There is __@w3b=yellow* no expense__ today
- @w4 That came earlier, // __@w4b with the allowance__
--- @je
# The write-off __@ti2 uses up some of the allowance__
journal May, Year 2
- @j1 Dr __@j1b Allowance for credit losses__ | 6,000
- @j2 Cr __@j2b Accounts receivable__ | 6,000
--- @net
# The net amount __@ti3* does not move__
table On the day of the write-off | Before | After
- @n1 __@n1+0.3 Accounts receivable__ | $500,000 | @n4 ((@n4b=black $494,000))
- @n2 __@n2+0.3 Allowance__ | (18,000) | @n5 ((@n5b=black (12,000)))
- @n3 (total) __@n3+0.3 Net__ | $482,000 | @n6 ((@n6b $482,000))
text @n4 Both lines fall by __@n4b+0.3 $6,000__
--- @all
strip done 1 @a2b -$23,000
# The write-offs take the allowance __@ti4=yellow* below zero__
[left 50]
tacct Allowance for credit losses
- @a1 right January 1 | 18,000
- @a2 left Written off | __@a2b 23,000__
- @a3 left (total) So far | ((@a3b=black 5,000))
[right]
list plain
- @a4 This is called __@a4b a debit balance__
- @a5 The books are __@a5b not wrong__
- @a6 It lost __@a6b* more than it expected__
```

Write-offs come first. In May, one customer [ti1] closes for good. [w1] It owes Kodiak [w1b] $6,000, and that money isn't coming. [w2] So Kodiak [w2b] writes off the bill. [w3] There's [w3b] no expense today. [w4] Kodiak always expected to lose some money, and it recorded that expense earlier, [w4b] when it built the allowance. [je] So the write-off just [ti2] uses up some of it. [j1] Debit [j1b] the allowance for $6,000. [j2] And credit [j2b] accounts receivable, because nobody's going to pay that bill. [net] Now look at the balance sheet that day. [n1] Customers owed $500,000, [n2] the allowance was $18,000, [n3] and the net was $482,000. [n4] The write-off takes [n4b] $6,000 off the first line, [n5] and [n5b] $6,000 off the second. [n6] So [n6b] the net [ti3] doesn't move. [all] More customers fail later on. [a1] The allowance started the year at $18,000. [a2] Over the whole year, Kodiak writes off [a2b] $23,000. [a3] So the account is [a3b] $5,000 [ti4] below zero. [a4] That's called [a4b] a debit balance. [a5] It doesn't mean that [a5b] the books are wrong. [a6] It means that Kodiak lost [a6b] more than it expected to.

## An old customer pays after all (recoveries)

```screen
strip 2
# In October, some money __@ti1 comes back__
[left 38]
image postbox 1:1 w=480
[right]
big @c1 An old customer sends __@c1b $3,000__
list plain
- @c2 It was written off __@c2b last year__
- @c3 This is called __@c3b* a recovery__
- @c4 First, __@c4b undo the write-off__
- @c5 Then __@c5b record the cash__
--- @rj
# A recovery takes __@ti2 two entries__
journal October, Year 2
- @r1 Dr __@r1b Accounts receivable__ | 3,000
- @r2 Cr __@r2b* Allowance for credit losses__ | 3,000
- @r3 Dr __@r3b Cash__ | 3,000
- @r4 Cr __@r4b Accounts receivable__ | 3,000
text @r5 There is __@r5b=yellow no gain__, and no revenue
--- @rn
strip done 2 @q3b +$3,000
# One asset __@ti3 turned into another__
table After both entries | Change
- @q1 __@q1+0.3 Cash__ | ((@q1b=black +$3,000))
- @q2 __@q2+0.3 Accounts receivable__ | @q2b $0
- @q3 __@q3+0.3 Allowance__, a bigger credit | ((@q3b=black +$3,000))
- @q4 (total) __@q4+0.3 Accounts receivable, net__ | ((@q4b=black -$3,000))
text @q5 Net income __@q5b* does not change__
```

In October, some money [ti1] comes back. [c1] An old customer sends Kodiak [c1b] $3,000. [c2] Kodiak had written that bill off [c2b] last year. [c3] This is called [c3b] a recovery, and it takes two steps. [c4] First, you [c4b] undo the write-off. [c5] Then you [c5b] record the cash. [rj] So there are [ti2] two entries. [r1] Put the $3,000 back in [r1b] accounts receivable, [r2] and back in [r2b] the allowance. [r3] After that, it's a payment like any other. Debit [r3b] cash, [r4] and credit [r4b] accounts receivable. [r5] There's [r5b] no gain here, and no revenue. [rn] So what changed? [q1] Cash is up by [q1b] $3,000. [q2] Accounts receivable went up, [q2b] and came right back down. [q3] The allowance is [q3b] $3,000 bigger, [q4] so the net is [q4b] $3,000 smaller. [ti3] One asset turned into another, [q5] and net income [q5b] didn't change.

## How much does the allowance need? (aging)

```screen
strip 3
# One customer is __@ti1=yellow bankrupt__
[left 38]
image builder 1:1 w=470
[right]
big @b1 Pinecrest Builders owes __@b1b $40,000__, // __@b1c more than 90 days late__
list plain
- @b0 All customers owe __@b0b $540,000__
- @b2 The others are __@b2b a pool__: they are alike
- @b3 This one __@b3b is not like them__ now
- @b4 Estimate its loss __@b4b* by itself__
--- @pi
# How much of its $40,000 __@ti2 will be lost__?
stack max=40000 Pinecrest Builders
- @p1 gray 10000 __@p1b $10,000__ ;; Should come in: 25%
- @p2 green 30000 __@p2b $30,000__ ;; Expected loss: 75%
text @p3 The allowance needs __@p3b* the 75%__, not the 25%
--- @ag
# The other $500,000: __@ag0 how late__ is each bill?
[left 44]
image allowance-aging-buckets 4:3 w=580
[right]
big @ag1 This is __@ag1b* an aging schedule__
list plain
- @ag2 Not due yet: __@ag2b most will be paid__
- @ag3 Over 90 days late: __@ag3b=yellow many won't__
- @ag4 So the loss rate __@ag4b goes up__
--- @po
# The pool is expected to lose __@g5b $20,000__
table tight December 31, Year 2 | Owed | Loss rate | Expected loss
- @g1 __@g1+0.3 Not due yet__ | $300,000 | 1% | @g1b ((@g1b+0.2=black $3,000))
- @g2 __@g2+0.3 1 to 30 days late__ | 120,000 | 5% | @g2b ((@g2b+0.2=black 6,000))
- @g3 __@g3+0.3 31 to 90 days late__ | 50,000 | 10% | @g3b ((@g3b+0.2=black 5,000))
- @g4 __@g4+0.3 Over 90 days late__ | 30,000 | 20% | @g4b ((@g4b+0.2=black 6,000))
- @g5 (total) The pool | $500,000 | | @g5b ((@g5b+0.2 $20,000))
--- @to
strip done 3 @st3 $50,000
# The allowance needs __@ti4* $50,000__
stack max=50000 On December 31, Year 2
- @st1 gray 20000 __@st1b $20,000__ ;; The pool
- @st2 green 30000 __@st2b $30,000__ ;; Pinecrest Builders
text @st4 This is a balance. It is __@st4b=yellow* not the expense__.
--- @tr
# Two ways to get that __@ti5=yellow wrong__
table The mistake | You get
- @t1 Leave Pinecrest Builders __@t1b=yellow in the pool, too__ ;; @t1d 20% of $40,000 is $8,000, counted twice | @t1c ((@t1c+0.2=black $58,000))
- @t2 Use __@t2b=yellow the 25%__ that should come in | @t2c ((@t2c+0.2=black $30,000))
- @t3 (total) __@t3+0.3=arrow Once, by itself, at 75%__ | ((@t3b $50,000))
```

Now it's December 31. [b0] Kodiak's customers owe it [b0b] $540,000. But one of them, [b1] Pinecrest Builders, owes [b1b] $40,000. It's [b1c] more than 90 days late, and now it's [ti1] bankrupt. [b2] Kodiak estimates the loss on the others together, as [b2b] a pool, because they're alike. [b3] Pinecrest [b3b] isn't like them anymore. [b4] So take it out, and estimate its loss [b4b] by itself. [pi] How much [ti2] will be lost? [p1] Kodiak's lawyer thinks that 25% will come in, [p1b] $10,000. [p2] So it expects to lose the other 75%, [p2b] $30,000. [p3] Read that part twice. You may be told what should come in, and the allowance needs [p3b] what won't. [ag] That leaves the other $500,000. Here, Kodiak asks [ag0] how late each bill is, and sorts them by that. [ag1] The result is called [ag1b] an aging schedule. [ag2] If a bill isn't due yet, [ag2b] it'll probably be paid. [ag3] If it's over 90 days late, [ag3b] it may never be. [ag4] So the loss rate [ag4b] goes up with age. [po] [g1] $300,000 isn't due yet. At 1%, that's [g1b] $3,000. [g2] One to 30 days late, 5% is [g2b] $6,000. [g3] 31 to 90 days late, 10% is [g3b] $5,000. [g4] And over 90 days, 20% is [g4b] $6,000. [g5] That's [g5b] $20,000 for the pool. [to] Put the two together. [st1] [st1b] $20,000 for the pool, [st2] and [st2b] $30,000 for Pinecrest. [st3] The allowance needs [ti4] $50,000. [st4] That's a balance, and it's [st4b] not the expense. [tr] Two mistakes [ti5] are easy to make here. [t1] If you leave Pinecrest [t1b] in the pool, too, [t1d] you count another 20% of its $40,000. That's $8,000 twice, [t1c] so you get $58,000. [t2] If you use [t2b] the 25% as its loss, [t2c] you get $30,000. [t3] Count it once, by itself, and it's [t3b] $50,000.

## The expense for the year (adjust)

```screen
strip 4
# The expense is __@ti1* $52,000__
[left 50]
tacct Allowance for credit losses
- @e1 right January 1 | 18,000
- @e2 left Written off | 23,000
- @e3 right Recovered | 3,000
- @e5 right Expense | ((@e5b 52,000))
- @e6 right (total) At the end | 50,000
[right]
big @e4 So far: __@e4b=yellow $2,000 below zero__
list plain
- @e7 Needed: __@e7b $50,000__
- @e8 __@e8b $2,000__ gets back to zero
- @e9 __@e9b $50,000__ more gets there
--- @ms
# What if it just records __@ms1=yellow the $50,000__?
table | Done right | The mistake
- @ms2 Before the entry | $2,000 debit | $2,000 debit
- @ms3 Expense | $52,000 | ((@ms3b=black $50,000))
- @ms4 (total) The allowance | $50,000 | ((@ms4b $48,000))
text @ms5 Net receivables and income are both __@ms5b=yellow* $2,000 too high__
--- @en
strip done 4 @y1b $52,000
# The entry __@ti2 fills the gap__
journal December 31, Year 2
- @y1 Dr __@y1b Credit loss expense__ | 52,000
- @y2 Cr __@y2b Allowance for credit losses__ | 52,000
text @y3 From $2,000 below zero, up to __@y3+0.8* $50,000__
--- @sm
# Two statements, __@ti3 two different numbers__
statement Kodiak Supply Co. ;; From its statements | Year 2
- (label) Balance sheet, December 31
- @z1 > __@z1+0.3 Accounts receivable__ | $540,000
- @z2 > __@z2+0.3 Less: allowance for credit losses__ | ((@z2b (50,000)))
- @z3 (total) > __@z3+0.3 Accounts receivable, net__ | $490,000
- (label) Income statement
- @z4 > __@z4+0.3 Credit loss expense__ | ((@z4b $52,000))
--- @si
# First, check __@ti4 which side it is on__
table To reach $50,000 | Before the entry | Expense
- @k1 Written off: $23,000 | __@k1b $2,000 debit__ | $52,000
- @k2 Written off: $15,000 | @k2b __@k2c $6,000 credit__ | @k2d ((@k2d+0.2 $44,000))
text @k3 A debit: __@k3b* add it__. A credit: __@k3c* subtract it__.
```

So what's the expense? Go back to the account. [e1] It started at $18,000. [e2] Write-offs took out $23,000, [e3] and the recovery put back $3,000. [e4] So it's [e4b] $2,000 below zero. [e7] But it needs [e7b] $50,000. [e8] It takes [e8b] $2,000 just to get back to zero, [e9] and then [e9b] $50,000 more. [e5] So the expense is [e5b] [ti1] $52,000, [e6] and the account ends where it should. [ms] What if Kodiak had just recorded [ms1] the $50,000? [ms2] It was $2,000 below zero, [ms3] so after [ms3b] $50,000 of expense, [ms4] the allowance would be only [ms4b] $48,000. [ms5] Then net receivables and income are both [ms5b] $2,000 too high. [en] So the right entry [ti2] fills the whole gap. [y1] Debit [y1b] credit loss expense for $52,000, because that's what these losses cost Kodiak this year. [y2] And credit [y2b] the allowance, [y3] to bring it up to $50,000. [sm] Now there are two statements, and [ti3] two different numbers. [z1] On the balance sheet, customers owe $540,000. [z2] Take off the allowance, [z2b] $50,000, [z3] and the net is $490,000. [z4] And the income statement has the expense, [z4b] $52,000. [si] So before you record the expense, check [ti4] which side the account is on. [k1] Kodiak had [k1b] a $2,000 debit. [k2] But say that it had written off only $15,000. [k2b] Then it would have [k2c] $6,000 left, as a credit, [k2d] and it would need only $44,000 more. [k3] So [k3b] add a debit to the balance that you need, and [k3c] subtract a credit.

## Two accounts, two missing numbers (rollforward)

```screen
strip off
# In Year 3, __@ti1=yellow two numbers are missing__
table Year 3 | Allowance | Receivables
- @f1 At the start | $50,000 | $540,000
- @f2 Expense | 34,000 |
- @f3 Credit sales | | 2,700,000
- @f4 Recoveries | 4,000 | 4,000
- @f5 Written off | __@f5b=yellow ?__ | __@f5b=yellow ?__
- @f6 Cash collected | | __@f6b=yellow ?__
- @f7 (total) At the end | $46,000 | $602,000
--- @al
# Start with the allowance: __@ti2 only one is missing__
bridge h=330 $
- @h1 (start) Start of // Year 3 | 50000
- @h2 Expense | +34000
- @h3 Recoveries | +4000
- @h5! Written // off | -42000
- @h4 (total) End of // Year 3 | 46000
eq @h3b $50,000 + $34,000 + $4,000 = ((@h3c=black $88,000))
eq @h4b $88,000 - $46,000 = ((@h5+0.4 $42,000))
--- @rc
# Then the cash collected is __@ti3* $2,600,000__
table tight Accounts receivable | Year 3
- @i1 __@i1+0.3 At the start__ | $540,000
- @i2 __@i2+0.3 Credit sales__ | 2,700,000
- @i3 __@i3+0.3 Recoveries, put back__ | 4,000
- @i4 __@i4b* Written off__ | (42,000)
- @i6! __@i6+0.3=arrow Cash collected__ | ((@i6+0.5 (2,600,000)))
- @i5 (double) __@i5+0.3 At the end__ | $602,000
text @i7 The cash includes __@i7b the $4,000__ that came back
```

An exam question may leave numbers out, and ask you to find them. In Kodiak's Year 3, [ti1] two are missing. Here are its two accounts, side by side. [f1] You have where they started, [f7] and where they ended. [f2] You have the expense, [f3] the credit sales, [f4] and the recoveries, which go in both. [f5] We don't know [f5b] what it wrote off, [f6] and we don't know [f6b] how much cash it collected. [al] Start with the allowance, because [ti2] only one number is missing there. [h1] It began with $50,000. [h2] The expense added $34,000, [h3] and recoveries added $4,000. [h3b] That's [h3c] $88,000. [h4] But only $46,000 is left, [h4b] so Kodiak wrote off the difference, [h5] $42,000. [rc] Now take that to accounts receivable. [i1] It began with $540,000. [i2] Add $2,700,000 of credit sales, [i3] and the $4,000 that was put back. [i4] Take off the write-offs that [i4b] you just found. [i5] $602,000 is still owed at the end. [i6] So the rest was collected, and that's [ti3] $2,600,000. [i7] It includes [i7b] the $4,000 from old customers.

## A shortcut, and who can use it (expedient)

```screen
# There is __@ti1 a shortcut__ for the estimate
[left 38]
image january-payment 1:1 w=480
[right]
big @pe __@pe+0.3* The practical expedient__
list plain
- @pe1 For __@pe1b current__ receivables and contract // assets from sales to customers
- @pe2 Any company: assume that // __@pe2b today's conditions last__
- @pe3 Not public: also count // __@pe3b who paid after year-end__
--- @fa
# Customers owe $200,000, __@ti2 and the loss rate is 3%__
stack max=200000 Owed on December 31
- @u1 green 140000 __@u1b $140,000__ ;; Paid by February 20
- @u2 gray 60000 __@u2b $60,000__ ;; Still not paid
text @u3 February 20: the day when __@u3b the statements are ready__
--- @pu
# The same customers, __@ti3 two allowances__
table Both use the shortcut | Public | Not public
- @v1 Counts later payments? | @v1b __@v1b+0.2=yellow No__ | @v3 __@v3+0.2* Yes__
- @v2 Needs an allowance | @v2b $200,000 | @v4 $60,000
- @v5 (total) Allowance, at 3% | @v5b ((@v5b+0.2=black $6,000)) | @v6 ((@v6+0.2 $1,800))
--- @ds
# The notes have to __@ti4 tell the reader__
[left 38]
image read-between-numbers 1:1 w=480
[right]
list ticks
- (v@d1) @d1 That it used __@d1b the practical expedient__
- (v@d2) @d2 That it counted __@d2b later payments__
- (v@d3) @d3 __@d3b The date__ when it stopped counting
```

Last, there's [ti1] a shortcut for the estimate. It's called [pe] the practical expedient. [pe1] It works only for [pe1b] current receivables, and contract assets, from sales to customers. [pe2] Any company can use it. It skips the forecast, and assumes that the conditions on December 31 [pe2b] will last. [pe3] A company that isn't public can then do one more thing. It can count [pe3b] who paid after year-end. [fa] Try it with some numbers. Customers owe $200,000, [ti2] and the loss rate is 3%. [u1] By February 20, they've paid [u1b] $140,000, [u2] and [u2b] $60,000 is still out. [u3] That's also the day when [u3b] the statements are ready. [pu] [v1] A public company [v1b] can't count those payments. [v2] So [v2b] it needs an allowance on all $200,000, [v5] and 3% of that is [v5b] $6,000. [v3] A private company can, if it chooses to. [v4] So it needs one only on the $60,000, [v6] and that's $1,800. [ti3] The same customers, and two allowances. [ds] And the notes have to [ti4] tell the reader. [d1] They say that the company used [d1b] the practical expedient. [d2] If it also counted [d2b] later payments, they say that, [d3] and give [d3b] the date when it stopped counting.

## The whole thing on one screen (recap)

```screen
# __@ti1 One year__ in the allowance
recap
- @r1 :scissors: A write-off | @r1b __@z1* No expense__, and the same net
- @r2 :undo-2: A recovery | @r2b Back in the allowance, __@z2* no gain__
- @r3 :user-x: A bankrupt customer | @r3b Out of the pool, __@z3* by itself__
- @r4 :calculator: The expense | @r4b __@z4* Whatever fills the gap__
- @r5 :search: A missing number | @r5b Start where __@z5* only one__ is missing
- @r6 :calendar-check: The shortcut | @r6b Later payments: __@z6* not for public companies__
```

Here's [ti1] the year on one screen. [r1] A write-off [r1b] has [z1] no expense, and leaves the net the same. [r2] A recovery [r2b] goes back in the allowance, with [z2] no gain. [r3] A bankrupt customer [r3b] comes out of the pool, and you estimate it [z3] by itself. [r4] The expense [r4b] is [z4] whatever fills the gap, so check for a debit balance. [r5] When numbers are missing, [r5b] start with the account where [z5] only one is. [r6] And with the shortcut, [r6b] a public company [z6] can't count later payments.

## Where to go next (outro)

[links] So follow the account from January 1, and by December 31, it'll tell you what the expense is. [next] In the next video, a customer signs a note that says nothing about interest, and we'll find the interest that's hiding in it. [date] See you in a minute, or see you tomorrow.
