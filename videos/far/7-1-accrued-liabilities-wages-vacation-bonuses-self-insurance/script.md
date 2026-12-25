---
number: 7.1
title: Accrued liabilities: // wages, vacation, // bonuses, self-insurance
subtitle: What a company owes before any bill arrives
bear: tcp
strip: Wages | Bonus | Vacation | Medical claims
question: MCQ-FAR-00327
links: Current Liabilities: the chapter, practice questions, and simulations
---

## No bills in the mail (hook)

```screen
# December 31, Year 1, at Panda Industries
cards
- @w :hammer: Wages ;; Days worked, // but not paid
- @b :trophy: A bonus ;; To be paid // in March
- @v :sun: Vacation ;; Days earned, // but not taken
- @m :stethoscope: Medical care ;; Panda pays // for it itself
text @none Bills received: none
big @q What does Panda owe tonight?
```

It's December 31 at Panda Industries, and there isn't a single bill in the mail. But look at what's happened. [w] People have worked days that nobody has paid them for. [b] The managers have earned a bonus. [v] There are vacation days that nobody has taken yet. [m] And some employees have been to the doctor, on a plan that Panda pays for itself. [none] Nobody has asked for any of that money. [q] So how much does Panda owe tonight? [title] In this video, you'll learn how to work out each piece, and how to spot the costs that look the same but don't belong. At the end, we'll add it all up.

## One test for all four (rule)

```screen
# The test is what has happened by year-end
timeline 0..10
- @work 2 The work is done
- @ye 6 December 31 ;; Panda records // the cost and the debt
- @paid 9 The money goes out
- @span span green 2..9 An accrued liability
note @no If it has not happened yet ;; There is nothing to owe, however sure you are that it will.
```

One test covers all four. A liability is an obligation that exists today, because of something that has already happened. [work] So look for the event. Somebody did the work, or earned the day off, or saw the doctor. [paid] The cash goes out later, maybe much later. [span] In between, Panda owes the money, and that's an accrued liability: a cost that's been incurred, but not paid. [ye] So at year-end, Panda records the cost and the debt, even with no bill. [no] And it works the other way, too. If the event hasn't happened yet, there's nothing to owe, however sure you are that it's coming. Hold on to that one. It decides most of what the exam asks here.

## Wages: count the days (wages)

```screen
strip 1
strip done 1 @calc $40,000
# Payday is in Year 2, but the work is not
[left 60]
svg h=350
<g data-at="start+0.4" data-fx="fade">
<text class="ax" x="93" y="34" text-anchor="middle">Mon</text>
<text class="ax" x="279" y="34" text-anchor="middle">Tue</text>
<text class="ax" x="465" y="34" text-anchor="middle">Wed</text>
<text class="ax" x="651" y="34" text-anchor="middle">Thu</text>
<text class="ax" x="837" y="34" text-anchor="middle">Fri</text>
</g>
<rect data-at="four+0.0" data-fx="fade" data-hide="1" x="4" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="four+0.2" data-fx="fade" data-hide="1" x="190" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="four+0.4" data-fx="fade" data-hide="1" x="376" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="four+0.6" data-fx="fade" data-hide="1" x="562" y="60" width="178" height="132" rx="8" fill="var(--tint)" />
<rect data-at="six+0.00" data-fx="fade" data-hide="1" x="748" y="60" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.15" data-fx="fade" data-hide="1" x="4" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.30" data-fx="fade" data-hide="1" x="190" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.45" data-fx="fade" data-hide="1" x="376" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.60" data-fx="fade" data-hide="1" x="562" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<rect data-at="six+0.75" data-fx="fade" data-hide="1" x="748" y="200" width="178" height="132" rx="8" fill="var(--track)" />
<g data-at="start+0.4" data-fx="fade">
<path class="gr" d="M0 56H930M0 196H930M0 336H930M0 56V336M186 56V336M372 56V336M558 56V336M744 56V336M930 56V336" fill="none" />
<text x="93" y="138" text-anchor="middle" font-weight="500">Dec 28</text>
<text x="279" y="138" text-anchor="middle" font-weight="500">29</text>
<text x="465" y="138" text-anchor="middle" font-weight="500">30</text>
<text x="651" y="138" text-anchor="middle" font-weight="500">31</text>
<text x="837" y="138" text-anchor="middle" font-weight="500">Jan 1</text>
<text x="93" y="278" text-anchor="middle" font-weight="500">4</text>
<text x="279" y="278" text-anchor="middle" font-weight="500">5</text>
<text x="465" y="278" text-anchor="middle" font-weight="500">6</text>
<text x="651" y="278" text-anchor="middle" font-weight="500">7</text>
<text x="837" y="260" text-anchor="middle" font-weight="500">8</text>
</g>
<text data-at="pay" x="837" y="304" text-anchor="middle">Payday</text>
<path data-at="line" data-fx="fade" d="M744 12V196" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" />
[right]
list plain
- @pay $100,000 for 10 working days
- @four 4 days fall in Year 1
eq @calc $100,000 × 4/10 // **= $40,000**
--- @entry
# In January, the payment does two things
journal December 31, Year 1
- @entry Dr Wages expense | 40,000
- @c1 Cr Wages payable | 40,000
stack max=100 January 8, Year 2: Panda pays $100,000
- @j1 gray 40 $40,000 ;; Pays off the liability
- @j2 green 60 $60,000 ;; Year 2's expense
```

