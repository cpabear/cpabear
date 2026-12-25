---
number: 13.1
title: Accounting changes: // prospective or retrospective?
subtitle: Which years change, and by how much
bear: hourglass
links: Accounting Changes and Error Corrections: the chapter, practice questions, and simulations
question: MCQ-FAR-00614
---

## Two changes on the same day (hook)

```screen
# January 1, Year 3: Grizzly Inc. changes its mind twice
cards
- @one :truck: Its trucks ;; They will last 8 years, not 10
- @two :package: Its inventory ;; From FIFO to weighted average
big @q Which one makes Grizzly restate Year 2?
list plain
- @ans! [g:Only the inventory]
```

On the first day of Year 3, Grizzly Inc. makes two changes. [one] It decides that its trucks will last 8 years, not 10. [two] And it switches its inventory from FIFO to weighted average. Both of them change its profit. [q] But only one of them makes Grizzly go back, and restate the Year 2 numbers it already published. Which one? [ans] The inventory. The trucks leave Year 2 exactly as it was. [title] In this video, you'll learn which changes go forward and which ones go back, and how to get the number for each.

## Forward or back (ways)

```screen
# Some changes go forward, and some go back
timeline 0..5 pad=60
- @pro span row=2 gray 2..5 Prospective
- @retro span row=1 green 0..5 Retrospective
- 0.5 Year 1
- 1.5 Year 2
- 2.5 Year 3 ;; The change
- 3.5 Year 4
- 4.5 Year 5
buckets
- @new Something new was learned ;; The old numbers were not wrong
  - @new+2 **Go forward**
- @rule A different method was chosen ;; The years have to match
  - @rule+2 **Go back**
```

There are only two directions. [pro] Prospective means from here on. The change touches this year and the years after it, and nothing before. [retro] Retrospective means that you treat the new way as if you'd always used it, so the earlier years change too. How do you know which one? Ask what happened. [new] If the company learned something new, the old numbers weren't wrong. They used the best information at the time. So leave them alone, and go forward. [rule] If the company picked a different accounting method, readers can't compare this year with last year until both use the same one. So go back.

## A change in estimate (estimate)

```screen
# A new estimate starts from today's book value
[left 54]
chart h=600 x=0..10 y=0..150000:50000 $ xt="0 0, 2 2, 4 4, 6 6, 8 8, 10 10 years" right=80
- @old line dark 0,150000 2,120000
- @plan line gray dash=1 2,120000 10,0 at=5.9,84000 ;; Old plan
- @line line green 2,120000 8,0 at=1.2,42000 ;; New plan
[right]
table
- @old Cost | $150,000
- @dep Two years at $15,000 | (30,000)
- @bv (total) Book value | $120,000
- @left Years left | ÷ 6
- @ans (total) A year from now on | $20,000
```

Start with the trucks. [old] Grizzly bought them for $150,000, with a 10-year life and no salvage value. [dep] It depreciated them for two years, at $15,000 a year. [bv] So on the first day of Year 3, the book value is $120,000. Nobody made a mistake. A useful life is an estimate, and when an estimate changes, you go forward. [plan] The old plan was to spread that over eight more years. [left] But now the trucks will last 8 years in total, and two of them are gone. That leaves six. [ans] $120,000 over 6 years is $20,000 a year. [line] The line gets steeper from here, and nothing behind it moves. Two slips to avoid. Don't start again from the cost. And don't divide by the new total life. Use what's left, over the years that are left.

## The depreciation method (method)

```screen
# A new depreciation method goes forward too
columns h=370 $ max=40000
- @d1 gray Year 1 | 40000
- @d2 gray Year 2 | 24000
- @s3 green Year 3 | 12000
- @s3+0.3 green Year 4 | 12000
- @s3+0.6 green Year 5 | 12000
eq @bv $36,000 of book value | @s3 ÷ 3 years left **= $12,000**
text @name A change in estimate **effected by a change in principle**
```

