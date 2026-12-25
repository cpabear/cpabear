---
number: 10.5
title: Step 5: over time or at a point in time
subtitle: How far along are you, and what do you know today?
bear: hourglass
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## The year with no profit (hook)

```screen
# Where did the profit go?
svg h=640
<g transform="translate(4 10) scale(1.35)"><clipPath id="cl1"><path d="M20 260V110H0L210 0L420 110H400V260Z" /></clipPath><path d="M20 260V110H0L210 0L420 110H400V260Z" style="fill:var(--line);opacity:.55" /><g data-at="y1"><rect clip-path="url(#cl1)" x="0" y="182" width="420" height="78" style="fill:var(--tint)" /></g><path d="M20 260V110H0L210 0L420 110H400V260Z" style="fill:none;stroke:var(--text);stroke-width:3.0;stroke-linejoin:round" /><path d="M180 260V180H240V260M70 150H130V200H70ZM290 150H350V200H290ZM210 50V94M188 72H232" style="fill:none;stroke:var(--text);stroke-width:3.0" /></g>
<g transform="translate(990 10) scale(1.35)"><clipPath id="cl2"><path d="M20 260V110H0L210 0L420 110H400V260Z" /></clipPath><path d="M20 260V110H0L210 0L420 110H400V260Z" style="fill:var(--line);opacity:.55" /><g data-at="y2"><rect clip-path="url(#cl2)" x="0" y="104" width="420" height="156" style="fill:var(--tint)" /></g><path d="M20 260V110H0L210 0L420 110H400V260Z" style="fill:none;stroke:var(--text);stroke-width:3.0;stroke-linejoin:round" /><path d="M180 260V180H240V260M70 150H130V200H70ZM290 150H350V200H290ZM210 50V94M188 72H232" style="fill:none;stroke:var(--text);stroke-width:3.0" /></g>
<g data-at="y1"><text x="4" y="438" font-weight="600">Year 1: 30% built</text><text x="4" y="512">Revenue</text><text x="571" y="512" text-anchor="end">$300,000</text></g>
<g data-at="p1"><text x="4" y="580">Profit</text><text x="571" y="580" text-anchor="end" font-weight="600">$60,000</text></g>
<g data-at="y2"><text x="990" y="438" font-weight="600">Year 2: 60% built</text><text x="990" y="512">Revenue</text><text x="1557" y="512" text-anchor="end">$300,000</text></g>
<g data-at="zero" data-hide="1"><rect x="974" y="536" width="599" height="62" style="fill:var(--tint)" /><text x="990" y="580">Profit</text><text x="1557" y="580" text-anchor="end" font-weight="600">$0</text></g>
```

Kodiak Partners is building a clinic for a hospital, for $1 million. [y1] In Year 1, it builds 30% of the clinic. It records $300,000 of revenue, [p1] and $60,000 of profit. [y2] In Year 2, it builds another 30%, and it records another $300,000 of revenue. [zero] And the profit for Year 2 is zero. The work is on time, and the contract as a whole will still make money. So where did the profit go? [title] In this video, you'll learn when revenue is spread over time, how to measure progress, and what one new estimate can do to a whole year.

## Three ways to be over time (tests)

```screen
# Pass any one of these, and it is over time
table | The test | For example
- @t1 1 | The customer uses it up as you work | Cleaning an office at night
- @t2 2 | You build on ==@t2b what the customer controls== | @t2b A clinic on the hospital's land
- @t3 3 | You have no other use for it, **and** you can // demand payment for the work so far | @t3x A machine built to // one customer's design
text @else None of the three? Then it is **a point in time**.
```

Step five follows control. Most sales happen at a point in time. You buy a coffee maker, and you walk out with it. But some promises are kept over time, and you only have to pass one of these three tests. [t1] First, does the customer use up the benefit as you work? Cleaning is like that. [t2] Second, are you building on something that the customer already controls? [t2b] That's Kodiak. The clinic is going up on the hospital's land, so every wall belongs to the hospital on the day it goes up. [t3] The third test has two halves, and you need both. You have no other use for what you're making, and you have a right to be paid for the work so far. [t3x] Think of a machine built to one customer's design. If they cancel, you can't sell it to anyone else, but they still owe you for what's done. [else] And if none of the three fits, it's a point in time.

## How far along? (first)

```screen
# Cost shows how far along you are
[left 38]
svg h=420
<g transform="translate(20 40) scale(1.35)"><clipPath id="cl3"><path d="M20 260V110H0L210 0L420 110H400V260Z" /></clipPath><path d="M20 260V110H0L210 0L420 110H400V260Z" style="fill:var(--line);opacity:.55" /><g data-at="c3"><rect clip-path="url(#cl3)" x="0" y="182" width="420" height="78" style="fill:var(--tint)" /></g><path d="M20 260V110H0L210 0L420 110H400V260Z" style="fill:none;stroke:var(--text);stroke-width:3.0;stroke-linejoin:round" /><path d="M180 260V180H240V260M70 150H130V200H70ZM290 150H350V200H290ZM210 50V94M188 72H232" style="fill:none;stroke:var(--text);stroke-width:3.0" /></g>
small @out **Output:** what the customer has received
small @in **Input:** what you have put in
[right]
table Year 1 |
- @c1 Costs so far | $240,000
- @c2 Expected total cost | 800,000
- (total) @c3 Progress | 30%
- @rev Revenue: 30% of $1,000,000 | $300,000
- @gp Costs so far | (240,000)
- (double) @gp+0.8 Profit | $60,000
```

