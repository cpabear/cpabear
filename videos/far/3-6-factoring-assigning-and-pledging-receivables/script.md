---
number: 3.6
title: Factoring, assigning, // and pledging receivables
subtitle: Did the company sell them, or borrow against them?
bear: laptop
voice: Tegan
spoken: shine
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## Two ways to get cash from receivables (hook)

```screen
# __@ti1 Cash today__, from customers who pay later
buckets h=230
- @sell ![factor-buys] __@sell+0.3 Sell the receivables__
  - @gone __@gone+0.1 They are gone__
- @bor ![guitar-pawn] __@bor+0.3 Borrow against them__
  - @col They are __@col+0.2* the collateral__
  - @gt Like __@gt+0.3 a guitar__ left with a lender
--- @tm
# __@ti2 T-Mobile__ sells some of its receivables
logo t-mobile
[left 38]
image phone-plan 1:1 w=480
[right]
big @wh Monthly bills, and phones // __@wh+1.6 paid for in installments__
list plain
- @ou Sold to __@ou+0.3 outside companies__
- @of So they are __@of+0.3* off its balance sheet__
- @fee It still __@fee+0.4 collects the money__, for a fee
--- @fig
# What T-Mobile sold, and __@ti3 what it cost__
logo t-mobile
table At the end of 2025 |
- @b1 __@b1+0.3 Off its balance sheet__ | ((@b165 $1.65 billion))
- @ls Losses on these sales, in 2025 | ((@b58 $58 million))
small T-Mobile's Form 10-K for 2025, Note 5
--- @vz
# __@ti4 Verizon__ __@br borrows against__ its receivables
logo verizon
text @ctl It __@ctl+0.3 still controls the companies__ that hold them, so they __@stay stay on its books__
stack max=30 Receivables at the end of 2025
- @v1 gray 30 __@v30 $30 billion__
stack max=30 Debt
- @v2 green 27.1 __@v27 $27 billion__
small Rounded, from Verizon's Form 10-K for 2025, Notes 7 and 8
```

A company can turn its receivables into [ti1] cash today, before its customers pay. There are two ways. [sell] It can sell the receivables, [gone] and then they're gone. [bor] Or it can borrow, and use them as [col] the collateral. That's something the lender can take if it isn't paid back, [gt] like a guitar that somebody leaves with a lender. [tm] Take [ti2] T-Mobile. [wh] Its customers owe it for their monthly bills, and for phones that they pay for in installments. [ou] T-Mobile sells some of those receivables to outside companies, [of] so they come off its balance sheet. [fee] It still collects the money, for a fee. [fig] At the end of 2025, [b1] the amount that was off its balance sheet was about [b165] $1.65 billion. And [ti3] selling has a cost. [ls] Its losses on these sales that year were [b58] $58 million. [vz] [ti4] Verizon does something that sounds the same. It moves receivables into separate companies, and those companies [br] borrow against them. [ctl] But Verizon still controls those companies, so everything [stay] stays on its own balance sheet. [v1] That's about [v30] $30 billion of receivables, [v2] and [v27] $27 billion of debt beside them. [title] In this video, we'll see [test] how to tell a sale from a loan, and [line stays] what each one does to the books. Then we'll [factor recourse] sell receivables to a factor, [pledge collect] borrow against some, and [quick] test four contracts.

## Is it a sale? (test)

