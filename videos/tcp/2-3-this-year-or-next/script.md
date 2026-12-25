---
number: 2.3
title: This year or next: // timing, and a change in the law
subtitle: What to move across New Year's Day, and which way
bear: balloons
---

## One week apart (hook)

```screen
# What does one week change?
[left 40]
image piano-shop 4:3 ;; A man in his piano workshop, phone in hand, looking up at a December wall calendar
[right]
table If he sells | Dec. 28 | Jan. 4
- @g Gain | $20,000 | $20,000
- @r His tax bracket | 24% | @r2 12%
- @t Tax on the gain | $4,800 | @t2 ==@t2+0.3 $2,400==
```

It's December 28, and Miles has some shares that he wants to sell. He's only had them for eight months, so the gain is taxed like his pay. He could sell them today, or he could wait a week. [g] It's a $20,000 gain, either way. [r] Say he's had a very good year, so right now he's in the 24% bracket. [r2] But he's taking most of next year off, and he'll be in the 12% bracket. [t] So today, it costs him $4,800. [t2] Next week, it's half of that. [title] It's the same gain, and the same shares. So which dollars can you move across New Year's Day, and which way should they go? That's what we'll do in this video. And at the end, there's a trap about getting paid.

## Two arrows (line)

```screen
# Income goes one way, deductions the other
svg h=510
<path d="M840 76V122M840 252V322M840 452V500" stroke="var(--text)" stroke-width="3" /><text x="840" y="42" text-anchor="middle" font-weight="500">New Year's Day</text>
<text class="ax" x="0" y="42">2026, at 24%</text><text class="ax" x="1240" y="42">2027, at 12%</text>
<g data-at="i"><text x="0" y="176" font-weight="500">$20,000 of income</text><text class="ax" x="0" y="228">$4,800 of tax</text></g>
<arrow x="500" y="146" width="680" class="green" data-at="w" text="Income waits" />
<g data-at="w2"><text x="1240" y="176" font-weight="500">$2,400 of tax</text><text class="ax" x="1240" y="228">$2,400 less</text></g>
<g data-at="d"><text x="1240" y="376" font-weight="500">A $5,000 gift</text><text class="ax" x="1240" y="428">$600 off his tax</text></g>
<arrow x="500" y="346" width="680" way="back" class="green" data-at="n" text="Deductions go now" />
<g data-at="n2"><text x="0" y="376" font-weight="500">$1,200 off his tax</text><text class="ax" x="0" y="428">$600 more</text></g>
small @d He itemizes, and his other gifts are already past the 0.5% floor
text @pr If the price could fall, ==@pr+1.5 don't wait to save on tax==
```

Let's draw a line at New Year's Day. On this side, Miles pays 24%, and on that side, 12%. [i] So where do you want his income? Where the rate is low. [w] He waits, and sells in January, [w2] and he saves $2,400. A deduction goes the other way. [d] Say he's planning to give $5,000 to his church next spring, and he itemizes. At 12%, that would take $600 off his tax. [n] If he gives it now, [n2] it takes off $1,200. It's the same $5,000. So income goes to the low rate, and deductions go to the high one. That's most of tax planning. [pr] But look at the price of the shares, too. If they might fall by 10% next week, don't wait to save on tax.

## It can go the other way (reverse)

```screen
# Look at next year's rate first
table Next year's rate | Income | Deductions
- @lo Lower, like Miles | Wait | Now
- @sa The same | @sa2 Wait | Now
- @hi Higher, with a promotion | @hi2 ==@hi2+0.4 Now== | @hi3 ==@hi3 Wait==
- @wi Higher, for a widow | @wi2 ==@wi2 Now== | @wi2 ==@wi2+0.5 Wait==
note @am In an AMT year, paying state tax early saves nothing ;; @am2 The AMT doesn't allow that deduction
```

That was easy, because next year's rate is lower. [lo] What if it isn't? [sa] If the rate stays the same, [sa2] he should still wait. He pays the same tax, but he pays it a year later, and he keeps the money until then. [hi] But what if he's about to be promoted, and his rate goes up? [hi2] Then it all turns around. Take the income now, [hi3] and save the deductions for next year. [wi] And here's one that you could miss. When somebody's husband dies, she can still file a joint return for that year. After that, she's usually single, and those brackets are about half as wide. [wi2] So she takes income now, too. [am] And check the AMT, too. Remember, it doesn't allow a deduction for state taxes. [am2] So if she owes AMT this year, paying those early won't save her anything.

## What counts as December (side)

```screen
# Which year does each one land in?
svg h=640
<path d="M840 76V620" stroke="var(--text)" stroke-width="3" /><text x="840" y="42" text-anchor="middle" font-weight="500">New Year's Day</text>
<text class="ax" x="0" y="42">2026</text><text class="ax" x="1680" y="42" text-anchor="end">2027</text>
<g data-at="ck!"><icon name="mail" x="40" y="137" size="64" /><text x="112" y="156" font-weight="500">A check</text><text class="ax" x="112" y="206">Mailed December 31</text></g>
<g data-at="cc!"><icon name="credit-card" x="40" y="307" size="64" /><text x="112" y="326" font-weight="500">A credit card</text><text class="ax" x="112" y="376">Charged December 30</text></g>
<g data-at="in!"><icon name="piggy-bank" x="40" y="477" size="64" /><text x="112" y="496" font-weight="500">Interest</text><text class="ax" x="112" y="546">Added December 31, left in the bank</text></g>
<g data-at="pl!"><icon name="handshake" x="1000" y="137" size="64" /><text x="1072" y="156" font-weight="500">A pledge</text><text class="ax" x="1072" y="206">Paid in February</text></g>
<g data-at="sh!"><icon name="trending-up" x="1000" y="307" size="64" /><text x="1072" y="326" font-weight="500">Gift of shares</text></g><g data-at="sh2!"><text class="ax" x="1072" y="376">Sent December 30, there January 5</text></g>
```

