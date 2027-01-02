---
number: 3.7
title: Receivables rollforward: // ledger against subledger
subtitle: Two records, and the balance they should both show
bear: fishing
voice: Brendon
spoken: shine
links: Reconciliations and Rollforwards: the chapter and practice questions
---

## Two ways to check a balance (hook)

```screen
# Is __@ti1 the receivables balance__ right?
buckets h=220
- @ro ![calendar] A rollforward
  - @ro1 How the balance __@ro1b moved over the year__
- @re ![two-forms] A reconciliation
  - @re1 Two records, __@re1b on one date__
  - @re2 Every difference, __@re2b explained__
--- @gy
# __@ti2 Goodyear__ changed its accounting system
logo goodyear
[left 38]
image rubber 1:1 w=480
[right]
big @g1 It makes __@g1+0.4 tires__
list plain
- @g2 From 1999: __@g2+0.6 a new system__
- @g3 Parts of it did not work with the old ones
- @g4 Receivables __@g4b=yellow* in the ledger were too high__
--- @gq
# In __@ti3 2003__, it set out __@rc to reconcile__
logo goodyear
[left 38]
image bills 1:1 w=460
[right]
text @q "__@q1=line Billings to customers__ // and __@q2=line cash collections__ were // appropriate during this period."
small Goodyear's Form 10-K for 2003, Note 2
--- @off
# It took __@off2* $25 million__ off its receivables
logo goodyear
timeline 1998.4..2003.9 w=420
- @off 1999 1999 ;; New accounting system
- @ov span row=1 gray 1999.3..2000.9 __@ov+0.3=yellow Too much recorded__
- @fix 2003 2003 ;; __@fix+0.6 Reconciled, and corrected__
text @les Compare the records __@les+0.6 every month__, not after four years
```

How do you know that [ti1] the receivables balance is right? There are two ways to check. [ro] A rollforward [ro1] shows how the balance [ro1b] moved over the year. [re] A reconciliation [re1] compares two records [re1b] on one date, [re2] and [re2b] explains every difference. [gy] When a company doesn't do that, the balance can be wrong for years. [ti2] Goodyear [g1] makes tires. [g2] In 1999, it started to move to a new accounting system, [g3] and parts of it didn't work with the old ones. [g4] So the receivables [g4b] in its general ledger came out too high. [gq] In [ti3] 2003, it set out [rc] to reconcile its accounts, and found the problem. The customers' bills had been right all along. [q] In Goodyear's words, [q1] "Billings to customers and [q2] cash collections were appropriate during this period." [off] But in 1999 and 2000, [ov] too much had gone into the ledger. So Goodyear had to take [off2] $25 million off its receivables. [fix] That was about four years after the new system started. [les] It's a lot easier to compare the two records every month. [title] In this video, we'll see [records] why receivables have two records, [sources] find the right numbers, and [roll] build the balance ourselves. Then we'll [halves] fix each record, [cutoff] find a sale that's in neither one, and [aging] redo the allowance. Last, we'll sort out [kinds] which differences need an entry, and [reduce] what else can bring the balance down.

## One balance, kept twice (records)

```screen
# __@ti1 Polar Co.__ keeps its receivables twice
[left 38]
image two-records 1:1 w=520
[right]
big @pc It sells __@pc2 tents__ to camping shops
list plain
- @gl General ledger: __@gl2* one total__, // the control account
- @sl Subledger: __@sl2* each customer__
- @bo Every sale and payment goes in __@bo2 both__
--- @doc
# On December 31, they are __@ti2=yellow $1,000 apart__
[left 41]
doc General ledger ;; Accounts receivable
- @d1 (total) One total | ((@d1b=black $118,000))
[right]
doc Subledger ;; Each customer
- @d2 Panda Sports | $52,000
- @d3 Cub Outfitters | 40,000
- @d4 Moon Bear Gear | 25,000
- @d5 (total) All customers | ((@d5b=black $117,000))
--- @pl
# Do not __@ti3=yellow just write off__ the $1,000
[left 38]
image plug 1:1 w=520
[right]
big @p1 That entry is called __@p1+0.8=yellow a plug__
list plain
- @p2 It makes the numbers match
- @p3 It __@p3b explains nothing__
- @p4 Here, __@p4b* both numbers are wrong__
```