Here's the one the exam loves. Grizzly also has a machine. It cost $100,000, with a five-year life and no salvage value, and Grizzly used double-declining balance, at 40% a year. [d1] That's $40,000 in Year 1, [d2] and $24,000 in Year 2, [bv] which leaves $36,000. Now it switches to straight-line. That's a new method, so it sounds like it should go back. It doesn't. The reason for the switch is a new view of how the machine gets used up, and that's an estimate. [s3] So take the $36,000 that's left, and spread it over the three years that are left. $12,000 a year. [name] The official name is a mouthful: a change in estimate, effected by a change in principle. It goes forward, like any estimate. But because a method changed, Grizzly has to explain why the new one is preferable.

## A change in principle (principle)

```screen
# A new principle goes back
timeline 0..3 pad=60
- @y1 span gray 0..1 Not presented
- @y2 span green 1..2 Restated
- @y3 span gray 2..3 New method
- 0.5 Year 1
- 1.5 Year 2
- 2.5 Year 3
table Inventory under weighted average | Where the difference goes
- @e1 $20,000 lower at the end of Year 1 | @e1w Opening retained earnings
- @e2 Another $10,000 lower at the end of Year 2 | @e2w Year 2 cost of goods sold
--- @net
# The adjustment is net of tax
stack max=20000 All the years before Year 2: $20,000
- @tax gray 5000 $5,000 ;; Tax, at 25%
- @re green 15000 $15,000 ;; Comes out of retained earnings
statement Retained earnings at January 1, Year 2
- @s1 As previously reported | $400,000
- @s2 Change in inventory method, net of tax | (15,000)
- @s3 (double) As restated | $385,000
text @date Use the start of the earliest year shown, not the day of the change
```

Now the inventory. [y3] In Year 3, Grizzly uses weighted average. FIFO to weighted average is a change in accounting principle, from one accepted method to another. A company can do it by choice only if the new one is preferable. And it goes back. [y2] Grizzly's report shows Year 2 beside Year 3, so Year 2 has to be restated. [y1] Year 1 isn't in the report at all, but it still counts. [e1] At the end of Year 1, inventory would've been $20,000 lower under the new method. [e1w] There's no Year 1 income statement to fix, so that goes into retained earnings on the first day of Year 2. [e2] By the end of Year 2, the difference had grown by another $10,000. [e2w] That part belongs to Year 2, so it goes into Year 2's cost of goods sold. [net] And take out the tax. [tax] At 25%, $5,000 of the $20,000 is tax. [re] The other $15,000 comes out of retained earnings. [s1] If Grizzly had reported $400,000, [s2] it subtracts the $15,000, [s3] and starts Year 2 at $385,000. [date] Look at that date. The adjustment goes at the start of the earliest year in the report, not on the day of the change. The exam likes to give you both numbers.

## When you can't go back (limits)

```screen
# If the old numbers cannot be found
flow
- @q1 Can each past year be worked out? | @a1 Yes > Restate every year // in the report
- @q2 Can the total effect be worked out? | @a2 Yes > Adjust opening // balances only
- @fwd (end) Go forward only ;; @lifo The usual case: a change to LIFO
--- @bonus
# A bonus based on old profit stays where it is
buckets
- @direct Direct effects ;; Inventory, cost of goods sold, and tax
  - @direct+1 **Restated**
- @indirect Indirect effects ;; Profit-sharing and royalties
  - @year **In the year of the change**
```

What if a company can't go back? Cost and trouble aren't an excuse. It has to be impracticable, even after every reasonable effort. [q1] If it can work out each past year, [a1] it restates them all. [q2] If it can't do that, but it knows the total effect up to some date, [a2] it adjusts the balance sheet at that date, and leaves the earlier years alone. [fwd] And if it can't find even that, it goes forward only. [lifo] The case to remember is a change to LIFO. The old layers usually can't be rebuilt, so the beginning inventory of that year becomes the first layer. But notice, that's a change to LIFO. A change from LIFO goes back like any other. [bonus] One more limit. [direct] Going back covers the direct effects: the inventory, its cost of goods sold, and the tax on them. [indirect] But say that Grizzly pays a bonus based on its profit. The new method would've changed the profit, so it would've changed the bonus, too. That's an indirect effect, [year] and it's never restated. It belongs in the year of the change.

