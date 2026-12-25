---
number: 9.8
title: Four hurdles for a loss
subtitle: What gets left behind before a loss can count
bear: trophy
---

## A $90,000 loss (hook)

```screen
[left 44]
image hurdles 4:3 ;; A panda on a running track, jumping a hurdle with a tall stack of boxes in its arms, while a few boxes tumble to the ground behind it
[right]
# How much of this comes off Dara's pay?
table In 2026 | Dara
- @a Her salary | $150,000
- @b Loss on her K-1 | ($90,000)
- (total) @c Comes off her salary | $0
```

Dara is a nurse, [a] and she makes $150,000. She's also a partner in a small brewery. It had a terrible first year, and her K-1 for 2026 says that [b] her share of the loss is $90,000. She thinks that she'll pay tax on only $60,000. [c] But not one dollar of that loss will come off her salary. It isn't gone, either. Most of it gets stopped, in three different places. [title] In this video, you'll see the four hurdles that every loss like this has to get over. We'll follow Dara's $90,000 over each one, and see what gets left behind.

## Hurdle one: basis (basis)

```screen
# First, how much could she lose?
bridge h=400 $
- @b1 (start) Cash she put in | 25000
- @b2 Her share of the loans | +40000
- @b3 Cash paid to her | -5000
- @b4 (total) Room for a loss | 60000
text @left The loss is $90,000, so **$30,000 stays behind**
```

The hurdles come in order, and the first one is basis. You can't deduct more than you have in the business. [b1] Dara put in $25,000 of cash. [b2] Then the brewery borrowed money, and her share of those loans is $40,000. In a partnership, that counts, as if she'd put it in herself. [b3] During the year, the brewery paid her $5,000. And here's the order to remember. Any increase goes in first. Then the cash that she takes out. The loss always comes last. [b4] So she has room for $60,000, [left] and $30,000 of the loss stops here. It never even reaches the next hurdle this year.

## Hurdle two: at risk (risk)

```screen
# Then, how much could she really lose?
stack max=60000 Her basis: $60,000
- @r1 green 20000 $20,000 ;; Her own cash
- @r2 green 15000 $15,000 ;; She has to repay it
- @r3 (hatch) 25000 $25,000 ;; A loan on the tanks
--- @house
# Which loans put you at risk?
table If the business can't pay | At risk?
- @l1 The bank can come after you | Yes
- @l2 The bank can take only the equipment | No
- @l3 A bank's loan on real estate | Yes
```

The second hurdle asks a harder question. If the brewery fails, how much is really gone from her pocket? [r1] Her own cash is, and she has $20,000 of that left in there. [r2] Of the loans, $15,000 is money that she'd have to pay back herself. So that's at risk, too. [r3] But the other $25,000 is a loan on the brewing tanks, and nothing else. If the brewery can't pay, the bank takes the tanks, and Dara owes nothing. That counts for basis, and it doesn't count here. So she has $35,000 at risk, and another $25,000 of the loss stops. [house] That's the whole difference between the first two hurdles. [l1] If the bank can come after you, it counts for both. [l2] If it can take only the equipment, it counts only for basis. [l3] There's one exception, and that's real estate. A regular bank's loan on a building counts, even if the building is all that they can take.

## Hurdle three: passive (passive)

```screen
# Does she work there?
flow
- @q1 Does she work there enough? ;; Such as over 500 hours a year | Yes > It can come off her salary
- @q2 (end) It is passive
--- @w0
# A passive loss needs passive income
table What can a passive loss come off? | Dara has
- @w1 Passive income, from another business | @w1b $12,000
- @w2 Her salary | @w2b Not allowed
- @w3 Interest and dividends | @w3b Not allowed
```

The third hurdle is about her, and not about the money. [q1] Does she work there enough? One way to pass is more than 500 hours a year. Dara has never poured a beer, because she's at the hospital. [q2] So her share is passive, [w0] and a passive loss can come off only passive income. [w1] She does have some. She's also a partner in a parking garage that she doesn't run, [w1b] and it made her $12,000. So $12,000 of the loss comes off that. [w2] But not a dollar comes off her salary, [w2b] [w3] and not a dollar comes off her interest [w3b] or dividends. The other $23,000 stops. This is the hurdle that catches the most people, and the next video is all about it.

## Hurdle four: size (size)

