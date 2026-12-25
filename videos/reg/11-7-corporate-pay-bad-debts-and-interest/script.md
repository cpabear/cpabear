---
number: 11.7
title: Pay, bad debts, // and the interest limit
subtitle: Three real expenses that the return cuts down
bear: scale
---

## A 21% tax that takes more than half (hook)

```screen
# How does 21% take more than half?
stack max=370000 Polar's income before tax: $370,000
- @tax green 210000 $210,000 ;; Federal income tax
- @left gray 160000 $160,000 ;; What Polar keeps
text @why It is 21% of ==@why+3 $1,000,000==
```

Polar Inc. made $370,000 this year, before tax. The corporate tax rate is 21%. [tax] And Polar's tax bill is $210,000. [left] That's more than half of everything it made. Nobody made a mistake. [why] The rate really is 21%, but it isn't 21% of $370,000. On the tax return, Polar has a million dollars of income. [title] In this video, you'll find the rest of that million, in three expenses that Polar really had, and that the return won't take in full.

## Three lines on the income statement (lines)

```screen
[left 56]
doc Polar Inc. ;; 2026, in thousands
- @s Sales | $40,000
- @s Cost of goods sold | (30,000)
- (hl@pay) @s The CEO's pay | (1,500)
- @s Other operating expenses | (6,950)
- (hl@bad) @s Bad debt expense | (80)
- @s Depreciation | (400)
- (hl@int) @s Interest expense | (700)
- @s (total) Income before tax | $370
[right]
# Where will the return say no?
list plain
- @pay2 Pay ;; There is a ceiling
- @bad2 Bad debts ;; No estimates
- @int2 Interest ;; Only so much a year
```

[s] Here's Polar's income statement for 2026. It's a public company, and these are in thousands. Most of the lines go straight onto the return. The depreciation even happens to be the same on both. Three of them don't. [pay] The first is what it paid its chief executive. [pay2] For a public company, there's a ceiling on that. [bad] The second is bad debts. [bad2] The books can estimate them, and the return can't. [int] And the third is interest. [int2] There's only so much of it that you can deduct in one year. Let's take them one at a time.

## The first million (pay)

```screen
[left 44]
image chief-pay 4:3 ;; A chief executive bear at a long boardroom table, reaching for a tall stack of coins, while an examiner holds a ruler up beside it
[right]
# Only the first $1 million of pay
table The CEO's pay | Amount
- @a Paid | $1,500,000
- @b Deducted | 1,000,000
- (total) @c Never deducted | $500,000
--- @who
# Whose pay has the ceiling?
table A public company | Covered
- @w1 The CEO and the CFO | Yes
- @w2 The three other highest-paid officers | Yes
- @w3 Anyone covered in a year after 2016 | Yes, for good
- @w4 The next five highest-paid employees ;; Expected on the exam from July 1, 2027 | After 2026
```

[a] Polar's CEO got $1.5 million. For certain people, a public company can deduct only the first million a year, for each of them. [b] So a million comes off, [c] and the other $500,000 never does. Not this year, and not later. [who] So who are these people? [w1] The chief executive and the chief financial officer, [w2] and the three other officers who are paid the most. [w3] And once you're on the list, you never get off it. If Polar's old CEO retires and still gets paid, that pay has the same ceiling. [w4] For tax years that start after 2026, the ceiling also covers the next five highest-paid employees, and those five can change every year. That's new, so don't expect the exam to ask about it before July 1, 2027. The whole rule is only for public companies. But at any company, pay has to be reasonable for the work. If an owner takes a huge salary, the part that's too high is treated as a dividend, and a corporation can't deduct a dividend.

## When a bonus counts (bonus)

```screen
# A bonus has to be paid by March 15
timeline 0..140 pad=150
- @y 20 December 31 ;; The bonus is accrued
- @m 94 March 15 ;; The last day to pay
- @sp span green 20..94 Deducted for 2026
- @late span gray 94..140 Deducted for 2027
text @own If a cash-method owner of **more than half** the stock gets it, wait until they report it
```

There's a question of when, too. [y] Say that Polar's books show a bonus on December 31, but the money goes out later. Polar can still deduct it for 2026, [sp] if it pays within two and a half months. [m] For a calendar year, that's March 15. [late] If it pays any later than that, the deduction waits for the year when it pays. [own] And if the bonus is for somebody who owns more than half of the stock, and uses the cash method, March 15 doesn't help. The corporation waits until that person has the income.

## Real losses, not estimates (bad)

```screen
# The return only looks at the write-offs
[left 58]
tacct Allowance
- @o right Start | 60,000
- @x right Expense | 80,000
- (hl@only) @w left Write-offs | 50,000
- @e right (total) End | 90,000
[right]
table Bad debts | Amount
- @k1 On the books | $80,000
- @k2 On the return | 50,000
- (total) @k3 Not deducted yet | $30,000
```

Next, bad debts. [o] On the books, Polar keeps an allowance. That's a guess about which customers won't pay. [x] This year, it added $80,000 to the guess, [k1] and that's the expense. [w] During the year, some customers really did go under, and Polar wrote off $50,000. [e] The rest is still a guess. The return doesn't take guesses. [only] It looks at one line, the accounts that went bad this year. [k2] So Polar deducts $50,000, [k3] and the other $30,000 waits until somebody actually doesn't pay. If an account is only partly bad, you can deduct the part that you charge off. But be careful with stock. If Polar owned shares in a company that failed, that isn't a bad debt. It's usually a capital loss, on the last day of the year.

## Income for the interest limit (ati)

