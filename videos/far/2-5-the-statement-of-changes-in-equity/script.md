---
number: 2.5
title: The statement of changes in equity
subtitle: One grid, filled in a row at a time
bear: knitting
question: MCQ-FAR-01065
links: Statement of Changes in Stockholders' Equity: the chapter, practice questions, and a simulation
---

## More than it earned (hook)

```screen
# Grizzly's equity grew by more than it earned
[left 54]
columns h=520 max=1500 $
- (legend) gray Total equity, in thousands
- @a January 1 | 1000
- @b December 31 | 1277
[right]
table |
- @grow Equity went up by | $277,000
- @ni Net income | 200,000
- @gap (total) @gap The rest | @gap [g:$77,000]
```

Grizzly Inc. makes fishing rods. [a] It started the year with $1,000,000 of equity, [b] and finished with $1,277,000. [grow] That's $277,000 more. [ni] But its net income was only $200,000. [gap] So where did the other $77,000 come from? Net income is just one of the things that move equity. [title] In this video, we'll build the statement that shows all of them, one row at a time, and then use it to catch mistakes.

## The grid (grid)

```screen
# It explains how equity got from one date to the next
timeline 0..2 pad=300
- @one 0 January 1 ;; Balance sheet: // $1,000,000 of equity
- @two 2 December 31 ;; Balance sheet: // $1,277,000 of equity
- @mid span green 0..2 Statement of changes in stockholders' equity
list
- @each GAAP wants the changes in **each part** of equity
- @sh It wants the change in **shares**, too
- @re A statement of retained earnings alone is not enough
--- @grid
# Columns are the parts, and rows are the events
table tight January 1 | Common | APIC | Retained | AOCI | Treasury | Total
- @openrow As reported | @cs 90 | 490 | 400 | 20 | @ts 0 | @k 1,000
- [q:Correction] | | | | | |
- [q:As restated] | | | | | |
small @k In thousands of dollars
```

A balance sheet shows equity on one day. [one] There's one at the start of the year, [two] and one at the end. [mid] This statement fills in what happened in between. [each] If a company presents a balance sheet and an income statement, GAAP requires it to show the changes in each separate part of equity, [sh] and in the number of shares outstanding. [re] So retained earnings alone won't do. [grid] That's why the statement is a grid. Each column is a part of equity, and each row is something that happened. [openrow] The first row comes from last year's balance sheet. [cs] Grizzly has 90,000 shares of common stock, at $1 par, [ts] and no treasury stock yet. [k] Everything is in thousands.

## An old mistake (fix)

```screen
# An old error changes the opening balance
stack max=40000 Depreciation that Grizzly left out last year: $40,000
- @before green 30000 $30,000 ;; Comes out of retained earnings
- @tax gray 10000 $10,000 ;; Tax, at 25%
note @not Not this year's expense ;; It belongs to last year, so it skips this year's income statement.
--- @row
# So the statement restates January 1
table tight January 1 | Common | APIC | Retained | AOCI | Treasury | Total
- As reported | 90 | 490 | 400 | 20 | 0 | 1,000
- @row Correction |  |  | (30) |  |  | (30)
- @rest (total) As restated | 90 | 490 | @rre 370 | 20 | 0 | @rtot 970
small In thousands of dollars
```

Before the year even starts, there's something to fix. Last year, Grizzly forgot to record $40,000 of depreciation. [not] It's tempting to just record it now, but it isn't this year's expense. It belongs to last year, and last year's net income is already sitting in retained earnings. [before] So the correction goes straight there, net of tax. That's $30,000, [tax] after 25% for tax. [row] On the grid, it's a row of its own, in the retained earnings column. [rest] Then you draw a line, and show the balances again, as restated. [rre] Retained earnings really started the year at $370,000, [rtot] and total equity at $970,000.

## What the company earned (earn)

```screen
# Two kinds of income, two columns
table tight In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- January 1, as restated | 90 | 490 | 370 | 20 | 0 | 970
- @ni Net income |  |  | 200 |  |  | @nit 200
- @oci Other comprehensive income |  |  |  | 15 |  | @ocit 15
- [q:Common stock issued] | | | | | |
- [q:Treasury stock purchased] | | | | | |
- [q:Cash dividends declared] | | | | | |
- [q:5% stock dividend] | | | | | |
- [q:December 31] | | | | | |
```

Next, the income. [ni] Net income of $200,000 goes in the retained earnings column, [nit] and in the total. [oci] Grizzly also had $15,000 of other comprehensive income, net of tax, from a bond that went up. That goes in the AOCI column. [ocit] It never goes in retained earnings. If a draft has only one row for income, check that OCI hasn't been left out.

## Dealing with stockholders (own)

