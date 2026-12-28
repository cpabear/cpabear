---
number: 3.2
title: Bank reconciliations
subtitle: Two records of the same cash, and how they meet
bear: high-five
question: MCQ-FAR-00200
links: Cash and Receivables: the chapter, practice questions, and simulations
years: as recorded
---

## The missing 1.9 billion (hook)

```screen
# Wirecard, a German payments company
stack max=100 Its balance sheet
- gray 75 Everything else
- @miss (hatch) 25 About a quarter ;; 1.9 billion euros
list
- @ey June 2020: its auditor, EY, could not confirm that this cash existed
- @not Days later, Wirecard said that it most likely did not
```

In June 2020, a German payments company called Wirecard had a problem with its cash. [miss] Its books showed 1.9 billion euros in trust accounts at banks. That was about a quarter of its balance sheet. [ey] Its auditor, {EY|E Y}, refused to sign off on the statements, because it couldn't confirm that the money was there. [not] A few days later, Wirecard said that it most likely didn't exist. So the cash on a company's books is only a claim. The proof is at the bank. [title] In this video, you'll learn to check one against the other, explain every difference, and record only the ones that need an entry.

## Two records, two gaps (why)

```screen
# Each side knows something the other does not
[left 50]
tacct Panda's books
- @books left (total) Balance | $48,630
[right]
tacct The bank's statement
- @bank right (total) Balance | $52,000
[full]
buckets
- @bk The bank has not heard yet
  - @bk1 Deposits on their way
  - @bk2 Checks not yet cashed
- @pd Panda has not heard yet
  - @pd1 Interest, fees, and collections
  - @pd2 Checks that bounced
--- @true
# Both records have to reach the true balance
svg h=430
<text x="0" y="50" style="fill:var(--quiet)">The bank says</text>
<text x="0" y="115" style="font-size:44px;font-weight: 500">$52,000</text>
<text x="1680" y="50" text-anchor="end" style="fill:var(--quiet)">The books say</text>
<text x="1680" y="115" text-anchor="end" style="font-size:44px;font-weight: 500">$48,630</text>
<g data-at="true+0.6"><path d="M100 150 C 100 370, 300 370, 505 370" style="fill:none;stroke:var(--quiet);stroke-width:4" /><path d="M1580 150 C 1580 370, 1380 370, 1175 370" style="fill:none;stroke:var(--quiet);stroke-width:4" /></g>
<g data-at="sheet"><rect x="510" y="315" width="660" height="110" rx="8" style="fill:var(--tint)" /><text x="840" y="385" text-anchor="middle" font-weight="500">Cash on the balance sheet</text></g>
```

Here's Panda Industries on December 31. [books] Its general ledger says that it has $48,630. [bank] The bank says $52,000. Neither one is lying. Each side just knows something that the other hasn't heard about yet. [bk] Panda knows about [bk1] a deposit it made on the last day of the month, [bk2] and about checks it wrote that nobody has cashed. [pd] And the bank knows about [pd1] interest and fees, or money it collected for Panda, [pd2] and about customers' checks that bounced. So a reconciliation doesn't change one number into the other. [true] It takes both of them to a third number, the true cash balance. [sheet] And that's the one that goes on the balance sheet.

## The bank side (bank)

```screen
# Tell the bank what it has not heard yet
bridge h=330 max=62000 min=40000 $
- @b0 (start) Balance per bank | 52000
- @b1 Deposit in transit | +9000
- @b2 Outstanding checks | -13000
- @b3 Bank error | +2000
- @b4 (total) Adjusted balance | 50000
small @b0 The bars start at $40,000.
note @noentry None of these needs an entry ;; Panda's books already have them right.
```

[b0] Start with the bank's $52,000, and fix what the bank doesn't know. [b1] On December 31, Panda deposited $9,000, but the bank didn't credit it until January 2. That's a deposit in transit. Add it. [b2] Panda also wrote checks for $13,000 that haven't cleared. Those are outstanding checks. The money is as good as gone, so subtract them. [b3] And once in a while, the bank makes a mistake. In December, it charged Panda's account for a $2,000 check that belonged to another customer. Add it back, and ask the bank to fix it. [b4] The adjusted balance is $50,000. [noentry] Notice that Panda doesn't record any of this. Its own books already had these right.

