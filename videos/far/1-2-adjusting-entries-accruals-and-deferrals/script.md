---
number: 1.2
title: Adjusting entries: // accruals and deferrals
subtitle: What to do when the cash and the work fall in different years
bear: hourglass
question: MCQ-FAR-00900
links: Adjusting Journal Entries: the chapter, practice questions, and a simulation
---

## Whose year is it? (hook)

```screen
# Cash moves on one day. The rest takes longer.
timeline 0..12
- @buy 0 ^ September 1 ;; $12,000 paid
- @buy+0.5 0 Year 1
- @ye 4 December 31, Year 1 ;; Year-end
- @buy+0.5 12 August 31, Year 2 ;; Coverage ends
- @cov span gray 0..12 One year of insurance
big @how! How much of the $12,000 is Year 1's expense?
```

Cub Entertainment runs a small movie theater. [buy] On September 1, it pays $12,000 for insurance, [cov] and that covers it for a year. [ye] But Cub's own year ends on December 31. [how] So how much of the $12,000 is an expense of Year 1? It isn't all of it, and it isn't nothing. [title] In this video, you'll learn how to put revenues and expenses in the right year when the cash moves in a different one.

## Two questions (map)

```screen
# Cash and work keep different calendars
timeline 0..24
- 0 January 1, Year 1
- 12 December 31, Year 1
- 24 December 31, Year 2
- @w span gray 0..12 Work done in Year 1
- @csh 14 ^ February, Year 2 ;; Cash arrives
note @acc Accrual basis ;; Revenue when you earn it, expenses when you incur them
text @adj **Adjusting entries** fix the timing at the end of the year.
--- @grid
# Ask which came first: the cash or the work?
table left | An expense | A revenue
- @d **Cash first:** deferral | @d1 Insurance, paid for in advance | @d2 Passes, sold in advance
- @ac **Work first:** accrual | @a1 Wages, paid in January | @a2 A party, billed in January
--- @three
# Every adjusting entry has the same shape
list numbers
- @f1 It's made at the end of the period
- @f2 It never touches cash
- @f3 It has one income statement account, // and one balance sheet account
```

During the year, most entries happen because cash moved. But cash keeps its own calendar. [w] You might do the work in one year, [csh] and get paid in the next. [acc] Under accrual accounting, revenue goes in the year that you earn it, and an expense goes in the year that you incur it. That's when you use something up, or come to owe for it, no matter when the cash moves. [adj] So at the end of the year, you go back and fix the timing. Those fixes are adjusting entries. There are only four kinds, and you find the right one by asking a single question. [grid] Which came first: the cash, or the work? [d] If the cash came first, it's a deferral. [d1] Cub paid for its insurance before using it. [d2] And it sold annual passes before showing the movies. [ac] If the work came first, it's an accrual. [a1] The staff worked in December, and they'll be paid in January. [a2] And Cub hosted a party in December that it will bill in January. [three] All four have the same shape. [f1] They're made at the end of the period. [f2] They never touch cash. [f3] And each one has one account from the income statement, and one from the balance sheet.

## You paid first (prepaid)

```screen
# Cash first: move the used part to expense
timeline 0..12
- 0 September 1
- 4 December 31
- 12 August 31
- @pre span gray row=2 0..12 $12,000 prepaid on September 1
- @used span green 0..4 $4,000 used
- @left span gray 4..12 $8,000 still to come
journal @jp December 31, Year 1
- @dr Dr Insurance expense | 4,000
- @cr Cr Prepaid insurance | 4,000
```

Start with the insurance. On September 1, Cub hadn't used anything up yet. It had traded cash for a year of coverage, [pre] so it recorded an asset, called prepaid insurance, for the full $12,000. That's $1,000 a month. [used] By December 31, four months are gone, so $4,000 has been used. [left] The other eight months are still ahead, and they're still an asset. [jp] So the adjusting entry moves the used part. [dr] Debit insurance expense for $4,000, [cr] and credit prepaid insurance. Prepaid insurance goes from $12,000 down to $8,000, and that matches the picture.

## They paid first (unearned)

