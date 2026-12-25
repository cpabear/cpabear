---
number: 11.2
title: Debt and equity: // read the contract, // then test the covenant
subtitle: One line in a loan agreement can change the balance sheet
bear: books
links: Auditing Debt and Equity: the chapter, practice questions, and simulations
---

## Never late (hook)

```screen
# Panda has never missed a payment
[left 50]
image signing 4:3 ;; A company's owner at a bank manager's desk, signing the last page of a thick loan agreement without reading the rest of it
[right]
doc Loan agreement ;; Panda Industries
- @amt Borrowed | $2,400,000
- @due Due in full | June 30, Year 5
- @late Payments missed | None
note @now! All of it is current ;; How did that happen?
```

Panda Industries borrowed [amt] $2,400,000 from its bank. [due] It doesn't have to pay that back until Year 5, [late] and it has never been late with the interest. So on the balance sheet at the end of Year 1, that's a long-term loan. You'd think so. [now] But before this audit is over, all of it is going to be a current liability, because of one line in the contract. [title] In this video, we'll read that contract the way an auditor does. We'll also find a loan that Panda didn't mention, and see what the two have to do with each other.

## Read every line (read)

```screen
# Every line of the contract is something to test
svg h=580
<rect x="0" y="0" width="860" height="562" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="hold" data-fx="sweep" x="35" y="501.4" width="228.7" height="14.8" fill="var(--marker)" />
<rect data-at="hold" data-fx="sweep" x="568.1" y="501.4" width="256.9" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">Loan agreement</text><path class="gr" d="M40 104H820" />
<g data-at="c1"><text x="40" y="178">Borrowed</text><text x="820" y="178" text-anchor="end">$2,400,000</text></g>
<g data-at="c2"><text x="40" y="262">Interest</text><text x="820" y="262" text-anchor="end">5% a year</text></g>
<g data-at="c3"><text x="40" y="346">Due in full</text><text x="820" y="346" text-anchor="end">June 30, Year 5</text></g>
<g data-at="c4"><text x="40" y="430">Secured by</text><text x="820" y="430" text-anchor="end">The warehouse</text></g>
<g data-at="c5"><text x="40" y="514">Current ratio</text><text x="820" y="514" text-anchor="end">At least 1.5 to 1</text></g>
</g>
<text x="960" y="70" font-weight="500">What we do</text>
<text data-at="d1" x="960" y="178">Confirm it with the bank</text>
<text data-at="d2" x="960" y="262">Work out the expense</text>
<text data-at="d3" x="960" y="346">Current, or noncurrent?</text>
<text data-at="d4" x="960" y="430">Look for it in the notes</text>
<text data-at="hold" x="960" y="514">Test it ourselves</text>
text @min The board minutes should show who approved the loan.
```

A company has thousands of sales, but it only has a few loans. They're big, and each one comes with a contract. So we read it, and every line gives us something to do. [c1] This is what Panda borrowed. [d1] We don't take Panda's word for it. We ask the bank, and the bank answers us directly. [c2] With the interest rate, [d2] we can work out the expense ourselves. [c3] The due date [d3] tells us if the loan is current. It's due in Year 5, so for now, it isn't. [c4] The warehouse is collateral, [d4] and that belongs in the notes. [c5] And then there's this. Panda has to keep its current ratio at 1.5, or better. That's a covenant. It's a promise to the bank. [hold] Hold on to that one. We'll come back to it. [min] And somebody on the board had to approve this loan, so we look for that in the minutes.

## Too much interest (interest)

```screen
# Panda paid more interest than its loans explain
table tight On Panda's list | Months, at 5% | Interest
- @l1 Bank loan, $2,400,000 | 12 | $120,000
- @l2 Equipment loan, $800,000 | 6 | 20,000
- (total) @exp What we expect | | $140,000
stack max=165000 What Panda recorded: $165,000
- @rec 140000 $140,000 ;; Expected
- @gap! green 25000 $25,000 ;; 5% of $500,000
```

