---
number: 11.3
title: Simulation: review a draft Schedule M-1
subtitle: Tamsin Ridge Manufacturing, line by line
bear: laptop
strip: Lines that add | Lines that subtract | Line 10 | Proof
links: This simulation, another on Schedule M-1, and the chapter
---

## A draft that does not fit the tax (hook)

```screen
[left 50]
doc Draft Schedule M-1 ;; Tamsin Ridge, 2026
- @n Net income per books | 550,530
- Lines that add | 268,105
- Lines that subtract | (35,600)
- (total) (hl@l+0.6) @l Line 10 | 783,035
[right]
doc Income statement ;; Tamsin Ridge, 2026
- @t Current federal tax | 140,805
- (total) (hl@u+0.5) @u Divided by 21% | 670,500
[full]
text @q These should be close. They are more than **$100,000** apart.
```

A staff accountant has drafted Schedule M-1 for Tamsin Ridge Manufacturing. [n] It starts at net income, [l] and it ends at $783,035. Before you go through it, try a quick test. [t] The company's own income statement shows $140,805 of current federal income tax. [u] At 21%, that's the tax on $670,500. [q] Those two numbers should be close, and they're more than $100,000 apart. So something is wrong with this draft, and you're the reviewer. [title] Let's work the whole simulation, and at the end, we'll use that same test to prove the answer.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1 beside
- @open (until@colb) box 2008,228,940,1404 ;; 1
- @colb (until@colc) box 1074,1090,280,586 ;; 2
- @colc box 1354,1090,360,586 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; What the draft says
- @colc Column C ;; Yours, and 0 is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] Along the top are the exhibits: the income statement, the controller's notes, and the draft. [open] Click one, and it opens beside the task. [colb] In the table, column B is what the draft says. [colc] Column C is yours. There are nine lines to fill in, and if nothing belongs on a line, you enter zero. Farther down, there's one more question, about the dividends-received deduction.

## What each exhibit is for (plan)

```screen
# The draft is not a fact, so test it against the other two
table Exhibit | What it gives you
- @p1 Income statement | What the books did
- @p2 Controller's notes | What the return will do
- @p3 Draft Schedule M-1 | A claim to test
--- @skip
# Most of the big numbers never come up
doc Income statement
- @s1 ~~@sx Net sales~~ | ~~@sx 6,480,000~~
- ~~@sx Cost of goods sold~~ | ~~@sx (4,212,000)~~
- @s2 ~~@sx+0.6 Salaries and wages~~ | ~~@sx+0.6 (1,050,000)~~
- @s3 ~~@s3x Interest expense~~ | ~~@s3x (24,000)~~
- @s4 Bad debt expense | (31,000)
- @s5 Meals with customers | (18,000)
```

Think about what each exhibit is for. [p1] The income statement tells you what the books did. [p2] The controller's notes tell you what the return will do. [p3] And the draft is only a claim. Don't trust it, even where it says zero. [skip] Then go down the income statement, and ask of each line, does the return treat it any differently? [s1] Sales and cost of goods sold? [s2] Salaries? [sx] Nothing in the notes says so, so let them go. [s3] Interest expense makes you stop, because there's a limit on it. But note 1 says the company is too small for that, [s3x] so let it go, too. [s4] What's left is a short list, like bad debts, [s5] and meals. Those are the ones to work on.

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

Try the simulation yourself first. You'll get much more out of this. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until every cell is filled in. [stop] Stop the video here, and come back when you're done. [pause 8]

## All of the tax (tax)

```screen
strip 1
# The tax has two parts, and the draft has one
table Line 2 | Draft | Corrected
- @cur Current federal income tax | 140,805 | 140,805
- @def Deferred federal income tax | 0 | @defb! 3,465
- (total) @row Federal income tax per books | 140,805 | @ans! 144,270
text @both Both lowered net income, so ==@both+0.5 add back both==
```

Welcome back. Start with the lines that add. Line 2 is the federal income tax. You're starting from net income, so look at what was taken out to get there. [cur] There's the current tax, and the draft has that. [def] But the next line of the income statement is [defb] $3,465 of deferred tax. The return doesn't deduct either one, [both] so add back both. [row] Line 2 [ans] should be $144,270.

## The lines that say zero (zeros)

