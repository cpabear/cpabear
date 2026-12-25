---
number: 1.2
title: Audit, review, // compilation, or preparation?
subtitle: Four services, and what each one is worth to a bank
bear: coffee
question: MCQ-AUD-00092
---

## The bank sends it back (hook)

```screen
# The same numbers, and two answers
[left 50]
doc Cub Entertainment ;; Balance sheet, December 31
- Assets | $900,000
- Debt | 400,000
- (total) Equity | $500,000
text @no The bank says **no**
[right]
doc Cub Entertainment ;; Balance sheet, December 31
- @again Assets | $900,000
- @again Debt | 400,000
- (total) @again Equity | $500,000
text @yes The bank says ==@yes yes==
```

Cub Entertainment has three arcades, and it wants a loan. So it sends the bank its financial statements. [no] And the bank sends them back. A month later, Cub tries again. [again] It's the same company, and the same date. Every number is the same. [yes] And this time, the bank says yes. So what changed? You won't find it on the balance sheet. [title] In this video, we'll see what the bank was looking for. And after that, when somebody tells you who needs the statements, you'll know which of four services to pick.

## How much is behind it? (ladder)

```screen
# Assurance is how far a CPA will back the numbers
svg h=600
<g data-at="top" data-fx="fade"><path d="M0 40H1680" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" /><text x="0" y="90" class="ax">A guarantee, which nobody gives</text></g>
<rect x="0" y="446" width="1680" height="3" fill="var(--text)" />
<g data-at="none" data-fx="fade"><column x="95" y="441" width="230" height="8" class="gray" /><text x="210" y="416" text-anchor="middle" font-weight="500">None</text><column x="515" y="441" width="230" height="8" class="gray" /><text x="630" y="416" text-anchor="middle" font-weight="500">None</text></g>
<g data-at="lim" data-fx="fade"><column x="935" y="296" width="230" height="150" class="gray" /><text x="1050" y="266" text-anchor="middle" font-weight="500">Limited</text></g>
<g data-at="rea" data-fx="fade"><column x="1355" y="146" width="230" height="300" class="green" /><text x="1470" y="116" text-anchor="middle" font-weight="500">Reasonable</text></g>
<text data-at="none" x="210" y="502" text-anchor="middle">Preparation</text><text data-at="none" x="630" y="502" text-anchor="middle">Compilation</text><text data-at="lim" x="1050" y="502" text-anchor="middle">Review</text><text data-at="rea" x="1470" y="502" text-anchor="middle">Audit</text>
<g data-at="law" data-fx="fade"><path d="M95 536V552H1165V536" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="630" y="596" text-anchor="middle" class="ax">The SSARSs, for nonissuers only</text></g>
```

What changed is how far a CPA was willing to stand behind the numbers. The word for that is assurance, and there are three levels of it. [none] A preparation gives none at all. A compilation gives none, either. [lim] A review gives limited assurance. [rea] And an audit gives reasonable assurance. That's high, [top] but it still isn't a guarantee. Nobody gives you that. [law] The first three follow the SSARSs, which are AICPA standards. They're only for nonissuers, such as a private company like Cub. An audit has standards of its own. Now let's meet four people who want something from Cub's CPA. Her name is Nora.

## The owner wants to see (prep)

```screen
# A preparation: put my numbers in order
[left 52]
doc Cub Entertainment ;; Income statement, May
- @num Sales | $46,000
- @num Costs | (39,000)
- (total) @num Net income | $7,000
- (hl@leg2) @leg No assurance is provided
[right]
note @who Who asks ;; Cub's owner, every month
note @rep What goes out ;; Statements, and no report
```

[who] The first one is Cub's owner. Every month, she'd like to know if the arcades are making money. She doesn't need anybody to check. She just needs somebody who's good at it to put the numbers in order. That's a preparation. [num] Nora takes Cub's records, and makes statements out of them. [rep] She doesn't write a report. So what if one of these pages ends up on somebody else's desk? [leg] There's a line on every page. [leg2] It says that no assurance is provided. So the page speaks for itself.

## The landlord wants a report (comp)

