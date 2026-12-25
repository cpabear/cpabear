---
number: 13.2
title: The governmental funds' // two statements
subtitle: One town, one year, and four funds
bear: books
question: MCQ-BAR-00856
---

## Up by $2 million? (hook)

```screen
# How can both of these be true?
[left 50]
image fire-station 4:3 ;; A half-built fire station on a harbor street, two workers setting a roof beam, with an old red fire truck parked beside the fence
[right]
table Polar Harbor's year | Millions
- @b Spent beyond its revenues | $4.2
- @a Fund balances went up | $2.0
```

Here are two lines from Polar Harbor's annual report. [b] Its governmental funds spent $4.2 million more than they brought in. [a] And in the same year, their fund balances went up by $2 million. Both lines are right, and they're on the same page. So where did the money come from? [title] In this video, we'll take one year of the town's transactions, drop each one into its fund, and find out.

## Four funds, and the easy ones first (funds)

```screen
# Drop each transaction into its fund
svg h=330
<icon name="landmark" x="28" y="0" size="56" data-at="g"  />
<text x="0" y="112" font-weight="500" data-at="g" data-fx="fade">General</text>
<path d="M0 138H330" stroke="var(--text)" stroke-width="3" />
<text x="0" y="196" data-at="tax" data-fx="fade">Taxes</text><text x="330" y="196" text-anchor="end" data-at="tax" data-fx="fade">$13.5</text>
<text x="0" y="252" data-at="svc" data-fx="fade">Services</text><text x="330" y="252" text-anchor="end" data-at="svc" data-fx="fade">(11.6)</text>
<icon name="receipt" x="478" y="0" size="56" data-at="d"  />
<text x="450" y="112" font-weight="500" data-at="d" data-fx="fade">Debt service</text>
<path d="M450 138H780" stroke="var(--text)" stroke-width="3" />
<icon name="construction" x="928" y="0" size="56" data-at="c"  />
<text x="900" y="112" font-weight="500" data-at="c" data-fx="fade">Fire station</text>
<path d="M900 138H1230" stroke="var(--text)" stroke-width="3" />
<icon name="book-open" x="1378" y="0" size="56" data-at="l"  />
<text x="1350" y="112" font-weight="500" data-at="l" data-fx="fade">Library</text>
<path d="M1350 138H1680" stroke="var(--text)" stroke-width="3" />
<text x="1350" y="196" data-at="gr" data-fx="fade">State grant</text><text x="1680" y="196" text-anchor="end" data-at="gr" data-fx="fade">$0.9</text>
<text x="1350" y="252" data-at="pr" data-fx="fade">Programs</text><text x="1680" y="252" text-anchor="end" data-at="pr" data-fx="fade">(0.8)</text>
small Polar Harbor, in millions
note @sixty Taxes ;; Collected in the year, ==or within 60 days after it==
```

In FAR, you learned how to pick the fund. Polar Harbor has four governmental funds. [g] The general fund, which every government has. [d] A debt service fund, which pays the town's bonds. [c] A capital projects fund, for a new fire station. [l] And a library fund. That's a special revenue fund, because the state grant in it can only be spent on the library. There's a fifth type, the permanent fund, and this town doesn't have one. Now the easy transactions. [tax] The general fund took in $13.5 million of taxes. [sixty] That's what it collected during the year, or within 60 days after it. [svc] And it spent $11.6 million on police, streets, and everything else that it does from day to day. [gr] The library got a $900,000 grant, [pr] and spent $800,000 of it.

## The fire station (station)

```screen
# The bonds come in, and the building goes out
[left 58]
bridge h=440 $
- @b (start) Bonds, with premium | 6.2
- @cost Cost to sell them | -0.1
- @st Builder | -4.9
- @rest (total) Left to spend | 1.2
[right]
list plain
- @b1 Bonds and premium ;; Other financing source
- @cost2 Cost to sell them ;; Debt service expenditure
- @st1 Builder ;; Capital outlay expenditure
note @biz A building, and a debt? ;; @trap The fund shows neither one
```