Start with the interest, because it can tell you about a loan that nobody mentioned. Panda gives us a list with two loans on it. [l1] It owed the bank $2,400,000 all year, so at 5%, that's $120,000 of interest. [l2] There's also a loan for some equipment, $800,000, at the same rate. But Panda got that one on July 1, so it's only half a year, and that's $20,000. [exp] We'd expect $140,000. [rec] Panda recorded $165,000. So what's the other $25,000? [pause 1.5] [gap] At 5%, that's what you'd pay in a year on another $500,000. And there's no loan like that on the list. If it had gone the other way, and the interest was too low, we'd ask if Panda forgot to accrue some.

## Ask every bank (banks)

```screen
# Write to every bank, even one with no loan
[left 52]
table Banks Panda used | On the books
- @b1 Brown Bear Bank | $2,400,000
- @b2 Cub Finance | 800,000
- @b3 First Arctic Bank | ==@zero $0==
[right]
doc First Arctic Bank ;; Reply to the auditor
- @reply Payroll account | $38,000
- @loan (hl@loan) Loan to Panda | $500,000
- @rate Interest | 5%
- @mar Due | March 31, Year 2
```

So we go looking. We check the payments for interest that went to some other bank, and we look in the minutes again. And we've already sent our letters. Now, who gets one? [b1] The bank that made the big loan, of course, [b2] and the company that lent the money for the equipment. [b3] But we also write to every other bank that Panda used this year, [zero] even if the books say that it doesn't owe that bank anything. Panda has its payroll account at First Arctic Bank. It told us that there's no loan there. [reply] Then the bank writes back. There's the payroll account. [loan] And there's a loan for $500,000, [rate] at 5%, [mar] due in March. Panda bought some trucks with it, and never put the trucks or the loan on its books. But it did record the interest, and that's what gave it away.

## Do the math again (ratio)

```screen
# Test the covenant with audited numbers
table | Panda's numbers | Audited numbers
- @ca Current assets | $3,300,000 | @ca2 $3,300,000
- @cl Current liabilities | 2,000,000 | @cl2 2,500,000
- (total) @r1 Current ratio | 1.65 | @r2! [g:1.32]
note @min! The contract says at least 1.5 ;; A passing ratio turns into a violation.
```

Now, let's go back to that promise. Panda has already checked it for us. [ca] It has $3,300,000 of current assets, [cl] and $2,000,000 of current liabilities. [r1] That's a ratio of 1.65, so it passes. But we don't rely on the client's math. We do our own, with the audited numbers. [ca2] The current assets are fine. [cl2] But the loan we just found is due in March. It's a current liability, so there's really $2,500,000 of those. What does that do to the ratio? [pause 2] [r2] It's 1.32. [min] The contract says 1.5. So Panda broke its promise, and it didn't even know.

## The whole loan moves (moves)

```screen
# The bank can ask for all of it now
columns h=360 $
- @c1 On Panda's draft | 2,000,000
- @c2 With the missing loan | 2,500,000
- @c3 green With the big loan, too | 4,900,000
note @gc What if the bank does ask? ;; Then going concern is a question, too.
```

Here's why it matters. Under this contract, once Panda breaks the covenant, the bank can demand its money back. All of it, right away. So look at current liabilities. [c1] Panda's draft had $2,000,000. [c2] With the missing loan, it's $2,500,000. [c3] And now the big loan moves over too, and it's $4,900,000. It doesn't matter that Panda never missed a payment, or that the loan isn't due until Year 5. If the lender can ask for the money now, it's current. [gc] And if the bank did ask, could Panda pay? That's a question about going concern, and we'd have to think about that, too.

## What could save it (waiver)

```screen
# A waiver has to last more than a year
timeline 0..15 pad=190
- @ye 0 December 31, // Year 1
- @yr 12 December 31, // Year 2
- @short span row=1 gray 0..9 To September 30, Year 2: still current
- @long span row=2 green 0..14 To the end of February, Year 3: noncurrent
[left 50]
note @g A grace period can work ;; If a cure within it is probable
[right]
note @no A promise is not enough ;; Neither is a note about it
```

