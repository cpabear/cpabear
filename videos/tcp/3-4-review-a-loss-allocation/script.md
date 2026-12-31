---
number: 3.4
title: Review a loss through four limits, // and the NOL that is left
subtitle: One wrong number at every limit
bear: checklist
links: Reviewing basis schedules: the exercises, practice questions, and simulations
---

## Ready to sign (hook)

```screen
[left 54]
doc Lyle's losses for 2026 ;; Draft
- @k Losses on his K-1s | $450,000
- @b Stopped by basis | (10,000)
- @a Stopped by at risk | 0
- @p Stopped by passive | (28,000)
- @e Stopped by size | 0
- (hl@d) @d Deducted | $412,000
[right]
text @t1 It adds up.
text @t2 $136,000 of it is wrong.
```

This schedule is ready for you to sign. [k] Lyle has $450,000 of losses for 2026, from two businesses. Somebody on your team took them through all four limits. [b] Basis stopped $10,000. [a] At risk stopped nothing. [p] Passive stopped $28,000, [e] and the last one, the limit on size, stopped nothing. [d] So Lyle deducts $412,000. [t1] It adds up, and it looks fine. [t2] And $136,000 of that deduction isn't his to take. [title] In this video, we'll check it the way that a reviewer does. At every limit, there's one number that came from the wrong place. We'll find all four, and then follow what's left into next year.

## What Lyle owns (facts)

```screen
# Two losses, a rental house, and a paycheck
table Lyle, who is single | 2026 | What he does
- @f1 A boatyard, his S corporation | ($380,000) | Runs it full time
- @f2 Cub Rentals, a limited partnership | (70,000) | Nothing
- @f3 A house that he rents out | 20,000 | Manages it
- @f4 Wages from the boatyard | 160,000 |
- @f5 Gain on stock that he sold | 140,000 |
- @f6 Interest and dividends | 12,000 |
```

Start with the facts, before you look at the draft again. [f1] Lyle owns a boatyard, all by himself. It's an S corporation, he runs it full time, and it lost $380,000. [f2] He's a limited partner in Cub Rentals, which rents out apartments. His share of that loss is $70,000, and he does no work there. [f3] He has a rental house that made $20,000. [f4] The boatyard paid him $160,000 of wages. [f5] He also has $140,000 of gain on some stock, [f6] and $12,000 of interest and dividends. He has nothing left over from earlier years. Now take the two losses to the first limit.

## Limit one (basis)

```screen
# A guarantee is not basis in an S corporation
svg h=240
<text x="0" y="36" font-weight="500" data-at="b0">In the draft: $410,000 of basis</text>
<bar x="0" y="62" width="772" class="green" data-at="b1" />
<g data-at="b1+0.4"><text x="0" y="190" font-weight="500">$200,000</text><text class="ax" x="0" y="234">His stock</text></g>
<bar x="812" y="62" width="444" class="green" data-at="b2" />
<g data-at="b2+0.4"><text x="812" y="190" font-weight="500">$120,000</text><text class="ax" x="812" y="234">His own loan to it</text></g>
<bar x="1292" y="62" width="348" class="hatch" data-at="b3" />
<g data-at="b3+0.4"><text x="1292" y="190" font-weight="500">$90,000</text><text class="ax" x="1292" y="234">A guarantee</text></g>
<g data-at="b4" data-fx="fade"><path d="M1524 50V146" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1524" y="36" text-anchor="end" font-weight="500">The loss: $380,000</text></g>
table | Loss | Basis | Stopped
- @b5 Boatyard | $380,000 | $320,000 | $60,000
- @b6 Cub Rentals | 70,000 | 60,000 | 10,000
```

The draft gives Lyle [b0] $410,000 of basis in the boatyard. Where did that come from? [b1] There's $200,000 of stock. [b2] There's $120,000 that he lent the company, out of his own savings. Both of those are right. [b3] And there's a bank loan for $90,000. The bank lent that money to the company, and Lyle only guaranteed it. In an S corporation, a guarantee gives you no basis until you actually pay. [b4] With it, the whole loss fits. [b5] Without it, he has $320,000, so $60,000 of the loss stops right here. [b6] What about Cub Rentals? He has $60,000 of basis against a loss of $70,000. So $10,000 stops, and the draft had that one right.

## Limit two (risk)

```screen
# The seller's note is in his basis, but it is not at risk
[left 66]
stack max=60000 His $60,000 of basis in Cub Rentals
- @r1 green 25000 $25,000 ;; His own cash
- @r2 green 20000 $20,000 ;; A bank's mortgage
- @r3 (hatch) 15000 $15,000 ;; A note to the seller
eq @r4 $60,000 - $15,000 = $45,000 at risk
small @r5 The boatyard: $320,000 of his own money, so all of it goes on
[right]
image loss-four-hurdles 1:1 w=370
```

