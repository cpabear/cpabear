---
number: 16.5
title: Cash basis and // income tax basis statements
subtitle: When the statements are not GAAP, say so
bear: scale
links: Modified Cash Basis: the chapter, practice questions, and a simulation
---

## The numbers are right (hook)

```screen
# The numbers are right, and the title is wrong
doc @doc Cub Entertainment ;; Prepared on the modified cash basis
- @doc ~~@x Income Statement~~
- @n1 Revenue | $180,000
- @n2 Expenses | 130,000
- @n3 Excess of revenue over expenses | $50,000
```

Cub Entertainment runs a small theater. [doc] Its owners and its bank get one set of statements a year. Here's the draft. [n1] The revenue is right. [n2] The expenses are right. [n3] The total is right. Then the accountant picks up a pen, [x] and crosses out the title. Income Statement. What's wrong with that? [title] In this video, we'll look at statements that don't follow GAAP: how they're put together, what they have to say, and what they can't be called.

## You do not have to use GAAP (why)

```screen
# A small business can pick a simpler basis
buckets
- @g GAAP
  - @g1 Full accrual accounting
  - @g2 Costs more to prepare
- @s A special purpose framework
  - @s1 Cash basis
  - @s2 Modified cash basis
  - @s3 Income tax basis
  - @s4 Set by a regulator or a contract
text @old Older name: other comprehensive bases of accounting
```

[g] Not every business needs GAAP. [g1] A small one, with one bank and a few owners, [g2] may find that full GAAP costs more than it's worth. So it can use something simpler, called a [s] special purpose framework. Most of the time, that means one of three. [s1] The cash basis, [s2] the modified cash basis, [s3] or the basis that it uses on its tax return. [s4] A regulator or a contract can set one as well. You may also see [old] an older name for most of these, other comprehensive bases of accounting. So how different are they? It depends on what the company bought.

## The cash basis, and how to fix it (modify)

```screen
# Cash basis: the whole cost hits Year 1
stack @c0 max=50 Expense on the cash basis
- @c gray 50 $50,000 ;; Year 1
stack @m0 max=50 Expense on the modified cash basis
- @m green 10 $10,000 ;; Year 1
- @m2 green 10 $10,000 ;; Year 2
- @m2+0.4 green 10 $10,000 ;; Year 3
- @m2+0.8 green 10 $10,000 ;; Year 4
- @m2+1.2 green 10 $10,000 ;; Year 5
--- @rule
# Change only what GAAP would change
buckets
- @rule Has substantial support
  - @k1 Capitalize and depreciate equipment
  - @k2 Record a loan as a liability
  - @k3 Record inventory until it is sold
- @no Does not
  - @o1 Capitalize office salaries
  - @o2 Write equipment up to its appraisal
  - @o3 Record revenue when an order comes in
```

On January 1, Cub paid $50,000 for a sound system that it will use for five years. On the pure cash basis, [c0] an expense is cash that you pay. [c] So the whole $50,000 lands in Year 1, and then there's nothing for four years. That makes the first year look terrible, and the rest look too good. [m0] The modified cash basis fixes the worst of this. It starts from cash, but it puts the sound system on the books [m] and depreciates it, [m2] $10,000 a year. Now each year carries its share. [rule] What else can you modify? You can't just pick what you like. Each change needs substantial support, which generally means that it's what GAAP would do with that item. [k1] So you can depreciate equipment. [k2] You can record a loan as a liability, instead of as a receipt. [k3] You can carry inventory until it's sold. [no] But GAAP doesn't [o1] capitalize office salaries, [o2] or write equipment up to an appraisal, [o3] or book revenue when an order comes in. So you can't do that here. And whatever you choose, do it the same way every year.

## Cub's year, both ways (year)