```screen
# __@ti1 Grizzly Inc.__ needs cash for the winter
[left 38]
image ski-factory 1:1 w=480
[right]
big @giz It makes skis
list plain
- @owe The shops owe it __@k100 $100,000__
- @sp They will pay __@sp+0.6 in the spring__
- @fin A finance company __@fin+0.8 offers cash now__
- @ask Is that __@ask+0.3* a sale, or a loan__?
--- @st
# __@ti2 Three questions__ decide what it is
stairs
- @q1 __@q1c Out of reach__ // of its creditors? | @q1+1.4 No > Loan
- @q2 Can the buyer // pledge or resell them? | @q2+1.4 No > Loan
- @q3 Has the seller // really let go? | @q3+1.4 No > Loan
- @fn (end) Sale
--- @iso
# The first one is called __@iso+0.6* legal isolation__
[left 38]
image out-of-reach 1:1 w=520
[right]
big @bk What if Grizzly Inc. // __@bk+0.5 went bankrupt__?
list plain
- @cr Its creditors come to collect
- @cn The receivables have to be // __@cn+0.7* out of their reach__
--- @q2
# Three questions decide what it is
stairs
- @q1 Out of reach // of its creditors? | @q1+1.4 No > Loan
- @q2 Can the buyer // __@q2c pledge or resell them__? | @q2n No > Loan
- @q3 Has the seller // really let go? | @q3+1.4 No > Loan
- @fn (end) Sale
--- @tie
# A deal to __@tie+1.5* buy them back__ is a hold on them
[left 38]
image still-tied 1:1 w=520
[right]
big @let The third question: // has it __@let+0.5 really let go__?
list plain
- @ag Grizzly Inc. agrees to // __@ag+0.7=yellow buy them back early__
- @hld So it still has __@hld+0.4* control__
--- @q3
# Three questions decide what it is
stairs
- @q1 Out of reach // of its creditors? | @q1+1.4 No > Loan
- @q2 Can the buyer // pledge or resell them? | @q2+1.4 No > Loan
- @q3 Has the seller // really let go? | @q3+1.4 No > Loan
- @fn (end) Sale
text @sec One no makes it __@sec+0.8* a secured borrowing__: a loan, with collateral
```

[ti1] Grizzly Inc. [giz] makes skis. [owe] The shops that sell them owe it [k100] $100,000, [sp] and they'll pay in the spring. But Grizzly needs money now, for wood and wages. [fin] So a finance company offers to take the receivables, and pay cash today. [ask] Is that a sale, or a loan? [st] It doesn't matter what the contract is called. What matters is who controls the receivables now, and [ti2] three questions decide that. [q1] First, are they [q1c] out of reach of Grizzly's creditors? [iso] That's called legal isolation. [bk] Say that Grizzly went bankrupt tomorrow. [cr] The people it owes would come for everything it has. [cn] If they could still take these receivables, Grizzly never really sold them. [q2] Second, can the buyer do what it wants with them? It has to be free to [q2c] pledge them for a loan of its own, or resell them. If the contract doesn't allow that, [q2n] it's a loan. [tie] Third, [let] has Grizzly really let go? [ag] If it has agreed to buy the receivables back before they're due, [hld] then it still has control. [q3] So that's the third question, whether Grizzly has really let go. [fn] Three yeses make it a sale. [sec] Even one no makes it a secured borrowing. That's a loan, with the receivables as collateral.

## Two contracts, one line apart (line)

```screen
# The same receivables, and __@sm the same cash__
[left 45]
doc Contract A ;; Grizzly Inc.
- @hand Receivables | $100,000
- @cash Cash today | $97,000
[right]
doc Contract B ;; Grizzly Inc.
- @hand Receivables | $100,000
- @cash Cash today | $97,000
- @ln (hl@ln+0.6) Grizzly Inc. must buy them back.
--- @a
# Contract A: __@ti1 a sale__
journal Three yeses
- @a1 Dr __@a1+0.3 Cash__ | 97,000
- @a2 Dr __@a2b* Loss on sale of receivables__ | 3,000
- @a3 Cr __@a3+0.4 Accounts receivable__ | 100,000
--- @tmq
# How __@ti2 T-Mobile__ says it
logo t-mobile
[left 38]
image phone-bills 1:1 w=460
[right]
text @q "Upon sale, we __@der0=line derecognize__ // the net carrying amount // of the receivables"
text @der Derecognize: __@der+0.8 take off the books__
text @net Net: __@net2* less any allowance__ on them, // __@net3 which makes the loss smaller__
small T-Mobile's Form 10-K for 2025, Note 5
--- @b
# Contract B: __@ti3 a loan__
journal Grizzly Inc. has not let go
- @b1 Dr __@b1+0.3 Cash__ | 97,000
- @b2 Cr __@b2b* Secured borrowing__ | 97,000
text @no Nothing happens to __@no+0.6=yellow the receivables__
```