$60,000 of the Cub loss goes on to the second limit. The draft says that he's at risk for all of his basis. So look at what's in it. [r1] $25,000 is his own cash. [r2] $20,000 is his share of a mortgage from a bank. Nobody's liable for it, but it's a bank's loan on real estate, so it counts. [r3] And $15,000 is his share of a note to the person who sold them one of the buildings. A seller's note with nobody liable never counts. [r4] That leaves $45,000 at risk, so another $15,000 stops. [r5] The boatyard is easy, because that's all his own money. The $320,000 goes on.

## Limit three (passive)

```screen
# Dividends are never passive income
[left 70]
table Cub Rentals | Draft | Correct
- @p1 The loss that got this far | ($60,000) | ($45,000)
- @p2 Income from his rental house | 20,000 | 20,000
- @p3 Interest and dividends | 12,000 | 0
- (total) @p4 Stopped | ($28,000) | ($25,000)
note @p5 And no $25,000 allowance ;; @p6 He is a limited partner
[right]
image hurdles 1:1 w=340
```

Third limit. Lyle runs the boatyard, so that loss isn't passive. Cub's loss is, and it can come off only passive income. [p1] The draft started with $60,000, and we know now that it should be $45,000. [p2] The house made $20,000, and that's passive, so it counts. [p3] But then the draft added his interest and dividends. That's portfolio income, and it's never passive. [p4] So $20,000 gets through, and $25,000 stops. That's less than in the draft, but only because the at-risk limit had already caught some of it. [p5] Could he use the $25,000 allowance? [p6] No. He's a limited partner.

## Limit four (size)

```screen
# How much of the loss is too large?
[left 64]
table Lyle, at the last limit | 2026
- @s1 Boatyard loss that got this far | $320,000
- @s2 Cub loss that got this far | $20,000
- @s3 Income from his rental house | $20,000
- @s4 Wages | $160,000
- @s5 The most a single person can use | $256,000
[right]
countdown
image basis-two-way-tanks 1:1 w=280
--- @work
# Wages are not business income here
table The limit on size | Draft | Correct
- @w1 Losses that got this far | $412,000 | $340,000
- @w2 Income from his rental house | (20,000) | (20,000)
- @w3 Wages | (160,000) | 0
- (total) @w4 Net business loss | $232,000 | $320,000
- @w5 The most he can use | (256,000) | (256,000)
- (total) @w6 Excess business loss | None | $64,000
```

The last limit is yours. It's called the excess business loss limit, and it asks if his business losses, after his business income, are just too large for one year. We'll treat both of the rentals as businesses. [s1] $320,000 got through from the boatyard, [s2] and $20,000 from Cub. [s3] The house made $20,000. [s4] He has his wages. [s5] And in 2026, a single person can use $256,000. How much is over? [stop] Stop the video here, and work it out. [pause 8] [work] [w1] The losses come to $340,000. [w2] The house takes that down by $20,000. [w3] And his wages? The draft took them off, too. But for this limit, a paycheck isn't business income, and neither is the gain on his stock. [w4] So his net loss is $320,000, [w5] and he can use $256,000 of it. [w6] $64,000 is over. The draft never got there, because the wages hid it.

## Draft against correct (total)

```screen
# Lyle deducts $276,000, not $412,000
bridge h=440 $
- @c0 (start) His losses | 450000
- @c1 Basis | -70000
- @c2 At risk | -15000
- @c3 Passive | -25000
- @c4 Size | -64000
- @c5 (total) green Deducted | 276000
eq @c6 $412,000 - $276,000 = $136,000 too much
```

Put it all together. [c0] He started with $450,000. [c1] Basis stops $70,000, and the draft had $10,000. [c2] At risk stops $15,000, and the draft had nothing. [c3] Passive stops $25,000, not $28,000. [c4] And size stops $64,000. [c5] So he can deduct $276,000. [c6] That's $136,000 less than the draft. But remember that the draft added up, too. Checking the addition would never have found this. You have to ask where each number came from.

## Four different locks (carry)

```screen
# Each amount waits under its own limit
table Carried to 2027 | Amount | What lets it out
- @k1 Boatyard, basis | $60,000 | He puts in more, or lends more
- @k2 Cub Rentals, basis | 10,000 | His basis goes up
- @k3 Cub Rentals, at risk | 15,000 | He has more at risk
- @k4 Cub Rentals, passive | 25,000 | Passive income, or a sale
- @k5 Size | 64,000 | It is an NOL now
- (total) @k6 Waiting | $174,000 |
```