```screen
# Two changes move Year 1 income
table Cub, Year 1 | Cash basis | Modified
- @r1 Collected from customers | $180,000 | $180,000
- @r2 Wages and rent paid | (120,000) | (120,000)
- @r3 Bank loan | @r3a 30,000 | @r3b 0
- @r4 Sound system | @r4a (50,000)
- @r5b Depreciation | | (10,000)
- (double) @r6 Excess | $40,000 | @r6b $50,000
--- @bal
# The loan and the equipment land here
table End of Year 1, modified cash basis |
- @a1 Cash | $60,000
- @a2 Sound system, net of depreciation | 40,000
- (total) @a3 Total assets | $100,000
- @a4 Bank loan | $30,000
- @a5 Owners' equity | 70,000
- (total) @a6 Total liabilities and equity | $100,000
```

Here's Cub's whole first year, on each basis. [r1] It collected $180,000, [r2] and paid $120,000 for wages and rent. Those are the same in both columns. [r3] It also borrowed $30,000. [r3a] On the cash basis, that's a receipt, like any other cash. [r3b] On the modified basis, it isn't income at all. [r4] The sound system is [r4a] a $50,000 payment in one column, [r5b] and $10,000 of depreciation in the other. [r6] So the cash basis says $40,000, [r6b] and the modified basis says $50,000. [bal] And what came out of income went onto the other statement. [a1] Cub began with $20,000 of cash, and it ended with 60. [a2] The sound system is there, [a3] so assets are $100,000. [a4] The loan is there. [a5] And equity is the $20,000 that it began with, plus the $50,000. [a6] It balances. Notice what's missing. There are no receivables, and no wages payable, because Cub didn't choose to add them.

## Now fix the titles (titles)

```screen
# "Balance sheet" is a GAAP title
table Basis | ~~@x1 Balance sheet~~
- @b1 Cash | @b1n Statement of assets and liabilities // arising from cash transactions
- @b2 Modified cash | @b2n Statement of assets, liabilities, and equity // (==@name modified cash basis==)
- @b3 Income tax | @b3n Statement of assets, liabilities, and equity // (==@name income tax basis==)
--- @two
# So is "income statement"
table Basis | ~~@x2 Income statement~~
- @i1 Cash | @i1n Statement of cash receipts and disbursements
- @i2 Modified cash | @i2n Statement of revenues and expenses // (modified cash basis)
- @i3 Income tax | @i3n Statement of revenues and expenses // (income tax basis)
text @cf "Statement of cash flows" is a GAAP title too.
```

So why did the accountant cross out the title? A reader who sees [x1] balance sheet, or income statement, will assume GAAP. These numbers aren't GAAP. So the title has to warn them. [b1] For the cash basis, instead of a balance sheet, [b1n] you have a statement of assets and liabilities arising from cash transactions. [b2] For the modified cash basis, [b2n] it's a statement of assets, liabilities, and equity, [name] and the basis goes right in the title. [b3] The tax basis [b3n] works the same way. [two] Now the other one. [x2] Cross out income statement. [i1] On the cash basis, [i1n] it's a statement of cash receipts and disbursements. [i2] On the modified cash basis, it's a [i2n] statement of revenues and expenses, with the basis named again. That's the title that Cub needs. [i3] And on the tax basis, [i3n] the same. You don't have to learn these word for word. Look for the title that names the basis, or that says cash receipts or cash transactions. Just don't pick [cf] a statement of cash flows. That's a GAAP title too.

## What else has to be there (notes)

```screen
# Describe the basis, but do not measure it
buckets
- @req Required
  - @q1 Both statements
  - @q2 Changes in equity ;; In a statement or a note
  - @q3 A note on the basis ;; And how it differs from GAAP
  - @q4 GAAP-like notes ;; For the items that are like GAAP's
- @not Not required
  - @w1 A statement of cash flows
  - @w2 The dollar effect of each difference
```