```screen
# A compilation: a report, and still no assurance
[left 46]
image landlord 4:3 ;; A landlord in an empty shop leafing through a thin report, while an arcade owner waits beside a game machine on a hand truck
[right]
list plain
- (v) @read Read the statements
- (x) @ver Verify the numbers
- (v) @rep Write a report
- (x) @ass Give assurance
```

Next, Cub wants to rent a fourth place, and the landlord would like to see something from a CPA. This is a compilation. [read] Nora reads the statements, and looks for anything that's obviously wrong. If an arcade had no rent on its income statement, she'd say something. [ver] But she doesn't check that the numbers are true. [rep] And this time, there's a report. The landlord sees a page with a CPA's signature on it, and feels better. Should he? Well, read what it says. She didn't audit these statements, and she didn't review them. [ass] So she gives no assurance. That's a trap on the exam, too. A report and assurance are two different things.

## The bank wants a review (review)

```screen
# A review: does anything look odd?
[left 52]
columns h=400
- @sal Sales | 10%
- @rep green Repairs | 60%
[right]
note @why Why so much? ;; @mach A burst pipe cost $10,000
note @fix Take it out ;; Repairs are up by 10%, too
note @lim Her conclusion ;; Limited assurance
```

Now the bank. Cub wants a line of credit, and the bank says that a review is enough. So Nora compares, and she asks. Those are the two main things in a review. [sal] Cub's sales went up by 10%. [rep] But what it spent on repairs went up by 60%, from $20,000 to $32,000. That doesn't fit. So she asks the owner. [why] Why so much? [mach] And it turns out that a pipe burst in one of the arcades, and it cost $10,000 to fix. [fix] Take that out, and repairs are up by 10%, just like sales. So now it makes sense, and nothing in the statements has to change. At the end, the managers sign a letter about what they've told her, and Nora writes her conclusion. [lim] She's not aware of any material modifications that should be made. In plain words, she doesn't know of anything big that has to change. That's limited assurance. She looked for things that seemed odd. She didn't prove that the rest was right.

## A bigger loan (audit)

```screen
# An audit: now show me
table In a review, she asks | In an audit, she also checks
- @a1 What was this repair for? | @b1 She looks at the bill, and the payment
- @a2 Do customers owe you this? | @b2 She writes to the customers
- @a3 Who approves the payments? | @b3 She tests if they really do
[left 56]
note @c1 Limited assurance ;; Not aware of any material modifications
[right]
note @c2 Reasonable assurance ;; Statements are presented fairly
```

Two years later, Cub wants to buy the whole building, for $3,000,000. And the bank says that this time, it wants an audit. So what's the difference? In a review, Nora asks. In an audit, she says, show me. [a1] The first time, she asked what a big repair was for. [b1] Now she'd look at the plumber's bill, and at the payment. [a2] She asked if customers really owed the money. [b2] Now she writes to them. [a3] She might ask who approves the payments. [b3] If she wants to rely on that, she has to test it. It's a lot more work, so she can say a lot more. [c1] In a review, all she says is that she's not aware of any material modifications. [c2] In an audit, she gives an opinion: the statements are presented fairly, in all material respects.

## Her husband owns some of it (spouse)

```screen
# Nora's husband owns 10% of Cub
[left 50]
list plain
- @one Preparation
- @one Compilation
- @one Review
- @one Audit
[right]
countdown Which can she still do?
--- @start2
# She can do the two with no assurance
table  | Can she do it? | Must she tell the reader?
- @p1 Preparation | @p1 Yes | @p2 No
- @c1 Compilation | @c1 Yes | @c2 Yes, in the report
- @r1 Review | @r1 No |
- @r1 Audit | @r1 No |
```

Now let's change one thing. Say that Nora's husband owns 10% of Cub. So she isn't independent. [one] Which of the four can she still do? [stop] Stop the video, and decide on all four. [pause 8] [start2] Start from what each one promises. [r1] In a review or an audit, she tells you how far you can trust the numbers. If her family owns part of the company, that isn't worth much. So she can't do either one. [c1] In a compilation, she promises nothing, so she can still do it. [c2] But her report has to say that she's not independent. [p1] And a preparation is fine, too. [p2] Does she have to tell anybody? No. There isn't even a report to say it in.