Now look at two contracts from that finance company. In both of them, Grizzly [hand] hands over the $100,000 of receivables, [cash] and gets [sm] $97,000 in cash. There's one difference. [ln] Contract B says that Grizzly can, and must, buy them all back before they're due. [a] Under contract A, all three answers are yes, so it's [ti1] a sale. [a1] Debit cash for what came in. [a3] Credit accounts receivable for the full $100,000, because they're gone. [a2] And the $3,000 in between is [a2b] a loss. [tmq] [ti2] T-Mobile says it this way in its annual report. [q] Quote, "Upon sale, we [der0] derecognize the net carrying amount of the receivables." [der] To derecognize something is to take it off the books. [net] And net means [net2] less any allowance on those receivables. The allowance comes off too, [net3] and that makes the loss smaller. [b] Now contract B. Grizzly has to buy them back, so it never let go, and it's [ti3] a loan. [b1] The cash is the same. [b2] But the credit goes to [b2b] a liability, [no] and nothing happens to the receivables.

## What the loan leaves on the books (stays)

```screen
# After each contract, what does Grizzly Inc. have?
svg h=560
<g data-at="r1"><text x="0" y="52" font-weight="500" hl="ra">A: it has</text><bar x="330" y="0" width="560" class="gray" /><text x="330" y="118" hl="c1">Cash: $97,000</text></g>
<g data-at="r2"><text x="0" y="252" font-weight="500" hl="rb">B: it has</text><bar x="330" y="200" width="560" class="gray" /><text x="330" y="318" hl="c2">Cash: $97,000</text></g>
<g data-at="r3"><bar x="914" y="200" width="577" class="gray" /><text x="914" y="318" hl="c3">Receivables: $100,000</text></g>
<g data-at="r4"><text x="0" y="452" font-weight="500" hl="rc">B: it owes</text><bar x="330" y="400" width="560" class="green" /><text x="330" y="518" hl="c4">Borrowing: $97,000</text></g>
--- @cost
# The $3,000 is __@ti1 a cost__ either way
buckets h=170
- @k1 ![calendar] A sale
  - @k1 __@k1b* A loss__, right away
- @k2 ![hourglass] A loan
  - @k2 __@k2b* Interest expense__, // over the life of the loan
--- @bs
# At year-end, __@ti2 the loan is easy to see__
statement Grizzly Inc., under contract B ;; Balance sheet, December 31 | Year 1
- @s1 __@s1b Trade receivables__ | $300,000
- @s2 __@s2b Less allowance for credit losses__ | (9,000)
- @s3 (total) __@s3b Trade receivables, net__ | $291,000
- @s4 (label) __@s4b Liabilities__ |
- @s4 > __@s4c* Secured borrowing__ | $97,000
text @s1c The $300,000 still has __@s1d contract B's $100,000__ in it
--- @m
# Two ways to get that __@ti3=yellow wrong__
table The mistake | Receivables, net
- @m1 Take out __@m1b=yellow* the $100,000__, as if it were sold | $191,000
- @m2 Subtract __@m2b=yellow* the $97,000 of debt__ | $194,000
- @m3 (total) __@m3b=arrow Leave them all in__ | ((@m3c $291,000))
text @dis And __@dis2 disclose__ which receivables are collateral
```

Compare what Grizzly has after each one. [r1] After [ra] the sale, it has [c1] the cash, and that's all. [r2] After [rb] the loan, it has [c2] the same cash, [r3] and it still has [c3] the receivables. [r4] But now it owes [c4] $97,000. One line in a contract put all of that [rc] debt on the balance sheet. [cost] The $3,000 is [ti1] a cost either way, but not at the same time. [k1] In a sale, it's [k1b] a loss right away. [k2] In a loan, it's [k2b] interest expense, spread over the life of the loan. [bs] Say that it's December 31, and Grizzly has just signed contract B. [s1] Its customers owe it [s1b] $300,000 in all, [s1c] and contract B's [s1d] $100,000 is still part of that. [s2] So it still needs [s2b] an allowance for credit losses, $9,000 here. [s3] That leaves [s3b] $291,000. [s4] And [s4b] down with the liabilities is [s4c] [ti2] the loan. [m] There are two ways to get this [ti3] wrong. [m1] One is to take out [m1b] the $100,000, as if Grizzly had sold them. [m2] The other is to subtract [m2b] the debt from the receivables. [m3] [m3b] Keep [m3c] the two apart, [dis] and [dis2] disclose which receivables are the collateral.

