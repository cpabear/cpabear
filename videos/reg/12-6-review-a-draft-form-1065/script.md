---
number: 12.6
title: Simulation: review a draft Form 1065
subtitle: Hollowstone Surveying LP, line by line
bear: laptop
strip: Page 1 | Paid to partners | Schedule K | Hana's K-1
links: This simulation, more like it, and the chapter
---

## The software has a question (hook)

```screen
[left 50]
doc Draft Form 1065 ;; Hollowstone Surveying LP
- Business income | 584,700
- Guaranteed payments | 120,000
- (hl@d) @d0 Distributions of cash | 156,000
[right]
doc General ledger ;; Hollowstone Surveying LP
- Payments for services | 120,000
- Payment to Lorna | 6,000
- (hl@g) @g0 Distributions of profits | 150,000
[full]
note @n The preparer's note ;; "The $6,000 paid to Lorna is a distribution of her capital, so I added it."
```

A staff accountant has finished a draft of a partnership return, and the tax software isn't happy. [d0] The draft says that the partners got distributions of [d] $156,000. [g0] The ledger says [g] $150,000. The software noticed, and it put up a warning. The preparer noticed the warning, [n] and answered it with a note. It says that the $6,000 paid to Lorna is a distribution of her capital, so it was added in. So now there's an answer. Is it the right one? [title] You're the senior on this job, and it's your review. Let's work the whole simulation, and find what the software caught, and what it couldn't see.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@col) box 2008,228,940,1018 ;; 1
- @col box 1314,1076,520,620 ;; 2
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @col Your amounts ;; Nine of them, and 0 is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] Along the top are three exhibits: the partnership agreement, the general ledger, and the draft return. [open] Click one, and it opens beside the task. [col] And here's where your answers go. There are nine lines. Each one wants the correct amount, and if nothing belongs on a line, you enter zero. The task doesn't show you the draft's numbers, so keep that exhibit open next to it.

## What each exhibit is for (plan)

```screen
# The agreement says what a payment is
table Exhibit | What it gives you
- @p1 Partnership agreement | What each payment is for
- @p2 General ledger | How much it was
- @p3 Draft Form 1065 | A claim to test
- @p4 Software messages | Places to look, not answers
--- @who
# Three partners, and only two of them work there
table | Kind of partner | Share | Work
- @w1 Hana Brekke | General | 45% | Full time
- @w2 Stefan Vrabel | General | 45% | Full time
- @w3 Lorna Abernethy | ==Limited== | 10% | None
```

Before you touch a number, think about what each exhibit is good for. [p1] The agreement tells you what each payment is for. [p2] The ledger only tells you how much it was, and what somebody decided to call it. [p3] The draft's a claim, and you're there to test it. [p4] And at the bottom of the draft, there are three messages from the software. They tell you where to look. They don't tell you what's right. [who] Then read the first line of the agreement twice, because it decides so much. [w1] Hana and [w2] Stefan are general partners. They each have 45%, and they work there full time. [w3] Lorna's a limited partner, with 10%, and she takes no part in managing the business.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in all nine before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try the simulation yourself first. You'll get much more out of this. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until all nine are filled in. [stop] Stop the video here, and come back when you're done. [pause 8]

## What comes off page 1 (sort)

```screen
strip 1
# Six small items need a line of their own
table tight General ledger | Amount | Where it goes
- @a Interest | 3,200 | @a1 Schedule K, line 5
- @b Long-term gain on stock | 9,000 | @b1 Schedule K, line 9a
- @c Loss on a truck, used four years | (4,000) | @c1 Schedule K, line 10
- @d Cash given to a charity | 5,000 | @d1 Schedule K, line 13a
- @e Fine paid to the state | 2,500 | @e1 Schedule K, line 18c
- @f Meals with clients | 8,000 | @f1 ==@f1+0.4 Half on page 1==, half on line 18c
```

Welcome back. The first line is ordinary business income, so go down the ledger, and ask what belongs on page 1. The receipts, the wages, the rent, and the depreciation are easy. Then slow down for the small ones. [a] Interest is portfolio income, [a1] so it's separate. [b] So is the gain on the stock. [b1] The preparer had put both of those in other income. [c] The truck was used in the business for four years, and it was sold at a loss. That's a Section 1231 loss, [c1] and partners net that on their own returns. [d] The charity is separate, too, [d1] because each partner has a limit. [e] Nobody can deduct the fine. [e1] [f] And the meals are only half deductible, [f1] so $4,000 stays. The preparer had all of that in other deductions, in one number.