The clinic passed the second test, so Kodiak records revenue as it builds. But how much of the clinic is finished? You could use an output method, [out] and measure what the customer has received, such as milestones reached. Or you could use an input method, [in] and measure what you've put in. Most often, that's cost. [c1] Kodiak has spent $240,000 so far. [c2] It expects the whole job to cost $800,000. [c3] So the clinic is 30% done. [rev] 30% of the $1 million price is $300,000 of revenue. [gp] Subtract the $240,000 of cost, and Year 1 shows $60,000 of profit.

## Then the estimate changes (second)

```screen
# In Year 2, measure from the beginning again
table | Year 1 | Year 2
- @c Costs so far | $240,000 | $540,000
- @steel Expected total cost | 800,000 | 900,000
- @p Progress | 30% | 60%
- (total) @r Revenue so far | $300,000 | $600,000
- @l Recorded in earlier years | 0 | (300,000)
- (double) @y Revenue for the year | $300,000 | $300,000
--- @why
# Kodiak already recorded its share of the profit
stack @v1 max=200 Year 1: the job should make $200,000
- @v1a gray 60 $60,000 ;; 30% earned
- @v1a (hatch) 140
stack @v2 max=200 Year 2: the job should make only $100,000
- @v2a green 60 $60,000 ;; 60% earned
- @v2a (hatch) 40
note @est A change in estimate ;; The whole effect lands in the current year. Year 1 stays as it was.
```

In Year 2, Kodiak spends another $300,000. But the price of steel went up, [steel] so now it expects the whole job to cost $900,000. You don't go back and fix Year 1. You also don't measure Year 2 on its own. You start from the beginning, with what you know today. [c] Costs so far are $540,000. Out of $900,000, [p] that's 60%. [r] So revenue so far should be $600,000. [l] $300,000 of that was recorded in Year 1, [y] and the other $300,000 belongs to Year 2. It cost $300,000 to earn it, so the profit is zero. [why] Here's where it went. [v1] In Year 1, Kodiak expected to make $200,000 on the job. [v1a] It was 30% done, so it recorded $60,000. [v2] In Year 2, it expects to make only $100,000. [v2a] It's 60% done, and 60% of $100,000 is $60,000 again. Kodiak already has that. There's nothing left for Year 2. [est] This is a change in estimate, so the whole effect lands in the current year.

## What goes on the balance sheet (balance)

```screen
# The bills follow their own schedule
chart h=470 x=0..3 y=0..1000000:500000 $ xt="0 Start, 1 Year 1, 2 Year 2, 3 Year 3" right=60
- @gapa area gray 0,0 1,300000 1.5,450000 1,200000
- @gapl area gray 1.5,450000 2,700000 3,1000000 2,600000
- @rev line green 0,0 1,300000 2,600000 3,1000000 at=0.12,330000 ;; Revenue so far
- @bill line dark 0,0 1,200000 2,700000 3,1000000 at=1.42,800000 ;; Billed so far
- @ca vline dark 1 at=1.04,130000 ;; Contract asset, // $100,000
- @cl vline dark 2 at=2.04,330000 ;; Contract liability, // $100,000
buckets
- @rec Billed, but not collected ;; A receivable
- @net Two contracts ;; Never net one against the other
```

The hospital doesn't pay by the percentage. It pays on a schedule in the contract. [rev] Here's Kodiak's revenue, [bill] and here's what it has billed. [ca] At the end of Year 1, Kodiak has earned $300,000, but it has only billed $200,000. [gapa] The other $100,000 is work that it can't bill for yet, so it's a contract asset. [cl] A year later, it has billed $700,000, and earned $600,000. [gapl] Now the bills are ahead of the work, and that's a contract liability. By the end, both lines reach $1 million, and there's nothing left over. Two warnings. [rec] If a bill is sent but not collected, that's an ordinary receivable. [net] And if you have two contracts, don't net the asset on one against the liability on the other.

## When the job will lose money (loss)

```screen
# A loss does not wait
note @job The whole job: $1,000,000 - $1,100,000 = a $100,000 loss ;; @now Record all of it, as soon as you expect it.
bridge h=370 $
- @l1 (start) Year 1 profit | 60,000
- @l2 Take it back | -60,000
- @l3 The whole loss | -100,000
- @l4 (total) Both years | -100,000
eq @y2 Year 2 reports a **$160,000 loss**
--- @cannot
# No reliable estimate? Then no profit yet
table A new kind of clinic | Year 1
- @n1 Costs, which Kodiak expects to recover | $240,000
- @n2 Revenue | $240,000
- (total) @n3 Profit | $0
note @n4 When it can finally make a good estimate ;; It measures progress as usual, and the profit catches up.
```

