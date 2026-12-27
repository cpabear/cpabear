---
number: 2.3
title: Discontinued operations
subtitle: One company, and a statement in two parts
bear: coffee
voice: Rob
strip: Does it qualify? | Year's results | Write-down | Net of tax
links: Income Statement: the chapter, practice questions, and a simulation
---

## What a discontinued operation is (hook)

```screen
# A business that the company is letting go
[left 44]
image handover 1:1 w=690
[right]
big Discontinued operation
list plain
- @what A part of the company that it has sold, // or is about to sell
- @where Its results leave the regular numbers, // and get a section of their own
- @keep So you can see what the company // **is keeping**
--- @jnj
# Johnson & Johnson, 2023
[left 66]
statement In millions | 2023 | 2022
- @cont (hl@cont2) Net earnings from continuing operations | $13,326 | $16,370
- @disc Net earnings from discontinued operations, net of tax | 21,827 | 1,571
- @net (double) Net earnings | $35,153 | $17,941
small From Johnson & Johnson's Form 10-K for 2023
[right]
image consumer 1:1 w=440
text @brands Kenvue: Tylenol, // Band-Aid, Listerine
```

A discontinued operation is [what] a part of a company that it has sold, or is about to sell. [where] On the income statement, its results come out of the regular numbers, and go into a section of their own, near the bottom. [keep] That way, you can see what the rest of the company earned. That's the part that will still be there next year. [jnj] Here's a real one. In 2023, Johnson & Johnson let go of its consumer health business. [brands] That's Tylenol, Band-Aid, and Listerine. It's now a separate company, called Kenvue. [net] That year, Johnson & Johnson's net earnings almost doubled, from about $18 billion to $35 billion. It looks like a great year. [disc] But almost $22 billion of it came from the business that was leaving, and nearly all of that was a one-time gain on the split. [cont] What about the part it kept, the medicines and the medical devices? [cont2] That earned $13 billion, down from $16 billion the year before. One statement, and two very different stories. [title] In this video, we'll see what qualifies, and where some companies you know drew the line. Then we'll work through one company's numbers, from the first loss to the finished statement.

## What qualifies (qualify)

```screen
strip 1
# Three questions decide what gets split off
flow
- @q1 Is it a component of the company? | @q1 No > Continuing
- @q2 Is selling it a strategic shift? | @q2 No > Continuing
- @q3 By year-end, is it sold or held for sale? | @q3 No > Continuing, and a note
- @fin (end) Report it in discontinued operations
```

You can't call something a discontinued operation just because it's losing money. Three questions decide it. [q1] First, is it a component? That means you can clearly tell its operations and its cash flows apart from the rest of the company. [q2] Second, is getting rid of it a strategic shift, with a major effect on the company? Think of a whole line of business, a whole region, or a big investment under the equity method. [q3] And third, by the end of the year, has it been sold, or does it meet the tests for held for sale? There are six of those tests. In short, management has committed to a plan, the business is ready to sell and is being marketed at a fair price, and a sale within a year is probable. [fin] If you get three yeses, it's reported separately.

## Where real companies drew the line (real)

```screen
strip 1
# How big does the change have to be?
cards h=330
- @ge ![turbine] General Electric ;; GE HealthCare left in 2023, and GE Vernova in 2024 // ==@ge2 Discontinued==
- @ibm ![servers] IBM ;; Kyndryl left in 2021 // ==@ibm2 Discontinued==
- @wm ![supermarket] Walmart ;; It sold Asda, its British supermarkets, in 2021 // ==@wm2 Continuing==
--- @size
strip 1
# A big chain, next to a giant
stack max=559
- @rev gray 559 $559 billion ;; Walmart's revenue for the year
stack max=559
- @asda green 9.4 $9.4 billion ;; What it agreed to sell Asda for
note @judge There is no set percentage ;; It is a judgment about the whole company.
```

The second question is the hard one, so let's look at some companies you know. [ge] General Electric used to be in several big businesses at once. In 2023, it split off its health care business, which makes medical scanners. In 2024, it split off the business that makes power equipment and wind turbines. What's left makes jet engines. [ge2] Both of the businesses that left went into discontinued operations. [ibm] In 2021, IBM split off Kyndryl, the unit that ran computer systems for other companies. [ibm2] Discontinued operations again. [wm] But around the same time, Walmart agreed to sell Asda, one of the big supermarket chains in Britain, for more than $9 billion. [wm2] And Walmart's income statement for that year has no discontinued operations line at all. It put a loss of $5.5 billion on the sale in with its other gains and losses. How can that be? [size] Walmart doesn't spell out its reasoning, but look at the size of the company. [rev] Its revenue that year was $559 billion. [asda] Next to that, a $9 billion sale is a sliver, and Walmart was still selling groceries in the United States and many other countries. [judge] The rules don't give a percentage. It's a judgment about the whole company, and the bigger the company, the bigger the change has to be. On the exam, you'll usually be told. Look for the words "strategic shift", or "major line of business".

