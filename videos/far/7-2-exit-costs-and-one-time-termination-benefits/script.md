---
number: 7.2
title: Exit costs and // one-time termination benefits
subtitle: Closing a plant, one cost at a time
bear: biplane
question: MCQ-FAR-00313
links: Current Liabilities: the chapter, practice questions, and simulations
---

## The day the board votes (hook)

```screen
# Polar approves a $500,000 plan
[left 55]
doc Closing the Lakeside plant ;; Approved October 1, Year 1
- @p1 Workers who leave early | $100,000
- @p2 Workers who stay | 300,000
- @p3 Supply contract | 25,000
- @p4 Maintenance contract | 25,000
- @p5 Moving the machines | 50,000
- @p6 (total) Expected cost | $500,000
[right]
text @ask On October 1, Polar records:
big @zero! $0
```

On October 1, Polar's board votes to close a plant. The plan has five costs in it. [p1] Pay for workers who leave early, [p2] pay for the ones who stay to the end, [p3] a contract to cancel, [p4] some maintenance to keep paying for, [p5] and machines to move. [p6] All together, $500,000. It's approved, it's signed, and it's going to happen. [ask] So how much does Polar put on its books that day? [zero] Nothing. Not one dollar. [title] In this video, you'll learn the date that each of these costs goes on the books, and by the end, you'll have the December 31 balance worked out.

## A plan is only an intention (rule)

```screen
# The plan is not what Polar owes
text @each ASC 420: each cost waits until it is **incurred**
table A cost of closing | It becomes a liability when...
- @r1 One-time termination benefits | the workers are told
- @r2 Contracts | they are canceled, or stop being useful
- @r3 Moving and everything else | the work is done
small @fv Measure each one at fair value
```

Why nothing? Because a plan is only an intention. The board could meet again next week and change its mind, and Polar wouldn't owe anyone a thing. [each] So ASC 420 doesn't ask when the plan was approved. It takes the costs one at a time, and asks when each one is incurred. [r1] For one-time termination benefits, that starts when the workers are told. [r2] For a contract, it's when Polar cancels it, or when it stops being any use. [r3] And for everything else, like moving machines, it's when the work gets done. [fv] Whatever the date, the liability goes on at fair value. Let's take them in turn.

## Workers: do they have to stay? (workers)

```screen
# Are they earning it by staying?
timeline 0..6 pad=150
- @oct 0 Oct 1 ;; Plan approved
- @told 1 Nov 1 ;; Workers told
- @told+2 3 Dec 31
- @close 6 Mar 31 ;; Plant closes
- @min span gray 1..3 60 days
- @pack span row=2 gray 1..2.5 Packers
- @ops span row=3 green 1..6 Machine operators
list
- @minis The **minimum retention period**: the legal notice, or 60 days if no law sets one
- @inside Leave within it: record it **all on the day they are told**
- @outside Stay past it: record it **month by month**, as they work
```

Start with the workers. [oct] The board voted on October 1, [told] but Polar doesn't tell its people until November 1. That's the first date that counts. Then ask one question. Do they have to stay to get the money? Everybody stays a little while, so the rule draws a line. [min] It's called the minimum retention period. [minis] It can't be longer than the notice the law makes Polar give, or if no law sets one, 60 days. [pack] Polar has packers who leave on December 15. That's inside the 60 days. [inside] They don't have to do anything more to earn the money, so Polar records all of it on November 1. [close] [ops] But the machine operators only get paid if they stay until the plant closes, on March 31. That's well past 60 days. [outside] They're earning the money by staying, so Polar records it a month at a time, while they work.

## Putting numbers on it (numbers)

```screen
# The same news, two different entries
table | Packers | Machine operators
- @t1 Total benefits | $100,000 | @t1b $300,000
- @t2 Recorded over | One day | @t2b 5 months
- @t3 On November 1 | $100,000 | @t3b $0
- @t4 (total) (hl@t4) Liability on December 31 | $100,000 | @t4b $120,000
journal November 1, for the packers
- @j1 Dr Restructuring expense | 100,000
- @j2 Cr Restructuring liability | 100,000
```

Now the numbers. [t1] The packers get $100,000. [t2] It all goes on in one day, [t3] on November 1. [j1] Debit restructuring expense, [j2] and credit restructuring liability. They haven't left yet, and they haven't been paid. It doesn't matter. They've been told. [t1b] The operators get $300,000, and Polar measures that on November 1 too. [t2b] But it's spread over the five months from November to March, so that's $60,000 a month. [t3b] On November 1 there's nothing yet. [t4] By December 31, the packers' $100,000 is still there, [t4b] and two months of the operators' money has built up. That's $120,000.

## Is it really one-time? (onetime)

```screen
# First, check that it is one-time
flow
- @f1 Is it a one-time benefit? ;; @prac Not if it is an established practice | @f1n No > Accrue it once it is // probable and estimable ;; ASC 712 | Yes
- @f2 Must they stay past the // minimum retention period? | @f2n No > Record it all // the day they are told | Yes
- @f3 (end) Record it over the time they must work
```

