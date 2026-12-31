---
number: 7.1
title: The trade name first, // then goodwill
subtitle: Why the order changes the size of the loss
bear: painting
question: MCQ-BAR-00457
---

## Two write-downs in one quarter (hook)

```screen
# Two write-downs in one quarter
[left 46]
image supermarket 1:1 w=440
[right]
table Kraft Heinz, end of 2018 | Loss
- @g Goodwill | $7.1 billion
- @i Intangible assets | $8.3 billion
- (total) @t Impairment losses | $15.4 billion
```

In February 2019, Kraft Heinz told its investors that some of what it owned was worth less than its books said. [g] It wrote down goodwill by $7.1 billion, mostly in two parts of the business. [i] And it wrote down intangible assets by $8.3 billion, mostly the Kraft and Oscar Mayer trademarks. [t] That's $15.4 billion of losses in one quarter, as it first reported them. So here's a question. When a brand and the goodwill around it both need a test, does it matter which one goes first? It does. [title] In this video, we'll test a trade name, and then the goodwill, and you'll see how the wrong order makes the loss too big.

## A business on the books (unit)

```screen
# Polar's frozen dinner business
stack max=1100 On the books at $1,100,000
- @oth gray 600 $600,000 ;; Everything else
- @tn dark 200 $200,000 ;; Trade name
- @gw green 300 $300,000 ;; Goodwill
[left 50]
note @tn2 Trade name ;; Tested by itself
[right]
note @gw2 Goodwill ;; Tested with its reporting unit
image funded-research-lab 1:1 w=310
```

Here's Polar Inc.'s frozen dinner business. Polar bought the whole thing a few years ago. [oth] There's a factory, some trucks, and a lot of dinners, less what it owes. That's $600,000. [tn] There's a trade name that people know, for $200,000. Polar can renew it for almost nothing, as long as it likes. [gw] And there's goodwill. That's what Polar paid on top of everything that it could put a name to. In FAR, you learned that neither of these gets amortized. They get tested instead, at least once a year. [tn2] The trade name can be sold, so it's tested by itself. [gw2] But nobody can buy goodwill without the business. So you test the whole business that it belongs to. That's called the reporting unit. It's an operating segment, or one level below that.

## What sends you to the test (signs)

```screen
# A bad year can bring the test forward
[left 56]
doc Frozen dinners ;; This year
- @s1 (hl@s1b) A rival brand opened in every store
- @s2 (hl@s2b) Cheese costs 30% more
- @s3 (hl@s3b) The biggest customer left
- @s4 (hl@s4b) The founder retired
[right]
note @no A sign is not a loss ;; It means that you look now
note @year No signs? ;; You still test once a year
image currency-option-floor 1:1 w=310
```

Now Polar has a bad year. You don't wait for the annual test if something tells you that the value may have dropped. So read through the year, and look for signs. [s1] A rival brand opened in every store. [s1b] That's a tougher market. [s2] Cheese costs 30% more, [s2b] so that squeezes the profit. [s3] The biggest customer left. [s3b] That's one, too. [s4] And the founder retired. [s4b] Losing a key person counts. In a question, the signs could also be a falling share price, or a plan to sell part of the business. [no] But a sign isn't a loss. It only tells you to look, and to look now. [year] And it doesn't work the other way. If nothing bad happened, you still have to test once a year.

## The quick look (look)

```screen
# You may start with a quick look
flow
- @q1 More likely than not impaired? | @n1 No > Stop here
- @q2 Fair value below the carrying amount? | @n2 No > No loss
- @e (end) Record a loss
text @skip The first question is **optional**, for any asset, in any year
```

You may not need a number at all. For the trade name and for the goodwill, Polar is allowed to start with a quick look. [q1] Is it more likely than not that this is worth less than the books say? More likely than not means over 50%. [n1] If the answer's no, stop. You're finished for the year. [q2] If it's yes, you need the real test. You measure fair value, and you compare. [n2] If fair value is higher, there's no loss. [e] If it's lower, there is. [skip] And the quick look is a choice. Polar can skip it for one asset, and use it for another. When a question says that the company skips the qualitative assessment, that's all it means. Go straight to the numbers.

## First, the trade name (name)

```screen
# The trade name is one comparison
[left 66]
stack max=200 On the books
- @c gray 200 $200,000
stack max=200 What it would sell for today
- @f green 140 $140,000
- @l (hatch) 60 $60,000 ;; Impairment loss
[right]
image software-code-sprint 1:1 w=380
--- @j1
# There is no cash flow step
[left 58]
journal The trade name
- @j1 Dr Impairment loss | 60,000
- @j2 Cr Trade name | 60,000
[right]
note @cash Undiscounted cash flows? ;; @skip Only for assets that run out
image working-capital-pipes 1:1 w=310
```

