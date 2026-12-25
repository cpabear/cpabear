---
number: 8.2
title: Notes payable // at present value
subtitle: Where the interest hides, and how it comes out
bear: piggy
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## A truck at 0% (hook)

```screen
# A truck, and a loan at 0%
[left 46]
doc Heavy truck ;; Two ways to pay
- @cash Cash today | $100,000
- @later Or one payment in two years | $121,000
- @zero Interest | 0%
[right]
big @q What does Polar owe // on day one?
list plain
- @no ~~@no2 $121,000~~
- @yes! **$100,000**
```

A dealer has a truck for sale. [cash] Pay $100,000 in cash. [later] Or sign a note, and pay $121,000 in two years, [zero] at 0% interest. Polar takes the truck and signs the note. [q] So how much does it owe on day one? [no] The note says $121,000. [no2] But that isn't what goes on the balance sheet. [yes] Polar owes $100,000. [title] In this video, you'll see where the other $21,000 goes, and you'll learn the one rule that runs every note payable, including the loans with equal payments that show up on the exam.

## Nobody lends for free (free)

```screen
# The other $21,000 is interest
stack max=121 The face of the note: $121,000
- @worth gray 100 $100,000 ;; What the truck costs today
- @extra green 21 $21,000 ;; Interest
journal Polar signs the note
- @j1 Dr Truck | 100,000
- @j2 Dr Discount on notes payable | 21,000
- @j3 Cr Notes payable | 121,000
```

Nobody lends money for free. [worth] Anyone with cash could've bought this truck for $100,000, so that's what it's worth. [extra] Polar will pay $21,000 more, only because it pays later. That's interest, whatever the ad calls it. [j1] So the truck goes on the books at $100,000. [j3] The note goes on at its face, $121,000. [j2] And the $21,000 in between is a discount. It's a contra-liability, so it's subtracted from the note. Polar's balance sheet shows $100,000 of debt.

## What if there is no cash price? (which)

```screen
# Use a known value first, and a rate last
flow
- @c1 Is the truck's fair value, or the note's market value, known? | @c1y Yes > Use the clearer one ;; Usually a cash price
- @c2 (end) Impute an interest rate ;; Close to what an independent lender would charge Polar
eq @pv $121,000 × 0.826446 | @pv2 **= $100,000** | @rate [q:10%, two years]
note @list A list price does not count ;; It is what the seller asks, not what buyers pay.
--- @kinds
# Does the note pay the market rate?
table The note pays | Record it at
- @k1 The market rate | @k1a Its face amount
- @k2 No interest, or far too little | @k2a The value of what Polar got, // or the note's present value
```

Here, the cash price made it easy. What if you don't have one? [c1] First, look for a value that you can see: what the truck is worth, or what the note itself would sell for. [c1y] Use whichever one is clearer. [list] Just don't use a list price. That's what the seller is asking, not what buyers really pay. [c2] If you can't find either one, then you impute an interest rate. That means you use the rate that an independent lender would charge Polar. [pv] Say that's 10%. The factor for two years is about 0.83, [pv2] and the note is worth the same $100,000. [rate] So the rate is the last resort, not the first. [kinds] Does every note need this? No. [k1] If a note pays the market rate, its present value is [k1a] its face amount, and there's nothing to adjust. [k2] It's when a note pays no interest, or an unreasonably low rate, [k2a] that the face amount is the wrong number.

## The balance climbs to the face (climb)

```screen
# The debt grows, and no cash moves
[left 44]
bridge h=430 max=130 $
- @b1 (start) Start | 100
- @b2 Year 1 | +10
- @b3 Year 2 | +11
- @b4 (total) Due | 121
small @b1 In thousands of dollars
[right]
journal Year 1 interest
- @e1 Dr Interest expense | 10,000
- @e2 Cr Discount on notes payable | 10,000
```

Now the interest. Here's the one rule. Interest expense is the balance at the start of the year, times the rate. [b1] Polar starts with $100,000. [b2] At 10%, that's $10,000 for Year 1. [e1] Debit interest expense. [e2] But Polar doesn't pay anything yet, so the credit doesn't go to cash. It goes to the discount. The discount gets smaller, and the debt gets bigger. It's $110,000 now. [b3] In Year 2, take 10% of that. $11,000. Notice that it's more than last year, because Polar owes more. [b4] And that brings the note to $121,000, exactly what Polar has to pay.

## Equal payments (equal)

```screen
# Equal payments, but not equal parts
eq @pay $331,000 at 10% | @each [q:three payments of $133,100]
svg h=500
<g data-at="y1"><text x="0" y="52" font-weight="500">Year 1</text><bar x="190" y="0" width="360" class="green" /><text x="190" y="122">$33,100 interest</text><bar x="574" y="0" width="1086" /><text x="574" y="122">$100,000 principal</text></g>
<g data-at="y2"><text x="0" y="232" font-weight="500">Year 2</text><bar x="190" y="180" width="251" class="green" /><text x="190" y="302">$23,100</text><bar x="465" y="180" width="1195" /><text x="465" y="302">$110,000</text></g>
<g data-at="y3"><text x="0" y="412" font-weight="500">Year 3</text><bar x="190" y="360" width="131" class="green" /><text x="190" y="482">$12,100</text><bar x="345" y="360" width="1315" /><text x="345" y="482">$121,000</text></g>
```