```screen
# New shares split into par and APIC
stack max=20 Each new share, sold at $16
- @par green 1 $1 ;; Par
- @apic gray 15 $15 ;; APIC
eq @all 12,000 shares: $12,000 of par | @all2 and $180,000 of APIC
stack max=20 Each old share, bought back at $20
- @buy gray 20 $20 ;; Treasury stock, at cost
--- @rows
# One row adds to equity, and one takes away
table tight In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- January 1, as restated | 90 | 490 | 370 | 20 | 0 | 970
- Net income |  |  | 200 |  |  | 200
- Other comprehensive income |  |  |  | 15 |  | 15
- @rows Common stock issued | 12 | 180 |  |  |  | @isst 192
- @tre Treasury stock purchased |  |  |  |  | (40) | @tret (40)
- [q:Cash dividends declared] | | | | | |
- [q:5% stock dividend] | | | | | |
- [q:December 31] | | | | | |
```

Now the stockholders. In March, Grizzly issues 12,000 new shares at $16 each. [par] $1 of that is par, [apic] and the other $15 is APIC. [all] So $12,000 goes to common stock, [all2] and $180,000 to APIC. [buy] In June, it buys back 2,000 shares at $20. That's $40,000 of treasury stock, at what it paid. [rows] On the grid, the new shares fill two columns in one row, [isst] and add $192,000 to the total. [tre] Treasury stock has a column of its own, and it's a negative one. [tret] Equity goes down by $40,000. The 2,000 shares are still issued, so the common stock column doesn't move.

## Two kinds of dividends (div)

```screen
# The date that counts is the declaration
timeline 0..10
- @dec 2 December 10 ;; Declares a $60,000 // cash dividend
- @paid 5 ^ December 28 ;; Pays $45,000
- @ye 5.5 December 31 ;; Still owes $15,000
- @jan 8 ^ January 15 ;; Pays the rest
table What a dividend reduces | Retained earnings | Cash
- @dec When it is declared | **$60,000** |
- @paid When it is paid | | $45,000, then $15,000
--- @stock
# A stock dividend moves equity, and adds none
[left 50]
tacct Retained earnings
- @s1 left Dividend | 100,000
[right]
tacct Common stock and APIC
- @s2 right Common stock | 5,000
- @s3 right APIC | 95,000
[full]
eq @calc 5,000 shares × $20 = $100,000 | @zero moved, and total equity changes by [g:**$0**]
--- @rows
# The stock dividend row adds up to zero
table tight In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- January 1, as restated | 90 | 490 | 370 | 20 | 0 | 970
- Net income |  |  | 200 |  |  | 200
- Other comprehensive income |  |  |  | 15 |  | 15
- Common stock issued | 12 | 180 |  |  |  | 192
- Treasury stock purchased |  |  |  |  | (40) | (40)
- @rows Cash dividends declared |  |  | (60) |  |  | @casht (60)
- @sd 5% stock dividend | 5 | 95 | (100) |  |  | @sdt 0
- [q:December 31] | | | | | |
```

Two dividends are left, and this is where most of the mistakes happen. [dec] In December, Grizzly declares a cash dividend of $60,000. [paid] It pays $45,000 before year-end, [ye] and still owes $15,000 on December 31. [jan] So how much comes out of equity? All $60,000. Retained earnings goes down when a dividend is declared. The payment only settles what the company owes. [stock] Then there's the stock dividend. Grizzly has 100,000 shares outstanding, and it gives its stockholders 5% more. [calc] That's 5,000 shares. A small stock dividend like this is recorded at fair value, $20 a share, so it comes to $100,000. [s1] It leaves retained earnings, [s2] and goes into common stock at par, [s3] with the rest in APIC. [zero] Total equity doesn't change at all. [rows] So on the grid, the cash dividend is minus $60,000 in retained earnings, [casht] and in the total. [sd] The stock dividend touches three columns, [sdt] but its total is zero.

## Check it both ways (check)

```screen
# Add down, then add across
table tight In thousands | Common | APIC | Retained | AOCI | Treasury | Total
- January 1, as restated | 90 | 490 | 370 | 20 | 0 | 970
- Net income |  |  | 200 |  |  | 200
- Other comprehensive income |  |  |  | 15 |  | 15
- Common stock issued | 12 | 180 |  |  |  | 192
- Treasury stock purchased |  |  |  |  | (40) | (40)
- Cash dividends declared |  |  | (60) |  |  | (60)
- 5% stock dividend | 5 | 95 | (100) |  |  | 0
- @down (double) December 31 | 107 | 765 | 410 | 35 | (40) | @tot 1,277
--- @ans
# Now the $277,000 has an explanation
bridge h=470 min=600 max=1450 $
- @ans (start) Jan. 1 | 1000
- @b1 dark Old error | -30
- @b2 gray Net income | +200
- @b3 gray OCI | +15
- @b4 gray Stock issued | +192
- @b5 dark Treasury stock | -40
- @b6 dark Cash dividends | -60
- @b7 (total) Dec. 31 | 1277
small @ans In thousands of dollars. The bars start at $600.
```

