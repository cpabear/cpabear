---
number: 12.5
title: Add up the errors: // the summary of misstatements
subtitle: Three small errors, one moving line, and the opinion
bear: pie
question: MCQ-AUD-01781
links: Misstatements and Internal Control Deficiencies: the chapter, practice questions, and simulations
---

## Too small to matter? (hook)

```screen
# Three errors, and Panda won't fix them
[left 48]
image shrug 4:3 ;; A finance chief shrugging with open hands beside an auditor who holds out a one-page list, in a furniture workshop office
[right]
table tight What we found | Amount
- @h1 A bill nobody recorded | $40,000
- @h2 A warranty estimate | $60,000
- @h3 Inventory prices | $70,000
text @h4 Our materiality is $200,000
```

Panda Industries makes furniture, and we've nearly finished its audit. There are three errors that Panda hasn't fixed. [h1] One is $40,000, [h2] one is $60,000, [h3] and one is $70,000. [h4] When we planned this audit, we set materiality at $200,000. So Panda's finance chief looks at our list, and shrugs. "Every one of these is too small to matter," they say. "Please just sign the report." Would you? [title] In this video, we'll put the errors in one schedule, hold the total up against materiality, and see why "too small" is the wrong way to look at it.

## Three kinds of error (kinds)

```screen
# How sure are we of each one?
table What we found | Type | How we got the amount
- @k1 The bill | @t1 Factual | @g1 It is on the bill
- @k2 The warranty | @t2 Judgmental | @g2 From our range
- @k3 The inventory | @t3 Projected | @g3 From our sample
--- @range
# Measure to the nearest end of the range
svg h=420
<path d="M80 250H1600" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="range+0.6"><path d="M320 226V274" stroke="var(--text)" stroke-width="3" /><text x="320" y="330" text-anchor="middle" font-weight="500">$90,000</text><text x="320" y="378" text-anchor="middle" class="ax">Panda's estimate</text></g>
<rect data-at="ends" data-fx="sweep" x="920" y="232" width="400" height="36" fill="var(--marker)" />
<g data-at="ends+0.3"><path d="M920 226V274M1320 226V274" stroke="var(--text)" stroke-width="3" /><text x="920" y="330" text-anchor="middle" font-weight="500">$150,000</text><text x="1320" y="330" text-anchor="middle" font-weight="500">$190,000</text><text x="1120" y="378" text-anchor="middle" class="ax">Our range</text></g>
<arrow x="330" y="140" width="580" class="green" data-at="near" />
<g data-at="near+0.4"><text x="620" y="100" text-anchor="middle" font-weight="500" fill="var(--green-text)">$60,000</text></g>
```

They're three different kinds of error. [k1] The first is a repair bill for December, and nobody recorded it. [t1] That's a factual misstatement. [g1] We have the bill in our hands, so there's nothing to argue about. [k2] The second is Panda's warranty estimate. [t2] That's judgmental, because Panda sees it one way, and we see it another. [g2] We'll come back to that one. [k3] The third is inventory. We tested a sample, and found $6,000 of pricing errors. But we didn't test everything, so we projected them to the whole inventory, and that gave us $70,000. [t3] So it's called a projected misstatement. [g3] It's our best estimate, and it does count. [range] Now, the warranty. Panda recorded $90,000. [ends] Our work says that anything from $150,000 to $190,000 would be reasonable. So how wrong is Panda? [near] Measure to the nearest end, not to the middle, and not to the far end. If Panda had said $150,000, we'd have been fine with it. So the misstatement is $60,000.

## Which errors go on the list? (keep)

```screen
# Nearly everything goes on a list
buckets
- @a0 Left off
  - @a1 Clearly trivial: $2,000 of petty cash
- @b0 Corrected
  - @b1 $45,000 of sales, recorded twice
- @c0 Not corrected
  - @c1 The bill, the warranty, and the inventory
note @why Corrected errors still matter ;; Panda's controls did not catch them
```

