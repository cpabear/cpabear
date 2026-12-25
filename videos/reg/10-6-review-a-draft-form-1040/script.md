---
number: 10.6
title: Simulation: // review a draft Form 1040
subtitle: Trace each line back to its paper
bear: textbook
strip: Wages | Interest | Dividends and gain | Income | Deductions
links: This simulation, more like it, and the chapter
---

## The right number from the wrong box (hook)

```screen
[left 50]
doc Form W-2 ;; Ferelith Tideswell, 2026
- @a Box 1, wages | 84,300
- (hl@pick) @a+0.3 Boxes 3 and 5 | 91,500
- @a+0.6 Box 12, code D | 7,200
- @a+0.9 Box 12, code V | 5,200
- @a+1.2 Box 12, code DD | 9,640
- @a+1.5 Box 17, state tax | 4,900
[right]
# Which one goes on her return?
doc Draft Form 1040 ;; Line 1a
- (hl@pick) @d Wages | 91,500
```

[a] This is Ferelith's W-2. It has six different numbers on it, and only one of them is the wages on her tax return. [d] A seasonal preparer has drafted that return, and here's the wage line, $91,500. [pick] Is that number on the W-2? Yes, it is. So did the preparer get it right? No. It's a real number, from the wrong box. [title] That's what makes a review hard. Nothing looks made up. In this video, we'll work a whole simulation together, and you'll trace every line of a draft Form 1040 back to where it came from.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,230,940,1400 ;; 1
- @colb (until@colc) box 693,1092,339,497 ;; 2
- @colc box 1032,1092,801,497 ;; 3
[right]
list numbers
- @exh Exhibits ;; The draft, the forms, and the notes
- @colb Column B ;; The amount that belongs there
- @colc Column C ;; What went wrong, if anything
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. If you watched the first video, you've seen this one before. It's linked below. [exh] There are three exhibits: the draft return, her tax forms, and the notes from a meeting with her. [open] Click one, and it opens beside the task. Part 1 has five lines from the return. [colb] In column B, you enter the amount that belongs there. [colc] In column C, you pick what went wrong, from a list. And one choice on that list is that nothing's wrong. Scroll down, and part 2 asks for four totals, after your corrections.

## Work in the order of the form (plan)

```screen
# Why can't you start with the deductions?
timeline 0..8 pad=110
- @f1 0 Income ;; Five lines
- @f2 2 Adjustments ;; Schedule 1
- @f3 4 AGI
- @f4 6 Deductions ;; Some need AGI
- @f5 8 Taxable income
table For each line, ask | Where to look
- @q1 Which box did this come from? | @q1b Her tax forms
- @q2 What does the form not know? | @q2b The meeting notes
```

Before you touch a number, think about the order. [f1] Fix the income first, [f2] and then the adjustments. [f3] That gives you adjusted gross income, or AGI. [f4] Some of the deductions depend on it, so if you do those first, you'll do them twice. [f5] And taxable income comes last. Then ask two questions about every line. [q1] Which box did this number come from? [q1b] You'll find that on her forms. [q2] And what is there that the form doesn't know? [q2b] That's what the notes are for.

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

Now it's your turn. Even if you get stuck, trying it first is what makes the rest of this stick. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and fill in every cell before you look at the correct answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Wages (wages)

```screen
strip 1
# Box 5 still has her 401(k) money in it
stack max=91500 Box 5: $91,500
- @b green 84300 $84,300 ;; Box 1: taxed now
- @k (hatch) 7200 $7,200 ;; Code D: her 401(k)
table | Draft | Corrected
- @r 1a, Wages | 91,500 | @ans! 84,300
text @p Problem: it uses a box that includes 401(k) deferrals
--- @codes
strip done 1 @cd $84,300
# None of the codes in box 12 change the answer
table Box 12 | What it is | What to do
- @cd Code D | Her 401(k): $7,200 | @cd2 It is already out of box 1
- @v Code V | Stock option pay: $5,200 | @v2 ==@v2+0.5 It is already in box 1==
- @dd Code DD | Cost of health insurance: $9,640 | @dd2 It is only information
```

Welcome back. Let's start with the wages. The draft has $91,500, and that's box 5, the Medicare wages. So why is it bigger than box 1? [k] Look at code D. She put $7,200 of her pay into a 401(k). She doesn't pay income tax on that now, so box 1 leaves it out. But she does pay Medicare tax on it, so box 5 keeps it in. [b] For the income tax return, you want box 1. [r] [ans] So it's $84,300, [p] and you pick the first problem on the list. [codes] Did you add or subtract anything from box 12? You don't need to. [cd] Code D, her 401(k), [cd2] is already out. [v] Code V is pay that she got from a stock option, [v2] and it's already in. [dd] Code {DD|D D} is what her health insurance cost, [dd2] and it's only there for information. But remember that code V. It comes back in a minute.

