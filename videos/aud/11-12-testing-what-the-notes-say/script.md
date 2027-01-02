---
number: 11.12
title: Testing what // the notes say
subtitle: Presentation and disclosure, account by account
bear: books
voice: Wren
spoken: shine
links: Auditing Receivables and Revenue: the chapter, practice questions, and simulations
---

## The same number, two stories (hook)

```screen
# The notes are __@a0 the pages after the statements__
[left 38]
image notes 1:1 w=460
[right]
list plain
- @a1 They say __@a1b* what is behind the numbers__
- @a2 So we have to __@a2b* audit them, too__
--- @b0
# Two tent makers have __@b0b the same inventory__
buckets h=210
- @b1 ![tent-count] Company A: $3,000,000
  - @b2 The tents are __@b2b* all its own__
- @b3 ![pledged-inventory-crate] Company B: $3,000,000
  - @b4 It promised __@b4b=yellow* half of them to its bank__
text @b5 Only __@b5b a note__ can tell you that: // __@b6* presentation and disclosure__
```

The notes are [a0] the pages that come after the financial statements. [a1] They tell you [a1b] what's behind the numbers, [a2] and auditors have to [a2b] test them, too. Why? [b0] Look at two companies that make tents. Both have [b0b] the same inventory: [b1] [b3] $3,000,000. [b2] The first one [b2b] owns its tents free and clear. [b4] The second one has promised [b4b] half of them to its bank, and if it doesn't pay back its loan, the bank can take them. The balance sheet doesn't say so. [b5] Only [b5b] a note can. So every number can be right, and people can still be misled. The exam calls this part [b6] presentation and disclosure. [title] In this video, we'll ask [questions] four questions about every note, [missing] and learn how to find a note that isn't there. Then we'll test the notes on [owed] receivables, [credits] on customers who paid too much, [stock] inventory, [loan] and debt. [refuse] Last, we'll see what happens when management won't add a note.

## Four questions for every note (questions)

```screen
# Grizzly Gear Inc. __@c0 makes tents__
[left 38]
image camp-gear 1:1 w=480
[right]
list plain
- @c1 It is a __@c1b private company__
- @c2 We are __@c2b its auditors__
- @c3 Every note __@c3b* claims something__, // and we test the claim
--- @d0
# Each question has __@d0b an assertion__
table We ask | The assertion
- @d1 Did it happen, and is it theirs? | __@d1b* Occurrence, rights and obligations__
- @d2 Is anything missing? | __@d2b* Completeness__
- @d3 Is it right? | __@d3b* Accuracy, valuation__
- @d4 Can a reader follow it? | __@d4b* Presentation__
--- @e0
# How each one __@e0b=yellow goes wrong__
list
- (x@e1) @e1 A note on a credit line that __@e1b=yellow* ended in June__
- (x@e2) @e2 A promise to pay somebody else's loan, // and __@e2b=yellow* no note about it__
- (x@e3) @e3 A table that __@e3b=yellow* doesn't add up__
- (x@e4) @e4 A note that __@e4b=yellow* nobody can understand__
--- @f0
# For public companies, __@f0b the names differ__
table The problem | AICPA | PCAOB
- @f1 A note is missing | __@f1b* Completeness__ | __@f1c=yellow* Presentation // and disclosure__
- @f2 A note is unclear | __@f2b Presentation__ | __@f2c Presentation // and disclosure__
```

Grizzly Gear [c0] makes tents. [c1] It's [c1b] a private company, [c2] and we're [c2b] its auditors. [c3] Every note in its statements [c3b] claims something. So we test the claim, with four questions. [d0] And each question goes with [d0b] an assertion, the exam's word for a claim like that. [d1] Did it happen, and is it theirs? That's [d1b] occurrence, or rights and obligations. [d2] Is anything missing? That's [d2b] completeness. [d3] Are the facts and figures right? That's [d3b] accuracy and valuation. [d4] And can a reader follow it? That's [d4b] presentation. [e0] Here's how each one [e0b] goes wrong. [e1] A note describes a credit line that [e1b] ended in June. [e2] The company promised to pay somebody else's loan, a guarantee, and there's [e2b] no note about it. [e3] A table in a note [e3b] doesn't add up. [e4] Or a note is so technical that [e4b] nobody can understand it. [f0] Those are the names in the AICPA's standards, for private companies. For public companies, the PCAOB [f0b] has its own list. [f1] So a missing note is a problem of [f1b] completeness for the AICPA, and of [f1c] presentation and disclosure for the PCAOB. [f2] And a note that isn't clear is [f2b] presentation for one, and [f2c] presentation and disclosure for the other.