## The book side (books)

```screen
# Tell the books what the bank already knows
[left 50]
doc Bank statement ;; Panda Industries, December
- @note Note collected | $3,000
- @int Interest | 100
- @nsf Returned check | (1,500)
- @fee Service charge | (50)
[right]
table tight The books |
- @open Balance per books | $48,630
- @note Note collected | 3,000
- @int Interest earned | 100
- @nsf Returned check | (1,500)
- @fee Service charge | (50)
- @err Error on a check | @err2! (180)
- @sum (double) Adjusted balance | @sum! $50,000
```

Now the other side. [open] Start with the $48,630 on the books, and read the bank statement for anything new. [note] The bank collected a $3,000 note for Panda. Add it. [int] It paid $100 of interest. Add that, too. [nsf] A customer's check for $1,500 came back for insufficient funds, or {NSF|N S F}. Panda counted that money when the check came in, so take it out. [fee] And subtract the $50 service charge. [err] There's one more thing, and this one doesn't come from the bank. It's a mistake that Panda made itself. We'll work that out next. [err2] It takes off $180, [sum] and the books land on $50,000, the same as the bank.

## Which way does the error go? (error)

```screen
# Ask what the books should have said
[left 50]
table A check to a supplier |
- @paid What the bank paid | $860
- @wrote What Panda recorded | $680
- @diff (total) Not recorded yet | $180
[right]
big @way Too little recorded // as paid, so subtract
note @nine It is a transposition ;; The digits are switched, and the difference divides evenly by 9.
--- @flip
# Turn it around, and the sign turns too
stack max=860 Recorded too low: subtract $180
- @flip gray 680 $680 ;; Recorded
- @flip+0.5 green 180 $180
stack max=860 Recorded too high: add $180
- @high gray 680 $680 ;; The real check
- @high+0.5 (hatch) 180 $180
```

Errors in the books are where people lose points, because the correction can go either way. [paid] Panda wrote a check to a supplier for $860, and that's what the bank paid. [wrote] But Panda's bookkeeper typed $680. So ask what the books should have said. [diff] They should have taken out $180 more. [way] The payment was recorded too low, which leaves cash too high, so subtract. [nine] This kind of mistake, with two digits switched, is called a transposition. The difference always divides evenly by 9, so when you see one like that, look for switched digits. [flip] Now turn it around. [high] If Panda had recorded $860 for a $680 check, it would have taken out too much, and you'd add the $180 back.

## Both sides meet (meet)

```screen
# Both sides end at $50,000
chart h=560 x=0..10 y=44000..62000:6000 $ xt="0 Bank, 5 True balance, 10 Books" right=70
- @left line dark 0,52000 1.7,61000 3.4,48000 5,50000 dur=2.6 at=2.2,60000 ;; From the bank's $52,000
- @rt line gray 10,48630 8.75,51630 7.5,51730 6.4,50230 5.7,50180 5,50000 dur=2.6 at=6.4,53200 ;; From the books' $48,630
- @dot dot green 5,50000
--- @entry
# Only the book side gets an entry
journal December 31
- @e1 Dr Cash | 1,370
- @e2 Dr Accounts receivable | 1,500
- @e3 Dr Bank service charge expense | 50
- @e4 Dr Accounts payable | 180
- @e5 Cr Notes receivable | 3,000
- @e6 Cr Interest income | 100
```

So here's the picture to keep in mind. [left] The bank side starts at $52,000, and takes three steps. [rt] The book side starts at $48,630, and takes five. [dot] And they meet at $50,000. [entry] But only one of those paths turns into journal entries. The bank's items will clear on their own. The book side won't, because Panda's ledger still says $48,630. [e1] Cash goes up by $1,370, the net of all five. [e2] The returned check goes back into accounts receivable, because that customer still owes the money. It isn't an expense. [e3] The service charge is an expense. [e4] The error goes to accounts payable. Panda paid the supplier $180 more than it recorded. [e5] And credit the note that the bank collected, [e6] and the interest.

## When the exam hides a number (find)

