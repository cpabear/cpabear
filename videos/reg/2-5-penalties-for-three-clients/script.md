---
number: 2.5
title: Simulation: // penalties for three clients
subtitle: Two exhibits, seven amounts, and a lot of dates
bear: laptop
strip: Holt | Ferro | Vance
links: This simulation, more like it, and the chapter
---

## One line in an exhibit (hook)

```screen
# One line in this exhibit decides the penalty
[left 58]
doc Orrin Vance ;; From the examination report
- @a Tax on the return | $93,000
- @b Correct tax | $104,000
- (hl@c2) @c QBI deduction | Claimed
[right]
table The penalty |
- @m If you miss it | $0
- @s If you see it | More than $0
```

Orrin Vance filed on time. [a] His return showed $93,000 of tax. [b] The IRS looked at it, and the correct tax was $104,000. Does he owe a penalty? It comes down to [c] one short line in the exhibit. It says that he [c2] claimed the QBI deduction. [m] If you read past it, your answer is zero. [s] If you see it, there's a penalty, and you'll work out how much. A lot of simulations are like that. The math is easy, and the reading is where the points are. [title] Let's work the whole simulation, with three clients, and seven amounts to fill in.

## What is on the screen (view)

```screen
# Two exhibits, and one column to fill
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,156 ;; 1
- @open (until@cla) box 2008,228,940,1404 ;; 1
- @cla (until@colc) box 199,954,380,671 ;; 2
- @colc box 1339,954,490,671 ;; 3
[right]
list numbers
- @exh Exhibits ;; Records for two clients, and a report on the third
- @cla The clients ;; Three people, seven rows
- @colc Column C ;; Yours, and 0 is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is in our practice exam view. There's a link to it below the video. [exh] There are two exhibits along the top. [open] This is the first one, with the filing and payment records for two of the clients. The other is an examination report for the third. [cla] In the table, each row is one client, and one amount. [colc] Column C is yours. You enter whole numbers, and if an amount is zero, you enter the zero. An empty cell isn't a zero. It's just not answered.

## Sort the clients first (plan)

```screen
# Each client has a different problem
table Client | What went wrong | Which penalties
- @h Holt | Filed late, and paid late | @h2 Filing and paying
- @f Ferro | Had an extension, but paid late | @f2 Maybe paying
- @v Vance | On time, but the tax was wrong | @v2 Accuracy
text @agi Nobody's penalty uses ==@agi2 adjusted gross income==
```

Before you calculate anything, sort the clients. [h] Brennan Holt had no extension. He filed late, and he paid late, [h2] so he can have both of the penalties from video 2.3. [f] Nadia Ferro had an extension, and she filed inside it, so filing is fine. [f2] Paying might not be. [v] And Orrin Vance filed on time, but the tax was wrong. [v2] That's the accuracy penalty, from video 2.4. [agi] The exhibit also gives you adjusted gross income for two of them. [agi2] None of these penalties uses it. It's there to see if you know that.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. [go] Open it from the link below. [time] Take about 20 minutes, [no] and fill in all seven cells before you look at the answers. If you're not sure about one, put in your best guess and write down why. [stop] Stop the video here, and come back when you're done. [pause 8]

## What Holt had not paid (base)

```screen
strip 1
# On April 15, Holt still owed $30,000
stack max=62000 Holt's tax, $62,000
- @w gray 24000 $24,000 ;; Withheld
- @e gray 8000 $8,000 ;; Estimated
- @u green 30000 $30,000 ;; Unpaid
table Paid later |
- @p1 With the return, August 3 | $10,000
- @p2 The rest, October 20 | $20,000
```

Welcome back. Start with Holt, and find what he hadn't paid on April 15. His tax is $62,000. [w] Take off the $24,000 that was withheld, [e] and the $8,000 he sent in during the year. [u] That leaves $30,000. [p1] He also paid $10,000 with the return, [p2] and $20,000 in October. Don't take those off yet. They came after April 15, so they don't change what was unpaid that day. They only change what comes later.

## Holt paid late (holtpay)

```screen
strip 1
# The August payment makes the later months cheaper
columns h=320 $ bare lines=2
- @m1 Apr 15 // $150 | 150
- @m2 May 15 // $150 | 150
- @m3 Jun 15 // $150 | 150
- @m4 Jul 15 // $150 | 150
- @m5 green Aug 15 // $100 | 100
- @m6 green Sep 15 // $100 | 100
- @m7 green Oct 15 // $100 | 100
text @sum 4 × $150, plus 3 × $100 = ==@ans $900==
```

Now the penalty for paying late. It's half a percent of what's unpaid, for each month or part of a month. These are the months, by the day that each one starts. [m1] In the first one, all $30,000 is unpaid, so it's $150. [m2] The next month is the same, [m3] and the next. [m4] In the fourth, he files and pays $10,000. But he paid it in the middle of that month, so the month still counts on the full $30,000. [m5] From the fifth month, only $20,000 is left, and half a percent of that is $100. [m6] Another $100. [m7] And the last month starts on October 15. He pays everything five days later, and those five days are a whole month. [sum] So that's four months at $150, and three at $100. [ans] $900.

## Holt filed late (holtfile)

```screen
strip done 1 @fin $6,300
# Filing late stops when the return comes in
table  | Amount
- @m April 15 to August 3 | 4 months
- @g 5% × 4 × $30,000 | $6,000
- @l Less the paying penalty for the same 4 months | (600)
- (total) @a Failure-to-file penalty | ==@fin $5,400==
text @min The minimum is only $535, so it does not matter here
```

Next, filing late. The paying penalty went on until October, but this one stops on August 3, because that's when the return came in. [m] April 15 to August 3 is three months and 19 days, so four months. [g] 5%, times four, times $30,000 is $6,000. The $10,000 he paid with the return doesn't lower it, because it wasn't there on April 15. [l] Now take off the paying penalty, but only for the same four months. That's $600, not the whole $900. [a] So the answer is [fin] $5,400. [min] The report also mentions a minimum of $535. It only matters when the penalty is smaller than that, so you can leave it alone.

## Ferro filed on time (ferrofile)

```screen
strip 2
# Ferro was never late to file
timeline 0..6 pad=80
- @d 0 April 15 ;; The usual date
- @s span green 0..6 Extension to file
- @f 4.6^ September 2 ;; She files
- @o 6 October 15 ;; The new date
table tight Ferro |
- @z Failure-to-file penalty | @za! **$0**
```

On to Nadia Ferro. [d] She filed Form 4868 a few days before April 15, [s] and that gave her six more months, [o] until October 15. [f] She filed on September 2. [z] So the penalty for filing late [za] is zero, and you type in the zero. It's a free point, if you don't let September scare you.

## But Ferro paid late (ferropay)

```screen
strip done 2 @fin $250
# She missed the 90% test by $2,000
stack max=80000 Ferro's tax, $80,000
- @p gray 70000 $70,000 ;; Paid by April 15: 87.5%
- @u green 10000 $10,000 ;; Unpaid
- (mark) @n 72000 90%
table tight Ferro |
- @m April 15 to September 2 | 5 months
- (total) @c 0.5% × 5 × $10,000 | ==@fin $250==
```

Paying is a different story. An extension to file doesn't move the date to pay. There's one way out, and it's the 90% rule. [n] 90% of $80,000 is $72,000. [p] She had $52,000 withheld, and paid $18,000 more, so $70,000. That's 87.5%. She's $2,000 short, so the rule doesn't help. [u] The unpaid part is $10,000. [m] From April 15 to September 2 is four months and 18 days, so five months. [c] Half a percent, times five, times $10,000 [fin] is $250. See how small that is? Holt owed three times as much, but his total is $6,300. Most of the difference is that he also filed late.

## What counts against Vance (under)

```screen
strip 3
# The disclosed item stays out of it
stack max=11000 Vance's tax was $11,000 too low
- @h green 8400 $8,400 ;; Home office, not disclosed
- @s (hatch) 2600 $2,600 ;; Settlement, on Form 8275
table tight Vance |
- @a Understatement that counts | @ans! **$8,400**
```

Last one. Orrin Vance's return was $11,000 too low, and the IRS made two changes. [h] $8,400 of the tax comes from a home office deduction. It had no substantial authority, and he didn't disclose it, so it counts. [s] The other $2,600 comes from a lawsuit settlement. The report says that it had a reasonable basis, and that he put it on Form 8275. That's the gap from video 2.1, where disclosure works. So he still owes the tax on it, but it stays out of the penalty. [a] What counts is [ans] $8,400.

## The line in the exhibit (thresh)

```screen
strip 3
# With the QBI deduction, the line drops to 5%
table What Vance has to exceed |
- @ten ~~@tenx 10% × $104,000 = $10,400~~ |
- @five 5% × $104,000 | $5,200
- @min Or $5,000 | 5,000
- (total) @g The greater | $5,200
--- @pen
strip done 3 @fin $1,680
# Over the line, the 20% applies to all of it
stack max=8400 What counts, $8,400
- @all green 8400
- (mark) @ln 5200 $5,200
table tight Vance |
- @over ~~@overx 20% × $3,200 = $640~~ |
- (total) @p 20% × $8,400 | ==@fin $1,680==
```

Now, is $8,400 large enough? [ten] The usual test is 10% of the correct tax. That's $10,400, and $8,400 is below it, so there'd be no penalty. But he claimed the QBI deduction, [tenx] so 10% is the wrong number. [five] It's 5%, which is $5,200. [min] Compare that with $5,000, [g] and use the greater one, so $5,200 goes in the cell. Use the correct tax for this, not the tax on the return. [pen] And there's one last trap. [all] He's at $8,400, [ln] and the line is at $5,200. [over] The penalty isn't on the $3,200 [overx] above the line. [p] It's 20% of all $8,400, [fin] and that's $1,680.

## All seven cells (total)

```screen
strip done 3 $1,680
# All seven amounts
table Holt and Ferro | Paying late | Filing late
- @a Holt | $900 | @b $5,400
- @c Ferro | @d $250 | @c2 $0
table Vance | What counts | The line | Penalty
- @v Accuracy | @e $8,400 | @f $5,200 | @g $1,680
```

Here are all seven. [a] Holt, $900 for paying late, [b] and $5,400 for filing late. [c] Ferro, [c2] zero for filing late, [d] and $250 for paying late. [v] And for Vance, [e] $8,400 that counts, [f] $5,200 that it has to beat, [g] and a penalty of $1,680. If you missed one, find out if it was the math or the reading. They're different problems, and you fix them in different ways.

## The habits to keep (recap)

```screen
# Five habits for a page full of dates
recap
- @r1 Sort before you calculate | @r1b Filing, paying, or accuracy
- @r2 Start from the due date | @r2b What was unpaid that day
- @r3 Round months up | @r3b Even for five days
- @r4 Check what was disclosed | @r4b It may stay out
- @r5 Look for the QBI deduction | @r5b 5%, not 10%
```

So here's what to take with you. [r1] Sort the clients before you calculate, [r1b] into filing, paying, or accuracy. [r2] Start from the due date, [r2b] and what was unpaid that day. [r3] Round the months up, [r3b] even for five days. [r4] Check what was disclosed, [r4b] because it may stay out of the penalty. [r5] And look for the QBI deduction, [r5b] because it changes 10% to 5%.

## Where to go next (outro)

That's one whole simulation, with three clients. [links] It's free on cpabear.com, and so are more simulations on these penalties, and the chapter behind them. [next] In the next video, a regulation says one thing, a court says another, and the client wants to know who's right. We'll look at which authority wins. [date] See you there.
