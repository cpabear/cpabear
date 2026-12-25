---
number: 10.3
title: Investments: // test a price nobody quotes
subtitle: The less you can look up, the more you have to test
bear: crystal-ball
question: MCQ-AUD-00671
links: Auditing Cash and Investments: the chapter, practice questions, and simulations
---

## Three prices (hook)

```screen
# Who says that it is worth $2,000,000?
table Polar's investments | Worth | Who says so
- @a Listed shares | $480,000 | @a1 The stock exchange
- @b Corporate bonds | 1,020,000 | @b1 A pricing service
- @c A stake in Fern Foods | 2,000,000 | @c1 Polar's spreadsheet
```

Polar Inc. has three investments. [a] There are some shares that trade on the stock exchange, [a1] so you can look up the price tonight. [b] There are some corporate bonds, [b1] and a pricing service says what they're worth. [c] And there's a stake in Fern Foods, a private company. It's on the books at $2,000,000. Nobody trades it, and nobody quotes a price for it. [c1] That number came out of Polar's own spreadsheet. So how do you audit a price that you can't look up? [title] In this video, we'll test all three, and we'll save the hardest one for last. We'll open up the spreadsheet, and see what happens when one number in it changes.

## The three levels (levels)

```screen
# The level tells you how much to worry
table Level | The price comes from | Risk
- @l1 1 | @l1a Quoted prices in an active market | @l1b Low
- @l2 2 | @l2a Other inputs you can observe | @l2b Higher
- @l3 3 | @l3a A model, with inputs you cannot observe | @l3b Highest
note @std Private company or public? ;; @std2 AU-C 540, or AS 2501, with the same three approaches
```

You may remember the fair value hierarchy from FAR. For an auditor, it's a map of where to spend your time. [l1] Level 1 [l1a] is a quoted price in an active market. [l1b] There's hardly any judgment in it, so the risk is low. [l2] Level 2 [l2a] uses other things that you can observe, like trades of similar bonds. [l3] And level 3 [l3a] comes from a model, with inputs that you can't look up anywhere. [l3b] That's where the judgment is, so that's where the risk is. [l2b] Level 2 is in between. [std] If Polar's a private company, you follow {AU-C|A U C} 540, and if it's public, it's the PCAOB's AS 2501. [std2] For this, they point you to the same approaches.

## The easy one (easy)

```screen
# Is it there, and is the price right?
[left 50]
doc Broker's confirmation ;; Polar Inc., December 31
- @conf Listed shares | 10,000
- @pl Pledged or restricted | None
[right]
doc Stock exchange ;; Closing prices, December 31
- @price (hl@price+0.6) Price per share | $48.00
[full]
eq @q 10,000 shares | × $48.00 | @q1 **= $480,000**
```

We'll start with the easy one. Before you ask what the shares are worth, ask if they're there. [conf] The broker holds them, so you ask the broker to confirm how many there are, and to send the answer to you. [pl] And you ask if any of them are pledged or restricted. If Polar kept the certificates in its own safe, you'd go and look at them, at the same time as you count the cash. That way, nobody can sell one to cover a hole in the other. [price] Then get the price, from the exchange and not from Polar, and make sure that it's the closing price on December 31. [q] Multiply it out, [q1] and it's $480,000. It matches the books, and you're done.

## The one in the middle (service)

```screen
# Do not trust a price just because it came from outside
[left 54]
table 1,000 bonds | Price | Total
- @s1 The service | $1,020 | $1,020,000
- @s2 Another one | 1,018 | 1,018,000
- (total) @s3 Difference | $2 | $2,000
[right]
list
- @k1 Does it know this kind of bond?
- @k2 What is the price based on?
- @k3 Can Polar influence it?
```

Next, the bonds. [s1] The pricing service says that each one is worth $1,020. It's an outside company, so is that enough? Not by itself. [k1] Ask if it knows this kind of bond. [k2] Ask what the price is based on. A trade of the very same bond is the best evidence. A trade of a similar one is weaker, so you'd ask how they picked it. [k3] And ask if Polar has some connection to the service, so that it could nudge the price. [s2] Then get a second source for some of the prices. Here, the other one says $1,018. [s3] That's $2 a bond, or $2,000 in all, and that's close enough to give you comfort.

## Open the spreadsheet (model)

```screen
# Two numbers carry the whole $2,000,000
table Polar's model for Fern Foods |
- @m1 Cash every year | $200,000
- @m2 Discount rate | ÷ 10%
- (total) @m3 Fair value | $2,000,000
note @ask The math is right ;; @ask2 But why $200,000, and why 10%?
--- @open
# Somebody chose those two numbers, so test each one
[left 44]
image model 4:3 ;; An auditor and a valuation specialist leaning over a wide printed spreadsheet, with one small number circled at the bottom
[right]
list
- @t1 The cash ;; Compare it with Fern's budgets and history
- @t2 The rate ;; Compare it with similar companies
- @t3 The method ;; Bring in a valuation specialist
```

And now, the one that nobody quotes. Here's what's in Polar's spreadsheet. [m1] It expects this stake to bring in $200,000 a year, every year. [m2] It uses a discount rate of 10%. When the cash is the same every year, forever, you can just divide one by the other, [m3] and you get $2,000,000. [ask] The math is right. But that's not the hard part. [ask2] Where did the $200,000 come from, and why 10%? [open] Those are the significant assumptions, so test each one. [t1] For the cash, look at Fern's budgets, and at what it's really brought in so far. Let's say that $200,000 holds up. [t2] For the rate, look at what investors want from companies like Fern. [t3] And if the method is complicated, bring in a valuation specialist.