Start with wages. Panda pays its people every other Friday, for the ten working days that end that day. [pay] The next payday is January 8, and it'll be $100,000. [line] But the year ends on Thursday, right here. [four] By then, everyone has worked four of the ten days. Panda owes them for those four, and it doesn't matter that payday is next year. [calc] Four tenths of $100,000 is $40,000. [six] The other six days haven't been worked yet, so nobody is owed anything for them. Count the working days, not the days on the calendar, and stop at year-end. [entry] On December 31, debit wages expense for $40,000, [c1] and credit wages payable. Then comes payday, when $100,000 leaves the bank, and it does two things. [j1] $40,000 of it pays off the liability, so debit wages payable. [j2] The other $60,000 is Year 2's expense.

## The bonus: read the plan (bonus)

```screen
strip 2
strip done 2 @f3 $60,000
# The bonus is in its own formula
[left 46]
doc Bonus plan ;; For Year 1, paid in March
- @plan Managers share | 25%
- @after (hl@after) Of income | after the bonus
- @inc Income before it | $300,000
[right]
eq @f1 B = 25% × ($300,000 - B)
eq @f2 1.25 B = $75,000
eq @f3 **B = $60,000**
small @check Check: $240,000 is left, and 25% of it is $60,000
--- @three
# One plan, worded three ways
table 25% of income... | Formula | Bonus
- @n1 Before the bonus | 25% × $300,000 | $75,000
- @n2 After the bonus | 25% × ($300,000 - B) | $60,000
- @n3 After the bonus and taxes ;; The tax rate is 20% | 25% × ==@eighty 80%== × ($300,000 - B) | @n3b $50,000
```

Next, the bonus. [plan] Panda's managers share 25% of the year's income. They'll be paid in March, but they earned it in Year 1, so it's an expense of Year 1. The accrual is easy. The wording is what gets people. [inc] Income before the bonus is $300,000. So is the bonus just 25% of that? [after] Look at the plan. It says 25% of income after the bonus. So you need the bonus to find the bonus, and that takes a little algebra. [f1] Call the bonus B. It's 25% of $300,000 minus B. [f2] Put the Bs together, and 1.25 times B is $75,000. [f3] So the bonus is $60,000. [check] Always check it. Take $60,000 away, and $240,000 is left. 25% of that is $60,000, so it works. [three] The same 25% can give you three answers. [n1] If the bonus is based on income before the bonus, it's $75,000. [n2] After the bonus, it's $60,000. [n3] And some plans take off income taxes as well. The bonus is deductible, so with a 20% tax rate, [eighty] 80% of what's left after the bonus is left after tax. Put that in the formula, [n3b] and you get $50,000. A question can offer you all three, so read the plan twice.

## Vacation, and the sick day exception (vacation)

```screen
strip 3
strip done 3 @amt $30,000
# Accrue time off when all four are true
list numbers
- @c1 The work behind it has been **done**
- @c2 The days **vest** or **accumulate** ;; @def Vest: paid even if you leave. Accumulate: carried into next year.
- @c3 Payment is **probable**
- @c4 The amount can be **estimated**
--- @days
# Panda owes for the days still left
stack max=500 500 vacation days earned
- @days gray 350 350 days ;; Taken, and already paid
- @left green 150 150 days ;; Not taken
eq @amt 150 days × $200 a day | **= $30,000**
note @sick Sick days are the exception ;; @sick2 If they accumulate but do not vest, Panda may accrue them, or leave them out.
```

Third, vacation. Every time employees work, they earn a little time off with pay, and Panda owes them for it. It accrues that when four things are true. [c1] The work has been done. [c2] The days vest, or they accumulate. [def] Those two words matter. Days vest when you're paid for them even if you leave. They accumulate when the days you don't use carry into next year. [c3] Third, payment is probable. [c4] And fourth, you can estimate the amount. [days] Panda's vacation days vest. This year, employees earned 500 of them, and took 350. Those were paid along with their wages. [left] That leaves 150, [amt] and at $200 a day, Panda owes $30,000. [sick] Now, the exception, and the exam loves it. Employees also have 50 sick days left over. They accumulate, but they don't vest, so if you leave, you lose them. [sick2] For sick days like that, the accrual is optional. Panda leaves them out. But if sick days are paid in cash when you leave, they vest, and then they have to be accrued, just like vacation.

