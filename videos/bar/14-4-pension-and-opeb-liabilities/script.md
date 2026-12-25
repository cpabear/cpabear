---
number: 14.4
title: What the city owes its retirees, // with a trust and without one
subtitle: Why the smaller promise can be the bigger liability
bear: birthday-cake
question: MCQ-BAR-01013
---

## The smaller promise is the bigger debt (hook)

```screen
# Why is the smaller promise the bigger debt?
[left 50]
image retired-firefighter 4:3 ;; A retired firefighter at a kitchen table, reading a letter about a pension, with an old helmet on a shelf behind
[right]
table In millions | Promised | Reported
- @p1 Pensions | $60 | @p2 $15
- @h1 Retiree health care | 24 | @h2 24
```

A city called Kodiak Cove has made two promises to its workers. [p1] When they retire, they'll get a pension. So far, that promise is worth $60 million. [h1] They'll also get help with their health care, and that one's worth $24 million. But look at the balance sheet. [p2] The pension shows up as $15 million, [h2] and the health care shows up as all 24. So the smaller promise is the bigger liability. [title] In this video, you'll see how one trust makes that much difference, and what changes when there isn't one.

## They earn it now, and get paid later (promise)

```screen
# The city owes it as people work
timeline 0..55
- @w span green 0..30 30 years of work
- @r span gray 30..55 25 years retired
- @s1 0 Hired
- @s2 12 Today ;; 12 years earned
- @s3 30 Retires
text @tot **Total liability**: what 12 years have earned, in today's dollars
```

Think of one firefighter. [s1] She's hired at 30, [w] works for 30 years, [s3] and retires at 60. [r] Then the city pays her for the rest of her life. So when does the city owe that money? It isn't when she retires. She's earning it now, a little with every year of work. [s2] Today she's worked for 12 years, so the city owes what those 12 years have earned. An actuary guesses how long she'll live, and what her pay will be, and works out the payments. Then they bring that back to today's dollars. [tot] Do that for everybody, and you have the total pension liability. Health care for retirees works the same way. The exam calls that OPEB, for other postemployment benefits.

## Take off what's in the trust (trust)

```screen
# With a trust, report what's left
svg h=530
<column x="0" y="14" width="300" height="456" class="gray" data-at="a" />
<g data-at="a" data-fx="fade"><text x="330" y="48" font-weight="500">$60 million</text><text x="330" y="90" class="ax">promised so far</text></g>
<column x="760" y="128" width="300" height="342" class="gray" data-at="b" />
<g data-at="b" data-fx="fade"><text x="1090" y="162" font-weight="500">$45 million</text><text x="1090" y="204" class="ax">already in the trust</text></g>
<column x="760" y="14" width="300" height="110" class="green" data-at="n" />
<g data-at="n" data-fx="fade"><text x="1090" y="48" font-weight="500">$15 million</text><text x="1090" y="90" class="ax">still to come</text></g>
<path d="M0 470H1500" stroke="var(--text)" stroke-width="3" />
<text x="0" y="518" class="sm">The pension promise</text><text x="760" y="518" class="sm">How it's covered</text>
small @fund In the governmental funds: only what's due right now
```

Kodiak Cove's pension promise is $60 million. [a] That's the tall bar. But the city hasn't been waiting around. Every year, it's been putting money into a trust, and the trust has been investing it. [b] Today, the trust has $45 million in it. That money can only go to retirees, so that part of the promise is covered. [n] What's left is $15 million, and that's what the city reports. It's called the net pension liability. If the trust ever had more than the promise, the city would report an asset. [fund] In the governmental funds, you won't see any of this. A fund only shows what's due right now, like a payment to the trust that was due in December.

## Does the money really belong to them? (test)

```screen
# Three things make it a trust
list numbers
- @t1 The city can't take the money back
- @t2 It can only pay for the benefits
- @t3 Creditors can't reach it
note @aside $4 million in a savings account ;; @aside2 It fails the first one, so it ==doesn't count==
```

