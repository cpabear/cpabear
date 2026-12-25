---
number: 13.8
title: Clear the messages // on a draft Form 1120-S
subtitle: The software tells you where to look, not what to do
bear: idea
strip: The gain | The gift | Bonus | Schedule M-1 | Schedule L
links: The chapter on reviewing these forms, with exercises, and a simulation
---

## A quick way to fix it (hook)

```screen
[left 44]
image return-flags 4:3 ;; A bear at a computer, with a printed tax return beside it that has five paper flags sticking out of its pages
[right]
# One number would make this go away
table Koala's Schedule M-1 |
- @m1 The software wants | $182,000
- @m2 You have | $184,000
- (hl@m3+0.5) @m3 Type in "Other" | $2,000
```

It's late, and you're about to file Koala's tax return. The software won't let you. It says that one schedule doesn't agree with another. [m1] It wants $182,000, [m2] and you have $184,000. There's a line on that schedule called other. [m3] If you type $2,000 there, everything agrees, the message goes away, and you go home. So what's wrong with that? [title] In this video, we'll clear five messages on Koala's return, the right way. By the end, you'll know what that $2,000 was trying to tell you.

## What a message is (steps)

```screen
# A message tells you where to look
buckets
- @v Validation check
  - @v1 Does the return agree with itself?
  - @v2 A schedule that doesn't add up
- @d Diagnostic
  - @d1 Does something look out of place?
  - @d2 A gift, in with the expenses
--- @same
# Work every message the same way
svg h=330
<trail y="170" stops="s1 170, s2 615, s3 1065, s4 1510" />
<g data-at="s1"><icon name="scan-text" x="170" y="46" size="80" /><text x="170" y="242" text-anchor="middle" font-weight="500">Read it</text><text class="ax" x="170" y="290" text-anchor="middle">Find the amount</text></g>
<g data-at="s2"><icon name="search" x="615" y="46" size="80" /><text x="615" y="242" text-anchor="middle" font-weight="500">Trace it</text><text class="ax" x="615" y="290" text-anchor="middle">To the source</text></g>
<g data-at="s3"><icon name="split" x="1065" y="46" size="80" /><text x="1065" y="242" text-anchor="middle" font-weight="500">Place it</text><text class="ax" x="1065" y="290" text-anchor="middle">Where it belongs</text></g>
<g data-at="s4"><icon name="wrench" x="1510" y="46" size="80" /><text x="1510" y="242" text-anchor="middle" font-weight="500">Fix the input</text><text class="ax" x="1510" y="290" text-anchor="middle">Then run it again</text></g>
text @leave Was it right already? Leave it, and ==@leave+1 write a note==
```

There are two kinds of messages. [v] A validation check asks [v1] if the return agrees with itself. [v2] Do the schedules add up, and does the balance sheet balance? [d] A diagnostic [d1] looks for something in a strange place, [d2] like a gift to charity in with the business expenses. Neither one tells you the answer. [same] So you work every message the same way. [s1] Read it, and find the amount. [s2] Trace that amount to where it came from, like the trial balance, or an invoice. [s3] Decide where it belongs. [s4] Then fix the input, and run the checks again. [leave] And if it was right all along, leave it alone, and write a note that says why.

## Koala's draft (try)

```screen
# What should ordinary business income be?
[left 47]
doc Draft Form 1120-S ;; Koala Inc., page 1
- @p1 Sales | 600,000
- Cost of goods sold | (100,000)
- Other income | 12,000
- Salaries and wages | (260,000)
- Depreciation | (40,000)
- Other deductions | (10,000)
- (total) @p2 Ordinary business income | 202,000
[right]
list numbers
- @a1 Other income has a $12,000 gain on stock
- @a2 Other deductions have an $8,000 gift
- @a3 Depreciation has $25,000 of bonus
- @a4 Schedule M-1 is $2,000 above Schedule K
- @a5 Schedule L is $130,000 out of balance
countdown
```

Here's the draft. [p1] Koala runs a climbing gym, and it's an S corporation. [p2] Right now, page 1 says that it has $202,000 of ordinary business income. And here are the messages. [a1] Other income has a gain on some stock. [a2] Other deductions have a gift to charity. [a3] Depreciation has some bonus depreciation in it, and the software would like you to confirm that. [a4] Schedule M-1 is $2,000 higher than Schedule K. [a5] And Schedule L, the balance sheet, is off by $130,000. One more fact. In the trial balance, other deductions are the $8,000 gift, and a $2,000 fine. Figure out what ordinary business income should be. [stop] Stop the video here, and work it out. [pause 8]