## Change one number (sensitivity)

```screen
# A small change in the rate moves it a lot
columns h=440 $
- @c1 gray At 8% | 2500000
- @c2 gray Polar's 10% | 2000000
- @c3 green At 12.5% | 1600000
note @bias Which way does each choice push the value? ;; If it is always up, that is a sign of bias
```

So you look at similar companies, and they're closer to 12.5%. That doesn't sound like much. But watch what it does. [c2] At Polar's 10%, the stake is worth $2,000,000. [c3] At 12.5%, it's worth $1,600,000. That's $400,000 gone, and the cash didn't change at all. [c1] And if somebody used 8%, it'd be $2,500,000. That's why level 3 needs so much attention. A small change that sounds reasonable just moved the value by almost as much as all of the listed shares are worth. [bias] So look at all of management's choices together. If every one of them happens to push the value up, that's a sign of bias.

## What happened after year-end? (after)

```screen
# Judge the price on the day it was measured
timeline 0..10 pad=150
- @d1 1 December 31 ;; The date you test
- @d2 4.6 January ;; A similar company sells
- @d3 8.4 February ;; The market falls
[left 50]
note @g1 The sale helps you ;; It shows what buyers would pay
[right]
note @g2 The fall does not count ;; Though it may need a disclosure
```

There are three ways to test an estimate like this. You can test how Polar did it. You can work out your own number. We've done some of both. And the third way is to wait, and see what happens. [d1] The price that you're testing is for December 31. [d2] In January, a company a lot like Fern gets sold, and the price fits with a rate of about 12.5%. [g1] That's great evidence, because it shows what buyers were willing to pay at about that time. So Polar's $2,000,000 looks about $400,000 too high, and you'd ask Polar to correct it. [d3] Then in February, the whole market falls. Does that make the December number wrong? [g2] No. Nobody knew that in December. You're judging the value on that date, not guessing where it goes next. If the fall is big enough, Polar may have to disclose it.

## Would you take it? (try)

```screen
# Is this price good enough by itself?
[left 72]
table Price | Date | From
- @p1 Closing price | Jan 8 | The exchange
- @p2 Nonbinding quote | Dec 31 | A broker
- @p3 Binding quote | Dec 31 | Its own broker
- @p4 Closing price | Dec 31 | The exchange
[right]
countdown Yes or no
--- @done
# Only one of them stands on its own
table The price you get | Good enough? | What is wrong
- @a1 Closing price, January 8 | @b1 No | It is the wrong date
- @a2 A quote that is not binding | @b2 No | Nobody has to pay it
- @a3 A broker that Polar owns | @b3 No | Polar can influence it
- @a4 Closing price, December 31 | @b4 [g:Yes] | <
```

Your turn. Polar gives you four prices for December 31. [p1] One's from the exchange, for January 8. [p2] One's a broker's quote, and it says that it isn't binding. [p3] One's a binding quote, from a broker that belongs to Polar. [p4] And one's the closing price on December 31. Which ones are good enough by themselves? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The first one comes from a good source, [b1] but it's the wrong day. [a2] The second one is weak. [b2] If the broker doesn't have to buy at that price, it's easy to say. You'd look for another source. [a3] The third one is binding, and it's the right date. [b3] But Polar owns the broker, so it's really Polar talking. [a4] [b4] Only the last one stands on its own.

## The harder it is to look up (recap)

```screen
# Match the work to the level
recap
- @r0 First | Confirm that the investment is there
- @r1 Level 1 | Agree the price, and multiply
- @r2 Level 2 | Question the source, and compare
- @r3 Level 3 | Test the inputs, or build your own
- @r4 Always | Use the measurement date
```

[r0] First, confirm that the investment is there. [r1] For level 1, look up the price yourself, and multiply. [r2] For level 2, find out how the price was made, and compare it with another source. [r3] For level 3, test the method, the assumptions, and the data, or build your own estimate. [r4] And always ask what it was worth on the measurement date.

## One from the book (question)

Here's one from the book. Kodiak has four investments, and they're all about the same size. So the dollars won't help you. Ask where each price comes from. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Find the one that comes from a model
[left 42]
table Kodiak's | Level
- @a Listed shares | <1
- @b Treasury notes | <1
- @c Corporate bonds | <2
- @d Private company | <[g:3]
[right]
answers
- @ok A stake in a private company... ;; A model, and nobody quotes it
- @x1 Shares of a company listed... ;; You can look it up
- @x2 Treasury notes priced... ;; An active market, too
- @x3 Corporate bonds priced... ;; You can observe the inputs
```

Give each one a level. [a] [x1] The listed shares are level 1. You can look up the closing price. [b] The Treasury notes might look harder, because they come from dealers. [x2] But those are quotes in an active market, so they're level 1, too. [c] [x3] The bonds come from a pricing service that uses trades of similar bonds. That's level 2. There's some judgment, but you can check it against another source. [d] [ok] And the private company is worth whatever the model says, so it's level 3. That's the one with the highest risk, because somebody chose the cash flows and the rate, and a small change in either one moves the value a lot.

## Where to go next (outro)

So when nobody quotes a price, you don't have to guess, and you don't have to take management's word for it. You open up the model. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on fair value, the equity method, and credit losses. [next] In the next video, we'll look at revenue, where you start by assuming that there's a risk of fraud. [date] See you there.