[ti1] Polar Co. sells [pc] [pc2] tents to camping shops, on credit. It keeps its receivables in two places. [gl] The general ledger has [gl2] one total, called the control account. [sl] The subledger has [sl2] a balance for each customer, so Polar knows who to call. [bo] Every sale, and every payment, should go in [bo2] both. [doc] So on December 31, the two should match. [d1] But the ledger says [d1b] $118,000. [d2] And in the subledger, [d3] when you add up [d4] the three customers, [d5] you get [d5b] $117,000. [ti2] They're $1,000 apart. [pl] It's tempting to [ti3] just write off the $1,000. [p1] An entry like that is called a plug. [p2] It makes the two numbers match, [p3] but it [p3b] explains nothing. [p4] And here, [p4b] both of them are wrong.

## Where each number comes from (sources)

```screen
# Build __@bl a third number__, and compare
[left 38]
image magnifier 1:1 w=460
[right]
big @rf A rollforward
list plain
- @rf1 The __@rf1+0.3 beginning balance__
- @rf2 Plus __@rf2+0.3 what went up__
- @rf3 Less __@rf3+0.3 what went down__
- @rf4 Is the __@rf4+0.3* ending balance__
--- @src
# Do not test the ledger __@ti1=yellow with the ledger__
table What you need | __@wg Where to get it__
- @l0 __@l0+0.3 Beginning balance__ | @l0b Last year's statements
- @l1 __@l1+0.3 Credit sales__ | @l1b Sales journal
- @l2 __@l2+0.3 Collections__ | @l2b Cash receipts journal
- @l3 __@l3+0.3 Credit memos__ | @l3b Credit memo register
- @l4 __@l4+0.3 Write-offs__ | @l4b The approved list
--- @cash
# Not all of the cash __@ti2 came from receivables__
[left 34]
image register 1:1 w=420
[right]
table The year's cash receipts | $230,000
- @c1 __@c1b=yellow Cash sales__ | (20,000)
- @c2 __@c2b=yellow An old van__ | (5,000)
- @c3 (double) __@c3b=arrow Collections on account__ | ((@c3c $205,000))
```

So which record is right? To find out, build [bl] a third number, [rf] with a rollforward. [rf1] Start with the beginning balance, [rf2] add what went up, [rf3] subtract what went down, [rf4] and you have the ending balance. [src] But don't test the ledger [ti1] with the ledger. If you copy a number from it, you copy its mistakes, too. So look at [wg] where each piece should come from. [l0] The beginning balance [l0b] comes from last year's statements. [l1] Credit sales [l1b] come from the sales journal, [l2] and collections [l2b] from the cash receipts journal. [l3] Credit memos, for things like returns, [l3b] have their own register. [l4] And for write-offs, [l4b] use the list that a manager approved. [cash] Be careful with the cash. Polar took in $230,000 this year, but not all of it [ti2] came from receivables. [c1] $20,000 was from [c1b] cash sales, [c2] and $5,000 was for [c2b] an old van that it sold. [c3] So [c3b] collections on account were only [c3c] $205,000.

## Build the balance (roll)

```screen
# The rollforward ends at __@ti1* $115,000__
bridge h=460 max=360000 $
- @b0 (start) Beginning | 100000
- @b1 Credit sales | ((@b1b=black +240000))
- @b2 Recoveries | ((@b2b=black +2000))
- @b3 Collections | ((@b3b=black -205000))
- @b4 Credit memos | ((@b4b=black -14000))
- @b5 Write-offs | ((@b5b=black -8000))
- @b6 (total) Ending | ((@b6b 115000))
--- @rv
# Why does a recovery __@rv1 go up first__?
journal A shop that was written off pays $2,000
- @rv2 Dr __@rv2+0.4 Accounts receivable__ | 2,000
- @rv3 Cr __@rv3+0.4 Allowance for credit losses__ | 2,000
text @rv4 Then the cash is __@rv4+0.5 a collection__, like any other
--- @cmp
# So __@ti2=yellow both records__ are too high
table At December 31 | Balance | Too high by
- @m0 __@m0+0.3 Rollforward__ | $115,000 |
- @m1 __@m1+0.3 General ledger__ | $118,000 | @m1b ((@m1b+0.3 $3,000))
- @m2 __@m2+0.3 Subledger__ | $117,000 | @m2b ((@m2b+0.3 $2,000))
```