## Interest (interest)

```screen
strip done 2 @p $1,780
# One of these lines is already right
[left 42]
doc Form 1099-INT ;; Stanmoor Bank
- @i1 Box 1, interest | 1,780
- @i2 Box 2, penalty | 310
- @i3 Box 8, tax-exempt | 640
[right]
table Interest | Draft | Corrected
- @r2 2a, Tax-exempt | 640 | @a2! 640
- @r1 2b, Taxable | 1,470 | @a1! 1,780
text @ne 2a: no error
text @p 2b: it subtracts an amount that belongs on Schedule 1
```

Next, the interest. [i3] Box 8 is tax-exempt, $640. [r2] It goes on line 2a, where the IRS can see it, but nobody adds it to her income. That's what the draft did, [a2] so the answer is $640, [ne] with no error. Don't go looking for a mistake that isn't there. [r1] Now the taxable interest. The draft has $1,470, but [i1] the bank says $1,780. What happened? [i2] She took money out of a {CD|C D} early, and the bank charged her $310. The preparer subtracted it. She does get to deduct that $310, but not here. [a1] Line 2b takes all $1,780, [p] and the penalty goes on Schedule 1. Why does it matter, if it comes off anyway? Because the IRS has the same form from the bank, and it says $1,780.

## Dividends (dividends)

```screen
strip 3
# Not everything from a fund is income
[left 42]
doc Form 1099-DIV ;; Lindale Brokerage
- @d1 Box 1a, ordinary | 2,750
- @d2 Box 2a, capital gain | 480
- @d3 Box 3, nondividend | 360
[right]
table Dividends | Draft | Corrected
- @r 3b, Ordinary | 3,110 | @ans! 2,750
text @p Problem: it includes a return of capital
eq @b $6,000 - $360 | @b2 **= $5,640 basis in the fund**
```

Now the dividends. [r] The draft has $3,110. No box says that, so somebody did some math. [d1] Box 1a is $2,750, [d3] and box 3 is $360. Add them, and there it is. But box 3 isn't a dividend. The fund is giving her some of her own money back, and that isn't income. [ans] So the line is $2,750, [p] and the problem is a return of capital. The $360 does change something, though. [b] She paid $6,000 for that fund, [b2] and now her basis is $5,640. [d2] And box 2a, the capital gain distributions, goes on the next line.

## The gain on her shares (gain)

```screen
strip 3
# She is already taxed on part of this
stack max=14600 She sold the shares for $14,600
- @paid gray 8000 $8,000 ;; What she paid
- @tax gray 5200 $5,200 ;; Taxed as pay: code V
- @g green 1400 $1,400 ;; The gain
text @basis Her basis: $8,000 + $5,200 = ==@basis+1.2 $13,200==
--- @line
strip done 3 @ans $2,750 and $1,880
# Then add what the fund paid out
table | Draft | Corrected
- @l1 Gain on the shares | 6,600 | @l1b 1,400
- @l2 Capital gain distributions | 480 | @l2b 480
- (total) @r 7a, Capital gain | $7,080 | @ans! $1,880
text @p Problem: it uses a basis that leaves out pay already taxed
```

This one is the best part of the simulation. Ferelith sold 400 shares of her employer's stock for $14,600. The form from the broker says that her basis was $8,000. [paid] That's what she paid, 400 shares at $20 each. But read the notes. She bought them with a stock option, and on that day, they were worth $33 each. So she got $13 a share for free. [tax] That's $5,200. Does it look familiar? It's code V. Her employer put it in box 1, so she's already paying tax on it, as wages. If you use $8,000, she pays on it twice. So add it to her basis. [basis] That makes $13,200, [g] and the gain is only $1,400. [line] [l1] The draft had $6,600, [l1b] and it should be $1,400. [l2] The $480 from the fund goes on this line, too, [l2b] and the draft got that part right. [r] So line 7a isn't $7,080. [ans] It's $1,880. [p] And the problem is a basis that leaves out pay that was already taxed.

## Put the income together (agi)

```screen
strip 4
# Part 2: the adjustments, and then AGI
table tight | Draft | Corrected
- @w Wages | 91,500 | @w+0.2! 84,300
- @i Taxable interest | 1,470 | @i+0.2! 1,780
- @d Ordinary dividends | 3,110 | @d+0.2! 2,750
- @c Capital gain | 7,080 | @c+0.2! 1,880
- (total) @t 9, Total income | $103,160 | @t+0.2! $90,710
- @adj 10, Adjustments | 0 | @adj2! (310)
- (total) @agi 11a, AGI | $103,160 | @agi2! $90,400
--- @proof
strip done 4 @res AGI: $90,400
# Can you explain the difference?
bridge h=440 min=0 max=103160 $
- @b1 (start) Draft AGI | 103160
- @b2 401(k) | -7200
- @b3 Option pay | -5200
- @b4 Return of capital | -360
- @b5 (total) green AGI | 90400
```

