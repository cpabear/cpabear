---
number: 3.1
title: At risk: how much // you could actually lose
subtitle: Which loans count, and what happens below zero
bear: fishing
links: At-risk and passive losses: the chapter, practice questions, and simulations
---

## A storm tonight (hook)

```screen
[left 44]
image boat 1:1 w=430
[right]
# How much of the loss can Hugo use?
table Hugo in 2026 | Amount
- @loss Share of the company's loss | $100,000
- @bas Basis in the company | $120,000
- (hl@can) @can Loss he can use this year | $75,000
```

Suppose that a storm takes every boat that Brown Bear Fishing has, tonight. How much money would Hugo really lose? The tax law asks that same question, at the end of every year. Hugo owns part of the company, and in 2026, [loss] his share of its loss is $100,000. [bas] His basis is $120,000, so there's plenty of room. [can] And still, he can use only $75,000 of it this year. [title] In this video, we'll build that $75,000, one piece at a time, and you'll see which loans count and which ones don't. Then we'll go below zero, to a year when Hugo has to give some of his deduction back.

## The second limit (order)

```screen
# Only one of the four limits stops Hugo
svg h=440
<trail y="180" stops="c1 190, c2 623, c3 1057, c4 1490" />
<g data-at="c1"><icon name="wallet" x="190" y="78" size="56" /><text x="190" y="250" text-anchor="middle" font-weight="500">Basis</text><text class="ax" x="190" y="296" text-anchor="middle">Is there enough?</text></g>
<g data-at="c2"><icon name="life-buoy" x="623" y="78" size="56" /><text x="623" y="250" text-anchor="middle" font-weight="500">At risk</text><text class="ax" x="623" y="296" text-anchor="middle">Could he lose it?</text></g>
<g data-at="c3"><icon name="armchair" x="1057" y="78" size="56" /><text x="1057" y="250" text-anchor="middle" font-weight="500">Passive</text><text class="ax" x="1057" y="296" text-anchor="middle">Does he work there?</text></g>
<g data-at="c4"><icon name="ruler" x="1490" y="78" size="56" /><text x="1490" y="250" text-anchor="middle" font-weight="500">Size</text><text class="ax" x="1490" y="296" text-anchor="middle">Is it too large?</text></g>
<text data-at="r1" x="190" y="390" text-anchor="middle">Clears</text>
<rect data-at="r2" data-fx="sweep" x="556" y="377" width="134" height="16" fill="var(--marker)" />
<text data-at="r2" x="623" y="390" text-anchor="middle">Stops</text>
<text data-at="r3" x="1057" y="390" text-anchor="middle">Clears</text>
<text data-at="r4" x="1490" y="390" text-anchor="middle">Clears</text>
```

In REG, you took a loss over four hurdles, always in the same order: [c1] basis, [c2] at risk, [c3] passive, [c4] and size. Each one sees only what got past the one before it. For Hugo, [r1] basis is easy. He has $120,000, so the whole $100,000 goes through. [r3] He runs the boats full time, so the loss isn't passive. [r4] And it isn't big enough for the last one. [r2] So everything turns on the second one. If it all went wrong, how much of this would really come out of his pocket?

## What Hugo could lose (build)