## How do you find a missing note? (missing)

```screen
# Which way do you __@g0 go__?
svg h=224
<icon data-at="g1" name="book-open" x="170" y="46" size="72" /><text data-at="g1" x="170" y="156" text-anchor="middle" hl="g1b">The notes</text><text data-at="g1" x="170" y="206" text-anchor="middle" class="ax">What the company wrote</text>
<arrow x="400" y="18" width="760" class="gray" data-at="g3" text="Is this right?" size="38" /><arrow x="400" y="124" width="760" way="back" class="green" data-at="g5" text="Is this in there?" size="38" />
<icon data-at="g2" name="folder-open" x="1390" y="46" size="72" /><text data-at="g2" x="1390" y="156" text-anchor="middle" hl="g2b">Other papers</text><text data-at="g2" x="1390" y="206" text-anchor="middle" class="ax">What really happened</text>
text @g4 From the notes, you __@g4b=yellow never see what is missing__
text @g6 From the papers, you test __@g6b* completeness__
--- @h0
# Four places __@h0b to start from__
cards h=210
- @h1 ![board] Board minutes ;; __@h1b* Guarantees__
- @h2 ![contract] Contracts ;; __@h2b* What was sold__ or promised
- @h3 ![bank] The bank's reply ;; __@h3b* Loans__ and collateral
- @h4 ![letter] The lawyer's reply ;; __@h4b* Lawsuits__
--- @i0
# A checklist shows __@i0b what to expect__
[left 38]
image checklist 1:1 w=440
[right]
list
- (v@i1) @i1 It lists __@i1b* the notes that GAAP asks for__
- (x@i2) @i2 It can't say __@i2b=yellow* what happened in this company__
```

Completeness is the hard one. How do you find something that isn't there? It depends on which way you [g0] go. [g1] You have [g1b] the notes, [g2] and you have [g2b] all the other papers. [g3] If you start with a note, and look up what it says, you find out if it's right. [g4] But you'll [g4b] never see what's missing that way, because you only read what the company wrote. [g5] So go the other way. Start with what really happened, and ask if it's in the notes. [g6] That tests [g6b] completeness. [h0] And where do you [h0b] start? [h1] In the board's minutes, for [h1b] guarantees, and other big promises. [h2] In the contracts, for [h2b] what was sold, or promised to a bank. [h3] In the bank's reply, for [h3b] loans, and for collateral, which is what the bank can take if it isn't paid. [h4] And in the lawyer's reply, for [h4b] lawsuits. [i0] There's also a checklist, which shows you [i0b] what to expect. [i1] It lists [i1b] the notes that GAAP asks for. [i2] But it can't tell you [i2b] what happened in this company. For that, you need the papers.

## Receivables: what is behind them? (owed)

```screen
# Who owns the __@i9 $1,500,000__ that customers owe?
[left 38]
image contract 1:1 w=440
[right]
list plain
- @ia In December, it sold __@ia1 $250,000__ of them
- @ib The buyer is called __@ib1* a factor__
- @ic If a customer doesn't pay, // that is __@ic1* the factor's loss__
--- @j0
# Receivables can be __@j0b sold, or only promised__
buckets h=200
- @j1 ![contract] Sold: $250,000
  - @j2 Now they belong to __@j2b* somebody else__
  - @j3 __@j3b* Take them off__ the balance sheet
- @j4 ![bank] Promised to a bank
  - @j5 They still belong to __@j5b* Grizzly Gear Inc.__
  - @j6 __@j6b* Keep them__, and say so in a note
--- @k0
# Two names __@k0b need a note__
stack max=1250000 $1,250,000 left, by who owes it
- @k1 green 500000 ((@k1b $500,000)) ;; Alpine Outfitters
- @k2 dark 200000 ((@k2b=black $200,000)) ;; Pine Ridge // Camping
- @k3 gray 550000 $550,000 ;; 90 other shops
--- @l0
# One is big, and one is __@l0b family__
table | The reason | The note
- @l1 Pine Ridge Camping | The CEO's sister __@l1b* owns it__ | __@l1c* A related party__
- @l2 Alpine Outfitters | It owes __@l2b* over a third__ | __@l2c* A concentration // of credit risk__
text @l3 A big customer is __@l3b=yellow not a related party__ because it is big
--- @m0
# Revenue has __@m0b notes of its own__
[left 38]
image gear-shop 1:1 w=440
[right]
list ticks
- @m1 __@m1b* When__ it counts as a sale
- @m2 __@m2b* What kinds__ of sales there are, // such as shops and online
- @m3 What customers __@m3b* paid ahead__
```