Now add up your corrected lines. [w] The wages, [i] the interest, [d] the dividends, [c] and the gain. [t] That's $90,710. Leave out the tax-exempt interest, and leave out the qualified dividends on line 3a, because they're already inside of 3b. [adj] The draft has no adjustments, but you moved one here. [adj2] It's the $310 penalty from the bank. She gets it whether she itemizes or not. [agi] So her adjusted gross income [agi2] is $90,400. [proof] Before you go on, prove it. [b1] The draft was $103,160. [b2] Take out her 401(k) money, [b3] the option pay that was counted twice, [b4] and the return of capital. [b5] [res] That gets you to $90,400. The interest mistake doesn't show up here at all, because the $310 comes off either way. That's why you check lines, and not only totals.

## Now the deductions (deductions)

```screen
strip 5
# The $10,000 limit is out of date
stack max=11900 State and local taxes she paid in 2026
- @s1 gray 4900 $4,900 ;; Withheld, box 17
- @s2 gray 1200 $1,200 ;; April
- @s3 gray 5800 $5,800 ;; Real estate tax
table | Draft | Corrected
- @s The limit | 10,000 | @lim! 40,400
- (hl@sta+0.6) @st Her deduction | 10,000 | @sta! 11,900
--- @sched
strip done 5 @t2 $23,168
# Charity had to wait for AGI
table Schedule A | Draft | Corrected
- @sched+0.3 State and local taxes | 10,000 | 11,900
- @m Mortgage interest | 9,420 | @m2! 9,420
- @c Gifts to charity | 2,300 | @c2! 1,848
- (total) @t 12e, Itemized deductions | $21,720 | @t2! $23,168
eq @fl $2,300 - 0.5% of $90,400 | **= $1,848 to charity**
small @med Medical bills of $1,900 are under 7.5% of AGI, or $6,780
```

Now you can do the deductions. [s] For state and local taxes, the draft stopped at $10,000. That's an old limit. [lim] The tax guide in the notes says that it's $40,400 for 2026, and it only shrinks at a much higher income than hers. So add up what she paid. [s1] There's $4,900 from box 17 of the W-2. [s2] There's $1,200 that she sent the state in April. It was for 2025, but she paid it in 2026, so it counts now. [s3] And there's $5,800 of real estate tax. [st] [sta] That's $11,900. [sched] [m] The mortgage interest [m2] is fine. [c] And here's why AGI had to come first. For gifts to charity, only the part over 0.5% of AGI counts. [fl] On $90,400, that's $452, [c2] so she gets $1,848. If you use the draft AGI, you get the wrong answer. [med] What about her medical bills? She'd need more than 7.5% of AGI, and that's $6,780. She has $1,900, so leave them out. [t] The total [t2] is $23,168. That's more than the standard deduction of $16,100, so she itemizes.

## The last line (taxable)

```screen
strip done 5
# She would have paid tax on $14,208 too much
columns h=370 $
- @d gray Draft | 81440
- @c green Corrected | 67232
eq @e 15, Taxable income: $90,400 - $23,168 | **= $67,232**
```

One more line. [e] Take $23,168 from $90,400, and her taxable income is $67,232. [d] The draft said $81,440. [c] So Ferelith was about to pay tax on $14,208 that she didn't have to. And notice which way the mistakes went. Four lines of income were wrong, and one of them was too low. Two itemized deductions were wrong, one each way. You wouldn't find that by looking at the total and asking if it feels high.

## What to look for next time (recap)

```screen
# Each form has its own trap
recap
- @r1 Form W-2 | @r1b Use box 1, and add nothing
- @r2 Form 1099-INT | @r2b All of box 1, not the net
- @r3 Form 1099-DIV | @r3b Box 3 lowers the basis
- @r4 Form 1099-B | @r4b The broker may not know the basis
- @r5 Schedule A | @r5b Fix AGI first, then the floors
```

You'll see these forms again, so remember the trap in each one. [r1] On a W-2, [r1b] use box 1, and don't add anything to it. [r2] With interest, [r2b] report all of it, and put the penalty on Schedule 1. [r3] With dividends, [r3b] box 3 lowers the basis, and it isn't income. [r4] When there's a sale, [r4b] the broker may not know the real basis, so ask how she got the shares. [r5] And for the deductions, [r5b] fix AGI first.

## Where to go next (outro)

That's the whole simulation, and that's the end of this unit. [links] It's free on cpabear.com, along with more like it, and the full chapter on reviewing a Form 1040. [next] In the next video, we leave people behind, and start on corporations. The books say one number, and the tax return says another. Sometimes they catch up with each other, and sometimes they never do. [date] See you there.