## Now try it on Koala Inc. (koala)

```screen
strip 1
# Koala Inc. has two businesses
cards h=400
- @tea ![tea] Tea, sold in grocery stores
- @cafe ![cafe] A chain of 60 cafes
--- @ex
strip 1
# Which of these is a strategic shift?
svg h=560
<many name="store" count="60" across="10" x="0" y="20" size="36" step="45" green="17 36 52" data-at="e1" /><g data-at="e1"><text x="0" y="352" font-weight="500">Close 3 of the 60 cafes</text></g>
<picture name="office" x="840" y="290" width="400" height="290" /><g data-at="e2"><text x="650" y="352" font-weight="500">Sell the head office</text></g>
<many name="store" count="60" across="10" x="1220" y="20" size="36" step="45" green="60" data-at="e3" /><g data-at="e3"><text x="1220" y="352" font-weight="500">Sell all 60 cafes</text></g>
<text x="0" y="404" class="ax">A component, no shift</text><text x="650" y="404" class="ax">Not a component</text><text x="1220" y="404" class="ax">A component, and a shift</text>
<g data-at="e1b"><text x="0" y="500" font-weight="500">Continuing</text></g><g data-at="e2b"><text x="650" y="500" font-weight="500">Continuing</text></g><rect x="1208" y="458" width="248" height="58" style="fill:var(--tint)" data-at="e3b!" /><g data-at="e3b"><text x="1220" y="500" font-weight="500">Discontinued</text></g>
```

Now let's use a smaller company, so we can work with the numbers. Koala Inc. has two businesses. [tea] It sells tea in grocery stores, [cafe] and it runs a chain of 60 cafes. [ex] So try the three questions. [e1] Koala closes 3 of its 60 cafes. Each cafe has its own sales and costs, so it can be a component. But closing a few of them happens all the time. There's no strategic shift, [e1b] so it stays in continuing operations. [e2] It sells its head office building. That's an asset, not a business with sales of its own. [e2b] Continuing again. [e3] It sells every cafe it has. That's a whole line of business, about to disappear. [e3b] This one is a discontinued operation, and it's the one we'll follow from here.

## The date that decides (date)

```screen
strip done 1 @oct Yes
# The balance sheet date decides, not the issue date
timeline 0..7.5
- @oct 1 October 1 ;; Koala's cafes meet // the held-for-sale tests
- @ye 4 December 31, Year 2 ;; Year-end
- @iss 6.5 March 15 ;; Statements are issued
- @late 5.35 ^ w=460 February 10 ;; What if it had been here?
buckets
- @oct Met ==@last by year-end== ;; Year 2 statements: **discontinued**
- @late2 Met after year-end ;; Year 2 statements: **continuing**, and a note about the plan
```

The third question has a trap in it, so look at the dates. [oct] Koala's cafes met the held-for-sale tests on October 1. [ye] That's before year-end, so they're discontinued operations in the Year 2 statements, even though they haven't been sold yet. [iss] Those statements come out on March 15. [late] Now, what if the cafes had met the tests on February 10? That's after year-end, but before the statements are issued. [late2] Then for Year 2, nothing gets split off. The cafes stay in continuing operations, and a note describes the plan to sell them. What counts is how things stood [last] on the last day of the year.

## The year's results (results)

```screen
strip 2
# Depreciation stops on October 1
blocks 12 ;; January | December
- @nine green 9
eq @calc $48,000 a year × 9/12 | @calc2 = **$36,000**
text @int Interest on what the cafes owe **does not stop**
--- @table
strip done 2 @tot -$60,000
# The cafes lost $60,000 before tax
table The cafes, Year 2 |
- @rev Revenues | $500,000
- @exp Operating expenses, before depreciation | (510,000)
- @dep Depreciation, nine months | (36,000)
- @loan Interest on a loan due when the cafes are sold | (14,000)
- @tot (total) Loss from operations | ($60,000)
- @over (quiet) Head office costs charged to the cafes | @left Left out
```