## Selling to a factor (factor)

```screen
# Selling receivables is called __@ti1* factoring__
[left 38]
image factor-buys 1:1 w=520 | @fac The factor
[right]
big @wo __@wo+0.2* Without recourse__
list plain
- @wo1 If a shop never pays, // it is __@wo2 the factor's loss__
- @tk The factor takes __@tk2 a fee__
- @hb And it __@hb2 holds some back__
--- @sp
# Where does __@ti2 the $100,000__ go?
bridge h=400 max=101000 min=86000 $
- @p0 (start) Receivables | 100000
- @p1 Fee: 3% | ((@p1b=black -3000))
- @p2 Held back: 5% | ((@p2b=black -5000))
- @p3 (total) Cash today | ((@p3b 92000))
text @why Held back in case __@why2 some skis are returned__
small @p0 The columns start at $86,000
--- @j0
# Only __@ti3* the fee__ is a loss
journal Without recourse
- @j1 Dr __@j1+0.4 Cash__ | 92,000
- @j2 Dr __@j2b* Due from factor__ | 5,000
- @j3 Dr __@j3b Loss on sale of receivables__ | 3,000
- @j4 Cr __@j4+0.4 Accounts receivable__ | 100,000
text @tr The loss is __@tr2=yellow not $8,000__
--- @lt
# Later, __@ti4 the factor pays the rest__
journal No skis were returned
- @l1 Dr __@l1+0.3 Cash__ | 5,000
- @l2 Cr __@l2+0.4 Due from factor__ | 5,000
text @l3 __@l3+0.1 No gain__: it was Grizzly Inc.'s money all along
```

Selling receivables to a finance company is called [ti1] factoring, and the company that buys them is [fac] the factor. Here's a common deal. [wo] It's without recourse, [wo1] which means that if a shop never pays, that's [wo2] the factor's loss, not Grizzly's. [tk] For that, the factor takes [tk2] a fee. [hb] And it [hb2] holds some of the money back for a while. [sp] So follow [ti2] [p0] the $100,000. [p1] The fee is 3%, so [p1b] $3,000. [p2] The factor holds back another 5%, [p2b] $5,000, [why] in case [why2] the shops return some skis. [p3] That leaves [p3b] $92,000 for Grizzly. [j0] In the entry, [j1] debit cash. [j2] The $5,000 isn't gone. The factor will pay it once the accounts are settled, so it's [j2b] a receivable, due from the factor. [j3] Only [ti3] the fee is [j3b] a loss. [j4] And the receivables come off, all $100,000. [tr] The trap is to put the two together, and call it a loss of [tr2] $8,000. [lt] Say that no skis come back. [ti4] The factor pays the rest. [l1] Debit cash for $5,000, [l2] and credit due from factor, which is now settled. [l3] There's no gain. It was Grizzly's money all along.

## Now add recourse (recourse)

```screen
# What if __@ti1 a shop never pays__?
[left 38]
image failed-store 1:1 w=470
[right]
big @wr __@wr+0.2* With recourse__
list plain
- @pay __@pay+0.2 Grizzly Inc.__ has to pay the factor
- @still Is it __@still+0.4 still a sale__?
--- @ck
# __@ti2 Recourse__ is not one of the questions
list ticks
- (v@c1) @c1 Out of reach of its creditors
- (v@c2) @c2 The buyer can pledge or resell them
- (v@c3) @c3 Grizzly Inc. has let go
big @ss Three yeses: __@ss+0.8* still a sale__
--- @e
# __@pr The promise__ adds __@ti3 $1,000__ to __@e3 the $3,000 loss__
journal With recourse
- @e+0.4 Dr Cash | 92,000
- @e+0.4 Dr Due from factor | 5,000
- @e2 Dr __@e2b* Loss on sale of receivables__ | 4,000
- @e+0.4 Cr Accounts receivable | 100,000
- @e1 Cr __@e1b* Recourse liability__ | 1,000
```

