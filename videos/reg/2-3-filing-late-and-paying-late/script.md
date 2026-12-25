---
number: 2.3
title: Filing late // and paying late
subtitle: Two penalties, worked one month at a time
bear: hourglass
links: Federal Tax Procedures: the chapter, its practice questions, and a simulation
---

## One of them pays ten times more (hook)

```screen
# They paid on the same day, so why the difference?
[left 60]
table  | Nora | Theo
- @owe Tax still owed | $10,000 | $10,000
- @pay Paid it on | June 25 | June 25
- Filed the return on | @fn April 15 | @ft June 25
- (total) @pen Penalties | @pn $150 | @pt $1,500
[right]
image two-mailboxes 1:1 ;; Two bears, a sister and a brother, stand at two mailboxes in spring; one mails an envelope, and the other holds a pile of unopened mail
```

Nora and her brother Theo have the same problem. [owe] On April 15, each of them still owes $10,000 in tax, and neither one has the money. [pay] They both find it by June 25, and they pay it that day. [pen] The IRS charges Nora [pn] $150. It charges Theo [pt] $1,500. That's ten times as much, for the same debt, paid on the same day. The only difference is that [fn] Nora filed her return on time, and [ft] Theo waited until he had the money. [title] In this video, we'll work through the penalty for filing late, the penalty for paying late, and what happens when you do both.

## Start with the unpaid tax (base)

```screen
# Both penalties start from the tax that is still unpaid
stack max=30000 Nora's tax for the year, $30,000
- @w gray 20000 $20,000 ;; Withheld from her pay
- @u green 10000 $10,000 ;; Unpaid on April 15
[left 50]
note @b What the rates apply to ;; The $10,000, not the $30,000
[right]
note @z If a refund is due ;; Both penalties are zero
```

Before you use a rate, you need to know what it applies to. Nora's tax for the year is $30,000. [w] Her employer already took $20,000 out of her pay, and that counts as paid on time. [u] So on April 15, $10,000 is still unpaid. [b] Both penalties are charged on that $10,000. If you use the full $30,000, your answer comes out three times too big, and that number will be one of the choices. [z] It also means that if she'd had a refund coming, there'd be nothing to charge, and both penalties would be zero.

## Count the months (months)

```screen
# A few days in a new month count as a whole month
timeline 0..3 pad=80
- @m1 span gray 0..1 Month 1
- @m2 span gray 1..2 Month 2
- @m3 span green 2..3 Month 3
- @due 0 April 15 ;; Due
- @p1 1 May 15
- @p2 2 June 15
- @paid 2.33^ June 25 ;; They pay
text @n 2 months and 10 days ==@n2 is 3 months==
```

Next, count the months. The clock starts on [due] April 15, the day the return was due. [m1] The first month ends on [p1] May 15, [m2] and the second one ends on [p2] June 15. [paid] They paid on June 25, which is only 10 days into the next one. [m3] But a part of a month counts as a whole month. [n] So two months and 10 days [n2] is three months. Most of the mistakes on these questions happen right here, so count on your fingers if you need to.

## Paying late is slow (pay)

```screen
# Paying late costs half a percent a month
eq 0.5% | @m × 3 months | @b × $10,000 | @r = $150
[left 50]
note @cap Where it stops ;; At 25% of the unpaid tax
[right]
table tight It can change |
- @lev After a notice of intent to levy | 1%
- @ins On a payment plan | 0.25%
```

Paying late is the slow one. It's half of one percent a month. So for Nora, that's half a percent, [m] times three months, [b] times $10,000. [r] That's $150, and since she filed on time, it's the only one of the two that she pays. Interest is extra. [cap] It keeps on growing until it reaches 25% of the unpaid tax. Two things can change the rate. [lev] If the IRS sends a notice that it's about to take her property, the rate doubles to 1%. [ins] And if she filed on time and sets up a payment plan with the IRS, it drops to a quarter of a percent.

## Filing late is fast (file)

```screen
# Filing late costs 5% a month, and it covers both
columns h=430 $ stacked bare
- (legend) green Filing late, $450 a month
- (legend) gray Paying late, $50 a month
- @c1 Month 1 | 450 | 50
- @c2 Month 2 | 450 | 50
- @c3 Month 3 | 450 | 50
text @sum Theo owes $1,350 for filing, and $150 for paying: ==@tot $1,500==
```

Filing late is the fast one. It's 5% a month, so ten times as fast. Now, Theo did both. You might think that he pays five and a half percent, but he doesn't. [c1] When both penalties hit the same month, the paying part comes out of the filing part. So in the first month, 5% of $10,000 is $500. $50 of that is for paying late, and the other $450 is for filing late. [c2] The second month is the same, [c3] and so is the third. [sum] That gives him $1,350 for filing late, plus the same $150 that Nora has for paying late. [tot] Together, it's $1,500, which is just 5%, times three months, times $10,000.

## So file, even if you can't pay (time)

```screen
# The first five months are the expensive ones
chart h=440 x=0..12 y=0..30:10 % xt="0 April 15, 5 5 months, 12 12 months"
- @theo line green 0,0 5,25 12,28.5 at=6.6,22.7 ;; Files nothing
- @nora line gray 0,0 12,6 at=8,8 ;; Files on time
- @five vline gray 5
text @adv No money yet? ==@adv+3 File anyway==
```