Now the fire station. The town sold $6 million of bonds. [b] Buyers paid a little extra for them, a premium, so $6.2 million came in. [biz] A business would record cash and a debt. But a governmental fund only looks at money that it can spend soon, and this is money that it can spend. So fund balance goes up. It isn't revenue, though. Nobody paid a tax or a fee. [b1] It's called an other financing source. [cost] Selling the bonds cost $100,000, [cost2] and that's a debt service expenditure. [st] Then the builder's bills for the year came to $4.9 million. [st1] All of it is an expenditure, right now, called capital outlay. [trap] So the fund never shows a building or a bond, and there's nothing to depreciate. [rest] It just has $1.2 million left to finish the job.

## Paying the debt (due)

```screen
# Debt payments count when they are due
timeline 0..10 pad=170 w=340
- @old 2 March 1 ;; $1.2 million is due
- @new span green 3..6 Interest builds up
- @ye 6 June 30 ;; $60,000 so far
- @first 9 October 1 ;; First payment
[left 50]
note @f1 This year's expenditure ;; The $1.2 million that was due
[right]
note @f2 The $60,000 ;; Not in the fund until October 1
--- @two
# A loan the fund will soon repay is different
table | Fire station bonds | Tax note
- @w Borrowed | To build | To wait for taxes
- @h Paid back | Over 20 years | In four months
- @s In the fund | Other financing source | ==@liab A liability==
```

Next, paying the money back. [old] On March 1, the town owed $1.2 million on some older bonds: $800,000 of principal and $400,000 of interest. [f1] It was due this year, so it's an expenditure this year. [new] The new bonds were sold on April 1, and interest has been building up ever since. [ye] By June 30, it's $60,000. A business would record that. [first] But the first payment isn't due until October 1, [f2] so the fund doesn't show it yet. Debt service counts when it's due. [two] There's one more loan to watch for. [w] Every fall, the town runs short of cash while it waits for taxes, so it borrows from a bank, [h] and pays it back four months later. That's a tax anticipation note. The fund will repay it soon, with its own cash. [s] So it isn't an other financing source. [liab] It's a liability, right there in the fund.

## Add up the columns (sum)

```screen
# Now every column has a change
svg h=400
<icon name="landmark" x="28" y="0" size="56" />
<text x="0" y="112" font-weight="500">General</text>
<path d="M0 138H330" stroke="var(--text)" stroke-width="3" />
<text x="0" y="196">Taxes</text><text x="330" y="196" text-anchor="end">$13.5</text>
<text x="0" y="252">Services</text><text x="330" y="252" text-anchor="end">(11.6)</text>
<text x="0" y="308" data-at="t1" data-fx="fade">Transfer</text><text x="330" y="308" text-anchor="end" data-at="t1" data-fx="fade">(1.2)</text>
<path d="M0 334H330" class="gr" /><text x="0" y="386" font-weight="500" data-at="ch" data-fx="fade">Change</text><text x="330" y="386" text-anchor="end" font-weight="500" data-at="ch" data-fx="fade">$0.7</text>
<icon name="receipt" x="478" y="0" size="56" />
<text x="450" y="112" font-weight="500">Debt service</text>
<path d="M450 138H780" stroke="var(--text)" stroke-width="3" />
<text x="450" y="196" data-at="t1" data-fx="fade">Transfer</text><text x="780" y="196" text-anchor="end" data-at="t1" data-fx="fade">$1.2</text>
<text x="450" y="252" data-at="p" data-fx="fade">Principal</text><text x="780" y="252" text-anchor="end" data-at="p" data-fx="fade">(0.8)</text>
<text x="450" y="308" data-at="p" data-fx="fade">Interest</text><text x="780" y="308" text-anchor="end" data-at="p" data-fx="fade">(0.4)</text>
<path d="M450 334H780" class="gr" /><text x="450" y="386" font-weight="500" data-at="ch" data-fx="fade">Change</text><text x="780" y="386" text-anchor="end" font-weight="500" data-at="ch" data-fx="fade">$0</text>
<icon name="construction" x="928" y="0" size="56" />
<text x="900" y="112" font-weight="500">Fire station</text>
<path d="M900 138H1230" stroke="var(--text)" stroke-width="3" />
<text x="900" y="196" data-at="b" data-fx="fade">Bonds</text><text x="1230" y="196" text-anchor="end" data-at="b" data-fx="fade">$6.2</text>
<text x="900" y="252" data-at="b" data-fx="fade">Cost to sell</text><text x="1230" y="252" text-anchor="end" data-at="b" data-fx="fade">(0.1)</text>
<text x="900" y="308" data-at="b" data-fx="fade">Builder</text><text x="1230" y="308" text-anchor="end" data-at="b" data-fx="fade">(4.9)</text>
<path d="M900 334H1230" class="gr" /><text x="900" y="386" font-weight="500" data-at="ch" data-fx="fade">Change</text><text x="1230" y="386" text-anchor="end" font-weight="500" data-at="ch" data-fx="fade">$1.2</text>
<icon name="book-open" x="1378" y="0" size="56" />
<text x="1350" y="112" font-weight="500">Library</text>
<path d="M1350 138H1680" stroke="var(--text)" stroke-width="3" />
<text x="1350" y="196">State grant</text><text x="1680" y="196" text-anchor="end">$0.9</text>
<text x="1350" y="252">Programs</text><text x="1680" y="252" text-anchor="end">(0.8)</text>
<path d="M1350 334H1680" class="gr" /><text x="1350" y="386" font-weight="500" data-at="ch" data-fx="fade">Change</text><text x="1680" y="386" text-anchor="end" font-weight="500" data-at="ch" data-fx="fade">$0.1</text>
[full]
eq @rv $14.4 - $18.6 | @o **+ $6.2** | @tot **= $2.0**
small Revenues, less expenditures, plus the bonds, in millions
```