With a year like that, Polar goes straight to the numbers, and it starts with the trade name. [c] It's on the books at $200,000. [f] Polar gets a valuation, and today the name would bring $140,000. [l] So the loss is $60,000. That's the entire test. [j1] Debit an impairment loss, [j2] and credit the trade name. [cash] Now, for a machine or a patent, there's a step before this one. You add up the undiscounted cash flows, and see if they cover the cost. [skip] Don't do that here. A trade name with no end in sight would nearly always pass, because its cash flows never stop. So if a question gives you undiscounted cash flows for a trade name like this, leave them alone.

## Then the whole unit (goodwill)

```screen
# The unit steps down twice
svg h=636
<g data-at="b1" data-fx="fade"><rect x="300" y="260" width="280" height="240" fill="var(--track)" /><rect x="300" y="260" width="280" height="5" fill="var(--quiet)" /><rect x="300" y="180" width="280" height="77" fill="var(--track)" /><rect x="300" y="180" width="280" height="5" fill="var(--quiet)" /><rect x="300" y="60" width="280" height="117" fill="var(--track)" /><rect x="300" y="60" width="280" height="5" fill="var(--quiet)" /></g>
<g data-at="b2" data-fx="fade"><rect x="720" y="260" width="280" height="240" fill="var(--track)" /><rect x="720" y="260" width="280" height="5" fill="var(--quiet)" /><rect x="720" y="204" width="280" height="53" fill="var(--track)" /><rect x="720" y="204" width="280" height="5" fill="var(--quiet)" /><rect x="720" y="84" width="280" height="117" fill="var(--track)" /><rect x="720" y="84" width="280" height="5" fill="var(--quiet)" /></g>
<g data-at="b3" data-fx="fade"><rect x="1140" y="260" width="280" height="240" fill="var(--track)" /><rect x="1140" y="260" width="280" height="5" fill="var(--quiet)" /><rect x="1140" y="204" width="280" height="53" fill="var(--track)" /><rect x="1140" y="204" width="280" height="5" fill="var(--quiet)" /><rect x="1140" y="140" width="280" height="61" fill="var(--tint)" /></g>
<path data-at="fv" data-fx="draw" d="M270 140H1450" stroke="var(--green)" stroke-width="5" pathLength="1000" stroke-dasharray="1000" />
<path d="M240 502H1480" stroke="var(--text)" stroke-width="3" />
<text x="262" y="131" text-anchor="end">Goodwill</text>
<text x="262" y="231" text-anchor="end">Trade name</text>
<text x="262" y="392" text-anchor="end">Everything else</text>
<g data-at="fv" data-fx="fade"><text x="1474" y="136" font-weight="500">$900,000</text><text x="1474" y="182" class="ax">Fair value</text></g>
<g data-at="b1" data-fx="fade"><text x="440" y="554" text-anchor="middle" font-weight="500">$1,100,000</text><text x="440" y="602" text-anchor="middle" class="ax">Before</text></g>
<g data-at="b2" data-fx="fade"><text x="860" y="554" text-anchor="middle" font-weight="500">$1,040,000</text><text x="860" y="602" text-anchor="middle" class="ax">Trade name: -$60,000</text></g>
<g data-at="b3" data-fx="fade"><text x="1280" y="554" text-anchor="middle" font-weight="500">$900,000</text><text x="1280" y="602" text-anchor="middle" class="ax">Goodwill: -$140,000</text></g>
--- @ent
# The loss is the gap
eq @m1 $1,040,000 | @m1 - $900,000 | @m2 **= $140,000**
[left 63]
journal The goodwill
- @j1 Dr Goodwill impairment loss | 140,000
- @j2 Cr Goodwill | 140,000
[right]
note @old "Implied" goodwill? ;; @gone That second step is gone
image patent-seal-vault 1:1 w=310
```

Now the goodwill. [b1] The business was on the books at $1,100,000. [b2] But you've just taken $60,000 off the trade name. So before you compare anything, the unit is down to $1,040,000. That's its first step down. [fv] Next, what's the entire business worth today? Say that a buyer would pay $900,000 for it. [b3] The unit can't stay above that line, so it steps down again, and this time, it comes out of goodwill. [ent] How much? [m1] The unit's carrying amount, goodwill included, less its fair value. [m2] That's $140,000. [j1] Debit a goodwill impairment loss, [j2] and credit goodwill. It started at $300,000, so there's $160,000 left. [old] There used to be a second step here. You had to work out what the goodwill was worth by itself. [gone] That's gone. But the exam may still give you the fair value of the net assets, to see if you'll use it.

## Now try it in the wrong order (order)

