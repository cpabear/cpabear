---
number: 10.6
title: Old earnings in an S corporation: // two orders for one distribution
subtitle: Why you might pick the bigger tax bill
bear: coins
links: Tax Planning for S Corporations: the chapter, its practice questions, and a simulation
---

## The bigger bill (hook)

```screen
[left 44]
image safe 1:1 w=430
[right]
# Why would she pick $18,000?
table Opal in 2030 | Order 1 | Order 2
- @a Cash | $200,000 | $200,000
- @b Her tax | @b1 $8,000 | @b2 $18,000
```

It's 2030, and Opal is about to take [a] $200,000 out of Koala Inc. It's an S corporation now, but it used to be a C corporation. So there are two ways to do this, with the same cash, on the same day. [b] [b1] One way, she owes $8,000 of tax. [b2] The other way, she owes $18,000. And her accountant is telling her to pick the $18,000. [title] In this video, we'll see where those two numbers come from. Then we'll find out what the extra $10,000 buys.

## The same cash, two ways (paths)

```screen
# Koala has two piles of money
[left 68]
stack max=250000 Koala, before the cash goes out
- @p1 gray 160000 $160,000 ;; AAA, already taxed to Opal
- @p2 green 90000 $90,000 ;; Old earnings, not yet
table @tb When it comes out | Is Opal taxed?
- @q1 AAA | No, if she has the basis
- @q2 Old earnings and profits | Yes, it's a dividend
[right]
image scorp-basis-waterfall 1:1 w=360
--- @u
# Two orders for the same $200,000
svg h=430
<text x="0" y="36" font-weight="500" data-at="u">The usual order: AAA first</text>
<text x="1680" y="36" text-anchor="end" font-weight="500" data-at="u3">Tax: $8,000</text>
<bar x="0" y="62" width="1338" height="62" class="gray" data-at="u1" />
<g data-at="u1+0.4"><text class="ax" x="0" y="172">$160,000 from AAA, no tax</text></g>
<bar x="1350" y="62" width="330" height="62" class="green" data-at="u2" />
<g data-at="u2+0.4"><text x="1680" y="172" text-anchor="end">$40,000 dividend</text></g>
<text x="0" y="282" font-weight="500" data-at="e">With an election: old earnings first</text>
<text x="1680" y="282" text-anchor="end" font-weight="500" data-at="e3">Tax: $18,000</text>
<bar x="0" y="308" width="750" height="62" class="green" data-at="e1" />
<g data-at="e1+0.4"><text x="0" y="418">$90,000 dividend</text></g>
<bar x="762" y="308" width="918" height="62" class="gray" data-at="e2" />
<g data-at="e2+0.4"><text class="ax" x="762" y="418">$110,000 from AAA, no tax</text></g>
small @who Every owner who gets a distribution that year has to agree
```

In REG, you saw that a company like this has two piles of money. [p1] One is the accumulated adjustments account, or {AAA|triple A}. That's $160,000 from the S corporation years, and Opal's already been taxed on it. [p2] The other is $90,000 of old earnings and profits, from the C corporation years. She hasn't been taxed on that. [tb] [q1] So when {AAA|triple A} comes out, it's tax free, and she has plenty of basis in her stock. [q2] When the old earnings come out, it's a dividend. [u] Now, the usual order is {AAA|triple A} first. [u1] So $160,000 is tax free, [u2] and the other $40,000 is a dividend. Say that her rate is 20%. [u3] That's the $8,000. [e] But Koala can elect to go the other way. [e1] Now all $90,000 of the old earnings come out first, as a dividend. [e2] Then $110,000 comes from {AAA|triple A}. [e3] So the tax is $18,000. [who] Every owner who gets a distribution that year has to agree to this, and here, that's just Opal.

## What the old pile can do (passive)

```screen
# More than 25% is passive
[left 70]
table Koala's gross receipts in 2030 | Amount | Passive?
- @a Tents | $260,000 | No
- @b Rent on the old workshop | 100,000 | @b2 Yes
- @c Interest and dividends | 40,000 | @c2 Yes
- (total) @d Total | $400,000 | @d2 $140,000
eq @e $140,000 | @f - $100,000 | @g **= $40,000 too much**
[right]
image loss-four-hurdles 1:1 w=340
--- @w
# Old earnings make that matter
[left 68]
table Old earnings left at the end of the year? | Tax on Koala
- @w1 None | $0
- @w2 Any at all | 21% of the extra
eq @h $40,000 | @i × 21% | @j **= $8,400 for 2030**
small @nx If no expenses go with that income
[right]
image three-folders 1:1 w=360
```

