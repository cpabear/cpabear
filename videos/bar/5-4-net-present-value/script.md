---
number: 5.4
title: Net present value: // only the cash that changes
subtitle: What would be different if we said yes?
bear: watering-can
question: MCQ-BAR-00313
---

## The machine that got a no (hook)

```screen
# The analyst said no
[left 46]
image bottles 4:3 ;; Glass bottles of apple cider moving along a small bottling line in an old brick building, with one worker checking them
[right]
table A new bottling machine | Today's value
- @in Cash it brings in | $212,609
- @out What it costs to start | (205,000)
- @st A study, done last year | (15,000)
- (total) @no Worth it? | ($7,391)
```

Kodiak Inc. makes apple cider, and it's thinking about a faster bottling machine. An analyst added it all up. [in] Everything that the machine will ever bring in is worth about $212,600 today. [out] It takes $205,000 to get started. [st] And Kodiak paid $15,000 last year for a study, to see if the machine was a good idea. [no] So it comes out about $7,400 short, and the analyst said no. That no was a mistake. One of these numbers doesn't belong here, and without it, the answer turns into a yes. [title] In this video, you'll learn to tell which cash counts, and then we'll do the whole machine.

## Would this change if we said yes? (test)

```screen
# Count only the cash that changes
table left Kodiak's list | Say yes | Say no | Count it?
- (hl@so) @a Study, paid last year | @a1 Paid | @a2 Paid | @a3 No
- @b New machine | @b1 $200,000 | @b2 $0 | @b3 Yes
- @c Extra bottles and caps | @c1 $20,000 | @c2 $0 | @c3 Yes
- @d Old machine | @d1 Sold | @d2 Kept | @d3 Yes
- @e Factory manager's salary | @e1 The same | @e2 The same | @e3 No
```

In FAR, you used present value to measure a bond or a lease that already existed. Now we'll use it to decide something. So the first question is which cash to put in. Here's a test that works every time. If we say yes, what happens? And if we say no? [a] Try it on the study. If Kodiak says yes, [a1] it paid $15,000 last year. If it says no, [a2] it paid $15,000 last year. [so] Nothing about this decision can bring that money back. It's a sunk cost, [a3] so leave it out. [b] The new machine is $200,000 [b1] if it's a yes, [b2] and nothing if it's a no. [b3] That one counts. [c] A faster machine needs more bottles and caps on the shelf. [c1] That ties up $20,000 of working capital, [c2] [c3] so that counts, too. [d] Kodiak would sell the old machine [d1] only if it buys the new one. [d2] [d3] So that's in. [e] And the factory manager gets paid [e1] [e2] either way. [e3] Out.

## Selling the old machine (old)

```screen
# A sale brings cash, and then tax
table Selling the old machine | Kodiak | If its tax basis were $30,000
- @p Sale price | $20,000 | @p2 $20,000
- @b Basis for tax | 0 | @b2 30,000
- @g Gain, or (loss) | $20,000 | @g2 ($10,000)
- @t Tax at 25% | (5,000) | @t2 Saves 2,500
- (total) @k Cash that Kodiak keeps | $15,000 | @k2 $22,500
```

The old machine needs one more step, and it's the one that the exam loves. [p] Somebody will pay $20,000 for it. But Kodiak doesn't keep all of that. [b] It already took all of its depreciation on that machine, so its basis, the part that's still left to deduct, is zero. [g] That makes the whole $20,000 a gain, [t] and at 25%, the tax is $5,000. [k] So it keeps $15,000. What if there had been some basis left? [p2] Same price, [b2] but say that the basis is $30,000. [g2] Now it's a loss of $10,000. [t2] A loss is a deduction, so it saves $2,500 of tax. [k2] And Kodiak ends up with more than the buyer paid, $22,500. Notice what we never did. We never put the basis in as cash. It's only there to work out the tax.

## What it takes to start (start)

```screen
# It takes $205,000 to start
bridge h=440 $
- @a (start) New machine, installed | 200000
- @b Working capital | +20000
- @c Old machine, after tax | -15000
- @d (total) Day one | 205000
note @n The study is not here ;; It was gone before this decision began
```

So now we can add up day one. [a] The machine is $200,000, installed and ready to run. [b] Add the $20,000 for bottles and caps. [c] Take away the $15,000 that Kodiak gets for the old machine, after tax. [d] It takes $205,000 to start. [n] And the study isn't here.

## One year of the machine (year)

```screen
# Each year brings in $60,500
[left 50]
table Follow the cash | Amount
- @r More sales | $100,000
- @c More cash costs | (36,000)
- @t Tax at 25% | (16,000)
- (hl@sh) @s Tax shield | 12,500
- (total) @y Cash for the year | $60,500
[right]
table Or start from net income | Amount
- @w1 Cash profit | $64,000
- @w2 Depreciation | (50,000)
- @w3 Tax at 25% | (3,500)
- @w4 Add depreciation back | 50,000
- (total) @w5 Cash for the year | $60,500
```