```screen
# His basis is $120,000, and he could lose $75,000
svg h=540
<text data-at="b1" x="0" y="36" font-weight="500">His basis: $120,000</text>
<bar x="0" y="62" width="384" class="green" data-at="b1" />
<g data-at="b1+0.4"><text x="0" y="190" font-weight="500">$30,000</text><text class="ax" x="0" y="234">Cash</text></g>
<bar x="420" y="62" width="240" class="green" data-at="b2" />
<g data-at="b2a"><text x="420" y="190" font-weight="500">$20,000</text><text class="ax" x="420" y="234">His boat</text></g>
<bar x="700" y="62" width="312" class="green" data-at="b3" />
<g data-at="b3+0.4"><text x="700" y="190" font-weight="500">$25,000</text><text class="ax" x="700" y="234">He must repay it</text></g>
<bar x="1064" y="62" width="616" class="hatch" data-at="b4" />
<g data-at="b4a"><text x="1084" y="190" font-weight="500">$45,000</text><text class="ax" x="1084" y="234">Only the boats back it</text></g>
<g data-at="line!" data-fx="fade"><path d="M1050 4V524" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1012" y="36" text-anchor="end" font-weight="500">At risk: $75,000</text></g>
<text data-at="loss" x="0" y="328" font-weight="500">His share of the loss: $100,000</text>
<bar x="0" y="354" width="1012" class="gray" data-at="loss" />
<g data-at="l1"><text x="0" y="482" font-weight="500">$75,000</text><text class="ax" x="0" y="526">Goes through</text></g>
<bar x="1064" y="354" width="336" class="hatch" data-at="loss" />
<g data-at="l2"><text x="1084" y="482" font-weight="500">$25,000</text><text class="ax" x="1084" y="526">Waits</text></g>
```

Let's build it. [b1] Hugo put in $30,000 of cash. If the company fails, that's gone. [b2] He also put in his own boat. It was worth $35,000 that day, but his basis in it was $20,000. Which one counts? [b2a] His basis. The exam likes to offer you the other number. [b3] Then there are the loans. His share of the first one is $25,000, and he's personally liable for it. If the company can't pay the bank, he has to. So that's his money, too. [b4] His share of the second loan is $45,000, and nobody's personally liable for that one. [b4a] If it isn't paid, the bank takes the boats, and that's the end of it. It's in his basis, because the company's taxed as a partnership. But it isn't his to lose. [line] So on December 31, he has $75,000 at risk. [loss] Now lay the loss over that. [l1] $75,000 goes through, [l2] and $25,000 waits.

## Who loses the money? (debt)

```screen
# For each loan, ask who loses if nobody pays
table If the company cannot pay | At risk for Hugo?
- @d1 Hugo has to pay it himself | @a1 Yes
- @d2 The bank can take only his stock in another company | @a2 Up to the stock's value
- @d3 The bank can take only the company's boats | @a3 No
note @d4 A promise to cover his loss counts against him ;; @a4 His uncle covers the first $10,000, so take $10,000 off
```

So for every loan, ask one thing. Who loses if nobody pays it back? [d1] If Hugo has to pay it himself, [a1] he's at risk. [d2] What if he isn't liable, but he pledged something of his own that the business doesn't use? Say it's some stock. [a2] Then it counts, up to what the stock is worth, because he could lose the stock. [d3] If all that the bank can take is the company's own boats, [a3] it doesn't count. [d4] And it works the other way, too. If somebody has promised to cover part of his loss, that part isn't at risk, even if it's his own cash. Say that his uncle agrees to cover the first $10,000. [a4] Then take $10,000 off.

## The loan on a building (estate)

```screen
# On a building, it matters who the lender is
svg h=560
<g data-at="e1"><text x="0" y="36" font-weight="500">A mortgage from a bank</text></g>
<bar x="0" y="62" width="132" class="green" data-at="e1" />
<g data-at="e1+0.4"><text x="0" y="190" font-weight="500">$20,000</text><text class="ax" x="0" y="234">Cash</text></g>
<bar x="168" y="62" width="1512" class="gray" data-at="bank" />
<bar x="168" y="62" width="1512" class="green" data-at="e2!" />
<g data-at="bank+0.4"><text x="188" y="190" font-weight="500">$180,000</text><text class="ax" x="188" y="234">The bank's loan</text></g>
<g data-at="e2!+0.5"><text x="1680" y="190" text-anchor="end" font-weight="500">At risk: $200,000</text></g>
<g data-at="e3"><text x="0" y="352" font-weight="500">A note to the seller</text></g>
<bar x="0" y="378" width="132" class="green" data-at="e3+0.3" />
<g data-at="e3+0.6"><text x="0" y="506" font-weight="500">$20,000</text><text class="ax" x="0" y="550">Cash</text></g>
<bar x="168" y="378" width="1512" class="hatch" data-at="e4" />
<g data-at="e4"><text x="188" y="506" font-weight="500">$180,000</text><text class="ax" x="188" y="550">The seller's loan</text></g>
<g data-at="e5!"><text x="1680" y="506" text-anchor="end" font-weight="500">At risk: $20,000</text></g>
```