Now put them together. [b0] Polar started the year with $100,000. [b1] It sold [b1b] $240,000 of tents on credit. [b2] It had [b2b] $2,000 of recoveries. [b3] It collected [b3b] $205,000. [b4] It gave credits of [b4b] $14,000, [b5] and it wrote off [b5b] $8,000. [b6] That leaves [b6b] [ti1] $115,000. [rv] Why do the recoveries [rv1] go up? Polar had written those accounts off, and then the shops paid after all. [rv2] So it puts the receivable back, [rv3] and puts the allowance back with it. [rv4] Then the $2,000 of cash is a collection, like any other. [cmp] So [m0] if that's right, [ti2] both records are too high. [m1] The ledger is over [m1b] by $3,000, [m2] and the subledger [m2b] by $2,000. Now you know what to look for.

## Fix each record for its own mistakes (halves)

```screen
# The ledger __@ti1 missed__ __@cm a credit memo__
[left 38]
image torn-tent 1:1 w=520
[right]
big @k1 Some tents __@k1+0.4 arrived torn__
text @k1c So the shop pays __@k1c+0.4 $3,000 less__
table tight General ledger | $118,000
- @k2 The credit memo | ((@k2b (3,000)))
- @k3 (double) Corrected | ((@k3b $115,000))
--- @en
# The ledger is wrong, so __@ti2 it needs an entry__
journal December 31
- @e1 Dr __@e1+0.4 Sales returns and allowances__ | 3,000
- @e2 Cr __@e2+0.4 Accounts receivable__ | 3,000
--- @sb
# The subledger has __@ti3 one invoice twice__
[left 38]
image invoice 1:1 w=460
[right]
table tight Subledger | $117,000
- @s1 The second copy | ((@s1b (2,000)))
- @s2 (double) Corrected | ((@s2b $115,000))
text @s3 Delete it there: __@s3b=yellow no entry__
--- @hid
# $1,000 was hiding __@ti4* $5,000 of mistakes__
stack max=3000 The ledger was too high by
- @h1 green 3000 __@h1b $3,000__
stack max=3000 The subledger was too high by
- @h2 green 2000 __@h2b $2,000__
- @h3 (hatch) 1000 __@h3b $1,000__ ;; All that you could see
--- @tr
# They can agree, __@ti5=yellow and both be wrong__
table The $3,000 credit memo | Ledger | Subledger
- @t1 Fixed the right way | $115,000 | $115,000
- @t2 __@t2b=yellow Taken out of the subledger__ | $118,000 | ((@t3=black $118,000))
```

Work on each record by itself. Start with the ledger. [k1] Some tents arrived torn, so [k1c] Polar took $3,000 off the shop's bill, with [cm] a credit memo. The memo went into the subledger, but [ti1] the ledger missed it. [k2] Take off [k2b] the $3,000, [k3] and the ledger is at [k3b] $115,000. [en] The ledger was wrong, so [ti2] it needs an entry. [e1] Debit sales returns and allowances, because Polar earned less on that sale, [e2] and credit accounts receivable. [sb] Now the subledger. Somebody typed in [ti3] one invoice twice. [s1] Take out [s1b] the second copy, for $2,000, [s2] and that's [s2b] $115,000, too. [s3] The ledger already had this one right, so there's [s3b] no entry. [hid] Now look at what almost happened. [h1] The ledger was over by [h1b] $3,000, [h2] and the subledger by [h2b] $2,000. [h3] All that you could see was [h3b] $1,000, and it was hiding [ti4] $5,000 of mistakes. [tr] And be careful. [t1] What if somebody saw the credit memo in only one place, [t2] and took it [t2b] out of the subledger instead? With the second invoice gone, too, [t3] both records would say $118,000. They'd agree, [ti5] and both be wrong.