## Self-insurance: only what has happened (claims)

```screen
strip 4
strip done 4 @sum $20,000
# Panda pays the doctors itself
stack max=40 Employees' medical claims
- @filed green 12 $12,000 ;; Filed, but not paid
- @ibnr green 8 $8,000 ;; Not filed yet
- @next (hatch) 20 Next year's visits ;; @nextno No liability
list
- @called The second part is **IBNR**: incurred but not reported
- @sum Panda owes $12,000 + $8,000 = **$20,000**
--- @fire
# Accrue it, or leave it out?
table | Happened by // December 31? | Accrue it?
- @t1 A visit in December, claim filed in January | @a1! Yes | @a1! **Yes**
- @t2 A visit that is likely in January | @a2! No | @a2! **No**
- @t3 A fire at a warehouse with no insurance | @a3! No | @a3! **No**
```

Last, the medical care. Panda doesn't buy health insurance for its employees. It pays their medical costs itself, and that's called self-insurance. [filed] At year-end, employees have filed $12,000 of claims that Panda hasn't paid. That one's easy. [ibnr] But some people saw a doctor in December, and haven't sent anything in. From past years, Panda estimates those claims at $8,000. [called] They're known as {IBNR|I B N R}, for incurred but not reported. Those visits have already happened, so as long as the claims are probable and can be estimated, Panda accrues them too. [sum] So the liability is $20,000. [next] What about next year's visits? There will be some, for sure. [nextno] But they haven't happened, so there's nothing to accrue. [fire] Here are three cases. Give your answer before I do. [t1] A visit in December, with the claim filed in January. [pause 1.5] [a1] Accrue it. The visit is what counts, not the paperwork. [t2] A visit that'll probably happen in January. [pause 1.5] [a2] Leave it out. [t3] And a fire, at a warehouse that Panda chose not to insure. There hasn't been one yet, but there could be. [pause 1.5] [a3] Leave it out. Taking a risk isn't the same as owing money. Self-insurance creates no liability until something happens.

## The whole list (recap)

```screen
# What Panda owes on December 31
table Accrued liability | What to look for | Amount
- @r1 Wages | Days worked before year-end | @r1 $40,000
- @r2 Bonus | What the plan takes off first | @r2 60,000
- @r3 Vacation | Days earned, less days taken | @r3 30,000
- @r4 Medical claims | Care received, filed or not | @r4 20,000
- @rt (double) (hl@rt) Total | | @rt! $150,000
```

And there's Panda's year-end list. [r1] For wages, count the working days before year-end. [r2] For the bonus, read what the plan takes off first. [r3] For vacation, take the days earned, less the days taken. [r4] For medical claims, include the care that people have already had, whether they've filed or not. [rt] That's $150,000, without a single bill.

## Your turn (question)

Now you try one from the book. Polar Co. pays its president a bonus, and you have to find it. Read what the plan takes off first, and then write the formula. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar accrues $33,000
[left 56]
eq @f1 B = 10% × 75% × ($473,000 - B)
eq @f2 1.075 B = $35,475 | @f3 so **B = $33,000**
table fit Check it | Amount
- @c1 After the bonus | $440,000
- @c3 After taxes, at 25% | 330,000
- @c4 The president's 10% | 33,000
[right]
answers
- @x1 $32,250 ;; Taxes the full $473,000
- @ok $33,000
- @x2 $43,000 ;; Takes off only the bonus
- @x3 $47,300 ;; Takes off neither one
```

This plan takes off both the bonus and the taxes, so it's the third wording you saw. [f1] The tax rate is 25%, so 75% of what's left after the bonus is left after tax. The president gets 10% of that. [f2] 10% of 75% is 7.5%. Put the Bs together, and 1.075 times B is $35,475. [f3] [ok] So the bonus is $33,000. Now check it. [c1] Take off the bonus, and $440,000 is left. [c3] After taxes at 25%, it's $330,000. [c4] 10% of that is $33,000, so it works. Now the wrong answers. [x1] $32,250 takes taxes on the full $473,000, as if the bonus weren't deductible. [x2] $43,000 takes off the bonus, but forgets the taxes. [x3] And $47,300 is 10% of income before both of them.

## Where to go next (outro)

That's what a company owes before anyone sends a bill. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you fix a draft list a lot like Panda's. [next] In the next video, a company decides to close a plant, and you'll see why the decision alone puts nothing on the balance sheet. [date] See you there.