Most loans don't work like that. You pay them back a little at a time, like a car loan. That's an installment note. [pay] Say that Polar also borrows $331,000 from its bank, at 10%. [each] It'll pay the bank $133,100 at the end of each year, for three years. The payments are all the same, but what's inside them changes. [y1] In Year 1, $33,100 of the payment is interest, and the rest is principal. [y2] In Year 2, the interest is smaller. [y3] And by Year 3, it's only $12,100. Why? Because each payment brings down what Polar owes, and there's less to charge interest on.

## The same rule, year by year (schedule)

```screen
# Interest first, and the rest is principal
table Year | Balance at start | Payment | Interest (10%) | Principal | Balance at end
- @r1 1 | $331,000 | @r1p $133,100 | @r1i $33,100 | @r1b $100,000 | @r1e $231,000
- @r2 2 | 231,000 | @r2p 133,100 | @r2i 23,100 | @r2b 110,000 | @r2e 121,000
- @r3 3 | 121,000 | @r3p 133,100 | @r3i 12,100 | @r3b 121,000 | @r3e 0
note @trap Do not take the whole payment off the balance ;; Only the principal part pays down the debt.
```

Here's how you get those numbers, and it's the same rule. [r1] Start with the balance, $331,000. [r1i] Times 10%, the interest is $33,100. [r1p] Polar pays $133,100, [r1b] so what's left, $100,000, is principal. [r1e] Take that off, and Polar owes $231,000. [r2] Year 2 starts there. [r2i] 10% is $23,100. [r2p] The payment is the same, [r2b] so more of it is principal, [r2e] and $121,000 is left. [r3] In Year 3, [r3i] the interest is $12,100, [r3p] and the last payment [r3b] pays off everything else, [r3e] down to zero. [trap] The mistake to avoid is taking the whole payment off the balance. Interest comes out first, and only the rest pays down the debt.

## How much is current? (current)

```screen
# Only next year's principal is current
stack max=231 Still owed on December 31, Year 1: $231,000
- @cur green 110 $110,000 ;; Current: Year 2's principal
- @non gray 121 $121,000 ;; Noncurrent
list
- @whole (x) The whole $133,100 payment
- @why Its $23,100 of interest is for Year 2, so it is not a liability yet
```

One more thing that the exam asks about. At the end of Year 1, Polar owes $231,000. How much of that is a current liability? It's what Polar will pay off within the next year. [whole] You might say $133,100, the next payment. [why] But $23,100 of that is interest for Year 2, and Year 2 hasn't happened yet. You can't owe interest that hasn't built up. [cur] So the current part is $110,000, the principal in the next payment, [non] and the other $121,000 is noncurrent.

## The whole thing on one screen (recap)

```screen
# One rule for every note
recap
- @r1 Day one | @r1 Present value, not always the face
- @r2 Interest expense | @r2 Balance at the start × rate
- @r3 Noninterest-bearing note | @r3b The balance climbs to the face
- @r4 Installment note | @r4b The balance falls to zero
- @r5 Current portion | @r5b Next year's principal
```

Here it is on one screen. [r1] On day one, a note goes on the books at its present value, and that's not always its face. [r2] Every year, interest is the balance at the start, times the rate. [r3] With a noninterest-bearing note, [r3b] nothing is paid along the way, so the balance climbs to the face. [r4] With an installment note, [r4b] each payment covers the interest and some principal, so the balance falls to zero. [r5] And the current portion is [r5b] the principal due in the next year.

## Your turn (question)

Now you try one from the book. Kodiak borrows $405,800, and pays it back in three equal installments. The question asks for the interest in Year 2, so you'll need Year 1 first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Year 2 starts with a smaller balance
[left 54]
table | Year 1 | Year 2
- @a1 Balance at start | $405,800 | @a5 $280,800
- @a2 Interest (8%) | 32,464 | @ok **$22,464**
- @a3 Principal | 125,000 |
- @a4 (total) Balance at end | $280,800 |
[right]
answers
- @x1 $19,867 ;; Takes the whole payment off the balance
- @x2 $22,197 ;; Spreads the interest evenly
- @ok $22,464
- @x3 $32,464 ;; Year 1's interest
```

Start with Year 1. [a1] The balance is $405,800, [a2] and 8% of that is $32,464 of interest. [a3] The payment is $157,464, so the rest of it, $125,000, is principal. [a4] That leaves $280,800. [a5] Year 2 starts there. [ok] 8% of $280,800 is $22,464. Now the wrong answers. [x1] $19,867 takes the whole first payment off the balance, as if none of it were interest. [x2] $22,197 adds up all of the interest, and divides it by three. But interest follows the balance, so it's never the same two years in a row. [x3] And $32,464 is the interest for Year 1. The ten-year life of the equipment is only there to distract you. It's for depreciation, not for the loan.

## Where to go next (outro)

That's notes payable. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with three notes to work through. [next] In the next video, we'll move from notes to bonds, and find out why investors might pay less than what's printed on them. [date] See you there.