Real estate breaks the pattern. Bea is buying a small apartment building for $200,000. [e1] She pays $20,000 in cash, [bank] and a bank lends her the other $180,000. She isn't liable for it. The bank can take the building, and nothing else. So does it count? You'd think that it doesn't. [e2] But this is a loan on real property, and it's from a bank that has nothing to do with her. That's called qualified nonrecourse financing, and it counts. All $200,000 is at risk. Now change one fact. [e3] The seller says to skip the bank, and just pay him over time. It's the same building, for the same price, and she still isn't liable. [e4] But a loan from the person who sold you the property never qualifies. [e5] So Bea has $20,000 at risk. If the building loses $30,000 this year, $10,000 of that has to wait. When you see a mortgage in a question, find the lender.

## The next year (try)

```screen
# How much of the $25,000 comes back in 2027?
[left 62]
table Hugo in 2027 | Amount
- @f1 At risk on January 1 | $0
- @f2 His share of the income | $18,000
- @f3 Cash paid to him | $8,000
- @f4 Still waiting from 2026 | $25,000
[right]
countdown
image loss-four-hurdles 1:1 w=280
--- @work
# The loss comes back as his risk goes up
table Hugo in 2027 | At risk | Still waiting
- @w1 On January 1 | $0 | $25,000
- @w2 His share of the income | 18,000 |
- @w3 Cash paid to him | (8,000) |
- @w4 The loss that comes back | (10,000) | (10,000)
- (total) @w5 On December 31 | $0 | $15,000
```

What happens to the $25,000? It waits, for as long as it takes, until he has more at risk. Let's go to 2027. [f1] He starts the year with nothing at risk, because the $75,000 that went through used it all up. [f2] This year, his share of the company's income is $18,000. [f3] It pays him $8,000 in cash. And neither loan changes. [f4] How much of the $25,000 can he use now? [stop] Stop the video here, and work it out. [pause 8] [work] [w1] He starts at zero. [w2] Income puts him more at risk, because he's left it in the company. [w3] Cash that he takes out does the opposite. So he's up to $10,000. [w4] That lets $10,000 of the old loss through, and it uses up his risk again. [w5] He's back to zero, and $15,000 is still waiting. If you got $18,000, you forgot about the cash.

## Below zero (below)

```screen
# In 2028, he takes out $12,000
svg h=628
<path d="M0 436H700" stroke="var(--text)" stroke-width="3" /><path d="M900 436H1680" stroke="var(--text)" stroke-width="3" />
<text x="0" y="36" font-weight="500">His basis</text>
<column x="60" y="135" width="230" height="300" class="gray" data-at="b0" />
<g data-at="b0+0.3"><text x="175" y="114" text-anchor="middle" font-weight="500">$30,000</text></g>
<column x="410" y="255" width="230" height="180" class="gray" data-at="b1" />
<g data-at="b1+0.3"><text x="525" y="234" text-anchor="middle" font-weight="500">$18,000</text></g>
<text class="ax" data-at="b0" x="175" y="488" text-anchor="middle">Before</text><text class="ax" data-at="b1" x="525" y="488" text-anchor="middle">After</text>
<text x="900" y="36" font-weight="500">His amount at risk</text>
<g data-at="r0"><path d="M960 436H1190" stroke="var(--quiet)" stroke-width="8" /><text x="1075" y="408" text-anchor="middle" font-weight="500">$0</text><text class="ax" x="1075" y="488" text-anchor="middle">Before</text></g>
<g data-at="r1" data-fx="fade"><rect x="1310" y="438" width="230" height="115" fill="var(--tint)" /><rect x="1310" y="553" width="230" height="5" fill="var(--green)" /></g>
<g data-at="r1+0.3"><text x="1425" y="612" text-anchor="middle" font-weight="500">-$12,000</text><text class="ax" x="1425" y="408" text-anchor="middle">After</text></g>
--- @give
# He gives $12,000 back, and it waits with the rest
[left 68]
table | Waiting
- @g1 Left from 2026 | $15,000
- @g2 Added to his income in 2028 | 12,000
- (total) @g3 Carried to 2029 | $27,000
note @cap It cannot be more than the losses he deducted before ;; @cap2 $75,000 + $10,000 = $85,000, so all $12,000 counts
[right]
image hurdles 1:1 w=360
```

