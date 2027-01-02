---
uid: far-accounting-changes-and-error-corrections
description: "Changes in estimate, principle, and entity, and error corrections: prospective, retrospective, or restated. Free FAR chapter with practice questions."
---

# Accounting Changes and Error Corrections

<Picture name="fresh-pages" />

Financial statements are useful for comparison only if a company applies the same methods period after period. Sometimes, though, something has to change: new information makes an estimate out of date, management adopts a better accounting method, a new standard takes effect, or someone discovers that last year's statements were simply wrong. U.S. GAAP (**ASC 250**) sorts these situations into four types and prescribes a treatment for each. On the exam you will classify the change, decide whether it is applied prospectively or retrospectively, compute the adjustment, and work out its effect on the statements and notes. This chapter takes the four types in turn, then shows how errors are found and corrected.

## The Four Types at a Glance {/* #the-four-types-at-a-glance */}

| Type | Example | Treatment | Adjust Prior Periods? |
| ---- | ------- | --------- | ---------------------- |
| Change in estimate | Revising an asset's useful life | Prospective | No |
| Change in estimate effected by a change in principle | Switching from double-declining balance to straight-line depreciation | Prospective | No |
| Change in principle | Switching from FIFO to weighted-average inventory | Retrospective application | Yes (as adjusted) |
| Change in reporting entity | Presenting consolidated statements instead of individual company statements | Retrospective application | Yes (as adjusted) |
| Error correction | Discovering that last year's depreciation was never recorded | Restatement (prior period adjustment) | Yes (as restated) |

The pattern is worth remembering. Changes in estimate are a normal part of accounting, so they affect only the current and future periods. Changes in principle and reporting entity are applied retrospectively so that all periods presented are comparable. Errors are corrected by restatement because the earlier statements were wrong. Note the GAAP terminology distinction: **restatement** (columns labeled "As restated") applies strictly to **error corrections**, whereas changes in accounting principle and reporting entity use **retrospective application** (columns labeled "As adjusted").

```drawing
id: FIG-FAR-00249
# A change goes forward, or it goes back
text: A timeline of five years, with a change on January 1, Year 3. A prospective change affects Year 3 and the years after it. A retrospective change reaches back to Years 1 and 2 as well.
slide: far/13.1/ways/2
timeline 0..5 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- year gray 2..3 Year 3
- year gray 3..4 Year 4
- year gray 4..5 Year 5
- 2 w=420 January 1, Year 3 ;; The change
- span row=1 gray 2..5 Prospective: a new estimate
- span row=2 green 0..5 Retrospective: a new principle or entity, or an error
```

---

## Changes in Accounting Estimate {/* #changes-in-accounting-estimate */}

Many amounts in financial statements are estimates: the useful life and salvage value of equipment, the allowance for credit losses, warranty obligations, inventory obsolescence. A **change in estimate** results from new information, more experience, or changed circumstances. Revising an estimate does not mean the old one was wrong, so prior periods are **not** adjusted. The change is applied **prospectively**, in the current period and future periods.

Bear Co. bought equipment for \$120,000 with no salvage value and a 10-year useful life (straight-line). After 4 years, Bear Co. revises the total useful life to 8 years.

Accumulated depreciation after 4 years is \$120,000 ÷ 10 × 4 = \$48,000, leaving a book value of \$72,000. That remaining book value is spread over the remaining 4 years (8 - 4):

$$
\frac{\$72{,}000}{4} = \$18{,}000 \text{ per year}
$$

```journal
Dr. Depreciation expense[x]    18,000
    Cr. Accumulated depreciation[ca]    18,000
```

From Year 5 on, the book value falls faster. Nothing before Year 5 moves:

```drawing
id: FIG-FAR-00250
# The line gets steeper, and the first four years stay as they were
text: A line chart of the equipment's book value. It falls from $120,000 to $72,000 over the first four years, $12,000 a year. Under the old plan, it would have reached zero after 10 years. Under the new plan, it falls by $18,000 a year and reaches zero after 8 years.
slide: far/13.1/estimate/2
chart h=500 x=0..10 y=0..120000:40000 $ xt="0 Bought, 4 End of Year 4, 8 Year 8, 10 Year 10"
- line dark 0,120000 4,72000
- line gray dash=1 4,72000 10,0 at=7,75000 to=6.4 ;; Old plan: $12,000 a year
- line green 4,72000 8,0 at=1.1,26000 to=6.3 ;; New plan: $18,000 a year
[phone]
chart h=560 x=0..10 y=0..120000:40000 $ xt="0 Bought, 4 Year 4, 8 Year 8" right=30
- line dark 0,120000 4,72000
- line gray dash=1 4,72000 10,0 at=5.2,104000 to=6 ;; Old: $12,000
- line green 4,72000 8,0 at=0.3,22000 to=6.4 ;; New: $18,000
small Depreciation for a year, under each plan
```

Two wrong answers are common here. \$120,000 ÷ 8 = \$15,000 forgets that four years have already been depreciated. \$72,000 ÷ 8 = \$9,000 uses the right book value, but spreads it over the whole new life rather than the 4 years that are left.

If the salvage value changes as well, take the new one off the book value first. Suppose that Bear Co. now also expects to sell the equipment for \$6,000 at the end of Year 8. Depreciation from Year 5 on is then (\$72,000 - \$6,000) ÷ 4 = **\$16,500** a year.

<RealExample logos="amazon" title="Servers that last six years, or five">

<Picture name="servers" />

Amazon has changed one estimate in both directions. From January 1, 2024, it said that its servers would last six years instead of five, which raised its net income for 2024 by about \$2.5 billion ([Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/R10.htm)). From January 1, 2025, it went back to five years for some of its servers and networking equipment, because technology was moving faster, above all in artificial intelligence. That lowered its net income for 2025 by about \$1.0 billion ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/R10.htm)). Neither time did it change an earlier year.

</RealExample>

A **change in depreciation method** (for example, from double-declining balance to straight-line) is a special case. It is a change in principle, but the reason for it is a new view of how the asset's benefits are consumed, which is an estimate. U.S. GAAP calls it a **change in estimate effected by a change in principle** and applies it **prospectively**, just like a change in estimate: the remaining book value is depreciated under the new method over the remaining life. Because it is also a change in principle, the new method must be preferable.

<Picture name="bamboo-bender" />

Panda Industries bought a machine for \$100,000 (5-year life, no salvage value) and depreciated it by double-declining balance, at 40% a year. After 2 years, depreciation of \$40,000 and \$24,000 leaves a book value of \$36,000. Panda then switches to straight-line. Prior periods are not adjusted; the \$36,000 is spread over the 3 remaining years, so depreciation is \$12,000 a year from Year 3 on.

```drawing
id: FIG-FAR-00251
# The $36,000 that is left is spread evenly
text: Columns of Panda's depreciation in each of five years. Under double-declining balance, $40,000 in Year 1 and $24,000 in Year 2. After the switch to straight-line, $12,000 in each of Years 3, 4, and 5.
slide: far/13.1/method/2
columns h=380 $ max=40000
- gray Year 1 | 40000
- gray Year 2 | 24000
- green Year 3 | 12000
- green Year 4 | 12000
- green Year 5 | 12000
```

For a change in estimate that affects several future periods, such as a change in useful life, the entity discloses its effect on income from continuing operations, net income, and per-share amounts for the current period. Routine estimates made every period, such as credit loss allowances, need no disclosure unless the effect of the change is material.

<MultipleChoice id="MCQ-FAR-00597">

On January 1, Year 1, Panda Industries bought a machine for \$250,000. It estimated a useful life of 10 years and a salvage value of \$10,000, and it uses the straight-line method. Early in Year 4, before recording any depreciation for the year, Panda revised the machine's total useful life to 8 years and its salvage value to \$4,000. What amount should Panda report as depreciation expense for Year 4?

- \$30,750
  > This divides cost less the new salvage value by the new 8-year life, as if the machine were new. A change in estimate starts from the book value at the date of the change and spreads it over the remaining life.
- [o] \$34,800
  > Book value at the start of Year 4 is \$178,000 (\$250,000 - 3 × \$24,000). Less the new \$4,000 salvage value, \$174,000 is spread over the 5 remaining years.
- \$35,600
  > This spreads the \$178,000 book value over the 5 remaining years but ignores the \$4,000 salvage value, which is never depreciated.
- \$51,000
  > This records a cumulative catch-up: four years of depreciation under the new estimates (4 × \$30,750 = \$123,000) less the \$72,000 recorded for Years 1-3. A change in estimate is applied prospectively, with no catch-up for earlier years.

Through Year 3, depreciation was (\$250,000 - \$10,000) ÷ 10 = \$24,000 a year, so accumulated depreciation is \$72,000 and book value is \$178,000. A change in estimate is applied prospectively: the book value less the revised salvage value is depreciated over the remaining life of 8 - 3 = 5 years, so Year 4 depreciation is (\$178,000 - \$4,000) ÷ 5 = \$34,800. Years 1 through 3 are not restated.

```drawing
id: FIG-FAR-01402
# What is left is spread over the five years that are left
text: A bar. The machine's $250,000 cost: $72,000 (years 1 to 3: stays), $34,800 (Year 4), $139,200 (years 5 to 8) and $4,000 (salvage).
stack max=250000 The machine's $250,000 cost
- gray 72000 $72,000 ;; Years 1 to 3: stays
- green 34800 $34,800 ;; Year 4
- gray 139200 $139,200 ;; Years 5 to 8
- (hatch) 4000 $4,000 ;; Salvage
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00598">

On January 1, Year 1, Bear Co. bought equipment for \$250,000, with a 10-year useful life and a \$10,000 salvage value, and depreciated it by the double-declining-balance method. On January 1, Year 3, Bear switched to the straight-line method because the equipment's benefits are now consumed evenly. Its estimates of useful life and salvage value did not change, and the equipment's fair value on that date was \$170,000. What amount should Bear report as depreciation expense for Year 3?

- [o] \$18,750
  > Book value at January 1, Year 3, is \$160,000 after two years of double-declining-balance depreciation. Less the \$10,000 salvage value, \$150,000 is spread over the 8 remaining years.
- \$20,000
  > This spreads the \$160,000 book value over the 8 remaining years but ignores the salvage value. Straight-line depreciation stops at salvage value.
- \$24,000
  > This is straight-line depreciation from the date of purchase, as if the change were applied retrospectively. A change in depreciation method is applied prospectively to the remaining book value.
- \$32,000
  > This keeps applying the 20% double-declining-balance rate to the \$160,000 book value. From Year 3 on, Bear uses straight-line.

A change in depreciation method is a change in estimate effected by a change in principle, so it is applied prospectively. The double-declining-balance rate is 2 ÷ 10 = 20%. Year 1 depreciation is \$250,000 × 20% = \$50,000 and Year 2 is \$200,000 × 20% = \$40,000, leaving a book value of \$160,000. Year 3 depreciation is (\$160,000 - \$10,000) ÷ 8 = \$18,750. Years 1 and 2 are not restated, and the fair value plays no part in depreciation.

```drawing
id: FIG-FAR-01403
# The past stays, and the rest becomes a straight line
text: A line chart of the equipment's book value. It falls from $250,000 to $200,000 in Year 1 and to $160,000 in Year 2, under double-declining balance. From there it falls in a straight line, $18,750 a year, to the $10,000 salvage value at the end of Year 10.
chart h=440 x=0..10 y=0..250000:50000 $ xt="0 Bought, 2 End of Year 2, 10 End of Year 10"
- line dark 0,250000 1,200000 2,160000 at=1.7,225000 ;; Double-declining balance
- line green 2,160000 10,10000 at=5.6,140000 ;; Straight line: $18,750 a year
- dot dark 2,160000
[phone]
chart h=520 x=0..10 y=0..250000:50000 $ xt="0 Bought, 10 Year 10"
- line dark 0,250000 1,200000 2,160000
- line green 2,160000 10,10000 at=4,175000 ;; $18,750 a year
- dot dark 2,160000 at=0.3,90000 ;; Year 2
```

</MultipleChoice>

### Change in Estimate or Error? {/* #change-in-estimate-or-error */}

Estimates often settle at amounts different from what was recorded. A lawsuit accrued at \$300,000 settles for \$380,000; a warranty liability turns out too high once the claims come in. If the original amount was a good-faith estimate based on the information available when the statements were prepared, the difference is a change in estimate. It goes into income in the period the new information arrives, and the earlier statements are not restated.

<Picture name="typing" />

An error is different. It comes from a mathematical mistake, a misapplication of GAAP, or the oversight or misuse of facts that existed when the statements were prepared. So the test is not whether the outcome differs from the estimate, but whether the earlier statements used the facts available at the time. A revision prompted by later events, new information, or more experience is a change in estimate. A correction prompted by a fact that existed and should have been used, such as goods overlooked in the year-end count, is an error, corrected by restatement.

Grizzly Inc. accrued a \$300,000 loss in Year 1 for a lawsuit, its attorneys' best estimate at the time, and in Year 2 the suit settles for \$380,000. Grizzly reports the extra \$80,000 as a Year 2 loss:

```journal
Dr. Litigation liability[l] 300,000
Dr. Loss from litigation[lo] 80,000
    Cr. Cash[a] 380,000