```screen
# The limit is 30% of this income
table Polar, 2026 | Amount
- @a Gross profit | $10,000,000
- @b The CEO's pay, as deducted | (1,000,000)
- @c Other operating expenses | (6,950,000)
- @d Bad debts, as deducted | (50,000)
- @e Depreciation and interest | Left out
- (total) @g Adjusted taxable income | $2,000,000
```

The last one is interest. A corporation can deduct interest up to 30% of its income, plus any interest that it earned. But it's a special kind of income, so let's build it. [a] Polar's gross profit is $10 million. [b] Take off the CEO's pay, but only the million that the return allows. [c] Take off the other operating expenses, [d] and the $50,000 of bad debts. [e] Now stop. Depreciation stays out of this. A few years ago, you had to take it off. For 2025 and later, you don't. And the interest stays out, too, because that's what we're testing. [g] That leaves $2 million.

## What happens to the rest (cut)

```screen
# The rest of the interest is not lost
stack max=700000 Polar's interest: $700,000
- @a green 600000 $600,000 ;; Deducted in 2026
- @b gray 100000 $100,000 ;; Next year
[left 50]
note @c No time limit ;; It carries forward until there is room
[right]
note @d Small companies skip all of this ;; Receipts average $32 million or less
```

[a] 30% of $2 million is $600,000. Polar earned no interest of its own, so that's the limit. [b] It paid $700,000, so $100,000 is too much. [c] But it isn't gone. It carries forward to next year, and the year after that, for as long as it takes. [d] And a small company doesn't have to do any of this. If its gross receipts for the three years before this one average $32 million or less, there's no limit on its interest. That's the number for 2026. Polar is too big for that.

## The rest of the million (bridge)

```screen
# From $370,000 to $1,000,000
bridge h=500 min=0 max=1000000 $
- @a (start) Before tax | 370,000
- @b The CEO's pay | +500,000
- @c Bad debts | +30,000
- @d Interest | +100,000
- @e (total) Taxable income | 1,000,000
text @gone Only the pay is ==@gone+1 gone for good==
```

So let's put it together. [a] Polar's books say $370,000. [b] Add back the $500,000 of pay, [c] the $30,000 of bad debts, [d] and the $100,000 of interest. [gone] The pay is gone for good. The other two will come off in some other year. [e] And there's the million dollars. 21% of that is $210,000. So the rate was never the problem.

## You do 2027 (try)

```screen
# How much interest can Polar deduct in 2027?
[left 60]
table
- @a Interest paid in 2027 | $620,000
- @b Interest carried in from 2026 | $100,000
- @c Interest it earned | $20,000
- @d Adjusted taxable income | $2,100,000
[right]
countdown
--- @go
# The old interest gets in line, too
table Polar, 2027 | Amount
- @g2 Interest it earned | $20,000
- @g3 30% of $2,100,000 | 630,000
- (total) @g4 The limit | $650,000
- @g1 Interest to deduct, old and new | $720,000
- @g5 Carried to 2028 | $70,000
```

Now you do the next year. [a] In 2027, Polar pays $620,000 of interest. [b] It has the $100,000 from last year. [c] This time, it also earned $20,000 of interest, [d] and its income for the limit is $2.1 million. How much can it deduct, and how much carries over? [stop] Stop the video here, and work it out. [pause 8] [go] Find the limit first. [g2] Start with the interest that it earned, $20,000. [g3] Then add 30% of its income, $630,000. [g4] So there's room for $650,000. Now put the old interest and the new interest together. [g1] That's $720,000. Polar deducts $650,000 of it, [g5] and the other $70,000 waits for 2028. If you left out the old $100,000, that's the mistake the exam is hoping for.

## On one screen (recap)

```screen
# Three expenses, and what is left of each
table | The return takes | And the rest
- @a A top officer's pay | The first $1 million | Never
- @b A year-end bonus | If paid by March 15 | When it is paid
- @c Bad debts | Real write-offs | When they go bad
- @d Interest | 30% of income ;; Plus interest earned | Carries forward
text @e Depreciation does **not** lower the income for the interest limit
```

Here it is on one screen. [a] For a top officer at a public company, it's the first million of pay, and the rest is never deducted. [b] A bonus counts for this year if it's paid by March 15. [c] For bad debts, it's what really went bad, not the estimate. [d] And interest is good for 30% of income, plus the interest earned, and the rest carries forward. [e] Just leave the depreciation out of that income.

## Your turn (question)

Now you try one from the book. Panda has interest from this year, and some left over from last year. The question asks for what goes to next year, not for the deduction. And watch what it says about depreciation. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda has room for $300,000
[left 54]
table Panda, 2026 | Amount
- @a This year's interest | $200,000
- @b Carried in from 2025 | 150,000
- (total) @c All of its interest | $350,000
- @d 30% of $1,000,000 | $300,000
- @e Carried to 2027 | $50,000
[right]
answers
- @x1 $0 ;; Leaves out the old interest
- @ok $50,000
- @x2 $110,000 ;; Takes off depreciation
- @x3 $150,000 ;; Never uses the old interest
```

[a] Panda has $200,000 of interest from this year, [b] and $150,000 from last year. [c] That's $350,000 in line. [d] The limit is 30% of $1 million, which is $300,000. The million is already before depreciation, so use it as it is. [e] That leaves $50,000 [ok] for 2027. Now the wrong ones. [x1] Zero tests only this year's interest, and forgets what was already waiting. [x2] $110,000 takes the depreciation off first. That was the rule for a few years, and it isn't now. [x3] And $150,000 deducts only the new interest, and leaves the old interest sitting there. But there's room for another $100,000 of it.

## Where to go next (outro)

So an expense can be completely real, and the return can still say never, or not yet. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll take the 21% tax, subtract the credits, and see what's still due after four payments. [date] See you there.