Is there any way for Panda to keep that loan out of current? There are two. The first is a waiver. The bank gives up its right to demand the money. But look at how long it lasts. [ye] You count from the balance sheet date, [yr] and it has to be more than a year. [short] Say that the bank waives it until September 30. That sounds generous, but it's nine months, so the loan is still current. [long] If the bank waives it until the end of February, Year 3, that's fourteen months, and the loan can stay where it was. [g] The other way is a grace period. The contract has to have one, and it has to be probable that Panda will fix the problem before it runs out. [no] What doesn't work is Panda's plan to do better, or a careful explanation in the notes.

## And equity? (equity)

```screen
# Panda sold new shares: follow the papers
svg h=330
<trail y="190" stops="e1 210, e2 630, e3 1050, e4 1470" />
<g data-at="e1"><icon name="gavel" x="210" y="100" size="52" /><text class="sm" x="210" y="254" text-anchor="middle">Board minutes</text><text class="sm ax" x="210" y="302" text-anchor="middle">Approved?</text></g>
<g data-at="e2"><icon name="scroll-text" x="630" y="100" size="52" /><text class="sm" x="630" y="254" text-anchor="middle">Articles</text><text class="sm ax" x="630" y="302" text-anchor="middle">Enough shares?</text></g>
<g data-at="e3"><icon name="landmark" x="1050" y="100" size="52" /><text class="sm" x="1050" y="254" text-anchor="middle">Bank statement</text><text class="sm ax" x="1050" y="302" text-anchor="middle">Paid for?</text></g>
<g data-at="e4"><icon name="mail" x="1470" y="100" size="52" /><text class="sm" x="1470" y="254" text-anchor="middle">Transfer agent</text><text class="sm ax" x="1470" y="302" text-anchor="middle">How many now?</text></g>
note @agent Ask the transfer agent directly ;; It is independent, so its answer is strong evidence.
```

Equity works the same way. There are only a few transactions, and each one leaves papers behind. Say that Panda sold some new shares this year. [e1] Did the board approve that? It's in the minutes. [e2] Was Panda allowed to issue that many? The articles of incorporation say how many shares are authorized. [e3] Did the money really come in? We trace it to the bank statement. [e4] And how many shares are outstanding now? If Panda uses a transfer agent, [agent] we ask the agent to tell us. It keeps the shareholder records, and it isn't part of Panda, so that's some of the best evidence we can get.

## Before you answer (recap)

```screen
# Read it, confirm it, and work it out
recap
- @r1 Read the contract | Every line is something to test
- @r2 Compare the interest | Too much can mean a missing loan
- @r3 Write to every bank it used | Even one with no loan
- @r4 Recompute the covenant | With audited numbers
- @r5 A broken covenant | Current, unless waived over a year
```

[r1] Read the contract, and test every line. [r2] Compare the interest with the loans that you know about. If there's too much, look for one that you don't. [r3] Write to every bank that the company used. [r4] Work out the covenant from the audited numbers. [r5] And if it's broken, the debt is current, unless the bank waives it for more than a year, or a grace period will probably cover it.

## One from the book (question)

Here's one from the book. Bear Co. used four banks this year, and two of them made it loans. The auditor wants to know if there's a loan that Bear left out. For each choice, ask where the auditor starts. Is it with something that Bear recorded, or somewhere outside of the books? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Start outside the debt on the books
[left 42]
table If you start from | A missing loan
- @a The recorded debt | Never comes up
- @b Every bank it used | ==@b+0.6 Can come up==
[right]
answers
- @ok Confirming loans with every... ;; It includes the two with no loan
- @x1 Agreeing the schedule... ;; Both leave out the same loan
- @x2 Vouching recorded loan... ;; It starts with a recorded loan
- @x3 Recalculating discount... ;; It tests bonds we know about
```

If a loan isn't on the books, [a] then nothing that starts from the books will find it. [b] You have to ask somebody outside. [ok] So the auditor confirms loans with all four banks, and that includes the two that Bear says it doesn't owe. [x1] You can agree the list of loans to the ledger, and it'll agree perfectly, because the loan is missing from both. [x2] Vouching starts with a loan that's already recorded, so that only shows it was real. [x3] And working out the discount on Bear's bonds is worth doing, but it's a test of the bonds that we know about.

## Where to go next (outro)

So read the contract, and then do the math yourself. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you review a memo on a company's debt and equity. [next] In the next video, we'll audit a number that nobody can look up, because it hasn't happened yet. [date] See you there.