## Four people, four services (recap)

```screen
# Ask who will rely on it, and for what
svg h=610
<rect x="0" y="336" width="1680" height="3" fill="var(--text)" />
<g data-at="r1" data-fx="fade"><column x="95" y="331" width="230" height="8" class="gray" /><text x="210" y="306" text-anchor="middle" font-weight="500">None</text></g>
<g data-at="r2" data-fx="fade"><column x="515" y="331" width="230" height="8" class="gray" /><text x="630" y="306" text-anchor="middle" font-weight="500">None</text></g>
<g data-at="r3" data-fx="fade"><column x="935" y="196" width="230" height="140" class="gray" /><text x="1050" y="166" text-anchor="middle" font-weight="500">Limited</text></g>
<g data-at="r4" data-fx="fade"><column x="1355" y="56" width="230" height="280" class="green" /><text x="1470" y="26" text-anchor="middle" font-weight="500">Reasonable</text></g>
<g data-at="r1"><text x="210" y="392" text-anchor="middle" font-weight="500">Preparation</text><icon name="user" x="210" y="430" size="60" /><text x="210" y="544" text-anchor="middle">The owner</text><text x="210" y="592" text-anchor="middle" class="ax">No report</text></g>
<g data-at="r2"><text x="630" y="392" text-anchor="middle" font-weight="500">Compilation</text><icon name="key-round" x="630" y="430" size="60" /><text x="630" y="544" text-anchor="middle">The landlord</text><text x="630" y="592" text-anchor="middle" class="ax">A report</text></g>
<g data-at="r3"><text x="1050" y="392" text-anchor="middle" font-weight="500">Review</text><icon name="landmark" x="1050" y="430" size="60" /><text x="1050" y="544" text-anchor="middle">A line of credit</text><text x="1050" y="592" text-anchor="middle" class="ax">A conclusion</text></g>
<g data-at="r4"><text x="1470" y="392" text-anchor="middle" font-weight="500">Audit</text><icon name="building" x="1470" y="430" size="60" /><text x="1470" y="544" text-anchor="middle">A $3,000,000 loan</text><text x="1470" y="592" text-anchor="middle" class="ax">An opinion</text></g>
```

So who needs the statements, and what will they do with them? [r1] The owner just wanted to see her numbers, so she got a preparation. [r2] The landlord wanted a CPA's report, but not a CPA's promise. That's a compilation. [r3] The bank with a line of credit wanted somebody to ask some hard questions. That's a review. [r4] And with $3,000,000 on the table, it wanted somebody to go and check. That's an audit. So back to those two balance sheets. The first time, Cub sent the bank a preparation. The second time, it sent a review.

## One from the book (question)

Here's one from the book. A firm is doing a review of Grizzly Industries, and you have to pick the procedure that it would most likely do. All four of them are real procedures. So ask which one is asking or comparing, and which ones are checking. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A review asks and compares
answers
- @ok Analytical procedures comparing expenses with the prior year
- @x1 Confirmation of receivable balances with Grizzly's major customers ;; Checks with an outsider
- @x2 Tests of the operating effectiveness of controls over sales ;; Checks the controls
- @x3 Observation of Grizzly's year-end physical inventory count ;; Checks the goods
```

A review is mostly asking and comparing. [ok] So it's the one that compares expenses with the prior year. That's just what Nora did with the repairs. [x1] Writing to customers is checking, because you're getting evidence from somebody outside. That's for an audit. [x2] So is testing the controls. In a review, you don't even have to learn how they work. [x3] And watching the inventory count is an audit procedure, too. Now, the question says that the bank will accept reviewed statements. That doesn't change what a review is. It only tells you why Grizzly wanted one.

## Where to go next (outro)

So when you see a CPA's name on some financial statements, ask what the CPA was hired to do. [links] The full chapter is free on cpabear.com, along with practice questions on all four services. [next] In the next video, we'll open up one number, the money that customers owe a company, and find out how many ways it can be wrong. [date] See you there.
