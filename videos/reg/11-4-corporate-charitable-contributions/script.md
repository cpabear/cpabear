---
number: 11.4
title: A corporation's gifts: // the floor and the cap
subtitle: Only the part in between comes off this year
bear: birthday-cake
---

## A bigger gift that wastes nothing (hook)

```screen
[left 42]
image hospital-gift 4:3 ;; A bear in a suit, handing a big box of toys to a nurse in the lobby of a children's hospital
[right]
# Two gifts Koala could make
table | Smaller | Bigger
- @a Koala gives | @a1 $40,000 | @b1 $75,000
- @a2 Deducted in 2026 | @a2 $34,000 | @b2 $54,000
- @b3 Saved for later | 0 | $21,000
- (hl@lost) @a4 Lost for good | $6,000 | @b4 0
```

It's 2026, and Koala Inc. wants to help a children's hospital. [a] Say that it gives [a1] $40,000. [a2] On its tax return, it deducts $34,000. The other [a4] $6,000 is gone. Koala can't use it this year, or any other year. But what if it gives more? [b1] Say, $75,000. [b2] It deducts $54,000, [b3] and it saves the other $21,000 for later. [b4] Nothing gets thrown away. So a bigger gift rescues [lost] the $6,000 that a smaller one loses. [title] In this video, you'll see how that can be true, and you'll learn the two lines that every corporate gift has to fit between.

## Get the right income first (base)

```screen
# 1% and 10% of what?
[left 56]
table Koala, 2026 | Amount
- @i1 Gross profit | $950,000
- @i2 Operating expenses | (400,000)
- @i3 Dividends it received | 50,000
- (total) @i4 Income for the limits | $600,000
[right]
cap @not Not taken off yet
list plain
- @n1 The gift itself
- @n2 The deduction for dividends
- @n3 A loss carried back
```

Both of those lines are a percentage of Koala's income, so start with the right income. [i1] Take the gross profit, [i2] less the operating expenses, [i3] plus the dividends that it received. [i4] For Koala, that's $600,000. Now stop, because three things [not] have to wait. [n1] Don't take off the gift itself. [n2] Don't take off the dividends-received deduction, which is our next video. [n3] And don't take off a loss that's carried back from a later year. One that's carried forward does come off first, and we'll get to that in 11.6. And if a question tells you about dividends that the corporation paid, leave those alone. They're never a deduction.

## The floor and the cap (lines)

```screen
# Only the part in between counts
svg h=226
<g data-at="g1" data-fx="sweep"><bar x="0" y="80" width="106" class="gray" /></g>
<g data-at="g2" data-fx="sweep"><bar x="134" y="80" width="1052" class="green" /></g>
<g data-at="g3" data-fx="sweep"><bar x="1214" y="80" width="386" class="gray" /></g>
<g data-at="fl" data-fx="fade"><path d="M120 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="120" y="34" text-anchor="middle" font-weight="500">Floor: $6,000</text></g>
<g data-at="cp" data-fx="fade"><path d="M1200 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="1200" y="34" text-anchor="middle" font-weight="500">Cap: $60,000</text></g>
<text data-at="g2" x="134" y="216" font-weight="500">Deducted this year</text>
<text data-at="g3" x="1214" y="216" font-weight="500">Not this year</text>
table Koala | Of $600,000 | Amount
- @fl2 The floor | 1% | $6,000
- @cp2 The cap | 10% | 60,000
- (total) @most The most Koala can deduct | 9% | $54,000
```

Now draw the two lines. [fl] The first one is a floor, and it's new in 2026. [fl2] It's 1% of that income, so for Koala, it's $6,000. [g1] The first $6,000 that Koala gives isn't deductible this year. [cp] The second line is a cap, and it's been around for a long time. [cp2] It's 10%, or $60,000. [g3] Anything above that isn't deductible this year. [g2] So what counts is the part in between. [most] That means the most that a corporation can deduct is 9%, not 10%. That's how the tax staff in Congress explains the new law, and it's the reading that we follow. Some practitioners read it to allow the full 10%.

## The smaller gift (small)

```screen
# A gift that stops below the cap
svg h=226
<g data-at="un" data-fx="sweep"><bar x="0" y="80" width="106" class="hatch" /></g>
<g data-at="de" data-fx="sweep"><bar x="134" y="80" width="652" class="green" /></g>
<g data-at="un" data-fx="fade"><path d="M120 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="120" y="34" text-anchor="middle" font-weight="500">Floor: $6,000</text></g>
<g data-at="cap" data-fx="fade"><path d="M1200 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="1200" y="34" text-anchor="middle" font-weight="500">Cap: $60,000</text></g>
<g data-at="de"><text x="134" y="216" font-weight="500">Deducted</text></g>
[left 66]
table The smaller gift | Amount
- @t1 Koala gives | $40,000
- @t2 Below the floor | (6,000)
- (total) @t3 Deducted in 2026 | $34,000
[right]
note @gone The $6,000 ;; Lost for good
```

