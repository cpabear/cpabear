---
number: 12.5
title: Limited partners: debt, risk, // and passive losses
subtitle: The same loss, and two very different results
bear: lantern
links: Limited Partnership: the chapter, its practice questions, and a simulation
---

## The bigger share gets nothing (hook)

```screen
[left 44]
image snowy-inn 4:3 ;; A bear with a shovel clearing snow in front of a small mountain inn, with every window dark and an empty parking lot
[right]
# Why does Pearl deduct nothing?
table | Otis | Pearl
- @a Put in | $20,000 | $60,000
- @b Basis | $110,000 | $210,000
- @c Loss | $30,000 | $90,000
- @d Deducts | $30,000 | $0
```

It's a warm winter, and nobody comes to ski. Polar Partners LP owns a mountain inn, and it loses $120,000. It has two partners. [a] Pearl put in more cash than Otis. [b] She has more basis than Otis. [c] And she has the bigger share of the loss. [d] But Otis deducts all of his this year, against his other income, and Pearl deducts nothing. What does he have that she doesn't? [title] He's a general partner, and she's a limited partner. In this video, we'll follow the loss through three limits, and see where those two words make the difference.

## Who carries each loan (debt)

```screen
# Each loan goes to whoever carries it
svg h=490
<text x="640" y="40" text-anchor="end" font-weight="500">Otis, general</text><text x="1040" y="40" font-weight="500">Pearl, limited</text>
<g data-at="c"><text x="840" y="128" text-anchor="middle">Cash</text></g><g data-at="c" data-fx="fade"><bar x="582" y="80" width="58" class="gray" /><text x="562" y="128" text-anchor="end">$20,000</text></g><g data-at="c" data-fx="fade"><bar x="1040" y="80" width="174" class="gray" /><text x="1234" y="128" text-anchor="start">$60,000</text></g>
<g data-at="rec"><text x="840" y="238" text-anchor="middle">Recourse loan</text></g><g data-at="rec2" data-fx="fade"><bar x="524" y="190" width="116" class="green" /><text x="504" y="238" text-anchor="end">$40,000</text></g><g data-at="rec3"><text x="1040" y="238">None</text></g>
<g data-at="non"><text x="840" y="348" text-anchor="middle">Mortgage</text></g><g data-at="non2" data-fx="fade"><bar x="495" y="300" width="145" class="green" /><text x="475" y="348" text-anchor="end">$50,000</text></g><g data-at="non2" data-fx="fade"><bar x="1040" y="300" width="435" class="green" /><text x="1495" y="348" text-anchor="start">$150,000</text></g>
<path d="M280 410H1680" class="gr" />
<g data-at="tot"><text x="840" y="470" text-anchor="middle" font-weight="500">Outside basis</text><text x="640" y="470" text-anchor="end" font-weight="500">$110,000</text><text x="1040" y="470" font-weight="500">$210,000</text></g>
```

Start with basis. Otis has 25% of the inn, and he runs it. Pearl has the other 75%, and she only invested. [c] They put in $20,000, and $60,000. Now add their shares of the debt. But a limited partnership can owe two kinds of debt. [rec] The first is a recourse loan, for $40,000. If the inn can't pay it, the lender can come after somebody. [rec2] That's Otis. He's the general partner, so he'd have to pay it himself, and all of it counts for him. [rec3] Pearl can't lose more than she put in, so she gets none. [non] The second is the mortgage on the inn, for $200,000. It's nonrecourse. If they don't pay, the lender takes the building, and that's it. Nobody's personally liable, so everybody shares it, [non2] by their shares of the profits. That's $50,000 for Otis, and $150,000 for Pearl. [tot] So Otis has a basis of $110,000, and Pearl has $210,000.

## What could she really lose (risk)

```screen
# Pearl's $60,000 is at risk, but is the mortgage?
stack @bank max=210000 The mortgage is from a bank: all $210,000 is at risk
- @b1 green 60000 $60,000 ;; Her cash
- @b2 green 150000 $150,000 ;; Her share of the mortgage
stack @sell max=210000 It is from the inn's old owner: only $60,000 is at risk
- @s1 green 60000 $60,000 ;; Her cash
- @s2 (hatch) 150000 $150,000 ;; Not at risk
```

