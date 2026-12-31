---
number: 2.1
title: Tips, overtime, // seniors, and car loans: // the 2025-2028 deductions
subtitle: Four new deductions, and what each one leaves out
bear: coffee
---

## Four people in a booth (hook)

```screen
# What did each of them get wrong?
[left 44]
image schedule-1a-deductions 1:1 w=430
[right]
table | What they heard
- @t Tess | No tax on her tips
- @o Arlo | No tax on his overtime
- @w Walt, 75 | $6,000 off, for his age
- @m Miles | His truck loan is deductible
```

There are four people at this booth, and each of them has heard some good news about their taxes. [t] Tess waits tables here, and she heard that there's no tax on tips. [o] Arlo repairs power lines, and he heard that there's no tax on overtime. [w] Walt is 75, and he heard that he gets a $6,000 deduction, just for his age. [m] And Miles bought a new truck, and heard that he can deduct the interest. Are they right? [title] Partly. And each one is missing something that the exam will ask about. In this video, we'll work out what all four of them really get.

## Where it comes off (where)

```screen
# The deduction comes off after AGI
[left 68]
bridge h=470 $
- @agi (start) AGI | 50,000
- @sd gray Standard deduction | -16,100
- @tip green Tips | -10,000
- @ti (total) Taxable income | 23,900
[right]
image charitable-floor-lanes 1:1 w=370
--- @fica
# Her tips still have payroll tax
[left 70]
table Tess's $10,000 of tips | Before | Now
- @i Income tax, at 12% | $1,200 | @i2 $0
- @p Payroll tax, at 7.65% | 765 | @p2 765
- (total) @tt Total | $1,965 | @t2 $765
[right]
image roth-trad-buckets 1:1 w=340
```

REG barely mentions these, so we'll start from zero. Congress wrote four new deductions, and they only last from 2025 through 2028. Take Tess, for 2026. She's single. [agi] Her adjusted gross income is $50,000, and $10,000 of that is tips. [sd] She takes off the standard deduction. That's $16,100. [tip] And then she takes off the tips, too. She doesn't have to choose. All four of these work that way. You can have them with the standard deduction, or if you itemize. [ti] So her taxable income is $23,900. But look back at the first column. Her AGI never went down. The tips are still in there. [fica] And here's what Tess missed. [i] The tips would've cost her $1,200 of income tax, [i2] and now that's gone. [p] But Social Security and Medicare still come out, [p2] and that's $765. [tt] [t2] So it's no income tax on tips. It isn't no tax.

## What counts as a tip (tips)

```screen
# Only the money left by choice is a tip
[left 46]
doc The Koala Diner ;; Table 9, party of eight
- Food | $200
- @svc Service charge, 18% | 36
- (hl@tp) @tp Tip | 20
- (total) Total | $256
[right]
list ticks
- (v@v1) @v1 The customer decided to leave it
- (v@v2) @v2 It is reported, on a W-2 or a 1099
- (v@v3) @v3 Her job is on Treasury's list
- (v@v4) @v4 No more than $25,000 a return
image ira-shares 1:1 w=280
```

So what is a tip? Look at this check. [svc] The diner adds 18% for a big table. The customer can't say no to that, so it isn't a tip. It's just part of her pay. [tp] The $20 is a tip. [v1] Somebody chose to leave it. [v2] It also has to be reported, [v3] and her job has to be on Treasury's list of jobs that get tips. A server is. But tips don't count if they come from a business like law, health, or consulting. [v4] And the most that one return can deduct is $25,000. That's the same for a married couple. It doesn't double.

## Which half (half)

```screen
# Only the extra half of overtime counts
[left 68]
stack max=75 One hour of Arlo's overtime: $75
- @reg gray 50 $50 ;; His regular pay
- @ext green 25 $25 ;; The extra half
table @y Arlo in 2026, for 400 hours | Amount
- @y All of his overtime pay | $30,000
- @d! What he can deduct | ==@d+0.6 $10,000==
note @third! At time and a half, that is a third of the pay ;; @cap The most is $12,500, or $25,000 on a joint return
[right]
image piano-store 1:1 w=360
```

Now Arlo. He makes $50 an hour. When he works more than 40 hours in a week, the law says he gets time and a half, so that's $75. [y] He did 400 hours of that this year, and made $30,000. How much of it can he deduct? [pause 1.5] It isn't $30,000. Split the hour. [reg] $50 is what he'd make for any hour. [ext] The other $25 is the extra half, and that's the only part that counts. [d] So it's 400 hours at $25, or $10,000. If a question gives you all of the overtime pay at time and a half, [third] take a third of it. [cap] The most he could deduct is $12,500, or $25,000 on a joint return. And just like tips, he still pays payroll tax on all of it.

## The slide (slide)

```screen
# Each deduction shrinks as income goes up
chart h=590 x=40..250 y=0..15000:5000 $ xt="40 , 75 $75K, 100 $100K, 150 $150K, 200 $200K, 250 Modified AGI"
- @l1 line gray 40,10000 150,10000 250,0
- @l2 line gray 40,6000 75,6000 175,0
- @l3 line gray 40,2800 100,2800 114,0
- @tess dot green 50,10000 at=44,11780 ;; Tess: $10,000
- @arlo dot green 170,8000 at=176.5,8890 ;; Arlo: $8,000
- @walt dot green 100,4500 at=104,6380 ;; Walt: $4,500
- @miles dot green 104.3,1800 at=62,1440 ;; Miles: $1,800
```

