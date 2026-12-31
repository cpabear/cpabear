---
number: 10.3
title: A corporation's estimated tax // in an uneven year
subtitle: Pay when the income arrives
bear: calculator
---

## A ski company in April (hook)

```screen
[left 44]
image ski-factory 1:1 w=430
[right]
# Does Hank have to send $40,000?
doc Grizzly's estimated tax ;; First payment of 2026
- @d Due | April 15
- @a A quarter of the year | $40,000
- @b Income so far this year | $50,000
text @c! He can send ==@c+1 $10,500==
```

Hank keeps the books at Grizzly Inc., which makes skis. It's April of 2026, [d] and there's a tax payment due on the 15th. [a] A quarter of the year's estimated tax is $40,000. But nobody buys skis in the spring. [b] In the first three months, Grizzly made only $50,000. If he sends in $40,000, there's almost nothing left. Does he have to? [c] He doesn't. He can send $10,500, and there's no penalty. [title] In this video, we'll see where that number comes from. Then we'll follow the income through the year, and find out when the rest of it comes due.

## Four level payments (level)

```screen
# The regular way: four equal payments
[left 68]
columns h=500 $
- @p1 April 15 | 40,000
- @p2 June 15 | 40,000
- @p3 September 15 | 40,000
- @p4 December 15 | 40,000
[right]
image three-folders 1:1 w=370
--- @t
# A quarter of the smaller tax
[left 70]
table Grizzly | Tax for the year | A quarter
- @y This year, expected | $189,000 | @y2 $47,250
- (hl@pick) @l Last year | $160,000 | @pick $40,000
list ticks
- @f1 (v@f1) Last year was a full year, with some tax
- @f2 (v@f2) No year of $1,000,000, for now
[right]
image shareholders 1:1 w=340
```

Here's the regular way, from REG. A corporation pays its tax in four installments, [p1] in April, [p2] June, [p3] September, [p4] and December. Each one is a quarter of this year's tax or last year's, whichever is less. [t] [y] [y2] This year, Grizzly expects to owe $189,000. [l] Last year, it owed $160,000. [pick] So it can use last year's, and that's how we get $40,000. [f1] That works, as long as last year was a full year and had some tax. [f2] And for now, let's say that Grizzly has never made $1 million in a year. We'll come back to that.

## The income isn't level (income)

```screen
# Most of the money comes in after June
chart h=470 x=0..12 y=0..900000:300000 $ xt="0 January, 3 March, 6 June, 9 September, 12 December" right=230
- @line line green 0,0 3,50000 6,150000 9,600000 12,900000
- @m1 dot dark 3,50000 at=2.35,185000 ;; $50,000
- @m2 dot dark 6,150000 at=6.45,95000 ;; $150,000
- @m3 dot dark 9,600000 at=6.95,700000 ;; $600,000
- @m4 dot dark 12,900000 at=12.3,900000 ;; $900,000
text @nm It's called the ==@nm+0.8 annualized income installment method==
```

Now look at when the money comes in. [line] This is Grizzly's taxable income, adding up through the year. [m1] By the end of March, it's $50,000. [m2] By the end of June, $150,000. Then the stores start ordering for the winter. [m3] By the end of September, it's $600,000, [m4] and for the whole year, it's $900,000. So four level payments don't fit this company at all. It'd be paying tax in April on money that it won't see until the fall. The law has an answer for that. [nm] It's called the annualized income installment method.

## April and June (spring)

```screen
# Pretend that all year goes like this
table The first 3 months | April | June
- @a $50,000 × 12 ÷ 3 | $200,000 | @a2 $200,000
- @b Tax on that, at 21% | $42,000 | @b2 $42,000
- @c Share due by now | 25% | @c2 50%
- @d Due so far | $10,500 | @d2 $21,000
- @e Already paid | 0 | @e2 (10,500)
- (total) @f Pay | $10,500 | @f2 $10,500
```