## Two things to move (move)

```screen
strip 1
# Both belong to the owners, so both leave page 1
table | On page 1 | It belongs on | Page 1 changes by
- @g Gain on stock | Other income | @g1 Schedule K | @g2 ($12,000)
- @c Gift to charity | Other deductions | @c1 Schedule K | @c2 $8,000
strip done 1 @g3 Moved
strip 2 @c
strip done 2 @c3 Moved
```

[g] The first message is the $12,000 gain. Trace it, and you'll find a sale of stock that Koala held for years as an investment. That's a long-term capital gain. [g1] It goes on a line of its own on Schedule K, because each owner has a rate for it, and other gains and losses to put with it. [g2] So page 1 goes down by $12,000. [g3] [c] The second is the $8,000 gift. An S corporation never takes a charitable deduction. Its owners do. [c1] So the gift goes to Schedule K, [c2] and page 1 goes up by $8,000, because you're taking away a deduction. [c3]

## The one that was right (bonus)

```screen
strip 3
# Sometimes the fix is a note
[left 48]
doc Workpaper note ;; Koala Inc., bonus depreciation
- @n1 New mats and ropes | 25,000
- @n2 Traced to | The invoice
- @n3 Agrees with | Form 4562
- (total) @n4 Change to page 1 | None
[right]
note @w1 Section 179 has a limit for each owner ;; It goes on Schedule K
note @w2 Bonus depreciation has no owner limit ;; It stays on page 1
strip done 3 @n5 No change
```

The third message is the bonus depreciation, and this one is a test. The software isn't saying that it's wrong. It's asking. [w1] You know that Section 179 expense goes on Schedule K, because each owner has a limit. [w2] Bonus depreciation doesn't have a limit like that. So page 1 is right where it should be. [n1] Koala bought new mats and ropes, [n2] and there's an invoice, [n3] and it agrees with the depreciation form. [n4] So you don't change a thing. You write that down, [n5] and you clear the message. If you'd moved it just because there was a message, you'd have made a mistake that wasn't there before.

## What the $2,000 was (mone)

```screen
strip 4
# Only the fine changes line 18
table tight Schedule K | Draft | Corrected
- @k1 Ordinary business income | $202,000 | @k1b $200,000
- @k2 Long-term capital gain | 0 | @k2b 12,000
- Section 179 deduction | (20,000) | (20,000)
- @k4 Gift to charity | 0 | @k4b (8,000)
- (total) @k5 Line 18 | $182,000 | @k5b $184,000
- (hl@k6+0.5) @k6 Schedule M-1, line 8 | $184,000 | $184,000
strip done 4 @k7 Fixed
```

Now the one from the beginning. [k6] Schedule M-1 starts with the books, and works its way to $184,000. [k5] The total of Schedule K, line 18, is $182,000. So what's $2,000? It's the fine. Nobody can ever deduct a fine. The person who did Schedule M-1 knew that, and page 1 deducted it anyway. Take it off page 1, and the income goes up by $2,000. [k1] So start at $202,000, take off the gain, and add back the gift and the fine. [k1b] That's $200,000. If you got $198,000, you missed the fine. Now put the gain [k2] on its own line, [k2b] and the gift on its line. [k4] [k4b] [k5b] And line 18 is $184,000. [k7] They agree, because the return is right. If you'd typed in that $2,000, they'd agree too, and Koala's owners would've deducted a fine.

## What the check can't see (blind)

```screen
# A clean check does not mean a clean return
svg h=400
<g data-at="b1"><icon name="file-text" x="365" y="10" size="90" /><text x="365" y="156" text-anchor="middle" font-weight="500">Page 1</text></g>
<g data-at="b1"><icon name="list" x="1315" y="10" size="90" /><text x="1315" y="156" text-anchor="middle" font-weight="500">Schedule K</text></g>
<road y="55" from="460" to="1220" data-at="b2" />
<g data-at="b2"><text class="ax" x="840" y="124" text-anchor="middle">Gain, gift</text></g>
<path data-at="b3" d="M265 200v26h1150v-26" fill="none" stroke="var(--text)" stroke-width="3" />
<text data-at="b3" x="840" y="290" text-anchor="middle" font-weight="500">Line 18 counts both</text>
<text class="ax" data-at="b4" x="840" y="340" text-anchor="middle">So it did not notice</text>
```