## A different reporting entity (entity)

```screen
# Is it a different reporting entity?
table What happened | A change in entity?
- @a Consolidated statements replace individual ones | @ay **Yes**, so go back
- @b Different subsidiaries are now in the group | @by **Yes**, so go back
- @c It buys a new subsidiary | @cn **No**, from that day on
- @d Its stake in a company grows to 25% | @dn **No**, from that day on
```

There's one more kind of change that goes back: a change in the reporting entity. That's when the statements cover a different group of companies than before. [a] Say that consolidated statements replace the individual ones. [ay] Restate every year in the report, as if it had always been that group. [b] The same goes [by] if the list of subsidiaries in the group changes. But two things only look like it. [c] Buying a company isn't a change in entity. [cn] Its results come in from the day of the purchase. [d] And if a stake grows until the equity method applies, [dn] that starts on that day, too. In both of those, nothing earlier is restated.

## Say it first (sort)

```screen
# Forward or back?
table The change | Direction
- @s1 A truck's salvage value | @m1! **Forward**
- @s2 FIFO to LIFO | @m2! **Forward**
- @s3 LIFO to FIFO | @m3! **Back**
- @s4 Straight-line to double-declining balance | @m4! **Forward**
- @s5 Cash basis to accrual basis | @m5! **Back, as an error**
```

Your turn to sort them. Say forward or back before I do. [s1] A truck's salvage value goes down. [pause 1.5] [m1] Forward. It's an estimate. [s2] FIFO to LIFO. [pause 1.5] [m2] Forward. That's the exception. [s3] LIFO to FIFO. [pause 1.5] [m3] Back. [s4] Straight-line depreciation to double-declining balance. [pause 1.5] [m4] Forward, like any new depreciation method. [s5] And the cash basis to the accrual basis. [pause 1.5] [m5] Back, but not as a change in principle. The cash basis isn't GAAP, so the old statements were wrong. That's an error, and errors get the next video.

## The whole thing on one screen (recap)

```screen
# Which way does it go?
recap
- @r1 Estimate | @r1b Forward
- @r2 Depreciation method | @r2b Forward, and say why it is preferable
- @r3 Accounting principle | @r3b Back, except a change to LIFO
- @r4 Reporting entity | @r4b Back
```

Here it is on one screen. [r1] A change in estimate [r1b] goes forward: what's left, over the years that are left. [r2] A change in depreciation method [r2b] goes forward too, with a reason why the new one is preferable. [r3] A change in principle [r3b] goes back, net of tax, to the start of the earliest year in the report, unless it's a change to LIFO. [r4] And a change in reporting entity [r4b] goes back.

## Your turn (question)

Now you try one from the book. Bear Co. makes four changes in the same year. Say forward or back for each of them, and see which one is left. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The equity method starts from that day on
[left 48]
table fit What Bear did | Direction
- @t1 New inventory method | Back
- @t2 Consolidated statements | Back
- @t3 Fixed an old error | Back
- (hl@t4) @t4 Raised its stake to 25% | **Forward**
[right]
answers
- @x1 Switching from FIFO ... ;; A change in principle
- @x2 Presenting consolidated ... ;; A change in reporting entity
- @x3 Correcting depreciation ... ;; An error, so restate
- @ok Adopting the equity method ...
```

Take them one at a time. [t1] [x1] FIFO to weighted average is a change in principle. It isn't a change to LIFO, so it goes back. [t2] [x2] Consolidated statements in place of individual ones? That's a change in reporting entity, and it goes back, too. [t3] [x3] Leaving out depreciation was an error. The Year 1 statements were wrong, so Bear has to restate them. [t4] And then there's the stake that grew to 25%. Bear is still the same reporting entity, and nothing it reported before was wrong. [ok] So it uses the equity method from the day it qualifies, and nothing earlier changes.

## Where to go next (outro)

That's accounting changes. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that has you classify a whole list of changes. [next] In the next video, the old statements really were wrong, and we'll trace a mistake through two years of income and equity. [date] See you there.
