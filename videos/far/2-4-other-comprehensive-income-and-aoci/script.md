---
number: 2.4
title: Other comprehensive income // and AOCI
subtitle: The gains that skip net income, and how they come back
bear: camera
question: MCQ-FAR-00068
links: Statement of Comprehensive Income: the chapter, practice questions, and a simulation
---

## The same gain, twice (hook)

```screen
# Two investments went up by the same amount
table Polar Co., Year 1 | Cost | Worth now | In net income
- @stock Stock in another company | $50,000 | $58,000 | @sa! $8,000
- @bond A bond, available for sale | $50,000 | $58,000 | @ba! **$0**
big @q Where did the bond's $8,000 go?
```

Polar Co. made two investments in Year 1. [stock] It bought some stock for $50,000, and by December, it was worth $58,000. [bond] It bought a bond, too. Same cost, same value at the end of the year. [sa] The gain on the stock is in net income, all $8,000 of it. [ba] The gain on the bond isn't. [q] So where did it go? [title] In this video, we'll follow that $8,000 to a place called other comprehensive income. You'll see what else ends up there, and how it finds its way back.

## Two paths into equity (paths)

```screen
# A gain has two paths into equity
svg h=500
<g data-at="most-0.6"><text x="0" y="262" font-weight="500">A gain or</text><text x="0" y="318" font-weight="500">a loss</text></g>
<g data-at="most"><path d="M250 250C360 250 340 110 480 110M464 96L482 110L464 124" fill="none" style="stroke:var(--text);stroke-width:3" /><text x="510" y="125" font-weight="500">Net income</text><text x="510" y="178" style="fill:var(--quiet)">Most of them</text></g>
<g data-at="re"><path d="M800 110H1130M1114 96L1132 110L1114 124" fill="none" style="stroke:var(--text);stroke-width:3" /><text x="1165" y="125" font-weight="500">Retained earnings</text><text x="1165" y="178" style="fill:var(--quiet)">In equity</text></g>
<g data-at="oci"><path d="M250 290C360 290 340 410 480 410M464 396L482 410L464 424" fill="none" style="stroke:var(--green);stroke-width:4" /><text x="510" y="425" font-weight="500">OCI</text></g>
<g data-at="why"><text x="510" y="478" style="fill:var(--quiet)">Swings that may reverse</text></g>
<g data-at="aoci"><path d="M800 410H1130M1114 396L1132 410L1114 424" fill="none" style="stroke:var(--green);stroke-width:4" /><text x="1165" y="425" font-weight="500">AOCI</text><text x="1165" y="478" style="fill:var(--quiet)">In equity</text></g>
</svg>
eq @ci Net income + OCI | @ci2 = **comprehensive income**
```

Every gain or loss that a company records ends up in equity. But there are two ways to get there. [most] Most of them go through net income, [re] which closes to retained earnings. [oci] A few take the other path. They go to other comprehensive income, or OCI, [aoci] and that closes to its own line in equity: accumulated other comprehensive income, or AOCI. Why have a second path? Because [why] some values move up and down with the market, and they may well move back before anything is sold. If all of that went through net income, it would jump around for reasons that have nothing to do with how the business did. [ci] Add the two together, [ci2] and you get comprehensive income.

## The short list (list)

```screen
# PUFI: the four kinds of items in OCI
list plain
- @p **P**ension adjustments ;; Prior service cost, and actuarial gains and losses
- @u **U**nrealized gains and losses ;; On available-for-sale debt and cash flow hedges
- @f **F**oreign currency translation ;; Of a foreign subsidiary's statements
- @i **I**nstrument-specific credit risk ;; On the company's ==@own own debt==, at fair value
```

So what goes there? It's a short list, and there's a word to help you remember it: {PUFI|puffy}. [p] P is for pensions. When a plan changes, or the estimates behind it do, those adjustments start out in OCI. [u] U is for unrealized gains and losses on available-for-sale debt securities, like Polar's bond. Gains and losses on cash flow hedges go with them. [f] F is for foreign currency translation, from turning a foreign subsidiary's statements into dollars. [i] And I is for instrument-specific credit risk. That's for a company that carries its own debt at fair value. When the value moves because [own] the company's own credit got better or worse, that part goes to OCI. If something isn't on this list, it goes to net income.

## The look-alikes (alike)

```screen
# Net income or OCI? Say it before I do
table Polar Co. in Year 2 | Goes to
- @a1 The stock it owns went up | @b1! Net income
- @a2 Its French subsidiary's statements were // translated into dollars | @b2! **OCI**
- @a3 It owes a supplier in yen, and the yen rose | @b3! Net income
- @a4 An available-for-sale bond fell because // the borrower is in trouble | @b4! Net income
- @a5 It improved its pension plan for past service | @b5! **OCI**
```

