---
number: 11.2
title: From book income to // taxable income: Schedule M-1
subtitle: Undo what the return does not count
bear: checklist
years: as recorded
---

## Two answers for one year (hook)

```screen
[left 44]
image two-folders 4:3 ;; Two bears across a desk, an accountant and a tax examiner, each holding up a folder and looking puzzled at the other's
[right]
# How much did Polar make in 2026?
table
- @a On its books | $400,000
- @b On its tax return | $473,000
- @c The gap | $73,000
text @ask Is one of them **wrong**?
```

How much did Polar Co. make in 2026? [a] Its books say $400,000. [b] Its tax return says $473,000. It's the same company, and the same year. So where did [c] the other $73,000 come from, [ask] and is one of them wrong? No. Books and tax just follow different rules. [title] But the government wants to see how you get from one to the other, on a form called Schedule M-1. In this video, you'll fill one in.

## Add or subtract (grid)

```screen
# Who counted it, the books or the return?
table | Only on the books | Only on the return
- @inc Income | @i1 Subtract ;; Municipal bond interest | @i2 Add ;; Rent paid in advance
- @exp Expense | @e1 Add ;; A fine | @e2 Subtract ;; Extra tax depreciation
text @test Start from the books, and **end at the return**
```

You don't need to memorize a list. For each item, ask who counted it. Was it only the books, or only the return? [test] And remember where you're going. You start from the books, and you want to end at the return. [inc] Take income first. [i1] Interest on a municipal bond is income on the books, but the return doesn't tax it. So take it out. [i2] When a tenant pays next year's rent early, it's the other way around. The return taxes it now, and the books wait. So put it in. [exp] Expenses are the mirror image. [e1] A fine lowered book income, but you can't deduct it, so add it back. [e2] And when the return takes more depreciation than the books do, subtract the extra. That's the whole form, in four boxes.

## The first adjustment (tax)

```screen
# Net income already has the tax taken out
table Polar's books | Amount
- @b1 Income before federal income tax | $500,000
- (hl@no) @b2 Federal income tax | (100,000)
- (total) @b3 Net income | $400,000
text @add So the first step is to **add back the $100,000**
note @trap Check the starting point ;; If the question starts before tax, there is nothing to add back
```

Before you use the boxes on Polar, look at where you start. [b3] Net income is $400,000. That's after tax. [b1] Polar made $500,000 before tax, [b2] and the books took out $100,000 of federal income tax. [no] But a company can't deduct its federal income tax on its federal income tax return. It's an expense on the books only, [add] so add it back. [trap] And here's a trap. Sometimes the question gives you book income before tax. Then the tax was never taken out, so don't add it back.

## Your turn with Polar (try)

```screen
# What is Polar's taxable income?
[left 60]
table
- @f1 Net income, after tax | $400,000
- @f2 Federal income tax expense | $100,000
- @f3 Tax-exempt interest | $15,000
- @f4 Premiums on officers' life insurance | $8,000
- @f5 Extra tax depreciation | $25,000
- @f6 Fines | $5,000
[right]
countdown
```

Here's everything you need for Polar. [f1] Its net income, [f2] and its federal income tax. [f3] It earned $15,000 of interest on municipal bonds. [f4] It paid $8,000 for life insurance on its officers, and Polar is the one that collects. [f5] Its tax depreciation was $25,000 more than its book depreciation. [f6] And it paid $5,000 of fines. Put each one in its box. [stop] Stop the video here, and work it out. [pause 8]

## Polar, one step at a time (bridge)

```screen
# From $400,000 on the books to $473,000
bridge h=470 min=350 max=520 $
- @a (start) Net income | 400
- @b Federal income tax | +100
- @c Life insurance | +8
- @d Fines | +5
- @e Tax-exempt interest | -15
- @f Extra depreciation | -25
- @g (total) Taxable income | 473
small @a In thousands of dollars. The bars start at $350.
--- @wrong
# Three ways to miss it
table If you got | You probably
- @x1 $373,000 | Left out the federal income tax
- @x2 $503,000 | Added the tax-exempt interest
- @x3 $523,000 | Added the depreciation
```

[a] Start with net income, $400,000. [b] Add back the federal income tax, $100,000. [c] Next, the life insurance. When a company will collect on the policy, it can't deduct the premiums. The books took them as an expense, so add back $8,000. [d] The fines work the same way. Add $5,000. Now the ones that go down. [e] The books counted $15,000 of interest that the return never taxes, so subtract it. [f] And the return takes $25,000 of depreciation that the books don't have yet. Subtract that, too. [g] You land on $473,000, and now you know where the gap came from. [wrong] If you missed it, check here. [x1] $373,000 leaves out the federal income tax. [x2] $503,000 adds the interest. The word income makes people want to add it, but it's already in there. [x3] And $523,000 adds the depreciation. The return deducts more, so taxable income has to go down.

## The form itself (form)

```screen
# The same steps, in the order of the form
[left 62]
doc Schedule M-1 ;; Polar Co., 2026
- @l1 1. Net income per books | 400,000
- @l2 2. Federal income tax per books | 100,000
- @l5 5. Expenses not on this return | 13,000
- (total) @l6 6. Total | 513,000
- @l7 7. Income not on this return | 15,000
- @l8 8. Deductions not on the books | 25,000
- (total) (hl@l10+0.6) @l10 10. Line 6, less lines 7 and 8 | 473,000
[right]
list plain
- @up Lines 1 to 5 **add**
- @dn Lines 7 and 8 **subtract**
- @l3 Line 3: a net capital loss
- @l4 Line 4: income only on the return
```