Did you notice something? The gain and the gift were both in the wrong place, and Schedule M-1 never complained. [b1] Here's why. [b2] We moved them from page 1 to Schedule K. [b3] But line 18 adds up both of those, [b4] so its total didn't change. It only catches something that never should've been deducted at all. That's why there are two kinds of messages, and that's why you still have to read the trial balance yourself.

## A balance sheet that doesn't balance (sched)

```screen
strip 5
# $130,000 is a clue
[left 50]
table Schedule L |
- @l1 Total assets | $500,000
- @l2 Liabilities and equity | $370,000
- (total) @l3 Missing | $130,000
[right]
table Koala's books |
- @r1 Income for the year | $190,000
- @r2 Paid out to the owners | (60,000)
- (total) @r3 Never closed | $130,000
[full]
text @fix Use the balance sheet from ==@fix+0.8 after the books were closed==
strip done 5 @l5 Fixed
```

One more. Schedule L is Koala's balance sheet, right from its books. [l1] It has $500,000 of assets, [l2] and only $370,000 on the other side. [l3] So $130,000 is missing. Don't go looking for it one account at a time. First, ask what $130,000 looks like. [r1] Koala's books show $190,000 of income for the year, [r2] and it paid $60,000 to its owners. [r3] That's $130,000. So this year's numbers never made it into retained earnings. Somebody took the balance from before the books were closed, and that's still last year's. [fix] Use the one from after closing, and it balances. [l5] Taxable income doesn't change at all.

## All of it on one screen (recap)

```screen
# How to clear a message
recap
- @r1 Read it | @r1b The amount is the clue
- @r2 Trace it | @r2b To the books, or an invoice
- @r3 Decide where it belongs | @r3b Page 1, Schedule K, or nowhere
- @r4 Fix it, or write a note | @r4b Never plug, never override
```

So that's five messages. We moved two things, took out a fine, fixed a balance sheet, and left one alone. Here's the method. [r1] Read the message, [r1b] and look hard at the amount. [r2] Trace it [r2b] to the source. [r3] Decide where it belongs. [r3b] [r4] Then fix the cause, or write a note. [r4b] What you never do is force the numbers to agree. The message would be gone, and the return would still be wrong.

## Your turn (question)

Now you try one from the book. It's Panda's draft, and it's Schedule L again. You get the two totals, the income, and the distributions. The amount is the clue. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The missing amount is this year's change
[left 42]
table Panda in 2026 |
- @a Assets | $900,000
- @b Other side | 815,000
- (total) @c Missing | $85,000
table Panda's books |
- @d Income | $135,000
- @e Distributions | (50,000)
- (total) @f Change | $85,000
[right]
answers
- @ok Retained earnings were taken from the preclosing trial balance
- @x1 Distributions were deducted as salaries and wages on page 1 ;; Would not unbalance Schedule L
- @x2 Tax-exempt interest was left off Schedule K and Schedule M-1 ;; Schedule L comes from the books
- @x3 Accumulated depreciation was taken from the tax depreciation records ;; Wrong size
```

[a] Start with the difference. $900,000, [b] less $815,000, [c] is $85,000. [d] Now look at the year. $135,000 of income, [e] less $50,000 of distributions, [f] is $85,000. It's the same number, so this year's change never made it into equity. [ok] Retained earnings came from before the books were closed. [x1] Deducting the distributions as wages would be a real mistake, but it's on page 1. It wouldn't touch the balance sheet. [x2] The same goes for leaving off tax-exempt interest. That's Schedule K, and Schedule L comes from the books. [x3] Tax depreciation in a book balance sheet would throw it off, but there's no reason that it'd be off by exactly this amount.

## Where to go next (outro)

So when the software complains, look at the amount first. [links] The chapter is free on cpabear.com. It has a whole return with seven messages for you to clear, and there's a simulation, too. [next] That's the end of S corporations. The next video is about organizations that usually don't pay income tax at all, and which gifts to them you can deduct. [date] See you there.