```screen
# Goodwill first counts the same $60,000 twice
table What gets recorded | Trade name first | Goodwill first
- @a The unit, before the goodwill test | $1,040,000 | @a2 $1,100,000
- Its fair value | 900,000 | 900,000
- Goodwill loss | $140,000 | @c2 $200,000
- (hl@twice) Trade name loss | 60,000 | @d2 60,000
- (total) Total loss | $200,000 | @e2 $260,000
```

So what if you'd started with goodwill? [a] We tested it with the unit at $1,040,000. [a2] In the wrong order, the trade name hasn't been touched yet, so the unit is still at $1,100,000. [c2] That makes the goodwill loss $200,000. [d2] Then you test the trade name, and it loses its $60,000 anyway. [e2] Now you've taken off $260,000, and the unit is on the books at $840,000. But it's worth $900,000. [twice] You charged goodwill for the drop in the trade name, and then you charged the trade name, too. So when other assets are being tested at the same time, they go first. That's true for a trade name, and it's true for a factory, too.

## A much worse year (try)

```screen
# What if the unit is worth only $600,000?
[left 58]
table tight After the trade name's loss | Amount
- @f1 The unit's carrying amount | $1,040,000
- @f2 Goodwill in the unit | $300,000
- @f3 Fair value of the unit | $600,000
[right]
countdown How big is the goodwill loss?
image lab 1:1 w=290
--- @done
# The loss stops when goodwill runs out
stack max=1040 The unit on the books: $1,040,000
- @p1 gray 600 $600,000 ;; Fair value
- @p3 green 300 $300,000 ;; Goodwill loss
- @p2 (hatch) 140 $140,000 ;; Not recorded
[left 50]
note @cap $440,000 is the gap ;; But there is only $300,000 of goodwill
[right]
note @up If the unit recovers ;; @up2 Goodwill stays where it is
image forecast-hedge-shield 1:1 w=310
```

Your turn. Same business, but let's make it a much worse year. [f1] After the trade name, the unit is at $1,040,000. [f2] It has $300,000 of goodwill in it. [f3] And this time, a buyer would pay only $600,000 for all of it. How big is the goodwill loss? [stop] Stop the video here, and work it out. [pause 8] [done] [p1] The gap is $1,040,000 less $600,000. [cap] That's $440,000. But Polar only has $300,000 of goodwill. [p3] So the loss is $300,000, and goodwill goes to zero. It can't go below that. [p2] The other $140,000 isn't recorded by this test. You don't push it onto the factory. If the factory is impaired, its own test will say so. [up] And say that things get better next year, and the business is worth twice as much. [up2] The goodwill stays where it is. You never write it back up, and the same goes for the trade name.

## Before you answer (recap)

```screen
# Two tests, in order
recap
- @r1 A sign, or once a year | @r1b Look, or go straight to the numbers
- @r2 Trade name first | @r2b Its carrying amount less its fair value
- @r3 Then the whole unit | @r3b Its new carrying amount, with goodwill
- @r4 The goodwill loss | @r4b The gap, up to all of the goodwill
- @r5 Later on | @r5b No going back up
```

So here's the order. [r1] Something goes wrong, or a year goes by. [r1b] You can take a quick look, or go straight to the numbers. [r2] The trade name goes first, [r2b] against its own fair value. [r3] Then the whole unit, [r3b] at the carrying amount that it has now. [r4] The goodwill loss is the gap, [r4b] but never more than the goodwill. [r5] And once it's down, [r5b] it stays down.

## One from the book (question)

Here's one from the book. Kodiak has one reporting unit to test, and the question gives you more numbers than you need. So before you subtract anything, decide which two you want. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Compare the whole unit with its fair value
[left 52]
table Kodiak's reporting unit | Amount
- @a Carrying amount, with goodwill | $5,000,000
- @b Fair value of the unit | (4,400,000)
- (total) @c The gap | $600,000
- @d Goodwill, the most it can lose | $1,000,000
[right]
answers
- @ok $600,000
- @x1 $700,000 ;; The old second step
- @x2 $900,000 ;; Fair value of the net assets, not the unit
- @x3 $1,000,000 ;; The cap, not the loss
```

[a] The unit is on the books at $5,000,000, and that already includes the goodwill. Don't add it again. [b] The unit's fair value is $4,400,000. [c] So the gap is $600,000. [d] There's $1,000,000 of goodwill, so there's enough to cover it, [ok] and the loss is $600,000. [x1] If you got $700,000, you worked out what the goodwill was worth by itself. That's the step that's gone. [x2] $900,000 compares the unit with the fair value of its identifiable net assets. That number was there to tempt you. [x3] And $1,000,000 wipes out all of the goodwill. That's the most that Kodiak could lose, not what it lost.

## Where to go next (outro)

So before you test goodwill, ask what else is being tested. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, somebody buys one piece of a reporting unit, and we'll see how much of the goodwill leaves with it. [date] See you there.