```screen
strip 1
# Capital losses are deductible only up to capital gains
stack @loss max=18 Loss on the Arlo stock: $18,000
- @used gray 7 $7,000 ;; Against the Benning gain
- @left green 11 $11,000 ;; Not deductible this year
table tight Line 3 | Draft | Corrected
- @row Excess of capital losses over gains | 0 | @ans! **11,000**
--- @rent
strip 1
# The return counts rent when the cash comes in
timeline 0..8 pad=60
- @paid 1.65 December 20 ;; $24,000 is paid
- @ret span green 0..2 Return: 2026
- @bk span gray 2..8 Books: January to June 2027
table tight Line 4 | Draft | Corrected
- @rrow Income not recorded on the books | 0 | @rans! **24,000**
```

Now two lines where the draft says zero. A zero is easy to skip, so ask what would go there, and then look for it. Line 3 is for capital losses. Note 4 has two sales of stock, [loss] one at a loss of $18,000, and one at a gain of $7,000. [used] A corporation can use capital losses only against capital gains, so $7,000 of the loss gets used. [left] The other $11,000 isn't deductible this year. It goes to other years, back three and then forward five. But the books already took it, [row] so add back [ans] $11,000. [rent] Line 4 is income that's taxable but isn't on the books yet. [paid] In note 3, a tenant pays $24,000 on December 20, [bk] and it's for January through June. The books call it a liability, and wait. [ret] But with rent, the return doesn't wait. It's taxed when it's received, even for an accrual-method company. [rrow] The draft missed it completely. [rans] Add $24,000.

## Meals, and golf (golf)

```screen
strip 1
# Half of the meals, and all of the golf
stack max=24.5 Meals $18,000, and golf $6,500
- @m1 gray 9 $9,000 ;; Meals the return deducts
- @m2 green 9 $9,000 ;; Meals to add back
- @g1 green 6.5 $6,500 ;; Golf to add back
table tight Line 5c | Draft | Corrected
- @row Travel and entertainment | 9,000 | @ans! **15,500**
```

Skip line 5a for now. That's depreciation, and it needs a closer look. Line 5c is travel and entertainment. [m1] Half of the business meals are deductible, [m2] so add back the other half, $9,000. The draft got that right. But then there's a golf outing with customers, for $6,500. [g1] That's entertainment, and none of it is deductible, so all of it gets added back. [row] The draft stopped at the meals. [ans] It should be $15,500.

## Everything else on line 5 (other)

```screen
strip 1
# The books estimate, and the return waits
table | Books | Return | Add back
- @b Bad debts | 31,000 | 19,000 | @b2! 12,000
- @w Warranties | 26,000 | 21,500 | @w2! 4,500
--- @five
strip done 1 @six $774,100
# What belongs in the rest of line 5?
table Line 5, other | Draft | Corrected
- @f1 Fine paid to the state | 7,500 | @f1b! 7,500
- @f2 Officers' life insurance | 4,800 | @f2b! 4,800
- @f3 State income tax | 38,000 | @f3b! 0
- @f4 Bad debts and warranties | 0 | @f4b! 16,500
- (total) @f5 Total | 50,300 | @f5b! ==@f5b+0.5 28,800==
```

Two more expenses hide in the notes. For bad debts and warranties, the books estimate the cost, and the return waits until it happens. [b] The books took $31,000 for bad debts, but only $19,000 was actually written off. [b2] So $12,000 is only on the books. [w] Warranties work the same way. The books took $26,000, and claims paid were $21,500. [w2] That's another $4,500. [five] So what goes in the rest of line 5? [f1] The fine [f1b] stays. You can't deduct a fine paid to a government. [f2] The officers' life insurance [f2b] stays, too, because the company is the beneficiary. [f3] State income tax is a trap. It sounds like federal income tax, but the return deducts it, just as the books do. So there's no difference, [f3b] and it comes out. [f4] Then put in the two that the draft missed, [f4b] $16,500 together. [f5] The total [f5b] is $28,800. [six] Add everything so far to net income, and line 6 is $774,100.

## Depreciation on the wrong side (depreciation)

```screen
strip 2
# The return took more, so this one subtracts
stack max=210 Depreciation on the return: $210,000
- @d1 gray 142 $142,000 ;; On the books, too
- @d2 green 68 $68,000 ;; Only on the return
table tight | Draft | Corrected
- @r1 Line 5a, an addition | 68,000 | @a1! **0**
- @r2 Line 8, a subtraction | 0 | @a2! **68,000**
```

Now the lines that subtract, and here's that depreciation. The return takes $210,000. [d1] The books took $142,000 of it, [d2] so $68,000 is only on the return. The draft found the right number. But a deduction that's only on the return makes taxable income lower, and the draft added it. [r1] Line 5a is only for when the books take more, [a1] so it's zero. [r2] The $68,000 goes on line 8, [a2] where it's subtracted. Going the wrong way counts twice, so this one mistake threw off line 10 by $136,000.