```screen
# Cash first: move the earned part to revenue
timeline 0..12
- 0 November 1
- 2 w=250 December 31
- 12 October 31
- @un span gray row=2 0..12 $6,000 unearned on November 1
- @earn span green 0..2 $1,000
- @owe span gray 2..12 $5,000 still owed to customers
journal @ju December 31, Year 1
- @dr Dr Unearned revenue | 1,000
- @cr Cr Pass revenue | 1,000
```

Now turn it around, so that Cub is the one that gets paid early. On November 1, it sells $6,000 of passes, and each one is good for 12 months. Has it earned that money? Not yet. It owes people a year of movies. So on November 1, it debits cash, [un] and it credits a liability called unearned revenue. Don't let the name fool you. Unearned revenue isn't revenue. [earn] By December 31, two of the 12 months have gone by, so Cub has earned $1,000. [owe] It still owes the other $5,000. [ju] The adjusting entry moves the part that it earned. [dr] Debit unearned revenue, because Cub owes less than it did. [cr] And credit pass revenue.

## The work came first (accrue)

```screen
# Work first: record it before any cash moves
timeline 0..10
- @wk 0 December 26
- 5 December 31 ;; Year-end
- @pay 10 January 5 ;; Payday
- @wk span green 0..5 $3,000 of work
journal @jw December 31, Year 1
- @dr Dr Wages expense | 3,000
- @cr Cr Wages payable | 3,000
--- @party
# Two more that grow before the cash comes
journal December 31, Year 1
- @p1 Dr Accounts receivable | 2,500
- @p2 Cr Rental revenue | 2,500
- @i1 Dr Interest expense | 900
- @i2 Cr Interest payable | 900
eq @x1 $40,000 | @x2 × 9% | @x3 × 3/12 | @i1 = **$900**
```

Now the ones where no cash has moved at all, so nothing is in the books yet. These are easy to forget. [wk] Cub's staff worked the last days of December, and they earned $3,000. [pay] Payday is January 5. But the work was done in Year 1, so it's a Year 1 expense. [jw] On December 31, [dr] debit wages expense, [cr] and credit wages payable, because Cub owes it. [party] And that party? Cub rented out its theater for $2,500 in December, and it'll send the bill in January. It has already earned the money. [p1] So debit accounts receivable, [p2] and credit rental revenue. The accrual that you'll see most often is interest, because it grows every day, whether or not a payment is due. On October 1, [x1] Cub borrowed $40,000 [x2] at 9% a year. [x3] Three months have passed, so take three twelfths of a year's interest. [i1] That's $900 of interest expense, [i2] and Cub owes it.

## A bigger prepayment (equipment)

```screen
# Depreciation is a deferral that lasts for years
stack max=10 A projector: $10,000 paid on January 1, Year 1
- @y1 green 1.6 Year 1
- @yy gray 1.6 Year 2
- @yy gray 1.6 Year 3
- @yy gray 1.6 Year 4
- @yy gray 1.6 Year 5
- @sv (hatch) 2 $2,000 ;; Salvage value
journal @jd December 31, Year 1
- @dr Dr Depreciation expense | 1,600
- @cr Cr Accumulated depreciation | 1,600
```

One more, and it's really the insurance again on a bigger scale. On January 1, Cub bought a projector for $10,000. It paid first, and it will use the projector for five years. [sv] It expects to sell it for $2,000 after that, so there's $8,000 to spread out. [y1] That's $1,600 in Year 1, [yy] and the same in each of the next four. [jd] It's a deferral, so [dr] debit depreciation expense. But the credit is different. [cr] It doesn't go to the projector. It goes to accumulated depreciation, a contra account, so that the balance sheet still shows what the projector cost.

## If you forget one (skip)

```screen
# Six entries change income from $30,000 to $24,000
bridge h=560 $
- (start) Before | 30,000
- @s1 Party | +2,500
- @s2 Passes | +1,000
- @s3 Insurance | -4,000
- @s4 Wages | -3,000
- @s5 Interest | -900
- @s6 Projector | -1,600
- @s7 (total) After | 24,000
--- @miss
# A missed entry is wrong in two places
table Cub forgets the insurance entry | Should be | Shows | 
- @m1 Insurance expense | $4,000 | $0 | **Too low**
- @m2 Prepaid insurance | 8,000 | 12,000 | **Too high**
- @m3 Pretax income | 24,000 | 28,000 | **Too high**
```