Next, a normal year. [r] With the new machine, Kodiak sells $100,000 more cider. [c] It spends $36,000 more on apples and power. That leaves $64,000, [t] and the tax on that is $16,000. Are we done? Not quite. The machine costs $200,000 over four years, so that's $50,000 of depreciation a year. Depreciation isn't cash. Nobody writes a check for it. But it's a deduction, [s] so it saves 25% of $50,000, which is $12,500. [sh] That's called the tax shield. [y] So the year brings in $60,500. [w1] If you'd rather start from net income, that works, too. [w2] Take depreciation off, [w3] figure the tax, [w4] and then add the depreciation back, because it never left the bank. [w5] You get the same $60,500. Pick one way and stick with it. If you mix them, you'll count depreciation twice.

## Lay it all on a line (line)

```screen
# Every dollar gets a date
svg h=600
<path d="M40 262H1640" stroke="var(--text)" stroke-width="3" />
<g data-at="sunk" data-fx="fade"><rect x="70" y="264" width="180" height="19" fill="var(--track)" /><rect x="70" y="280" width="180" height="4" fill="var(--quiet)" /></g>
<g data-at="cut" data-fx="fade"><text x="160" y="332" text-anchor="middle" text-decoration="line-through">$15,000</text><text x="160" y="380" text-anchor="middle" class="ax">Sunk</text></g>
<g data-at="zero" data-fx="fade"><rect x="370" y="264" width="180" height="256" fill="var(--track)" /><rect x="370" y="516" width="180" height="5" fill="var(--quiet)" /><text x="460" y="572" text-anchor="middle">$205,000 out</text></g>
<g data-at="y1"><column x="670" y="184" width="180" height="76" class="gray" /></g>
<g data-at="y2"><column x="930" y="184" width="180" height="76" class="gray" /></g>
<g data-at="y3"><column x="1190" y="184" width="180" height="76" class="gray" /></g>
<g data-at="y4"><column x="1450" y="146" width="180" height="114" class="green" /></g>
<g data-at="sunk" data-fx="fade"><text x="160" y="222" text-anchor="middle" class="ax">Last year</text></g>
<g data-at="zero" data-fx="fade"><text x="460" y="222" text-anchor="middle" class="ax">Today</text></g>
<g data-at="y1" data-fx="fade"><text x="760" y="166" text-anchor="middle">$60,500</text><text x="760" y="316" text-anchor="middle" class="ax">Year 1</text></g>
<g data-at="y2" data-fx="fade"><text x="1020" y="166" text-anchor="middle">$60,500</text><text x="1020" y="316" text-anchor="middle" class="ax">Year 2</text></g>
<g data-at="y3" data-fx="fade"><text x="1280" y="166" text-anchor="middle">$60,500</text><text x="1280" y="316" text-anchor="middle" class="ax">Year 3</text></g>
<g data-at="y4" data-fx="fade"><text x="1540" y="128" text-anchor="middle">$91,000</text><text x="1540" y="316" text-anchor="middle" class="ax">Year 4</text></g>
<g data-at="e1" data-fx="fade"><text x="1040" y="428">Year 4 also has the ending:</text></g>
<g data-at="e2" data-fx="fade"><text x="1040" y="484">$10,500 for the machine, after tax</text></g>
<g data-at="e3" data-fx="fade"><text x="1040" y="540">$20,000 of working capital, back</text></g>
```

Now let's put all of it on a line, with a date on each amount. [sunk] The study was last year, [cut] so it's out. [zero] Today, $205,000 goes out. [y1] Year 1 brings $60,500, [y2] Year 2, the same, [y3] and Year 3, the same. [y4] Year 4 is bigger. [e1] It has a normal year, plus the ending. [e2] Kodiak sells the machine for $14,000, and after the tax, it keeps $10,500. [e3] And it uses up the last of the extra bottles and caps, so it gets its $20,000 back. There's no tax on that, because it was always Kodiak's own money. People forget that last piece all the time. If working capital went out at the start, bring it back at the end.

## Bring it back to today (today)