```screen
# The last hurdle is for very large losses
stack max=350000 Quincy's loss: $350,000
- @s1 green 256000 $256,000 ;; Allowed for 2026
- @s2 (hatch) 94000 $94,000 ;; Carried to 2027
table 2026 limit | The most you can deduct
- @m1 Single | $256,000
- @m2 A joint return | $512,000
```

The last hurdle is for very large losses, and Dara's is nowhere near it. So take somebody else. Quincy is single, and he has a lot of income from investments. He also runs his own factory, full time, and it loses $350,000. Basis is fine, he's at risk for all of it, and it isn't passive. But for 2026, [m1] a single person can deduct only $256,000 more in business losses than he has in business income. [m2] On a joint return, it's $512,000. You put all of his businesses together, and wages don't count as business income. [s1] So $256,000 comes off his investment income this year, [s2] and $94,000 goes into a net operating loss for later years.

## The whole race (race)

```screen
# $90,000 starts, and $12,000 finishes
svg h=510
<rect x="0" y="430" width="1680" height="4" fill="var(--text)" />
<g><path d="M226 430V312M314 430V312M226 430h-26M314 430h-26" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><rect x="208" y="298" width="124" height="30" rx="4" fill="var(--text)" /><text x="270" y="274" text-anchor="middle" font-weight="500">Basis</text></g>
<g><path d="M596 430V312M684 430V312M596 430h-26M684 430h-26" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><rect x="578" y="298" width="124" height="30" rx="4" fill="var(--text)" /><text x="640" y="274" text-anchor="middle" font-weight="500">At risk</text></g>
<g><path d="M966 430V312M1054 430V312M966 430h-26M1054 430h-26" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><rect x="948" y="298" width="124" height="30" rx="4" fill="var(--text)" /><text x="1010" y="274" text-anchor="middle" font-weight="500">Passive</text></g>
<g><path d="M1336 430V312M1424 430V312M1336 430h-26M1424 430h-26" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><rect x="1318" y="298" width="124" height="30" rx="4" fill="var(--text)" /><text x="1380" y="274" text-anchor="middle" font-weight="500">Size</text></g>
<g data-at="z0" data-fx="fade"><column x="0" y="100" width="170" height="330" class="green" /></g>
<text data-at="z0" x="85" y="486" text-anchor="middle" font-weight="500">$90,000</text>
<g data-at="z1-0.8" data-fx="fade"><rect x="0" y="98" width="170" height="331" fill="#ffffff" /><column x="0" y="100" width="170" height="104" class="gray" /><column x="0" y="210" width="170" height="220" class="green" /></g>
<text class="ax" data-at="z1-0.8" x="85" y="82" text-anchor="middle">$30,000</text>
<g data-at="z1" data-fx="fade"><column x="370" y="210" width="170" height="220" class="green" /></g>
<text data-at="z1" x="455" y="486" text-anchor="middle" font-weight="500">$60,000</text>
<g data-at="z2-0.8" data-fx="fade"><rect x="370" y="208" width="170" height="221" fill="#ffffff" /><column x="370" y="210" width="170" height="86" class="gray" /><column x="370" y="302" width="170" height="128" class="green" /></g>
<text class="ax" data-at="z2-0.8" x="455" y="192" text-anchor="middle">$25,000</text>
<g data-at="z2" data-fx="fade"><column x="740" y="302" width="170" height="128" class="green" /></g>
<text data-at="z2" x="825" y="486" text-anchor="middle" font-weight="500">$35,000</text>
<g data-at="z3-0.8" data-fx="fade"><rect x="740" y="300" width="170" height="129" fill="#ffffff" /><column x="740" y="302" width="170" height="78" class="gray" /><column x="740" y="386" width="170" height="44" class="green" /></g>
<text class="ax" data-at="z3-0.8" x="825" y="284" text-anchor="middle">$23,000</text>
<g data-at="z3" data-fx="fade"><column x="1110" y="386" width="170" height="44" class="green" /></g>
<text data-at="z3" x="1195" y="486" text-anchor="middle" font-weight="500">$12,000</text>
<g data-at="z4" data-fx="fade"><column x="1480" y="386" width="170" height="44" class="green" /></g>
<text data-at="z4" x="1565" y="486" text-anchor="middle" font-weight="500">$12,000</text>
small Gray: what stays behind at that hurdle
```