Which errors go on the list? Nearly all of them. [a0] We only leave one off if it's clearly trivial, and that's a very low bar. Many firms use 5% of materiality, or less. [a1] We set ours at $8,000, so $2,000 of petty cash doesn't make the list. Don't mix that up with immaterial. An error can be far too small to change anybody's mind, and still have to go on. Then we ask Panda to correct every error on the list, not just the big ones. [b0] It did correct one: [b1] $45,000 of sales that were recorded twice. We keep that on a list of its own, [why] because it tells us that a control didn't work. [c0] That leaves the ones [c1] that Panda won't correct. When management says no, ask why. If it's happy to fix everything that raises its profit, and it says no to everything that lowers it, that may be bias.

## Fill in the schedule (fill)

```screen
# What does each one do to pretax income?
[left 66]
list numbers
- @q1 The $40,000 repair bill is missing
- @q2 The warranty is $60,000 too low
- @q3 Inventory is $70,000 too high
- @q4 $150,000 of rent is on the wrong expense line
[right]
countdown
--- @done
# Pretax income is $170,000 too high
table tight Not corrected | Pretax income | Assets | Liabilities
- @s1 Repair bill | +40,000 | 0 | -40,000
- @s2 Warranty | +60,000 | 0 | -60,000
- @s3 Inventory | +70,000 | +70,000 | 0
- @s4 Rent on the wrong line | 0 | 0 | 0
- @s5 (total) (hl@s5+0.6) Total | +170,000 | +70,000 | -100,000
small + is overstated, and - is understated
```

Now, the schedule. Panda isn't correcting these three, [q1] [q2] [q3] and there's one more to add. [q4] It put $150,000 of rent on the wrong expense line. For each of the four, what does it do to pretax income? Too high, too low, or nothing? [stop] Stop the video here, and work it out. [pause 8] [done] All right. [s1] The bill is missing, so expenses are too low, and income is $40,000 too high. Liabilities are too low by the same amount. [s2] The warranty works the same way, for $60,000. [s3] Inventory is $70,000 too high, so cost of sales is too low, and income is too high again. [s4] The rent is still an expense. It's just on the wrong line, so it does nothing to income. We judge it against the lines that it changes. [s5] So all together, Panda's pretax income is $170,000 too high.

## The line has moved (line)

```screen
# The line moved while we were working
[left 60]
table 5% of income | Income | Materiality
- @p1 Expected | $4,000,000 | $200,000
- @p2 Earned | $3,200,000 | [g:$160,000]
[right]
note @again Set it again ;; With real results, before we judge
--- @stack
# None is material alone, and together they are
stack max=220000 Pretax income overstated by $170,000
- @e1 gray 40000 $40,000 ;; Bill
- @e2 gray 60000 $60,000 ;; Warranty
- @e3 green 70000 $70,000 ;; Inventory
- (mark) @m2 160000 Materiality: $160,000
[left 50]
note @alone Look at each one ;; All three are below the line
[right]
note @all Then look at the total ;; It is $10,000 over
```

$170,000 is under $200,000. So was the finance chief right? Not so fast. [p1] We set that line at the start of the year, at 5% of the income that we expected. [p2] But Panda had a slow fall, and it earned only $3,200,000. [again] So before we judge anything, we set materiality again, with the real number. It's $160,000. [stack] Now put them side by side. [e1] The bill. [e2] The warranty. [e3] The inventory. [m2] And here's the line. [alone] Take them one at a time, and each one is below it. [all] But put them together, and they're over it, by $10,000. That's why we never stop at the first question. We ask if any one error is material, and then we ask if all of them are, together. Errors left over from last year go in, too. And it doesn't work the other way around. If one error is material all by itself, another one in the opposite direction doesn't make it go away.

## When small is still material (small)

```screen
# A small error can still be material
table What the error does | Why a reader would care
- @f1 Keeps a loan promise | The bank could call the loan
- @f2 Earns managers a bonus | They gain from the error
- @f3 Turns a loss into a profit | The story changes
- @f4 Hides something on purpose | It is fraud
- @f5 Lands in one segment | It is large there
```

And even if the total had been small, there's one more thing to check. Size isn't everything. Say that the whole list came to only $30,000. It can still be material, [f1] if it's what keeps Panda inside a promise that it made to its bank. [f2] Or if it gets the managers their bonus. [f3] Or if it turns a small loss into a small profit. [f4] Or if somebody did it on purpose. [f5] Or if it's small for the company, but large for one segment. The exam loves this. It gives you an error that's below materiality, and then it slips in one more fact. That fact is the question.

