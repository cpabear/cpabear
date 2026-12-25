---
number: 3.4
title: Notes receivable, and discounting one at a bank
subtitle: What a note is worth today, and what a bank will pay for it
bear: bicycle
links: Cash and Receivables: the chapter and practice questions
---

## Less than it started with (hook)

```screen
# One note, on three dates
timeline 0..12 w=330
- @jan 0 January 1 ;; A $60,000 note
- @mar 2 ^ March 1 ;; The bank pays $59,400
- @dec 12 December 31 ;; The customer pays $66,000
text @q After two months of interest, the note brings in **less** than $60,000. Why?
```

[jan] On January 1, a customer signs a note for $60,000, and gives it to Kodiak. It pays 10% interest, [dec] so at the end of the year, the customer will owe $66,000. But Kodiak needs cash sooner. [mar] On March 1, it takes the note to the bank, and the bank pays $59,400. [q] That's odd. The note has been earning interest for two months, and it brings in less than it started with. [title] In this video, you'll learn how the bank gets to that number, how big Kodiak's loss is, and how to record a note in the first place.

## What a note is worth (kinds)

```screen
# If a note pays no interest, look for it in the price
table The note | Record it at
- @fair Pays a market rate | @fair2 Its face amount
- @none Pays nothing, or far too little | @none2 Its present value
--- @deal
# A $12,100 note, due in two years, with no interest
stack max=12100 What the customer signed
- @deal gray 12100 $12,100
stack max=12100 What it really is, at a market rate of 10%
- @sale green 10000 $10,000 ;; The sale
- @loan gray 2100 $2,100 ;; Interest
--- @j1
# The discount holds the interest until it is earned
journal The sale
- @j1 Dr Notes receivable | 12,100
- @j2 Cr Sales revenue | 10,000
- @j3 Cr Discount on notes receivable | 2,100
```

Start with what a note is worth on the day you get it. [fair] If it pays a fair rate of interest, that's easy. [fair2] Record it at its face amount, and accrue the interest as time goes by. [none] But some notes pay no interest, or a rate that's far too low. Nobody really lends money for free. The interest is just hiding in the price. [none2] So record that note at its present value, using the market rate. [deal] Say that Kodiak sells a machine from its inventory for a $12,100 note, due in two years, with no interest. The market rate is 10%. [sale] The present value is $10,000, so that's the sale. [loan] The other $2,100 is interest for waiting. [j1] Debit the note at its face amount, [j2] credit revenue for $10,000, [j3] and put the rest in an account called discount on notes receivable.

## The interest comes out over time (interest)

```screen
# The note grows to its face amount
bridge h=340 max=12300 min=9000 $
- @c1 (start) At the sale | 10000
- @i1 First year | +1000
- @i2 Second year | +1100
- @c3 (total) At maturity | 12100
small @c1 The bars start at $9,000.
list plain tight
- @i1 First year: 10% × $10,000 **= $1,000**
- @i2 Second year: 10% × $11,000 **= $1,100**
--- @two
# Two shortcuts that the rules allow
cards
- @price :tag: There is a cash price ;; Use it as the revenue, and the rest is interest
- @year :calendar: Due within a year of the sale ;; The seller may skip the discounting
```

Then the discount turns into interest income. [c1] The note starts at $10,000. [i1] In the first year, it earns 10% of that, or $1,000, and it grows to $11,000. [i2] In the second year, it earns 10% of $11,000, so $1,100. [c3] And now the note is at $12,100, just as the customer pays it. That's the effective interest method. On the balance sheet, any discount that's left is subtracted from the face amount. [two] There are two shortcuts. [price] If the machine has a regular cash price, you don't need present value at all. The cash price is the revenue, and anything above it is interest. [year] And if the customer will pay within a year of the sale, the seller is allowed to skip the discounting.

## Selling the note to a bank (bank)

```screen
# The bank starts from the end
timeline 0..12 w=250
- 0 January 1 ;; $60,000 at 10%
- @mar 2 March 1 ;; To the bank
- @end0 12 December 31 ;; $66,000
- @bk span row=1 green 2..12 The bank waits 10 months
table tight
- @m1 1. Maturity value | $60,000 + $6,000 of interest | $66,000
- @m2 2. Bank discount | $66,000 × 12% × 10/12 | (6,600)
- @m3 (total) 3. Proceeds | | $59,400
```

Now, back to the bank. The word discount has a second meaning here. To discount a note is to hand it to a bank, before it's due, for cash. And the bank works backward from the end. [end0] First, find the maturity value, which is everything that the customer will pay on December 31. [m1] That's $60,000, plus a full year of interest, so $66,000. [mar] Second, find the bank's charge. This bank charges 12%, and it takes that on the whole $66,000, because that's the money it's waiting for. [bk] It has to wait 10 months, not 12. [m2] So the charge, called the bank discount, is $6,600. [m3] Third, subtract. Kodiak gets $59,400.

## How big is the loss? (loss)