Here's the idea. Take the income so far, and pretend that the whole year goes like that. [a] Grizzly made $50,000 in three months. So for twelve months, that would be $200,000. [b] The tax on that is $42,000. [c] By April, a quarter of it is due, [d] [e] [f] and that's $10,500. That's Hank's number. Now do June. [a2] And here's a trap. For June, you use the same three months. That makes sense, because on June 15, the second quarter isn't over yet. [b2] So it's the same $42,000. [c2] But by June, half of it is due. [d2] That's $21,000, [e2] he's already paid $10,500, [f2] and he pays another $10,500.

## You do September (try)

```screen
[left 56]
# What does Hank pay in September?
table What we know |
- @s1 Income, first 6 months | $150,000
- @s2 Share due by September | 75%
- @s3 Tax rate | 21%
- @s4 Paid so far | $21,000
[right]
countdown
image empty-lot 1:1 w=280
```

You do September. [s1] This time, you get to use six months, and that's $150,000 of income. [s2] By September, three quarters of the tax is due. [s3] The rate is 21%, [s4] and Hank has already paid $21,000. How much does he pay now? [stop] Stop the video here, and work it out. [pause 8]

## September, and then December (fall)

```screen
# December catches up with the regular way
table | September | December
- @a Income so far | $150,000, in 6 months | @a2 $600,000, in 9 months
- @b For a whole year | $300,000 | @b2 $800,000
- @c Tax on that | $63,000 | @c2 $168,000
- @d Due so far | 75%, or $47,250 | @d2 100%, or $168,000
- @e Already paid | (21,000) | @e2 (47,250)
- (total) @f Pay | $26,250 | @f2 $120,750?
```

[a] $150,000 in six months [b] would be $300,000 in a year. [c] The tax on that is $63,000. [d] Three quarters of it is $47,250, [e] and you take off what he's paid. [f] So he sends $26,250. And then the stores place their orders. [a2] For December, you use nine months, and there's $600,000 of income. [b2] For a whole year, that's $800,000. [c2] The tax is $168,000, [d2] and by now, all of it is due. [e2] Take off the $47,250, [f2] and it's $120,750. But hold on. Does he really have to pay that much?

## The smaller of the two (smaller)

```screen
# Pay the smaller one, and it all evens out
[left 68]
table Catching up with the regular way | Amount
- @b Four payments of $40,000 | $160,000
- @b2 Already paid | (47,250)
- (total) @b3 Left to pay | $112,750
text @a Following the income would cost $120,750, so ==@c he pays $112,750==
[right]
image safe 1:1 w=360
--- @see
# The savings were only borrowed
columns h=440 $
- (legend) gray The regular way
- (legend) green Following the income
- @p1 April | 40,000 | 10,500
- @p2 June | 40,000 | 10,500
- @p3 September | 40,000 | 26,250
- @p4 December | 40,000 | 112,750
text @tot Either way, ==@tot+1 $160,000== by December 15
```

He doesn't. You only follow the income while it helps you. Go back to the regular way for a second. [b] Four payments of $40,000 is $160,000. If Hank had paid that way, he'd be done. So all he has to do is catch up with it. [b2] Take off what he's already paid, [b3] and there's $112,750 left. [a] That's less than $120,750, [c] so that's what he sends. [see] Here's the whole year. [p1] In April, [p2] in June, [p3] and in September, he paid a lot less than $40,000. [p4] And in December, he paid all of that back. [tot] It comes to $160,000 either way. So nothing was forgiven. Grizzly just got to keep its cash until the skis were sold. The other $29,000 of this year's tax goes in with the return.

## What if he's late? (penalty)

```screen
# The penalty works like interest
timeline 8..13 pad=120 w=380
- @t1 9 September 15 ;; $20,000 short
- @t2 12 December 15 ;; Pays the $20,000
- @sp span green 9..12 91 days
eq @a $20,000 | @b × 7% | @c × 91 ÷ 365 | @d **= $349**
small @r The rate: the federal short-term rate, 4% here, plus 3 points
```