```screen
# Roll the deposits forward to find the $9,000
[left 54]
tacct Deposits in transit
- @r1 left Beginning | 5,000
- @r2 left Recorded | 84,000
- @r3 right Credited | 80,000
- @r4 left (total) Ending | @r4! 9,000
[right]
table The bank's credits |
- @c1 On the statement | $83,100
- @c2 Note collected | (3,000)
- @c3 Interest | (100)
- @c4 (total) Panda's own deposits | $80,000
[full]
text @same Outstanding checks roll forward in the same way.
```

Sometimes the exam won't tell you what's in transit. You have to find it, and you can treat it like any other account. [r1] Say that Panda had $5,000 in transit when December began. [r2] It recorded $84,000 of deposits during the month. Now, what did the bank credit? [c1] The statement shows $83,100 of credits, but be careful. [c2] $3,000 of that is the note, [c3] and $100 is interest. Those were never Panda's deposits. [c4] That leaves $80,000. [r3] So $80,000 left the account, [r4] and $9,000 is still in transit. [same] Outstanding checks work the same way. Start with the old list, add the checks you wrote, and subtract the ones the bank paid.

## When the two sides do not meet (plug)

```screen
# If they do not meet, never force them
table If the difference is... | Look for
- @p1 The same as one item | Something left out of one side
- @p2 Twice an item | Something added that should be subtracted
- @p3 Divisible by 9 | Two digits switched
note @plug A plug hides the cause ;; A small difference can be two large errors that cancel out.
```

And what if the two sides don't meet? Don't make up the difference with an entry to miscellaneous expense. That's called a plug, and it only hides the problem. The size of the difference is a clue. [p1] If it matches one item, something was probably left out of one side. [p2] If it's twice an item, somebody added where they should have subtracted. [p3] And if it divides by 9, look for switched digits. [plug] Even a small difference is worth tracing. It could be two big mistakes that happen to cancel out.

## The whole thing on one screen (recap)

```screen
# Who does not know about it yet?
buckets
- @bankside Fix the bank side ;; No entry
  - @k1 Add deposits in transit
  - @k2 Subtract outstanding checks
  - @k3 Correct the bank's errors
- @bookside Fix the book side ;; Record every one
  - @k4 Add collections and interest
  - @k5 Subtract fees and returned checks
  - @k6 Correct the company's errors
```

Here it is on one screen. For every item, ask who doesn't know about it yet. [bankside] If it's the bank, fix the bank side. [k1] Add deposits in transit, [k2] subtract outstanding checks, [k3] and correct the bank's errors. None of that gets an entry. [bookside] If it's the company, fix the book side. [k4] Add collections and interest, [k5] subtract fees and returned checks, [k6] and correct the company's own errors. All of that does.

## Your turn (question)

Now you try one from the book. You know where Bear Co. ended up, but not where the bank statement started. So this time, you're going backward. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The bank statement said $41,150
[left 64]
table | Usually | Backward
- @s0 Adjusted balance | | $38,600
- @s1 Deposits in transit | Add | @b1 (4,200)
- @s2 Outstanding checks | Subtract | @b2 7,100
- @s3 Bank's error | Add back | @b3 (350)
- @fin (double) Balance per bank | | $41,150
[right]
answers
- @x1 $35,350 ;; Two wrong signs
- @ok $41,150
- @x2 $41,500 ;; Leaves out the error
- @x3 $41,850 ;; Adds the error
```

[s0] Start where the reconciliation ends, at $38,600. All three items are ones that the bank didn't know about, or got wrong, so they're all on the bank side. [s1] Usually, you'd add the deposits in transit. [b1] Going backward, take $4,200 off. [s2] You'd subtract the outstanding checks. [b2] So put $7,100 back. [s3] And the bank charged Bear for somebody else's check. Usually, you'd add that back, [b3] so here, subtract $350. [fin] That's [ok] $41,150. You can check it by going forward again. Now the wrong answers. [x1] $35,350 still adds the deposits in transit, and still subtracts the outstanding checks. That's the way forward, not back. [x2] $41,500 leaves out the bank's error. [x3] And $41,850 adds the $350. But the bank had already taken that money out, so its balance was too low, not too high.

## Where to go next (outro)

That's the bank reconciliation. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a bank statement to reconcile. [next] In the next video, we'll leave the bank, and turn to the customers who might never pay. [date] See you there.