The discontinued part has two pieces. The first is what the cafes earned or lost during the year, and three costs need care. [nine] One is depreciation. It stops on the day the cafes are held for sale. [calc] They normally have $48,000 a year, but Koala records only nine months, January through September. [calc2] That's $36,000. [int] The interest on what the cafes owe keeps going. [table] Now put the pieces together. [rev] The cafes brought in $500,000, [exp] and spent $510,000 to run. [dep] Nine months of depreciation, $36,000. [loan] Second, interest. This loan has to be paid back when the cafes are sold, so its interest goes with them. The same is true of a loan that the buyer will take over. [tot] That's a loss of $60,000. [over] And third, head office costs. Koala has always charged the cafes $25,000 for those. [left] Leave it out. Selling the cafes won't make the head office any cheaper, so that cost stays with the tea.

## The write-down (writedown)

```screen
strip 3
# Compare the cafes with what a sale would bring
stack max=700
- @carry gray 700 $700,000 ;; Carrying amount on December 31
stack max=700
- @e1 gray 620 $620,000 ;; Fair value less costs to sell
- @loss green 80 $80,000 ;; Loss
eq @fv $640,000 fair value | @costs - $20,000 to sell it | @e1 = $620,000
--- @entry
strip done 3 @j2 -$80,000
# The write-down belongs to the cafes, too
journal December 31, Year 2
- @j1 Dr Loss on impairment (discontinued operations) | 80,000
- @j2 Cr Net assets of discontinued component | 80,000
note @sold If they had been sold by year-end ;; The gain or loss on the sale would go here instead.
```

The second piece is the write-down. Something that's held for sale is carried at the lower of two numbers: its carrying amount, or its fair value less costs to sell. [carry] Koala's cafes are carried at $700,000. [fv] A buyer would probably pay $640,000. [costs] But it'll cost Koala about $20,000 to sell them. [e1] So Koala can expect to keep $620,000, not $640,000. [loss] The rest is a loss, $80,000. Forgetting the costs to sell is one of the most common mistakes on this topic. [entry] Here's the entry. [j1] Debit an impairment loss, in discontinued operations, [j2] and credit the net assets of the cafes. [sold] If the cafes had already been sold, the gain or loss on the sale would take this place.

## Net of tax (tax)

```screen
strip 4
# Each piece brings its own tax with it
table Koala's cafes | Before tax | Tax at 25% | Net of tax
- @t1 Loss from operations | ($60,000) | @t1b $15,000 | @t1c ($45,000)
- @t2 Impairment loss | (80,000) | @t2b 20,000 | @t2c (60,000)
- @t3 (double) Discontinued operations | ($140,000) | @t3 $35,000 | @net ($105,000)
note @why Why net of tax? ;; So the ==@why2 regular tax line== belongs only to the tea
```

Now the tax. Everything in this section is reported net of tax, at Koala's 25% rate. [t1] The $60,000 operating loss [t1b] saves Koala $15,000 of tax, [t1c] so it costs $45,000 after tax. [t2] The $80,000 write-down [t2b] saves $20,000, [t2c] and that leaves $60,000. [t3] Together, that's $140,000 before tax, [net] and $105,000 after. [why] Why bother? Because if the tax savings from the cafes were mixed in with the regular tax line, the tea business would look like it pays less tax than it really does. [why2] Keeping each piece with its own tax keeps the two halves clean.

## The statement in two parts (split)

```screen
strip done 4 @s4 -$105,000
# One statement, in two parts
statement Koala Inc. ;; The bottom of the income statement | Year 2 | Year 1
- @s1 Income before income taxes | $400,000 | @yr1 $360,000
- Income tax expense | (100,000) | @yr1 (90,000)
- @s2 (total) (hl@tea) Income from continuing operations | 300,000 | @yr1 270,000
- @s3 (label) Discontinued operations, net of tax | |
- @s4 > Loss from operations | (45,000) | @yr1b (30,000)
- @s5 > Impairment loss | (60,000) |
- @s6 (double) Net income | $195,000 | @yr1b $240,000
--- @chart
# The tea business grew
columns h=420 max=340 $
- (legend) gray Net income, in thousands
- (legend) green Income from continuing operations
- @chart Year 1 | 240 | 270
- @c2 Year 2 | 195 | 300
```

So here's the bottom of the statement. [s1] The tea earned $400,000 before tax, [s2] and $300,000 after. That's income from continuing operations. [s3] Below it, in a section of its own, come the cafes. [s4] The operating loss, [s5] and the write-down, each net of tax. [s6] And net income is $195,000. Now look at [yr1] the Year 1 column. The cafes weren't for sale back then, but [yr1b] their results were moved down here, too. Every year on the page gets the same split, so you can compare them. [tea] The part that Koala is keeping went from $270,000 to $300,000. [chart] It's Johnson & Johnson's story turned around. Net income fell, but the business that's staying grew. [c2] The whole drop came from cafes that Koala is getting rid of. You can only see that because of the split.