What else has to be [req] in there? [q1] You need both of those statements. [q2] You need to explain the changes in equity, in a statement of its own or in the notes. [q3] You need a note that describes the basis, and how it differs from GAAP. [q4] And if an item is like one in GAAP, such as a loan or equipment, give the same kind of disclosure. [not] Now for what you don't need, because that's where the wrong answers come from. [w1] You don't need a statement of cash flows. [w2] And you don't need to work out the dollar effect of each difference from GAAP. Describe it, but don't measure it.

## The income tax basis (tax)

```screen
# On the tax basis, follow the return
table | GAAP | Income tax basis
- @d1 Depreciation | Useful life | @d1n Tax methods and lives
- @d2 Credit losses | Expected losses | @d2n When written off
- @d3 Warranties and lawsuits | Accrued | @d3n When paid
- @d4 Rent received early | When earned | @d4n When received
- @d5 Deferred taxes | Recognized | @d5n None
--- @calc
# From GAAP income to the tax basis
bridge h=440 $
- @g (start) GAAP pretax income | 90,000
- @h1 More depreciation | -15,000
- @h2 Fewer credit losses | +4,000
- @h3 (total) Tax basis | 79,000
note @m1 $1,000 of tax-free bond interest ;; @m2 Leave it in.
```

The last one is the income tax basis. The rule is simple. Use the same methods that you use on the tax return. So what changes? [d1] Depreciation [d1n] uses tax methods and lives, not the useful life. [d2] Credit losses [d2n] count when you write off an account. There's no allowance. [d3] Warranties and lawsuits [d3n] count when you pay them. [d4] Rent that you receive in advance [d4n] is revenue when the cash comes in. [d5] And there are [d5n] no deferred taxes, because the books and the return already agree. [calc] Say that Cub's pretax income under GAAP is [g] $90,000. [h1] Tax depreciation is $15,000 higher, so take that off. [h2] GAAP has $6,000 of credit losses, but Cub only wrote off $2,000, so add back four. [h3] That's $79,000. Now, here's the trap. [m1] That $90,000 includes $1,000 of interest on city bonds, and it's not taxed. So do you take it out? [m2] No. The statements still show everything that happened, even if it never gets taxed. The same goes for a fine that isn't deductible.

## The whole thing on one screen (recap)

```screen
# Pick a basis, and name it
recap
- @r1 Cash basis | @r1 Receipts and payments only
- @r2 Modified cash | @r2 Plus changes that GAAP supports
- @r3 Income tax | @r3 The methods on the return
- @r4 Titles | @r4 Never the plain GAAP names
- @r5 Notes | @r5 Describe the basis, no dollar effects
```

Here's all of it. [r1] The cash basis is receipts and payments. [r2] The modified cash basis adds changes that GAAP would support. [r3] The income tax basis uses the methods on the return. [r4] None of them can use GAAP's titles as they are. [r5] And the notes describe the basis, without putting dollars on the differences.

## Your turn (question)

Now you try one from the book. Kodiak Partners uses the modified cash basis, and you need the one thing that its statements must include. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Describe the basis
answers
- @x1 A statement of cash flows ;; Not required on any of these bases
- @x2 Statement titles that match the titles of GAAP statements ;; The titles have to be different
- @x3 A note quantifying the effect of each difference from GAAP ;; Describe the differences, without dollar amounts
- @ok A note describing how the basis differs from GAAP
text @d One word is different: **describe**, not quantify.
```

Take them one at a time. [x1] A statement of cash flows? No. That's a GAAP requirement, and it doesn't carry over. [x2] Titles that match GAAP's? That's backward. The titles are what keep a reader from thinking this is GAAP. Now there are two notes left, and they look almost the same. [x3] One quantifies the effect of each difference. [ok] The other describes how the basis differs. Kodiak has to describe the differences. It doesn't have to measure them. So the answer is the last one. [d] When two choices are this close, the one word that's different is the whole question.

## Where to go next (outro)

That's what goes into statements that aren't GAAP. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we'll start on ratios, with a company that's making money and still can't pay its suppliers on time. [date] See you there.