Here are the two of them over a whole year, if nobody pays anything. The numbers are percentages of the unpaid tax. [nora] Nora's line hardly moves. After 12 months, she's at 6%. [theo] Theo's line shoots up. [five] After five months, it's at 25%, and that's where the filing penalty stops growing. From there, only the slow one goes on. [adv] So what would you tell a client who has the return ready but doesn't have the money? File it anyway. Sending it costs nothing, and it stops the penalty that really hurts.

## A small debt, and a very late return (small)

```screen
# After 60 days, a small debt has a minimum
[left 58]
table tight Uma files 3 months late | 
- @o Tax she still owes | $300
- @c 5% × 3 months × $300 | $45
- @min The minimum | $535
- (total) @l The lesser of $535 and $300 | $300
[right]
note @k When it applies ;; More than 60 days late
```

What if the debt is small? Uma files three months late, [o] and all she owes is $300. [c] 5% for three months is only $45. That's not much of a reason to hurry. [k] So when a return is more than 60 days late, there's a minimum. [min] It's $535 for returns due in 2027, or all of the unpaid tax, whichever is less. [l] Here, that's the $300. She ends up paying a penalty as big as the tax. For Theo, it makes no difference, because $1,350 is already more than the minimum.

## What an extension gives you (extend)

```screen
# An extension moves the filing date, not the payment date
timeline 0..6 pad=80
- @a 0 April 15 ;; Pay by now
- @s span green 0..6 6 more months to file
- @b 6 October 15 ;; File by now
stack max=30000 Nora's tax, $30,000
- @w gray 20000 $20,000 ;; Paid by April 15: 67%
- (hatch) 10000 $10,000 ;; Unpaid
- (mark) @n 27000 90%
```

Now, couldn't they just ask for more time? They could. Form 4868 [s] gives you six more months, [b] until October 15. But that's six months to file. [a] The money is still due on April 15. If you pay after that, you owe interest, and usually the paying penalty, too. There's one way out, and it's a test on the exam. [n] If you've paid at least 90% of the tax by April 15, and you pay the rest with the return by October 15, the IRS presumes that you had a good reason, so there's no paying penalty. [w] Nora paid $20,000 of $30,000. That's 67%, so an extension wouldn't have saved her the $150.

## Try one (try)

```screen
# What does Ben owe in penalties?
[left 60]
table tight Ben has no extension | 
- @t Tax for the year | $60,000
- @w Withheld | $48,000
- @l Files and pays | May 20
[right]
countdown
--- @work
# Two months, on $12,000
table
- @un Unpaid: $60,000 - $48,000 | $12,000
- @mo April 15 to May 20 | 2 months
- @p Paying late: 0.5% × 2 × $12,000 | $120
- @f Filing late: 5% × 2 × $12,000, less $120 | $1,080
- (total) @s Both | $1,200
```

Your turn. Ben has no extension. [t] His tax is $60,000, [w] and $48,000 was withheld. [l] He files and pays on May 20. How much does he owe for paying late, and how much for filing late? [stop] Stop the video here, and work it out. [pause 8] [work] Let's see. [un] The unpaid tax is $12,000. [mo] From April 15 to May 20 is a month and five days, so that's two months. [p] For paying late, it's half a percent, times two, times $12,000, so $120. [f] For filing late, 5% for two months is $1,200, less that $120, so $1,080. [s] Both together, $1,200.

## All of it on one screen (recap)

```screen
# Filing late, and paying late
recap
- @r1 What you multiply by | @r1b The unpaid tax
- @r2 How you count | @r2b A part of a month is a month
- @r3 Paying late | @r3b 0.5% a month
- @r4 Filing late | @r4b 5% a month, including the 0.5%
- @r5 An extension | @r5b More time to file, not to pay
```

Let's put it together. [r1] You multiply by [r1b] the unpaid tax, not all of it. [r2] When you count, [r2b] a part of a month is a month. [r3] Paying late is [r3b] half a percent a month. [r4] Filing late is [r4b] 5% a month, and that already includes the half percent. [r5] And an extension [r5b] gives you more time to file, but not to pay.

## Your turn (question)

Now one from the book. Morgan got an extension, and then filed and paid in July. So look at the tax that was paid by April 15, and decide if the 90% rule helps. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 84% is not 90%
[left 50]
table tight
- @w Paid: $42,000 ÷ $50,000 | 84%
- @u Unpaid on April 15 | $8,000
- @m Months, to July 10 | 3
- (total) @p 0.5% × 3 × $8,000 | $120
[right]
answers
- @x1 $0 ;; Needs 90% paid
- @ok $120 ;; Half a percent a month
- @x2 $750 ;; On the full $50,000
- @x3 $1,200 ;; 5% is for filing late
```

[w] By April 15, Morgan had paid $42,000 of $50,000. That's 84%, so the 90% rule doesn't help. [u] The unpaid part is $8,000. [m] From April 15 to July 10 counts as three months. [p] Half a percent, times three, times $8,000, is [ok] $120. Now the others. [x1] Zero would be right with 90% paid. [x2] $750 uses the whole $50,000. [x3] And $1,200 uses 5%, which is the rate for filing late. Morgan filed in July, but with an extension, July isn't late.

## Where to go next (outro)

So if you remember one thing, remember to file, even when you can't pay. [links] The chapter on cpabear.com has more worked examples, along with practice questions, and a simulation where you work out both penalties from a client's records. It's all free. [next] In the next video, the return is on time, and the tax on it is wrong. One person was careless, and one person lied, and it's 20% for one, and 75% for the other. [date] See you there.