Now change one fact. The deal is [wr] with recourse. [ti1] If a shop never pays, [pay] Grizzly has to pay the factor for it. [still] So is it still a sale? [ck] Go back to the three questions. [c1] Are the receivables out of reach of its creditors? Yes. [c2] Can the buyer pledge or resell them? Yes. [c3] Has Grizzly let go of them? Yes. [ti2] Recourse isn't on the list. It's about who pays, and not about who's in control. [ss] So it's still a sale. [e] But Grizzly has made a promise, and [pr] that promise is a liability. Say that its fair value is $1,000. [e1] Credit [e1b] a recourse liability for $1,000. [e2] And [ti3] the loss goes up by the same amount, [e3] from $3,000 [e2b] to $4,000.

## Pledging and assigning (pledge)

```screen
# __@ti1 Two ways to borrow__ against receivables
buckets h=190
- @p ![locked-files] __@p+0.3* Pledge__
  - @p1 Receivables __@p1b in general__
  - @p2 Record __@p2b only the loan__
- @as ![moved-accounts] __@as+0.3* Assignment__
  - @a1 __@a1b Specific accounts__
  - @a2 Record the loan, and // __@a2b move those accounts__
text @di __@di+0.2 Disclose__ either one in the notes
--- @ln
# __@l0 A loan of $80,000__, less __@ti2 a 1% fee__
journal Assigning $100,000 of accounts
- @l1 Dr __@l1+0.3 Cash__ | 79,200
- @l2 Dr __@l2b* Discount on notes payable__ | 800
- @l3 Cr __@l3+0.4 Notes payable__ | 80,000
text @l4 On the balance sheet: $80,000 - $800 = ((@l4a $79,200))
text @l5 The fee becomes __@l4b* interest expense__ over the loan
--- @mv
# The accounts __@ti3 move__, but they __@ti4 do not leave__
journal The assigned accounts
- @m1 Dr __@m1b* Accounts receivable assigned__ | 100,000
- @m2 Cr __@m2+0.4 Accounts receivable__ | 100,000
```

Next, the loans. There are [ti1] two common ways to borrow. [p] One is a pledge. [p1] Grizzly's receivables [p1b] in general are the collateral. [p2] So it records [p2b] only the loan, and nothing happens to the receivables. [as] The other is an assignment. [a1] Here, Grizzly names [a1b] specific accounts. [a2] It records the loan, and [a2b] moves those accounts to a line of their own. [di] It discloses either one in the notes. [ln] Let's do an assignment. Grizzly assigns $100,000 of its accounts to a bank, and [l0] borrows $80,000. The bank keeps [ti2] a 1% fee out of the cash. [l3] Credit notes payable for $80,000. [l1] Debit cash for what came in, $79,200. [l2] The $800 fee is [l2b] a discount on the note. [l4] On the balance sheet, it's subtracted from the note, so the loan starts at [l4a] $79,200. [l5] The fee turns into [l4b] interest expense over the life of the loan. [mv] Then [ti3] move the accounts. [m1] Debit [m1b] accounts receivable assigned, [m2] and credit accounts receivable. [ti4] They haven't left the balance sheet. They've only changed their name.

## When those customers pay (collect)