Now change one number. Say that by the end of Year 2, Kodiak expects the job to cost $1.1 million. [job] The price is only $1 million, so the whole job will lose $100,000. You record profit a piece at a time, as you earn it. A loss on a construction contract is different. [now] The moment you expect it, you record all of it. So after two years, the total has to be a $100,000 loss. [l1] But Year 1 already recorded a $60,000 profit. [l2] So first, Year 2 has to take that back. [l3] Then it records the whole loss. [l4] That gets the total to where it should be, [y2] and Year 2 reports a loss of $160,000. A common mistake is to stop at $100,000. [cannot] There's one more case. Nobody has ever built a clinic like this one, and Kodiak can't make a good estimate of the total cost. It can't say how far along it is, so it can't say how much profit it has earned. [n1] But if it expects to recover its costs, [n2] it records revenue equal to those costs, [n3] and no profit. [n4] Once it can make a good estimate, the profit catches up.

## All on one day (point)

```screen
# At a point in time, look for the handover
list tight
- (v@s1) @s1 You have a right to be paid
- (v@s2) @s2 The customer has legal title
- (v@s3) @s3 The customer has the goods
- (v@s4) @s4 The customer has the risks and rewards
- (v@s5) @s5 The customer has accepted them
--- @three
# Three deliveries, and nobody has signed yet
table What is the customer accepting? | When it is revenue
- @a1 A size that you measured before shipping | @a1r **Delivery** ;; Signing is a formality
- @a2 How it works in the customer's own plant | @a2r **When they accept it**
- @a3 A free 45-day trial | @a3r **When they accept it, or the trial ends**
```

What if a promise fails all three tests? Then all of the revenue comes on the day that control moves. These are the signs. [s1] You have a right to be paid. [s2] The customer has legal title, [s3] has the goods, [s4] has the risks and rewards of owning them, [s5] and has accepted them. That last one can be tricky. [three] Say that you deliver three machines in December, and by the end of the year, nobody has signed for any of them. [a1] The first had to be a certain size, and you measured it before it left. [a1r] The signature is a formality, so it's revenue on delivery. [a2] The second has to work in the customer's own plant. You can't know that in advance, [a2r] so wait until the customer accepts it. [a3] The third is on a free trial. [a3r] There's no sale until the customer accepts it, or the trial runs out.

## The whole thing on one screen (recap)

```screen
# Over time or one day, and how much
recap
- @r1 Any one of the three tests | @r1b Over time
- @r2 Progress | @r2b Costs so far, over the latest total
- @r3 Revenue this year | @r3b Total so far, less earlier years
- @r4 A loss is coming | @r4b All of it, now
- @r5 None of the three tests | @r5b The day control moves
```

Here it is on one screen. [r1] If you pass any one of the three tests, [r1b] revenue is over time. [r2] Your progress [r2b] is costs so far, divided by your latest estimate of the total. [r3] Revenue for the year [r3b] is the total so far, minus what you recorded in earlier years. [r4] If you expect a loss, [r4b] record all of it now. [r5] And if none of the tests fits, [r5b] record it all on the day control moves.

## Your turn (question)

Now you try one from the book. Polar Co. is building a warehouse. Be careful with the second line of the table. It gives you the cost to complete, not the total cost. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar: $750,000 for Year 2
[left 58]
table tight | Year 1 | Year 2
- @a1 Costs so far | $800,000 | @b1 $1,560,000
- @a2 Cost to complete | 1,200,000 | @b2 840,000
- (total) @a3 Total cost | $2,000,000 | @b3 $2,400,000
- @a4 Progress | 40% | @b4 65%
- @a5 Revenue so far | $1,200,000 | @b5 $1,950,000
eq @ok $1,950,000 - $1,200,000 | **= $750,000**
[right]
answers
- @ok $750,000
- @w1 $950,000 ;; Year 2's costs on their own
- @w2 $1,140,000 ;; The old estimate
- @w3 $1,950,000 ;; Both years together
```

Start with Year 1. [a1] Polar has spent $800,000, [a2] and it has $1,200,000 to go. [a3] That's $2 million in total, [a4] so it's 40% done, [a5] and revenue is $1,200,000. In Year 2, [b1] costs so far are $1,560,000. [b2] There's $840,000 to go, [b3] so the new total is $2,400,000. [b4] That's 65%, [b5] and 65% of $3 million is $1,950,000. [ok] Take away Year 1's $1,200,000, and Year 2 is $750,000. Now the wrong answers. [w1] $950,000 measures Year 2's costs on their own, and it leaves Year 1 at the old estimate. [w2] $1,140,000 uses the old estimate for both years. [w3] And $1,950,000 is the total so far, so it counts Year 1 twice. The billings weren't needed. They only decide between a contract asset and a contract liability.

## Where to go next (outro)

That's step five, and the last of the five steps. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll look at the costs of winning a contract, and which ones you can put on the balance sheet. [date] See you there.
