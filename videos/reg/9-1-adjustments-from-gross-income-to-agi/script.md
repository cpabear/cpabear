---
number: 9.1
title: Adjustments: from // gross income to AGI
subtitle: What comes off for everybody, even without itemizing
bear: graduate
---

## A shoebox of receipts (hook)

```screen
[left 44]
image shoebox 4:3 ;; A teacher, a bear, at a kitchen table in the evening, emptying a shoebox of receipts beside a stack of school papers
[right]
# Should Nell throw these away?
table
- @a Classroom supplies | $600
- @b Student loan interest | $3,100
- @c Checks to her ex-husband | $18,000
- @d Travel to a hiring fair | $900
text @ask She is ==@ask+1 not going to itemize==
```

Nell teaches fourth grade, and this is her shoebox for 2026. [a] There are supplies for her classroom, [b] and interest on her student loans. [c] There are the checks that she writes to her ex-husband, [d] and a trip to a hiring fair, to find new teachers for her school. [ask] Nell isn't going to itemize this year. So a friend tells her to throw it all away, because without itemizing, receipts are worth nothing. Is that right? [title] No, and it would cost her. In this video, you'll see which of these count for everybody, which ones count for nobody, and how they take Nell from gross income to AGI.

## Above the line (line)

```screen
# Adjustments come off first
table On the way down the return | Who gets it
- @g Gross income | 
- @adj Less: adjustments | @adj Anybody who qualifies
- (total) @agi Adjusted gross income, or AGI | 
- @ded Less: standard or itemized deductions | @ded2 Only the larger one
- (total) @ti Taxable income | 
--- @why
# A lower AGI moves the limits that come later
table | AGI of $80,000 | AGI of $60,000
- @fl Medical costs count above 7.5% | $6,000 | @fl2 $4,500
- @ce Cash gifts count up to 60% | $48,000 | @ce2 $36,000
text @both A lower ==@both floor== helps you, and a lower ceiling can hurt
```

Here's the way down a tax return. [g] You start with gross income. [adj] First, the adjustments come off, and that gets you to [agi] adjusted gross income, or AGI. [ded] Only then do you take the standard deduction, or itemized deductions, [ded2] whichever is larger. [ti] So Nell can have both. She takes her adjustments up here, and her standard deduction down there. People call the adjustments above the line, and AGI is the line. The newer deductions for tips and overtime come off below it, even if you don't itemize. [why] And AGI does more than sit in the middle. Later limits are a percentage of it. Say that adjustments take somebody from $80,000 to $60,000. [fl] Medical costs count only above 7.5% of AGI, [fl2] so that floor drops, and that's good. [ce] But cash gifts to charity have a ceiling of 60%, [ce2] and that drops, too. [both] So a lower AGI usually helps, but not every time.

## Two with a cap (caps)

```screen
# These two stop at a cap
stack @sup max=600 Classroom supplies: $600
- @cap green 350 $350 ;; An adjustment
- @rest gray 250 $250 ;; Only if she itemizes
stack @loan max=3100 Student loan interest: $3,100
- @max green 2500 $2,500 ;; An adjustment
- @lost (hatch) 600 $600 ;; Nothing
--- @who
# Check who is asking
table | Yes | No
- @e Supplies | @e1 K-12 teachers, principals, and aides ;; With 900 hours in the school year | @e2 A coach who doesn't teach ;; Can only itemize them
- @s Loan interest | @s1 The person who owes it ;; On a loan for college costs | @s2 Married, but filing separately ;; Or somebody's dependent
```

Let's open the shoebox. [sup] Nell spent $600 on supplies. For 2026, the cap is $350 for each teacher, [cap] so that much is an adjustment. [rest] Starting in 2026, the other $250 is an itemized deduction. Nell doesn't itemize, so it does nothing for her. [loan] Next, the student loans. The most that anybody can deduct is $2,500 a year, [max] and that's what she gets. [lost] The other $600 is just gone. That deduction also phases out at higher incomes, and Nell's below that. [who] The exam likes to change who's asking. [e] For the supplies, [e1] you need a teacher, a counselor, a principal, or an aide, from kindergarten through high school, with at least 900 hours. A newer law adds people who teach younger children, and the chapter covers it. [e2] A football coach who doesn't teach gets no adjustment, and has to itemize. [s] For the loan, [s1] it's the person who owes it. [s2] But it's a hard no if you're married and file separately, or if somebody else claims you as a dependent.

