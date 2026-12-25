---
number: 3.5
title: Factoring, assigning, and pledging receivables
subtitle: Did the company sell them, or borrow against them?
bear: laptop
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## One line apart (hook)

```screen
# One of these is a sale. The other is a loan.
[left 50]
doc Contract A ;; Grizzly Inc.
- @hand Receivables | $100,000
- @cash Cash to Grizzly | $97,000
[right]
doc Contract B ;; Grizzly Inc.
- @hand Receivables | $100,000
- @cash Cash to Grizzly | $97,000
- @line (hl@line+0.6) Grizzly will buy them all back.
[full]
big @debt Contract B puts $97,000 of debt on the books
```

Grizzly Inc. needs cash, and it can't wait for its customers to pay. So a finance company offers it two contracts. In both of them, Grizzly [hand] hands over $100,000 of receivables, [cash] and gets $97,000 in cash. There's just one difference. [line] Contract B says that Grizzly will buy the receivables back before they're due. [debt] That one line turns a sale into a loan, and puts $97,000 of debt on Grizzly's balance sheet. [title] In this video, you'll learn how to tell a sale from a loan, and how to record factoring, assigning, and pledging.

## Who controls them now? (test)

```screen
# A sale takes three yeses
flow
- @c1 Are they out of its creditors' reach? | @n1 No > Borrowing
- @c2 Can the buyer pledge or resell them? | @n2 No > Borrowing
- @c3 Has Grizzly let go of them? | @n3 No > Borrowing
- @sale (end) Sale
```

The question is never what the contract is called. It's who controls the receivables now, and it takes three yeses to call it a sale. [c1] First, are they legally isolated from Grizzly? If Grizzly went bankrupt, could its creditors still get to them? [n1] If they could, it's a borrowing. [c2] Second, can the buyer do what it likes with them? It has to be able to resell them, or pledge them for a loan of its own. [n2] If it can't, it's a borrowing. [c3] And third, has Grizzly really let go? [n3] An agreement to buy them back means that it hasn't. [sale] With three yeses, it's a sale. With even one no, it's a secured borrowing, which is a loan with the receivables as collateral.

## Two sets of books (entries)

```screen
# The cash is the same, and the rest is not
[left 50]
journal A: a sale
- @a1 Dr Cash | 97,000
- @a2 Dr Loss on sale | 3,000
- @a3 Cr Accounts receivable | 100,000
[right]
journal B: a loan
- @b1 Dr Cash | 97,000
- @b2 Cr Secured borrowing | 97,000
--- @missing
# Under the loan, the receivables never leave
svg h=470
<g data-at="r1"><text x="0" y="68" font-weight="600">A: Grizzly has</text><rect x="440" y="0" width="582" height="110" style="fill:var(--line)" /><text x="470" y="69" font-weight="600">Cash: $97,000</text></g>
<g data-at="r2"><text x="0" y="238" font-weight="600">B: Grizzly has</text><rect x="440" y="170" width="582" height="110" style="fill:var(--line)" /><text x="470" y="239" font-weight="600">Cash: $97,000</text></g>
<g data-at="r2b"><rect x="1026" y="170" width="600" height="110" style="fill:var(--line)" /><text x="1056" y="239" font-weight="600">Receivables: $100,000</text></g>
<g data-at="r4"><text x="0" y="408" font-weight="600">B: Grizzly owes</text><rect x="440" y="340" width="582" height="110" style="fill:var(--tint)" /><text x="470" y="409" font-weight="600">Borrowing: $97,000</text></g>
text @r3 The $3,000 is a **loss** under A, and **interest expense** under B.
```

Here's what that does to the books. Under contract A, it's a sale. [a1] Grizzly takes in the cash, [a3] and the receivables come off. [a2] The $3,000 that it gave up is a loss. Contract B is a loan. [b1] The cash is the same, [b2] but the credit goes to a liability. [missing] So compare what Grizzly has after each one. [r1] With the sale, it has the cash, and that's all. [r2] With the loan, it has the cash, [r2b] and it still has the receivables, because they never left. [r4] But now it owes $97,000. So anyone who reads the balance sheet sees a company with a lot more debt, and that's why the test matters. [r3] And under the loan, the $3,000 isn't a loss. It's the price of borrowing, so it becomes interest expense over the life of the loan.

## Factoring (factor)

```screen
# Factoring without recourse
[left 47]
doc Factor's statement
- @f1 Receivables bought | $100,000
- @f2 Fee, 3% | (3,000)
- @f3 Held back, 5% | (5,000)
- @f4 (total) Cash to Grizzly | $92,000
[right]
journal The sale
- @j1 Dr Cash | 92,000
- @j2 Dr Due from factor | 5,000
- @j3 Dr Loss on sale of receivables | 3,000
- @j4 Cr Accounts receivable | 100,000
--- @rec
# With recourse, add the promise to the loss
journal The sale, with recourse
- @rec+0.5 Dr Cash | 92,000
- @rec+0.5 Dr Due from factor | 5,000
- @l2 (hl@l2+0.4) Dr Loss on sale of receivables | 5,000
- @rec+0.5 Cr Accounts receivable | 100,000
- @l1 (hl@l1+0.4) Cr Recourse liability | 2,000
```