Now add it up. [down] Go down each column from the restated balance. Those are the numbers that go in the equity section of the balance sheet. Then check the corner. [tot] Add the last row across, and you get $1,277,000. Add the total column down, and you should get the same. If you don't, some row is wrong. [ans] And here's the answer to the question we started with. [b1] The old error took away $30,000. [b2] Net income added $200,000, [b3] and OCI added $15,000. [b4] New stock brought in $192,000. [b5] Treasury stock [b6] and cash dividends took some of that back out. [b7] And that's how you get to $1,277,000. The stock dividend isn't even in the picture.

## The other statements (ties)

```screen
# Every column ties to another statement
table On this statement | Has to agree with
- @t1 Net income | Income statement
- @t2 OCI | Statement of comprehensive income
- @t3 Ending balances | Balance sheet
- @t4 Cash from and to stockholders | Cash flows, ==@t4b financing section==
--- @shares
# The shares have to reconcile, too
bridge h=370 max=120000 min=60000
- @shares (start) January 1 | 90000
- @h1 gray Issued | +12000
- @h2 dark Bought back | -2000
- @h3 gray 5% stock dividend | +5000
- @h4 (total) Outstanding | 105000
eq @iss 105,000 outstanding + 2,000 in treasury | @iss2 = **107,000 issued**
text @split A stock split changes the shares, but no dollars
```

This statement touches all the others, so it's good at catching errors. [t1] Net income has to match the income statement. [t2] OCI has to match the statement of comprehensive income. [t3] The ending balances have to match the balance sheet. [t4] And cash from stock, treasury stock, and dividends paid shows up in the [t4b] financing section of the cash flow statement. There, the dividend is only the $45,000 that was paid. [shares] The last piece is the shares. [h1] Start with 90,000, add the 12,000 issued, [h2] and take off the 2,000 bought back. That's the 100,000 that got the stock dividend, because treasury shares don't get one. [h3] Add 5,000 for that, [h4] and there are 105,000 shares outstanding. [iss] Put the treasury shares back, [iss2] and 107,000 are issued. At $1 par, that's the $107,000 of common stock on the grid. [split] And a stock split? It changes the shares, but no dollars at all.

## The whole thing on one screen (recap)

```screen
# What each event does to total equity
recap
- @r1 Net income and OCI | @r1b Up, in two different columns
- @r2 Stock issued | @r2b Up: par, then APIC
- @r3 Treasury stock purchased | @r3b Down, at cost
- @r4 Cash dividends | @r4b Down, when declared
- @r5 Stock dividends and splits | @r5b No change in the total
- @r6 Old errors | @r6b Opening balance, net of tax
```

Here it is on one screen. [r1] Net income and OCI raise equity, [r1b] in two different columns. [r2] Issuing stock raises it: [r2b] par first, then APIC. [r3] Treasury stock [r3b] brings it down, at cost. [r4] So do cash dividends, [r4b] on the day they're declared. [r5] Stock dividends and splits [r5b] don't change the total. [r6] And an old error [r6b] changes the opening balance, net of tax.

## Your turn (question)

Now you try one. This question is from the book, and there's nothing to add up. Bear Co. does four things in Year 2, and only one of them brings total equity down. Picture a row on the grid for each one, and look at the total. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Four rows, and one with a total
table tight Bear Co., Year 2 | Common and APIC | Retained | Total
- @g1 40% stock dividend | @g1b Up | @g1b Down | @g1c 0
- @g2 Three-for-one split | @g2b 0 | @g2b 0 | @g2b 0
- @g3 Pays a Year 1 dividend | @g3b 0 | @g3b 0 | @g3b 0
- @g4 Declares a dividend of land | @g4b 0 | @g4b Down | @g4c **Down**
--- @ans
# Bear: the property dividend
answers
- @w1 Declaring a 40% stock dividend ;; Only moves amounts within equity
- @w2 Splitting the common stock three for one ;; More shares, and no dollars
- @w3 Paying a cash dividend declared in Year 1 ;; Equity went down in Year 1
- @ok Declaring a property dividend of land ;; Bear now owes the land
```

Let's fill in a row for each one. [g1] The stock dividend is 40% this time. One that large is recorded at par, not at fair value, but it still just moves an amount [g1b] out of retained earnings and into common stock, [g1c] so the total is zero. [g2] The split changes the number of shares, [g2b] and nothing else. [g3] The cash dividend was declared in Year 1, so that's when it came out of equity. [g3b] Paying it in Year 2 only settles a liability. [g4] That leaves the land. Bear will give it to its stockholders instead of cash, and that's called a property dividend. [g4b] It still comes out of retained earnings on the day it's declared, [g4c] so the total goes down. [ans] Here are the choices. [w1] The stock dividend is a trap if you only look at retained earnings. That goes down, but total equity doesn't. [w2] The split changes the shares and the par, not the dollars. [w3] Paying the cash dividend is the right idea in the wrong year. [ok] And declaring the property dividend is the answer. Cash or land, the date that counts is the declaration.

## Where to go next (outro)

That's the statement of changes in equity. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this exact skill. [next] In the next video, we'll start on the statement of cash flows, with one question for every dollar: operating, investing, or financing? [date] See you there.