Here's how it looks on the form. [l1] Line 1 is net income, [l2] and line 2 is the federal income tax. [l5] Line 5 has the expenses that the return won't take, so the insurance and the fines go together, $13,000. [up] Everything down to there adds, [l6] for $513,000. [l7] Line 7 is income that the return doesn't count. [l8] Line 8 is deductions that the books don't have. [dn] Those two subtract. [l10] And line 10 is your answer, $473,000. Polar didn't need two of the lines. [l3] Line 3 is for a net capital loss, which a corporation can't deduct this year. [l4] And line 4 is for income that only the return counts, like that early rent.

## What stays off the form (off)

```screen
# Three things that do not belong on it
table | Why not
- @s State income tax | The return deducts it, too
- @d Dividends-received deduction | It comes ==@stop after Schedule M-1 ends==
- @n Net operating loss deduction | It comes after, too
--- @who
# Big companies file a longer one
timeline 0..20 pad=60
- @ten 10 $10 million ;; Total assets on the last day of the year
- @m1 span green 0..10 Schedule M-1
- @m3 span gray 10..20 Schedule M-3
text @split Schedule M-3 splits each difference into **temporary** and **permanent**
```

Now, what doesn't go on it? The exam likes to offer you these. [s] State income tax. The books deduct it, and so does the return, so there's no difference to explain. [d] The dividends-received deduction. That one is only on the return, so you'd think it belongs in a box. But Schedule M-1 [stop] stops at taxable income before special deductions, and this is one of them. [n] It stops before the deduction for a net operating loss, too. [who] And not every company files this form. [ten] Look at total assets on the last day of the year. [m1] Under $10 million, it's Schedule M-1, and the very smallest can skip even that. [m3] At $10 million or more, it's Schedule M-3. [split] That one is a lot longer, and it splits every difference into temporary and permanent. The steps are the same.

## Two adjustments for one asset (goodwill)

```screen
# Goodwill: the return is steady, and the books wait
text @buy Bear's goodwill: $900,000 ÷ 15 years
columns h=380 $
- (legend) gray Amortized on the return
- (legend) green Written down on the books
- @y1 2026 | 60000 | 0
- @y2 2027 | 60000 | 0
- @y3 2028 | 60000 | @imp 200000
--- @adj
# In 2028, Bear needs two adjustments
table Schedule M-1 | 2026 | 2027 | 2028
- @m1 Only on the return | (60,000) | (60,000) | (60,000)
- @m2 Only on the books | 0 | 0 | 200,000
- (total) @m3 Adjustment | (60,000) | (60,000) | 140,000
```

Some items need two adjustments in the same year. Goodwill is the one to know. In January 2026, Bear Co. buys a competitor's assets, and [buy] $900,000 of the price is for goodwill. On the return, Bear takes it over 15 years. [y1] That's $60,000 a year. [y2] On the books, a public company doesn't amortize goodwill at all. It waits, and tests it for impairment. [y3] Then in 2028, [imp] the books write off $200,000. [adj] So what goes on Schedule M-1? [m1] Every year, there's $60,000 that's only on the return, so subtract it. [m2] In 2028, there's a $200,000 loss that's only on the books, so add it back. And don't stop subtracting the $60,000. [m3] For 2028, that's a net addition of $140,000.

## The whole form on one screen (recap)

```screen
# From book income to taxable income
recap
- @r1 Net income | @r1 Check: after tax, or before?
- @r2 Federal income tax | @r2b Add, if it was taken out
- @r3 Expenses only on the books | @r3b Add
- @r4 Income only on the return | @r4b Add
- @r5 Income only on the books | @r5b Subtract
- @r6 Deductions only on the return | @r6b Subtract
```

Here's all of it. [r1] Start with net income, and check whether it's after tax or before. [r2] If the federal income tax was taken out, [r2b] add it back. [r3] Expenses that are only on the books, [r3b] add. [r4] Income that's only on the return, [r4b] add. [r5] Income that's only on the books, [r5b] subtract. [r6] And deductions that are only on the return, [r6b] subtract. Then stop, before the special deductions.

## Your turn (question)

Now you try one from the book. Panda has some goodwill, and this year, something happened to it on the books. Find what's only on the books, and what's only on the return, and put the two together. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda adds one amount and subtracts the other
[left 54]
table Panda's goodwill | Adjustment
- @a Impairment loss ;; Only on the books | $400,000
- @b Amortization ;; Only on the return | (100,000)
- (total) @c Net addition | $300,000
[right]
answers
- @ok Add $300,000
- @x1 Subtract $100,000 ;; Lets the return deduct the loss
- @x2 Subtract $300,000 ;; Backward
- @x3 Add $400,000 ;; Leaves out the amortization
```

[a] The impairment loss is only on the books. It lowered book income by $400,000, and the return doesn't allow it, so add it back. [b] The amortization is only on the return. That's $100,000 more of deductions, so subtract it. [c] Together, that's a net addition of $300,000. [ok] Now the wrong answers. [x1] The first one subtracts the amortization, but it forgets that the impairment loss isn't deductible. [x2] The second one has the right amount, going the wrong way. The books took the bigger hit, so taxable income has to be higher than book income. [x3] And the third one adds back the loss, but forgets that the return is still taking its $100,000.

## Where to go next (outro)

So ask who counted it, and then go from the books to the return. [links] The full chapter is free on cpabear.com, along with practice questions, and simulations on this exact form. [next] In the next video, we'll open one of those simulations. Somebody else filled in the form, and you'll have to find what's wrong with it. [date] See you there.