## Sold during the year, at a gain (gain)

```screen
strip off
# Panda Industries sold its toy division on June 30
blocks 12 ;; January | December
- @six green 6
bridge h=330 max=230000 $
- @ops (start) Six months of income | 80,000
- @g1 Gain on the sale | +120,000
- @tx Tax at 25% | -50,000
- @tot (total) Net of tax | 150,000
```

The cafes were still waiting for a buyer. What if the business is already gone by year-end? Take Panda Industries. It sold its toy division on June 30, and the sale was a strategic shift. [six] The division's results go in only up to the day it was sold. [ops] In those six months, it earned $80,000 before tax. [g1] Then add the gain. Panda sold the division for $120,000 more than its carrying amount. [tx] That makes $200,000, and at 25%, the tax is $50,000. [tot] So discontinued operations are $150,000, net of tax. It's the same two pieces, the year's results and the disposal. Discontinued operations don't have to be a loss.

## On the balance sheet, and per share (places)

```screen
# The split shows up in two more places
[left 50]
cap The balance sheet
columns h=350 max=60 $
- (legend) gray GE's assets of discontinued operations, in billions
- @ge1 2023 | 47.9
- @ge2 2024 | 1.8
[right]
cap Earnings per share
table J&J, 2023, diluted |
- @e1 Continuing operations | $5.20
- @e2 Discontinued operations | 8.52
- @e3 (double) Net earnings | $13.72
```

The income statement isn't the only place with a split. The balance sheet has one, too. What's held for sale gets lines of its own, the assets with the assets, and the liabilities with the liabilities. You don't net them into one number. [ge1] On General Electric's balance sheet, the assets of discontinued operations were $47.9 billion at the end of 2023. [ge2] GE Vernova left in April 2024, and by the end of that year, only $1.8 billion was left. [e1] And for a public company, earnings per share gets split as well. For 2023, Johnson & Johnson earned $5.20 a share from continuing operations, [e2] and another $8.52 from discontinued operations. [e3] Together, that's $13.72. If you were guessing next year's earnings from that, which number would you start with? Not the $13.

## If the value comes back (recover)

```screen
# A recovery can only undo the loss
chart h=520 x=0..10 y=560000..760000:40000 $ xt="1 December 31, 8 March 31"
- @back hline dark 700000 at=0.3,722000 ;; Carrying amount before the write-down
- @low line dark 1,620000 8,730000 at=5.2,656000 ;; Fair value less costs to sell
- @low dot dark 1,620000
- @high dot dark 8,730000
- @cap dot green 8,700000
eq @up Up $110,000, | @gain but the gain stops at [g:**$80,000**]
```

One more thing can happen before a sale. [low] Say that Koala still has the cafes in March, and their fair value less costs to sell has gone up, [high] from $620,000 to $730,000. [up] That's $110,000 better. An asset you're keeping never gets written back up. But these are held for sale, so Koala does record a gain, in discontinued operations. [back] There's just one limit. It can only take back what it wrote off. [cap] So the cafes go back to $700,000, and no higher, [gain] and the gain is $80,000.

## The whole thing on one screen (recap)

```screen
# Discontinued operations, in order
recap
- @r1 Qualify | @r1b A component and a strategic shift
- @r2 The year's results | @r2b No depreciation once held for sale
- @r3 Head office costs | @r3b Stay in continuing operations
- @r4 Write-down, or gain or loss | @r4b Fair value less costs to sell
- @r5 Present | @r5b Below the rest, and net of tax
- @r6 Earlier years | @r6b Split the same way
```

Here it is on one screen. [r1] To qualify, [r1b] it has to be a component, and selling it has to be a strategic shift, all by year-end. [r2] Take the year's results, [r2b] and stop depreciation on the day it's held for sale. [r3] Head office costs [r3b] stay behind. [r4] If it hasn't been sold, write it down [r4b] to fair value less costs to sell. If it has, use the gain or loss on the sale. [r5] Then present both pieces [r5b] below continuing operations, net of tax. [r6] And split the earlier years [r6b] the same way. The next time you see a company's profit jump, look for this section first.

## Where to go next (outro)

That's discontinued operations. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we'll look at gains and losses that skip the income statement altogether, at least for a while. [date] See you there.
