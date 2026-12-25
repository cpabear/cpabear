---
number: 2.2
title: The income statement: // single-step and multiple-step
subtitle: One trial balance, built two ways
bear: bicycle
---

## One truck, two answers (hook)

```screen
# What is Kodiak's operating income?
table Kodiak Corp., Year 2 | One answer | Another
- @main Sales, less the costs of running the shops | $95,000 | $95,000
- @truck Gain on selling an old truck | @q! | @q2! 20,000
- (double) @q! Operating income | @q! $95,000 | @q2! $115,000
```

Kodiak Corp. sells bicycles. [main] This year, its sales covered the costs of running its shops, with $95,000 to spare. [truck] It also sold an old delivery truck, and made a $20,000 gain. [q] So what's its operating income? $95,000, [q2] or $115,000? Plenty of people say $95,000, because selling trucks isn't what a bicycle shop does. [title] In this video, we'll build Kodiak's income statement two different ways from the same numbers, and you'll see which answer is right.

## Four kinds of items (four)

```screen
# Everything on the statement is one of four things
table | Adds to income | Takes away from it
- @main From the main business | Revenues ;; Selling bicycles | Expenses ;; Bicycles, wages, rent
- @side On the side | @gain Gains ;; Selling a truck for // more than it is carried at | @loss Losses ;; Settling a lawsuit
--- @tb
# Kodiak's accounts, before they are a statement
[left 47]
table tight Credits |
- @cr Sales revenue | $600,000
- @cr2 Interest revenue | 5,000
- @cr3 Gain on sale of truck | 20,000
[right]
table tight Debits |
- @dr Cost of goods sold | $360,000
- Selling expenses | 85,000
- Administrative expenses | 60,000
- @dr2 Interest expense | 12,000
- Loss on investments | 8,000
- @dr3 Income tax expense | 25,000
[full]
eq @ni $625,000 - $550,000 | = [g:**$75,000**] of net income
```

An income statement answers one question: how much did the company earn this year? Everything on it is one of four things. [main] Revenues and expenses come from the main business. For Kodiak, that's selling bicycles, and everything it costs to do that. [side] Then there are things on the side. [gain] If Kodiak sells a truck for more than it's carried at, that's a gain. [loss] If it settles a lawsuit, that's a loss. [tb] Now here's what we have to work with: the part of Kodiak's trial balance that goes on the income statement. [cr] The credits are its sales, [cr2] a little interest, [cr3] and the gain on the truck. [dr] The debits are what the bicycles cost, and the costs of selling them and running the company. [dr2] Then interest, a loss on some investments, [dr3] and income tax. [ni] Take one from the other, and Kodiak earned $75,000. Keep that number in mind. Whichever way we build the statement, it has to end there.

## Gross and net (net)

```screen
# A sale takes two lines, and a gain takes one
[left 46]
table tight Selling bicycles |
- @bike Sales revenue | $600,000
- @bike2 Cost of goods sold | (360,000)
[right]
stack @truck max=35 Selling the truck for $35,000
- @carry gray 15 $15,000 ;; Carrying amount
- @gain green 20 $20,000 ;; Gain
text @line One line: **Gain on sale of truck, $20,000**
--- @entry
# The $35,000 is not revenue
journal Selling the truck
- @entry Dr Cash | 35,000
- @e2 Dr Accumulated depreciation | 45,000
- @e3 Cr Equipment | 60,000
- @e4 Cr Gain on sale of truck | 20,000
note @trap The trap ;; "Proceeds from selling equipment" is cash. ==@only20 Only the gain== is income.
```

Those two pairs also look different on the page. [bike] When Kodiak sells bicycles, it reports the whole sale as revenue, [bike2] and the whole cost as an expense. Two lines. That's reporting them gross. [truck] When it sells the truck for $35,000, it doesn't do that. [carry] The truck was carried at $15,000, [gain] so there's a gain of $20,000, [line] and that's the only number you'll see. One line. That's reporting it net. [entry] Here's the entry. Cash comes in. [e2] The truck's depreciation comes off, [e3] and so does its cost. [e4] What's left is the gain. There's no revenue here, and no cost of trucks sold. [trap] On the exam, you might get a list that says "proceeds from selling equipment, $35,000," and be asked for total revenues and gains. The proceeds are just cash. [only20] Only the $20,000 counts.

## Single-step (single)

```screen
# Single-step: two totals and one subtraction
[left 47]
table tight Revenues and gains |
- @s1 ==@m1 Sales revenue== | $600,000
- Interest revenue | 5,000
- ==@m2 Gain on sale of truck== | 20,000
- @t1 (total) Total | $625,000
[right]
table tight Expenses and losses |
- @s2 Cost of goods sold | $360,000
- Selling expenses | 85,000
- Administrative expenses | 60,000
- Interest expense | 12,000
- Loss on investments | 8,000
- @t2 (total) Total | $525,000
[left 47]
eq $625,000 - $525,000 | @pre = **$100,000**
[right]
eq @tax $100,000 - $25,000 tax | @ni = **$75,000**
```