```

Had Grizzly accrued only \$30,000 because a clerk dropped a zero from the attorneys' \$300,000 estimate, the \$270,000 shortfall would be an error, and Grizzly would restate Year 1.

<MultipleChoice id="MCQ-FAR-00599">

In its Year 1 financial statements, issued March 1, Year 2, Polar Co. accrued a \$500,000 loss for a lawsuit, its attorneys' best estimate of the probable loss at the time. In June, Year 2, Polar settled the suit for \$420,000. Polar's income tax rate is 20%. What amounts should Polar report as an adjustment to retained earnings at January 1, Year 2, and as an increase in its Year 2 pretax income from the settlement, respectively?

- \$0; \$64,000
  > This reports the effect net of tax. The \$80,000 is included in pretax income, and its tax effect is part of Year 2 income tax expense.
- [o] \$0; \$80,000
  > The accrual was a good-faith estimate, so the \$80,000 by which the settlement fell short of it is a change in estimate, reported in Year 2 income.
- \$64,000; \$0
  > This treats the difference as an error, corrected net of tax through retained earnings. The Year 1 accrual used the best information then available, so Year 1 was not wrong.
- \$80,000; \$0
  > This treats the difference as an error and corrects it before tax. Settling for less than a good-faith estimate is a change in estimate, recognized in Year 2.

A settlement that differs from a good-faith accrual is a change in estimate: the Year 1 statements reflected the best information available when they were issued, and the settlement is new information. Polar removes the \$500,000 liability, pays \$420,000, and includes the \$80,000 difference in Year 2 pretax income. Retained earnings at January 1, Year 2, is not adjusted, and the tax effect is part of Year 2 income tax expense.

```journal
Jun 30, Year 2
Dr. Litigation liability[l] 500,000
    Cr. Cash[a] 420,000
    Cr. Gain on litigation settlement[g] 80,000
```

```drawing
id: FIG-FAR-01404
# The settlement is news, so it belongs to Year 2
text: A timeline. December 31: Accrues $500,000. March 1: Statements are issued. June: Settles for $420,000. A period: Best estimate. A period: New information: $80,000 of Year 2 income.
timeline 0..8
- 0 w=400 December 31 ;; Accrues $500,000
- 2 w=400 March 1 ;; Statements are issued
- 7 w=400 June ;; Settles for $420,000
- span gray 0..2 Best estimate
- span green 2..8 New information: $80,000 of Year 2 income
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00600">

Which of the following revisions, all made in Year 2, should Kodiak Corp. correct by restating its Year 1 financial statements?

- Increasing the warranty liability because claims ran above past experience
  > Claims experience is new information, so revising the warranty estimate is a change in estimate, applied in Year 2 and later.
- Reducing the allowance after a customer paid a balance thought uncollectible
  > The collection is a later event that shows the old estimate was too high. Revising an estimate for new information is a change in estimate.
- Shortening a machine's useful life after a new engineering study
  > The engineering study is new information, so the shorter life is a change in estimate, applied prospectively.
- [o] Adding inventory in a warehouse that last year's physical count overlooked
  > The goods were on hand at the end of Year 1 and should have been counted. Overlooking facts that existed when the statements were prepared is an error.

A change in estimate comes from new information, more experience, or later events, and it is applied in the current and future periods. An error comes from mistakes or from the oversight or misuse of facts that existed when the statements were prepared, and it is corrected by restating the prior period. The overlooked warehouse held goods at the end of Year 1, so the Year 1 statements were wrong when they were prepared. The other three revisions respond to information that arrived later.

```drawing
id: FIG-FAR-01405
# What was already true, and what came to light later
text: A timeline. December 31, Year 1: Goods in the warehouse. Early Year 2: Statements prepared. A period: Overlooked: an error. A period: Claims, payment, study: new estimates.
timeline 0..3.4
- 0 w=400 December 31, Year 1 ;; Goods in the warehouse
- 1.3 w=400 Early Year 2 ;; Statements prepared
- span green 0..1.3 Overlooked: an error
- span gray 1.3..3.4 Claims, payment, study: new estimates
```

</MultipleChoice>

---

## Changes in Accounting Principle {/* #changes-in-accounting-principle */}

<Picture name="lumber" />

A **change in principle** occurs when an entity switches from one generally accepted accounting principle to another, such as from first-in, first-out (FIFO) to weighted-average inventory. A company may change voluntarily only if the new principle is **preferable**. A change required by a new Financial Accounting Standards Board (FASB) standard follows the transition method in that standard.

Changes in principle are applied **retrospectively**, as if the new principle had always been used:

1. Adjust the prior-period financial statements that are presented (labeled "As adjusted", not "As restated", because U.S. GAAP reserves restatement for error corrections).
2. Adjust the **beginning balance of retained earnings** for the earliest period presented for the cumulative effect on earlier periods, net of tax.
3. Disclose the nature of and reason for the change, including why the new principle is preferable.

If determining the effect on prior periods is impracticable, the new principle is applied as of the earliest date that is practicable.

Polar Co. changes from FIFO to weighted-average on January 1, Year 3. The cumulative effect on prior years is a \$25,000 decrease in inventory and retained earnings. (Ignore income taxes in this example.)

```journal
Dr. Retained earnings[e]       25,000
    Cr. Inventory[a]                   25,000
```

If Year 1 and Year 2 financial statements are presented for comparison, they are retrospectively adjusted using weighted-average.

The part of the \$25,000 that built up before Year 1 goes to retained earnings at January 1, Year 1, the beginning of the earliest period presented. The rest is in the adjusted income of Years 1 and 2.

```drawing
id: FIG-FAR-00252
# The change in Year 3 reaches back to the first year presented
text: A timeline. Polar changes its method on January 1, Year 3. Years 1 and 2, which it presents for comparison, are retrospectively adjusted. The effect on all the years before them is one adjustment to retained earnings at January 1, Year 1.
slide: far/13.1/principle/4
timeline 0..4 pad=0
- year gray 0..1 Before Year 1
- year green 1..2 Year 1
- year green 2..3 Year 2
- year gray 3..4 Year 3
- 1 w=560 January 1, Year 1 ;; Retained earnings adjusted // for all earlier years
- 3 w=420 January 1, Year 3 ;; Polar changes // its method
- span green 1..3 Adjusted using weighted-average
[phone]
timeline 0..4 pad=0
- year gray 0..1 Before Year 1
- span gray 0..1 One adjustment to retained earnings at January 1, Year 1
- year green 1..2 Year 1
- year green 2..3 Year 2
- span green 1..3 Adjusted using weighted-average
- year gray 3..4 Year 3
- span gray 3..4 Polar changes its method on January 1
```

<RealExample logos="whirlpool" title="A switch to FIFO that changed two earlier years">

<Picture name="big-washer" />