The exam likes to put these next to items that look just like them. So here are five from Polar's second year. Say where each one goes before I do. [a1] The stock it owns went up. [b1] Net income. Stock isn't on the list, and neither are trading securities. [a2] It has a subsidiary in France, and translated its statements into dollars. [b2] OCI. That's the F. [a3] It owes a supplier in yen, and the yen went up. [b3] Net income. That's a transaction loss, not translation. [a4] An available-for-sale bond went down, because the borrower is in trouble. [b4] Net income. The U covers changes in price, but a credit loss doesn't get to wait. [a5] And it gave its employees better pensions for years they've already worked. [b5] OCI. That's prior service cost, the P.

## Net of its own tax (tax)

```screen
# OCI carries its own tax
stack max=8000 The bond's $8,000 gain, at a 25% tax rate
- @net green 6000 $6,000 ;; Added to equity
- @tx gray 2000 $2,000 ;; Tax
journal December 31, Year 1
- @j1 Dr Fair value adjustment (AFS) | 8,000
- @j2 Cr OCI (unrealized gain on AFS securities) | 8,000
- @j3 Dr OCI (tax effect) | 2,000
- @j4 Cr Deferred tax liability | 2,000
```

Now let's record Polar's bond. [j1] Its value goes up by $8,000, so debit the fair value adjustment, [j2] and credit OCI. But one day, Polar will owe tax on that gain. At 25%, that's $2,000. [j3] And here's the part to notice. The debit goes to OCI, not to income tax expense. The tax follows the gain. [j4] Credit a deferred tax liability, because nothing is due until Polar sells. [net] So after tax, the bond adds $6,000 to equity, [tx] and the other $2,000 is set aside.

## Coming back (back)

```screen
# When it is realized, it moves to net income
svg h=440
<g data-at="start+0.3"><text x="60" y="95" font-weight="500">Net income</text><path d="M360 80H1080M1064 66L1082 80L1064 94" fill="none" style="stroke:var(--text);stroke-width:3" /><text x="1115" y="95" font-weight="500">Retained earnings</text><text x="60" y="365" font-weight="500">OCI</text><path d="M360 350H1080M1064 336L1082 350L1064 364" fill="none" style="stroke:var(--text);stroke-width:3" /><text x="1115" y="365" font-weight="500">AOCI</text></g>
<g data-at="up"><path d="M1140 312C1100 215 560 280 235 122M243 142L232 120L256 119" fill="none" style="stroke:var(--green);stroke-width:4" /></g>
<g data-at="rec"><text x="850" y="205" text-anchor="middle" font-weight="500">Reclassification adjustment</text></g>
</svg>
timeline 0..18
- @b0 0 Bought ;; $50,000
- @b1 12 December 31, Year 1 ;; $58,000
- @b2 18 June 30, Year 2 ;; Sold for $61,000
--- @t
# The gain leaves AOCI on the day of the sale
[left 46]
tacct AOCI, before tax
- @t right Year 1 | 8,000
- @t2 right Year 2 | 3,000
- @t3 left Sold | 11,000
- @t4 right (total) Balance | 0
[right]
table | Year 1 | Year 2
- @n1 Net income | $0 | @n2 $11,000
- @o1 OCI | 8,000 | @o2 (8,000)
- @c1 (total) Comprehensive // income | $8,000 | @c2 $3,000
--- @twice
# Without the adjustment, it counts twice
stack max=22000 With it: $11,000 of comprehensive income
- @y1 green 11000 $11,000 ;; The bond went from $50,000 to $61,000
stack max=22000 Without it: $22,000
- @n1x gray 11000 $11,000 ;; In OCI, as the price rose
- @n2x (hatch) 11000 $11,000 ;; In net income, on the sale
text @slow A sale moves the whole gain at once. Pension amounts move over many years.
```

AOCI is a waiting room. [up] When the gain is finally realized, it moves out of there, and into net income. That move is called [rec] a reclassification adjustment. Let's watch it happen to the bond, and leave out tax to keep the numbers simple. [b0] Polar paid $50,000. [b1] At the end of Year 1, it was worth $58,000. [b2] And in June of Year 2, Polar sells it for $61,000. [t] Year 1 puts $8,000 into AOCI. [t2] In Year 2, the bond goes up another $3,000 before the sale, and that goes in, too. [t3] Then the bond is sold, and the whole $11,000 comes out. [t4] Now the balance is zero. [n1] So net income shows nothing in Year 1, [n2] and an $11,000 gain in Year 2. [o1] OCI shows $8,000 in Year 1. [o2] In Year 2, it's up $3,000 and down $11,000, so it's minus $8,000. [c1] Comprehensive income is $8,000, [c2] and then $3,000. That's just how much the bond went up each year. [twice] What if you skip the adjustment? [y1] The bond really earned Polar $11,000. [n1x] But OCI has already counted that on the way up, [n2x] and net income counts it again on the sale. That's why it has to come out. [slow] A sale moves everything at once. Pension amounts leave AOCI a little at a time, as they become part of pension expense.

## Where readers see it (show)