There's one more mistake, and it isn't in the numbers. The draft carries everything forward on one line, called suspended losses. But they don't all come back in the same way. [k1] The boatyard's $60,000 needs more basis. He could put in cash, or lend it more. [k2] Cub's $10,000 needs basis, too, but that's his basis in Cub. [k3] The $15,000 needs more at risk. [k4] The $25,000 needs passive income, or a sale of the whole thing. [k5] And the $64,000 is different, because it isn't a business loss anymore. It's a net operating loss. [k6] If you put all of this on one line, nobody can tell next year what's free.

## The part that is left (nol)

```screen
# In 2027, he can wipe out 80% of his income
svg h=520
<g data-at="n1"><text x="0" y="36" font-weight="500">Taxable income in 2027: $60,000</text></g>
<bar x="0" y="62" width="1140" class="green" data-at="n2" />
<g data-at="n2+0.4"><text x="0" y="190" font-weight="500">$48,000</text><text class="ax" x="0" y="234">Wiped out, 80%</text></g>
<bar x="1152" y="62" width="288" class="gray" data-at="n3" />
<g data-at="n3+0.4"><text x="1156" y="190" font-weight="500">$12,000</text><text class="ax" x="1156" y="234">Still taxed</text></g>
<g data-at="n1+1"><text x="0" y="318" font-weight="500">The NOL from 2026: $64,000</text></g>
<bar x="0" y="344" width="1140" class="green" data-at="n2" />
<g data-at="n2+0.4"><text x="0" y="472" font-weight="500">$48,000</text><text class="ax" x="0" y="516">Used in 2027</text></g>
<bar x="1152" y="344" width="384" class="hatch" data-at="n4" />
<g data-at="n4+0.4"><text x="1156" y="472" font-weight="500">$16,000</text><text class="ax" x="1156" y="516">Carried to 2028</text></g>
```

So what can he do with that $64,000? Say that in 2027, [n1] his taxable income is $60,000 before he uses it. An NOL can come off anything, even wages. But it can't take away more than 80% of his taxable income. [n2] 80% of $60,000 is $48,000, so that's what he uses. [n3] He's still taxed on the other $12,000. [n4] And $16,000 goes on to 2028. It never runs out, but he can't carry it back to an earlier year, either.

## Where the mistakes come from (recap)

```screen
# At each limit, look for one thing
[left 66]
recap
- @q1 Basis | @q1b A guarantee, in an S corporation
- @q2 At risk | @q2b A note to the seller
- @q3 Passive | @q3b Interest and dividends
- @q4 Size | @q4b Wages
[right]
image loss-inside 1:1 w=360
```

So when you review one of these, go limit by limit, and look for the number that doesn't belong. [q1] At basis, [q1b] it's a guarantee. [q2] At risk, [q2b] it's a note to the seller. [q3] At passive, [q3b] it's interest and dividends. [q4] And at size, [q4b] it's wages.

## One from the book (question)

Here's one from the book. Riley's $44,000 is already an NOL, so all four limits are behind you. There's one step left. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 80% of his income, not of his loss
[left 54]
table Riley in 2027 | Amount
- @a1 Taxable income before the NOL | $50,000
- @a2 80% of it | $40,000
- @a3 The NOL from 2026 | $44,000
- (hl@a4) @a4 He deducts | $40,000
- @a5 Carried to 2028 | $4,000
[right]
answers
- @ok $40,000
- @x0 $0 ;; Treats it as lost
- @x1 $35,200 ;; Takes 80% of the loss
- @x2 $44,000 ;; Skips the 80%
```

[a1] His taxable income is $50,000, [a2] and 80% of that is $40,000. [a3] He has $44,000 of NOL, and that's more than he can use. [a4] So he deducts [ok] $40,000, [a5] and carries $4,000 to 2028. Now the wrong answers. [x0] Zero says that the loss was gone for good, but it was only put off. [x1] $35,200 takes 80% of the wrong number, the loss. [x2] And $44,000 uses all of it, as if there were no limit.

## Where to go next (outro)

So a schedule can add up perfectly, and still be wrong at every line. [links] The full chapter is free on cpabear.com, along with practice questions, simulations, and three exercises where you review the schedules yourself. [next] Lyle has a lot of losses waiting now. In the next video, we'll see what sets a loss like that free, and why a sale, a gift, and a death all give you different answers. [date] See you there.
