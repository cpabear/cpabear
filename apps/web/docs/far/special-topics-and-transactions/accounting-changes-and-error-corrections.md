---
uid: far-accounting-changes-and-error-corrections
description: "Changes in estimate, principle, and entity, and error corrections: prospective, retrospective, or restated. Free FAR chapter with practice questions."
---

# Accounting Changes and Error Corrections

Financial statements are useful for comparison only if a company applies the same methods period after period. Sometimes, though, something has to change: new information makes an estimate out of date, management adopts a better accounting method, a new standard takes effect, or someone discovers that last year's statements were simply wrong. Accounting Standards Codification (ASC) 250 sorts these situations into four types and prescribes a treatment for each. On the exam you will classify the change, decide whether it is applied prospectively or retrospectively, compute the adjustment, and work out its effect on the statements and notes. This chapter takes the four types in turn, then shows how errors are found and corrected.

## The Four Types at a Glance {/* #the-four-types-at-a-glance */}

| Type | Example | Treatment | Restate Prior Periods? |
| ---- | ------- | --------- | ---------------------- |
| Change in estimate | Revising an asset's useful life | Prospective | No |
| Change in estimate effected by a change in principle | Switching from double-declining balance to straight-line depreciation | Prospective | No |
| Change in principle | Switching from FIFO to weighted-average inventory | Retrospective | Yes |
| Change in reporting entity | Presenting consolidated statements instead of individual company statements | Retrospective | Yes |
| Error correction | Discovering that last year's depreciation was never recorded | Restatement (prior period adjustment) | Yes |

The pattern is worth remembering. Changes in estimate are a normal part of accounting, so they affect only the current and future periods. Changes in principle and reporting entity are applied retrospectively so that all periods presented are comparable. Errors are corrected retrospectively because the earlier statements were wrong.

```drawing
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

<Logos of="amazon" />

Amazon has changed one estimate in both directions. From January 1, 2024, it said that its servers would last six years instead of five, which raised its net income for 2024 by about \$2.5 billion ([Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/R10.htm)). From January 1, 2025, it went back to five years for some of its servers and networking equipment, because technology was moving faster, above all in artificial intelligence. That lowered its net income for 2025 by about \$1.0 billion ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/R10.htm)). Neither time did it change an earlier year.

A **change in depreciation method** (for example, from double-declining balance to straight-line) is a special case. It is a change in principle, but the reason for it is a new view of how the asset's benefits are consumed, which is an estimate. ASC 250 calls it a **change in estimate effected by a change in principle** and applies it **prospectively**, just like a change in estimate: the remaining book value is depreciated under the new method over the remaining life. Because it is also a change in principle, the new method must be preferable.

Panda Industries bought a machine for \$100,000 (5-year life, no salvage value) and depreciated it by double-declining balance, at 40% a year. After 2 years, depreciation of \$40,000 and \$24,000 leaves a book value of \$36,000. Panda then switches to straight-line. Nothing is restated; the \$36,000 is spread over the 3 remaining years, so depreciation is \$12,000 a year from Year 3 on.

```drawing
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

</MultipleChoice>

### Change in Estimate or Error? {/* #change-in-estimate-or-error */}

Estimates often settle at amounts different from what was recorded. A lawsuit accrued at \$300,000 settles for \$380,000; a warranty liability turns out too high once the claims come in. If the original amount was a good-faith estimate based on the information available when the statements were prepared, the difference is a change in estimate. It goes into income in the period the new information arrives, and the earlier statements are not restated.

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00600">

Kodiak Corp. made each of the following revisions in Year 2. Which should Kodiak correct by restating its Year 1 financial statements?

- Increasing the warranty liability because claims ran above past experience
  > Claims experience is new information, so revising the warranty estimate is a change in estimate, applied in Year 2 and later.
- Reducing the allowance after a customer paid a balance thought uncollectible
  > The collection is a later event that shows the old estimate was too high. Revising an estimate for new information is a change in estimate.