## A sale that neither record has (cutoff)

```screen
# Now they agree, but __@ti1=yellow are they right__?
[left 38]
image shipping-log 1:1 w=520
[right]
big @lg Polar Co.'s __@lg+0.4* shipping log__
list plain
- @cu0 All three numbers say __@cu1 $115,000__
- @o1 __@o1a $5,000 of tents__ left on a truck
- @o2 FOB (free on board) shipping point: // __@o2b sold when they left__
--- @tl
# The sale and the invoice are __@tl1=yellow in different years__
timeline pad=0 0..8 w=360
- @tl year gray 0..4 Year 1
- @tl year gray 4..8 Year 2
- @o1b 3.7 December 31 ;; __@o1b+0.6 The tents leave__
- @o3 5.5 January 4 ;; __@o3b=yellow The invoice is typed__
text @o4 All three records __@o4b=yellow missed it__
--- @en
# The sale __@ti2 belongs to this year__
journal December 31
- @e1 Dr __@e1+0.4 Accounts receivable__ | 5,000
- @e2 Cr __@e2+0.4 Sales revenue__ | 5,000
- @e3 Dr __@e3+0.4 Cost of goods sold__ | 3,000
- @e4 Cr __@e4+0.4 Inventory__ | 3,000
--- @nw
# The right balance is __@ti3* $120,000__
stack max=120000 Accounts receivable
- @n1 gray 115000 __@n1b $115,000__ ;; In both records
- @n2 green 5000 $5,000
text @n3 To find it, you had to __@n3b look outside the books__
```

So now [cu0] both records say [cu1] $115,000, and so does the rollforward. But [ti1] are they right? Not yet. [lg] Look at the shipping log. [o1] Tents worth [o1a] $5,000 left on a truck. [o2] The terms were FOB shipping point, so they were [o2b] sold when they left. [tl] And when was that? [o1b] On December 31. [o3] But nobody typed the invoice until [o3b] January 4, and that's [tl1] in the next year. [o4] So the sales journal, the ledger, and the subledger [o4b] all missed it. [en] It [ti2] belongs to this year. [e1] Debit accounts receivable, [e2] and credit sales, for $5,000. [e3] The tents are gone, too, so record their cost, $3,000, [e4] and take them out of inventory. [nw] [n1] Add that to the [n1b] $115,000, [n2] and the right balance is [ti3] $120,000. All three numbers agreed, and they were all missing the same thing. [n3] To find it, you had to [n3b] look outside the books.

## Run the allowance again (aging)

```screen
# The allowance used __@ti1=yellow the wrong balances__
table tight Days past due | Loss rate | Before | After
- @a1 Not yet due | 1% | $80,000 | @a1b ((@a1b+0.3 $85,000))
- @a2 1 to 30 | 5% | 20,000 | @a2b 20,000
- @a3 31 to 90 | 10% | 12,000 | @a3b ((@a3b+0.3 10,000))
- @a4 Over 90 | 30% | 5,000 | @a4+0.4 5,000
- @a5 (total) Receivables | | $117,000 | @a5b $120,000
- @a6 (total) __@a6+0.3=arrow Allowance__ | | ((@a7=black $4,500)) | @a8 ((@a8+0.2 $4,350))
--- @bs
# More receivables, but __@ti2 a smaller allowance__
statement Polar Co. ;; Balance sheet, December 31 | Year 1
- @s1 __@s1+0.3 Accounts receivable__ | $120,000
- @s2 __@s2+0.3 Less allowance for credit losses__ | (4,350)
- @s3 (double) __@s3+0.3 Accounts receivable, net__ | $115,650
text @lr The new sale: __@lr+0.5 1%__. The extra invoice: __@lr2 10%__
```

