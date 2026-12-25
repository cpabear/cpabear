---
number: 4.4
title: Traditional or Roth: // two paths to retirement
subtitle: Pay the tax now, or pay it later
bear: crystal-ball
---

## Two boxes (hook)

```screen
# Which box should Ada check?
[left 42]
image two-boxes 4:3 ;; A woman at an office desk, her pen over a form with two checkboxes, and a beach calendar on the wall
[right]
table | Traditional | Roth
- @t Pay going in | @t1 No tax yet | @r1 Taxed now
- @g The growth | @t2 Taxed later | @r2 Tax-free later
```

Ada has a new job, and a form to fill in. She can put $8,000 of this year's pay in the retirement plan, and there are two boxes. [t] One is a traditional 401(k). [t1] She doesn't pay income tax on that money today. [t2] She'll pay it when she takes the money out, on all of it. The other one is a Roth 401(k). [r1] She pays the tax now, [g] [r2] and if she waits until she retires, she never pays it again. Not even on the growth. So the Roth has to win, right? [title] Not always. Sometimes they come out the same, to the dollar. In this video, we'll build the schedule that tells you which one to pick, and then we'll see what each one costs if you need the money early.

## Side by side (same)

```screen
# The same $8,000 in two accounts
table tight Ada's 401(k) | Traditional | Roth
- @s Pay used | $8,000 | $8,000
- @n Tax now, at 24% | @n1 0 | @n2 (1,920)
- (total) @i Invested | @i1 $8,000 | @i2 $6,080
- @g Grows to 3 times that | @g1 $24,000 | @g2 $18,240
- @l Tax later, at 24% | @l1 (5,760) | @l2 0
- (total) She keeps | @k! ==@why $18,240== | @k! ==@why $18,240==
```

Let's put them side by side. [s] It's the same $8,000 of pay. Ada's tax rate is 24% today, and let's say that it'll be 24% when she retires, too. [n] [n1] In the traditional account, there's no tax now, [i] [i1] so the whole $8,000 goes to work. [n2] In the Roth, $1,920 goes to the IRS first, [i2] and she invests $6,080. [g] By the time she retires, say that her money has tripled. [g1] That's $24,000 in one, [g2] and $18,240 in the other. [l] Then she takes it out. [l1] The traditional one loses 24%, [l2] and the Roth loses nothing. So what's left? [pause 1.5] [k] It's $18,240, both times. [why] The government takes 24% at one end or the other, and it doesn't matter which end. So tax-free growth isn't what makes a Roth win.

## The rate later (rate)

```screen
# Her tax rate later is what decides it
cap What Ada keeps, by her tax rate when she takes it out
chart h=560 x=0..40 y=12000..24000:4000 $ xt="0 0%, 12 12%, 24 24%, 32 32%, 40 40%" right=250
- @lo area green 0,24000 24,18240 0,18240 at=1.5,19300 ;; Traditional wins
- @hi area gray 24,18240 40,18240 40,14400 at=33.5,17100 ;; Roth wins
- @r line gray 0,18240 40,18240 ;; Roth // $18,240
- @t line dark 0,24000 40,14400 ;; Traditional
- @d1 dot green 12,21120 at=13.5,21800 ;; $21,120
- @d2 dot dark 32,16320 at=26,15100 ;; $16,320
- @x dot gray 24,18240
- @gap line green 12,18240 12,21120
```

So what does? [r] The Roth is already settled. She'll keep $18,240, whatever happens. [t] The traditional account depends on her rate on the day that she takes the money out. [d1] If she's in the 12% bracket by then, she keeps $21,120. [gap] That's $2,880 more than the Roth, because she skipped the tax at 24% and paid it at 12%. [d2] But if her rate goes up to 32%, she only keeps $16,320, and she'd wish that she'd picked the Roth. [x] The two lines cross at 24%, and that's just the rate that she's paying now. So there's your rule. [lo] If the rate will be lower later, go traditional. [hi] If it'll be higher, go Roth. Ada expects to live on less when she retires, so she checks the traditional box.

## The opposite case (felix)

```screen
# Felix should do the opposite
table | Rate now | Rate later | Better off in
- @a Ada | 24% | 12% | Traditional
- @f Felix | @f0 0% | @f1 24% | @f2! ==Roth==
- @u Hard to say | ? | ? | @u2 Some of each
```

[a] Now look at her son, Felix. He's in college, and he earned $9,000 last summer. His standard deduction covers all of it, [f] [f0] so his tax rate is 0%. He wants to put $2,000 of it in an IRA. If he picks a traditional one, how much does the deduction save him? [pause 1.5] Nothing. There wasn't any tax to save. [f1] And after he graduates, his rate will only go up. [f2] So he should pick the Roth. He pays no tax now, and no tax later. A year with a low rate is a good year for a Roth. [u] And what if you really can't guess? [u2] Then some people split it, so at least part of the money is in the right place.

## Who gets the deduction (doors)

```screen
# Not everybody can deduct an IRA
flow
- @q1 Is she, or a spouse, in a plan at work? | @no1 No > @w1 Deduct it all
- @q2 Is her income over the range? | @no2 No > @w2 Deduct it all ;; Inside the range, part of it
- @nd (end) No deduction, but it gives her basis
note @ro A Roth IRA has its own range ;; @ro2 Over it, she can't put any money in
```

