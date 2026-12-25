---
number: 4.4
title: Lower of cost and NRV, // and lower of cost or market
subtitle: Two tests for one question: is it still worth what it cost?
bear: scale
links: Inventory: the chapter, practice questions, and simulations
---

## Same headphones, two amounts (hook)

```screen
# Cub Co. has 1,000 pairs of headphones
table For each pair | Amount
- @c Cost | $100
- @p Selling price | $130
buckets
- @f If Cub uses FIFO ;; Inventory: **$100,000**
- @l If Cub uses LIFO ;; Inventory: **$90,000**
```

Cub Co. has 1,000 pairs of headphones in its warehouse. [c] They cost $100 each, [p] and Cub can sell them for $130. So what goes on the balance sheet? [f] If Cub uses FIFO, it's $100,000, just what they cost. [l] But if Cub uses LIFO, it's $90,000. It has to write them down, even though it's going to sell them at a profit. [title] In this video, you'll learn the two tests that inventory has to pass at year-end, when to use which one, and why those headphones pass one and fail the other.

## Two tests, and what picks one (which)

```screen
# The cost flow method picks the test
text @w0 Never carry goods at more than you can **get back by selling them**
table How cost is measured | The test
- @t1 FIFO, average cost, // and nearly everything else | Lower of cost and // **net realizable value**
- @t2 LIFO, and the // retail inventory method | Lower of cost // or **market**
```

Inventory starts out at cost. But things happen to goods on a shelf. They get damaged, they go out of date, or their prices just fall. [w0] And you shouldn't carry inventory at more than you can get back by selling it. So at year-end, you test it. The test depends on how the company measures cost. [t1] If it uses FIFO, or average cost, or almost anything else, it's the lower of cost and net realizable value, or NRV. [t2] If it uses LIFO, or the retail inventory method, which is in the next video, it's an older test, the lower of cost or market. They sound the same, and they aren't. So on the exam, before you look at any prices, find the method. Let's take the easier one first.

## What will it really bring in? (nrv)

```screen
# NRV is what is left after the selling is done
stack max=40 Cub's speakers cost $40 each
- @n0 gray 40 $40
stack max=40 They will sell for $36, and boxes and shipping take $6
- @n3 green 30 $30 ;; NRV
- @n1 (hatch) 6 $6
text @low The lower one goes on the balance sheet: **$30**
--- @entry
# So 1,000 speakers come down by $10 each
journal December 31, Year 1
- @entry Dr Loss on inventory write-down | 10,000
- @e2 Cr Inventory | 10,000
note @no Where is the normal profit? ;; This test does not use it, and it does not use replacement cost.
```

Cub measures its speakers with FIFO. [n0] They cost $40 each. Then a competitor came out with a better one, and now Cub expects to get only $36. But it won't keep all of that. [n1] It needs to put them in new boxes, for $2 each, and pay $4 to ship them. [n3] That leaves $30. That's net realizable value: the selling price, less what it costs to finish the goods and sell them. The speakers cost $40, and they'll bring in $30. [low] The lower one wins. [entry] Cub has 1,000 of them, so debit a loss on inventory write-down for $10,000, [e2] and credit inventory. [no] Questions about this test love to give you two extra numbers, the replacement cost and the normal profit margin. You don't need either one.

## No way back up (basis)

```screen
# After a write-down, $30 is the new cost
chart h=470 x=0..2 y=20..50:10 $ xt="0 Bought, 1 End of Year 1, 2 End of Year 2"
- @k1 line dark 0,48 1,30 2,37 at=1.5,37.4 dur=1.6 ;; NRV
- @k0 line green 0,40 1,40 1,30 2,30 at=1.5,27 dur=1.6 ;; Inventory
- @k2 dot dark 2,37 at=1.93,40.5 ;; $37
list
- @nope No write-up at the end of Year 2
- @k3 The one exception is a recovery **in the same fiscal year**, in interim reports
```

Now follow those speakers for another year. [k0] They went onto the books at $40, and came down to $30. That $30 is their new cost. [k1] In Year 2, a store chain decides that it loves them, and the price goes back up. [k2] By the end of Year 2, NRV is $37. So can Cub write them back up by $7? [nope] No. You compare the new cost, $30, with $37, and the lower one is $30. It's as if Cub had bought them for $30 in the first place. The $40 is gone. If it sells them for more, the profit shows up when they're sold. [k3] There's one exception, and it's a small one. If the price recovers within the same fiscal year, a company can take the loss back in its interim reports, like its quarterly statements. Once the year is over, so is that chance.

## One product at a time (each)

```screen
# A good product cannot cover for a bad one
table | Cost | NRV | Lower
- @p1 Speakers | $40,000 | $30,000 | @q1 $30,000
- @p2 Cameras | 25,000 | 45,000 | @q2 25,000
- @p3 (total) Total | $65,000 | $75,000 | @p4 $55,000
text @bad Comparing only the totals would hide a $10,000 loss
```