And what if Hank gets it wrong? [t1] Say that in September, he's $20,000 short. [t2] He finds it in December, and he pays the $20,000 on the 15th. [sp] So the IRS was waiting for 91 days. The penalty works like interest. [r] The rate is the federal short-term rate plus 3 points. If the short-term rate is 4%, that's 7%. [a] So you take the $20,000 that was missing, [b] times 7%, [c] for 91 days out of 365. [d] It's about $349. The clock starts on the due date of that payment, and it stops when he pays, or when the return is due, if that's earlier. So the sooner he catches up, the less it costs.

## If Grizzly is large (large)

```screen
# A large corporation starts lower only once
[left 68]
table @tl Now Grizzly made $1,200,000 in 2024 | Regular payment
- @a April: a quarter of last year's tax | $40,000
- @b June: a quarter of this year's tax | $47,250
- @b2 June: what it saved in April | 7,250
- @c September: a quarter of this year's | $47,250
- @d December: a quarter of this year's | $47,250
- (total) @e All of this year's tax | $189,000
[right]
image deed 1:1 w=360
```

Now let's change one fact. Say that [tl] Grizzly made $1.2 million back in 2024. That's $1 million or more in one of the last three years, so it's a large corporation. In REG, you saw what that does to the regular payments. [a] It can use last year's tax for April, and that's the only time. [b] In June, it pays a quarter of this year's tax, $47,250. [b2] And it has to add what it saved in April. That's another $7,250, so June is $54,500. [c] After that, it's $47,250 in September, [d] and in December. [e] So by December, it's paid all of this year's tax, and not just last year's. It can still follow its income when that's lower. But when it catches up, it has to catch up with these.

## The whole year (recap)

```screen
# Pay the smaller amount on each date
[left 70]
table Payment | Income to use | Share of the tax
- @r1 April | First 3 months × 12/3 | 25%
- @r2 June | First 3 months × 12/3 | 50%
- @r3 September | First 6 months × 12/6 | 75%
- @r4 December | First 9 months × 12/9 | 100%
text @r5 Take off what's paid, and stop at ==@r5+1.6 the regular way's total==
[right]
image camp 1:1 w=340
```

Here's the year on one screen. [r1] For April, three months, and a quarter of the tax. [r2] For June, the same three months, and half. [r3] September gets six months, and three quarters. [r4] December gets nine months, and all of it. There are other sets of months that a company can choose, but these are the standard ones. [r5] Each time, take off what's already been paid. And you never have to go past what the regular way would have you at by that date.

## One from the book (question)

Now one from the book. Panda doesn't have an uneven year. It just wants to pay as little as it can, on the first date and on the second. Look at how much it's made before, and be sure that you answer for one payment, and not for two. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda is large, so June catches up
[left 54]
table Panda | Amount
- @a April: 25% of $400,000 | $100,000
- @b June: 25% of $560,000 | $140,000
- @c Short in April | 40,000
- (total) @d The June payment | $180,000
[right]
answers
- @x1 $100,000 ;; Uses last year's tax again
- @x2 $140,000 ;; Forgets the $40,000
- @ok $180,000
- @x3 $280,000 ;; Both payments together
```

Panda has made more than $1 million a year, so it's a large corporation. [a] In April, it can still use last year's tax. A quarter of $400,000 is $100,000. [b] In June, it has to use this year's. A quarter of $560,000 is $140,000. [c] And April was $40,000 less than that, so it has to add the difference. [d] [ok] That's $180,000. [x1] $100,000 uses last year's tax a second time, and a large corporation can't do that. [x2] $140,000 is the right quarter, but it leaves out the $40,000. [x3] And $280,000 is what has to be paid by June, in total. Panda has already sent $100,000 of that.

## Where to go next (outro)

So when a client's money comes in late, ask what the income really was on each date. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] In the next video, a father sells some of his shares back to the company. He thinks it's a sale. But his daughter owns shares, too, and that could turn the whole thing into a dividend. [date] See you there.