## The deduction that comes later (dividends)

```screen
strip done 2 @nine $77,600
# The dividends-received deduction comes after line 28
timeline 0..20 pad=60
- @sch span green 0..10 Schedule M-1
- @d1 4 $40,000 ;; Dividends, as income
- @l28 10 Line 28
- @drd span gray 10..20 Special deductions
- @drd2 15 $26,000 ;; The deduction, 65%
table tight Line 7 | Draft | Corrected
- @int Municipal bond interest | 9,600 | 9,600
- @dd Dividends-received deduction | 26,000 | @ans! **0**
```

Line 7 is for income on the books that the return doesn't count. The draft has two things in there. [int] The $9,600 of interest on municipal bonds is right. [dd] The other one is the dividends-received deduction. Tamsin Ridge owns 25% of the company that paid the dividends, so it deducts 65% of them. That's $26,000, and the math is fine. But look at where it goes. [sch] Schedule M-1 explains income down to line 28 of the tax return. [d1] The $40,000 of dividends is in there, on the return and on the books, so there's no difference. [l28] Then Schedule M-1 ends. [drd] The special deductions come after that, [drd2] and that's where the $26,000 goes. It's also the answer to the last question, the one below the table. So take it off line 7, [ans] and only the $9,600 is left. [nine] With the depreciation, you subtract $77,600.

## The corrected schedule (total)

```screen
strip done 3 @ten $696,500
# The corrected schedule
table Schedule M-1 | Draft | Corrected
- @a Line 1, net income | 550,530 | 550,530
- @b Lines 2 to 5, added | 268,105 | @b2! 223,570
- (line) @c Line 6 | 818,635 | @c2! 774,100
- @d Lines 7 and 8, subtracted | (35,600) | @d2! (77,600)
- (total) @e Line 10 | 783,035 | @ten! ==@ten+0.5 696,500==
```

Now put it together. [a] Net income is the one number that didn't change. [b] The additions [b2] come to $223,570. [c] So line 6 [c2] is $774,100. [d] Take away the subtractions, [d2] $77,600. [e] And line 10 [ten] is $696,500. The draft was $86,535 too high.

## Prove it (check)

```screen
strip done 4 @tax Agrees at $140,805
# Does it fit the tax on the income statement?
table | Amount
- @p1 Line 10 | $696,500
- @p2 Dividends-received deduction | (26,000)
- (total) @p3 Taxable income | $670,500
- @p4 At 21% | ==@tax $140,805==
--- @why
# Four ways a draft goes wrong
buckets
- @w1 Incomplete ;; Has only part of it
  - @w1b Deferred tax, golf outing
- @w2 Missing ;; Says zero, or nothing
  - @w2b Capital loss, rent, bad debts, warranties
- @w3 Wrong side ;; Adds what it should subtract
  - @w3b Depreciation
- @w4 Not a difference ;; Does not belong
  - @w4b State income tax, dividends-received deduction
```

Now go back to the test we started with. [p1] Take line 10, $696,500. [p2] Then take the dividends-received deduction, because that comes next. [p3] That leaves $670,500. Remember that number? [p4] At 21%, [tax] the tax is $140,805, exactly what's on the income statement. So the schedule fits. [why] And look at the kinds of mistakes you just fixed, because they'll be in the next draft, too. [w1] Some lines had only part of the amount, [w1b] like the deferred tax and the golf. [w2] Some things were missing, [w2b] like the rent. [w3] One was on the wrong side, [w3b] the depreciation. [w4] And two didn't belong at all, [w4b] because Schedule M-1 has nothing to explain.

## The habits to keep (recap)

```screen
# Five habits for reviewing a draft
recap
- @r1 Treat the draft as a claim | @r1b Test every line
- @r2 Look hard at the zeros | @r2b Capital loss, early rent
- @r3 Compare books with return | @r3b Then pick the side
- @r4 Know where the schedule ends | @r4b Before special deductions
- @r5 Prove the total | @r5b $140,805 of tax
```

So here's what to take to your next simulation. [r1] The draft is a claim, [r1b] so test every line of it. [r2] Look hard at the zeros, [r2b] and ask what should be there. [r3] Compare the books with the return first, [r3b] and only then decide whether to add or subtract. [r4] Know where the schedule ends, [r4b] so you don't put later deductions in it. [r5] And when the exhibits give you something to check against, [r5b] use it.

## Where to go next (outro)

That's one whole simulation. [links] It's free on cpabear.com, along with another one on Schedule M-1, and the full chapter. [next] In the next video, a corporation gives money to charity, and it can lose the deduction in two places. [date] See you there.