In 2028, the company breaks even, and it pays him $12,000. Is that taxed? Start with basis. [b0] He has $30,000, since the loan on the boats is still in there. [b1] So the check just takes it down to $18,000, and nothing's taxed. But he had nothing at risk, [r0] and now he's taken out another $12,000. [r1] Basis can't go below zero, but this can. He's at negative $12,000. Think about what that means. He deducted losses because his money was on the line, and now he's taking that money out. [give] So he has to give some of the deduction back. [g2] $12,000 goes into his income for 2028. [cap] It can't be more than the losses that he's deducted so far, [cap2] and that's $85,000, so there's no problem. But it isn't gone. [g1] It joins the $15,000 that's still waiting, [g3] and he can use it again when he has more at risk.

## The whole thing (recap)

```screen
# Count what could come out of his pocket
[left 66]
recap
- @r1 Cash and property he put in | @r1b Yes, property at its basis
- @r2 Debt that he has to repay | @r2b Yes
- @r3 A bank's loan on real estate | @r3b Yes, even with nobody liable
- @r4 Other debt, on business property | @r4b No, only in basis
- @r5 Below zero on December 31 | @r5b Income now, a deduction later
[right]
image basis-two-way-tanks 1:1 w=360
```

So when a question asks what's at risk, go down the list. [r1] Cash and property, [r1b] and use the property's basis. [r2] Debt that the owner has to repay [r2b] counts. [r3] So does a bank's loan on real estate, [r3b] even if nobody's liable. [r4] With any other loan, if all that the bank can take belongs to the business, [r4b] it's in basis, and it isn't here. [r5] And if the total is below zero at the end of the year, [r5b] that's income now, and a deduction later.

## One from the book (question)

Now one from the chapter. Casey joins Kodiak Partners, and puts in cash and some equipment. There's a share of the debt, too. Go down the list, and then read the last line again, because it asks for the part that waits. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The equipment counts at its basis
[left 56]
table Casey's year-end | Amount
- @a1 Cash | $30,000
- @a2 Equipment, at its basis | 10,000
- (total) @a3 At risk | $40,000
- @a4 The rest of the $60,000 loss | $20,000
[right]
answers
- @ok $20,000
- @x0 $0 ;; Counts the debt
- @x1 $15,000 ;; Uses the equipment's value
- @x3 $30,000 ;; Leaves out the equipment
```

[a1] The $30,000 of cash counts. [a2] The equipment counts at its basis, $10,000. The debt has nobody liable, and it isn't the kind that qualifies, so it's out. [a3] That's $40,000 at risk. [a4] The loss is $60,000, [ok] so $20,000 waits. Now the wrong answers. [x0] Zero counts the debt. That's right for basis, where Casey has $65,000, but it's wrong here. [x1] $15,000 uses what the equipment is worth. [x3] And $30,000 counts the cash, and forgets the equipment.

## Where to go next (outro)

So whenever you see a debt, ask who would really lose the money. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that follows one partner's amount at risk from year to year. [next] Hugo runs the boats himself, so the next limit didn't touch him. In the next video, we'll count some hours, and find out who else can say that. [date] See you there.