GAAP doesn't tell you which format to use, and two are common. The first is single-step. [s1] Put all the revenues and gains in one pile. [t1] That's $625,000. [s2] Put all the expenses and losses in another. [t2] That's $525,000. [pre] Subtract once, and you have income before income taxes, $100,000. That one subtraction is the single step. [tax] Then income tax gets a line of its own, $25,000, [ni] and there's our $75,000. It's simple, but it doesn't tell you much. Did Kodiak make its money on [m1] bicycles, or on [m2] a truck? You'd have to work that out yourself.

## Multiple-step (multi)

```screen
# Multiple-step: first, the main business
statement Kodiak Corp. ;; Income statement, Year 2
- @m1 Sales revenue | $600,000
- @m2 Cost of goods sold | (360,000)
- @gp (total) Gross profit | 240,000
- @m3 Selling expenses | (85,000)
- @m4 Administrative expenses | (60,000)
- @m5 Gain on sale of truck | 20,000
- @oi (total) (hl@oi+0.6) Operating income | $115,000
--- @half
# Then everything else, and tax
statement Kodiak Corp. ;; Income statement, Year 2, continued
- @half Operating income | $115,000
- @o1 Interest revenue | 5,000
- @o2 Interest expense | (12,000)
- @o3 Loss on investments | (8,000)
- @pre (total) Income before income taxes | 100,000
- @tax Income tax expense | (25,000)
- @ni (double) (hl@ni+0.6) Net income | $75,000
--- @steps
# Same start, same end, more stops on the way
bridge h=470 max=640 $
- @steps (start) Sales | 600
- @b1 dark Cost of goods | -360
- @b2 (total) green Gross profit | 240
- @b3 dark Operating items | -125
- @b4 (total) green Operating income | 115
- @b5 dark Other items | -15
- @b6 dark Income tax | -25
- @b7 (total) Net income | 75
small @steps In thousands of dollars
```

The second format is multiple-step, and it's the one the exam asks about most. It takes the same numbers in stages. [m1] Start with sales, [m2] and take off only what the bicycles cost. [gp] That gives you gross profit, $240,000. [m3] Next come the operating expenses: selling, [m4] and administrative. [m5] And here's the truck. The gain goes in this part of the statement, and I'll show you why in a minute. [oi] That makes operating income $115,000. [half] From there, we leave the shops behind. [o1] Interest that Kodiak earned, [o2] interest that it paid, [o3] and the loss on its investments. [pre] Now we're at income before income taxes, $100,000. Same as before. [tax] Take off the tax, [ni] and net income is $75,000 again. [steps] So both formats start and end in the same place. [b1] The difference is where you stop on the way. [b2] Gross profit says what Kodiak makes on the bicycles themselves. [b3] Operating income [b4] says what it makes from running the business. [b5] Then come the other items, [b6] and tax. [b7] A single-step statement never shows you those two stops.

## Where the gain goes (place)

```screen
# Property and equipment are operating
buckets
- @up In operating income ;; Whenever the statement shows it
  - @u1 Gain or loss on selling property, // plant, and equipment
  - @u2 Impairment loss on an asset // held for use
- @down Below operating income ;; The other items
  - @d1 Interest and dividends
  - @d2 Gain or loss on investments
eq @ans $95,000 | @ans2 + $20,000 gain on the truck | @ans3 = [g:**$115,000**]
```

So why was the truck in there? Because GAAP says so. [up] If a statement shows operating income, two things have to be inside it. [u1] One is any gain or loss on selling property, plant, and equipment. [u2] The other is an impairment loss on an asset that the company is still using. [down] What usually goes below operating income [d1] is interest and dividends, [d2] and gains and losses on investments. [ans] So go back to the start of this video. The first answer, $95,000, left the gain out. [ans2] The truck is equipment, so its gain belongs here. [ans3] Operating income is $115,000. If you've been putting every gain and every loss at the bottom, this is the one to fix.

## Before gross profit (freight)

```screen
# Watch what goes in above gross profit
svg h=300
<g data-at="supplier"><g class="icon" transform="translate(110 10) scale(4.6)" style="stroke-width:1.3"><path d="M12 16h.01" /><path d="M16 16h.01" /><path d="M8 16h.01" /><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" /></g><text x="165" y="175" text-anchor="middle" font-weight="500">Supplier</text></g>
<g data-at="supplier"><g class="icon" transform="translate(785 10) scale(4.6)" style="stroke-width:1.3"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" /><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" /><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" /></g><text x="840" y="175" text-anchor="middle" font-weight="500">Kodiak</text></g>
<g data-at="supplier"><g class="icon" transform="translate(1460 10) scale(4.6)" style="stroke-width:1.3"><circle cx="18.5" cy="17.5" r="3.5" /><circle cx="5.5" cy="17.5" r="3.5" /><circle cx="15" cy="5" r="1" /><path d="M12 17.5V14l-3-3 4-3 2 3h2" /></g><text x="1515" y="175" text-anchor="middle" font-weight="500">Customer</text></g>
<g data-at="fin"><path d="M300 80H700M684 66L702 80L684 94" fill="none" style="stroke:var(--text);stroke-width:3" /><text x="501" y="58" text-anchor="middle" font-weight="500">Freight-in</text></g>
<g data-at="fin2"><text x="501" y="128" text-anchor="middle">Cost of goods sold</text></g>
<g data-at="fout"><path d="M975 80H1375M1359 66L1377 80L1359 94" fill="none" style="stroke:var(--text);stroke-width:3" /><text x="1176" y="58" text-anchor="middle" font-weight="500">Freight-out</text></g>
<g data-at="fout2"><text x="1176" y="128" text-anchor="middle">Selling expense</text></g>
</svg>
table Sales, if the question starts from gross |
- @g1 Gross sales | $615,000
- @g2 Returns and sales discounts | (15,000)
- @g3 (total) Net sales | $600,000
```