Let's finish the columns. [t1] The general fund sends $1.2 million to the debt service fund. It's a transfer out here, and a transfer in there. [p] Debt service pays the principal and the interest. [b] And the fire station has the three amounts that we just did. [ch] Add up each column, and you have its change in fund balance. So here's the answer to that puzzle. [rv] The town had $14.4 million of revenue, and $18.6 million of expenditures. That's $4.2 million short. [o] But the bonds brought in $6.2 million, [tot] so fund balances went up by $2 million. Nobody got richer. The town took out a loan, and hasn't spent all of it.

## Which funds get a column? (major)

```screen
# One number has to pass both parts
table Fire station spending, in millions | Its share | It needs
- @m1 $5.0 of $18.6 ;; All governmental funds | 27% | 10%
- @m2 $5.0 of $22.0 ;; With enterprise funds | 23% | 5%
note @gen The general fund is always major ;; @mgmt The town may also choose to show a fund as major
--- @yours
# Is the library fund major?
table In millions | Library | All governmental | With enterprise
- @a Assets | $1.0 | $7.1 | $40.0
- @r Revenues | 0.9 | 14.4 | 18.0
countdown
--- @back
# Each part is passed, but by a different number
table Library fund | Needs 10% | Needs 5%
- @a1 Assets | @a1 14%, yes | @a2 2.5%, no
- @r1 Revenues | @r1 6%, no | @r2 5%, yes
note @no Not major ;; ==@no2 The same number== has to pass both
```

On the real statement, only a major fund gets a column of its own. [gen] The general fund is always one. For the others, there's a size test. You take one number: assets, liabilities, revenues, or expenditures. Deferred outflows count with the assets, and deferred inflows with the liabilities. [m1] It has to be at least 10% of that number for all the governmental funds. The fire station's spending is 27%. [m2] And the same number has to be at least 5% for the governmental and enterprise funds together. That's 23%. So it's major. [mgmt] The town can also choose to show a fund as major, if it thinks that people care about it. [yours] Now you test one. This is the library fund, [a] with its assets [r] and its revenues. Its liabilities and expenditures are too small to pass. Is it major? [stop] Stop the video here, and work it out. [pause 8] [back] Let's see. [a1] Its assets are 14% of the governmental funds, so that passes, [a2] but only 2.5% with the enterprise funds, so that fails. [r1] Its revenues are 6%, which fails, [r2] and then 5%, which passes. [no] So it isn't major. It passed each part once, [no2] but never with the same number.