Now, not every pile of money counts. To take it off, the money has to be in a trust that passes three tests. [t1] First, once the city pays in, it can't take the money back. [t2] Second, the money can only be used to pay those benefits. [t3] And third, nobody's creditors can get at it, even if the city goes broke. Kodiak Cove's pension trust passes all three. But what about the health care? The city does have $4 million in a savings account, and the account is even called retiree health. [aside] But the council could vote tomorrow to spend that money on a swimming pool. [aside2] So it doesn't reduce the liability at all. It's just the city's cash.

## With no trust, nothing comes off (without)

```screen
# There's nothing to subtract
svg h=530
<column x="0" y="128" width="300" height="342" class="gray" data-at="a" /><column x="0" y="14" width="300" height="110" class="green" data-at="a" />
<g data-at="a" data-fx="fade"><text x="330" y="48" font-weight="500">$15 million</text><text x="330" y="188" font-weight="500">$45 million</text><text x="330" y="230" class="ax">in the trust</text></g><g data-at="net" data-fx="fade"><text x="330" y="90" class="ax">net liability</text></g>
<column x="760" y="287.6" width="300" height="182.4" class="green" data-at="b" />
<g data-at="b" data-fx="fade"><text x="1090" y="321.6" font-weight="500">$24 million</text></g><g data-at="tot" data-fx="fade"><text x="1090" y="363.6" class="ax">total liability</text></g>
<path d="M0 470H1500" stroke="var(--text)" stroke-width="3" />
<text x="0" y="518" class="sm">Pensions</text><text x="760" y="518" class="sm">Retiree health care</text>
small @pay Paying the bills as they come in: pay-as-you-go
```

So here are the two promises again. [a] For pensions, the trust covers $45 million, and the city reports 15. [b] For health care, there's no trust, so there's nothing to take off. The city reports all $24 million. And the name changes, too. With a trust, [net] it's the net OPEB liability. Without one, [tot] it's the total OPEB liability. On the exam, that one word tells you which case you're in. Lots of governments are in the second one. [pay] They just pay the health care bills as they come in, and that's often called pay-as-you-go.

## The trust changes the discount rate, too (rate)

```screen
# A lower rate makes a bigger liability
[left 46]
columns h=440 $
- @c1 At 6.5% | 284,000
- @c2 At 4% | 456,000
small $1,000,000 to pay in 20 years
[right]
list plain
- @r1 With a trust ;; What it expects to earn, while the money lasts
- @r2 Without one ;; A 20-year ==municipal bond rate==
```

There's one more difference, and it's easy to miss. To bring a payment back to today's dollars, you need a discount rate. [r1] A trust has investments, so you use what it expects to earn on them, for as long as its money is expected to last. After that, you use the rate on high quality, 20-year municipal bonds. [r2] With no trust, there's nothing invested, so it's the municipal bond rate all the way through. That rate is usually lower. Does it matter? Say that a city has to pay $1 million in 20 years. [c1] At 6.5 percent, that's $284,000 today. [c2] At 4 percent, it's $456,000. It's the same payment, but the liability is a lot bigger. And because bond rates move every year, a plan with no trust can jump around even when nothing else has changed.

## What moves the number? (year)

```screen
# Pensions: paying retirees changes nothing
table In millions | Promised | In the trust | Net
- @y0 Start of the year | $60 | $45 | $15
- @y1 Another year of work | 3 | | 3
- @y2 Interest on the promise | 4 | | 4
- @y3 Paid in, and earned | | 8 | (8)
- (hl@y5) @y5 Benefits paid | (6) | (6) | 0
- (total) @y6 End of the year | $61 | $47 | $14
--- @hc
# Health care: paying retirees lowers it
bridge h=430 $ In millions
- @z0 (start) Start | 24
- @z1 Work | +1
- @z2 Interest | +1
- @z3 Lower rate | +2
- @z4 Bills paid | -1
- @z5 (total) End | 27
small @now Expense this year: work and interest. Expense over several years: the lower rate
```

