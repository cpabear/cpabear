---
number: 2.3
title: Discontinued operations
subtitle: One company, and a statement in two parts
bear: coffee
strip: Does it qualify? | Year's results | Write-down | Net of tax
question: MCQ-FAR-01028
links: Income Statement: the chapter, practice questions, and a simulation
---

## A drop that is not what it looks like (hook)

```screen
# Koala Inc. earned less this year
[left 50]
columns h=520 max=300 $
- (legend) gray Net income, in thousands
- @y1 Year 1 | 240
- @y2 Year 2 | 195
[right]
big @q Is the business // getting worse?
list plain
- @tea Koala sells tea in stores
- @cafe It also runs a chain of cafes
- @sell In Year 2, it put the cafes up for sale
```

Koala Inc. sells tea in grocery stores. [y1] In Year 1, it earned $240,000. [y2] In Year 2, it earned $195,000. [q] So is the business getting worse? [tea] The tea is selling fine. [cafe] But Koala also has a chain of cafes, and they lose money. [sell] In October, it put them up for sale. If you want to know what Koala will earn next year, you need to see the tea business without the cafes. [title] In this video, we'll split Koala's income statement in two, and by the end, you'll be able to answer that question.

## What qualifies (qualify)

```screen
strip 1
# Three questions decide what gets split off
flow
- @q1 Is it a component of the company? | @q1 No > Continuing
- @q2 Is selling it a strategic shift? | @q2 No > Continuing
- @q3 By year-end, is it sold or held for sale? | @q3 No > Continuing, and a note
- @fin (end) Report it in discontinued operations
--- @ex
# A big change, not just any change
table | Component? | Strategic shift? | Report it in
- @e1 Close 3 of 60 cafes | Yes | No | Continuing operations
- @e2 Sell the head office building | No | No | Continuing operations
- @e3 Sell all of the cafes | Yes | Yes | **Discontinued operations**
```

You can't call something a discontinued operation just because it's losing money. Three questions decide it. [q1] First, is it a component? That means you can clearly tell its operations and its cash flows apart from the rest of the company. [q2] Second, is getting rid of it a strategic shift, with a major effect? Think of a whole line of business, or a whole region. [q3] And third, by the end of the year, has it been sold, or does it meet the tests for held for sale? There are six of those, and they're in the unit on fixed assets. [fin] Three yeses, and it gets reported separately. [ex] So try a few. [e1] Koala closes 3 of its 60 cafes. That happens all the time. No strategic shift. [e2] It sells its head office building. A building is an asset, not a business. [e3] It sells every cafe it has. That's a whole line of business, so the answer is yes.

## The date (date)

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

So here's the bottom of the statement. [s1] The tea earned $400,000 before tax, [s2] and $300,000 after. That's income from continuing operations. [s3] Below it, in a section of its own, come the cafes. [s4] The operating loss, [s5] and the write-down, each net of tax. [s6] And net income is $195,000. Now look at [yr1] the Year 1 column. The cafes weren't for sale back then, but [yr1b] their results were moved down here, too. Every year on the page gets the same split, so you can compare them. [tea] And that answers the question we started with. The part that Koala is keeping went from $270,000 to $300,000. [chart] Net income fell, but the tea business grew. [c2] The whole drop came from cafes that Koala is getting rid of. That's what this section is for.

## If the value comes back (recover)

```screen
# A recovery can only undo the loss
chart h=520 x=0..10 y=560000..760000:40000 $ xt="1 December 31, 8 March 31"
- @back hline dark 700000 at=0.3,716000 ;; Carrying amount before the write-down
- @low line dark 1,620000 8,730000 at=5.2,656000 ;; Fair value less costs to sell
- @low dot dark 1,620000
- @high dot dark 8,730000
- @cap dot green 8,700000
eq @up Up $110,000, | @gain but the gain stops at [g:**$80,000**]
```

One more thing can happen before the sale. [low] Say that Koala still has the cafes in March, and their fair value less costs to sell has gone up, [high] from $620,000 to $730,000. [up] That's $110,000 better. An asset you're keeping never gets written back up. But these are held for sale, so Koala does record a gain, in discontinued operations. [back] There's just one limit. It can only take back what it wrote off. [cap] So the cafes go back to $700,000, and no higher, [gain] and the gain is $80,000.

## The whole thing on one screen (recap)

```screen
# Discontinued operations, in order
recap
- @r1 Qualify | @r1b A component and a strategic shift
- @r2 The year's results | @r2b No depreciation once held for sale
- @r3 Head office costs | @r3b Stay in continuing operations
- @r4 Write-down | @r4b To fair value less costs to sell
- @r5 Present | @r5b Below the rest, and net of tax
- @r6 Earlier years | @r6b Split the same way
```

Here it is on one screen. [r1] To qualify, [r1b] it has to be a component, and selling it has to be a strategic shift, all by year-end. [r2] Take the year's results, [r2b] and stop depreciation on the day it's held for sale. [r3] Head office costs [r3b] stay behind. [r4] Write it down [r4b] to fair value less costs to sell. [r5] Then present both pieces [r5b] below continuing operations, net of tax. [r6] And split the earlier years [r6b] the same way.

## Your turn (question)

Now you try one. This question is from the book. Grizzly Inc. is selling its printing division, and there's nothing to compute. You have four costs, and only one of them has to go with the division. Watch the dates, and watch the word "must". [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# What goes with the printing division
timeline 0..12
- 0 January 1, Year 2
- @held 7 August 1 ;; Held for sale
- 12 December 31, Year 2
- @dep span gray 0..7 Depreciation
- @int span green row=2 0..12 Interest on the loan that the sale pays off
text @head Head office costs stay behind, with the rest of Grizzly
--- @ans
# Only the loan's interest has to go with it
answers
- @x1 Head office costs... ;; The sale does not make them go away
- @ok Interest on a loan... ;; The loan ends when the division is sold
- @x2 Depreciation... ;; It stopped on August 1
- @x3 Interest on corporate bonds... ;; Allowed, but not required
```

Let's put the costs on a timeline. [held] The division was held for sale on August 1. [dep] So its depreciation runs from January through July, and there it stops. [int] Interest doesn't stop. If a loan has to be paid back when the division is sold, its interest goes with the division, for the whole year. [head] And head office costs will still be there after the sale, so they stay with the rest of Grizzly. [ans] Now go down the list. [x1] Head office costs are out, even though Grizzly used to charge them to the division. [ok] The interest on the loan to be repaid is the answer. [x2] The depreciation is there to test the date. Grizzly has seven months of it, but the choice asks for August to December, and there's none after August 1. [x3] And the bonds have nothing to do with the division. Grizzly is allowed to give it a share of that interest, but it doesn't have to, and the question says "must".

## Where to go next (outro)

That's discontinued operations. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we'll look at gains and losses that skip the income statement altogether, at least for a while. [date] See you there.