Selling receivables to a finance company is called factoring, and the finance company is the factor. Here's a deal with a little more in it. [f1] Grizzly factors $100,000 of receivables. [f2] The factor takes a fee of 3%, [f3] and it holds back another 5%, in case customers return some goods. [f4] So Grizzly gets $92,000. [j1] Debit cash. [j2] Now, the $5,000 that was held back isn't gone. The factor will pay it once the accounts are settled, so it's a receivable, due from the factor. [j3] Only the $3,000 fee is a loss. Don't add the two together and call it $8,000. [j4] And the receivables come off the books. That was without recourse, which means that if a customer doesn't pay, it's the factor's problem. [rec] With recourse, it's Grizzly's problem. It has to make up for the customers who don't pay. If the three conditions are met, it's still a sale, but Grizzly has made a promise. Say that its fair value is $2,000. [l1] Record it as a liability, [l2] and the loss goes from $3,000 to $5,000.

## Pledging and assigning (borrow)

```screen
# Two ways to borrow against receivables
table | Pledge | Assignment
- @w1 The collateral | Receivables in general | Specific accounts
- @w2 Record | @w2 Only the loan | @w3 The loan, and move the accounts
- @w4 Disclose it | Yes | Yes
--- @as
# An $80,000 loan, with $100,000 assigned
journal The loan, less a 1% fee
- @as1 Dr Cash | 79,200
- @as2 Dr Discount on notes payable | 800
- @as3 Cr Notes payable | 80,000
--- @as4
# The accounts move, but they do not leave
journal The accounts
- @as4 Dr Accounts receivable assigned | 100,000
- @as5 Cr Accounts receivable | 100,000
note @as6 When these customers pay ;; The assigned account goes down, and the cash pays down the note.
```

Pledging and assigning are both loans. [w1] In a pledge, Grizzly's receivables in general are the collateral. [w2] It records only the loan. Nothing happens to the receivables. In an assignment, Grizzly names the specific accounts. [w3] So it records the loan, and moves those accounts to an account of their own. [w4] It discloses either one in the notes. [as] Here's an assignment. Grizzly assigns $100,000 of receivables for an $80,000 loan, and the lender keeps a fee of 1%. [as3] Credit the note for $80,000. [as1] The cash is $79,200, [as2] and the $800 fee is a discount on the note. Grizzly reports the note net of whatever is left of that fee, and the fee turns into interest expense over the loan. [as4] Then the receivables move to accounts receivable assigned. [as5] Notice that they don't leave the balance sheet. They just change accounts. [as6] When those customers pay, Grizzly credits the assigned account, and uses the cash to pay down the note.

## Sale or loan? (quick)

```screen
# Sale or loan? Say it first
table What the contract says |
- @k1 The buyer may not resell the receivables | < @k1b! **Loan**
- @k2 Grizzly guarantees that customers will pay, // and all three conditions are met | < @k2b! **Sale**, with a recourse liability
- @k3 The buyer holds back 5% for returns, // and all three conditions are met | < @k3b! **Sale**, with a receivable
```

Now try three quick ones. Sale or loan? [k1] The buyer isn't allowed to resell the receivables. [pause 1.5] [k1b] That's a loan, because the buyer doesn't really control them. [k2] Grizzly guarantees that the customers will pay, and all three conditions are met. [pause 1.5] [k2b] It's a sale. This is the trap. Recourse isn't one of the three conditions. It makes the loss larger, but it doesn't make a loan. [k3] The buyer holds back 5% for returns, and all three conditions are met. [pause 1.5] [k3b] That's a sale, too. A holdback is only a receivable.

## The whole thing on one screen (recap)

```screen
# First decide, then record
recap
- @r1 Factoring that passes the test | @r1b Receivables off, and a loss
- @r2 With recourse | @r2b Add a liability, and a larger loss
- @r3 A deal to buy them back | @r3b A loan, and the receivables stay
- @r4 Pledge | @r4b Record only the loan
- @r5 Assignment | @r5b The loan, and accounts assigned
```

Here it is on one screen. [r1] If Grizzly factors its receivables and gives up control, [r1b] they come off the books, and the fee is a loss. [r2] Recourse [r2b] adds a liability, and makes the loss larger. [r3] An agreement to buy them back [r3b] makes it a loan. [r4] For a pledge, [r4b] record only the loan. [r5] For an assignment, [r5b] record the loan, and move the receivables to their own account.

## Your turn (question)

Now you try one from the book. There's nothing to compute. Take each choice, and ask whether Bear Co. still controls the receivables. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The deal to buy them back
[left 42]
list ticks
- @c1 Isolated from Bear? ;; Yes, the question says so
- @c2 Free to pledge or resell? ;; Nothing says that it is not
- (x@c3+0.5) @c3 Has Bear let go? ;; Not if it has to buy them back
[right]
answers
- @x1 The finance company takes the credit risk... ;; The clearest case of a sale
- @ok Bear is both entitled and obligated to buy the receivables back...
- @x2 Bear guarantees collection of the receivables... ;; Recourse, but still a sale
- @x3 The finance company holds back 5%... ;; A receivable from the factor
```

We're looking for the loan, so look for a no. [c1] The question tells you that the receivables are isolated from Bear. [c2] So check the other two conditions: can the buyer pledge or resell them, [c3] and has Bear let go? [ok] In the second choice, Bear is both entitled and obligated to buy the receivables back. That means it never let go, so the cash is a loan. Now the wrong answers. [x1] If the finance company takes the credit risk and can resell the receivables, that's the clearest sale there is. [x2] If Bear guarantees collection, that's recourse. The choice says that all three conditions are met, so it's a sale, with a liability. [x3] And a holdback for returns has nothing to do with control.

## Where to go next (outro)

That's how to raise cash from receivables. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with the entries for factoring and for an assignment. [next] In the next video, we'll check the receivables that are left, and find out why two sets of records don't agree. [date] See you there.