There's one more number to fix. Polar had already worked out its allowance, from an aging of [ti1] the wrong balances. So run it again. [a1] The new sale isn't due yet, [a1b] so that line goes up to $85,000. [a2] The next line [a2b] doesn't change. [a3] The invoice that was in there twice was 31 to 90 days past due, [a3b] so that line drops to $10,000. [a4] The oldest accounts are the same. [a5] The total [a5b] goes to $120,000. [a6] And the allowance [a7] was $4,500. [a8] Now, it's $4,350. [bs] So receivables went up, and the allowance [ti2] went down. That's because [lr] the new sale has a loss rate of 1%, and the extra invoice had [lr2] 10%. [s1] Polar reports $120,000, [s2] less the allowance, [s3] and that's $115,650.

## Which differences need an entry? (kinds)

```screen
# Does the ledger __@ti1 need an entry__?
table What you find |
- @k1 The ledger __@k1b missed a write-off__ | @k1c! __@k1c+0.2* Entry__
- @k2 A payment posted to // __@k2b the wrong customer__ | @k2c! __@k2c+0.2=yellow* No entry__: move it
- @k3 One report was run __@k3b in January__ | @k3c! __@k3c+0.2=yellow* No entry__: run it again
- @k4 Nobody can __@k4b explain it__ | @k4c! __@k4c+0.2=yellow* No entry__: keep looking
--- @cl
# __@ti2 The size__ of a difference is a clue
buckets h=200
- @c1 ![check] The same as an item
  - @c1b In __@c1b+0.4 one record__ only
- @c2 ![scale] Twice an item
  - @c2b __@c2b+0.2 Added__, not // subtracted
- @c3 ![calculator-tape] Divides evenly by 9
  - @c3b __@c3b+0.2 Two digits__ switched
--- @c4
# How __@c4b switched digits__ show up
table A payment |
- @c5 What the shop paid | __@c5b $2,930__
- @c6 What somebody typed | __@c6b=yellow $2,390__
- @c7 (total) The difference | ((@c7b $540))
eq @c8 $540 ÷ 9 = $60, with __@c8b nothing left over__
```

So when you find an error or a difference, does the ledger [ti1] need an entry? Try four. [k1] The ledger [k1b] missed a write-off. [k1c] The ledger is wrong, so yes, it needs an entry. [k2] In the subledger, one shop's payment was posted to [k2b] another shop. The totals still match, so you may not find it until the first shop gets a bill that it has already paid. [k2c] The ledger is right, so there's no entry. Just move the payment in the subledger. [k3] One of the two reports was run [k3b] in January, so it has January's payments in it. [k3c] Nothing is wrong. Run it again, as of December 31. [k4] And what if nobody can [k4b] explain it? [k4c] Then don't make an entry yet. Keep looking. [cl] And [ti2] the size can help. [c1] If the difference is the same as one item, [c1b] it's probably in only one record. [c2] If it's twice an item, [c2b] somebody may have added it, when it should be subtracted. [c3] And if it divides evenly by 9, [c3b] look for two digits that were switched. [c4] Here's how [c4b] that works. [c5] Say that a shop paid [c5b] $2,930, [c6] and somebody typed [c6b] $2,390. [c7] That's off by [c7b] $540. [c8] Divide it by 9, and you get 60, [c8b] with nothing left over.

## Going down without a collection (reduce)

