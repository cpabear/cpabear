---
number: 12.8
title: Simulation: a tax provision // with a new rate
subtitle: One new law, one bill, and eight answers
bear: graduate
strip: This year's tax | Deferred taxes | The entry
links: This simulation, more like it, and the chapter
---

## Three tax rates in one email (hook)

```screen
[left 46]
image email 4:3 ;; A tax director at a standing desk, reading a news alert on a phone, with a stack of folders beside a screen
[right]
# Three rates are in the exhibits
table Rate | Where it comes from
- @a 21% | The law for Year 2
- @b 25% | A new law, for Year 3 and later
- @c 18% | A bill that isn't a law
```

Calloway Medical Supply needs its tax numbers for Year 2, and the tax director has sent an email. There are three tax rates in the exhibits. [a] 21% is the rate for this year. [b] 25% comes from a law that was signed in November, and it starts next year. [c] And 18% is in a bill that one house has passed. [title] If you know which rate goes where, the rest of this simulation is arithmetic. So that's what we'll work on first.

## What is on the screen (view)

```screen
# One workpaper, one table, and one email
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1 beside
- @open (until@cells) box 2008,228,940,1400
- @cells box 1314,1232,520,466
[right]
list numbers
- @exh Three exhibits ;; The data, last year's balances, an email
- @open The workpaper ;; Nine lines, and some are traps
- @cells Answer cells ;; Seven, and then an entry
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is in our practice exam view, and the link is below the video. [exh] There are three exhibits: the data for the year, last year's deferred taxes, and the email. [open] The workpaper has nine lines, and each one has a short note beside it. Read the notes. That's where it says what's taxed, and when. [cells] Part 1 has seven amounts, and part 2 is the journal entry.

## Two rates, two jobs (plan)

```screen
# Match each rate to its job
timeline 0..5 pad=170 up=1
- @now span gray 0..2.6 Year 2: 21%
- @later span green 2.6..5 Year 3 and later: 25%
- @law 1.95 November 18 ;; Signed
- @ye 2.6 Year-end
table The amount | The rate
- @t1 Tax on this year's income | 21%
- @t2 Deferred taxes at year-end | 25%
- @t3 The bill | Ignore it
```

Put the rates on a line first. [now] Year 2's income is taxed at 21%. [law] The new law was signed on November 18, so at year-end, it's already the law. [ye] And every temporary difference will reverse in Year 3 or later, [later] when the rate is 25%. So there are two rates, with two jobs. [t1] This year's income uses 21%. [t2] The deferred taxes at year-end use 25%, because that's what they'll be worth. [t3] And the bill gets nothing. A bill isn't a law, even if everyone expects it to pass.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish the entry before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Now try it yourself. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish the entry, too, before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## From the books to the tax return (taxable)

```screen
strip 1
# Five adjustments, one line at a time
table tight Year 2 | Amount | Why
- @b0 Book income | $1,200,000 |
- @b1 Municipal bond interest | (40,000) | Never taxed
- @b2 Fines | 15,000 | Never deducted
- @b3 Extra tax depreciation | (120,000) | 380,000 - 260,000
- @b4 Warranty | 30,000 | 90,000 - 60,000
- @b5 Rent received early | 50,000 | Taxed when received
- @b6 (total) Taxable income | $1,135,000 |
```

[b0] Start with book income, $1,200,000. [b1] The bond interest is never taxed, so it comes out. [b2] The fines are never deducted, so they go back in. Those two are permanent. [b3] The tax return has $120,000 more depreciation than the books. [b4] For the warranty, use the net. The books took $90,000 of expense, but only $60,000 of claims were paid, so $30,000 has to wait. [b5] And $50,000 of next year's rent came in early. It isn't income in the books yet, but it's taxed when it's received. [b6] Taxable income is $1,135,000. Five adjustments, and the notes told you what to do with each one.

## This year's tax (current)

```screen
strip 1
# Two answers come from one line
eq @c1 $1,135,000 × 21% | @c2 **= $238,350**
stack max=238350 Current tax expense: $238,350
- @p1 gray 220000 $220,000 ;; Already paid
- @p2 green 18350 $18,350
eq @p3 Income taxes payable | @p4 **= $18,350**
strip done 1 @c2 $238,350
note @miss If you used 25%, you started a year early ;; The new law begins with Year 3
```

[c1] Current tax is easy now. It's this year's income, at this year's rate. [c2] That's $238,350. [p1] Calloway already paid $220,000 of it, in estimated payments. [p2] So $18,350 is left, [p3] and that's income taxes payable. [p4] Two cells, from one line. [miss] If your number was $283,750, you used the new rate too early.

## What waits at year-end (balances)

```screen
strip 2
# Find the whole difference, then use 25%
table tight | Start | This year | End | At 25%
- @d Depreciation | $300,000 | @d1 $120,000 | @d2 $420,000 | @d3 **$105,000**
- @w Warranty | $80,000 | @w1 $30,000 | @w2 $110,000 | @w3 $27,500
- @r Rent | $0 | @r1 $50,000 | @r2 $50,000 | @r3 $12,500
text @l Deferred tax liability: **$105,000**
text @a Deferred tax asset: $27,500 + $12,500 = **$40,000**
```

Now the deferred taxes. Find each difference as it stands at year-end, and not only what changed this year. [d] Depreciation started at $300,000. [d1] This year adds $120,000, [d2] and that makes $420,000. [d3] At 25%, it's $105,000. [l] That's the deferred tax liability. [w] The warranty was $80,000, [w1] it grew by $30,000, [w2] and it's $110,000 now. [w3] That's worth $27,500. [r] And the rent is new. [r1] There's $50,000 of it, [r2] all still to come, [r3] and it's worth $12,500. [a] Add those two, and the deferred tax asset is $40,000. The most common mistake here is to use 25% on this year's part, and leave the old part at 21%.

## Deferred tax expense (deferred)

```screen
strip 2
# Then compare with last year
table | Last year | This year | Change
- @x1 Deferred tax liability | $63,000 | $105,000 | $42,000
- @x2 Deferred tax asset | $16,800 | $40,000 | (23,200)
- @x3 (total) Deferred tax expense | | | $18,800
strip done 2 @x3 $18,800
--- @y0
# How much of it came from the new law?
[left 54]
table On January 1
- @y1 Depreciation | $300,000
- @y2 Warranty | (80,000)
- @y3 (total) Net difference | $220,000
[right]
table The change in the rate
- @y4 25% - 21% | 4%
- @y5 $220,000 × 4% | **$8,800**
```

Next, compare with last year. [x1] The liability went from $63,000 to $105,000. That adds $42,000 of expense. [x2] The asset went from $16,800 to $40,000, and that takes away $23,200. [x3] The deferred tax expense is $18,800. [y0] And there's one more cell in part 1. How much of that came from the new law alone? The law changed the value of what was already there on January 1. [y1] That's $300,000 of depreciation, [y2] less $80,000 of warranty, [y3] or $220,000, net. [y4] The rate went up by four points, [y5] so the answer is $8,800. The rest of the $18,800 would come from this year's differences. And all of it goes through Year 2's expense, because the law was signed in Year 2.

## The entry (entry)

```screen
strip 3
# Four lines, and you have all of them
journal December 31, Year 2
- @e1 Dr Income tax expense | 257,150
- @e2 Dr Deferred tax asset | 23,200
- @e3 Cr Deferred tax liability | 42,000
- @e4 Cr Income taxes payable | 238,350
strip done 3 @e1 $257,150
--- @k0
# Prove it before you move on
table
- @k1 Income ever taxed, at 21% | $246,750
- @k2 New law, on last year's differences | 8,800
- @k3 New law, on this year's differences | 1,600
- @k4 (total) Income tax expense | $257,150
```

Now the entry. You have every number already. [e3] The deferred tax liability went up by $42,000, so credit it. [e2] The asset went up by $23,200, so debit that. [e4] Credit income taxes payable for the whole $238,350. Calloway debited that account when it made the payments, so what's left in it is the $18,350. [e1] And income tax expense is the current part, plus the deferred part, $257,150. [k0] Here's a way to prove it. [k1] Take the income that will ever be taxed, $1,175,000, at 21%. [k2] Add the $8,800 from the new law. [k3] And this year's new differences, $40,000 net, will also cost four points more when they reverse. That's $1,600. [k4] You land on $257,150. If your entry balances, and this check agrees, you're done.

## What to take with you (recap)

```screen
# Before you leave a tax simulation
recap
- @z1 This year's income | This year's rate
- @z2 Deferred taxes at year-end | The rate already signed into law
- @z3 The whole balance | Not only this year's part
- @z4 A bill that isn't a law | Ignore it
```

So here's what to take with you. [z1] This year's income uses this year's rate. [z2] Deferred taxes use the rate that's in the law on the last day of the year, for the years when they reverse. [z3] Use that rate on the whole balance, old and new. [z4] And if it's only a bill, leave it alone.

## Where to go next (outro)

That's the end of income taxes. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] Next, we'll look at what happens when a company changes its mind, or finds a mistake, after the books are closed. [date] See you there.