```screen
# In today's dollars, it comes to $212,609
svg h=460
<g data-at="start"><column x="80" y="112" width="240" height="242" class="gray" /></g>
<g data-at="start"><column x="500" y="112" width="240" height="242" class="gray" /></g>
<g data-at="start"><column x="920" y="112" width="240" height="242" class="gray" /></g>
<g data-at="start"><column x="1340" y="-10" width="240" height="364" class="gray" /></g>
<g data-at="p1"><column x="80" y="134" width="240" height="220" class="green" /></g>
<g data-at="p2"><column x="500" y="154" width="240" height="200" class="green" /></g>
<g data-at="p3"><column x="920" y="172" width="240" height="182" class="green" /></g>
<g data-at="p4"><column x="1340" y="105" width="240" height="249" class="green" /></g>
<path d="M40 356H1620" stroke="var(--text)" stroke-width="3" />
<g data-at="p1" data-fx="fade"><text x="200" y="406" text-anchor="middle">$55,000</text><text x="200" y="452" text-anchor="middle" class="ax">Year 1</text></g>
<g data-at="p2" data-fx="fade"><text x="620" y="406" text-anchor="middle">$50,000</text><text x="620" y="452" text-anchor="middle" class="ax">Year 2</text></g>
<g data-at="p3" data-fx="fade"><text x="1040" y="406" text-anchor="middle">$45,455</text><text x="1040" y="452" text-anchor="middle" class="ax">Year 3</text></g>
<g data-at="p4" data-fx="fade"><text x="1460" y="406" text-anchor="middle">$62,154</text><text x="1460" y="452" text-anchor="middle" class="ax">Year 4</text></g>
[left 50]
eq @a $212,609 | @b - $205,000 | @c **= $7,609**
[right]
note @go Above zero, so buy it ;; It earns the 10% and $7,609 more
```

We can't just add those up. A dollar in Year 4 isn't worth a dollar today, because Kodiak could be earning a return on it until then. The people who gave Kodiak its money want 10%, so that's the rate. It's the average that we built in 5.1. [p1] $60,500 a year from now is worth $55,000 today. [p2] The same amount in Year 2 is only $50,000, [p3] and in Year 3, about 45. [p4] The $91,000 at the end is worth about $62,000. [a] Together, that's $212,609. [b] Take away the $205,000, [c] and it's $7,609. That's the net present value. [go] It's above zero, so the answer is yes. This machine pays everybody their 10%, and there's $7,609 left over.

## When the tax arrives matters (dep)

```screen
# The same deduction is worth more early
columns h=370 $
- (legend) gray Straight-line
- (legend) green Accelerated
- @y Year 1 | 12500 | 20000
- @y Year 2 | 12500 | 15000
- @y Year 3 | 12500 | 10000
- @y Year 4 | 12500 | 5000
note @s Four years of tax savings: $50,000 either way ;; @w But the faster savings are worth $1,883 more today
```

One more thing about that tax shield. What if the tax law lets Kodiak take its depreciation faster? [y] It would save more tax in the first two years, and less in the last two. [s] Over four years, it's $50,000 either way. [w] But money that comes sooner is worth more, so the machine is worth about $1,900 more today. The total didn't change at all. The dates did.

## Four questions for any project (recap)

```screen
# Four questions for any project
recap
- @k1 Does this cash change? | @k1b If not, leave it out
- @k2 What goes out today? | @k2b Asset + working capital - old asset
- @k3 What comes in each year? | @k3b Cash after tax + the tax shield
- @k4 What comes back at the end? | @k4b Salvage, after tax + working capital
- @k5 Then bring it to today | @k5b Above zero means yes
```

So that's four questions, and then the math. [k1] Does this cash change if we say yes? [k1b] If it doesn't, leave it out. [k2] What goes out today? [k2b] Remember the old machine, after tax. [k3] What comes in every year? [k3b] Remember the tax shield. [k4] What comes back at the end? [k4b] Remember the working capital. [k5] Then bring it all to today, [k5b] and if it's above zero, say yes.

## One from the book (question)

Now one from the book. Panda is replacing a warehouse system, and it wants only the first of our numbers, what goes out on day one. There's a sale in it, and there's an item that's trying to fool you. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda needs $145,000 to start
[left 55]
table Panda's day one | Amount
- @a New system, installed | $180,000
- @b Sale of the old system | (30,000)
- @c (quiet) Loss: $50,000 - $30,000 |
- @d Tax saved, 25% × $20,000 | (5,000)
- (total) @e Net initial outlay | $145,000
[right]
answers
- @x1 $130,000 ;; Uses the book value
- @ok $145,000
- @x2 $150,000 ;; Skips the tax
- @x3 $155,000 ;; Taxes a loss
```

[a] The new system is $180,000. [b] The old one sells for $30,000, so that comes off. [c] Its book value is $50,000, so that's a loss of $20,000. [d] The loss saves 25%, or $5,000, and that comes off, too. [e] [ok] $145,000. And the consultant was paid last year, so that's sunk. [x1] $130,000 takes off the book value, but nobody pays you book value. [x2] $150,000 stops at the sale and forgets the tax. [x3] $155,000 remembers the tax, but adds it, as if Panda had sold at a gain.

## Where to go next (outro)

Before you put a number in, ask if it would be there anyway. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on net present value. [next] In the next video, Panda Industries has two projects and money for only one of them. One of them earns a higher rate, and the other one is worth more. We'll see which one to believe. [date] See you there.