An IRA is an account that you open yourself, and there's one limit each year for the two kinds together. So Ada can't fill up both. There's also a catch with the deduction. [q1] First, ask if she has a plan at work, or if she's married to somebody who does. [no1] [w1] If not, she can deduct all of it. [q2] Ada does have a plan, so now her income matters. [no2] [w2] If it's under a certain range, she still gets all of it, and inside the range, she gets part. [nd] If it's over, she can put the money in, but she can't deduct it. That gives her basis, and she won't be taxed on that part again. [ro] A Roth IRA is never deductible. [ro2] And if she earns too much, she can't put anything in. Those ranges change every year, so a question will give them to you.

## Taking it early (early)

```screen
# A Roth IRA gives back her own money first
stack @st max=27 Ada's Roth IRA, $27,000
- @c gray 20 $20,000 ;; What she put in
- @e green 7 $7,000 ;; Growth
- (mark) @m 22 $22,000 out
table If she takes $22,000 at 50 | Income | 10% extra
- @ro Roth IRA | @ro1! $2,000 | @ro2! $200
- @tr Traditional IRA, all deducted | @tr1 $22,000 | @tr2 $2,200
```

So what if she needs the money early? Jump ahead a few years. [st] Ada has a Roth IRA with $27,000 in it. [c] She put in $20,000 of that herself, [e] and the other $7,000 is growth. She's 50, [m] and she takes out $22,000 to fix her roof. [ro] How much of that is taxed? [pause 1.5] What she put in comes out first, and she's already paid tax on that. So $20,000 is free. [ro1] Only the last $2,000 is growth, and that's ordinary income. [ro2] She's under {59½|59 and a half}, so there's also an extra 10%, which is $200. [tr] If it had come from a traditional IRA, with everything deducted, [tr1] the whole $22,000 would be income, [tr2] and the extra tax would be $2,200.

## Later in life (late)

```screen
# A traditional account has to pay out
timeline 45..88
- @y span gray 47..59.5 Extra 10%
- @ok 59.5 59½ ;; The extra 10% ends
- @m span green 75..87 Every year
- @r 75 75 ;; Traditional withdrawals must start
text @no A Roth: ==@no2 nothing required== while she's alive
```

[y] That extra 10% can hit either kind, [ok] until she's {59½|59 and a half}. After that, once her first Roth IRA is at least 5 years old, everything in it comes out tax-free. The traditional account has one more rule. The IRS has waited a long time for that tax. [r] So when Ada gets to 75, she has to start taking money out, [m] and take some every year, even if she doesn't need it. If she'd been born before 1960, it would be 73. [no] A Roth [no2] never makes her do that while she's alive. So if she'd rather leave the money alone, and pass it on to Felix, that's a point for the Roth.

## Converting (conv)

```screen
# A conversion counts all of her IRAs
stack max=30 All of Ada's traditional IRAs: $30,000
- @a green 6 $6,000 ;; Basis: ==@pc 20%==
- @b gray 24 $24,000 ;; Never taxed
stack @c max=6 The $6,000 that she converts
- @d green 1.2 $1,200 ;; Free: 20%
- @e gray 4.8 $4,800 ;; Income this year
```

Now say that Ada earns too much to put money in a Roth IRA. There's a way around that. Anybody can convert a traditional IRA into a Roth, at any income. [a] So she puts $6,000 in a traditional IRA, with no deduction, and converts it the same month. That money's been taxed already, so the conversion is free, right? [pause 1] It would be, if it were her only one. [b] But she has another $24,000 at the end of the year, in an IRA from an old job, and that's never been taxed. The rule treats them all as one IRA, and only [pc] 20% of the total has been taxed. [c] So only 20% of the conversion is free. [d] That's $1,200. [e] The other $4,800 is income this year. There's no extra 10% on a conversion, but once it's done, she can't undo it.

## How to choose (recap)

```screen
# Start with the rate, then look at the rest
recap
- @r1 A lower rate later | @r1b Traditional
- @r2 A higher rate later | @r2b Roth
- @r3 The same rate | @r3b A tie
- @r4 She may need it early | @r4b Roth IRA: her money first
- @r5 She may never need it | @r5b Roth: no required withdrawals
```

So start with the rate. [r1] If it's going down, [r1b] go traditional. [r2] If it's going up, [r2b] go Roth. [r3] If it stays the same, [r3b] it's a tie, and the other things decide. [r4] She can get to her own money early [r4b] with a Roth IRA. [r5] And if she might never need it, [r5b] a Roth won't push it out to her.

## One from the book (question)

Try this one from the chapter. Riley's rate goes the other way from Ada's, and the money grows to two and a half times what went in. The question asks about only one of the two accounts, so watch which one it is. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Riley pays the rate at withdrawal
[left 52]
table The traditional 401(k) | Riley
- @a $10,000 × 2.5 | $25,000
- @b Tax at 32% | (8,000)
- (total) @c Riley keeps | $17,000
[right]
answers
- @x1 $13,260 ;; Taxes it twice
- @ok $17,000
- @x2 $19,500 ;; Uses today's 22%
- @x3 $25,000 ;; Forgets the tax
```

It's the traditional one, so there's no tax now, and the whole $10,000 goes in. [a] It grows to $25,000. [b] The rate at withdrawal is 32%, so the tax is $8,000, [c] [ok] and Riley keeps $17,000. [x1] If you got $13,260, you taxed it on the way in, and again on the way out. [x2] $19,500 uses the 22% rate. That's also what the Roth would leave, so for Riley, the Roth is better by $2,500. [x3] And $25,000 forgets the tax completely.

## Where to go next (outro)

So a Roth isn't magic. It's a guess about your tax rate. [links] The full chapter is free on cpabear.com, with more practice questions, and a simulation on the limits for both kinds of IRA. [next] In the next video, Milo has some cash to put in bonds. One pays more interest than the other, and it leaves him with less. [date] See you there.