```screen
# Now __@ti1 the shops pay $60,000__
[left 47]
tacct Accounts receivable assigned
- @t1 left Assigned | 100,000
- @t2 right Collected | ((@t2b 60,000))
- @t3 left (total) Left | ((@t3b 40,000))
[right]
tacct Notes payable
- @n2 left Paid | ((@n2b 50,000))
- @n1 right Borrowed | 80,000
- @n3 right (total) Left | ((@n3b 30,000))
--- @bo
# Grizzly Inc. shows __@ti2* both__ on the balance sheet
stack max=100000 An asset
- @o1 green 40000 __@o1b $40,000__ ;; Accounts receivable assigned
- @o1+0.3 (hatch) 60000 $60,000 ;; Already collected
stack max=100000 A liability
- @o2 dark 30000 __@o2b $30,000__ ;; Notes payable
- @o2+0.3 (hatch) 50000 $50,000 ;; Already paid
text @o3 The note is reported __@o3+0.8 net of what is left__ of the $800 fee
```

In a deal like this, Grizzly keeps collecting. [ti1] Say that the shops pay $60,000. [t1] The assigned accounts started at $100,000. [t2] Take off the [t2b] $60,000, [t3] and [t3b] $40,000 is left. [n1] The note started at $80,000. [n2] Grizzly sends [n2b] $50,000 of that cash to the bank, [n3] so it still owes [n3b] $30,000. [bo] After a sale, there would be nothing left to show. Here, Grizzly shows [ti2] both. [o1] There's an asset, [o1b] the $40,000 that the shops still owe, [o2] and a liability, [o2b] the $30,000 that Grizzly still owes the bank. [o3] The note is reported net of whatever is left of the $800 fee.

## Sale or loan? (quick)

```screen
# __@ti1 Four contracts__: sale or loan?
table What the contract says |
- @k1 The buyer __@k1c may not pledge or resell__ them | @k1b! __@k1b+0.2* Loan__
- @k2 Grizzly Inc. __@k2c guarantees__ that the shops will pay | @k2b! __@k2b+0.2* Sale__, and a liability
- @k3 Grizzly Inc. __@k3c still collects__ from the shops | @k3b! __@k3b+0.2* Sale__
- @k4 In a bankruptcy, creditors __@k4c could take them__ | @k4b! __@k4b+0.2* Loan__
small @k0 Everything else meets the three tests
```

Now test [ti1] four contracts. [k0] In each one, everything that we don't mention meets the three tests. [k1] First, the buyer [k1c] isn't allowed to pledge or resell the receivables. [k1b] That's a loan, because the buyer doesn't really control them. [k2] Second, Grizzly [k2c] guarantees that the shops will pay. [k2b] That's recourse, so it's a sale, with a liability. [k3] Third, Grizzly [k3c] still collects the money from the shops, and passes it on. [k3b] It's still a sale. T-Mobile collects on the receivables that it sold, too. [k4] And fourth, if Grizzly went bankrupt, its creditors [k4c] could still take the receivables. [k4b] That's a loan, because they were never out of reach.

## The whole thing on one screen (recap)

```screen
# __@ti1 First decide__, then record
recap
- @r1 :split: Sale or loan? | @r1b __@z1* Three yeses__ make it a sale
- @r2 :arrow-right-from-line: A sale | @r2b __@z2* Receivables off__, and a loss
- @r3 :hand-coins: Held back by the factor | @r3b __@z3* A receivable__, not a loss
- @r4 :undo-2: With recourse | @r4b __@z4* A liability__, and a larger loss
- @r5 :lock: A pledge | @r5b Record __@z5* only the loan__
- @r6 :folder-input: An assignment | @r6b The loan, and __@z6 accounts assigned__
```

Here it is on one screen. [ti1] First, decide. [r1] Three questions about control, [r1b] and it takes [z1] three yeses to make a sale. [r2] In a sale, [r2b] [z2] the receivables come off, and the fee is a loss. [r3] What the factor holds back [r3b] is [z3] a receivable. [r4] Recourse [r4b] adds [z4] a liability, and makes the loss larger. [r5] For a pledge, [r5b] record [z5] only the loan. [r6] For an assignment, [r6b] record the loan, and [z6] move the accounts.

## Where to go next (outro)

[links] So when a company says that it sold its receivables, ask who controls them now. [next] In the next video, we'll check the receivables that are left, and find out why two sets of records don't agree.