So let's put the gifts on it. [t1] Koala gives $40,000. [un] The first $6,000 is under the floor. [t2] Take it off, [t3] and Koala deducts [de] the other $34,000. [cap] The gift never reaches the cap, so the cap doesn't matter. But what happens to that $6,000? Nothing. [gone] It doesn't carry over to next year. The books took it as an expense, and the return never will, so it's a permanent difference.

## The bigger gift (large)

```screen
# A gift that goes over the cap
svg h=226
<g data-at="c2" data-fx="sweep"><bar x="0" y="80" width="106" class="gray" /></g>
<g data-at="de" data-fx="sweep"><bar x="134" y="80" width="1052" class="green" /></g>
<g data-at="ov" data-fx="sweep"><bar x="1214" y="80" width="286" class="gray" /></g>
<g data-at="g" data-fx="fade"><path d="M120 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="120" y="34" text-anchor="middle" font-weight="500">Floor: $6,000</text></g>
<g data-at="cap" data-fx="fade"><path d="M1200 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="1200" y="34" text-anchor="middle" font-weight="500">Cap: $60,000</text></g>
<g data-at="de"><text x="134" y="216" font-weight="500">Deducted: $54,000</text></g>
<g data-at="ov"><text x="1214" y="216" font-weight="500">Over the cap</text></g>
table Koala gives $75,000 | Carried forward
- @c1 Above the cap | $15,000
- @c2 Below the floor | 6,000
- (total) @c3 In all | $21,000
--- @when
# Koala has five years to use it
timeline 2026..2031 pad=80
- @y0 2026 2026 ;; The gift
- 2027 2027
- 2028 2028
- 2029 2029
- 2030 2030
- @y5 2031 2031 ;; The last year
- @sp span green 2026..2031 $21,000, used when there is room
text @back A gift is **never carried back**
```

[g] Now the bigger gift, $75,000. [cap] This one goes over the cap. [de] Koala deducts what's between the two lines, $54,000. [ov] The $15,000 above the cap isn't deductible this year, but it isn't lost. [c1] It carries forward. And what about the $6,000 at the bottom? Here's the twist. When a gift goes over the cap, [c2] the part under the floor gets to come along. [c3] So Koala carries forward $21,000. [when] [y0] It gets five years to use it. [sp] That's 2027 [y5] through 2031. [back] And it never goes back to an earlier year. So the $6,000 is lost only when the gift stays under the cap. That's what the exam wants you to notice. First check whether the gift went over the cap, and then decide what happens to the floor.

## When the gift is not cash (property)

```screen
# What would a sale have produced?
table Koala gives | Basis | Value | It counts for
- @s Stock, held 3 years | $10,000 | $25,000 | @s2 $25,000
- @i Inventory | 12,000 | 20,000 | @i2 12,000
- @p A painting ;; For an unrelated use | 8,000 | 30,000 | @p2 8,000
text @then Then use the **floor and the cap**
```

So far, Koala gave cash. When it gives property, there's one step before all of that. How much does the gift count for? Pretend that Koala sold it. [s] A sale of stock that it held for three years would be a long-term gain. [s2] So the stock counts for its full value, and nobody ever pays tax on the growth. [i] A sale of inventory would be ordinary income. [i2] So inventory counts only for its basis, or its value, if that's lower. The same goes for stock held for a year or less. [p] And there's one exception. If Koala gives a painting, or another thing that you can touch, and the charity uses it for something outside its mission, [p2] it counts only for its basis. [then] Once you have that number, the floor and the cap work the same way.

## Coats for a shelter (coats)

```screen
# Some inventory counts for more
stack @c max=18000 Coats worth $18,000, for a homeless shelter
- @b green 10000 $10,000 ;; Basis
- @h green 4000 $4,000 ;; Half of the growth
- (hatch) 4000 $4,000 ;; Not counted
eq @e $10,000 + $4,000 | @e2 **= $14,000**
text @ceil Never more than **twice the basis**
```

One kind of inventory gets a better deal. A C corporation gives it to a public charity, and the charity uses it only to care for people who are ill, or in need, or for infants. It has to say so in writing. [c] So Koala gives a homeless shelter some coats. [b] They cost $10,000, and they're worth $18,000. [h] Koala gets its basis, plus half of the growth. [e] That's $10,000, plus $4,000. [e2] $14,000. [ceil] But there's a ceiling. It can never be more than twice the basis.

## Now the tents (try)