So why pay more? Because of what happens if you leave the old earnings in there. Koala isn't as busy as it used to be. [a] In 2030, it sells $260,000 of tents. [b] It also rents its old workshop to somebody else, and it gets [c] some interest and dividends. [b2] [c2] Those are passive, [d] [d2] and they add up to $140,000, out of $400,000. In REG, you saw the line. It's 25% of gross receipts, [e] so that's [f] $100,000 here. [g] Koala is over by $40,000. [w] [w1] For a company with no old earnings, that doesn't matter at all. [w2] But if there are any left at the end of the year, the company pays a tax of its own. [nx] To keep it simple, say that there are no expenses against that income. [h] Then it's 21% of the $40,000, [i] [j] and that's $8,400. It pays that in every year that it's over the line.

## Three years in a row (three)

```screen
# After three years, the election is over
timeline 2030..2034 pad=130
- @t1 2030.5 2030 ;; 35% passive
- @t2 2031.5 2031 ;; 35% passive
- @t3 2032.5 2032 ;; 35% passive
- @t4 2033.4 2033 ;; A C corporation
- @s1 span gray 2030..2033 $8,400 of tax each year
table @tb If every year looks like 2030 | Keep the old earnings | Clear them now
- @a Opal's tax on the dividend | $8,000 | @a2 $18,000
- @b Koala's passive tax, three years | 25,200 | @b2 0
- (total) @c Tax so far | $33,200 | @c2 $18,000
```

And it gets worse. [t1] Say that 2030 is over the line, [t2] and 2031, [t3] and 2032. That's three years in a row, with old earnings still there each time. [t4] On January 1, 2033, the election ends, and Koala is a C corporation again. It usually has to wait five years to come back. [s1] And along the way, it paid that tax three times. [tb] So now compare. [a] If Opal keeps the old earnings in Koala, her dividend tax is $8,000. [b] But the passive tax is $25,200, [c] and that's $33,200 so far. The passive tax does come off Opal's own income, and that helps a little. But the election is gone, and there's still $50,000 of old earnings waiting to be taxed. [a2] If she clears them out in 2030, she pays $18,000. [b2] There are no old earnings left at the end of the year, so there's no passive tax, [c2] and that's all. Now $18,000 looks pretty good.

## Other ways out (ways)

```screen
# Is there another way under the line?
[left 68]
table What if Koala... | Does it help?
- @a Runs the building, with real services | @a2 Yes, the rent stops being passive
- @b Sells investment land for a big price | @b2 A little, only the gain counts
- @c Counts the building's expenses | @c2 No, the test uses gross amounts
- @d Clears out the old earnings | @d2 Yes, the test stops mattering
[right]
image hurdles 1:1 w=360
```

Could Koala get under the line some other way? Maybe. [a] Not all rent is passive. If Koala's own people ran the building, and gave the tenants real services, [a2] that rent wouldn't count as passive. Here, the tenant takes care of everything, so it does. [b] Could it sell some land that it holds as an investment, just to make its receipts bigger? [b2] That only helps a little. For an investment like that, only the gain goes into gross receipts, and not the price. [c] What about the expenses on the building? [c2] They don't change the test. It looks at income before expenses. They only make the tax smaller, if there is one. [d] Clearing out the old earnings [d2] works every year after that, whatever the income looks like.

## A dividend on paper (paper)

```screen
# The money goes out and back on paper
svg h=280
<icon name="building-2" x="90" y="70" size="120" />
<text x="90" y="250" text-anchor="middle" font-weight="500">Koala</text>
<icon name="user-round" x="1590" y="70" size="120" />
<text x="1590" y="250" text-anchor="middle" font-weight="500">Opal</text>
<arrow x="240" y="30" width="1200" class="green" data-at="out" text="Old earnings, as a dividend" />
<arrow x="240" y="170" width="1200" class="gray" way="back" data-at="back" text="The same amount, put back in" />
table On the last day of the year | What it does
- @d1 The dividend | Taxed, and her basis doesn't move
- @d2 The money put back | Her basis goes up
small @act Real cash paid that year comes from the old earnings first, too
```

All of that took $200,000 of cash. What if Koala needs its cash? There's one more election, and it's called a deemed dividend. [out] On the last day of the year, Koala acts as if it paid the old earnings to Opal. [back] And then she acts as if she put the same amount right back in. Nobody moves any money. [d1] She's taxed on the dividend, and like any dividend from old earnings, it doesn't change her basis. [d2] But the money that she "put back" does. It adds to her basis in the stock. {AAA|Triple A} doesn't change at all. [act] And if Koala makes this election, any real cash that it pays that year comes from the old earnings first, too.