Let's test some. Grizzly says that customers owe it [i9] $1,500,000. But does it still own all of that? We read its contracts. [ia] In December, it sold [ia1] $250,000 of its receivables, for cash. [ib] The buyer is a finance company, called [ib1] a factor. [ic] And the sale is without recourse. That means that if a customer doesn't pay, it's [ic1] the factor's loss, and not Grizzly's. [j0] So were these [j0b] sold, or only promised? [j1] They were sold. [j2] They belong to [j2b] somebody else now, [j3] and we [j3b] take them off. [j4] What if Grizzly had only promised them to a bank, to secure a loan? That's called pledging. [j5] Then they'd still be [j5b] Grizzly's. [j6] They'd [j6b] stay, with a note. [k0] That leaves $1,250,000, and two of the names [k0b] need a note. [k1] Alpine Outfitters owes [k1b] $500,000, [k2] and Pine Ridge Camping owes [k2b] $200,000. [k3] The rest is spread over 90 other shops. [l0] Pine Ridge is small, but it's [l0b] family. [l1] The CEO's sister [l1b] owns it, so it's [l1c] a related party, and the notes have to say so. [l2] Alpine is different. It owes [l2b] more than a third of the total. If that one customer gets into trouble, so does Grizzly. That's [l2c] a concentration of credit risk, and it needs a note even if Alpine always pays on time. [l3] But being big doesn't make it [l3b] a related party. [m0] And revenue has [m0b] notes of its own. [m1] They say [m1b] when something counts as a sale, [m2] [m2b] what kinds of sales there are, [m3] and what customers [m3b] paid ahead.

## When a customer paid too much (credits)

```screen
# The list agrees with the books. Is it __@n9 right__?
[left 38]
image invoice 1:1 w=440
[right]
big @n0 The list of customers: $1,250,000
table |
- @n1 They owe Grizzly Gear Inc. | $1,330,000
- @n2 Grizzly Gear Inc. owes them | __@n2b=yellow (80,000)__
- (total) @n3 Together | $1,250,000
--- @o0
# Why would a company __@o0b owe its customer__?
cards h=210
- @o1 ![bills] __@o1b* It paid twice__ ;; The same bill
- @o2 ![calendar] __@o2b* It paid ahead__ ;; For tents that come // in Year 2
- @o3 ![packages] __@o3b* It sent tents back__ ;; After it had paid
--- @p0
# That is a debt, and __@p0b=yellow not a smaller receivable__
journal December 31, Year 1
- @p1 Dr __@p1b Accounts receivable__ | 80,000
- @p2 Cr __@p2b Amounts due to customers__ | 80,000
table | Before | After
- @p3 Receivables | $1,250,000 | ((@p3b $1,330,000))
- @p4 Owed to customers | $0 | ((@p4b $80,000))
```

Here's something that hides inside the receivables. [n0] The list of customers adds up to $1,250,000, and that agrees with the books. So is it [n9] right? Sort the list, and look again. [n1] Some customers owe Grizzly $1,330,000. [n2] But for others, the balance is below zero. Grizzly owes them [n2b] $80,000. [n3] Put together, that's $1,250,000, so the total hides it. [o0] Why would a company [o0b] owe money to its customer? [o1] Maybe the customer [o1b] paid the same bill twice. [o2] Maybe it [o2b] paid ahead, for tents that come next year. [o3] Or it [o3b] sent some tents back after it had paid. [p0] Either way, it's a debt, and [p0b] not a smaller receivable. So if it's material, we move it. [p1] Debit [p1b] accounts receivable, [p2] and credit [p2b] a liability, for $80,000. [p3] Now receivables are [p3b] $1,330,000, [p4] and the balance sheet shows [p4b] $80,000 owed to customers. Income doesn't change. But now, readers can see both.

