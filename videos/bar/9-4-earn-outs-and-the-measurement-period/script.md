---
number: 9.4
title: After the closing: earn-outs // and the measurement period
subtitle: Was it already true on the day of the deal?
bear: hourglass
question: MCQ-BAR-00629
---

## Goodwill that moved (hook)

```screen
# The deal was done, and the goodwill still changed
[left 68]
table Microsoft buys Activision Blizzard | In millions
- @a1 Total price, October 13, 2023 | $75,408
- @a2 Goodwill, as reported for March 2024 | 50,989
- @a3 Goodwill, final, September 2024 | 51,001
- @a4 Change in goodwill | **12**
text @a5 Who is allowed to change it?
[right]
image funded-research-lab 1:1 w=380
```

In October of 2023, Microsoft finished buying Activision Blizzard. [a1] The price was $75.4 billion. [a2] In its report for March, it had $50,989 million of goodwill for the deal, and it called that preliminary. [a3] By the end of September, the work was complete, and the number was $51,001 million. [a4] That's $12 million more. The notes don't say why. But think about it. The deal was done. The papers were signed. [a5] So who's allowed to change goodwill almost a year later? [title] In this video, you'll learn one question that tells you if a change goes to goodwill, or to income. And it works for almost everything that can happen after a closing.

## One question (line)

```screen
# Was it already true on the day of the deal?
timeline 0..12 pad=70 w=420
- @b1 6 April 1 ;; Grizzly gets control
- @b2 span green 0..6 It was already true
- @b3 span gray 6..12 It happened later
[left 50]
note @b2 Goodwill ;; @b4 We just didn't know it yet
[right]
note @b3 Income ;; @b5 It's part of owning the business
image patent-seal-vault 1:1 w=200
```

Let's go back to Grizzly and Moon Bear Boats, from two videos ago. Don't worry if you missed it. [b1] Grizzly bought all of the company on April 1, and it recorded $160,000 of goodwill. Then the news starts to come in. For each piece of news, ask this. Was it already true on April 1? [b2] If it was, then the entry on April 1 was a little bit off, and you fix it. The other side goes to goodwill. [b4] The company didn't change. We just know more about it. [b3] But if it happened after April 1, it goes in income. [b5] Grizzly owns the boats now, so what happens to them is Grizzly's good luck, or its bad luck.

## The earn-out on day one (earnout)

```screen
# An earn-out goes in at fair value, even if it may never be paid
eq @c1 $100,000 | @c2 × 60% chance | @c3 **= about $60,000**
[left 50]
note @c4 If you may pay more ;; @c5 A liability, and it raises the price
[right]
note @c6 If you may get some back ;; @c7 An asset, and it lowers the price
image working-capital-pipes 1:1 w=310
```

Start with the promise in this deal. If Moon Bear sells enough boats in the next two years, [c1] Grizzly has to pay the sellers another $100,000. That's called an earn-out, or contingent consideration. Nobody knows on April 1 if it's going to happen. But you don't wait to find out. You record what the promise is worth today. [c2] Say that there's about a 60% chance. [c3] Then it's worth about $60,000. The chance is already inside that number, so it goes in no matter if it's likely or not. [c4] It's a liability, [c5] and it's part of the price. [c6] It can also go the other way. Sometimes the sellers have to give money back if the business does badly. [c7] That's an asset for the buyer, and it makes the price lower.

## The earn-out later on (later)

```screen
# The promise moves, and the goodwill doesn't
[left 66]
stack max=100 The earn-out on April 1: $60,000
- @d1 gray 60 In the price
stack @d2 max=100 On December 31: $85,000
- @d2 gray 60 In the price
- @d2+0.6 green 25 $25,000 loss
stack @d3 max=100 Paid in Year 2: $100,000
- @d3 gray 85 Already on the books
- @d3+0.6 green 15 $15,000 loss
[right]
image lab 1:1 w=380
--- @e0
# Each change is a loss or a gain in income
[left 66]
journal December 31, Year 1
- @e1 Dr Loss on the earn-out | 25,000
- @e2 Cr Earn-out liability | 25,000
note @f1 If it is paid in a set number of shares ;; @f2 It is usually equity, so you don't measure it again
[right]
image npv-cash-ladder 1:1 w=380
```

[d1] So it starts at $60,000. Then the boats sell well. [d2] By December 31, everybody thinks that Grizzly will have to pay, and the promise is worth $85,000. Ask the question. Was it already true on April 1 that the boats would sell? No. That happened later. So the extra $25,000 is a loss. [d3] In Year 2, Grizzly pays the full $100,000, and there's another loss of $15,000. And the goodwill? It never moved. [e0] Here's the entry for Year 1. [e1] Debit a loss, [e2] and credit the liability. It feels wrong, because good news about the boats gives you a loss. But Grizzly owes more than it thought. [f1] There's one exception. If Grizzly promised a set number of its own shares, that's usually equity, [f2] and you don't measure it again.

## A year to finish the work (measure)