Whirlpool made this kind of change on January 1, 2021, when it moved its U.S. inventories from LIFO to FIFO and adjusted the earlier years that it presented. Net earnings for 2020, first reported as \$1,081 million, became \$1,075 million, and those for 2019 went from \$1,184 million to \$1,168 million ([Form 8-K of April 2021](https://www.sec.gov/Archives/edgar/data/106640/000010664021000070/whr-20210422_d2.htm)). It also had to say why FIFO was preferable. One of its reasons was that FIFO "provides better comparability with our peers" ([Form 10-Q for the first quarter of 2021](https://www.sec.gov/Archives/edgar/data/106640/000010664021000067/whr-20210331.htm)).

Income went down a little in both years, and yet retained earnings at the end of 2020 went up by about \$86 million: \$114 million more inventory, less \$28 million of deferred income taxes. Both are right. Retained earnings holds the effect of every year, and FIFO had added more in the years before 2019 than it took away in 2019 and 2020.

</RealExample>

:::warning[Exception: Change to LIFO]

A change **to** LIFO from another method is not applied retrospectively, because LIFO layers for earlier years usually cannot be reconstructed. The beginning inventory in the year of change becomes the **first LIFO layer**, and no cumulative adjustment is made.

:::

**Indirect effects** of a change in principle, such as a change in profit-sharing or royalty payments based on reported income, are recognized in the period of change. They are **not** included in the retrospective application.

<MultipleChoice id="MCQ-FAR-00601">

Which of the following changes, all made during Year 2, should Panda Industries apply retrospectively?

- A change from double-declining-balance to straight-line depreciation
  > A change in depreciation method is a change in estimate effected by a change in principle, so it is applied prospectively to the remaining book value.
- A change in the estimated useful life of its delivery trucks
  > A revised estimate reflects new information, not an error, so it is applied prospectively, in the current and future periods.
- A change from FIFO to LIFO for its inventory
  > A change to LIFO is the exception to retrospective application: earlier LIFO layers usually cannot be reconstructed, so the beginning inventory of the year of change becomes the first LIFO layer.
- [o] A change from LIFO to FIFO for its inventory
  > A change from LIFO to another method is an ordinary change in accounting principle, applied retrospectively: the periods presented are restated, and the cumulative effect on earlier years adjusts beginning retained earnings.

Changes in accounting principle are applied retrospectively, as if the new principle had always been used, so that all periods presented are comparable. Changes in estimate, including a change in depreciation method, are applied prospectively. A change to LIFO is the one exception among these inventory changes: it starts from the beginning inventory of the year of change. A change away from LIFO has no such problem, because FIFO costs for earlier years can be determined, so it follows the general rule.

```drawing
id: FIG-FAR-01406
# Which inventory and equipment changes reach back
text: Questions in order. Is it a new estimate, such as a useful life? If yes: Go forward. Is it a new depreciation method? If yes: Go forward. Is it a change to LIFO? If yes: Start with this year's inventory. At the end: Apply it to past years: LIFO to FIFO.
fork
- Is it a new estimate, such as a useful life? | Yes > Go forward
- Is it a new depreciation method? | Yes > Go forward
- Is it a change to LIFO? | Yes > Start with this year's inventory
- (end) Apply it to past years: LIFO to FIFO
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00602">

On January 1, Year 3, Polar Co. changed its inventory method from FIFO to weighted-average, under which inventory would have been \$18,000 lower at December 31, Year 1, and \$25,000 lower at December 31, Year 2. Polar presents comparative statements for Year 2 and Year 3, and its tax rate is 20%. What amount should Polar report as the cumulative effect of the change on retained earnings at the beginning of the earliest period presented?

- \$5,600
  > This is the after-tax effect on Year 2 income alone (\$7,000 × 80%). That effect is shown by restating the Year 2 statements; the adjustment to opening retained earnings covers the years before Year 2.
- [o] \$14,400
  > The earliest period presented is Year 2, and by January 1, Year 2, the change had reduced cumulative income by \$18,000 before tax, or \$14,400 after tax.
- \$18,000
  > This is the cumulative effect before tax. The adjustment to opening retained earnings is reported net of tax.
- \$20,000
  > This uses the difference at December 31, Year 2, which is the cumulative effect at the beginning of Year 3. Because Year 2 is presented, the adjustment is made at the beginning of Year 2.

A change in principle is applied retrospectively: the Year 2 statements are restated as if weighted-average had always been used, and the beginning retained earnings of the earliest period presented, January 1, Year 2, absorbs the effect on all earlier years. That effect is the \$18,000 inventory difference at December 31, Year 1, net of tax: \$18,000 × (1 - 0.20) = \$14,400. The further \$7,000 difference that arose in Year 2 appears in restated Year 2 cost of goods sold.

```drawing
id: FIG-FAR-01407
# Only the part from before Year 2 is a cumulative effect
text: A bar. The $25,000 difference at December 31, Year 2: $18,000 (before Year 2: retained earnings) and $7,000 (Year 2: cost of goods sold). After tax at 20%, $18,000 is $14,400.
stack max=25000 The $25,000 difference at December 31, Year 2
- green 18000 $18,000 ;; Before Year 2: retained earnings
- gray 7000 $7,000 ;; Year 2: cost of goods sold
small After tax at 20%, $18,000 is $14,400.
```

</MultipleChoice>

### When Retrospective Application Is Impracticable {/* #when-retrospective-application-is-impracticable */}

Retrospective application is required unless it is **impracticable**, and U.S. GAAP allows that conclusion in only three situations: the entity cannot apply the new principle after making every reasonable effort to do so; applying it would require assumptions about management's intent in a prior period that cannot be independently substantiated; or it would require significant estimates of prior-period amounts, and information about conditions that existed then cannot be objectively separated from information that became available later. Cost or inconvenience alone is not enough.

<Picture name="lost-records" />

When retrospective application is impracticable, the change goes back as far as it can. If the cumulative effect on all prior periods can be determined, but not the effects on each prior period presented, the new principle is applied to the carrying amounts of assets and liabilities at the beginning of the earliest period for which that is practicable, which may be the current year, with the offset to retained earnings at that date. The periods before it are not retrospectively adjusted. If even the cumulative effect cannot be determined, the new principle is applied prospectively from the earliest date practicable. The change to LIFO in the warning above is the standard example of this second case. Either way, the entity discloses why retrospective application is impracticable and how it applied the change instead.

```drawing
id: FIG-FAR-00253
# What is known about the past decides how far back to go
text: Two questions, in order. Is the cumulative effect on all prior periods known? If not, the new principle is applied prospectively. Is the effect on each period presented known, too? If not, the opening balances are adjusted, as far back as practicable. If both are known, every period presented is retrospectively adjusted.
slide: far/13.1/limits/2
fork
- Is the cumulative effect on // all prior periods known? | No > Apply it prospectively
- And the effect on // each period presented? | No > Adjust opening balances, // as far back as practicable
- (end) Adjust every period presented
```

Suppose Panda Industries changes from FIFO to weighted-average on January 1, Year 3, but its purchase records for earlier years are too incomplete to compute weighted-average costs for any past date. Panda applies weighted-average prospectively: the FIFO cost of the inventory on hand at January 1, Year 3, becomes its starting weighted-average cost, and no prior period or opening balance is adjusted.

<RealExample logos="macys" title="A change that old records could not support">

Macy's had old records that could not answer the question. On February 4, 2024, it moved its inventory from one LIFO method, which works from retail prices, to another, which works from cost. It did not retrospectively adjust earlier years, because its systems had not kept the information by period ([Form 10-Q for the third quarter of 2024](https://www.sec.gov/Archives/edgar/data/794367/000162828024051058/R10.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00603">

Polar Co. changed its inventory method from FIFO to weighted-average on January 1, Year 3, and presents comparative financial statements for Year 2 and Year 3. A flood destroyed Polar's purchase records for Year 1 and earlier, so it cannot determine weighted-average inventory at any date before December 31, Year 2. At that date, weighted-average inventory would have been \$30,000 lower than FIFO inventory. Ignore income taxes. How should Polar report the change?

- Restate Year 2, reducing retained earnings at January 1, Year 2, by \$30,000
  > Restating Year 2 requires weighted-average inventory at December 31, Year 1, to compute Year 2 cost of goods sold, and Polar cannot determine it. The \$30,000 is also the effect at the end of Year 2, not at its start.
- Apply weighted-average prospectively, starting from January 1, Year 3, FIFO costs
  > Prospective application from FIFO costs is the fallback when even the cumulative effect cannot be determined. Polar can determine it at January 1, Year 3.
- [o] Reduce inventory and retained earnings at January 1, Year 3, by \$30,000
  > Polar can determine the cumulative effect at January 1, Year 3, but not Year 2's own effect, so it adjusts the carrying amount at the start of the earliest practicable period, with the offset to retained earnings.
- Report a \$30,000 cumulative-effect loss in Year 3 net income
  > A change in principle never runs its cumulative effect through current income. The effect on earlier years goes to retained earnings.

Retrospective application would restate Year 2, but that needs weighted-average inventory at December 31, Year 1, which Polar cannot compute after making every reasonable effort. It can compute the cumulative effect at January 1, Year 3, so it applies weighted-average to the carrying amount of inventory at that date and reduces retained earnings at January 1, Year 3, by \$30,000. The Year 2 statements stay on FIFO, and Polar discloses why retrospective application was impracticable and how it applied the change.

```journal
Jan 1, Year 3
Dr. Retained earnings[e] 30,000
    Cr. Inventory[a] 30,000
```

```drawing
id: FIG-FAR-01408
# Polar goes back only as far as its records allow
text: A timeline. January 1, Year 3: Inventory and retained earnings fall by $30,000. A period: FIFO: the records are gone. A period: Weighted-average.
timeline 0..3 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- year gray 2..3 Year 3
- 2 w=520 January 1, Year 3 ;; Inventory and retained earnings fall by $30,000
- span gray 0..2 FIFO: the records are gone
- span green 2..3 Weighted-average
```

</MultipleChoice>

### A Worked Change from LIFO to FIFO {/* #a-worked-change-from-lifo-to-fifo */}

<Picture name="oldest-first" />

Kodiak Corp. buys and sells coffee beans, and it has always used last-in, first-out (LIFO). On January 1, Year 4, it changes to FIFO, which it can justify as preferable because its oldest beans are the first to leave. Its tax rate is 25%, and its Year 4 report also presents Years 3 and 2. Its records give the inventory under both methods:

| December 31 | LIFO | FIFO | Difference |
|---|---:|---:|---:|
| Year 1 | \$300,000 | \$380,000 | \$80,000 |
| Year 2 | 310,000 | 430,000 | 120,000 |
| Year 3 | 340,000 | 440,000 | 100,000 |

Two rules put each part of the difference in the right year. The **difference at a date** belongs on that date's balance sheet, since it has built up over all the years before. The **change in the difference during a year** is that year's effect on cost of goods sold, because one year's ending inventory is the next year's beginning inventory. In Year 2, the higher FIFO beginning inventory adds \$80,000 to cost of goods sold, and the higher ending inventory takes \$120,000 away, so the cost is \$40,000 lower:

- **Before Year 2:** the difference was \$80,000. Net of tax, \$80,000 × 75% = **\$60,000** goes into retained earnings at January 1, Year 2, the beginning of the earliest period presented.
- **Year 2:** the difference grew by \$40,000, so cost of goods sold is lower, and net income is higher by \$40,000 × 75% = **\$30,000**.
- **Year 3:** coffee got cheaper, and the difference shrank by \$20,000, so cost of goods sold is higher, and net income is lower by \$20,000 × 75% = **\$15,000**.

```drawing
id: FIG-FAR-00254
# A year gets the change in the difference
text: The difference between FIFO and LIFO inventory at three year-ends. It is $80,000 at the end of Year 1, $120,000 at the end of Year 2, and $100,000 at the end of Year 3. Year 2's part is the increase of $40,000, and Year 3's part is the decrease of $20,000.
slide: far/13.2/split
svg h=366
<trail y="250" stops="230, 790, 1350" />
<g text-anchor="middle">
<text x="230" y="170">$80,000</text>
<text x="790" y="170">$120,000</text>
<text x="1350" y="170">$100,000</text>
<text x="230" y="334" class="sm">End of Year 1</text>
<text x="790" y="334" class="sm">End of Year 2</text>
<text x="1350" y="334" class="sm">End of Year 3</text>
<text x="510" y="60" class="sm">Year 2's part</text>
<text x="1070" y="60" class="sm">Year 3's part</text>
<text x="510" y="108">+$40,000</text>
<text x="1070" y="108">-$20,000</text>
</g>
[phone]
svg h=366
<trail y="250" stops="110, 410, 710" />
<g text-anchor="middle">
<text x="110" y="180">$80,000</text>
<text x="410" y="180">$120,000</text>
<text x="710" y="180">$100,000</text>
<text x="110" y="334" class="sm">Year 1</text>
<text x="410" y="334" class="sm">Year 2</text>
<text x="710" y="334" class="sm">Year 3</text>
<text x="260" y="40" class="sm">Year 2's part</text>
<text x="560" y="40" class="sm">Year 3's part</text>
<text x="260" y="92">+$40,000</text>
<text x="560" y="92">-$20,000</text>
</g>
small The difference at the end of each year
```

One entry brings the books up to date. Its credit to retained earnings is the sum of the three parts, \$60,000 + \$30,000 - \$15,000 = \$75,000:

```journal
Jan 1, Year 4
Dr. Inventory[a] 100,000
    Cr. Deferred tax liability[l] 25,000
    Cr. Retained earnings[e] 75,000
```

<Picture name="tax-return" />

The tax is a deferred tax liability because, on that date, the inventory still has its lower LIFO cost for tax purposes, so the extra \$100,000 has not been taxed yet. It will be. Under the [LIFO conformity rule](../assets/inventory.md#lifo-layers-and-dollar-value-lifo), a company that gives up LIFO in its financial statements has to give it up on its tax return too, and the tax law generally spreads the difference over four years of taxable income. None of the \$100,000 is income of Year 4 in the statements.

<MultipleChoice id="MCQ-FAR-01536">

On January 1, Year 3, Grizzly Inc. changed its inventory method from LIFO to FIFO, which it can justify as preferable. Its inventory on that date was \$240,000 under LIFO and would have been \$300,000 under FIFO. The \$60,000 difference will be included in Grizzly's taxable income over the next four years. The tax rate is 25%. What entry should Grizzly record on January 1, Year 3?

- Debit inventory \$60,000; credit retained earnings \$60,000
  > This leaves out the tax. The higher inventory will be taxed in later years, so only \$45,000 of the increase belongs to retained earnings.
- Debit inventory \$60,000; credit deferred tax liability \$15,000 and cost of goods sold \$45,000
  > This runs the effect of earlier years through Year 3 income. The cumulative effect of a change in principle goes to retained earnings.
- Debit inventory \$60,000; credit income taxes payable \$15,000 and retained earnings \$45,000
  > Income taxes payable is for tax already owed on taxable income to date. None of the \$60,000 has been in taxable income yet, so its tax is deferred.
- [o] Debit inventory \$60,000; credit deferred tax liability \$15,000 and retained earnings \$45,000
  > The books now carry inventory at \$60,000 more than its tax basis, which gives a \$15,000 deferred tax liability. The rest is the after-tax effect on earlier years.

A change from LIFO to FIFO is applied retrospectively, so the books are brought to the balances they would have had if FIFO had always been used. Inventory rises by \$300,000 - \$240,000 = \$60,000. That amount has not been taxed yet, so \$60,000 × 25% = \$15,000 is a deferred tax liability, and the other \$45,000 is income of earlier years, which goes to retained earnings:

```journal
Jan 1, Year 3
Dr. Inventory[a] 60,000
    Cr. Deferred tax liability[l] 15,000
    Cr. Retained earnings[e] 45,000
```

</MultipleChoice>

#### The Earlier Years as Adjusted {/* #the-earlier-years-as-adjusted */}

The income statements of Years 2 and 3 are presented again, as if Kodiak had always used FIFO. Cost of goods sold, income tax expense, and the totals change. Sales and operating expenses do not:

```statement
Kodiak Corp.
Income Statement, Year 2

| As Reported (LIFO) | As Adjusted (FIFO)
Sales | $1,000,000 | $1,000,000
Cost of goods sold | (600,000) | (560,000)
Operating expenses | (240,000) | (240,000)
---
Income before income taxes | 160,000 | 200,000
Income tax expense | (40,000) | (50,000)
---
Net income | $120,000 | $150,000
===
```

```statement
Kodiak Corp.
Income Statement, Year 3

| As Reported (LIFO) | As Adjusted (FIFO)
Sales | $1,060,000 | $1,060,000
Cost of goods sold | (620,000) | (640,000)
Operating expenses | (240,000) | (240,000)
---
Income before income taxes | 200,000 | 180,000
Income tax expense | (50,000) | (45,000)
---
Net income | $150,000 | $135,000
===
```

On LIFO, net income rose from Year 2 to Year 3. On FIFO, it fell. That is why both years have to change: a report with one year on each method would show a trend that is not there. It also shows that FIFO does not always give the higher income. It does while the difference between the methods grows, as it usually does when prices rise. In a year when the difference shrinks, FIFO income is the lower of the two.

```drawing
id: FIG-FAR-00255
# Was Year 3 better than Year 2?
text: Kodiak Corp.'s net income under both methods. On LIFO, it rises from $120,000 in Year 2 to $150,000 in Year 3. On FIFO, it falls from $150,000 to $135,000.
slide: far/13.2/again/3
[left 50]
cap On LIFO: yes
columns h=360 $ max=150000
- gray Year 2 | 120000
- green Year 3 | 150000
[right]
cap On FIFO: no
columns h=360 $ max=150000
- gray Year 2 | 150000
- green Year 3 | 135000
```

The statement of retained earnings shows the adjustment once, at the start of Year 2. Kodiak paid dividends of \$20,000 each year:

```statement
Kodiak Corp.
Statements of Retained Earnings

| Year 3 | Year 2
Balance, January 1, as previously reported | | $500,000
Cumulative effect of the change to FIFO, net of tax | | 60,000
---
Balance, January 1, as adjusted | $690,000 | 560,000
Net income, as adjusted | 135,000 | 150,000
Dividends | (20,000) | (20,000)
---
Balance, December 31 | $805,000 | $690,000
===
```

On LIFO, retained earnings at December 31, Year 3, was \$730,000. The \$805,000 is \$75,000 more, the amount of the January 1, Year 4, entry.

The amount of the opening adjustment depends on the years in the report. If Kodiak presented only Years 4 and 3, the earliest balance would be January 1, Year 3, and the adjustment would take in Year 2's effect as well: \$120,000 × 75% = \$90,000.

The change moves no cash. In Year 2's operating section, net income is \$30,000 higher, the deferred tax liability grows by \$10,000, and the increase in inventory is \$50,000 instead of \$10,000. Net cash provided by operating activities is \$110,000 under either method, if everything else was settled in cash.

<RealExample logos="herman-miller" title="Inventory up $15.0 million, equity up $10.9 million">

<Picture name="office-chairs" />

MillerKnoll, which makes the Herman Miller chairs, moved the part of its inventory that was still on LIFO, about 9% of the total, to FIFO in the last quarter of its fiscal 2022. Its reason was that "FIFO more closely resembles the physical flow of inventory being used in production" ([Form 10-K for fiscal 2022](https://www.sec.gov/Archives/edgar/data/66382/000006638222000046/R9.htm)). It adjusted the two earlier years in its report. For fiscal 2021, in millions:

| Line | As reported | Change | As adjusted |
|---|---:|---:|---:|
| Cost of sales | \$1,515.9 | (1.9) | \$1,514.0 |
| Income tax expense | 47.9 | 0.4 | 48.3 |
| Net earnings | 178.8 | 1.5 | 180.3 |
| Inventories, May 29, 2021 | 213.6 | 15.0 | 228.6 |
| Other liabilities, for the tax | 128.2 | 4.1 | 132.3 |
| Retained earnings, May 29, 2021 | 808.4 | 10.9 | 819.3 |

The changes tie to one another. In the year, \$1.9 million less cost and \$0.4 million more tax make \$1.5 million more net earnings. At its end, \$15.0 million more inventory less \$4.1 million of tax is \$10.9 million more retained earnings. And that \$10.9 million is the \$9.0 million that equity gained from the years before fiscal 2020, the \$0.4 million of fiscal 2020, and the \$1.5 million of fiscal 2021. In fiscal 2022, a year of fast-rising prices, the change was worth \$8.4 million more. The net loss for its own shareholders was \$27.1 million, and the note shows that on LIFO it would have been \$35.5 million.

```drawing
id: FIG-FAR-00256
# MillerKnoll's $10.9 million, year by year
text: The increase in MillerKnoll's equity from the change to FIFO, in millions. $9.0 million from the years before fiscal 2020, $0.4 million from fiscal 2020, and $1.5 million from fiscal 2021 make $10.9 million at May 29, 2021.
slide: far/13.2/mk/5
bridge h=400 $
- (start) Before // fiscal 2020 | 9.0
- Fiscal // 2020 | +0.4
- Fiscal // 2021 | +1.5
- (total) May 29, // 2021 | 10.9
small In millions, after tax
```

The same change can take income down. Wolverine World Wide, the company behind Merrell and Saucony shoes, moved part of its inventory from LIFO to FIFO in the third quarter of 2025. Its net earnings for the first nine months of 2024 went from \$26.2 million to \$25.0 million, although its retained earnings at the end of 2023 went up by \$8.3 million ([Form 10-Q for the third quarter of 2025](https://www.sec.gov/Archives/edgar/data/110471/000162828025049956/www-20250927.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-01537">

On January 1, Year 4, Panda Industries changed from LIFO to FIFO. FIFO inventory would have been higher by \$50,000 at December 31, Year 1, \$90,000 at December 31, Year 2, and \$65,000 at December 31, Year 3. Panda had reported Year 3 cost of goods sold of \$700,000. Its tax rate is 25%. What amount should Panda report as Year 3 cost of goods sold in its Year 3 and Year 4 comparative statements?

- \$635,000
  > This takes the whole \$65,000 difference at December 31, Year 3, off Year 3's cost. That difference built up over all the years so far, and Year 3 gets only its own part.
- \$675,000
  > This has the right \$25,000 in the wrong direction. FIFO lowers a year's cost when the difference grows. In Year 3 it shrank, so the cost is higher.
- \$718,750
  > This adds the \$25,000 net of tax. Cost of goods sold is a pretax line, and the tax effect goes to income tax expense.
- [o] \$725,000
  > FIFO's higher beginning inventory adds \$90,000 to Year 3's cost, and its higher ending inventory takes \$65,000 away, for a net increase of \$25,000.

A year's cost of goods sold changes by the change in the inventory difference during that year. Beginning inventory is added in cost of goods sold, so \$90,000 more of it raises the cost, and ending inventory is subtracted, so \$65,000 more of it lowers the cost. Year 3 cost of goods sold is \$700,000 + \$90,000 - \$65,000 = \$725,000. The \$50,000 difference at December 31, Year 1, would matter only for Year 2.

```drawing
id: FIG-FAR-01409
# Both ends of Year 3 change
text: A running total: On LIFO, $700,000; beginning inventory, plus $90,000; ending inventory, minus $65,000; on FIFO, $725,000.
bridge h=360 min=600000 $
- (start) On LIFO | 700000
- Beginning // inventory | +90000
- Ending // inventory | -65000
- (total) On FIFO | 725000
small The columns start at $600,000.
[phone]
table | Amount
- On LIFO | $700,000
- Beginning inventory | 90,000
- Ending inventory | (65,000)
- (total) On FIFO | $725,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01538">

On January 1, Year 3, Bear Co. changed from LIFO to FIFO. For Year 2, FIFO gives \$24,000 more net income than LIFO, a \$32,000 larger increase in inventory, and an \$8,000 larger increase in the deferred tax liability. Under the indirect method, Bear had reported Year 2 net cash provided by operating activities of \$210,000. What amount should its restated Year 2 statement of cash flows report?

- \$178,000
  > This subtracts the larger increase in inventory and stops there. Net income and the deferred tax adjustment change too, and the three offset one another.
- \$202,000
  > This adds the higher net income and subtracts the larger increase in inventory but leaves out the deferred tax. Tax expense that is not paid is added back.
- [o] \$210,000
  > The change moves no cash. The \$24,000 of net income and \$8,000 of deferred tax are offset by the \$32,000 larger increase in inventory.
- \$234,000
  > This adds the higher net income without its adjustments. None of the \$24,000 was collected in cash.

An inventory method decides how costs are divided between inventory and cost of goods sold. It changes no payment to a supplier, no receipt from a customer, and no tax that Bear paid in Year 2, so cash flows stay as they were. In the operating section, net income is \$24,000 higher, the deferred tax added back is \$8,000 higher, and the increase in inventory subtracted is \$32,000 higher: \$210,000 + \$24,000 + \$8,000 - \$32,000 = \$210,000.

```drawing
id: FIG-FAR-01410
# Three lines change, and no cash moves
text: A running total: On LIFO, $210,000; net income, plus $24,000; deferred tax, plus $8,000; inventory, minus $32,000; on FIFO, $210,000.
bridge h=360 min=180000 $
- (start) On LIFO | 210000
- Net income | +24000
- Deferred tax | +8000
- Inventory | -32000
- (total) On FIFO | 210000
small The columns start at $180,000.
[phone]
table | Amount
- On LIFO | $210,000
- Net income | 24,000
- Deferred tax | 8,000
- Inventory | (32,000)
- (total) On FIFO | $210,000
```

</MultipleChoice>

---

## Changes in Reporting Entity {/* #changes-in-reporting-entity */}

<Picture name="shops" />

A **change in reporting entity** occurs when the entity being reported on differs from the one reported in prior periods. Examples include presenting consolidated statements in place of individual company statements and changing which subsidiaries are included in the consolidated group. All prior-period statements presented are **retrospectively adjusted** as if the new entity structure had always existed.

Two events that change what a company reports are **not** changes in reporting entity. A business combination accounted for by the acquisition method brings the acquiree's results into the consolidated statements only from the acquisition date, and earlier periods are not retrospectively adjusted. An increase in ownership that brings an investee under the equity method is applied prospectively, from the date the investment qualifies.

<MultipleChoice id="MCQ-FAR-00604">

During Year 2, Grizzly Inc. made the following changes. Which of them is a change in reporting entity?

- Consolidating Kodiak Corp. from the date in Year 2 when Grizzly obtained control of it
  > Obtaining control of a business is a business combination, accounted for by the acquisition method from the acquisition date. Earlier periods are not restated.
- Adopting the equity method after raising its stake in an investee from 10% to 30%
  > Moving to the equity method because ownership increased is applied prospectively, from the date the investment qualifies. The reporting entity is unchanged.
- Changing the inventory cost flow method used by one of its subsidiaries
  > A switch between inventory methods is a change in accounting principle. It is applied retrospectively, but the entity being reported on is the same.
- [o] Presenting consolidated statements in place of individual company statements
  > Statements covering a different group of entities than before are, in effect, those of a different reporting entity, so all periods presented are restated for the new group.

A change in reporting entity produces statements that are, in effect, those of a different entity: consolidated or combined statements presented in place of individual company statements, or a change in the subsidiaries included in the consolidated group. It is applied retrospectively. Acquiring a business is not one, because the new subsidiary's results enter the consolidated statements only from the date control is obtained.

</MultipleChoice>

---

## Error Corrections {/* #error-corrections */}

An **error** in previously issued financial statements can come from a mathematical mistake, a mistake in applying generally accepted accounting principles (GAAP), or oversight or misuse of facts that existed when the statements were prepared. A change from a non-GAAP method (such as the cash basis) to a GAAP method (such as the accrual basis) is also an **error correction**, not a change in principle.

```drawing
id: FIG-FAR-00257
# Three ways for issued statements to be wrong
text: Three sources of an error in issued statements. A mathematical mistake, a mistake in applying GAAP, and a fact that existed and was overlooked or misused.
slide: far/13.3/counts
cards h=250
- ![receipts] A mathematical // mistake
- ![law-books] A mistake in // applying GAAP
- ![covered-eyes] A fact overlooked // or misused
```

A material error in prior-period statements is corrected by **restatement**. The prior-period statements presented are restated, and the cumulative effect on earlier periods is a **prior period adjustment** to the beginning balance of retained earnings (net of tax) for the earliest period presented. The correction never runs through current-year income.

<RealExample logos="hertz" title="Errors corrected in the years they were made">

<Picture name="smallcar" />

Hertz had to do this for several years at once. In July 2015, it restated 2012, 2013, and earlier periods, after finding material errors in 17 areas of its accounting. With revisions it had made in early 2014, the corrections took \$235 million off the pretax income it had reported, according to an [SEC order](https://www.sec.gov/files/litigation/admin/2018/33-10601.pdf) that Hertz settled in 2018 without admitting or denying the findings. The corrections went to the years in which the errors were made.

</RealExample>

Grizzly Inc. discovers in Year 3 that it failed to record \$40,000 of depreciation expense in Year 1. The tax rate is 21%, so the after-tax effect is \$40,000 × (1 - 0.21) = \$31,600.

Assume the depreciation was correctly deducted on the Year 1 tax return. Then the error affected only the books: it overstated the asset's carrying amount, which overstated the deferred tax liability by the \$8,400 tax effect (\$40,000 × 21%). The correction reduces that liability. (If the tax return had also omitted the deduction, the debit would go to income taxes payable or a refund receivable instead.)

```journal
Dr. Retained earnings[e]       31,600
Dr. Deferred tax liability[l]   8,400
    Cr. Accumulated depreciation[ca]    40,000
```

The statement of retained earnings shows the correction as an adjustment to the beginning balance:

```statement
Grizzly Inc.
Statement of Retained Earnings

| Amount
Retained earnings, January 1, as previously reported | $500,000
Prior period adjustment, net of tax | (31,600)
---
Retained earnings, January 1, as restated | 468,400
Net income | 120,000
Dividends | (30,000)
---
Retained earnings, December 31 | $558,400
===
```

<MultipleChoice id="MCQ-FAR-00605">

In Year 3, Kodiak Corp. discovers that \$80,000 it paid for land in Year 2 was charged to repairs expense and deducted on its Year 2 tax return, which it will amend. Its retained earnings at January 1, Year 3, was reported as \$700,000. The tax rate is 25%, and Kodiak presents single-year financial statements. What amount should Kodiak report as restated retained earnings at January 1, Year 3?

- \$640,000
  > This subtracts the after-tax correction. Charging the land to expense understated Year 2 income, so the correction increases retained earnings.
- \$700,000
  > This leaves opening retained earnings as previously reported, as if the correction ran through Year 3 income. An error in prior-period statements is corrected by a prior period adjustment, never through current income.
- [o] \$760,000
  > The \$80,000 expense understated Year 2 income by \$60,000 after the \$20,000 of tax Kodiak now owes, so restated opening retained earnings is \$700,000 + \$60,000.
- \$780,000
  > This adds the correction before tax. Kodiak deducted the expense on its tax return and now owes \$20,000 more, so the prior period adjustment is net of tax.

Recording the land as repairs expense understated Year 2 pretax income by \$80,000. Because the deduction was also taken on the Year 2 return, Kodiak owes \$80,000 × 25% = \$20,000 when it amends, and the after-tax effect is \$60,000. The prior period adjustment increases January 1, Year 3, retained earnings to \$700,000 + \$60,000 = \$760,000:

```journal
Jan 1, Year 3
Dr. Land[a] 80,000
    Cr. Income taxes payable[l] 20,000
    Cr. Retained earnings[e] 60,000
```

```drawing
id: FIG-FAR-01411
# Part of the land's cost goes back to the tax authorities
text: A running total: As reported, $700,000; land, plus $80,000; tax owed, at 25%, minus $20,000; restated, $760,000.
bridge h=360 min=650000 $
- (start) As reported | 700000
- Land | +80000
- Tax owed, // at 25% | -20000
- (total) Restated | 760000
small The columns start at $650,000.
[phone]
table | Amount
- As reported | $700,000
- Land | 80,000
- Tax owed, at 25% | (20,000)
- (total) Restated | $760,000
```

</MultipleChoice>

### Restatement or Revision? {/* #restatement-or-revision */}

How an error is corrected depends on whether it is **material**, that is, large or important enough to matter to somebody who relies on the statements. Three cases come up:

- **Material to an earlier year.** The company restates that year's statements. An SEC filer also warns readers not to rely on the ones it issued, and reissues them.
- **Not material to any one year, but too large to correct all at once.** A small error that repeats for several years adds up, and putting the whole total into this year's income would make this year wrong. The company corrects each old year, but it may wait until the next time that it presents those years. In practice, this is called a **revision**.
- **Not material in any way.** The company may simply correct it in the current year.

In the first two cases, the numbers work the same way: each year gets its own part of the correction, net of tax, and the part from the years before the earliest one presented goes to beginning retained earnings.

<RealExample logos="macys" title="Three years corrected, and called a revision">

In November 2024, Macy's found that about \$151 million of delivery expense was missing from its books, over about three years. It decided that the error was not material to any one of those years, so it revised them in later filings. Each year took its own part, net of tax ([Form 8-K of December 11, 2024](https://www.sec.gov/Archives/edgar/data/794367/000162828024050691/m-20241211xexx991.htm)):

```statement
Macy's, Inc.
Net Income
(In millions)

| As previously reported | Adjustment | As revised
Fiscal 2021 | $1,430 | ($11) | $1,419
Fiscal 2022 | 1,177 | (31) | 1,146
Fiscal 2023 | 105 | (60) | 45
```

</RealExample>

### Counterbalancing Errors {/* #counterbalancing-errors */}

<Picture name="seesaw" />

Some errors correct themselves over two periods. Suppose Polar Co. understates its Year 1 ending inventory by \$10,000 (ignore income taxes). Year 1 cost of goods sold is overstated, so Year 1 net income is understated. But Year 1's ending inventory is Year 2's beginning inventory, so Year 2 cost of goods sold is understated and Year 2 net income is overstated by the same \$10,000. These are **counterbalancing errors**:

| Item | Year 1 | Year 2 |
|---|---|---|
| Cost of goods sold | Overstated \$10,000 | Understated \$10,000 |
| Net income | Understated \$10,000 | Overstated \$10,000 |
| Ending retained earnings | Understated \$10,000 | Correct |

When the error is found determines the entry. Assuming Polar uses a **periodic inventory system**, if Polar discovers the error during Year 2 before the Year 2 books are closed, retained earnings is still understated and `Inventory` still holds Year 2's beginning balance, so Polar records a prior period adjustment to `Inventory` and Year 2 cost of goods sold is then computed from the corrected beginning inventory:

```journal
Dr. Inventory[a] 10,000
    Cr. Retained earnings[e] 10,000
```

(Under a **perpetual inventory system**, once Year 1's beginning inventory has been sold during Year 2, the offset goes to `Cost of goods sold` instead of `Inventory`.)

If Polar discovers the error after the Year 2 books are closed, no entry is needed, because retained earnings has already corrected itself. The Year 1 and Year 2 statements are still restated if they are presented for comparison. Other common counterbalancing errors are failures to record accrued expenses, accrued revenue, and prepaid items. Errors such as unrecorded depreciation are **non-counterbalancing**: they do not reverse until the asset is disposed of, so they always require a correcting entry.

```drawing
id: FIG-FAR-00258
# Retained earnings is off for a year, and then it is right again
text: A timeline of Polar's understated inventory. Retained earnings is $10,000 too low from the end of Year 1 until the Year 2 books are closed. An error found in that time needs an entry. From Year 3 on, retained earnings is right again, and an error found then needs no entry.
slide: far/13.3/turn/3
timeline 0..3 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- year gray 2..3 Year 3
- span row=2 green 1..2 $10,000 too low
- span row=2 gray 2..3 Right again
- span row=1 green 1..2 Found here: an entry
- span row=1 gray 2..3 Found here: no entry
```

<MultipleChoice id="MCQ-FAR-00606">

In Year 3, before closing its books, Polar Co. discovers that it did not record \$50,000 of Year 1 depreciation, although its tax return deducted it correctly, and that it overstated December 31, Year 2, inventory by \$20,000 in both its books and its tax return. The tax rate is 25% in all years. By what amount should Polar reduce its retained earnings at January 1, Year 3, to correct the errors?

- \$22,500
  > This treats the inventory error as an understatement and adds its \$15,000 after-tax effect back. Overstated ending inventory understates cost of goods sold, so it overstated Year 2 income.
- \$37,500
  > This corrects only the depreciation, as if the inventory error had already reversed. It counterbalances only at the end of Year 3, so at January 1, Year 3, retained earnings is still overstated.
- [o] \$52,500
  > The after-tax effects of the missing depreciation (\$50,000 × 75% = \$37,500) and of the overstated Year 2 inventory (\$20,000 × 75% = \$15,000) both overstate retained earnings at January 1, Year 3.
- \$70,000
  > This corrects the two errors before tax. A prior period adjustment is reported net of its tax effect.

Both errors overstated income in earlier years, so retained earnings at January 1, Year 3, is too high. The missing Year 1 depreciation will not reverse until the equipment is disposed of. The overstated Year 2 ending inventory is also Year 3's beginning inventory, so it has not yet counterbalanced: that would happen only when the Year 3 books are closed. Polar reduces opening retained earnings by the after-tax total, \$37,500 + \$15,000 = \$52,500:

```journal
Jan 1, Year 3
Dr. Retained earnings[e] 52,500
Dr. Deferred tax liability[l] 12,500
Dr. Income tax refund receivable[a] 5,000
    Cr. Accumulated depreciation[ca] 50,000
    Cr. Inventory[a] 20,000
```

The \$12,500 corrects the deferred tax liability that the missing book depreciation overstated, and the \$5,000 is the tax Polar overpaid on the overstated Year 2 income, which it recovers by amending its Year 2 return.

```drawing
id: FIG-FAR-01412
# Tax takes back a quarter of each error
text: Bars to compare. Year 1 depreciation left out: $50,000: $37,500 (retained earnings) and $12,500 (deferred tax). Year 2 inventory too high: $20,000: $15,000 (retained earnings) and $5,000 (tax refund).
stack max=50000 Year 1 depreciation left out: $50,000
- green 37500 $37,500 ;; Retained earnings
- gray 12500 $12,500 ;; Deferred tax
stack max=50000 Year 2 inventory too high: $20,000
- green 15000 $15,000 ;; Retained earnings
- gray 5000 $5,000 ;; Tax refund
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00607">

Bear Co. did not accrue \$8,000 of interest owed at December 31, Year 1, but charged it to expense when it paid it in January, Year 2. It discovered the error in March, Year 3, after closing its Year 2 books, and it presents comparative financial statements for Year 2 and Year 3. Ignoring income taxes, what entry, if any, should Bear record in its books to correct the error?

- Debit interest expense and credit interest payable for \$8,000
  > This records the missed accrual now, as if the interest were still owed. Bear paid it in January, Year 2, and Year 3 interest expense has nothing to do with the error.
- Debit retained earnings and credit interest expense for \$8,000
  > This is the entry Bear would have made had it found the error during Year 2, before closing. The Year 2 expense accounts are closed, and the error has already reversed.
- Debit retained earnings and credit interest payable for \$8,000
  > This sets up a liability that no longer exists. The interest was paid in January, Year 2, so nothing is owed.
- [o] Record no entry in the books
  > The error counterbalanced when the Year 2 books were closed: Year 1 income was overstated and Year 2 income understated by the same \$8,000, so retained earnings is correct.

The missed accrual understated Year 1 interest expense, overstating Year 1 income and retained earnings by \$8,000. Charging the January payment to Year 2 expense overstated Year 2 interest expense by the same amount, so once the Year 2 books were closed, retained earnings at December 31, Year 2, was correct, and no account in the books is wrong. Bear records no entry. Because Year 2 is presented for comparison, its statements are still restated: Year 2 interest expense is \$8,000 lower, and retained earnings at January 1, Year 2, is reduced by \$8,000.

```drawing
id: FIG-FAR-01413
# After two years, the books have fixed themselves
text: A table. Interest expense, Year 1: $8,000 too low; Year 2: $8,000 too high. Net income, Year 1: $8,000 too high; Year 2: $8,000 too low. Retained earnings, December 31, Year 1: $8,000 too high; Year 2: Correct.
table | Year 1 | Year 2
- Interest expense | $8,000 too low | $8,000 too high
- Net income | $8,000 too high | $8,000 too low
- (total) Retained earnings, December 31 | $8,000 too high | __Correct__
[phone]
table Off by $8,000 | Year 1 | Year 2
- Interest expense | Too low | Too high
- Net income | Too high | Too low
- (total) Retained earnings | Too high | __Correct__
```

</MultipleChoice>

### Correcting Entries {/* #correcting-entries */}

A **correcting entry** fixes a mistake whenever it is found. If the mistake is discovered in the same period, before the books are closed, the entry simply moves amounts to the right accounts. Polar Co. debited Equipment for a \$5,000 repair that should have been expensed and finds the error before year-end:

```journal
Dr. Repairs expense[x]          5,000
    Cr. Equipment[a]                    5,000
```

Correcting entries are different from **adjusting entries**, which are routine end-of-period entries for accruals and deferrals and are covered in [Adjusting Journal Entries](../foundations/adjusting-journal-entries.md). If a mistake affects a period whose books have already been closed, the income statement accounts for that period no longer exist, so the correction goes through retained earnings as shown above.

<MultipleChoice id="MCQ-FAR-00608">

Before issuing its Year 2 financial statements, Polar Co. discovered the following errors. Polar's Year 2 net income before correcting them was \$400,000. Ignore income taxes.

| Error | Amount |
|---|---:|
| Ending inventory at December 31, Year 1, overstated | \$30,000 |
| Ending inventory at December 31, Year 2, understated | 20,000 |
| Wages earned in the last week of Year 2, not accrued | 15,000 |
| Two-year insurance premium paid July 1, Year 2, all charged to expense | 24,000 |

What amount should Polar report as net income for Year 2?

- \$393,000
  > This subtracts the Year 1 inventory error. The overstated inventory was Year 2's beginning inventory, so it overstated Year 2 cost of goods sold, and correcting it raises Year 2 net income.
- \$435,000
  > This leaves the insurance alone. Only 6 of the 24 months of coverage, \$6,000, belong to Year 2; the other \$18,000 is a prepaid asset.
- [o] \$453,000
  > \$400,000 + \$30,000 (beginning inventory) + \$20,000 (ending inventory) - \$15,000 (wages) + \$18,000 (insurance prepaid at year-end).
- \$459,000
  > This removes the whole \$24,000 premium from expense. Six months of coverage, \$6,000, was used up in Year 2 and is Year 2 expense.

Work out each error's effect on Year 2 income. The overstated December 31, Year 1, inventory is Year 2's beginning inventory, so it overstated Year 2 cost of goods sold by \$30,000; its effect on Year 1 is corrected through opening retained earnings. The understated ending inventory overstated cost of goods sold by another \$20,000. The unrecorded wages understated expense by \$15,000. Of the \$24,000 premium, \$18,000 covers the 18 months after Year 2 and belongs in prepaid insurance. Corrected net income is \$400,000 + \$30,000 + \$20,000 - \$15,000 + \$18,000 = \$453,000.

```drawing
id: FIG-FAR-01414
# Each error's effect on Year 2, one at a time
text: A running total: As reported, $400,000; beginning inventory, plus $30,000; ending inventory, plus $20,000; wages, minus $15,000; insurance, plus $18,000; corrected, $453,000.
bridge h=360 min=350000 $
- (start) As reported | 400000
- Beginning // inventory | +30000
- Ending // inventory | +20000
- Wages | -15000
- Insurance | +18000
- (total) Corrected | 453000
small The columns start at $350,000.
[phone]
table | Amount
- As reported | $400,000
- Beginning inventory | 30,000
- Ending inventory | 20,000
- Wages | (15,000)
- Insurance | 18,000
- (total) Corrected | $453,000
```

</MultipleChoice>

### Correcting an Asset Charged to Expense {/* #correcting-an-asset-charged-to-expense */}

<Picture name="band-saw" />

Charging the cost of a long-lived asset to expense is a common non-counterbalancing error. It overstates expense in the year of purchase and then works in the other direction: every later year misses the depreciation it should have recorded, so the error does not fully reverse until the asset's useful life is over. The correction restores the asset at its cost, records the accumulated depreciation that should exist at the start of the current year, and puts the difference, net of tax, into opening retained earnings. The current year then records its normal depreciation.

When comparative statements are presented, each prior year presented is restated too. The year of purchase gets back the cost it expensed, less its own depreciation, and each later year is charged with the depreciation it missed.

Bear Co. bought a \$60,000 machine on January 1, Year 1, with a five-year life and no salvage value, and charged it to repairs expense. It finds the error in Year 3, before closing its books. Ignoring income taxes, depreciation through Year 2 should have been \$24,000, so retained earnings at January 1, Year 3, is understated by \$60,000 - \$24,000 = \$36,000:

```journal
Jan 1, Year 3
Dr. Machine[a] 60,000
    Cr. Accumulated depreciation[ca] 24,000
    Cr. Retained earnings[e] 36,000
```

Bear then records \$12,000 of depreciation for Year 3. If Bear also presented Year 2, it would restate Year 2 depreciation upward by \$12,000 and increase retained earnings at January 1, Year 2, by \$48,000 (\$60,000 - \$12,000).

```drawing
id: FIG-FAR-00259
# Left alone, the error would take five years to reverse
text: Pairs of columns for five years, the expense that Bear's books would show without a correction beside the depreciation they should show. Year 1 has $60,000 where it should have $12,000. Years 2 to 5 have nothing where each should have $12,000. Both add up to $60,000.
slide: far/13.3/asset/2
columns h=420 $
- (legend) gray On the books, if nobody finds the error
- (legend) green What should be there
- Year 1 | 60 | 12
- Year 2 | 0 | 12
- Year 3 | 0 | 12
- Year 4 | 0 | 12
- Year 5 | 0 | 12
small In thousands of dollars
```

<MultipleChoice id="MCQ-FAR-00609">

On January 1, Year 1, Kodiak Corp. bought equipment for \$90,000, with a six-year life and no salvage value, and charged it to repairs expense. Its tax returns deducted depreciation of \$15,000 a year, the amount its books should have recorded. Kodiak discovered the error in Year 3, before closing its books. The tax rate is 25%. By what amount should Kodiak increase its retained earnings at January 1, Year 3, to correct the error?

- [o] \$45,000
  > The books are short the equipment's \$60,000 carrying amount (\$90,000 less two years of depreciation), and the after-tax effect is \$60,000 × 75%.
- \$56,250
  > This deducts only one year of depreciation (\$75,000 × 75%). By January 1, Year 3, the equipment has been in use for two years.
- \$60,000
  > This is the correction before tax. The books carry a deferred tax asset for the cost the tax return has not yet deducted, and the correction removes it, so retained earnings rises by the after-tax amount.
- \$67,500
  > This restores the full \$90,000 cost, net of tax, and ignores the \$30,000 of depreciation that should have been recorded in Years 1 and 2.

At January 1, Year 3, the equipment should have a carrying amount of \$90,000 - \$30,000 = \$60,000, the same as its tax basis, so the books are short \$60,000 before tax. Having expensed the whole cost, the books treated the \$60,000 the tax return had yet to deduct as a future deduction and carry a \$15,000 deferred tax asset (\$60,000 × 25%), which the correction removes. Retained earnings increases by \$60,000 - \$15,000 = \$45,000:

```journal
Jan 1, Year 3
Dr. Equipment[a] 90,000
    Cr. Accumulated depreciation[ca] 30,000
    Cr. Deferred tax asset[a] 15,000
    Cr. Retained earnings[e] 45,000
```

```drawing
id: FIG-FAR-01415
# Where the equipment's $90,000 goes in the correction
text: A bar. The equipment's $90,000 cost: $30,000 (two years of depreciation), $45,000 (retained earnings) and $15,000 (deferred tax asset).
stack max=90000 The equipment's $90,000 cost
- gray 30000 $30,000 ;; Two years of depreciation
- green 45000 $45,000 ;; Retained earnings
- dark 15000 $15,000 ;; Deferred tax asset
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00610">

On January 1, Year 1, Polar Co. bought a truck for \$40,000, with a five-year useful life and no salvage value, and charged the cost to Year 1 expense. Polar discovered the error in Year 3. It had reported Year 2 net income of \$300,000. Ignore income taxes. What amount should Polar report as net income for Year 2 in its comparative financial statements for Year 2 and Year 3?

- \$284,000
  > This charges Year 2 with two years of missed depreciation. Year 1's depreciation belongs to Year 1, whose effect reaches the comparative statements only through retained earnings at January 1, Year 2.
- [o] \$292,000
  > Year 2 is restated for the \$8,000 of depreciation (\$40,000 ÷ 5) it should have recorded on the truck.
- \$300,000
  > This leaves Year 2 as previously reported and puts the whole correction into opening retained earnings. When Year 2 is presented for comparison, its statements are restated.
- \$332,000
  > This adds the \$40,000 cost back to Year 2 income and deducts Year 2's \$8,000 of depreciation (\$300,000 + \$40,000 - \$8,000). Polar charged the truck to Year 1 expense, so that correction belongs to Year 1 and reaches the comparative statements through opening retained earnings.

Restatement presents each period as if the truck had been capitalized from the start. Year 2 should have recorded \$40,000 ÷ 5 = \$8,000 of depreciation, so restated Year 2 net income is \$300,000 - \$8,000 = \$292,000. Year 1 is not presented, so its effect (\$40,000 of expense removed, less \$8,000 of depreciation) increases retained earnings at January 1, Year 2, by \$32,000.

```drawing
id: FIG-FAR-01416
# Year 2 should have had its share of the truck
text: Columns. Year 1: $40,000 (Expense as recorded), $8,000 (Depreciation it should have had). Year 2: $0 (Expense as recorded), $8,000 (Depreciation it should have had).
columns h=340 $
- (legend) gray Expense as recorded
- (legend) green Depreciation it should have had
- Year 1 | 40000 | 8000
- Year 2 | 0 | 8000
[phone]
table Expense | As recorded | Corrected
- Year 1 | $40,000 | $8,000
- Year 2 | 0 | __8,000__
```

</MultipleChoice>

### Four Errors Traced Through Two Years {/* #four-errors-traced-through-two-years */}

<Picture name="far/13.4/double-count" />

Two questions follow an error from one year into the next: which way did it move each year's income, and what is still wrong on the balance sheet at the end of each year? Polar Co. runs a ski shop. It reported net income of \$100,000 for Year 1 and \$120,000 for Year 2, and its Year 1 books had four errors (ignore income taxes for now):

- **Ending inventory too high.** Some skis were counted twice on December 31, Year 1, for \$10,000.
- **An accrued expense left out.** The shop's workers earned \$6,000 in the last week of Year 1. Polar recorded the wages as an expense when it paid them in January, Year 2.
- **A customer's advance recorded as revenue.** In December, customers paid \$15,000 for ski lessons in January. Polar recorded it all as revenue in Year 1.
- **An asset charged to expense.** On January 1, Year 1, Polar bought a machine that makes snow for its practice hill for \$40,000, with a four-year life and no salvage value, and charged it to repairs expense. Depreciation should have been \$10,000 a year.

| Too high, or (too low) | Net income, Year 1 | Net income, Year 2 | Retained earnings, end of Year 1 | Retained earnings, end of Year 2 |
|---|---:|---:|---:|---:|
| Skis counted twice | \$10,000 | (\$10,000) | \$10,000 | \$0 |
| Wages left out | 6,000 | (6,000) | 6,000 | 0 |
| Lessons paid in advance | 15,000 | (15,000) | 15,000 | 0 |
| Machine in expense | (30,000) | 10,000 | (30,000) | (20,000) |
| **All four** | **\$1,000** | **(\$21,000)** | **\$1,000** | **(\$20,000)** |

Correct net income is \$99,000 for Year 1 and \$141,000 for Year 2. Year 1 looks almost right as reported, but only because the machine hides the other three errors. Its balance sheet is wrong on four lines: inventory is \$10,000 too high, the machine is missing at \$30,000, and wages payable and unearned revenue are \$6,000 and \$15,000 too low.

<Picture name="snow-machine" />

The first three errors fix themselves in Year 2, since the same dollars that were wrong in one direction come back in the other. The machine moves back by only \$10,000 a year. Left alone, retained earnings would be too low by \$30,000 at the end of Year 1, \$20,000 at the end of Year 2, and \$10,000 at the end of Year 3, and right at the end of Year 4.

The skis show how one count reaches two years. At the end of Year 1, it is subtracted from the goods that Polar could sell, so a count that is too high leaves too little in cost of goods sold. On the next day, it is the beginning inventory of Year 2, and it leaves too much:

| | Year 1, recorded | Year 1, correct | Year 2, recorded | Year 2, correct |
|---|---:|---:|---:|---:|
| Beginning inventory | \$40,000 | \$40,000 | \$60,000 | \$50,000 |
| Purchases | 260,000 | 260,000 | 270,000 | 270,000 |
| Ending inventory | (60,000) | (50,000) | (70,000) | (70,000) |
| **Cost of goods sold** | **\$240,000** | **\$250,000** | **\$260,000** | **\$250,000** |

The direction of a counterbalancing error is easy to turn around on an exam. These two groups are mirror images:

| Income too high first, then too low | Income too low first, then too high |
|---|---|
| Ending inventory too high | Ending inventory too low |
| Accrued expense left out | Accrued revenue left out |
| Customer's advance recorded as revenue | Prepaid cost charged to expense |

For inventory, ending inventory and net income are wrong in the same direction, and beginning inventory and net income in opposite directions.

<MultipleChoice id="MCQ-FAR-01539">

In December, Year 1, Bear Co. collected \$36,000 from customers for training that it provided in February, Year 2, and recorded the whole amount as Year 1 revenue. It never corrected the error. Ignoring income taxes, what was the effect on Bear's working capital at December 31, Year 1, and on its Year 2 net income, respectively?

- No effect; understated
  > Cash is right, but the balance sheet is not. Bear owed its customers \$36,000 of training at year-end, a current liability that it did not record.
- [o] Overstated; understated
  > The missing unearned revenue makes current liabilities \$36,000 too low, so working capital is too high. The revenue earned in February is missing from Year 2.
- Overstated; no effect
  > This stops the error at the end of Year 1. Bear earned the \$36,000 in Year 2, whose revenue leaves it out.
- Understated; overstated
  > Both directions are turned around. This is what happens when a prepaid cost is charged to expense: a current asset is missing first, and then a year goes without its expense.

Cash collected before the service is given is unearned revenue, a liability. Bear recorded revenue instead, so Year 1 revenue was \$36,000 too high and current liabilities at December 31, Year 1, were \$36,000 too low, which overstates working capital. Bear earned the \$36,000 in February, Year 2, but had nothing left to record, so Year 2 net income is \$36,000 too low. By the end of Year 2, the two years offset each other in retained earnings.

```drawing
id: FIG-FAR-01417
# The $36,000 was owed until the training was given
text: A timeline. December: Customers pay. December 31: Year 1 ends. February, Year 2: Bear gives the training. A period: Unearned revenue: a liability.
timeline 0..3
- 0 w=380 December ;; Customers pay
- 1 w=380 December 31 ;; Year 1 ends
- 3 w=380 February, Year 2 ;; Bear gives the training
- span green 0..3 Unearned revenue: a liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01540">

Panda Industries made the following errors in its Year 1 books and did not find them until after it had closed its Year 2 books. Panda uses straight-line depreciation. Ignore income taxes.

| Error in Year 1 | Amount |
|---|---:|
| Inventory at December 31 counted too low | \$12,000 |
| December commissions not accrued, but charged to expense when paid in Year 2 | 8,000 |
| Equipment bought January 1, with a five-year life and no salvage value, charged to repairs expense | 60,000 |

By what amount was Panda's retained earnings at December 31, Year 2, understated?

- [o] \$36,000
  > Only the equipment is still wrong. Its carrying amount should be \$60,000 less two years of depreciation at \$12,000, and the books show nothing.
- \$40,000
  > This adds the \$12,000 inventory error and subtracts the \$8,000 of commissions, as if neither had reversed. Both corrected themselves in Year 2.
- \$48,000
  > This is the equipment's effect at the end of Year 1, after one year of depreciation. By the end of Year 2, a second \$12,000 has narrowed the gap.
- \$60,000
  > This restores the equipment's full cost and ignores the \$24,000 of depreciation that Years 1 and 2 should have had.

Sort the errors by whether they reverse within two years. The low inventory count made Year 1 income \$12,000 too low and Year 2 income \$12,000 too high. The missing commissions made Year 1 income \$8,000 too high and Year 2 income \$8,000 too low. Both are gone from retained earnings once Year 2 is closed. The equipment made Year 1 income \$48,000 too low (\$60,000 of expense instead of \$12,000) and Year 2 income \$12,000 too high, so retained earnings at December 31, Year 2, is still \$36,000 too low.

```drawing
id: FIG-FAR-01418
# Two errors reverse, and the equipment stays
text: A table. Inventory, Year 1: -$12,000; Year 2: +$12,000; After two years: $0. Commissions, Year 1: +8,000; Year 2: -8,000; After two years: 0. Equipment, Year 1: -$48,000; Year 2: +$12,000; After two years: -$36,000.
table Effect on income | Year 1 | Year 2 | After two years
- Inventory | -$12,000 | +$12,000 | $0
- Commissions | +8,000 | -8,000 | 0
- (total) Equipment | -$48,000 | +$12,000 | __-$36,000__
[phone]
table Retained earnings | Year 1 | Year 2
- Inventory | -$12,000 | $0
- Commissions | +8,000 | 0
- (total) Equipment | -$48,000 | __-$36,000__
```

</MultipleChoice>

#### The Entry Depends on When the Error Is Found {/* #the-entry-depends-on-when-the-error-is-found */}

**Before Year 1's books are closed,** nothing has reached retained earnings, so each entry corrects Year 1's own accounts: cost of goods sold, wages expense, lesson revenue, and repairs expense. For the skis:

```journal
Year 1, before closing
Dr. Cost of goods sold[x] 10,000
    Cr. Inventory[a] 10,000
```

**In Year 2, before its books are closed,** Year 1's income is already in retained earnings, so the entries go there. The other side sets Year 2 right: assuming a **periodic inventory system**, it takes out the extra beginning inventory (still sitting in `Inventory` until Year 2 closing) along with the wages that belong to Year 1, and puts in the revenue from the lessons given in January. (Under a **perpetual inventory system**, once Year 1's beginning inventory has been sold in Year 2, the credit goes to `Cost of goods sold` instead of `Inventory`.)

```journal
Year 2, before closing
Dr. Retained earnings[e] 10,000
    Cr. Inventory[a] 10,000
```

```journal
Year 2, before closing
Dr. Retained earnings[e] 6,000
    Cr. Wages expense[x] 6,000
```

```journal
Year 2, before closing
Dr. Retained earnings[e] 15,000
    Cr. Lesson revenue[r] 15,000
```

```journal
Year 2, before closing
Dr. Machine[a] 40,000
    Cr. Accumulated depreciation[ca] 10,000
    Cr. Retained earnings[e] 30,000
```

Year 2 then records its own \$10,000 of depreciation.

**In Year 3, after Year 2's books are closed,** the first three errors need no entry. The machine still does, with one more year of depreciation behind it:

```journal
Jan 1, Year 3
Dr. Machine[a] 40,000
    Cr. Accumulated depreciation[ca] 20,000
    Cr. Retained earnings[e] 20,000
```

<Picture name="old-folder" />

Having no entry does not mean that nothing is left to correct. If the errors are material, the statements of Years 1 and 2 are restated wherever they are presented, for the errors that fixed themselves as well.

**With income taxes,** each correction is net of tax. Suppose that the skis were counted twice in the tax return as well, at a rate of 25%. Polar then paid \$2,500 too much tax for Year 1, and an entry made in Year 2 (assuming a periodic inventory system) claims it back:

```journal
Year 2, before closing
Dr. Retained earnings[e] 7,500
Dr. Income tax refund receivable[a] 2,500
    Cr. Inventory[a] 10,000
```

(Under a perpetual inventory system, once the Year 1 beginning inventory has been sold in Year 2, the \$10,000 credit goes to `Cost of goods sold` instead of `Inventory`.)

<MultipleChoice id="MCQ-FAR-01541">

In November, Year 2, before closing its Year 2 books, Bear Co. discovered that it had not accrued \$20,000 of wages for the last week of Year 1, which it charged to wages expense when it paid them in January. Its Year 1 tax return, which it will amend, has the same error. The tax rate is 25%. By what amounts should Bear reduce its retained earnings at January 1, Year 2, and its Year 2 wages expense, respectively?

- \$0; \$0
  > This treats the error as already reversed. It reverses only when the Year 2 books are closed. Until then, retained earnings and Year 2 wages expense are both wrong.
- \$15,000; \$0
  > This corrects Year 1 but leaves the same wages in Year 2 expense, so they would be charged against income twice.
- [o] \$15,000; \$20,000
  > Year 1 income was too high by \$20,000 less \$5,000 of tax that Bear will recover, and the full \$20,000 comes out of Year 2's wages.
- \$20,000; \$20,000
  > This ignores the tax. Bear paid \$5,000 too much for Year 1 and can claim it back, so retained earnings falls by only \$15,000.

Year 1's income is already in retained earnings, so its part of the correction goes there, net of tax. Leaving out the wages overstated Year 1 pretax income by \$20,000, and Bear paid \$20,000 × 25% = \$5,000 too much tax, which it recovers by amending the return. Year 2's books are still open, so the wages come out of Year 2 expense directly, before tax:

```journal
Year 2, before closing
Dr. Retained earnings[e] 15,000
Dr. Income tax refund receivable[a] 5,000
    Cr. Wages expense[x] 20,000
```

```drawing
id: FIG-FAR-01419
# A closed year is fixed after tax, and an open one before
text: Bars to compare. Year 1 is closed: $15,000 (retained earnings) and $5,000 (tax refund). Year 2 is open: $20,000 (wages expense).
stack max=20000 Year 1 is closed
- green 15000 $15,000 ;; Retained earnings
- gray 5000 $5,000 ;; Tax refund
stack max=20000 Year 2 is open
- green 20000 $20,000 ;; Wages expense
```

</MultipleChoice>

#### When a New Error Comes in Each Year {/* #when-a-new-error-comes-in-each-year */}

A method that is applied wrongly makes a new error every year while the last one turns around. A year's income is then off by the **change** in the error. Suppose that Polar's inventory is \$10,000 too high at the end of Year 1 and \$4,000 too high at the end of Year 2. Year 2's net income is \$4,000 - \$10,000 = \$6,000 too low, and its ending retained earnings is \$4,000 too high, the error still in inventory at that date.

<Picture name="sale-coat" />

Stein Mart, a discount clothing chain, shows the pattern quarter by quarter. When it cut a price for good, it should have lowered the inventory at once, but for some markdowns it waited until the item sold, so its inventory was too high in between. For the four quarters of fiscal 2011, the SEC found that this error made its pretax income too high by \$3,051,000, too low by \$1,904,000, too high by \$975,000, and too low by \$2,817,000. The whole year was too low by only \$696,000. Stein Mart restated in 2013, and settled with the SEC in 2015 without admitting or denying the findings ([SEC order](https://www.sec.gov/litigation/admin/2015/34-75958.pdf)).

```drawing
id: FIG-FAR-00260
# Stein Mart's pretax income, off in every quarter
text: What the SEC found for the quarters of Stein Mart's fiscal 2011. Pretax income was $3,051,000 too high in the first quarter, $1,904,000 too low in the second, $975,000 too high in the third, and $2,817,000 too low in the fourth. For the whole year, it was $696,000 too low.
slide: far/13.4/mart/3
svg h=430
<line x1="960" x2="960" y1="8" y2="330" stroke="var(--quiet)" stroke-width="2" />
<text x="0" y="46">First quarter</text><bar x="972" y="10" width="275" height="50" class="green" /><text x="1268" y="46">$3,051,000 too high</text>
<text x="0" y="128">Second quarter</text><bar x="777" y="92" width="171" height="50" class="gray" /><text x="756" y="128" text-anchor="end">$1,904,000 too low</text>
<text x="0" y="210">Third quarter</text><bar x="972" y="174" width="88" height="50" class="green" /><text x="1081" y="210">$975,000 too high</text>
<text x="0" y="292">Fourth quarter</text><bar x="695" y="256" width="253" height="50" class="gray" /><text x="674" y="292" text-anchor="end">$2,817,000 too low</text>
<text x="0" y="400" font-weight="500">The whole year</text><text x="674" y="400" text-anchor="end">$696,000 too low</text>
small SEC order, September 22, 2015
[phone]
svg h=640
<line x1="410" x2="410" y1="8" y2="516" stroke="var(--quiet)" stroke-width="2" />
<text x="0" y="40">First quarter</text><bar x="422" y="60" width="275" height="46" class="green" /><text x="820" y="40" text-anchor="end">$3,051,000 too high</text>
<text x="0" y="170">Second quarter</text><bar x="227" y="190" width="171" height="46" class="gray" /><text x="820" y="170" text-anchor="end">$1,904,000 too low</text>
<text x="0" y="300">Third quarter</text><bar x="422" y="320" width="88" height="46" class="green" /><text x="820" y="300" text-anchor="end">$975,000 too high</text>
<text x="0" y="430">Fourth quarter</text><bar x="145" y="450" width="253" height="46" class="gray" /><text x="820" y="430" text-anchor="end">$2,817,000 too low</text>
<text x="0" y="590" font-weight="500">The whole year</text><text x="820" y="590" text-anchor="end">$696,000 too low</text>
small SEC order, September 22, 2015
```

Two years can also move in opposite directions by a lot. Tandy Leather, which sells leather and tools for leathercraft, corrected its inventory and other errors in 2021. Its net income for 2017 went from \$4.45 million to \$2.48 million, and for 2018 from \$1.96 million to \$4.40 million ([SEC order](https://www.sec.gov/litigation/admin/2021/34-92455.pdf), which it settled without admitting or denying the findings). The two years together changed much less, from about \$6.4 million to \$6.9 million. A reader who compared the two years as first reported saw income fall by more than half, when it had risen.

<MultipleChoice id="MCQ-FAR-01542">

Grizzly Inc. never accrues the wages that its employees have earned but not been paid at year-end. It charges them to expense when it pays them in January. The unrecorded wages were \$14,000 at the end of Year 1, \$22,000 at the end of Year 2, and \$17,000 at the end of Year 3. Grizzly reported Year 3 net income of \$300,000. Ignoring income taxes, what is its correct Year 3 net income?

- \$283,000
  > This subtracts the wages left out at the end of Year 3 but leaves Year 2's \$22,000 in Year 3 expense, where it does not belong.
- \$295,000
  > This has the right \$5,000 in the wrong direction. Year 3 was charged with \$22,000 of old wages and missed only \$17,000 of its own, so its income was too low.
- [o] \$305,000
  > Year 3 expense includes \$22,000 that belongs to Year 2 and leaves out \$17,000 of its own, so it is \$5,000 too high and income is \$5,000 too low.
- \$322,000
  > This removes Year 2's wages from Year 3 expense but does not add the \$17,000 that employees had earned by the end of Year 3.

Each year-end brings a new error while the last one reverses, so a year's income is off by the change in the error. In Year 3, the wages paid in January overstate expense by \$22,000, and the wages left out in December understate it by \$17,000. Correct net income is \$300,000 + \$22,000 - \$17,000 = \$305,000. The \$14,000 at the end of Year 1 affected only Years 1 and 2. Retained earnings at December 31, Year 3, is off by the \$17,000 that is still missing from liabilities.

```drawing
id: FIG-FAR-01420
# Each year pays for the wages of the year before
text: A timeline. $22,000 left out: Charged to Year 3 by mistake. $17,000 left out: Should be in Year 3. Year 3: $300,000 + $22,000 - $17,000 = $305,000.
timeline 0..3 pad=0
- year gray 0..1 Year 2
- year green 1..2 Year 3
- year gray 2..3 Year 4
- 1 w=480 $22,000 left out ;; Charged to Year 3 by mistake
- 2 w=480 $17,000 left out ;; Should be in Year 3
small Year 3: $300,000 + $22,000 - $17,000 = $305,000.
```

</MultipleChoice>

---

## Disclosures {/* #disclosures */}

Each type of change carries its own disclosures:

| Type | Key Disclosures |
|---|---|
| Change in principle | Nature of and reason for the change, including why the new principle is preferable; the method of applying it; the effect on income from continuing operations, net income, other affected line items, and per-share amounts for each period presented; the cumulative effect on retained earnings at the beginning of the earliest period presented |
| Change in estimate | Effect on income from continuing operations, net income, and per-share amounts for the current period, when the change affects several future periods or is material |
| Change in estimate effected by a change in principle | The change-in-estimate disclosures, plus the nature of and reason for the change, including why the new method is preferable |
| Change in reporting entity | Nature of and reason for the change; the effect on income from continuing operations, net income, other comprehensive income, and per-share amounts for each period presented |
| Error correction | That previously issued statements have been restated and the nature of the error; the effect on each line item and per-share amount for each prior period presented; the cumulative effect on retained earnings at the beginning of the earliest period presented |

<MultipleChoice id="MCQ-FAR-00611">

Panda Industries made each of the following changes in Year 2. For which of them must Panda disclose why the new method is preferable?

- [o] A switch from accelerated to straight-line depreciation
  > A change in depreciation method is a change in estimate effected by a change in principle. It is applied prospectively, but because it is also a change in principle, Panda must explain why the new method is preferable.
- A change in the estimated useful lives of its delivery trucks
  > A change in estimate reflects new information and needs no preferability justification. Panda discloses its effect on income if it affects several future periods or is material.
- A change in its warranty cost estimate based on recent claims
  > Revising an estimate for new experience is a change in estimate, which needs no preferability justification.
- A correction of depreciation omitted from its Year 1 statements
  > An error correction restates the prior periods and discloses the nature of the error. There is no new method to justify.

Preferability is the test for a voluntary change in accounting principle, so the disclosure of why the new principle is preferable goes with every change in principle, including one effected through a change in estimate. A change in depreciation method is that hybrid: Panda applies it prospectively and discloses its effect on income, as for a change in estimate, and also discloses the nature of and reason for the change, including why the new method is preferable. Pure changes in estimate and error corrections have no new method to justify.

</MultipleChoice>

### The Note for a Change in Principle {/* #the-note-for-a-change-in-principle */}

The note in the year of the change has three parts: what changed and why the new principle is preferable, the effect on each line that it touched, and the cumulative effect on opening retained earnings. For Kodiak Corp., which [changed from LIFO to FIFO](#a-worked-change-from-lifo-to-fifo) on January 1, Year 4, and has 100,000 shares outstanding, the income statement lines of the second part look like this:

```statement
Kodiak Corp.
Note 2: Effect of the Change from LIFO to FIFO
Increase (Decrease)

| Year 4 | Year 3 | Year 2
Cost of goods sold | $(60,000) | $20,000 | $(40,000)
Income tax expense | 15,000 | (5,000) | 10,000
Net income | 45,000 | (15,000) | 30,000
Basic earnings per share | 0.45 | (0.15) | 0.30
```

<Picture name="two-tallies" />

The first column is the one that people forget. Kodiak reports Year 4 on FIFO, but the note gives the effect of the change on the current period too, so Kodiak has to work out what Year 4 would have been on LIFO, one last time. At December 31, Year 4, its inventory is \$510,000 on FIFO and would have been \$350,000 on LIFO. That difference of \$160,000 is \$60,000 more than a year earlier. So Year 4's net income is \$210,000, and it would have been \$165,000 on LIFO.

The second part covers the balance sheet lines as well, at the end of each year. At December 31, Year 4, for example, the change makes inventory \$160,000 higher and retained earnings \$120,000 higher (\$160,000 × 75%).

The note then says that retained earnings at January 1, Year 2, the beginning of the earliest period presented, increased by \$60,000. Three more points:

- The statements of later years need not repeat these disclosures.
- If the change has no material effect this year but is reasonably certain to have one later, the nature of the change and the reason for it are still disclosed.
- A company that files with the Securities and Exchange Commission (SEC) and changes a principle by choice generally also files a letter from its auditor that says whether the new principle is preferable. A change that a new FASB standard requires needs no letter.

<MultipleChoice id="MCQ-FAR-01543">

On January 1, Year 4, Grizzly Inc. changed from LIFO to FIFO. FIFO inventory was higher than LIFO inventory would have been by \$70,000 at December 31, Year 3, and by \$110,000 at December 31, Year 4. Grizzly reported Year 4 net income of \$400,000 on FIFO, and its tax rate is 25%. What increase in Year 4 net income, if any, should Grizzly disclose in its notes as the effect of the change?

- \$0
  > This assumes that the change affects only earlier years, since Year 4 was reported on FIFO from the start. The note gives the effect on the current period too, compared with what LIFO would have shown.
- [o] \$30,000
  > The difference grew by \$40,000 during Year 4, so cost of goods sold is \$40,000 lower than it would have been on LIFO, and net income is \$40,000 × 75% higher.
- \$40,000
  > This is the effect on pretax income. The effect on net income is after the \$10,000 of tax.
- \$82,500
  > This is the whole \$110,000 difference, net of tax. It is the effect on retained earnings at December 31, Year 4, which includes the years before Year 4.

In the year of a change in principle, the notes give its effect on net income for the current period as well as for each earlier period presented. So Grizzly works out Year 4 on LIFO one last time. A year's effect is the change in the inventory difference during the year: \$110,000 - \$70,000 = \$40,000 less cost of goods sold, or \$40,000 × (1 - 0.25) = \$30,000 more net income. On LIFO, Year 4 net income would have been \$370,000.

```drawing
id: FIG-FAR-01421
# Year 4's part is the growth in the difference
text: Bars to compare. FIFO over LIFO at December 31, Year 3: $70,000. FIFO over LIFO at December 31, Year 4: $70,000 (earlier years) and $40,000 (Year 4, before tax). Less tax at 25%, Year 4's part is $30,000.
stack max=110000 FIFO over LIFO at December 31, Year 3
- gray 70000 $70,000
stack max=110000 FIFO over LIFO at December 31, Year 4
- gray 70000 $70,000 ;; Earlier years
- green 40000 $40,000 ;; Year 4, before tax
small Less tax at 25%, Year 4's part is $30,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01544">

In Year 2, Panda Industries voluntarily changed an accounting principle. The change had no material effect on its Year 2 or earlier financial statements, but it is reasonably certain to have a material effect on later ones. What, if anything, should Panda disclose about the change in its Year 2 financial statements?

- [o] The nature of the change and the reason for making it
  > A change that is reasonably certain to matter later is described in the year it is made, even though it has no material effect yet.
- Nothing until the first year in which its effect is material
  > This would leave readers to find a new principle at work in a later year with no notice of when or why it was adopted. The description belongs in the statements for the year of the change.
- An estimate of its effect on net income in each later year
  > The notes report the effect on the periods presented, not a forecast. For later years, it is enough that a material effect is reasonably certain.
- Its effect on each line of its Year 1 and Year 2 statements
  > The amounts are for a change with a material effect on the periods presented. This change has none in Year 1 or Year 2.

The notes for a change in principle normally describe the change, justify it, and give its effect on each period presented. When the effect is not material in the year of the change, there are no amounts worth giving. But if a material effect later is reasonably certain, the nature of the change and the reason for it, including why the new principle is preferable, are still disclosed in the statements for the year of the change.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00612">

On January 1, Year 1, Kodiak Corp. bought a machine for \$300,000, with an eight-year useful life and a \$12,000 salvage value, and depreciated it by the sum-of-the-years'-digits method. On January 1, Year 3, Kodiak switched to the straight-line method, which it judged preferable, and revised the machine's total useful life to six years. The salvage value estimate did not change. What amount should Kodiak report as depreciation expense for Year 3?

- \$28,000
  > This spreads the remaining depreciable amount over six years, which is the remaining life under the old eight-year estimate and also the revised total life. Two of the six revised years have passed, so four remain.
- [o] \$42,000
  > After two years of sum-of-the-years'-digits depreciation, book value is \$180,000. Less the \$12,000 salvage value, \$168,000 is spread over the four remaining years.
- \$45,000
  > This spreads the \$180,000 book value over the four remaining years but ignores the \$12,000 salvage value, which is never depreciated.
- \$48,000
  > This is straight-line depreciation over six years from the date of purchase, as if the change were applied retrospectively. Both changes are applied prospectively, to the remaining book value.

The change in method is a change in estimate effected by a change in principle, and the new useful life is a change in estimate, so both are applied prospectively. The sum of the years' digits for eight years is 36, so depreciation was \$288,000 × 8/36 = \$64,000 in Year 1 and \$288,000 × 7/36 = \$56,000 in Year 2, leaving a book value of \$180,000. Year 3 depreciation is (\$180,000 - \$12,000) ÷ (6 - 2) = \$42,000.

```drawing
id: FIG-FAR-01422
# The last $168,000 is spread over the four years left
text: Columns. Year 1: $64,000. Year 2: $56,000. Year 3: $42,000. Year 4: $42,000. Year 5: $42,000. Year 6: $42,000.
columns h=360 $
- gray Year 1 | 64000
- gray Year 2 | 56000
- green Year 3 | 42000
- green Year 4 | 42000
- green Year 5 | 42000
- green Year 6 | 42000
[phone]
table Depreciation | Amount
- Year 1, at 8/36 | $64,000
- Year 2, at 7/36 | 56,000
- Years 3 to 6, each year | __42,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00613">

On January 1, Year 3, Grizzly Inc. changed from weighted-average to FIFO, under which inventory would have been \$40,000 higher at December 31, Year 1, and \$55,000 higher at December 31, Year 2. It had reported Year 2 net income of \$500,000. Its tax rate is 25%, and its profit-sharing plan pays employees 5% of reported pretax income. What amount should Grizzly report as Year 2 net income in its Year 2 and Year 3 comparative statements?

- [o] \$511,250
  > Year 2 income rises by the after-tax growth in the inventory difference during Year 2: (\$55,000 - \$40,000) × 75% = \$11,250.
- \$515,000
  > This restates Year 2 for the \$15,000 before tax. A retrospective restatement includes the related tax effect.
- \$530,000
  > This adds the \$30,000 after-tax effect on the years before Year 2. That effect adjusts retained earnings at January 1, Year 2, not Year 2 income.
- \$541,250
  > This adds the after-tax difference at December 31, Year 2, which is the cumulative effect of every year through Year 2. Year 2's own effect is only the \$15,000 by which the difference grew during the year.

A change in principle is applied retrospectively, so Year 2 is restated as if FIFO had always been used. Higher FIFO ending inventory lowers Year 2 cost of goods sold by \$55,000, and higher FIFO beginning inventory raises it by \$40,000, so Year 2 pretax income rises by \$15,000 and net income by \$11,250, to \$511,250. The profit-sharing payments are an indirect effect of the change: they are not restated, and any effect on them is recognized in Year 3, the period of change.

```drawing
id: FIG-FAR-01423
# Year 2 gets only the change in the difference
text: A running total: On average cost, $500,000; ending inventory, plus $55,000; beginning inventory, minus $40,000; tax at 25%, minus $3,750; on FIFO, $511,250.
bridge h=360 min=450000 $
- (start) On average // cost | 500000
- Ending // inventory | +55000
- Beginning // inventory | -40000
- Tax at 25% | -3750
- (total) On FIFO | 511250
small The columns start at $450,000.
[phone]
table | Amount
- On average cost | $500,000
- Ending inventory | 55,000
- Beginning inventory | (40,000)
- Tax at 25% | (3,750)
- (total) On FIFO | $511,250
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00614">

Bear Co. made each of the following accounting changes in Year 2. Which of them should Bear apply prospectively, without adjusting any prior period?

- Switching from FIFO to the weighted-average method for all of its inventory
  > A change between inventory methods, other than a change to LIFO, is a change in accounting principle, applied retrospectively.
- Presenting consolidated statements in place of individual statements
  > This is a change in reporting entity. All periods presented are restated as if the new group had always been reported.
- Correcting depreciation that it omitted from its Year 1 statements
  > An error in previously issued statements is corrected by restatement, with a prior period adjustment to retained earnings.
- [o] Adopting the equity method after its stake in an investee rose to 25%
  > Gaining significant influence through more ownership is not a change in reporting entity. The equity method applies from the date the investment qualifies, with no restatement.

Changes in principle, changes in reporting entity, and error corrections all reach back into prior periods. Adopting the equity method because ownership increased is none of these: the entity being reported on is the same, and nothing earlier was wrong. Bear applies the equity method prospectively, from the date its investment qualifies.

```drawing
id: FIG-FAR-01424
# The equity method starts when the stake qualifies
text: A timeline. Stake reaches 25%. A period: A new principle or entity, or an error. A period: The equity method.
timeline 0..2 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- 1.4 w=520 Stake reaches 25%
- span gray 0..2 A new principle or entity, or an error
- span green row=2 1.4..2 The equity method
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00615">

Panda Industries kept its books on the cash basis through Year 2 and adopted the accrual basis in Year 3 to comply with GAAP. At December 31, Year 2, it had \$45,000 of cash and, not recorded in its books, \$60,000 of accounts receivable, \$25,000 of accrued wages, and \$5,000 of prepaid insurance. Ignore income taxes. By what amount should Panda increase its retained earnings at January 1, Year 3?

- \$0
  > This applies the accrual basis prospectively, as if it were a change in estimate. A change from a basis that is not GAAP to GAAP is an error correction, which adjusts opening retained earnings.
- \$30,000
  > This treats the prepaid insurance as a liability. Insurance paid for future coverage is an asset under the accrual basis, so it increases retained earnings.
- \$35,000
  > This leaves out the \$5,000 of prepaid insurance. Under the cash basis, the premium was expensed when paid, and the unexpired part is an asset under the accrual basis.
- [o] \$40,000
  > The receivables and prepaid insurance add \$65,000 of assets, and the accrued wages add \$25,000 of liabilities, so opening retained earnings rises by \$40,000.

Moving from the cash basis to GAAP is an error correction, not a change in accounting principle, because the cash basis is not GAAP. Panda records the accruals and deferrals its books left out and adjusts retained earnings at January 1, Year 3: \$60,000 + \$5,000 - \$25,000 = \$40,000. Cash is the same under both bases, so it needs no adjustment.

```journal
Jan 1, Year 3
Dr. Accounts receivable[a] 60,000
Dr. Prepaid insurance[a] 5,000
    Cr. Wages payable[l] 25,000
    Cr. Retained earnings[e] 40,000
```

```drawing
id: FIG-FAR-01425
# What the cash basis left out of the books
text: A running total: Accounts receivable, $60,000; prepaid insurance, plus $5,000; accrued wages, minus $25,000; retained earnings, $40,000.
bridge h=360 $
- (start) Accounts // receivable | 60000
- Prepaid // insurance | +5000
- Accrued // wages | -25000
- (total) Retained // earnings | 40000
[phone]
table | Amount
- Accounts receivable | $60,000
- Prepaid insurance | 5,000
- Accrued wages | (25,000)
- (total) Retained earnings | $40,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00616">

On December 1, Year 1, Bear Co. paid \$24,000 for a year of warehouse rent beginning that day, charged it all to Year 1 rent expense, and never corrected the error. Ignoring income taxes, what is the effect on Bear's Year 2 net income and on its retained earnings at December 31, Year 2, respectively?

- Understated; understated
  > This describes Year 1, when expense was \$22,000 too high and retained earnings too low. The question asks about Year 2, when the error reverses.
- Understated; no effect
  > The direction for Year 2 is backward. Year 2 received the warehouse's use through November without bearing its rent, so its expense is too low and its income too high.
- [o] Overstated; no effect
  > Year 2 bears none of the \$22,000 of rent that belongs to it, so its income is overstated, and that exactly offsets the Year 1 understatement in retained earnings.
- Overstated; overstated
  > Year 2 income is overstated, but retained earnings is not. The \$22,000 understatement of Year 1 income and the \$22,000 overstatement of Year 2 income cancel by the end of Year 2.

Only \$2,000 of the rent, for December, belongs to Year 1, so Year 1 expense was overstated by \$22,000, understating Year 1 net income and retained earnings. The other \$22,000 belongs to Year 2, which recorded none of it, so Year 2 net income is overstated by \$22,000. The two effects counterbalance, and retained earnings at December 31, Year 2, is correct.

```drawing
id: FIG-FAR-01426
# Eleven of the twelve months belong to Year 2
text: A timeline. December 1: Pays $24,000. December 31: $2,000 is Year 1's. November 30. A period: . A period: Year 2: $22,000 that it never recorded.
timeline 0..12
- 0 w=340 December 1 ;; Pays $24,000
- 1 ^ w=420 December 31 ;; $2,000 is Year 1's
- 12 w=340 November 30
- span gray 0..1
- span green 1..12 Year 2: $22,000 that it never recorded
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00617">

In Year 2, Grizzly Inc. revised the estimated useful lives of its production machinery, a change that will affect depreciation for several years. Which of the following must Grizzly disclose about the change in its Year 2 financial statements?

- [o] Its effect on Year 2 income from continuing operations, net income, and EPS
  > A change in estimate that affects several future periods requires disclosure of its effect on income from continuing operations, net income, and per-share amounts for the current period.
- Why the revised useful lives are preferable to the estimates they replace
  > Preferability is the test for a change in accounting principle. A change in estimate reflects new information and needs no such justification.
- Depreciation and net income restated for each prior year presented
  > A change in estimate is applied prospectively, so no prior period is restated.
- The cumulative effect of the revision on retained earnings at January 1, Year 2
  > A prospective change leaves opening retained earnings alone. Only retrospective changes report a cumulative effect at the beginning of the earliest period presented.

A change in estimate is applied in the current and future periods, with no restatement and no cumulative-effect adjustment. When it affects several future periods, as a change in useful lives does, the entity discloses its effect on income from continuing operations, net income, and per-share amounts for the current period. Preferability disclosures belong to changes in principle, including a change in depreciation method.

</MultipleChoice>