- Shortening a machine's useful life after a new engineering study
  > The engineering study is new information, so the shorter life is a change in estimate, applied prospectively.
- [o] Adding inventory in a warehouse that last year's physical count overlooked
  > The goods were on hand at the end of Year 1 and should have been counted. Overlooking facts that existed when the statements were prepared is an error.

A change in estimate comes from new information, more experience, or later events, and it is applied in the current and future periods. An error comes from mistakes or from the oversight or misuse of facts that existed when the statements were prepared, and it is corrected by restating the prior period. The overlooked warehouse held goods at the end of Year 1, so the Year 1 statements were wrong when they were prepared. The other three revisions respond to information that arrived later.

</MultipleChoice>

---

## Changes in Accounting Principle {/* #changes-in-accounting-principle */}

A **change in principle** occurs when an entity switches from one generally accepted accounting principle to another, such as from first-in, first-out (FIFO) to weighted-average inventory. A company may change voluntarily only if the new principle is **preferable**. A change required by a new Financial Accounting Standards Board (FASB) standard follows the transition method in that standard.

Changes in principle are applied **retrospectively**, as if the new principle had always been used:

1. Restate the prior-period financial statements that are presented.
2. Adjust the **beginning balance of retained earnings** for the earliest period presented for the cumulative effect on earlier periods, net of tax.
3. Disclose the nature of and reason for the change, including why the new principle is preferable.

If determining the effect on prior periods is impracticable, the new principle is applied as of the earliest date that is practicable.

Polar Co. changes from FIFO to weighted-average on January 1, Year 3. The cumulative effect on prior years is a \$25,000 decrease in inventory and retained earnings. (Ignore income taxes in this example.)

```journal
Dr. Retained earnings[e]       25,000
    Cr. Inventory[a]                   25,000
```

If Year 1 and Year 2 financial statements are presented for comparison, they are restated using weighted-average.

The part of the \$25,000 that built up before Year 1 goes to retained earnings at January 1, Year 1, the beginning of the earliest period presented. The rest is in the restated income of Years 1 and 2.

```drawing
# The change in Year 3 reaches back to the first year presented
text: A timeline. Polar changes its method on January 1, Year 3. Years 1 and 2, which it presents for comparison, are restated. The effect on all the years before them is one adjustment to retained earnings at January 1, Year 1.
slide: far/13.1/principle/4
timeline 0..4 pad=0
- year gray 0..1 Before Year 1
- year green 1..2 Year 1
- year green 2..3 Year 2
- year gray 3..4 Year 3
- 1 w=560 January 1, Year 1 ;; Retained earnings adjusted // for all earlier years
- 3 w=420 January 1, Year 3 ;; Polar changes // its method
- span green 1..3 Restated using weighted-average
[phone]
timeline 0..4 pad=0
- year gray 0..1 Before Year 1
- span gray 0..1 One adjustment to retained earnings at January 1, Year 1
- year green 1..2 Year 1
- year green 2..3 Year 2
- span green 1..3 Restated using weighted-average
- year gray 3..4 Year 3
- span gray 3..4 Polar changes its method on January 1
```

<Logos of="whirlpool" />