Watch how a question tells you to group things, too. Go back to the end of Year 1, and say that Cub tests each product separately. [p1] The speakers cost $40,000, and their NRV is $30,000. [q1] Use $30,000. [p2] It also has cameras that cost $25,000, and their NRV is $45,000. [q2] Those stay at $25,000. [p3] Now look at the totals. [bad] If you compared $65,000 of cost with $75,000 of NRV, you'd say that everything is fine. But the profit on the cameras hasn't happened yet, and it can't cover the loss on the speakers. [p4] So the answer is $55,000.

## A ceiling and a floor (market)

```screen
# Market has a ceiling and a floor
stack @back max=130 The headphones sell for $130
- @m3 green 90 $90 ;; Floor
- @m2 gray 30 $30 ;; Normal profit
- @m1 (hatch) 10 $10 ;; Selling costs
- (mark) @m1c 120 Ceiling: $120
list
- @r1 Market starts as **replacement cost**
- @r2 It cannot be above the ceiling, which is NRV
- @r3 It cannot be below the floor, which is NRV less a normal profit
```

Now the other test, for LIFO and the retail method. This one compares cost with market. [r1] Market starts out as replacement cost: what Cub would pay to buy the same goods today. The idea is that if your supplier's price has dropped, your goods are worth less, too. But replacement cost can be a strange number, so there are limits on both sides. [back] Back to the headphones. They sell for $130, [m1] and it costs $10 to sell them. [m1c] So NRV is $120, and that's the ceiling. [r2] Market can't be more than that, because Cub will never collect more than that. [m2] The normal profit on a pair is $30. [m3] Take that off, too, and you're at $90. That's the floor. [r3] Market can't be less than that. If you wrote them down any lower, you'd take a bigger loss now, just to show an extra-large profit next year.

## The number line (line)

```screen
# Replacement cost slides, and the limits stop it
svg h=470
<rect x="495" y="98" width="495" height="366" style="fill:var(--track)" />
<text x="495.0" y="36" text-anchor="middle">Floor</text><text x="495.0" y="80" text-anchor="middle" font-weight="500">$90</text>
<text x="990.0" y="36" text-anchor="middle">Ceiling</text><text x="990.0" y="80" text-anchor="middle" font-weight="500">$120</text>
<path d="M660 98V464" fill="none" style="stroke:var(--text)" stroke-width="3" stroke-dasharray="4 10" /><text x="660.0" y="36" text-anchor="middle">Cost</text><text x="660.0" y="80" text-anchor="middle" font-weight="500">$100</text>
<text x="0" y="36" text-anchor="start">Replacement</text><text x="0" y="80" text-anchor="start">cost</text>
<text x="1390" y="80" text-anchor="end">Market</text>
<text x="1680" y="80" text-anchor="end">Report</text>
<g data-at="c1" data-fx="fade"><text x="0" y="165.0" text-anchor="start" font-weight="500">$125</text><path d="M330 152H1155" fill="none" style="stroke:var(--quiet)" stroke-width="2" /><circle cx="1072.5" cy="152" r="14" style="fill:var(--text);stroke:var(--text);stroke-width:4" /></g><g data-at="c1m" data-hide=""><path d="M1072.5 152H990" fill="none" style="stroke:var(--green)" stroke-width="7" /><circle cx="990" cy="152" r="16" style="fill:var(--green);stroke:var(--green);stroke-width:4" /><text x="1390" y="165.0" text-anchor="end" font-weight="500">$120</text></g><g data-at="c1r" data-hide=""><text x="1680" y="165.0" text-anchor="end" font-weight="500">$100</text></g>
<g data-at="c2" data-fx="fade"><text x="0" y="253.0" text-anchor="start" font-weight="500">$105</text><path d="M330 240H1155" fill="none" style="stroke:var(--quiet)" stroke-width="2" /><circle cx="742.5" cy="240" r="14" style="fill:var(--text);stroke:var(--text);stroke-width:4" /></g><g data-at="c2m" data-hide=""><circle cx="742.5" cy="240" r="16" style="fill:var(--green);stroke:var(--green);stroke-width:4" /><text x="1390" y="253.0" text-anchor="end" font-weight="500">$105</text></g><g data-at="c2r" data-hide=""><text x="1680" y="253.0" text-anchor="end" font-weight="500">$100</text></g>
<g data-at="c3" data-fx="fade"><text x="0" y="341.0" text-anchor="start" font-weight="500">$95</text><path d="M330 328H1155" fill="none" style="stroke:var(--quiet)" stroke-width="2" /><circle cx="577.5" cy="328" r="14" style="fill:var(--text);stroke:var(--text);stroke-width:4" /></g><g data-at="c3m" data-hide=""><circle cx="577.5" cy="328" r="16" style="fill:var(--green);stroke:var(--green);stroke-width:4" /><text x="1390" y="341.0" text-anchor="end" font-weight="500">$95</text></g><g data-at="c3r" data-hide=""><text x="1680" y="341.0" text-anchor="end" font-weight="500">$95</text></g>
<g data-at="c4" data-fx="fade"><text x="0" y="429.0" text-anchor="start" font-weight="500">$85</text><path d="M330 416H1155" fill="none" style="stroke:var(--quiet)" stroke-width="2" /><circle cx="412.5" cy="416" r="14" style="fill:var(--text);stroke:var(--text);stroke-width:4" /></g><g data-at="c4m" data-hide=""><path d="M412.5 416H495" fill="none" style="stroke:var(--green)" stroke-width="7" /><circle cx="495" cy="416" r="16" style="fill:var(--green);stroke:var(--green);stroke-width:4" /><text x="1390" y="429.0" text-anchor="end" font-weight="500">$90</text></g><g data-at="c4r" data-hide=""><text x="1680" y="429.0" text-anchor="end" font-weight="500">$90</text></g>
--- @both
# So the same headphones get two answers
table | Cost | Compare it with | Report
- @fi FIFO | $100 | NRV, $120 | $100
- @li LIFO | $100 | Market, $90 | $90
note @mid A shortcut for market ;; Take the middle one of replacement cost, floor, and ceiling: $85, ==@mid2 $90==, $120
```