```screen
# You get up to one year to finish
[left 44]
image self-appraisal 1:1 w=440
[right]
note @g1 On April 1 ;; @g2 A first number, called provisional
note @g3 Until April 1 of Year 2, at most ;; @g4 Better numbers for what was already there
--- @h0
# Fix it in September, not in April
[left 66]
journal September 30
- @h1 Dr Workshop | 50,000
- (hl@h2+0.6) @h2 Cr Goodwill | 50,000
text @hg Goodwill goes from $160,000 to **$110,000**
[right]
image scale 1:1 w=380
--- @h3
# The extra depreciation goes in all at once
[left 68]
table Extra depreciation | Amount
- @h3 $50,000 over 10 years | $5,000 a year
- @h4 April to September, all booked now | $2,500
text @h5 The statements for June stay **as they were**
[right]
image handover 1:1 w=380
```

Now the other kind of news. It takes months to find out what the workshop at the shipyard is worth, and Grizzly couldn't wait for that. [g1] So on April 1, [g2] it used a first number, and it told its readers that the number was provisional. [g3] From there, it has time to finish. That's called the measurement period. It ends when Grizzly has what it was looking for, and it's never more than a year. [g4] In that time, it can put in better numbers, but only for what was already there on April 1. [h0] In September, the appraiser is done. The workshop was worth $50,000 more on April 1 than Grizzly thought. [h1] So the workshop goes up, [h2] and goodwill goes down. It's the same price for the same company, so if one part is worth more, [hg] there's less left over. [h3] A higher workshop also means more depreciation. Over 10 years, that's $5,000 a year. [h4] Six months have gone by, so Grizzly books $2,500 of extra depreciation now, and it tells the reader how much of that belongs to earlier quarters. [h5] It doesn't go back and change the statements that it already gave out. After the year is over, the numbers are final. You'd only open them again for a real mistake.

## Four pieces of news (try)

```screen
# What is the goodwill on December 31?
[left 66]
table tight Goodwill on April 1 was $160,000 | Amount
- @k1 The workshop was worth more | $50,000
- @k2 A claim from an accident in March | $20,000
- @k3 A storm in November | $40,000
- @k4 The earn-out is worth more | $25,000
[right]
countdown
image shareholders 1:1 w=290
--- @done
# Two go to goodwill, and two go to income
[left 52]
table Goodwill | Amount
- @m1 April 1 | $160,000
- @m2 The workshop | (50,000)
- @m3 The accident in March | 20,000
- (total) @m4 December 31 | $130,000
[right]
table Income | Amount
- @m5 The storm | $40,000
- @m6 The earn-out | 25,000
- (total) @m7 Loss | $65,000
```

Your turn. By December 31, Grizzly has four pieces of news. [k1] The workshop, that we just did. [k2] A customer who was hurt in March says that Moon Bear owes them $20,000, and Grizzly agrees to pay all of it. Nobody knew about it on April 1. [k3] A storm in November sinks $40,000 of boats. [k4] And the earn-out went up by $25,000. So what's the goodwill on December 31? [stop] Stop the video here, and work it out. [pause 8] [done] [m1] Start with $160,000. [m2] The workshop takes it down by $50,000. [m3] The accident was in March, before the deal, so Moon Bear already owed that money. Grizzly got less than it thought, so goodwill goes up by $20,000. [m4] That makes $130,000. [m5] Now the storm. In April, those boats were fine, so it's a loss for Grizzly. [m6] And you know about the earn-out. [m7] That's $65,000 in income. If you put the storm in goodwill, look at the date. It was still inside the year, and that's what makes it a good trap. The year only tells you how long you can look. It doesn't let you put new events in.

## Before you answer (recap)

```screen
# Look at when it became true
recap
- @r1 An earn-out, on day one | @r1b In the price, at fair value
- @r2 A right to get money back | @r2b Out of the price
- @r3 The earn-out changes later | @r3b Income
- @r4 News about the first day | @r4b Goodwill, for up to a year
- @r5 News about what came later | @r5b Income
```

So let's put it together. [r1] An earn-out is in the price [r1b] from the first day, at fair value. [r2] If you may get money back, [r2b] that comes out of the price. [r3] When the earn-out changes later, [r3b] it's income. [r4] If you learn something new about the first day, [r4b] it's goodwill, for up to a year. [r5] And if something new happens, [r5b] it's income, even if it's the very next day.

## One from the book (question)

Here's one from the book. Polar pays cash, but this time the sellers may have to give some of it back. There are also some legal fees. The question is about the first day, and what the price really was. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The price, less what may come back
[left 54]
table Polar buys Kodiak | Amount
- @w1 Cash paid | $1,200,000
- @w2 Right to a refund | (30,000)
- (total) @w3 Consideration | $1,170,000
- @w4 Legal fees | Expense
[right]
answers
- @x1 $1,100,000 ;; Takes off all $100,000
- @ok $1,170,000
- @x2 $1,200,000 ;; Leaves out the right
- @x3 $1,230,000 ;; Adds it, like an earn-out
```

[w1] Polar paid $1,200,000. [w2] But it got something for that, on top of the company. It got the right to a refund, and that's worth $30,000 on the first day. [w3] So the price for the company is $1,170,000, [ok] and that's the answer. [w4] The legal fees are an expense, so they stay out. [x1] If you took off the whole $100,000, you acted as if the refund was certain. [x2] If you stopped at $1,200,000, you waited to see what happens. You don't get to wait. [x3] And if you added the $30,000, you treated it like an earn-out that Polar owes. This one is coming back to Polar, if it comes at all.

## Where to go next (outro)

So when there's news after the closing, don't look at when you heard it. Look at when it became true. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In all of these deals, the buyer paid for control. In the next video, a company controls another one that it hardly owns, and you have to read the contracts to see it. [date] See you there.