## Inventory: who has a claim on it? (stock)

```screen
# The inventory note has __@q0 four parts__
[left 38]
image sleeping-bags 1:1 w=440
[right]
list numbers
- @q1 __@q1b* The cost method__, such as FIFO
- @q2 __@q2b* The kinds of inventory__
- @q3 __@q3b* Any big write-down__
- @q4 __@q4b* What is pledged__ to a lender
--- @r0
# Do the kinds __@r0b add up__?
stack max=3000000 Inventory of $3,000,000, in the note
- @r1 gray 600000 $600,000 ;; Raw // materials
- @r2 gray 500000 $500,000 ;; Work in // process
- @r3 green 1900000 $1,900,000 ;; Finished goods
text @r4 We compare each one with __@r4b* the final inventory list__
--- @s0
# The loan agreement __@s0b says something else__
[left 57]
doc @s1 Loan agreement ;; Three Rivers Bank and Grizzly Gear Inc.
- @s2 Loan | __@s2b $2,000,000__
- @s3 Collateral | __@s3b* Tents that cost $1,500,000__
[right]
image blank-box-on-form 1:1 w=340
text @s4 The note __@s4b=yellow* doesn't mention it__
--- @t0
# Pledged __@t0b=yellow is not sold__
list
- (x@t1) @t1 Don't __@t1b=yellow take the tents off__ the balance sheet
- (x@t2) @t2 Don't __@t2b=yellow move them to noncurrent__
- (v@t3) @t3 __@t3b* Leave them__ in inventory
- (v@t4) @t4 __@t4b* Add the $1,500,000__ to the note
text @t5 We know about it, and __@t5b=yellow the readers don't__
```

Next, inventory. Its note has [q0] four parts. [q1] [q1b] The cost method, such as FIFO. [q2] [q2b] The kinds of inventory. [q3] [q3b] Any big write-down. [q4] And [q4b] anything that's pledged to a lender. [r0] Take the kinds first. Do they [r0b] add up? [r1] Raw materials are $600,000, [r2] work in process is $500,000, [r3] and finished goods are $1,900,000. That's $3,000,000. [r4] And each one has to agree with [r4b] the final inventory list, after the count. So far, so good. [s0] But then we read [s0b] the loan agreement. [s1] Three Rivers Bank [s2] lent Grizzly [s2b] $2,000,000. [s3] And if Grizzly doesn't pay, the bank can take [s3b] tents that cost $1,500,000. [s4] Grizzly's note [s4b] doesn't say a word about it. So what has to change? [t0] Pledged [t0b] isn't sold. Those tents are still Grizzly's, and it can still sell them this year. [t1] So we don't [t1b] take them off, [t2] and we don't [t2b] move them to noncurrent. [t3] They [t3b] stay where they are. [t4] We ask Grizzly to [t4b] add the $1,500,000 to its note. [t5] It doesn't help that we know about it. [t5b] The readers never see our files.

## Debt: when does it come due? (loan)

```screen
# Put the note __@u0 next to the contract__
table The debt note says | The agreement says
- @u1 It owes $2,000,000, at 6% | __@u1b Yes__
- @u2 Nothing about collateral | __@u2b=yellow* The tents__
- @u3 Nothing about dividends | __@u3b=yellow* No dividends without // the bank's approval__
--- @v0
# What has to be paid __@v0b in the next five years__?
columns h=330 $
- @v1 Year 2 | 300000
- @v2 Year 3 | 300000
- @v3 Year 4 | 300000
- @v4 Year 5 | 300000
- @v5 Year 6 | 300000
text @v6 That is $1,500,000, and it __@v6b=yellow owes $2,000,000__
--- @w0
# The last payment is __@w0b much bigger__
columns h=330 $
- @w1 gray Year 2 | 300000
- @w1 gray Year 3 | 300000
- @w1 gray Year 4 | 300000
- @w1 gray Year 5 | 300000
- @w2 green Year 6 | ((@w2b 800000))
text @w3 Now it adds up to __@w3b* $2,000,000__, and the reader sees // __@w4 when it needs a lot of cash__
```