Here's Dara's whole race. [z0] $90,000 starts. [z1] Basis stops $30,000, so $60,000 goes on. [z2] The at-risk rule stops $25,000, and $35,000 goes on. [z3] The passive rule stops $23,000. [z4] The $12,000 that's left is far too small for the last one to matter. So she deducts $12,000, against the money from the garage. The order matters, because each part waits for something different. The part that's stuck at basis has to wait for more basis, and it doesn't help her if she suddenly has more passive income.

## Your turn: change the company (try)

```screen
# What if the brewery were an S corporation?
[left 60]
table | Dara
- @f1 Cash she put in | $25,000
- @f2 Cash paid to her | $5,000
- @f3 Her share of the bank loans | $40,000
- @f4 Her share of the loss | $90,000
[right]
countdown
--- @work
# The bank's loans do not count
table | Partnership | S corporation
- @g1 Cash, less what was paid out | $20,000 | $20,000
- @g2 Share of the bank loans | 40,000 | 0
- (total) @g3 Room for a loss | $60,000 | $20,000
- @g4 Stays at the first hurdle | $30,000 | $70,000
```

Now change one fact. The brewery is an S corporation, and everything else is the same. [f1] The same cash goes in, [f2] the same cash comes out, [f3] and it has the same loans from the bank. [f4] How much of the $90,000 gets over the first hurdle? [stop] Stop the video here, and work it out. [pause 8] [work] [g1] She has $20,000 of her own money in it. [g2] In an S corporation, a bank loan to the company doesn't give her any basis. Even if she signs a guarantee, it still doesn't. [g3] So $20,000 gets over, [g4] and $70,000 stays. If you got $60,000, you counted the loans. If you got $25,000, you forgot that she took out $5,000. Only one kind of loan would help her here. That's a loan that she makes to the company herself, out of her own pocket.

## What each part is waiting for (wait)

```screen
# A loss that stops can start again
table Stopped at | Comes back when
- @p1 Basis | She puts in more, or the business makes money
- @p2 At risk | She has more at risk
- @p3 Passive | She has passive income, or sells all of it
- @p4 Size | It becomes a net operating loss
```

So what happens to the parts that stopped? They wait, with no time limit. [p1] The basis part comes back when she puts more in, or when the brewery makes money. But if she sells first, that part's gone for good. [p2] The at-risk part comes back when she has more at risk. [p3] The passive part waits for passive income, or for the day when she sells her whole share to a stranger. [p4] And at the last hurdle, it turns into a net operating loss.

## The four hurdles (recap)

```screen
# Always in this order
recap
- @r1 Basis | @r1 Loans count in a partnership
- @r2 At risk | @r2 Only what you could really lose
- @r3 Passive | @r3 Only against passive income
- @r4 Size | @r4 $256,000, or $512,000 joint
```

Here they are, in order. [r1] Basis comes first, and a partner counts a share of the loans. [r2] Then at risk, and that's what you could really lose. [r3] Then passive. If you don't work there, the loss comes off only passive income. [r4] And last, size. Don't skip ahead. What stops at one hurdle never sees the next one.

## Your turn (question)

Here's one from the book, and it's only about the first hurdle. Jamie is a general partner, and three things happened to her basis during the year. The order is what matters. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The loss always comes last
[left 60]
table Jamie | Amount
- @a Basis on January 1 | $12,000
- @b More of the partnership's debt | 8,000
- @c Cash paid to her | (5,000)
- (total) @d Room for a loss | $15,000
- @e Her share of the loss | $30,000
[right]
answers
- @x1 $7,000 ;; Leaves out the debt
- @x2 $12,000 ;; Only January 1
- @ok $15,000
- @x3 $20,000 ;; Leaves out the cash
```

[a] Jamie starts with $12,000. [b] Her share of the debt went up by $8,000, and for a partner, that's the same as putting in cash. [c] Then take off the $5,000 that she got. [d] That leaves room for $15,000. [e] Her loss is $30,000, so half of it gets over, and half of it waits. [ok] $15,000. [x1] If you got $7,000, you left out the debt. [x2] $12,000 stops at January 1, and forgets the whole year. [x3] And $20,000 takes the loss before the cash. The cash goes first.

## Where to go next (outro)

So the next time you see a loss on a K-1, don't ask how big it is. Ask how far it gets. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you take somebody's losses over the first three. [next] In the next video, we'll stop at the third hurdle, and look at the one rental loss that can come off your salary. [date] See you there.