There's a question that comes before all of this. [f1] Is it a one-time benefit? ASC 420 is only for those. But say Polar has always given two weeks' pay for each year of service when it closes a plant, and its people know it. [prac] That's an established practice, so it's not one-time. [f1n] A different standard takes over, ASC 712. Polar accrues it as soon as it's probable and it can be estimated, even if nobody has been told. So if a question says "for many years" or "under its severance plan", stop looking for the day they were told. [f2] If it is one-time, ask whether they have to stay past the minimum retention period. [f2n] If not, it all goes on the day they're told. [f3] If so, spread it over the time they have to work.

## Contracts and moving costs (others)

```screen
# Two contracts, two different dates
timeline 0..8 pad=120
- 0 Oct 1 ;; Plan // approved
- @cancel 2 Dec 1 ;; Supply contract // canceled
- @cease 6 Mar 31 ;; Plant // closes
- @move 7.4 May ;; Machines // moved
- @useful span gray 0..6 Maintenance is still useful
- @waste span green 6..8 No use now
list
- @pen Supply contract: the $25,000 penalty, **on December 1**
- @fv Maintenance: the fair value left to pay, less recoveries, **on March 31**
- @go Moving: the cost, **when the work is done**
small @lease A lease adds no exit liability: test its right-of-use asset for impairment instead
```

Now the contracts. [cancel] On December 1, Polar cancels its supply contract, and the penalty is $25,000. [pen] The liability goes on that day, even if the check goes out in January. [useful] The maintenance contract is trickier. Polar can't get out of it, and it has to keep paying for a while after the plant closes. But until March 31, the plant is running, and Polar is getting something for its money. So it's an ordinary expense until then. [cease] On March 31, the plant closes. That's called the cease-use date. [waste] From here on, the payments buy nothing, so that's when the liability goes on. [fv] It's the fair value of the payments that are left, less anything Polar expects to get back. [lease] A lease doesn't work this way. Its liability is already on the balance sheet, so Polar tests the right-of-use asset for impairment instead. [move] And moving the machines? [go] Polar owes for that when the machines are moved, in May, and not before.

## What is on the books at year-end (recap)

```screen
# December 31: which of the five are in?
table fit Cost | Plan | By December 31 | Liability
- @r1 Packers | $100,000 | @r1 Told November 1 | @r1! $100,000
- @r2 Machine operators | 300,000 | @r2 Worked 2 of 5 months | @r2! 120,000
- @r3 Supply contract | 25,000 | @r3 Canceled December 1 | @r3! 25,000
- @r4 Maintenance | 25,000 | @r4 Still useful | @r4! 0
- @r5 Moving | 50,000 | @r5 Not moved | @r5! 0
- @rt (double) (hl@rt) Total | $500,000 | | @rt! $245,000
```

So let's go back to that plan, and fill in December 31. Try it yourself first. Which of the five are on the books, and for how much? [pause 2.5] [r1] The packers, all $100,000, because they were told on November 1. [r2] The operators, $120,000, for two months out of five. [r3] The supply contract, $25,000, because Polar canceled it in December. [r4] The maintenance contract, nothing, because the plant's still using it. [r5] And the move, nothing, because nobody's moved anything. [rt] That's $245,000 out of a $500,000 plan. The other $255,000 waits for Year 2.

## Your turn (question)

Now you try one from the book. This time, there's nothing to compute. A company has four costs or payments around year-end, and only one of them is a liability. For each one, ask what's already happened. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the cash creates a debt by year-end
[left 46]
table fit What creates the debt | When
- @a1 Telling the workers, or // canceling a contract | Not yet
- @a2 Overhauling the trucks | Year 2
- @a3 The manager's work | Year 2
- @ok (hl@ok) Taking the customers' cash | December
[right]
answers
- @x1 A plan, approved by the board... ;; Only an intention
- @x2 Overhaul costs... ;; Polar can still avoid them
- @x3 A manager's Year 2 salary... ;; Not earned yet
- @ok Cash received in December...
```

Ask the same thing about all four. What's happened by December 31? The first one is like the plant that opened this video, on the day the plan was approved. [x1] The board said yes, [a1] but nobody's told the workers, and nobody's canceled a contract. So it's only an intention, and Polar owes nothing. [x2] Polar expects to overhaul its trucks, [a2] but that work is in Year 2. It could sell the trucks instead, and never pay for it. [x3] The manager has signed a contract, [a3] but the salary is for work in Year 2, and none of it's been done. [ok] That leaves the cash. Customers paid in December, and they don't have their scooters yet. Polar has to deliver them, or give the money back. So it has a liability on December 31, and it's called unearned revenue.

## Where to go next (outro)

So don't look for the day the board voted. Look for the day each cost was incurred. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that includes a plant closure. [next] In the next video, a company has to take something apart years from now, and it puts the cost on the books today. [date] See you there.