```screen
# How much does this gift count for?
[left 58]
table The tents | Amount
- @b Basis | $10,000
- @v Value | $40,000
[right]
countdown
--- @go
# The tents stop at the ceiling
stack @w max=40000 Tents worth $40,000
- green 10000 $10,000 ;; Basis
- green 10000 $10,000 ;; Growth that counts
- (hatch) 20000 $20,000 ;; Not counted
- (mark) @cl 20000 Twice the basis
table The gift | Amount
- @a1 Basis plus half of the growth | $25,000
- @a2 Twice the basis | $20,000
- (total) @a3 It counts for | $20,000
```

You try one. Koala gives the same shelter some tents. [b] The basis is $10,000 again, [v] but these are worth $40,000. [stop] Stop the video here, and work it out. [pause 8] [go] [w] The growth is $30,000, and half of that is $15,000. [a1] Add the basis, and you get $25,000. [a2] But [cl] twice the basis is only $20,000. [a3] The ceiling wins, so the gift counts for $20,000.

## The date that counts (when)

```screen
# A promise in December can count for the year
timeline 0..5.5 pad=120
- @v 0.4 December 10 ;; The board approves
- @y 1.1 ^ December 31 ;; The year ends
- @d 4.6 April 15 ;; The last day to pay
- @s span green 1.1..4.6 Still counts for 2026
text @acc Only for a corporation on the **accrual method**
```

One more thing the exam asks about is the date. Koala keeps its books on the accrual method. [v] On December 10, the board approves a gift. [y] The year ends, and Koala still hasn't paid. Can it take the deduction for 2026? [s] It can, as long as it pays by the 15th day of the fourth month after year-end. [d] For a calendar year, that's April 15. [acc] A corporation on the cash method doesn't get that.

## On one screen (recap)

```screen
# Five steps for a corporate gift
recap
- @r1 What the gift counts for | @r1b Cash, value, or basis
- @r2 The right income | @r2b Before the gift comes off
- @r3 Below 1% | @r3b Not deductible
- @r4 From 1% to 10% | @r4b Deducted this year
- @r5 Over 10% | @r5b Carry it forward 5 years, with the 1%
```

Here's the whole thing. [r1] Work out what the gift counts for. [r1b] It's the cash, or the value, or just the basis. [r2] Find the right income, [r2b] before the gift comes off, and before the deduction for dividends. [r3] The first 1% [r3b] doesn't count. [r4] What's between the lines [r4b] comes off this year. [r5] And if the gift goes over the cap, [r5b] the extra carries forward for five years, and it takes the 1% with it.

## Your turn (question)

Now you try one from the book. Salmon Entertainment gave cash to charity in 2026. It wants two amounts, what it can deduct this year, and what it can carry to 2027. Draw the two lines first, and watch for a number that you don't need. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Salmon gave more than the cap
[left 54]
svg h=226
<g data-at="f" data-fx="sweep"><bar x="30.0" y="80" width="44.0" class="gray" /></g>
<g data-at="d" data-fx="sweep"><bar x="102.0" y="80" width="494.0" class="green" /></g>
<g data-at="o" data-fx="sweep"><bar x="624.0" y="80" width="218.0" class="gray" /></g>
<g data-at="g" data-fx="fade"><path d="M88 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="88" y="34" text-anchor="middle" font-weight="500">Floor</text></g>
<g data-at="g" data-fx="fade"><path d="M610 54V164" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="610" y="34" text-anchor="middle" font-weight="500">Cap</text></g>
<g data-at="d"><text x="102.0" y="216" font-weight="500">$45,000</text></g>
<g data-at="o"><text x="624.0" y="216" font-weight="500">$20,000</text></g>
table Salmon gave $70,000 | Carried forward
- @t1 Above the $50,000 cap | $20,000
- @t2 Below the $5,000 floor | 5,000
- (total) @t3 In all | $25,000
[right]
answers
- @x1 $45,000; $20,000 ;; Leaves the floor behind
- @ok $45,000; $25,000
- @x2 $50,000; $20,000 ;; Has no floor
- @x3 $65,000; $0 ;; Has no cap
```

Salmon's income for the limits is $500,000. So the floor is $5,000, and the cap is $50,000. [g] It gave $70,000, so it went over the cap. [d] It deducts what's in between, $45,000. [o] [t1] The $20,000 above the cap carries forward. [f] And because the gift went over the cap, [t2] the $5,000 under the floor goes with it. [t3] That makes $25,000. [ok] And the $40,000 of dividends that Salmon paid? That's the number you didn't need. Now the wrong answers. [x1] The first one has the right deduction, but it leaves the floor behind. [x2] $50,000 is the whole cap, with no floor. [x3] And $65,000 has a floor, but no cap.

## Where to go next (outro)

So draw two lines, and look at where the gift ends. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, money goes from one corporation to another, and you'll see why a dividend can be taxed three times, and the deduction that stops it. [date] See you there.