## Page 1, from the ledger (page1)

```screen
strip done 1 @t $582,000
# Three payments to partners come off, too
table tight Page 1 | Draft | Corrected
- @a Gross receipts | 1,240,000 | 1,240,000
- @b Interest and gain | 12,200 | @b1! 0
- @c Wages, rent, and depreciation | (514,000) | (514,000)
- @d Paid to Hana and Stefan | (120,000) | (120,000)
- @e Hana's health insurance | (14,000) | (14,000)
- @f Paid to Lorna | 0 | @f1! (6,000)
- @g Other deductions | (19,500) | @g1! (4,000)
- (total) @h Ordinary business income | 584,700 | @t! ==582,000==
```

So rebuild page 1. [a] Start with $1,240,000 of receipts. [b] The interest and the gain [b1] come out. [c] Wages, rent, and depreciation don't change. [d] The partnership pays Hana and Stefan $120,000 for their work, whether or not it has income, so that's a guaranteed payment. [e] Hana's health insurance comes off, too, and we'll see in a minute what that really is. [f] And then there's Lorna. The agreement pays her 6% of her capital, every year, whether or not there's any income. That isn't a distribution. It's a guaranteed payment for the use of her money, [f1] so page 1 deducts $6,000. [g] Other deductions [g1] is only the $4,000 of meals. [h] And that leaves [t] $582,000. The draft was close, but only because its mistakes went in both directions.

## The payments to partners (paid)

```screen
strip done 2 @both $134,000 and $6,000
# Read the agreement, not the account name
table | The agreement says | Line
- @p1 Hana and Stefan, $120,000 | For their services | 4a
- @p2 Hana's insurance, $14,000 | Paid with or without income | 4a
- @p3 Lorna, $6,000 | 6% of her capital | 4b
table | Draft | Corrected
- @k1 Line 4a, for services | 120,000 | @a1! **134,000**
- @k2 Line 4b, for capital | 0 | @both! **6,000**
```

The next two lines are the guaranteed payments, on Schedule K. Line 4a is for services, and line 4b is for capital. [p1] The $120,000 is for services, so it's on 4a. [p2] Now, Hana's health insurance. The preparer called it an employee benefit. But a partner isn't an employee, and the partnership pays this with or without income. So the premium is one more guaranteed payment for services. It was deducted on page 1 either way. What the draft missed is that it's income to Hana. [k1] So line 4a [a1] is $134,000. [p3] And Lorna's $6,000 is for the use of her capital. [k2] Line 4b [both] is $6,000.

## Who has self-employment income (se)

```screen
strip 3
# Lorna is ==@lim a limited partner==, so her share is out
stack max=716000 Page 1 income, and the pay for services
- @s1 green 523800 $523,800 ;; 90% of page 1, to Hana and Stefan
- @s2 green 134000 $134,000 ;; Line 4a
- @s3 (hatch) 58200 $58,200 ;; Lorna
table Schedule K | Draft | Corrected
- @c Line 13a, cash contributions | 0 | @c1! **5,000**
- @k Line 14a, self-employment | 704,700 | @a! **657,800**
```

[c] Line 13a is quick. The draft had deducted the gift to charity on page 1, and left this line at zero. [c1] It's $5,000. [k] Line 14a takes more work. It's the partners' earnings from self-employment, and the draft took all of the income on page 1, and added the $120,000. The software put up a message about that. [lim] It said that a limited partner was in there. The preparer answered that she counts, because the business is surveying. But the kind of business isn't what matters. The kind of partner is. [s1] Hana and Stefan are general partners, so their 90% of $582,000 counts. That's $523,800. [s2] Add what they were paid for services, all $134,000 of it. [s3] Lorna's 10% stays out, and so does her $6,000, because that's for capital, not work. That's [a] $657,800.

## The last lines of Schedule K (rest)