## Try it with the numbers (try)

```screen
[left 60]
# What does Opal report in 2030?
table Koala in 2030 | Amount
- @a Old earnings | $90,000
- @b Cash paid to Opal | $30,000
- @c Opal's stock basis, before | $300,000
- @d Her dividend, in all | ?
- @e Her stock basis, after | ?
[right]
countdown
image basis-two-way-tanks 1:1 w=280
```

You try it. [a] Koala still has $90,000 of old earnings. [b] It can only spare $30,000 of cash, so that's all it pays Opal this year. It makes the election, and it clears out everything else on paper. [c] Her stock basis is $300,000 before any of this. [d] How much dividend does she report, [e] and what's her basis after? [stop] Stop the video here, and work it out. [pause 8]

## Ninety, and up by sixty (solved)

```screen
# Only the paper part adds to her basis
[left 70]
table Opal in 2030 | Dividend | Stock basis
- @a Before | $0 | $300,000
- @b Real cash | 30,000 | @b2 0
- @c On paper | 60,000 | @c2 60,000
- (total) @d After | $90,000 | $360,000
text @t Her tax is ==@t+0.6 $18,000==, but she only got $30,000 of cash
[right]
image shareholders 1:1 w=340
```

[a] Start with the $300,000. [b] The real cash comes from the old earnings first, so all $30,000 is a dividend, [b2] and it doesn't touch her basis. [c] That leaves $60,000 of old earnings, and that goes out on paper. It's a dividend, too, [c2] but it comes back in, so it adds $60,000 to her basis. [d] She reports $90,000, and her basis is $360,000. [t] So she owes the same $18,000 of tax, and she got $30,000 to pay it with. Think about that before you suggest it. Somebody has to pay tax on money that never moved.

## Before the next distribution (recap)

```screen
# When there are old C corporation earnings
[left 66]
recap
- @r1 The usual order | @r1b AAA, old earnings, basis, gain
- @r2 With an election | @r2b Old earnings first
- @r3 With no cash | @r3b A deemed dividend
- @r4 Why pay early? | @r4b No passive tax, and no lost election
- @r5 In a loss year | @r5b Measure AAA before the loss
[right]
image loss-inside 1:1 w=360
```

So here's the list. [r1] The usual order [r1b] is {AAA|triple A}, then the old earnings, then the basis that's left, and then gain. {AAA|Triple A} uses up basis. The dividend doesn't. [r2] With an election, [r2b] the old earnings go first. [r3] If there's no cash, [r3b] do it on paper. [r4] And why would you pay early? [r4b] So that passive income can't cost the company a tax, or its election. [r5] If it's a loss year, [r5b] remember that you measure {AAA|triple A} before the loss.

## One from the book (question)

Here's one from the practice set. There's no election this time, so it's the usual order. But it's a big check, and you'll need every layer. Keep track of the basis as you go. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Track the basis through each layer
[left 56]
table Morgan | Amount | Basis left
- @a From AAA | $40,000 | @a2 $20,000
- @b Old earnings | 30,000 | @b2 20,000
- @c Basis | 20,000 | @c2 0
- @d Capital gain | 30,000 | 0
- (total) The check | $120,000 | $0
[right]
answers
- @x1 $0; $60,000 ;; Skips the old earnings
- @x2 $30,000; $0 ;; Uses the basis twice
- @ok $30,000; $30,000
- @x3 $80,000; $0 ;; Dividend past the old earnings
```

[a] {AAA|Triple A} goes first. That's $40,000, [a2] and it takes her basis from $60,000 down to $20,000. [b] Next is the $30,000 of old earnings. That's the dividend, [b2] and her basis stays put. [c] Then she gets back the $20,000 of basis that's left. [c2] Now it's zero. [d] That's $90,000 so far, so the last $30,000 is a capital gain. [ok] It's $30,000 of dividend, and $30,000 of gain. [x1] No dividend, and a $60,000 gain, acts as if there were no old earnings. [x2] If you got no gain, you used her whole $60,000 of basis at the end, but {AAA|triple A} had already used $40,000 of it. [x3] And $80,000 calls everything after {AAA|triple A} a dividend, but there's only $30,000 of old earnings.

## Where to go next (outro)

So when a former C corporation has a lot of passive income, don't just ask what's cheapest this year. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a company's old gains and its passive income. [next] In the next video, a partner puts land into a partnership. The old gain in it comes with it, and there are three ways that it can find its way back. [date] See you there.