## The date on the decree (alimony)

```screen
# For alimony, look at the date first
[left 42]
doc Divorce decree ;; Entered ==@date May 9, 2017==
- @pay Paid each month | $1,500
- @cs For child support | 500
- (total) @al Alimony | $1,000
[right]
table The decree | Nell deducts | He is taxed
- @old Before 2019 | Yes | Yes
- @new 2019 or later | No | No
text @cash Paid in cash, and living apart
--- @trap
# Child support does not have to be called that
timeline 0..10 pad=60
- @t0 0 Now
- @t1 6.4 Their son turns 18
- @sp1 span row=1 green 0..10 $1,000 a month: alimony
- @sp2 span row=2 gray 0..6.4 $500 a month that stops: child support
text @twelve Nell deducts $1,000 × 12 **= $12,000**
```

Now the big one, the checks to her ex-husband. [pay] She sends him $1,500 a month. [cs] $500 of it is child support, and nobody ever deducts child support. [al] The other $1,000 is alimony. Can she deduct that? [date] Look at the date. [old] If the decree is from before 2019, the person who pays deducts it, and the person who gets it is taxed on it. [new] If it's from 2019 or later, neither one happens. Nell's is from 2017, so she gets the deduction. If they change an old decree later, the old rule stays, unless the change says that the new one applies. [cash] She has to pay in cash, they can't live in the same home, and the payments have to end if he dies. [trap] Here's the trap. Suppose that her decree never says child support. [t0] It just says $1,500 a month now, [t1] and $1,000 once their son turns 18. [sp2] The $500 stops because of something about the child, so it's treated as child support all along. [sp1] Only the $1,000 that keeps going is alimony. [twelve] So Nell deducts $12,000.

## Working for yourself (self)

```screen
# Half of the self-employment tax comes back
table Nell's tutoring | Amount
- @pr Net profit | $20,000
- @se Self-employment tax | $2,826
- (total) @half Half of it is an adjustment | $1,413
--- @otto
# Health insurance goes month by month
blocks 12 ;; January | December
- @ok green 8
- @no gray 4
table Otto's premiums | Months | Deducted
- @ok2 Before the new plan | 8 | $4,000
- @no2 Once his wife's plan is open to him | 4 | $0
--- @sep
# For your own plan, 25% turns into 20%
table Otto's SEP | Amount
- @s1 Net profit | $60,000
- @s2 Half of the self-employment tax | (4,239)
- @s3 What is left | $55,761
- (total) @s4 The most he can put in: 20% | $11,152
```

[pr] Nell also tutors on weekends, and she makes $20,000. [se] That costs her $2,826 of self-employment tax, [half] and half of it comes off as an adjustment. Her brother, [otto] Otto, works for himself full time, so he gets two more. One is his health insurance. He pays $500 a month. In September, his wife starts a job with a health plan that her employer helps to pay for, and he could join it. He doesn't join it, and keeps his own. [ok] For the first eight months, [ok2] he deducts all of it, $4,000. [no] From September on, [no2] he gets nothing, because he could have joined. It doesn't matter that he didn't. And the deduction can't be more than his business makes. [sep] The other one is a retirement plan, and here, it's a {SEP|sep}. The rule says 25% of pay. But when it's your own business, [s1] you start with the profit, [s2] take off half of the self-employment tax, [s3] and use 20% of what's left. [s4] For Otto, that's $11,152. It's still 25%, but of what he has left after he puts it in.

## What is on the list, and what is not (off)

```screen
# One more is in, and two are out
table | An adjustment?
- @pen The bank kept $137 of her interest ;; She cashed in a CD early | @peny Yes, all of it
- @trav Travel that her school didn't repay | @travn No, and it can't be itemized
- @mov Moving for a new job | @movn Only for the military ;; And some intelligence workers
```