Do these entries matter? Before any of them, Cub's income before taxes was $30,000. [s1] The party [s2] and the passes add to it. [s3] The insurance, [s4] the wages, [s5] the interest, [s6] and the projector take away. [s7] The right answer is $24,000. [miss] And because every entry touches two statements, forgetting one makes both of them wrong. Say that Cub forgets the insurance. [m1] Its expense is too low by $4,000. [m2] Its prepaid insurance, an asset, is too high by $4,000. [m3] And its income is too high by the same amount. Questions often ask for exactly this: which accounts are wrong, and in which direction.

## The trap (trap)

```screen
# First find out where the $12,000 went
cap Cub's prepaid insurance account
table If first recorded as | An asset | An expense
- @t1 September 1 | $12,000 | @t2 $0
- @t3 Adjustment | (4,000) | @t4 [g:8,000]
- @t5 (total) December 31 | $8,000 | $8,000
small @t6 The expense is $4,000 either way.
```

Now here's the trap. When Cub paid for the insurance, it debited prepaid insurance. [t1] So the asset starts at $12,000, [t3] and the entry takes $4,000 out. But some companies do it another way. On September 1, they debit the whole $12,000 to insurance expense. [t2] Then there's no asset at all, and the expense is too high. So the adjustment has to run the other way. [t4] Debit prepaid insurance for $8,000, the part that's left, and credit insurance expense. [t5] You end up in the same place. [t6] It's the same asset, and the same $4,000 of expense. So before you adjust anything, read how the cash was first recorded. Then ask what the account should say, and make up the difference.

## The whole thing on one screen (recap)

```screen
# Four adjustments
table left | Expense | Revenue
- @r1 **Cash first** | Expense up, asset down | @r2 Revenue up, liability down
- @r3 **Work first** | Expense up, liability up | @r4 Revenue up, asset up
text @r5 And never any cash.
```

Here are all four on one screen. When the cash came first, [r1] an expense goes up, and an asset like prepaid insurance goes down. [r2] Or a revenue goes up, and unearned revenue goes down. When the work came first, [r3] an expense goes up, and so does what you owe. [r4] Or a revenue goes up, and so does what you're owed. [r5] And none of them touches cash.

## Your turn (question)

Now you try one from the book. Grizzly Inc. pays for a year of rent in advance, and it needs one adjusting entry. Before you adjust anything, check which account it debited. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Nine months are used, and three are left
timeline 0..12
- 0 April 1, Year 1
- 9 December 31, Year 1
- @used span gray 0..9 $27,000 used
- @left span green 9..12 $9,000 left
table | Rent expense | Prepaid rent
- @s1 April 1 | $36,000 | $0
- @adj Adjustment | (9,000) | @adj2 9,000
- @fin (total) December 31 | $27,000 | $9,000
--- @ans
# Grizzly moves $9,000 to prepaid rent
answers
- @ok Debit prepaid rent $9,000... ;; The three months that are left
- @w1 Debit prepaid rent $27,000... ;; Moves the part that was used
- @w2 Debit rent expense $9,000... ;; Runs the wrong way
- @w3 Debit rent expense $27,000... ;; For a payment debited to prepaid rent
```

First, find out where the $36,000 went. [s1] Grizzly debited all of it to rent expense, so there's no asset at all yet. Now, how much has it used? [used] April through December is nine months, and at $3,000 a month, that's $27,000. [left] The other three months, $9,000, are still ahead. So the expense is too high by $9,000. [adj] Take that out of rent expense, [adj2] and put it in prepaid rent. [fin] Now both accounts are right. [ans] So here's the entry. [ok] Debit prepaid rent, and credit rent expense, for $9,000. Now the wrong answers. [w1] The first one moves $27,000 to the balance sheet, but that's the part that's gone. [w2] The next one has the right amount, but it runs backwards. It makes the expense even higher. [w3] And the last one would be right if Grizzly had debited prepaid rent on April 1. It didn't. The price of a renewal has nothing to do with Year 1.

## Where to go next (outro)

That's all four adjustments. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you make the entries yourself. [next] In the next video, we'll put the finished statements side by side, and see how each one connects to the others. [date] See you there.