```screen
# Receivables can go down __@ti1 without a collection__
buckets h=190
- @n1 ![contract] A shop signs a note
  - @n1b It moves to __@n1c notes receivable__
- @n2 ![handshake] Accounts are factored
  - @n2b They leave // __@n2c at face__
- @n3 ![locked-files] Accounts are pledged
  - @n3b __@n3c Nothing__ comes off
--- @fa
# Factored accounts leave __@fa1* at face__
journal Polar Co. sells $40,000 of accounts
- @fa2 Dr __@fa2+0.3 Cash__ | 37,600
- @fa3 Dr __@fa3+0.3 Loss on sale of receivables__ | 2,400
- @fa4 Cr __@fa4b Accounts receivable__ | 40,000
text @fa5 Take off __@fa5b $40,000__, and not $37,600
--- @y2
# How much did Polar Co. __@ti2 collect in Year 2__?
table tight Accounts receivable | Year 2
- @y0 __@y0+0.3 Beginning balance__ | $120,000
- @y1 __@y1+0.3 Credit sales__ | 300,000
- @y3 __@y3+0.3 Write-offs__ | (5,000)
- @y4 __@y4b* Note signed by a shop__ | (15,000)
- @y5 __@y5b* Accounts factored__ | (40,000)
- @y6 __@y6+0.3=arrow Collections__ | ((@y7! (230,000)))
- @y2e (double) __@y2e+0.3 Ending balance__ | $130,000
eq @gn $420,000 - $130,000 = __@gn+1 $290,000__ went away
--- @y8
# __@y8a=yellow The wrong answers__ come from the other lines
table What went wrong | Collections
- @y9 Forgot __@y9b=yellow the note and the factoring__ | $285,000
- @y10 Took off only __@y10b=yellow the $37,600 of cash__ | $232,400
- @y11 (total) __@y11+0.2=arrow The right answer__ | ((@y11+0.9 $230,000))
```

One last thing. Receivables can go down [ti1] without a collection. [n1] If a shop signs a note for what it owes, [n1b] that balance moves to [n1c] notes receivable. [n2] If Polar factors some accounts, and it's a sale, [n2b] they leave [n2c] at face. [n3] But if it only pledges them, [n3b] [n3c] nothing comes off. They're still Polar's. [fa] What does [fa1] at face mean? Say that Polar sells $40,000 of accounts to a factor. [fa2] It gets $37,600 of cash, [fa3] and the rest is a loss. [fa4] But the shops owed the full amount, so [fa4b] that's what comes off. [fa5] In the rollforward, use [fa5b] $40,000. [y2] The exam may leave out one number, and ask you for it. So how much did Polar [ti2] collect in Year 2? [y0] It starts with $120,000, [y1] and sells $300,000 on credit. That's $420,000. [y2e] It ends with $130,000, [gn] so $290,000 went away. [y3] $5,000 was write-offs. [y4] $15,000 [y4b] became a note, [y5] and $40,000 [y5b] was factored. [y6] The rest is collections, [y7] $230,000. [y8] Watch for [y8a] the wrong answers. [y9] If you forget [y9b] the note and the factoring, you get $285,000. [y10] If you take off only [y10b] the cash from the factor, you get $232,400. [y11] The right answer is $230,000.

## The whole thing on one screen (recap)

```screen
# __@ti1 Find it, explain it__, then fix it
recap
- @r1 :book-open: Two records | @r1b __@z1* One total__, and each customer
- @r2 :calculator: The rollforward | @r2b Build it __@z2* from outside the ledger__
- @r3 :pencil: The ledger is wrong | @r3b __@z3* Make an entry__
- @r4 :users: The subledger is wrong | @r4b Fix it there, with __@z4=yellow* no entry__
- @r5 :truck: Missing from both | @r5b __@z5* Look outside the books__
- @r6 :search: Not explained yet | @r6b Keep looking, and __@z6=yellow* never plug it__
```

Here it is on one screen. [ti1] Find the difference, explain it, and then fix it. [r1] Receivables have two records, [r1b] [z1] one total, and a balance for each customer. [r2] A rollforward tests them, [r2b] as long as you build it [z2] from outside the ledger. [r3] If the ledger is wrong, [r3b] [z3] make an entry. [r4] If the subledger is wrong, [r4b] fix it there, with [z4] no entry. [r5] A sale can be missing from both, [r5b] so [z5] look outside the books. [r6] And if you can't explain a difference yet, [r6b] keep looking, and [z6] never plug it.

## Where to go next (outro)

[links] So when two records are only $1,000 apart, don't assume that it's a small problem. [next] In the next video, we'll follow one account, the allowance for credit losses, through a whole year. [date] Bring a calculator.