```screen
strip done 3 @done Line 14a: $657,800
# These two never touch page 1
table tight Schedule K | Draft | Corrected
- @a Half of the meals | | @a1 4,000
- @b Fine paid to the state | | @b1 2,500
- (total) @c Line 18c, nondeductible | 0 | @c1! 6,500
- @d Distributions of profits | 150,000 | @d1 150,000
- @e Paid to Lorna | 6,000 | @e1! 0
- (total) @f Line 19a, distributions | 156,000 | @done! 150,000
```

Line 18c is for what nobody can deduct. [a] There's the other half of the meals, [a1] $4,000, [b] and the fine, [b1] $2,500. [c] The draft says zero, because it had deducted all of that. [c1] It's $6,500, and it brings down each partner's basis. And then we're back at the warning. Line 19a is distributions. [d] The ledger has $150,000 of them. [d1] [e] Lorna's $6,000 isn't one, [e1] so take it out. [f] And now line 19a [done] is $150,000, and it agrees with the ledger.

## Hana's own K-1 (k1)

```screen
strip done 4 @box14 $347,900
# Hana gets 45%, and everything paid for her work
[left 58]
doc Schedule K-1 ;; Hana Brekke
- @a Box 1, 45% of $582,000 | @a1 261,900
- @c Paid for her services | @c1 72,000
- @d Her health insurance | @d1 14,000
- @e (total) Box 14A | @box14 347,900
[right]
note @b Box 1 ;; Only her share of page 1
note @b2 Box 14A ;; Her share, plus her pay
```

The last two lines are on Hana's K-1. [a] Her share is 45%, and 45% of $582,000 [a1] is $261,900. [b] That's box 1, and only her share of page 1 goes there. [b2] Box 14A is self-employment earnings, so start with the same number, and add her pay. [c] That's the $72,000 for her services, [c1] [d] and the $14,000 of insurance. [d1] [e] That's [box14] $347,900.

## Prove it (check)

```screen
# The two K-1s should add up to Schedule K
table Box 14A | Hana | Stefan
- @a 45% of ordinary business income | $261,900 | $261,900
- @b Paid for services | 86,000 | 48,000
- (total) @c Self-employment earnings | $347,900 | $309,900
eq @e $347,900 + $309,900 | @e2 = ==$657,800==
--- @msg
# Three messages, and three different jobs
table The software said | The problem | What you do
- @m1 Distributions don't agree | Pay for capital | Move it to line 4b
- @m2 A limited partner is on 14a | Doesn't count | Take her share out
- @m3 Receipts are over $250,000 | None | Complete three schedules
```

Can you prove any of this? Yes. The only partners with self-employment earnings are the two general partners. [a] They each have $261,900 of the income. [b] Hana was paid $86,000 for services, with the insurance, and Stefan was paid $48,000. [c] So Stefan's box 14A is $309,900. [e] Add the two of them together, [e2] and you get $657,800, which is line 14a. [msg] Now go back to the messages. [m1] The warning was real, but the preparer made the numbers explainable, instead of right. The payment belonged on another line. [m2] The second one was only marked as information, and it was hiding a real mistake. [m3] The third one isn't a mistake at all. It just says that this partnership is big enough to have to complete Schedules L, M-1, and M-2. And the software never said a word about the fine, the gift, or the interest. It can't read the agreement, or a ledger. You can.

## The habits to keep (recap)

```screen
# Five habits for reviewing a draft 1065
recap
- @r1 Start with the agreement | @r1b What is each payment for?
- @r2 Rebuild page 1 | @r2b Only what's the same for everybody
- @r3 Look hard at the zeros | @r3b Lines 4b, 13a, and 18c
- @r4 Check who's a limited partner | @r4b Before line 14a
- @r5 Fix the input | @r5b Never explain away a message
```

So here's what to take to your next one. [r1] Start with the agreement, [r1b] and ask what each payment is really for. [r2] Rebuild page 1 from the ledger, [r2b] with only what's the same for everybody. [r3] Look hard at the zeros. [r3b] Three of them were wrong this time. [r4] Find out who's a limited partner [r4b] before you do self-employment. [r5] And when the software gives you a message, find the cause and fix the input. [r5b] Don't just explain it away.

## Where to go next (outro)

That's one whole simulation. [links] It's free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we'll look at the LLC. There's no tax return with that name on it, so which one does it file? [date] See you there.