Basis was the first limit. Pearl's $90,000 loss fits, easily. The second one is the at-risk limit, and it asks a tougher question. How much could you really lose? Her cash, yes. But nobody can make Pearl pay that mortgage. So a nonrecourse loan normally isn't at risk. There's one big exception, and it's for real estate. [bank] If the loan's for holding real property, it's secured by that property, and it comes from a bank or a government, it counts. [b1] So Pearl has $60,000 of cash, [b2] and $150,000 of mortgage at risk. Now change the lender. [sell] Say that the old owner of the inn lent them the money to buy it. That doesn't count, because the lender is the seller. [s1] So she has only her $60,000 at risk, [s2] with exactly the same basis. The exam loves that change. And a loan to buy equipment doesn't count, either.

## Three tests out of seven (tests)

```screen
# A limited partner gets only three of the tests
table She materially participates if | A limited partner?
- @t1 She worked more than 500 hours | @u1 ==Yes==
- @t2 She did in any 5 of the last 10 years | @u2 ==Yes==
- @t3 It's personal services, and she did in any 3 years | @u3 ==Yes==
- @t4 She worked over 100 hours, and nobody worked more | @u4 No
- @t5 She did nearly all of the work | @u5 No
- @t6 Her work was regular, continuous, and substantial | @u6 No
```

The third limit is the one that stops Pearl. A loss is passive if you don't materially participate in the business. Otis is there all day, every day, so his loss isn't passive. Most owners have seven ways to show that. A limited partner gets only three. [t1] The first one is working more than 500 hours in the year. [u1] [t2] The second is having done it already, in any 5 of the last 10 years. [u2] [t3] And the third is for personal services, like a law firm, with any 3 earlier years. [u3] The rest are closed, and those are the ones that you'll see as wrong answers. [t4] Working more than 100 hours, with nobody working more, [u4] isn't enough. [t5] Doing nearly all the work [u5] isn't enough. [t6] And being there regularly [u6] isn't enough. Pearl didn't work at the inn at all, so her loss is passive.

## What a passive loss can touch (offset)

```screen
# Only passive income can use up a passive loss
svg h=330
<g data-at="w"><icon name="briefcase" x="160" y="60" size="80" /><text x="160" y="170" text-anchor="middle" font-weight="500">Wages</text></g><g data-at="w2"><text x="160" y="222" text-anchor="middle" class="ax">No</text></g>
<g data-at="i"><icon name="landmark" x="720" y="60" size="80" /><text x="720" y="170" text-anchor="middle" font-weight="500">Interest and dividends</text></g><g data-at="i2"><text x="720" y="222" text-anchor="middle" class="ax">No, even from the inn</text></g>
<g data-at="p"><icon name="store" x="1360" y="60" size="80" class="green" /><text x="1360" y="170" text-anchor="middle" font-weight="500">A shop she only invests in</text></g><g data-at="p2"><text x="1360" y="222" text-anchor="middle" class="ax">Yes, it's passive income</text></g>
text @wait The rest waits for passive income, or until she ==sells her interest==
```

So what can Pearl do with a passive loss? Only one thing. She can use it against passive income. [w] She has a job, but her wages aren't passive, [w2] so they can't absorb any of it. [i] What about interest and dividends? They feel passive. But the tax law calls them portfolio income, [i2] and they don't count, even if they come from the inn. [p] What does count is income from some other business that she only invested in, [p2] like a share of a ski shop. [wait] Whatever she can't use this year waits. It carries forward until she has passive income, or until she sells her whole interest. And if the inn were an apartment building, she couldn't use the $25,000 allowance for rentals, either. That's closed to a limited partner.

## Follow Pearl's loss (try)

```screen
# How much can Pearl deduct this year?
[left 62]
table Pearl's year, with the old owner's loan |
- @a Cash that she put in | $60,000
- @b Her share of the mortgage | $150,000
- @c Her share of the loss | $90,000
- @d Income from the ski shop | $10,000
- @e Wages | $80,000
[right]
countdown
```