Let's go through one year. [y0] The pension starts with $15 million to go. [y1] People work another year, so the promise grows. [y2] It's also a year closer to being paid, and that adds interest. [y3] The city pays $5 million into the trust, and the investments earn 3. Those two bring the net down. [y5] Now look at the $6 million paid to retirees. The promise is smaller, but the trust is smaller, too. So the net doesn't move at all. [y6] The year ends at $14 million. [hc] The health care side has no trust. [z0] It starts at 24. [z1] Work adds 1, [z2] and interest adds 1. [z3] Bond rates went down this year, and that alone adds 2. [z4] Then the city pays $1 million of retirees' bills. With no trust, that payment brings the liability down. [z5] So it ends at 27. And that $1 million isn't an expense. The city already counted it, back when people earned it. [now] What does count this year is the work and the interest. The lower rate raised the debt right away, but it turns into expense a little at a time, over several years.

## What the reader gets to see (schedules)

```screen
# Ten years of history, with one exception
table Required supplementary information | With a trust | Without one
- @s1 How the liability changed, 10 years | Yes | Yes
- @s2 What the city should have paid in | @s2 Yes | @s3 **No**
- @s4 A note that there's no trust | @s4 No | @s4 Yes
```

People want to know if a city is keeping up. So after the notes, there's required supplementary information. [s1] Either way, the city shows how the liability has changed, for 10 years. [s2] With a trust, there's often a second schedule. If an actuary, a law, or a contract sets what the city should pay in, the schedule puts that next to what it really paid. [s3] With no trust, there's nothing to pay into, so there's no such schedule. [s4] The city just has to say that no trust exists.

## Ask about the trust first (recap)

```screen
# One question decides the rest
table | With a trust | Without one
- @r1 What you report | Net liability | Total liability
- @r2 Discount rate | Expected return, then bonds | Municipal bonds
- @r3 Paying retirees | No change in the net | Lowers the total
- @r4 Contribution schedule | If the amount is set | No
```

So the first thing to ask is whether there's a trust that counts. [r1] If there is, you report the net liability. If there isn't, you report the total. [r2] With a trust, the rate starts with what the investments should earn. Without one, it's the municipal bond rate. [r3] Paying retirees doesn't change the net, but it does bring down the total. [r4] And only a trust can have a schedule of contributions.

## A health plan with a trust (question)

This one is from the book, and it's about retiree health care. Read what it says about the trust slowly, one condition at a time. Then there are two things to decide. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The trust counts, and the amount is set
[left 50]
list ticks
- @k1 The city can't take it back
- @k2 It can only pay benefits
- @k3 Creditors can't reach it
- @k4 An actuary sets the amount
[right]
answers
- @x1 Net OPEB liability; no ;; Forgets the schedule
- @x2 Total OPEB liability; no ;; Acts as if there's no trust
- @x3 Total OPEB liability; yes ;; Forgets to subtract
- @ok Net OPEB liability; yes
```

Go through the three tests. [k1] The contributions are irrevocable, so the city can't take them back. [k2] The assets are only for the benefits. [k3] And creditors can't reach them. So the trust counts, and its assets come off. That's a net OPEB liability. [k4] Then, the contributions are actuarially determined. That means there's an amount to compare with, so the city shows a schedule of contributions. [ok] The answer is net, and yes. [x1] Net and no forgets about the schedule. [x2] Total and no is right for a city with no trust at all. [x3] And total and yes can't really happen. If you have contributions to a trust, you have something to subtract.

## Where to go next (outro)

Kodiak Cove's health care promise was the smaller one, but nobody had put anything away for it. [links] The full chapter is free on cpabear.com, along with practice questions about pensions and retiree health care. [next] In the next video, we'll drive down a road that's never been depreciated, and find out what a city has to do to keep it that way. [date] See you there.