So Miles decides to give now. When does it count? I'll give you some gifts, and you tell me which side they go on. [pause 0.5] He mails a check on December 31, and the church cashes it in January. [pause 1.5] [ck] That's this year. It counts when he mails it. He puts it on a credit card on December 30, and pays the card in January. [pause 1.5] [cc] That's this year, too. It counts when it's charged. [pl] But if he only promises the money, and pays in February, that's next year. [sh] And with shares, it's not when he tells his broker. [sh2] It's the day that they get to the church's account, so he has to start early. Now, income. The bank adds interest to his savings on December 31, and he doesn't touch it. [pause 1.5] [in] That's this year. REG called this constructive receipt: once the money's there for you to take, it's yours.

## One mortgage payment (mortgage)

```screen
# One month of interest can move, and only once
timeline 0..3 h=400
- @p 0.93 ^ December 29 ;; Pays both
- @j 1 w=330 January 1 ;; Payment due
- @f 2 w=330 February 1 ;; Payment due
- @dec span green 0..1 December's interest
- @jan span gray 1..2 January's interest
table @x What she can deduct in 2026 | Interest
- @x January 1 payment, for December | $1,900
- @y February 1 payment, for January | $0
```

Here's a deduction that people try to move, and it only works once. You pay mortgage interest after the month is over. [j] So a payment that's due January 1 [dec] is for the interest in December. [f] And the February payment [jan] is for January. Ines itemizes. [p] On December 29, she makes both of those payments. How much can she deduct this year? [pause 1.5] [x] The first one had $1,900 of December's interest in it. December's over, she paid it, so she deducts it now. [y] But the other one pays for a month that hasn't happened yet. She has to wait for that one, even though the money's gone. And next year, she starts a month behind. So just to keep up, she has to do it again every December.

## When the law changes (law)

```screen
# The next cliff is in 2030
columns h=470 $ max=50000
- (legend) gray The most state and local tax you can deduct
- @a 2026 | 40,400
- @b 2027 | 40,804
- @c 2028 | 41,212
- @d 2029 | 41,624
- @e green 2030 | 10,000
text @f $24,000 of state tax, paid in December 2029, ==@f+1 is all deductible==
--- @t
# What ends, and when
timeline 2025..2031 h=420
- @t span green 2025..2029 Tips, overtime, car loans, and seniors
- @s span row=2 gray 2025..2030 The higher state tax cap
- @o 2028.93 w=440 December 2028 ;; Overtime deduction ends
- @s 2029.97 ^ w=440 January 2030 ;; Back to $10,000
note @tc Old questions may say tax rates go up after 2025 ;; They don't. Those rates are permanent now
```

Next year can also be different because the law is. [a] This is the most that you can deduct for state and local taxes, if your income isn't too high. [b] It goes up by 1% a year, [c] and again, [d] and again. [e] And then in 2030, it falls to $10,000. So say a couple itemizes, and they owe $24,000 of state tax. [f] If they pay it by the end of 2029, they can deduct all of it. If they wait until January, they lose $14,000 of deduction. [t] And you've seen the other ones. The deductions for tips, overtime, car loans, and seniors all stop after 2028. [s] The higher cap on state taxes lasts one more year. [o] So would Arlo want his overtime in December 2028, or in January 2029? December. In January, there's no deduction for it. [tc] And if you find an old question that says tax rates go up after 2025, forget it. Those rates are permanent now.

## Before you move it (recap)

```screen
# Three questions at New Year's Day
cards
- @a :percent: Next year's rate ;; Income goes to the low one, and deductions go to the high one
- @b :landmark: The law ;; 2028 is the last year for overtime, and 2029 for the higher state tax cap
- @c :calendar-check: The date it counts ;; When it's yours to take, or when it's really paid
```

So before you move anything, ask what next year looks like. [a] If the rate's lower, or the same, income waits, and deductions go now. If it's higher, turn that around. [b] Then ask if the law's about to change. [c] And last, look at the date it really counts, because a promise isn't a payment, and money you can already take is already yours.

## One from the book (question)

Here's the trap that I promised. This one's about somebody who works for themselves, and wants to be paid next year. All four choices sound like they'd do it, and only one of them does. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Could Quinn have the money in December?
[left 46]
table What Quinn does | Could Quinn take it?
- @a Holds the checks | Yes, already has them
- @b Tells customers to wait | Yes, they offered
- @c Uses a bookkeeper | Yes, through the bookkeeper
- @d Bills in January | ==@d+0.6 No==
[right]
answers
- @a Holding customers'... ;; December income
- @b Asking customers... ;; December income
- @c Having customers pay... ;; December income
- @ok Waiting until January 2...
```

Ask the same thing about each one. Could Quinn have the money in December? [a] Holding the checks doesn't work. Quinn already has them. [b] Telling somebody to pay you later, when they're trying to pay you now, doesn't work either. The money was there to take. [c] And if the bookkeeper gets the money for Quinn, then Quinn got the money. [d] But nobody pays a bill they don't have. If Quinn waits, and sends the invoices on January 2, there's nothing to take until then. [ok] So that's 2027 income. You can choose when to send a bill. Once somebody's ready to pay it, you can't choose anymore.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about just this, 2026 or 2027. [next] In the next video, Arlo gives $8,000 to charity every year, and it hardly changes his tax. So we'll move two years of gifts to the same side of the line, and see what happens. [date] See you there.