```screen
# Polar's Year 2: every item net of tax
statement Polar Co. ;; Statement of comprehensive income, Year 2
- @s1 Net income | $200,000
- @s2 (label) Other comprehensive income, net of tax |
- @s3 > Bond, net of the reclassification | (6,000)
- @s4 > Foreign currency translation gain | 24,000
- @s5 > Prior service cost | (9,000)
- @s6 (total) Total other comprehensive income | 9,000
- @s7 (double) Comprehensive income | $209,000
--- @roll
# OCI is the year, and AOCI is the running total
table | Beginning // AOCI | This year's // OCI | Ending // AOCI
- @w1 The bond | $6,000 | ($6,000) | $0
- @w2 Translation | 0 | 24,000 | 24,000
- @w3 Pension | 0 | (9,000) | (9,000)
- @w4 (double) Total | $6,000 | $9,000 | $15,000
--- @fmt
# One statement or two, but always a statement
[left]
doc One statement
- @f1 Revenues | 900,000
- Expenses | (700,000)
- (total) Net income | 200,000
- Other comprehensive income | 9,000
- (total) Comprehensive income | 209,000
[right]
doc Income statement
- @f2 (total) Net income | 200,000
doc Statement of comprehensive income
- @f2 Net income | 200,000
- Other comprehensive income | 9,000
- (total) Comprehensive income | 209,000
[full]
text @no OCI shown **only** in the statement of changes in equity is not allowed
```

Here's how Polar shows all of this. [s1] It starts with net income of $200,000. [s2] Then the OCI items, each one net of tax. [s3] For the bond, that's the $8,000 decrease we just worked out, less 25%. [s4] A translation gain from France, [s5] and the prior service cost. [s6] OCI comes to $9,000, [s7] and comprehensive income to $209,000. [roll] AOCI is the running total of all that. OCI goes into AOCI the way net income goes into retained earnings. [w1] The bond's gain from Year 1 was sitting there, and now it's gone. [w2] The translation gain [w3] and the pension cost are new. [w4] So AOCI goes from $6,000 to $15,000. Watch which one a question wants: this year's OCI, or the balance in AOCI. [fmt] And where does it go? You have two choices. [f1] One statement that starts with revenues and runs all the way down, [f2] or two statements, one right after the other. [no] What you can't do is show OCI only in the statement of changes in equity.

## The whole thing on one screen (recap)

```screen
# Other comprehensive income
recap
- @r1 What goes there | @r1b PUFI, and nothing else
- @r2 Stock, trading, credit losses | @r2b Net income
- @r3 Tax | @r3b Follows each item into OCI
- @r4 AOCI | @r4b The running total, in equity
- @r5 Realized | @r5b Out of AOCI, into net income
- @r6 Shown in | @r6b One statement, or two in a row
```

Here it is on one screen. [r1] Four kinds of items go to OCI. [r1b] {PUFI|Puffy}, and nothing else. [r2] Gains on stock and trading securities, and credit losses, [r2b] stay in net income. [r3] Tax [r3b] follows each item. [r4] AOCI [r4b] is the running total. [r5] When an item is realized, [r5b] it comes out of AOCI and goes into net income. [r6] And you can show it [r6b] in one statement, or two in a row.

## Your turn (question)

Now you try one. This question is from the book, and it's a short one. Polar Co. has four items that sound a lot alike, and only one of them belongs in OCI. Run each one past the list. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Where a change in value goes
stack max=4 Stock
- @st gray 4 Net income
stack max=4 Trading securities
- @tr gray 4 Net income
stack max=4 Available-for-sale debt securities
- @cr gray 1 Net income ;; Credit loss
- @non green 3 OCI ;; Everything else
--- @ans
# Polar: the noncredit decline goes to OCI
answers
- @w1 An unrealized gain on equity... ;; Stock is not on the list
- @w2 A foreign currency transaction loss... ;; A transaction, not a translation
- @ok A noncredit decline... ;; The U in PUFI
- @w3 An unrealized gain on debt... ;; Trading is not on the list
```

Three of the four are about investments, so sort those first. [st] When stock changes in value, all of it goes to net income. [tr] The same goes for trading securities. Available-for-sale debt is different, because the change can have two parts. [cr] If some of the drop is a credit loss, that part goes to net income. [non] Everything else goes to OCI. [ans] The question says a noncredit decline, [ok] so that's the answer. It's a loss, and OCI takes losses as well as gains. Now the wrong answers. [w1] The first one is stock. It doesn't matter how easy it is to find the price. [w2] The second one is the one to be careful with. Translation is on the list, and that's for turning a subsidiary's statements into dollars. But this is a bill that Polar owes in euros. That's a transaction, so it's in net income. [w3] And the last one is a debt security, but it's trading, so its gains don't wait.

## Where to go next (outro)

That's other comprehensive income. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we'll put everything that moves equity into one grid: net income, OCI, dividends, and stock. [date] See you there.
