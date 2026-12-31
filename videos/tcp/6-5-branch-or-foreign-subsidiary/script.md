---
number: 6.5
title: Branch or subsidiary abroad
subtitle: When a profit made overseas gets to the U.S. return
bear: flag
---

## A tax on money they never got (hook)

```screen
# Taxed on profits that nobody paid out
timeline 2006..2024 pad=200
- @a 2006 2006 ;; They pay $40,000 for 13%
- @b 2017 2017 ;; A new tax on old profits
- @c 2024 2024 ;; The Supreme Court
table tight The Moores, through 2017 | Amount
- @d1 Their share of the profits | About $508,000
- @d2 Paid out to them | $0
- @d3 Their tax bill | $14,729
```

[a] In 2006, Charles and Kathleen Moore put $40,000 into a company that a friend had started in India, and they got 13% of it. The company was called KisanKraft, and it did well. [d1] By the end of 2017, the Moores' share of its profits was about $508,000. [d2] But none of that had been paid out to them. [b] Then there was a new tax law, [d3] and it gave them a bill for $14,729. They paid it, and they sued to get it back. [c] In 2024, the Supreme Court said that the tax could stand. That one happened only once. But some profits still get taxed that way, every year. [title] In this video, you'll learn when a profit made overseas gets to a U.S. return, and how that depends on what you set up there.

## Two ways to open (choice)

```screen
# One company, or two
svg h=490
<g data-at="b"><building x="0" y="10" width="740" height="340" /><icon name="building-2" x="190" y="240" size="96" /><icon name="store" x="550" y="240" size="96" class="green" />
<text x="190" y="408" text-anchor="middle" font-weight="500">Koala Inc.</text><text x="550" y="408" text-anchor="middle" font-weight="500">Shops in Japan</text></g>
<text class="ax" data-at="b2!" x="370" y="470" text-anchor="middle">A branch: one company</text>
<g data-at="s"><building x="900" y="10" width="300" height="340" /><icon name="building-2" x="1050" y="240" size="96" /><building x="1380" y="10" width="300" height="340" /><icon name="store" x="1530" y="240" size="96" class="green" />
<path d="M1222 290H1358" fill="none" stroke="var(--quiet)" stroke-width="3" /><text class="ax" x="1290" y="264" text-anchor="middle">100%</text>
<text x="1050" y="408" text-anchor="middle" font-weight="500">Koala Inc.</text><text x="1530" y="408" text-anchor="middle" font-weight="500">Koala Japan</text></g>
<text class="ax" data-at="s2!" x="1290" y="470" text-anchor="middle">A subsidiary: two companies</text>
```

Koala is a U.S. corporation, and it wants to open some shops in Japan. There are two ways to do it. [b] It can open a branch. The shops are just Koala, in another place, [b2] so there's only one company. [s] Or it can set up a Japanese corporation, and own all of its stock. [s2] Now there are two companies, and the second one is foreign. So it can't be on Koala's consolidated return, and what happens in Japan stays there, unless some rule brings it over.

## The first year is a loss (loss)

```screen
# A branch's loss counts now
[left 70]
table Koala's 2027 return | With a branch | With a subsidiary
- @u Made in the U.S. | $900,000 | $900,000
- @l The shops in Japan | @l1! (300,000) | @l2! 0
- (total) @t Taxable income | @l1! $600,000 | @l2! $900,000
- @x Tax at 21% | @x! $126,000 | @x! $189,000
[right]
image bakery 1:1 w=340
```

New shops usually lose money at first. [u] Say that Koala makes $900,000 in the U.S. in 2027, [l] and the shops lose $300,000. [t] What's Koala's taxable income? [pause 2] [l1] With a branch, the loss is Koala's own loss. So it goes right on the return, and the answer is $600,000. [l2] With a subsidiary, the loss belongs to somebody else. It stays in Japan, and Koala reports the whole $900,000. [x] That's $63,000 more tax this year. So if you expect to lose money for a while, a branch looks good.

## Then there's a profit (profit)