Whirlpool made this kind of change on January 1, 2021, when it moved its U.S. inventories from LIFO to FIFO and adjusted the earlier years that it presented. Net earnings for 2020, first reported as \$1,081 million, became \$1,075 million, and those for 2019 went from \$1,184 million to \$1,168 million ([Form 8-K of April 2021](https://www.sec.gov/Archives/edgar/data/106640/000010664021000070/whr-20210422_d2.htm)). It also had to say why FIFO was preferable. One of its reasons was that FIFO "provides better comparability with our peers" ([Form 10-Q for the first quarter of 2021](https://www.sec.gov/Archives/edgar/data/106640/000010664021000067/whr-20210331.htm)).

:::warning[Exception: Change to LIFO]

A change **to** LIFO from another method is not applied retrospectively, because LIFO layers for earlier years usually cannot be reconstructed. The beginning inventory in the year of change becomes the **first LIFO layer**, and no cumulative adjustment is made.

:::

**Indirect effects** of a change in principle, such as a change in profit-sharing or royalty payments based on reported income, are recognized in the period of change. They are **not** included in the retrospective restatement.

<MultipleChoice id="MCQ-FAR-00601">

During Year 2, Panda Industries made each of the following changes. Which should Panda apply retrospectively?

- A change from double-declining-balance to straight-line depreciation
  > A change in depreciation method is a change in estimate effected by a change in principle, so it is applied prospectively to the remaining book value.
- A change in the estimated useful life of its delivery trucks
  > A revised estimate reflects new information, not an error, so it is applied prospectively, in the current and future periods.
- A change from FIFO to LIFO for its inventory
  > A change to LIFO is the exception to retrospective application: earlier LIFO layers usually cannot be reconstructed, so the beginning inventory of the year of change becomes the first LIFO layer.
- [o] A change from LIFO to FIFO for its inventory
  > A change from LIFO to another method is an ordinary change in accounting principle, applied retrospectively: the periods presented are restated, and the cumulative effect on earlier years adjusts beginning retained earnings.

Changes in accounting principle are applied retrospectively, as if the new principle had always been used, so that all periods presented are comparable. Changes in estimate, including a change in depreciation method, are applied prospectively. A change to LIFO is the one exception among these inventory changes: it starts from the beginning inventory of the year of change. A change away from LIFO has no such problem, because FIFO costs for earlier years can be determined, so it follows the general rule.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00602">

On January 1, Year 3, Polar Co. changed its inventory method from FIFO to weighted-average. Its Year 3 financial statements present Year 2 and Year 3 for comparison. Inventory under weighted-average would have been \$18,000 lower than under FIFO at December 31, Year 1, and \$25,000 lower at December 31, Year 2. Retained earnings at January 1, Year 2, as previously reported was \$600,000, and the tax rate is 20%. What amount should Polar report as the cumulative effect of the change on retained earnings at the beginning of the earliest period presented?

- \$5,600
  > This is the after-tax effect on Year 2 income alone (\$7,000 × 80%). That effect is shown by restating the Year 2 statements; the adjustment to opening retained earnings covers the years before Year 2.
- [o] \$14,400
  > The earliest period presented is Year 2, and by January 1, Year 2, the change had reduced cumulative income by \$18,000 before tax, or \$14,400 after tax.
- \$18,000
  > This is the cumulative effect before tax. The adjustment to opening retained earnings is reported net of tax.
- \$20,000
  > This uses the difference at December 31, Year 2, which is the cumulative effect at the beginning of Year 3. Because Year 2 is presented, the adjustment is made at the beginning of Year 2.

A change in principle is applied retrospectively: the Year 2 statements are restated as if weighted-average had always been used, and the beginning retained earnings of the earliest period presented, January 1, Year 2, absorbs the effect on all earlier years. That effect is the \$18,000 inventory difference at December 31, Year 1, net of tax: \$18,000 × (1 - 0.20) = \$14,400. Restated retained earnings at January 1, Year 2, is \$600,000 - \$14,400 = \$585,600. The further \$7,000 difference that arose in Year 2 appears in restated Year 2 cost of goods sold.

</MultipleChoice>

### When Retrospective Application Is Impracticable {/* #when-retrospective-application-is-impracticable */}

Retrospective application is required unless it is **impracticable**, and ASC 250 allows that conclusion in only three situations: the entity cannot apply the new principle after making every reasonable effort to do so; applying it would require assumptions about management's intent in a prior period that cannot be independently substantiated; or it would require significant estimates of prior-period amounts, and information about conditions that existed then cannot be objectively separated from information that became available later. Cost or inconvenience alone is not enough.

When retrospective application is impracticable, the change goes back as far as it can. If the cumulative effect on all prior periods can be determined, but not the effects on each prior period presented, the new principle is applied to the carrying amounts of assets and liabilities at the beginning of the earliest period for which that is practicable, which may be the current year, with the offset to retained earnings at that date. The periods before it are not restated. If even the cumulative effect cannot be determined, the new principle is applied prospectively from the earliest date practicable. The change to LIFO in the warning above is the standard example of this second case. Either way, the entity discloses why retrospective application is impracticable and how it applied the change instead.

```drawing
# What is known about the past decides how far back to go
text: Two questions, in order. Is the cumulative effect on all prior periods known? If not, the new principle is applied prospectively. Is the effect on each period presented known, too? If not, the opening balances are adjusted, as far back as practicable. If both are known, every period presented is restated.
slide: far/13.1/limits/2
fork
- Is the cumulative effect on // all prior periods known? | No > Apply it prospectively
- And the effect on // each period presented? | No > Adjust opening balances, // as far back as practicable
- (end) Restate every period presented
```

Suppose Panda Industries changes from FIFO to weighted-average on January 1, Year 3, but its purchase records for earlier years are too incomplete to compute weighted-average costs for any past date. Panda applies weighted-average prospectively: the FIFO cost of the inventory on hand at January 1, Year 3, becomes its starting weighted-average cost, and no prior period or opening balance is adjusted.

<Logos of="macys" />

Macy's had old records that could not answer the question. On February 4, 2024, it moved its inventory from one LIFO method, which works from retail prices, to another, which works from cost. It did not restate earlier years, because its systems had not kept the information by period ([Form 10-Q for the third quarter of 2024](https://www.sec.gov/Archives/edgar/data/794367/000162828024051058/R10.htm)).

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

</MultipleChoice>

---

## Changes in Reporting Entity {/* #changes-in-reporting-entity */}

A **change in reporting entity** occurs when the entity being reported on differs from the one reported in prior periods. Examples include presenting consolidated statements in place of individual company statements and changing which subsidiaries are included in the consolidated group. All prior-period statements presented are **restated** as if the new entity structure had always existed.

Two events that change what a company reports are **not** changes in reporting entity. A business combination accounted for by the acquisition method brings the acquiree's results into the consolidated statements only from the acquisition date, and earlier periods are not restated. An increase in ownership that brings an investee under the equity method is applied prospectively, from the date the investment qualifies.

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
# Three ways for issued statements to be wrong
text: Three sources of an error in issued statements. A mathematical mistake, a mistake in applying GAAP, and a fact that existed and was overlooked or misused.
slide: far/13.2/counts
cards h=250
- ![receipts] A mathematical // mistake
- ![law-books] A mistake in // applying GAAP
- ![covered-eyes] A fact overlooked // or misused
```

A material error in prior-period statements is corrected by **restatement**. The prior-period statements presented are restated, and the cumulative effect on earlier periods is a **prior period adjustment** to the beginning balance of retained earnings (net of tax) for the earliest period presented. The correction never runs through current-year income.

<Logos of="hertz" />

Hertz had to do this for several years at once. In July 2015, it restated 2012, 2013, and earlier periods, after finding material errors in 17 areas of its accounting. With revisions it had made in early 2014, the corrections took \$235 million off the pretax income it had reported, according to an [SEC order](https://www.sec.gov/files/litigation/admin/2018/33-10601.pdf) that Hertz settled in 2018 without admitting or denying the findings. The corrections went to the years in which the errors were made.

Grizzly Inc. discovers in Year 3 that it failed to record \$40,000 of depreciation expense in Year 1. The tax rate is 21%, so the after-tax effect is \$40,000 × (1 - 0.21) = \$31,600.

Assume the depreciation was correctly deducted on the Year 1 tax return. Then the error affected only the books: it overstated the asset's carrying amount, which overstated the deferred tax liability by the \$8,400 tax effect (\$40,000 × 21%). The correction reduces that liability. (If the tax return had also omitted the deduction, the debit would go to income taxes payable or a refund receivable instead.)

```journal
Dr. Retained earnings[e]       31,600
Dr. Deferred tax liability[l]   8,400
    Cr. Accumulated depreciation[ca]    40,000
```

The statement of retained earnings shows the correction as an adjustment to the beginning balance:

| Line | Amount |
|---|--:|
| Beginning retained earnings (as previously reported) | \$500,000 |
| Prior period adjustment (net of tax) | (\$31,600) |
| **Beginning retained earnings (as restated)** | **\$468,400** |
| Net income | \$120,000 |
| Dividends | (\$30,000) |
| **Ending retained earnings** | **\$558,400** |

<MultipleChoice id="MCQ-FAR-00605">

In Year 3, Kodiak Corp. discovers that \$80,000 it paid for land in Year 2 was charged to repairs expense in its Year 2 books and deducted on its Year 2 tax return, which it will amend. Kodiak's retained earnings at January 1, Year 3, as previously reported was \$700,000. For Year 3, Kodiak reports net income of \$150,000 and declares dividends of \$40,000. The tax rate is 25%, and Kodiak presents single-year financial statements. What amount should Kodiak report as restated retained earnings at January 1, Year 3?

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

Year 3 net income and dividends then carry the restated balance forward, to \$760,000 + \$150,000 - \$40,000 = \$870,000 at December 31, Year 3.

</MultipleChoice>

### Counterbalancing Errors {/* #counterbalancing-errors */}

Some errors correct themselves over two periods. Suppose Polar Co. understates its Year 1 ending inventory by \$10,000 (ignore income taxes). Year 1 cost of goods sold is overstated, so Year 1 net income is understated. But Year 1's ending inventory is Year 2's beginning inventory, so Year 2 cost of goods sold is understated and Year 2 net income is overstated by the same \$10,000. These are **counterbalancing errors**:

| Item | Year 1 | Year 2 |
|---|---|---|
| Cost of goods sold | Overstated \$10,000 | Understated \$10,000 |
| Net income | Understated \$10,000 | Overstated \$10,000 |
| Ending retained earnings | Understated \$10,000 | Correct |

When the error is found determines the entry. If Polar discovers it during Year 2, before the Year 2 books are closed, retained earnings is still understated, so Polar records a prior period adjustment and Year 2 cost of goods sold is then computed from the corrected beginning inventory:

```journal
Dr. Inventory[a] 10,000
    Cr. Retained earnings[e] 10,000
```

If Polar discovers the error after the Year 2 books are closed, no entry is needed, because retained earnings has already corrected itself. The Year 1 and Year 2 statements are still restated if they are presented for comparison. Other common counterbalancing errors are failures to record accrued expenses, accrued revenue, and prepaid items. Errors such as unrecorded depreciation are **non-counterbalancing**: they do not reverse until the asset is disposed of, so they always require a correcting entry.

```drawing
# Retained earnings is off for a year, and then it is right again
text: A timeline of Polar's understated inventory. Retained earnings is $10,000 too low from the end of Year 1 until the Year 2 books are closed. An error found in that time needs an entry. From Year 3 on, retained earnings is right again, and an error found then needs no entry.
slide: far/13.2/turn/3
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

In Year 3, before closing its books for the year, Polar Co. discovers two errors. It did not record \$50,000 of depreciation expense on equipment in Year 1, although its Year 1 tax return deducted the depreciation correctly. It also overstated its ending inventory at December 31, Year 2, by \$20,000, in both its books and its tax return. The tax rate is 25% in all years, and Polar presents single-year financial statements. By what amount should Polar reduce its retained earnings at January 1, Year 3, to correct the errors?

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00607">

Bear Co. did not accrue \$8,000 of interest owed on a note at December 31, Year 1. It paid the interest in January, Year 2, and charged the payment to Year 2 interest expense. In March, Year 3, after its Year 2 books were closed, Bear discovered the error. Bear presents comparative financial statements for Year 2 and Year 3, and its Year 3 interest expense to date is \$6,000. Ignore income taxes. What entry, if any, should Bear record in its books in Year 3 to correct the error?

- Debit interest expense and credit interest payable for \$8,000
  > This records the missed accrual now, as if the interest were still owed. Bear paid it in January, Year 2, and Year 3 interest expense has nothing to do with the error.
- Debit retained earnings and credit interest expense for \$8,000
  > This is the entry Bear would have made had it found the error during Year 2, before closing. The Year 2 expense accounts are closed, and the error has already reversed.
- Debit retained earnings and credit interest payable for \$8,000
  > This sets up a liability that no longer exists. The interest was paid in January, Year 2, so nothing is owed.
- [o] Record no entry in the books
  > The error counterbalanced when the Year 2 books were closed: Year 1 income was overstated and Year 2 income understated by the same \$8,000, so retained earnings is correct.

The missed accrual understated Year 1 interest expense, overstating Year 1 income and retained earnings by \$8,000. Charging the January payment to Year 2 expense overstated Year 2 interest expense by the same amount, so once the Year 2 books were closed, retained earnings at December 31, Year 2, was correct, and no account in the books is wrong. Bear records no entry. Because Year 2 is presented for comparison, its statements are still restated: Year 2 interest expense is \$8,000 lower, and retained earnings at January 1, Year 2, is reduced by \$8,000.

</MultipleChoice>

### Correcting Entries {/* #correcting-entries */}

A **correcting entry** fixes a mistake whenever it is found. If the mistake is discovered in the same period, before the books are closed, the entry simply moves amounts to the right accounts. Polar Co. debited Equipment for a \$5,000 repair that should have been expensed and finds the error before year-end:

```journal
Dr. Repairs expense[x]          5,000
    Cr. Equipment[a]                    5,000
```

Correcting entries are different from **adjusting entries**, which are routine end-of-period entries for accruals and deferrals and are covered in [Adjusting Journal Entries](../accounting-basics/adjusting-journal-entries.md). If a mistake affects a period whose books have already been closed, the income statement accounts for that period no longer exist, so the correction goes through retained earnings as shown above.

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

</MultipleChoice>

### Correcting an Asset Charged to Expense {/* #correcting-an-asset-charged-to-expense */}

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
# Left alone, the error would take five years to reverse
text: Pairs of columns for five years, the expense that Bear's books would show without a correction beside the depreciation they should show. Year 1 has $60,000 where it should have $12,000. Years 2 to 5 have nothing where each should have $12,000. Both add up to $60,000.
slide: far/13.2/asset/2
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

On January 1, Year 1, Kodiak Corp. bought equipment for \$90,000, with a six-year useful life and no salvage value. Kodiak charged the cost to repairs expense in its books, but its tax returns deducted depreciation of \$15,000 a year, the amount its books should have recorded. Kodiak discovered the error in Year 3, before closing its books. The tax rate is 25%, and Kodiak presents single-year financial statements. By what amount should Kodiak increase its retained earnings at January 1, Year 3, to correct the error?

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00610">

On January 1, Year 1, Polar Co. bought a delivery truck for \$40,000, with a five-year useful life and no salvage value, and charged the cost to Year 1 expense. Polar discovered the error during Year 3 and presents comparative financial statements for Year 2 and Year 3. Polar's Year 2 net income as previously reported was \$300,000, and its Year 3 depreciation on its other assets is \$50,000. Ignore income taxes. What amount should Polar report as net income for Year 2 in its comparative statements?

- \$284,000
  > This charges Year 2 with two years of missed depreciation. Year 1's depreciation belongs to Year 1, whose effect reaches the comparative statements only through retained earnings at January 1, Year 2.
- [o] \$292,000
  > Year 2 is restated for the \$8,000 of depreciation (\$40,000 ÷ 5) it should have recorded on the truck.
- \$300,000
  > This leaves Year 2 as previously reported and puts the whole correction into opening retained earnings. When Year 2 is presented for comparison, its statements are restated.
- \$332,000
  > This adds the \$40,000 cost back to Year 2 income and deducts Year 2's \$8,000 of depreciation (\$300,000 + \$40,000 - \$8,000). Polar charged the truck to Year 1 expense, so that correction belongs to Year 1 and reaches the comparative statements through opening retained earnings.

Restatement presents each period as if the truck had been capitalized from the start. Year 2 should have recorded \$40,000 ÷ 5 = \$8,000 of depreciation, so restated Year 2 net income is \$300,000 - \$8,000 = \$292,000. Year 1 is not presented, so its effect (\$40,000 of expense removed, less \$8,000 of depreciation) increases retained earnings at January 1, Year 2, by \$32,000. The depreciation on other assets does not change.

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00613">

On January 1, Year 3, Grizzly Inc. changed from the weighted-average method to FIFO, which better reflects how its inventory flows, and it presents comparative financial statements for Year 2 and Year 3. FIFO inventory would have been \$40,000 higher than weighted-average inventory at December 31, Year 1, and \$55,000 higher at December 31, Year 2. Grizzly's Year 2 net income as previously reported was \$500,000, and its tax rate is 25%. Its profit-sharing plan pays employees 5% of reported pretax income, and the plan was not changed. What amount should Grizzly report as net income for Year 2 in its comparative statements?

- [o] \$511,250
  > Year 2 income rises by the after-tax growth in the inventory difference during Year 2: (\$55,000 - \$40,000) × 75% = \$11,250.
- \$515,000
  > This restates Year 2 for the \$15,000 before tax. A retrospective restatement includes the related tax effect.
- \$530,000
  > This adds the \$30,000 after-tax effect on the years before Year 2. That effect adjusts retained earnings at January 1, Year 2, not Year 2 income.
- \$541,250
  > This adds the after-tax difference at December 31, Year 2, which is the cumulative effect of every year through Year 2. Year 2's own effect is only the \$15,000 by which the difference grew during the year.

A change in principle is applied retrospectively, so Year 2 is restated as if FIFO had always been used. Higher FIFO ending inventory lowers Year 2 cost of goods sold by \$55,000, and higher FIFO beginning inventory raises it by \$40,000, so Year 2 pretax income rises by \$15,000 and net income by \$11,250, to \$511,250. The profit-sharing payments are an indirect effect of the change: they are not restated, and any effect on them is recognized in Year 3, the period of change.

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00615">

Panda Industries kept its books on the cash basis through Year 2. In Year 3, needing financial statements prepared under GAAP for its bank, it adopted the accrual basis. At December 31, Year 2, Panda had \$60,000 of accounts receivable, \$25,000 of accrued wages, and \$5,000 of prepaid insurance, none of which its cash-basis books recorded, and \$45,000 of cash. Panda presents single-year financial statements. Ignore income taxes. By what amount should Panda increase its retained earnings at January 1, Year 3?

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00616">

On December 1, Year 1, Bear Co. paid \$24,000 for one year of warehouse rent, from December 1, Year 1, through November 30, Year 2, and charged the whole payment to Year 1 rent expense. Bear made no adjustment at year-end, and the error was never corrected. Ignore income taxes. What is the effect of the error on Bear's Year 2 net income and on its retained earnings at December 31, Year 2, respectively?

- Understated; understated
  > This describes Year 1, when expense was \$22,000 too high and retained earnings too low. The question asks about Year 2, when the error reverses.
- Understated; no effect
  > The direction for Year 2 is backward. Year 2 received the warehouse's use through November without bearing its rent, so its expense is too low and its income too high.
- [o] Overstated; no effect
  > Year 2 bears none of the \$22,000 of rent that belongs to it, so its income is overstated, and that exactly offsets the Year 1 understatement in retained earnings.
- Overstated; overstated
  > Year 2 income is overstated, but retained earnings is not. The \$22,000 understatement of Year 1 income and the \$22,000 overstatement of Year 2 income cancel by the end of Year 2.

Only \$2,000 of the rent, for December, belongs to Year 1, so Year 1 expense was overstated by \$22,000, understating Year 1 net income and retained earnings. The other \$22,000 belongs to Year 2, which recorded none of it, so Year 2 net income is overstated by \$22,000. The two effects counterbalance, and retained earnings at December 31, Year 2, is correct.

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