The first two lines can hide a trap, too. [supplier] Kodiak pays to ship bicycles twice. [fin] Freight-in is the cost of getting them from the supplier. [fin2] That's part of what the bicycles cost, so it ends up in cost of goods sold. [fout] Freight-out is the cost of sending them to customers. [fout2] That's a selling expense, so it doesn't touch gross profit. [g1] And check which sales number you've been given. Suppose Kodiak's customers bought $615,000 of bicycles. [g2] Then $15,000 came off for returns and discounts. Those reduce sales. They aren't expenses. [g3] So the statement starts from net sales, $600,000.

## Rare events (rare)

```screen
# A rare loss gets no special section
doc Kodiak Corp. ;; If a flood had also cost it $40,000
- @flood Income before the flood | 100,000
- @flood (hl@pretax) Flood loss | (40,000)
- @after Income before income taxes | 60,000
- @tax Income tax expense, at 25% | (15,000)
- @cont (total) Income from continuing operations | 45,000
- @old ~~@old+0.8 Extraordinary loss, net of tax~~ | ~~@old+0.8 (30,000)~~
text @only Only **discontinued operations** are reported net of tax
```

One more trap. Suppose a flood had cost Kodiak $40,000 this year, with no insurance, in a town that never floods. [flood] That's unusual, and it's rare. It can have its own line, or a note. But it stays in with everything else, [pretax] and it's reported before tax. [after] Income before taxes would be $60,000, [tax] and its tax effect would be part of the one tax line. [cont] What's left is called income from continuing operations. [old] At one time, a loss like that went at the bottom, as an extraordinary item, net of tax. GAAP doesn't have those anymore, but wrong answers still do. [only] The only thing on this statement that's net of tax is discontinued operations. That's the next video.

## The whole thing on one screen (recap)

```screen
# The income statement, two ways
recap
- @r1 Revenues and expenses | @r1b Gross, on separate lines
- @r2 Gains and losses | @r2b Net, on one line
- @r3 Single-step | @r3b Two totals, one subtraction
- @r4 Multiple-step | @r4b Gross profit, then operating income
- @r5 Gain on property or equipment | @r5b Inside operating income
- @r6 Unusual or rare items | @r6b Before tax, with everything else
```

Here it is on one screen. [r1] Revenues and expenses [r1b] are reported gross, on separate lines. [r2] Gains and losses [r2b] are net, on one line. [r3] A single-step statement [r3b] has two totals and one subtraction. [r4] A multiple-step statement [r4b] stops at gross profit, and then at operating income. [r5] Gains and losses on property and equipment [r5b] go inside operating income. [r6] And unusual or rare items [r6b] stay in with everything else, before tax.

## Your turn (question)

Now you try one. This question is from the book. Grizzly Inc. is a manufacturer, and you have seven amounts. What's its operating income? Before you add anything up, decide which side of that line each one belongs on. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly: $235,000
[left 54]
table
- @a1 Net sales | $1,500,000
- @a2 Cost of goods sold | (900,000)
- @a3 Selling, general, and administrative | (350,000)
- @a4 Impairment loss on a machine | (40,000)
- @a5 Gain on sale of a warehouse | 25,000
- @ok (double) Operating income | $235,000
- @a6 (quiet) Interest and dividends | Below
[right]
answers
- @w1 $210,000 ;; Leaves out the gain
- @w2 $213,000 ;; Income before income taxes
- @ok $235,000
- @w3 $250,000 ;; Leaves out the gain and the impairment
```

Let's work it. [a1] Start with net sales of $1,500,000. [a2] Take off $900,000 for the goods, [a3] and $350,000 of selling, general, and administrative expenses. [a4] Grizzly is still using the machine, so its impairment loss goes in: minus $40,000. [a5] The warehouse is property, so its gain goes in too: plus $25,000. [ok] That's $235,000. [a6] The interest and the dividends go below. Now the wrong answers. [w1] $210,000 leaves out the gain on the warehouse. [w2] $213,000 keeps going past operating income, all the way to income before taxes. [w3] And $250,000 leaves out both the gain and the impairment, as if neither one were part of running the business.

## Where to go next (outro)

That's the income statement, two ways. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, a company sells off a whole division, and its income statement splits in two. [date] See you there.