```screen
# A subsidiary puts a door in the way
svg h=490
<g data-at="p1"><icon name="store" x="130" y="16" size="84" class="green" /><text x="130" y="154" text-anchor="middle" font-weight="500">A branch</text></g>
<road y="58" from="250" to="1420" data-at="p1" />
<g data-at="p1"><icon name="file-text" x="1540" y="16" size="84" /><text x="1540" y="154" text-anchor="middle" font-weight="500">Koala's return</text></g>
<text class="ax" data-at="p2!" x="835" y="154" text-anchor="middle">The year it's earned</text>
<g data-at="q1"><icon name="store" x="130" y="296" size="84" /><text x="130" y="434" text-anchor="middle" font-weight="500">Koala Japan</text></g>
<road y="338" from="250" to="730" data-at="q1" />
<g data-at="q2"><icon name="door-closed" x="835" y="292" size="92" /></g>
<road y="338" from="940" to="1420" class="green" data-at="op" />
<text class="ax" data-at="op!" x="1180" y="296" text-anchor="middle">Unless it's controlled here</text>
<text class="ax" data-at="q2!" x="835" y="434" text-anchor="middle">Usually waits for a dividend</text>
<g data-at="q1"><icon name="file-text" x="1540" y="296" size="84" class="gray" /><text class="ax" x="1540" y="434" text-anchor="middle">Koala's return</text></g>
```

In 2028, the shops make $500,000. To keep it simple, leave out the tax that Japan takes, because that's the next video. [p1] With a branch, the profit goes to Koala's return [p2] in the year it's earned, just like the loss did. [q1] With a subsidiary, it starts out the same way. [q2] But there's a door in the way. Koala Japan is its own company, so its profit usually isn't Koala's income until there's a dividend. If that were the whole rule, everybody would leave the money overseas and never pay. [op] So for a company that's controlled from here, Congress opened the door.

## Who counts as control (cfc)

```screen
# Count the big U.S. owners, and then add them up
[left 66]
stack max=100 Who owns a company in Peru
- @g green 28 28% ;; Grizzly Inc.
- @k green 24 24% ;; Kenji
- @n (hatch) 8 8% ;; Ana
- @f gray 40 40% ;; Owners in Peru
list numbers
- @o1 Count each U.S. owner with at least 10% ;; Grizzly and Kenji
- @o2 Is that more than 50%? ;; @o2b! 52%, so yes
[right]
image oven 1:1 w=370
```

It's called a controlled foreign corporation, or a {CFC|C F C}. Koala Japan is an easy one, at 100%. So try one with a few owners. [g] Grizzly Inc., a U.S. company, has 28%. [k] [n] Kenji and Ana are U.S. citizens. Kenji has 24%, and Ana has 8%. [f] People in Peru have the rest. There are two steps, and the order matters. [o1] First, count only the U.S. owners who have at least 10%. So Ana's out. [o2] Then add up the ones who are left, and see if it's more than 50%. [o2b] It's 52%, so this is a CFC. You can use the votes or the value for both steps. And the Moores? They had 13%, so they were over the first line.

## What comes through the door (kinds)

```screen
# Two kinds of income come through every year
table Koala reports for 2028 | With a branch | With a subsidiary
- @i Interest: Subpart F income | $100,000 | @i1! $100,000
- @r The shops: tested income | 400,000 | @r1! 400,000
- @e 40% deduction | 0 | @e1! (160,000)
- (total) @z Taxable income | $500,000 | @z1! $340,000
- @y Tax at 21% | $105,000 | @y1! ==@y1+0.5 $71,400==
```

Koala owns a CFC, so two kinds of income go on its return every year, even with no dividend. [i] The first is Subpart F income. That's mostly income that's easy to move around, like interest, dividends, rent, and royalties. Say that $100,000 of the profit is interest like that. [i1] Koala reports all of it. [r] The second is net CFC tested income, and it's most of what's left. Older books call it {GILTI|guilty}. [r1] So the $400,000 from the shops comes over, too. [e] But a C corporation gets to deduct 40% of that one. [e1] That's $160,000. [z] With a branch, Koala reports all $500,000, [z1] and with a subsidiary, it's $340,000. [y] At 21%, the branch costs $105,000, [y1] and the subsidiary costs $71,400.

## The cash comes home (cash)

```screen
# The cash itself usually isn't taxed
[left 68]
table When the cash comes home | What happens
- @m1 From a branch | Nothing, it was always Koala's
- @m2 From Koala Japan | Already taxed, so not again
- @m3 From a company it doesn't control | A 100% deduction
[right]
image section-351-control 1:1 w=360
--- @tests
# The 100% deduction has three tests
[left 64]
list numbers
- @w1 Own at least 10% of the foreign company
- @w2 Hold the stock for more than 365 days
- @w3 Count only the profits it made outside the U.S.
[right]
image foreign-tax-baskets 1:1 w=380
```