Now the debt. Put Grizzly's note [u0] next to the contract, and compare them line by line. [u1] The note says that it owes $2,000,000, at 6%. [u1b] That's right. [u2] It leaves out the collateral, [u2b] the tents. [u3] And it leaves out a promise: Grizzly can't [u3b] pay dividends unless the bank agrees. Shareholders want to know that. [v0] Then there's a table of what has to be paid [v0b] in each of the next five years. [v1] Grizzly's table says $300,000 in Year 2, [v2] and again in Year 3, [v3] Year 4, [v4] Year 5, [v5] and Year 6. [v6] So we add it up. Five times $300,000 is $1,500,000. But Grizzly [v6b] owes $2,000,000. What happened to the rest? [w0] We go back to the agreement. The last payment is [w0b] much bigger. [w1] It's $300,000 a year for four years, [w2] and then [w2b] $800,000 in Year 6. [w3] Now it adds up to [w3b] $2,000,000. And it matters, because now a reader can see [w4] when Grizzly needs a lot of cash.

## What if management says no? (refuse)

```screen
# A missing note can change __@x0 our opinion__
fork
- @x1 Is the missing note material? | @x2 No > __@x2b Unmodified__, a clean opinion
- @x3 (no) Is it pervasive? | @x4 No > __@x4b* Qualified__: fine, except for this
- @x5 (end) __@x5b=yellow Adverse__: the statements are not fair
--- @y0
# Our report __@y0b says what is missing__
[left 38]
image report 1:1 w=440
[right]
big @y1 Basis for Qualified Opinion
list plain
- @y2 __@y2b* Which note__ is missing
- @y3 __@y3b* The missing facts__, if we can give them
--- @z0
# Can we __@z0b write it ourselves__, and leave it at that?
list
- (x@z1) @z1 An emphasis-of-matter paragraph // can't __@z1b=yellow* replace a missing note__
- (v@z2) @z2 It only points to something // that is __@z2b* already in the notes__
```

What if Grizzly says no, and won't add the note about the tents? Then GAAP wasn't followed, and that can change [x0] our opinion. [x1] First, is the missing note material? [x2] If it isn't, our opinion is [x2b] unmodified, a clean one. But this is half of the inventory, so it's material. [x3] Then, is it pervasive? That means that it affects the statements as a whole. [x4] This one doesn't, so our opinion is [x4b] qualified: the statements are fine, except for this. [x5] It would be [x5b] adverse if so much was missing that readers couldn't rely on the statements at all. [y0] And our report [y0b] says what's wrong. [y1] Under Basis for Qualified Opinion, [y2] we describe [y2b] the note that's missing. [y3] And we give [y3b] the missing facts ourselves, if that's practicable. [z0] So could we just [z0b] write about the tents in our report, and still give a clean opinion? No. [z1] An emphasis-of-matter paragraph [z1b] can't replace a missing note. [z2] It only points readers to something that's [z2b] already in the notes.

## All of it on one screen (recap)

```screen
# How to test the notes
recap
- @r1 :circle-help: Four questions | Real, complete, right, and __@rz1* clear__?
- @r2 :search: A missing note | Start from __@rz2* the other papers__
- @r3 :receipt-text: Receivables | Sold comes off, and __@rz3* pledged stays, with a note__
- @r4 :undo-2: Customers who overpaid | Show __@rz4* a liability__
- @r5 :package: Inventory | Method, kinds, write-downs, __@rz5* and what is pledged__
- @r6 :calendar: Debt | Add up __@rz6* the next five years__
```

Here's all of it on one screen. [r1] For every note, ask if it's real, complete, and right, and if [rz1] a reader can follow it. [r2] To find a missing one, start from [rz2] the other papers, and not from the notes. [r3] Receivables that were sold come off, and [rz3] pledged ones stay, with a note. [r4] Customers who paid too much are [rz4] a liability. [r5] The inventory note gives the method, the kinds, the write-downs, [rz5] and what's pledged. [r6] And for debt, add up [rz6] the payments of the next five years.

## Where to go next (outro)

[links] So don't only ask if a note is right. Ask what should be there, and isn't. [next] In the next video, we write to a client's lawyer, and the answer comes back. Some of it is clear, and some of it only sounds that way.