## The two statements (pages)

```screen
# The first statement has a fixed order
table tight In millions | General | Fire station | Other | Total
- @rev Revenues | $13.5 | | $0.9 | $14.4
- @cur Current services | (11.6) | | (0.8) | (12.4)
- @ds Debt service | | $(0.1) | (1.2) | (1.3)
- @cap Capital outlay | | (4.9) | | (4.9)
- (total) @ex Excess (deficiency) | 1.9 | (5.0) | (1.1) | (4.2)
- @bo Bonds and premium | | 6.2 | | 6.2
- @tr Transfers | (1.2) | | 1.2 | 0
- (total) @net Net change | $0.7 | $1.2 | $0.1 | $2.0
--- @bs
# The second one shows what can be spent
table tight In millions | General | Fire station | Other | Total
- @cash Cash | $3.4 | $1.9 | $1.3 | $6.6
- @rec Taxes receivable | 0.5 | | | 0.5
- @li Liabilities | (0.4) | (0.7) | (0.1) | (1.2)
- @di Deferred inflows | (0.2) | | | (0.2)
- (total) @fb Fund balances | $3.3 | $1.2 | $1.2 | $5.7
note @not Not here ;; The fire station, and the $6 million of bonds
```

Debt service isn't major either, so it joins the library in one column for the other funds. And now you can read the first statement, from top to bottom. [rev] Revenues. [cur] Then expenditures: day-to-day services, [ds] debt service, [cap] and capital outlay. [ex] Then the excess or deficiency. [bo] Only after that come the other financing sources, [tr] and the transfers, which add up to zero. [net] The last line is the net change. [bs] The other statement is the balance sheet. [cash] It has cash, [rec] and taxes that are on their way. [li] It takes off the bills, [di] and a deferred inflow, for the taxes that will come in too late to count. [fb] What's left is fund balance, $5.7 million. [not] And look at what's missing. There's no fire station here, and no $6 million of bonds.

## The rules to keep (recap)

```screen
# In a governmental fund
recap
- @k1 Buying or building something | @k1b Expenditure, all of it
- @k2 Long-term borrowing | @k2b Other financing source
- @k3 Short-term borrowing | @k3b Liability of the fund
- @k4 Principal and interest | @k4b Expenditure when due
- @k5 A major fund | @k5b Same number, 10% and 5%
```

Here's what to keep. [k1] When a fund buys or builds something, [k1b] it's an expenditure, all of it. [k2] When it borrows for the long term, [k2b] that's an other financing source. [k3] When it borrows for a few months, [k3b] that's a liability. [k4] Principal and interest [k4b] are expenditures when they're due. [k5] And a major fund [k5b] has to pass 10% and 5% with the same number.

## Police cars on a bank note (question)

Here's one from the book. The general fund borrows from a bank, and spends the cash on police cars. It wants two amounts, the expenditures and the other financing sources. Before you compute anything, look at how long the loan is, and at when the first payment is due. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Both amounts are $300,000
[left 54]
table General fund, Year 2 | Amount
- @c Police cars: expenditure | $300,000
- @n Note: other financing source | 300,000
- @p Principal due in Year 3 | 0
[right]
answers
- @ok $300,000; $300,000
- @x1 $0; $0 ;; That is government-wide
- @x2 $30,000; $300,000 ;; Half a year of depreciation
- @x3 $300,000; $0 ;; Shows the note as a liability
```

[c] The fund bought cars, so there's an expenditure for the whole price, $300,000. [n] The note is for three years, so it's long-term, and it's an other financing source of $300,000. [p] No principal is due until Year 3, so there's nothing else this year. [ok] It's $300,000 and $300,000. [x1] The answer with two zeros is what the government-wide statements would show. They'd have an asset and a liability. [x2] $30,000 is half a year of depreciation, and a fund doesn't depreciate anything. [x3] And zero for the second amount treats the note as a liability. That's only right for a short-term loan, like the one that waits for taxes.

## Next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this statement and the major fund test. [next] In the next video, we'll look at a fund that works more like a business: a water utility, with four kinds of cash flow. [date] See you there.