In 2029, the cash comes home. [m1] With a branch, nothing happens. The money was always Koala's. [m2] With Koala Japan, it's a dividend. But Koala already paid tax on those profits, so it doesn't pay again. So who still has to wait for a dividend? [m3] Mostly, somebody who owns part of a foreign company that isn't a CFC. Say that Koala has 20% of a company in Chile. It reports nothing until the dividend comes, and then it may deduct all of it. [tests] There are three tests for that. [w1] Koala has to own at least 10%, [w2] and hold the stock for more than 365 days, around the time of the dividend. [w3] And it only covers profits that were made outside the U.S. If you miss one of the first two, there's no smaller deduction to fall back on, and the whole dividend is taxed.

## Three years, side by side (years)

```screen
# The branch wins the year with the loss
table Koala's U.S. tax on the shops | With a branch | With a subsidiary
- @v1 2027: they lose $300,000 | ($63,000) | $0
- @v2 2028: they make $500,000 | 105,000 | 71,400
- @v3 2029: the cash comes home | 0 | 0
- (total) @v4 Three years | @v4b! $42,000 | @v4b! $71,400
text @v5! After one more year like 2028: $147,000, and ==@v5+3 $142,800==
```

Now put the years next to each other. [v1] In 2027, the branch saved $63,000. [v2] In 2028, it cost $105,000, and the subsidiary cost $71,400. [v3] And 2029 cost nothing. [v4] [v4b] So after three years, the branch is ahead, $42,000 to $71,400. But that all comes from the loss. [v5] Give the shops one more year like 2028, and the subsidiary is in front, because it gets that 40% deduction every time.

## The whole thing (recap)

```screen
# When does it get to the U.S. return?
[left 66]
recap
- @r1 A branch | @r1b Every year, profit or loss
- @r2 A subsidiary's loss | @r2b It doesn't
- @r3 A CFC | @r3b Every year: Subpart F, and tested income
- @r4 Is it a CFC? | @r4b Count the 10% owners, then more than 50%
- @r5 A dividend | @r5b Already taxed, or maybe 100% deducted
[right]
image globe 1:1 w=360
```

So when does it get to the U.S. return? [r1] [r1b] For a branch, it's every year, profit or loss. [r2] [r2b] A subsidiary's loss never does. [r3] [r3b] If the subsidiary is a CFC, most of its profit comes over every year, as Subpart F income or tested income. [r4] [r4b] To see if it's a CFC, count the owners with 10%, and then look for more than half. [r5] [r5b] And a dividend has either been taxed already, or it may get a 100% deduction.

## One from the book (question)

Here's one from the book. There are four foreign companies, and you have to find the one that's a CFC. Take the two steps in order, and be careful with the first one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Throw out the small owners first
[left 44]
table tight Owners | Counted
- @a1 30% and 25% | ==@a1+3 55%==
- @a2 50% | 50%
- @a3 44%, 8%, 8% | 44%
- @a4 Six with 9% each | 0%
[right]
answers
- @ok Bear Co. owns 30%, and a U.S. citizen owns 25%
- @x1 Bear Co. owns 50%, and foreign persons own the rest ;; It takes more than half
- @x2 Bear Co. owns 44%, and two U.S. citizens own 8% each ;; The 8% owners don't count
- @x3 Six U.S. citizens own 9% each ;; Nobody has 10%
```

[a1] Take 30% and 25% first. Both are over 10%, so both count, and together that's 55%. [ok] It's more than half, so that's the CFC. [a2] With 50%, Bear Co. counts, [x1] but it has exactly half, and you need more than that. [a3] Next, 44% and two people with 8%. It adds up to 60%, and that's the trap. [x2] The two people don't count, so it's only 44%. [a4] And six citizens with 9% each have 54% together. [x3] But nobody has 10%, so there's nobody to count.

## Where to go next (outro)

So before you ask how much tax there is on a profit made overseas, ask whose profit it is, and when it gets here. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll put the other country's tax back in. When two countries tax the same income, you get a credit, but there's a lid on it. [date] See you there.