```screen
# The loss is $1,600, not $600
svg h=520
<text x="0" y="40" style="fill:var(--quiet)">$56,000</text>
<text x="1640" y="40" text-anchor="end" style="fill:var(--quiet)">$66,000</text>
<g data-at="face"><rect x="0" y="70" width="654" height="110" style="fill:var(--line)" /><text x="24" y="139" font-weight="600">Face: $60,000</text></g>
<g data-at="earned"><rect x="658" y="70" width="162" height="110" style="fill:var(--line)" /><text x="739" y="139" text-anchor="middle" font-weight="600">$1,000</text></g>
<g data-at="tocome"><rect x="824" y="72" width="814" height="106" style="fill:none;stroke:var(--quiet);stroke-width:3;stroke-dasharray:10 10" /><text x="1231" y="139" text-anchor="middle" style="fill:var(--quiet)">$5,000 not earned yet</text></g>
<g data-at="cash"><rect x="0" y="220" width="557" height="110" style="fill:var(--line)" /><text x="24" y="289" font-weight="600">Proceeds: $59,400</text></g>
<g data-at="gap"><rect x="561" y="220" width="259" height="110" style="fill:var(--tint)" /><text x="690" y="289" text-anchor="middle" font-weight="600">$1,600</text><line x1="820" y1="180" x2="820" y2="345" style="stroke:var(--text);stroke-width:4" /></g>
<g data-at="book"><text x="820" y="400" text-anchor="middle" font-weight="600">On the books: $61,000</text></g>
<g data-at="check"><text x="0" y="490">The bank charges $6,600. The $5,000 still to come covers part of that.</text></g>
```

So how much does Kodiak lose? It's tempting to say $600, the difference between $60,000 and $59,400. But that isn't what the note is worth on the books. [face] By March 1, the books show the $60,000 face amount, [earned] plus two months of interest that Kodiak has already earned. That's another $1,000. [book] So the carrying amount is $61,000. [cash] The bank pays $59,400, [gap] and the loss is $1,600. That's the fourth step: compare the proceeds with the carrying amount. [tocome] You can check it from the other end. There's $5,000 of interest that Kodiak won't be around to earn. [check] The bank charges $6,600, and that interest covers $5,000 of it. The other $1,600 is the loss.

## With recourse (recourse)

```screen
# The note comes off with its interest
journal March 1
- @e1 Dr Cash | 59,400
- @e2 Dr Loss on sale of note receivable | 1,600
- @e3 Cr Notes receivable | 60,000
- @e4 Cr Interest receivable | 1,000
--- @what
# With recourse, Kodiak pays if the customer does not
journal March 1, with recourse
- @what+0.5 Dr Cash | 59,400
- @r2 (hl@r2+0.5) Dr Loss on sale of note receivable | 1,900
- @what+0.5 Cr Notes receivable | 60,000
- @what+0.5 Cr Interest receivable | 1,000
- @r1 (hl@r1+0.5) Cr Recourse liability | 300
--- @s
# If it is not a sale, it is a loan
table | The note | The bank's $59,400
- @s It is a sale | Off the books | Cash received for the note
- @b It is not a sale | Stays on the books | A borrowing
```

Here's the entry. [e1] Debit cash for $59,400, [e2] and the loss for $1,600. [e3] Then take the note [e4] and its interest off the books. But banks usually want one more thing. [what] They discount the note with recourse. If the customer doesn't pay in December, the bank comes back to Kodiak for the money. That promise is worth something. Say its fair value is $300. [r1] Kodiak records it as a liability, [r2] and the loss goes up by the same $300, to $1,900. All of this assumes that Kodiak really sold the note. [s] If it did, the note comes off the books, and there's a gain or a loss. [b] But sometimes a transfer like this doesn't count as a sale. Then the note stays where it is, and the $59,400 is a loan from the bank. The next video shows you how to tell.

## The whole thing on one screen (recap)

```screen
# Four steps, and one more for recourse
recap
- @r1 Maturity value | @r1b Face, plus all of the interest
- @r2 Bank discount | @r2b The bank's rate, for the time left
- @r3 Proceeds | @r3b What is left
- @r4 Gain or loss | @r4b Proceeds, less carrying amount
- @r5 With recourse | @r5b The liability adds to the loss
```

Here it is on one screen. [r1] Start with the maturity value: [r1b] the face amount, plus all of the interest to the end. [r2] The bank takes its rate [r2b] on that amount, for the time that's left. [r3] Subtract that charge, [r3b] and you have the proceeds. [r4] Then compare them with the carrying amount, [r4b] which is the face, plus the interest earned so far. [r5] And if there's recourse, [r5b] its fair value makes the loss larger.

## Your turn (question)

Now you try one from the book. It's a nine-month note this time, so count the months before you start. And watch for the recourse. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar: a loss of $590
[left 56]
table tight
- @s1 Maturity value | $31,800
- @s2 Bank discount | (1,590)
- @s3 (total) Proceeds | $30,210
- @s4 Recourse liability | (200)
- @s5 Carrying amount | (30,600)
- @ok (double) Loss | $(590)
[right]
answers
- @x1 $390 ;; Leaves out the recourse
- @x2 $500 ;; Discounts the face amount
- @ok $590
- @x3 $1,790 ;; The whole bank discount, plus $200
```

Take the four steps. [s1] Nine months of interest at 8% is $1,800, so the maturity value is $31,800. [s2] The bank takes 10% of that for the six months left, which is $1,590. [s3] The proceeds are $30,210. [s4] The recourse is a liability of $200, so take it off. [s5] And the carrying amount is $30,600, the face amount plus three months of interest. [ok] The loss is $590. Now the wrong answers. [x1] $390 forgets the recourse. [x2] $500 takes the bank's 10% on the $30,000 face amount, not on the maturity value. [x3] And $1,790 adds the recourse to the bank's whole charge. But most of that charge is covered by interest that Polar hadn't earned yet.

## Where to go next (outro)

That's notes receivable. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll turn to whole groups of receivables, and the line in a contract that turns a sale into a loan. [date] See you there.