Put all of that on a number line, and let the replacement cost move. The shaded part is where market can be. [c1] Start with a replacement cost of $125. That's above the ceiling, [c1m] so market stops at $120. Now compare it with cost. Cost is $100, and that's lower, [c1r] so report $100. [c2] At $105, it's between the limits, [c2m] so market is $105. [c2r] Cost is still lower. No write-down. [c3] At $95, it's still between them, [c3m] so market is $95. [c3r] This time market is lower, so write the headphones down to $95. [c4] And the real number, for Cub, is $85. That's below the floor, [c4m] so market comes up to $90. [c4r] That's less than cost, so report $90. [both] And there's the answer from the beginning. [fi] With FIFO, you compare the $100 cost with NRV, which is $120, and nothing happens. [li] With LIFO, you compare it with market, which is $90, and you have to write them down. [mid] If you'd rather not draw a line, here's a shortcut. Write down the replacement cost, the floor, and the ceiling. [mid2] Market is always the one in the middle.

## The whole thing on one screen (recap)

```screen
# Which test, and which number?
recap
- @a1 FIFO or average cost | @b1 Lower of cost and NRV
- @a2 LIFO or retail | @b2 Lower of cost or market
- @a3 NRV | @b3 Price less costs to finish and sell
- @a4 Market | @b4 The middle of three numbers
- @a5 After a write-down | @b5 A new cost, and no way back up
```

Here it is on one screen. [a1] For FIFO, average cost, and nearly everything else, [b1] use the lower of cost and NRV. [a2] For LIFO and the retail method, [b2] use the lower of cost or market. [a3] NRV [b3] is the selling price, less the costs to finish and sell. [a4] Market [b4] is the middle one of replacement cost, the ceiling, and the floor. [a5] And once you've written something down, [b5] that's its new cost, and it doesn't go back up.

## Your turn (question)

Now you try one from the book. Panda has a batch of lanterns, and there are four amounts in the question that could describe them. Only one belongs on the Year 2 balance sheet. Find the cost flow method first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda Industries: $52,000
[left 56]
table tight The lanterns | Amount
- @s1 (quiet) What they cost at first | $60,000
- @s2 After the write-down | $52,000
- @s3 NRV, end of Year 2 | 58,000
- @s4 Replacement cost | @s4 Not used
- @ok (total) Lower of cost and NRV | $52,000
[right]
answers
- @x1 $50,000 ;; Replacement cost is for LIFO
- @ok $52,000
- @x2 $58,000 ;; Writes them back up
- @x3 $60,000 ;; Brings the old cost back
```

Panda uses FIFO, so the test is the lower of cost and NRV. [s1] The lanterns cost $60,000. [s2] But at the end of Year 1, they were written down to $52,000, and from then on, that's their cost. [s3] A year later, NRV is $58,000. [s4] The question also gives you a replacement cost of $50,000, and with FIFO, you don't use it. [ok] So compare $52,000 with $58,000, and the lower one is $52,000. The lanterns don't move. Now the wrong answers. [x1] $50,000 is that replacement cost. It would only matter for LIFO or the retail method. [x2] $58,000 writes the lanterns back up, and annual statements can't do that. [x3] And $60,000 goes all the way back to the original cost, as if the write-down never happened. So when a question mentions last year's write-down, start from the new cost, not the old one.

## Where to go next (outro)

That's how inventory gets measured at year-end. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that puts six products through both tests. [next] In the next video, we'll figure out how much inventory there is when nobody can count it. [date] See you there.