## So what happens to the opinion? (opinion)

```screen
# We ask again, and then we decide
svg h=260
<trail y="110" stops="o1 230, o2 640, o3 1050, o4 1460" />
<g data-at="o1"><icon name="users" x="230" y="26" size="46" /><text class="sm" x="230" y="174" text-anchor="middle">Tell the board, and<tspan x="230" dy="42">ask for a correction</tspan></text></g>
<g data-at="o2"><icon name="pencil" x="640" y="26" size="46" /><text class="sm" x="640" y="174" text-anchor="middle">Panda corrects<tspan x="640" dy="42">the errors</tspan></text></g>
<g data-at="o3"><icon name="search-check" x="1050" y="26" size="46" /><text class="sm" x="1050" y="174" text-anchor="middle">We test the<tspan x="1050" dy="42">inventory again</tspan></text></g>
<g data-at="o4"><icon name="file-text" x="1460" y="26" size="46" /><text class="sm" x="1460" y="174" text-anchor="middle">A clean<tspan x="1460" dy="42">opinion</tspan></text></g>
[left 50]
note @no If Panda still says no ;; Qualified, because it is only a few accounts
[right]
note @adv If it were everywhere ;; Adverse
```

So where does that leave our report? [o1] We take the list to the board, tell them what it could do to our opinion, and ask for the corrections again. [o2] Say that it works, and Panda fixes them. [o3] If Panda goes through the inventory itself and fixes the prices, we test it again, because we can't just take its word for it. [o4] Then we can give a clean opinion. [no] But if Panda still says no, the statements are materially misstated. Here, it's only a few accounts, so the opinion is qualified. [adv] If the errors ran all through the statements, it would be adverse. And when we decide that the errors aren't material, we still attach the list to the representation letter, and management signs that it thinks so, too.

## The whole thing (recap)

```screen
# Before you say that it is too small
recap
- @r1 Which errors count? | All but the clearly trivial
- @r2 What does it do to income? | Too high, too low, or nothing
- @r3 Where is the line? | Set it again, with real results
- @r4 Is it material? | One by one, then together
- @r5 Is it small? | Ask what else it changes
```

So, before anybody tells you that it's too small to matter. [r1] Put every error on the list, unless it's clearly trivial. [r2] Work out what each one does to income, and that includes the projected ones. [r3] Set materiality again, with the real results. [r4] Judge the errors one by one, and then together. [r5] And if the total is small, ask what else it changes.

## One from the book (question)

Here's one from the book. It's a summary for Bear Co., with three errors that management won't correct. Find the effect of each one on pretax income, add them up, and hold the total against materiality. Then be careful with the reasons in the choices. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Together, they make income $345,000 too high
[left 44]
stack max=360000
- @b1 gray 140000 $140,000 ;; Inventory
- @b2 gray 95000 $95,000 ;; Wages
- @b3 green 110000 $110,000 ;; Projected
- (mark) @b4 300000 $300,000
text @x3 Without the estimate: $235,000
[right]
answers
- @ok Material in the aggregate...
- @x1 Immaterial, because each... ;; Stops too early
- @x2 Immaterial, because the accrual... ;; All three raise income
- @x3 Immaterial, because the projected... ;; An estimate counts
```

[b1] Inventory is too high, so income is $140,000 too high. [b2] The wages that Bear didn't accrue are an expense that's missing, so that's another $95,000 too high. [b3] And the projected error adds $110,000. That's $345,000 all together, [b4] and materiality is $300,000. [ok] So they're material in the aggregate, even though none of them is material alone. [x1] It's true that each one is below $300,000. But that's only the first question. [x2] The accrual is a trap. The liability is too low, and the assets are too high, so it sounds as if they cancel out. But both of them push income up. [x3] And if you leave out the projected error, you get $235,000, which is under the line. It's an estimate, but it's our best one, so it counts.

## Where to go next (outro)

So the next time somebody says that an error is too small, ask what it's sitting next to. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll do a whole simulation, where one small number would put a company in breach of its loan. [date] See you there.