But there's one more thing that all four have to check, and it's how much they make. These deductions shrink as income goes up. You go by modified AGI, and for most people that's just their AGI. [l1] The top line is for tips and overtime. For a single person, it stays flat up to $150,000. After that, you lose $100 for every $1,000. [tess] Tess is way over here, so she loses nothing. [arlo] Arlo's at $170,000, with his other income. He's $20,000 over, so he loses 20 times $100. His $10,000 becomes $8,000. [l2] The middle line is the senior deduction. It's $6,000, and it starts to shrink much sooner, at $75,000. You lose 6% of whatever's over. [walt] Walt's at $100,000, so he's $25,000 over. That costs him $1,500, and he gets $4,500. [l3] And the bottom one's the car loan. It starts at $100,000, and it's steep. [miles] Miles is right on the edge of it, so let's get closer.

## Steps, not a slope (steps)

```screen
# The truck loan goes down in steps
chart h=440 x=99..108 y=0..3000:1000 $ xt="99 , 100 $100K, 102 $102K, 104 $104K, 106 $106K, 107.6 Modified AGI"
- @st line gray 99,2800 100,2800 100,2600 101,2600 101,2400 102,2400 102,2200 103,2200 103,2000 104,2000 104,1800 105,1800 105,1600 106,1600 106,1400 107,1400 107,1200 108,1200
- @d dot green 104.3,1800 at=104.4,2400 ;; Miles: $104,300
eq $4,300 over | @five! = 5 steps | @thou! × $200 | @ans! **= $1,000 lost**
note @new What his loan has to be ;; @new From after 2024, for a new personal vehicle, assembled in the U.S.
```

Miles paid $2,800 of interest on his truck this year. [new] The loan has to be from after 2024, on a new vehicle, for personal use, and it has to be put together in the United States. A used truck won't work. He can deduct up to $10,000 of interest a year. [st] Then, over $100,000, a single person loses $200 for each $1,000, or any part of $1,000. So it goes down in steps. [d] Miles is at $104,300. [five] How many steps is that? Four full ones, and then that last $300 costs him a whole step, too. So it's five. [thou] Five times $200 [ans] is $1,000, and he can deduct the other $1,800. The rest of them don't round up like that. This one does.

## Two on one return (joint)

```screen
# Each spouse can have a senior deduction
[left 70]
text @mg Modified AGI of $170,000 is $20,000 over ==@st+0.8 the joint $150,000==
table Walt and his wife, both over 65 | Walt | His wife
- @m The most each can take | $6,000 | $6,000
- @c 6% of the $20,000 over $150,000 | (1,200) | (1,200)
- (total) @t Senior deduction | $4,800 | $4,800
note @req If they're married, they have to file jointly ;; @req2 For the tips, overtime, and senior deductions
[right]
image firehouse 1:1 w=340
```

Now change one fact. Walt gets married. She's 70, [mg] and together they make $170,000. On a joint return, [st] every starting point doubles. So the senior deduction starts to shrink at $150,000, and they're $20,000 over. [m] Each of them gets a $6,000 deduction, [c] and each of them loses 6% of that $20,000. That's $1,200. [t] So it's $4,800 each, or $9,600 together. If she were 62, there'd only be one deduction, and only one to shrink. [req] And if you're married, you can't get around any of this with separate returns. [req2] For tips, overtime, and seniors, you have to file jointly to get anything. The only one without that rule is the car loan.

## All four together (recap)

```screen
# Four deductions, through 2028
table For a single person | The most | Shrinks above | Per $1,000 over
- @r1 Tips | $25,000 | $150,000 | $100
- @r2 Overtime, the extra half | $12,500 | $150,000 | $100
- @r3 Car loan interest | $10,000 | $100,000 | $200
- @r4 Seniors, 65 and up | $6,000 | $75,000 | $60
text @j On a joint return, ==@j+0.8 double each "shrinks above"== amount
```

Here they are together. These amounts don't go up with inflation, so they're fair game on the exam. [r1] Tips, up to $25,000, and that's for the whole return. [r2] Overtime, but only the extra half. [r3] The car loan, which goes in steps, so part of a thousand counts as a whole one. [r4] And $6,000 for each person who's 65 or older. [j] For a joint return, double the income where they start to shrink. Take them off after AGI, whether or not you itemize. And they only lower the income tax.

## One from the book (question)

Try this one, from the practice set. It's a joint return, and one of them is 67. Check two things before you start: who qualifies, and where the slide begins. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One deduction, and one slide
[left 54]
table Sam and Pat in 2026 | Amount
- @a Sam, 67 | $6,000
- @b Pat, 62 | 0
- @c 6% of the $30,000 over $150,000 | (1,800)
- (total) @d Senior deduction | $4,200
[right]
answers
- @x0 $0 ;; Starts the slide at $75,000
- @ok $4,200
- @x6 $6,000 ;; Skips the slide
- @x8 $8,400 ;; Counts Pat, too
```

[a] Sam is 67, so that's $6,000. [b] Pat is 62, and gets nothing. [c] It's a joint return, so the slide begins at $150,000. They're $30,000 over, and 6% of that is $1,800. [d] [ok] So they deduct $4,200. Now the others. [x0] If you got zero, you started at $75,000, and that's for a single person. [x6] $6,000 is right about Sam, but it forgets their income. [x8] And $8,400 gives Pat a deduction, too, three years too soon.

## Where to go next (outro)

So everybody in that booth was partly right. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with all four of these on one return. [next] In the next video, we'll take just one more dollar of income, and see how much of it is really left. Because of slides like these, it's often less than you'd think. [date] See you there.