There are two more things to sort. [pen] In March, Nell needed cash, so she closed a certificate of deposit early, and the bank kept $137 of her interest. [peny] That's an adjustment, and there's no cap. She reports all of the interest as income, and then takes the penalty off. [trav] The trip to the hiring fair is different. She went for her school. When you work for somebody else, and they don't pay you back, [travn] it's not an adjustment, and you can't itemize it, either. That deduction is gone for good. [mov] And moving for a new job is gone, too, [movn] except for active-duty military under orders, and some people in the intelligence community.

## Your turn with Nell (try)

```screen
# What is Nell's AGI?
[left 60]
table tight
- @f0 Gross income | $77,000
- @f1 Classroom supplies | $600
- @f2 Student loan interest | $3,100
- @f3 Checks to her ex-husband | $18,000
- @f4 Self-employment tax | $2,826
- @f5 Penalty on the CD | $137
- @f6 Travel to a hiring fair | $900
[right]
countdown
```

Now put it together. [f0] With her salary, her tutoring, and her interest, Nell has gross income of $77,000. [f1] [f2] [f3] Here's everything from the shoebox, [f4] and her self-employment tax, [f5] and the bank's penalty. [f6] Decide what comes off, and how much. [stop] Stop the video here, and work it out. [pause 8]

## From gross income to AGI (bridge)

```screen
# Her adjustments add up to $16,400
bridge h=470 min=56000 max=78000 $
- @b0 (start) Gross income | 77000
- @b1 Alimony | -12000
- @b2 Student loan interest | -2500
- @b3 Half of the tax | -1413
- @b4 Supplies | -350
- @b5 Penalty | -137
- @b6 (total) AGI | 60600
small @b0 The bars start at $56,000.
```

[b0] Start at $77,000. [b1] The alimony takes off $12,000. That's $1,000 a month, without the child support. [b2] The student loan stops at $2,500. [b3] Half of the self-employment tax is $1,413. [b4] The supplies stop at $350, [b5] and the bank's penalty comes off in full. The hiring fair isn't here at all. [b6] That leaves AGI of $60,600. So her adjustments add up to $16,400, and most of that was in the shoebox. She still gets her whole standard deduction after this.

## The list on one screen (recap)

```screen
# What comes off above the line
recap
- @r1 Classroom supplies | @r1 Up to the cap, for each teacher
- @r2 Student loan interest | @r2 Up to $2,500
- @r3 Alimony | @r3 If the decree is from before 2019
- @r4 Working for yourself | @r4 Half of the tax, insurance, your plan
- @r5 A penalty for cashing in savings early | @r5 All of it
```

Here's the list. [r1] A teacher's supplies, up to the cap. [r2] Student loan interest, up to $2,500. [r3] Alimony, if the decree is from before 2019. [r4] If you work for yourself, half of the self-employment tax, your health insurance, and your retirement plan. [r5] And the penalty when you take savings out early. Two more belong here, IRAs and HSAs, and they get the next video.

## Your turn (question)

Here's one from the book. It gives you four costs, and only one of them is an adjustment. The other three used to be deductible for a lot of people, and that's what makes them tempting. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ask who still gets each one
[left 46]
table The cost | Who still gets it
- @a Business travel | Almost nobody ;; A few, such as reservists
- @b Moving | The military ;; Some intelligence jobs
- @c Alimony | Decrees before 2019
- @d A bank's penalty | Everybody
[right]
answers
- @x1 Unreimbursed travel costs... ;; Gone for good
- @x2 Moving costs of a private-sector... ;; Not in the military
- @x3 Alimony paid under a divorce decree... ;; 2021 is too late
- @ok Interest forfeited on an early...
```

Take them one at a time. [a] An ordinary employee who pays for business trips, and isn't paid back, [x1] gets nothing. It isn't an adjustment, and it isn't an itemized deduction. [b] Moving costs are only for active-duty military, and some intelligence workers. [x2] This person has a private-sector job, so that's out. [c] Alimony depends on the date, and it has to be before 2019. [x3] This decree is from 2021, so there's no deduction for the one who pays, and no income for the one who gets it. [d] That leaves the interest that a bank keeps when you cash in a {CD|C D} early. [ok] That's an adjustment for anybody, whether they itemize or not.

## Where to go next (outro)

So before you throw away the shoebox, ask what comes off above the line. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you work out somebody's adjustments. [next] In the next video, we'll fill two jars, an HSA and an IRA, and see what happens when you put in too much. [date] See you there.