Let's put it all together, with one change. The mortgage isn't from a bank this time. It's from the old owner. [a] Pearl put in $60,000, [b] and her share of the mortgage is $150,000. [c] Her share of the loss is $90,000. [d] She has $10,000 of income from the ski shop, where she only invests, [e] and $80,000 of wages. How much of the loss can she deduct this year? [stop] Stop the video here, and work it out. [pause 8]

## Two limits stop most of it (worked)

```screen
# She deducts $10,000, and the rest waits
stack max=90000 Pearl's loss: $90,000
- @ded green 10000 $10,000 ;; Deducted
- @pas gray 50000 $50,000 ;; Waits for passive income
- @atr (hatch) 30000 $30,000 ;; Not at risk
table tight Limit | Room for the loss | Stopped
- @l1 Basis | $210,000 | @m1 $0
- @l2 At risk | $60,000 | @m2 $30,000
- @l3 Passive | $10,000 | @m3 $50,000
```

Take the limits in order. [l1] Her basis is $210,000, [m1] so nothing stops there. [l2] But with the old owner's loan, only her $60,000 of cash is at risk. [m2] [atr] So $30,000 of the loss stops here, and waits until she has more at risk. [l3] The other $60,000 moves on, and it's passive. She has $10,000 of passive income to use it on. [m3] [pas] So $50,000 more stops here, and waits for passive income. [ded] She deducts $10,000. If you got $60,000, you stopped after the second limit. And if you got all $90,000, you used her basis, and her wages.

## The whole thing on one screen (recap)

```screen
# A limited partner's loss
recap
- @r1 Recourse debt | @r1b Usually the general partner's
- @r2 Nonrecourse debt | @r2b Everybody's, by profit shares
- @r3 At risk | @r3b Cash, and a bank's mortgage
- @r4 Not at risk | @r4b A loan from the seller
- @r5 Materially participating | @r5b Three tests, not seven
- @r6 A passive loss | @r6b Only against passive income
```

So here's a limited partner, on one screen. [r1] Recourse debt [r1b] usually belongs to the general partner. [r2] Nonrecourse debt [r2b] belongs to everybody, by their shares of the profits. [r3] At risk means [r3b] cash, the basis of what you put in, and a bank's mortgage on real estate. [r4] It doesn't mean [r4b] a loan from the seller. [r5] A limited partner can materially participate, [r5b] but with only three of the seven tests. [r6] And without that, the loss is passive, [r6b] so it's only good against passive income.

## Your turn (question)

Now you try one from the book. Four limited partners all worked in the same business, and each of them passes one of the seven tests. But only one of those tests is open to a limited partner. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the 500-hour test is open
[left 50]
table tight Hours | What else | Open?
- @a 150 | More than anybody | @a1 No
- (hl@b1) @b 520 | Nothing else needed | @b1 Yes
- @c 400 | Regular work | @c1 No
- @d 90 | Nearly all of the work | @d1 No
[right]
answers
- @x1 One who worked 150 hours...
- @ok One who worked 520 hours...
- @x2 One who worked 400 hours...
- @x3 One who worked 90 hours...
```

Go one at a time. [a] 150 hours, more than anybody else. That's a real test, [a1] [x1] but not for a limited partner. [b] 520 hours is more than 500. [b1] That one's open to everybody, [ok] so this is the answer. [c] 400 hours, on a regular basis, sounds like a lot of work. It is, [c1] [x2] but that test is closed, too. [d] And 90 hours, doing nearly all the work, [d1] [x3] is closed as well. What about the tests that look at earlier years? The question says that nobody took part before 2026, so those don't help anybody.

## Where to go next (outro)

So the bigger share, and even the bigger basis, didn't help Pearl. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three partners and their losses. [next] In the next video, we'll do a simulation together. It's a draft Form 1065, with an agreement, a ledger, and a few messages from the software, and it's your job to find what's wrong. [date] See you there.
