---
uid: far-contingencies
description: "Loss and gain contingencies: probable, reasonably possible, or remote, and when to accrue or disclose. Free FAR chapter with practice questions."
---

# Contingencies

<Picture name="gavel" />

On any balance sheet date, some outcomes are still open. A customer injured by a product has sued, a regulator is looking at an old plant site, and the company has guaranteed a dealer's bank loan. None of these is an ordinary payable with a fixed amount and due date, yet each can cost real money. Contingency accounting rules (**ASC 450**) sort these uncertain situations by how likely a loss or gain is, and guarantee accounting rules fill in the details for guarantees. Mistakes in either direction matter. An unrecorded probable loss overstates income, and so does a recorded gain that never arrives.

The FAR blueprint tests this area at three skill levels, and this page takes up the first two as they apply to contingencies. At **Remembering and Understanding**: "Recall the recognition and disclosure criteria used to identify commitments and contingencies." At **Application**: "Calculate amounts of contingencies and prepare journal entries." The **Analysis** task, reviewing supporting documentation to decide whether a commitment or contingency needs recognition or disclosure, is worked in [Commitments and Warranties](./commitments-and-warranties.md), along with commitments, warranties, and premiums.

This page starts with the rules: what a contingency is, the three likelihood categories, loss contingencies (including ranges, unasserted claims, insurance recoveries, events after year-end, settlements after the statements are issued, and environmental remediation), guarantees, and gain contingencies. A decision framework for loss contingencies pulls them together. A summary table, common traps, and practice questions close the page. Ordinary payables and accrued liabilities are covered in [Current Liabilities](./current-liabilities.md).

---

## Contingencies Defined {/* #contingencies-defined */}

<Picture name="kettle-repair" />

A **contingency** is an existing condition, situation, or set of circumstances involving uncertainty about a possible **gain** or **loss**. The uncertainty is resolved when one or more future events occur or fail to occur. The key point is that the **condition already exists** at the balance sheet date. A lawsuit has been filed, a product has been sold with a warranty, a loan has been guaranteed. Only the **outcome** is uncertain.

Typical loss contingencies are pending or threatened litigation, actual or possible claims and assessments, obligations for product warranties and defects, guarantees of the debts of others, and the threat that a foreign government will expropriate the entity's assets. Not every estimate is a contingency, though. Depreciation uses an estimated useful life, but there is nothing uncertain about the asset wearing out; the estimate only allocates a known cost. Amounts owed for services already received, such as utilities or advertising billed after year-end, are present obligations even when their amounts are estimated, so they are ordinary accrued liabilities. And a general business risk, such as a possible recession, is not a contingency at all, because no condition exists yet (see [What the Notes Disclose](#what-the-notes-disclose)).

```drawing
id: FIG-FAR-00150
# Only one of these is a contingency
text: Three costs that a company may face. A customer's lawsuit over a product already sold is a contingency, because the condition exists and only the outcome is open. December's electric bill is an accrued liability, already owed even if the amount is an estimate. A possible recession is neither, because nothing has happened yet.
slide: far/7.4/what/3
buckets h=200
- ![courthouse] A lawsuit over a product already sold
  - Only the outcome is open
  - __A contingency__
- ![bills] December's electric bill
  - Already owed
  - An accrued liability
- ![share-drop] A possible recession
  - Nothing has happened yet
  - Neither one
```

<MultipleChoice id="MCQ-FAR-00353">

Bear Co. is preparing its financial statements for the year ended December 31, Year 1. Which of the following is a loss contingency that Bear must evaluate for accrual or disclosure?

- [o] A foreign government's threat to expropriate Bear's plant there
  > The threat is a condition that exists at year-end, and whether Bear loses the plant depends on a future event, the government's action. That is a loss contingency.
- The estimated useful life of Bear's new fleet of delivery trucks
  > Depreciation involves an estimate, but the trucks' eventual wearing out is not uncertain. An estimate used to allocate a known cost is not a contingency.
- December utility costs that Bear estimates from meter readings
  > Amounts owed for services already received are present obligations, even when estimated. Bear accrues them as ordinary liabilities, not as contingencies.
- A possible increase next year in tariffs on parts that Bear imports
  > This is a general business risk. No condition exists at year-end that could cause a loss, so it is neither accrued nor disclosed under contingency accounting rules.

A contingency is an existing condition involving uncertainty about a possible gain or loss that will be resolved when a future event occurs or fails to occur. The expropriation threat fits: the threat exists now, and only the outcome is uncertain. Estimates used in ordinary accounting, such as useful lives and accruals for services received, are not contingencies, and neither are general business risks.

```drawing
id: FIG-FAR-01127
# It has to exist now, with its end still open
text: Questions in order. Does the condition exist at year-end? If no: Higher tariffs: a business risk. Is the outcome still uncertain? If no: Trucks, utilities: ordinary estimates. At the end: The threat to the plant: a contingency.
fork
- Does the condition exist at year-end? | No > Higher tariffs: a business risk
- Is the outcome still uncertain? | No > Trucks, utilities: ordinary estimates
- (end) The threat to the plant: a contingency
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00354">

At December 31, Year 1, Polar Co. has each of the following. Which of them is a gain contingency?

- Interest accrued on a customer's note receivable that is not yet due
  > Interest accrues with time under the note's terms, and nothing about it awaits a future event. Polar reports it as interest receivable; it is not a contingency.
- An increase expected next year in the market price of Polar's products
  > A hoped-for price increase is a general business expectation. No condition exists at year-end whose outcome is uncertain, so it is not a contingency.
- An unrealized holding gain on equity securities with a readily determinable fair value
  > This gain has already happened and is recognized in net income under the fair value rules for equity securities. It does not depend on a future event.
- [o] A pending lawsuit in which Polar seeks damages from a former supplier
  > The suit is a condition that exists at year-end, and whether Polar collects depends on a future event, a judgment or a settlement. That makes it a gain contingency.

A contingency is an existing condition involving uncertainty about a possible gain or loss, resolved when a future event occurs or fails to occur. Polar's suit exists at year-end, and only its outcome is uncertain, so it is a gain contingency: Polar does not recognize it until the gain is realized, though it may disclose it. Accrued interest and fair value changes involve no uncertain future event, and an expected price increase is not tied to any existing condition.

</MultipleChoice>

---

## Three Likelihood Categories {/* #three-likelihood-categories */}

The accounting depends on how likely the future event is:

| Likelihood | Definition | Loss Treatment | Gain Treatment |
|---|---|---|---|
| **Probable** | Likely to occur | Accrue if reasonably estimable; otherwise disclose | **Disclose only**; never accrue |
| **Reasonably possible** | More than remote but less than probable | Disclose only | Disclose only |
| **Remote** | Slight chance of occurring | Generally no disclosure | No disclosure |

The two columns are deliberately asymmetric. A probable, estimable loss is recorded now, but even a probable gain waits until it is realized, because recording it early could recognize income that never arrives.

<MultipleChoice id="MCQ-FAR-00355">

At December 31, Year 1, Polar Co.'s counsel considers a \$400,000 judgment for Polar in a patent suit probable, and a loss of about \$150,000 in a contract suit reasonably possible but not probable. How should Polar report the gain contingency and the loss contingency, respectively, in its Year 1 financial statements?

- Recognize a receivable; disclose only
  > This treats a probable gain like a probable loss. Gain contingencies are never accrued, however likely, because the gain is recognized only when realized.
- Neither recognize nor disclose; disclose only
  > A probable gain may be disclosed, as long as the note does not mislead readers about the likelihood of realizing it. Only remote matters go undisclosed.
- Disclose only; accrue a liability
  > A loss is accrued only when it is probable and can be reasonably estimated. A reasonably possible loss is disclosed with its estimate, not accrued.
- [o] Disclose only; disclose only
  > The probable gain may be disclosed but is not recognized, and the reasonably possible loss is disclosed with its \$150,000 estimate but not accrued.

The treatment of gains and losses is deliberately asymmetric. A loss is accrued when it is both probable and reasonably estimable, and disclosed when it is reasonably possible. A gain is never accrued before it is realized, whatever its likelihood, though a probable or reasonably possible gain may be disclosed with care. Here neither suit is recorded, and both are described in the notes.

```drawing
id: FIG-FAR-01128
# A loss can be recorded early, but a gain cannot
text: A table. Probable, A loss: Record it; A gain: Disclose only. Reasonably possible, A loss: Disclose only; A gain: Disclose only. Polar's two suits are highlighted.
table If it is | A loss | A gain
- Probable | Record it | __Disclose only__
- Reasonably possible | __Disclose only__ | Disclose only
small Polar's two suits are highlighted.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00356">

In accounting for contingencies, which of the following describes a future event that is reasonably possible?

- The chance of the future event occurring is slight
  > This is the definition of remote. A remote loss is generally neither accrued nor disclosed, except for guarantees of the debts of others.
- [o] The chance of the event is more than remote but less than likely
  > Reasonably possible is the middle category. A reasonably possible loss is disclosed with an estimate or range, and a reasonably possible gain may be disclosed, but neither is recognized.
- The future event is likely to occur, though it is not certain
  > This is the definition of probable, the highest category. A probable loss is accrued if its amount can be reasonably estimated.
- The loss has occurred, but its amount cannot be reasonably estimated
  > This describes a measurement problem, not a likelihood. A loss that has occurred is probable; because it cannot be estimated, it is disclosed rather than accrued.

Contingency accounting rules sort future events into three categories: probable (likely to occur), reasonably possible (more than remote but less than likely), and remote (the chance is slight). For losses, probable and estimable means accrual, reasonably possible means disclosure, and remote generally means neither. Whether an amount can be estimated is a separate question that matters once a loss is probable.

```drawing
id: FIG-FAR-01129
# Reasonably possible is the wide middle
text: A bar. From almost no chance to almost certain: Remote (a slight chance), Reasonably possible (more than remote, less than likely) and Probable (likely).
stack max=10 From almost no chance to almost certain
- gray 2 Remote ;; A slight chance
- green 5 Reasonably possible ;; More than remote, // less than likely
- dark 3 Probable ;; Likely
```

</MultipleChoice>

### Probable Compared With Other Thresholds {/* #probable-compared-with-other-thresholds */}

"Probable" is not the only likelihood test in U.S. GAAP, and candidates often mix it up with its neighbors. Contingency accounting rules define probable as "likely to occur" and put no percentage on it. Other topics use different words on purpose, and the word in each standard decides which test applies:

| Threshold | Meaning | Where FAR uses it |
|---|---|---|
| Probable | Likely to occur | Accruing a loss contingency; recognizing an insurance or other recovery; classifying a long-lived asset as held for sale (its sale must be probable within one year) |
| More likely than not | A likelihood of more than 50% | Recording a valuation allowance against a deferred tax asset; recognizing the benefit of an uncertain tax position |
| Reasonably certain | A high degree of likelihood | Including a renewal or purchase option in a lessee's lease term and lease payments |

<Picture name="lawyer" />

More likely than not is a lower bar than probable, so an outcome can be more likely than not without being probable. Suppose Bear Co.'s counsel thinks a loss on a lawsuit is somewhat more likely than not but stops short of calling it probable. Bear discloses the suit as a reasonably possible loss and accrues nothing. If Bear reached the same judgment about whether a \$100,000 deferred tax asset will go unrealized, it would record a valuation allowance, because income tax accounting rules ask only whether that outcome is more likely than not. Same judgment, different standard, different answer.

<MultipleChoice id="MCQ-FAR-00357">

Bear Co. applies several likelihood thresholds in preparing its December 31, Year 1, financial statements. Which of the following does Bear evaluate using a "more likely than not" threshold rather than "probable"?

- The accrual of a loss on a pending product lawsuit
  > A loss contingency is accrued only when the loss is probable and can be reasonably estimated. Contingency accounting rules use probable, a higher bar than more likely than not.
- The classification of a plant as held for sale
  > A long-lived asset is classified as held for sale only when, among other criteria, its sale is probable within one year. That is the same threshold used for contingencies, not the lower tax threshold.
- The receivable for an expected insurance recovery
  > A recovery of a recognized loss is recorded as a separate asset only when it is probable, the same threshold used for the loss itself.
- [o] The valuation allowance for a deferred tax asset
  > Income tax accounting rules require a valuation allowance when it is more likely than not, a likelihood of more than 50%, that some or all of a deferred tax asset will not be realized.

Probable means likely to occur. Contingency accounting rules use it for accruing loss contingencies and for recognizing recoveries, and the held-for-sale criteria use it for the expected sale. Income tax accounting rules use the lower more-likely-than-not threshold, a likelihood of more than 50%, for valuation allowances and uncertain tax positions, and lessees use reasonably certain for options. Of the four items, only the valuation allowance turns on more likely than not.

```drawing
id: FIG-FAR-01130
# Tax uses a lower bar than lawsuits do
text: A timeline. No chance. More likely than not: The valuation allowance. Probable: Lawsuits, recoveries, and held for sale. Certain.
timeline 0..100 pad=60
- 0 w=300 No chance
- 50 ^ w=440 __More likely than not__ ;; The valuation allowance
- 75 w=520 Probable ;; Lawsuits, recoveries, // and held for sale
- 100 w=240 Certain
```

</MultipleChoice>

---

## Loss Contingencies {/* #loss-contingencies */}

A loss contingency is **accrued** (recognized as a liability and an expense) when **both** conditions are met:

1. It is **probable** that a liability has been incurred (or an asset impaired) as of the balance sheet date.
2. The amount of the loss can be **reasonably estimated**.

If a loss is probable but cannot be reasonably estimated, or if it is only reasonably possible, the contingency is **disclosed** in the notes but not accrued. The disclosure describes the nature of the contingency and gives an estimate of the possible loss or range of loss, or states that an estimate cannot be made.

<RealExample logos="3m" title="Lost trials, and still no liability">

<Picture name="ear-plugs" />

Being sued is not enough for an accrual, and neither is losing a trial. At the end of 2021, 3M faced claims that earplugs it had sold to the military were defective, and it had already lost some trials. It had recorded no liability, because it believed that any liability was "not probable and reasonably estimable at this time" ([Form 10-K for 2021](https://www.sec.gov/Archives/edgar/data/66740/000006674022000010/R26.htm)). In the second quarter of 2022, it recorded a charge of \$1.2 billion. In August 2023, it settled for \$6.0 billion, to be paid through 2029, and it recorded another \$4.2 billion that quarter ([Form 10-K for 2023](https://www.sec.gov/Archives/edgar/data/66740/000006674024000016/R28.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00358">

Kodiak Corp. is the defendant in a suit filed in Year 1 that seeks \$3,000,000 in damages. At December 31, Year 1, counsel advises that an unfavorable outcome is probable but that, because discovery has just begun, the amount of the loss cannot be reasonably estimated. How should Kodiak report the suit in its Year 1 financial statements?

- [o] Disclose the suit and state that the loss cannot be estimated
  > A probable loss that cannot be reasonably estimated fails the second test for accrual. The note describes the suit and says that an estimate cannot be made.
- Accrue \$3,000,000, the amount the plaintiff seeks
  > The amount a plaintiff demands is not an estimate of the loss. With no reasonable estimate, nothing is accrued.
- Disclose the suit only once an estimate of the loss can be made
  > Disclosure does not wait for an estimate. When no estimate can be made, the note says so.
- Neither accrue nor disclose, because the loss cannot be estimated
  > Failing the estimation test rules out accrual, not disclosure. A probable loss that cannot be estimated must be disclosed.

Accrual needs both conditions: the loss is probable, and its amount can be reasonably estimated. Kodiak meets the first but not the second, so it records nothing and discloses the nature of the suit with a statement that an estimate of the loss cannot be made. It may mention the \$3,000,000 claimed, but that figure is not an accrual. Once a reasonable estimate becomes possible, Kodiak accrues the loss in that period.

```drawing
id: FIG-FAR-01131
# Without an estimate, the suit goes in the notes
text: Questions in order. Is the loss probable? If no: Disclose it, unless it is remote. Can the amount be estimated? If no: Disclose it, and say so. At the end: Accrue the estimate.
fork
- Is the loss probable? | No > Disclose it, unless it is remote
- Can the amount be estimated? | No > __Disclose it, and say so__
- (end) Accrue the estimate
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00359">

At December 31, Year 1, a loss of \$200,000 to \$600,000 on a suit against Bear Co. was reasonably possible but not probable. Bear issued its Year 1 statements on March 1, Year 2. In September, Year 2, new evidence led counsel to judge the loss probable, with a best estimate of \$400,000. Bear settled for \$450,000 in April, Year 3, after issuing its Year 2 statements. What amounts should Bear report as litigation loss for Year 1 and for Year 2, respectively?

- [o] \$0; \$400,000
  > In Year 1 the loss was only reasonably possible, so Bear disclosed it. Both conditions for accrual were met in Year 2, so Bear accrued its best estimate then.
- \$0; \$450,000
  > This uses the Year 3 settlement. It came after the Year 2 statements were issued, so Year 2 reports the \$400,000 best estimate, and the extra \$50,000 is a Year 3 loss.
- \$200,000; \$200,000
  > This accrues the minimum of the range in Year 1 and the rest of the \$400,000 estimate (\$400,000 - \$200,000) in Year 2. A loss that is only reasonably possible is disclosed with its range, not accrued, even when a range is available.
- \$400,000; \$0
  > This reaches back to Year 1 with information from September, Year 2. The Year 1 statements were issued before the loss became probable, and their treatment was not an error.

A loss contingency is accrued in the period in which it becomes both probable and reasonably estimable. At December 31, Year 1, the loss was reasonably possible, so Bear disclosed the suit and its \$200,000 to \$600,000 range and recorded nothing. In Year 2 the loss became probable with a best estimate of \$400,000, so Bear recorded a \$400,000 litigation loss and liability. The \$50,000 by which the Year 3 settlement exceeds the accrual is a change in estimate, reported in Year 3.

```drawing
id: FIG-FAR-01132
# Each amount belongs to the year of its news
text: A timeline. December 31, Year 1: Reasonably possible: $0. March 1, Year 2: Year 1 statements issued. September, Year 2: Probable: $400,000. April, Year 3: Settled: $50,000 more.
timeline 0..18 pad=120
- 0 w=440 December 31, Year 1 ;; Reasonably possible: $0
- 2 ^ w=440 March 1, Year 2 ;; Year 1 statements issued
- 9 w=420 September, Year 2 ;; Probable: __$400,000__
- 16 w=440 April, Year 3 ;; Settled: $50,000 more
```

</MultipleChoice>

### Measuring a Range of Loss {/* #measuring-a-range-of-loss */}

Often the best that legal counsel can offer is a range. If one amount within the range is a better estimate than any other, accrue that **best estimate**. If no amount is better than any other, accrue the **minimum** of the range and disclose the possible additional loss. Never accrue the midpoint just because it is in the middle. The accrual is normally not discounted, because the amount and timing of payment are rarely fixed or reliably determinable.

Kodiak Partners is the defendant in a lawsuit at December 31, Year 1. Legal counsel advises that a loss is **probable** and estimates it at between \$200,000 and \$500,000, with no amount more likely than another. Kodiak accrues the minimum:

```journal
Dec 31, Year 1
Dr. Litigation loss[lo] 200,000
    Cr. Litigation liability[l] 200,000
```

Kodiak Partners also **discloses** the nature of the lawsuit and the reasonably possible additional loss of up to \$300,000 above the accrued amount. If counsel had instead named \$350,000 as the most likely outcome, Kodiak would accrue \$350,000 and disclose a reasonably possible additional loss of up to \$150,000.

```drawing
id: FIG-FAR-00151
# How much Kodiak accrues, and how much it discloses
text: Two bars of the range up to $500,000. When no amount in the range is a better estimate, Kodiak accrues the $200,000 minimum and discloses up to $300,000 more. When counsel names $350,000 as the most likely outcome, Kodiak accrues $350,000 and discloses up to $150,000 more.
slide: far/7.4/range/4
stack max=500000 No amount is a better estimate
- green 200000 $200,000 ;; Accrued: the minimum
- (hatch) 300000 $300,000 ;; Disclosed: // up to this much more
stack max=500000 Counsel names $350,000 as the most likely
- green 350000 $350,000 ;; Accrued: the best estimate
- (hatch) 150000 $150,000 ;; Disclosed: // up to this much more
```

Change the facts and the answer changes. If counsel instead advised that the loss was only **reasonably possible**, Kodiak would record no entry and would disclose the lawsuit and the \$200,000 to \$500,000 range. If counsel considered the loss **remote**, as with a frivolous claim, Kodiak would generally neither record nor disclose anything.

<RealExample logos="microsoft" title="One amount accrued, another disclosed">

Microsoft's [Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/R24.htm) gives both kinds of number in two sentences. At June 30, 2026, it had accrued \$553 million for its legal matters, and it disclosed that losses of up to about \$400 million more than that were reasonably possible.

</RealExample>

<MultipleChoice id="MCQ-FAR-00360">

At December 31, Year 1, Bear Co. is the defendant in two uninsured lawsuits. In the first, which seeks \$1,500,000, counsel considers a loss of \$300,000 to \$900,000 probable, with no best estimate. In the second, counsel considers a loss of \$100,000 to \$250,000 reasonably possible but not probable. What amount should Bear report as an accrued litigation liability at that date?

- [o] \$300,000
  > The first suit is probable and estimable, and with no best estimate in the range, Bear accrues the minimum. The second suit is only reasonably possible, so it is disclosed, not accrued.
- \$400,000
  > This also accrues the low end of the second suit's range. A reasonably possible loss is disclosed with its range but not accrued.
- \$600,000
  > This is the midpoint of the first range. When no amount in a range is a better estimate than any other, the accrual is the minimum, not the midpoint.
- \$900,000
  > This accrues the top of the range. Bear accrues the minimum and discloses the reasonably possible additional loss of up to \$600,000.

A loss contingency is accrued only when the loss is probable and can be reasonably estimated. The first suit meets both tests, and because counsel names no best estimate, Bear accrues the \$300,000 minimum and discloses that the loss could be up to \$600,000 more. The second suit is only reasonably possible, so Bear discloses it and its \$100,000 to \$250,000 range without recording anything. The \$1,500,000 the plaintiff seeks is not an estimate of the loss and is not used.

```journal
Dec 31, Year 1
Dr. Litigation loss[lo] 300,000
    Cr. Litigation liability[l] 300,000
```

```drawing
id: FIG-FAR-01133
# Only the probable loss puts an amount on the books
text: Bars to compare. First suit: a loss is probable: $300,000 (accrued: the minimum) and $600,000 (disclosed: up to this much more). Second suit: a loss is only reasonably possible: $250,000 (disclosed: up to this much).
stack max=900000 First suit: a loss is probable
- green 300000 $300,000 ;; Accrued: the minimum
- (hatch) 600000 $600,000 ;; Disclosed: up to this much more
stack max=900000 Second suit: a loss is only reasonably possible
- (hatch) 250000 $250,000 ;; Disclosed: up to this much
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00361">

Grizzly Inc. is being sued for \$1,200,000 over a Year 2 accident. Counsel considers a loss of \$250,000 to \$700,000 probable and \$400,000 the most likely amount. The case should be resolved in about three years, but the timing is uncertain. The present value of \$1 at 6% for three periods is 0.839619. What amount should Grizzly report as a litigation liability at December 31, Year 2?

- \$250,000
  > This accrues the minimum of the range. The minimum is used only when no amount in the range is a better estimate than any other; here counsel names \$400,000.
- \$335,848
  > This discounts the best estimate (\$400,000 × 0.839619). A litigation accrual is not discounted when the amount and timing of payment are not fixed or reliably determinable.
- [o] \$400,000
  > The loss is probable and counsel names \$400,000 as the most likely amount within the range, so that best estimate is accrued, undiscounted.
- \$475,000
  > This is the midpoint of the range. A midpoint is never accrued just because it is in the middle; Grizzly accrues the best estimate.

When one amount in a range is a better estimate than any other, it is accrued; Grizzly records a \$400,000 litigation loss and liability and discloses a reasonably possible additional loss of up to \$300,000 (\$700,000 - \$400,000). The present value factor is a trap: with the timing of payment uncertain, the accrual is not discounted. The \$1,200,000 demanded by the plaintiff is not an estimate of the loss.

```drawing
id: FIG-FAR-01134
# Counsel's best estimate counts, and the demand does not
text: Bars to compare. What the plaintiff demands: $1,200,000 (not an estimate of the loss). What counsel expects, up to $700,000: $400,000 (accrued: the most likely) and $300,000 (disclosed).
stack max=1200000 What the plaintiff demands
- gray 1200000 $1,200,000 ;; Not an estimate of the loss
stack max=1200000 What counsel expects, up to $700,000
- green 400000 $400,000 ;; Accrued: the most likely
- (hatch) 300000 $300,000 ;; Disclosed
```

</MultipleChoice>

### What the Notes Disclose {/* #what-the-notes-disclose */}

<Picture name="notes" />

For an accrued loss, the note describes the nature of the accrual and, when needed to keep the statements from being misleading, the amount accrued. Use a descriptive name such as "estimated litigation liability," not "reserve." If it is reasonably possible that the loss will exceed the accrual, the note also gives the nature of the contingency and an estimate of the additional loss or range, or says that an estimate cannot be made. An unaccrued loss that is reasonably possible, or probable but not estimable, gets the same disclosure.

The note cannot wait until a matter is settled. From late 2014, the Justice Department investigated whether Mylan had overcharged Medicaid for the EpiPen. According to the SEC, Mylan's reports said nothing about the investigation until October 2016, when it announced a \$465 million settlement, but it should have disclosed the possible loss from the third quarter of 2015 and accrued one from the second quarter of 2016. In 2019, Mylan agreed to pay \$30 million to settle, without admitting or denying the [SEC's allegations](https://www.sec.gov/newsroom/press-releases/2019-194).

<Picture name="rainy-park" />

**General or unspecified business risks** are not contingencies. A possible recession, a tariff increase, or the chance of a future fire creates no present obligation, so it is neither accrued nor disclosed under contingency accounting rules. A board that wants to signal such a risk may **appropriate retained earnings**, but the appropriation stays in equity, and no cost or loss may ever be charged against it.

<MultipleChoice id="MCQ-FAR-00362">

Bear Co.'s board is concerned that a recession next year could cut sales, and it wants Bear's December 31, Year 1, financial statements to set aside \$1,000,000 for possible future losses. No loss event has occurred. Which of the following treatments is acceptable under U.S. GAAP?

- Accrue a \$1,000,000 loss and a liability for future losses
  > A possible recession is a general business risk, not a contingency. No present obligation exists, so no loss or liability may be accrued.
- Record an expense and an allowance that reduces Bear's assets
  > No asset has been impaired at year-end, so there is nothing to write down. An allowance for future losses is a reserve by another name.
- Appropriate retained earnings and charge later losses against it
  > The appropriation is allowed, but no cost or loss may ever be charged to it. Later losses go through the income statement.
- [o] Appropriate \$1,000,000 of retained earnings within equity
  > An appropriation moves part of retained earnings into a separate equity account to signal the board's concern. It does not affect income or liabilities.

General or unspecified business risks are not contingencies, so U.S. GAAP permits no accrual and requires no disclosure for them. A board that wants the risk visible may appropriate retained earnings: debit retained earnings and credit retained earnings appropriated, both within equity. When losses do occur, they are charged to income, and the appropriation is later returned to unappropriated retained earnings.

```drawing
id: FIG-FAR-01135
# An appropriation moves equity and changes no total
text: A table. Allowed?, If it accrued a loss: No; If it appropriates: Yes. Liabilities, If it accrued a loss: Up $1,000,000; If it appropriates: No change. Income, If it accrued a loss: Down $1,000,000; If it appropriates: No change. Total equity, If it accrued a loss: Down $1,000,000; If it appropriates: No change.
table | If it accrued a loss | If it appropriates
- Allowed? | No | Yes
- Liabilities | Up $1,000,000 | No change
- Income | Down $1,000,000 | No change
- (total) Total equity | Down $1,000,000 | __No change__
[phone]
table | Accrue | Appropriate
- Allowed? | No | Yes
- Liabilities | Up | No change
- Income | Down | No change
- (total) Total equity | Down | __No change__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00363">

At December 31, Year 1, Kodiak Corp. is the defendant in a suit seeking \$900,000. Counsel advises that a loss is probable, estimates it at \$150,000 to \$600,000, and names \$250,000 as the most likely amount. Kodiak accrues \$250,000 and reports it as an estimated litigation liability. What amount should Kodiak disclose as the reasonably possible loss in excess of the amount accrued?

- \$100,000
  > This is the excess of the best estimate over the minimum of the range. The disclosure looks above the accrual, up to the top of the range.
- [o] \$350,000
  > The range runs to \$600,000, so the loss could exceed the \$250,000 accrual by up to \$350,000.
- \$450,000
  > This is the width of the whole range, measured from the \$150,000 minimum. Kodiak has already accrued \$250,000, so only the amount above the accrual is additional.
- \$650,000
  > This measures from the \$900,000 the plaintiff seeks. A plaintiff's demand is not an estimate of the loss; the disclosure uses counsel's range.

For an accrued loss, the note describes the nature of the accrual and, if it is reasonably possible that the loss will exceed the amount accrued, gives an estimate of the additional loss or range. Kodiak accrues counsel's best estimate of \$250,000 and discloses a reasonably possible additional loss of up to \$600,000 - \$250,000 = \$350,000. The accrual carries a descriptive name such as "estimated litigation liability," not "reserve."

```drawing
id: FIG-FAR-01136
# What is accrued comes off the top of the range
text: A bar. The highest loss that counsel expects: $600,000: $250,000 (accrued: the most likely) and $350,000 (disclosed: up to this much more).
stack max=600000 The highest loss that counsel expects: $600,000
- gray 250000 $250,000 ;; Accrued: the most likely
- green 350000 $350,000 ;; Disclosed: up to this much more
```

</MultipleChoice>

### Unasserted Claims {/* #unasserted-claims */}

An **unasserted claim** is one that no one has made yet, although the event behind it has already happened: a defect the company has found but customers have not, or an injury the victim has not yet reported. Two questions are asked in order. First, is it **probable that a claim will be asserted**? If not, the matter is neither accrued nor disclosed, even if a claim would probably succeed. If assertion is probable, apply the usual test to the outcome: accrue a probable, estimable loss, and disclose a reasonably possible one.

In December, Polar Co. discovers that 400 space heaters it sold in the fall have a faulty thermostat. No customer has complained yet. Counsel expects claims once the defect is noticed and expects Polar to lose them, and Polar plans to replace every thermostat at \$125 each. Polar accrues \$50,000 (400 × \$125). Had counsel concluded that a claim was unlikely ever to be asserted, Polar would record and disclose nothing.

```drawing
id: FIG-FAR-00152
# An unasserted claim gets one more question
text: Two questions, in order. Will somebody probably make the claim? If not, there is no entry and no note. Is the loss probable, and can it be estimated? If not, it is disclosed, unless the loss is remote. With two yes answers, the loss is accrued.
slide: far/7.4/claims/2
stairs
- Will somebody // probably claim? | No > No entry, and no note
- Is the loss probable // and estimable? | No > Disclose it ;; Unless it is remote
- (end) Accrue it
```

Because a lawyer who volunteered a client's unasserted claims could invite them, the auditor's letter to counsel handles them differently: management lists the ones it considers probable of assertion, and the lawyer confirms an understanding instead of listing them. The [sample letter](../../aud/completing-the-audit-and-reporting/sample-audit-letters.mdx#audit-inquiry-letter-to-legal-counsel) in AUD includes one, which is disclosed but not accrued because an unfavorable outcome is only reasonably possible.

<MultipleChoice id="MCQ-FAR-00364">

In December, Year 1, Polar Co. discovers that a defect in kettles it sold that year can cause burns. No customer has made a claim. Counsel considers claims probable but a loss, of \$40,000 to \$120,000, only reasonably possible. How should Polar report the matter in its December 31, Year 1, financial statements?

- Accrue \$40,000 and disclose a possible additional loss of \$80,000
  > This treats the loss as probable. Assertion is probable, but the outcome is only reasonably possible, and a reasonably possible loss is disclosed, not accrued.
- [o] Disclose the matter and the range of loss, but accrue no loss
  > Because claims are probable of being asserted, Polar applies the usual test to the outcome. A reasonably possible loss calls for disclosure, with the estimated range, and no accrual.
- Disclose the matter, but omit the range so as not to invite claims
  > The note must give an estimate of the possible loss or range, or say that no estimate can be made. Keeping unasserted claims out of view is a concern of the lawyer's letter to the auditor, not of the financial statements.
- Neither accrue nor disclose the matter, because no claim has been made
  > An unasserted claim is left out only when assertion is not probable. Here counsel expects claims, so the matter is judged like any other loss contingency.

An unasserted claim is evaluated in two steps. First, is it probable that a claim will be asserted? If not, Polar neither accrues nor discloses it. Here assertion is probable, so the second step applies the usual likelihood test to the outcome. The loss is reasonably possible but not probable, so Polar discloses the nature of the matter and the \$40,000 to \$120,000 range and records no entry.

```drawing
id: FIG-FAR-01137
# A likely claim is not yet a likely loss
text: A table. Counsel's view, Will customers claim?: Probable; Will Polar lose?: Reasonably possible. So, Will customers claim?: Go on to the loss; Will Polar lose?: Disclose the range.
table | Will customers claim? | Will Polar lose?
- Counsel's view | Probable | Reasonably possible
- (total) So | Go on to the loss | __Disclose the range__
[phone]
table | The claim | The loss
- Counsel's view | Probable | Reasonably // possible
- (total) So | Go on | __Disclose__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00365">

In December, Year 1, Kodiak Corp. discovers that the brakes on 600 e-bikes it sold that year for \$1,800 each can fail. It has replaced the brakes on 100 of them at \$150 each, expensing the cost, and will replace the rest at the same cost. No customer has made a claim, but counsel expects claims and expects Kodiak to lose them. What amount should Kodiak accrue for this matter at December 31, Year 1?

- \$0
  > This waits for a claim. An unasserted claim is accrued when its assertion is probable and, once asserted, a loss is probable and reasonably estimable, as here.
- [o] \$75,000
  > The 500 e-bikes not yet repaired will cost \$150 each to fix, and both the assertion of claims and the loss are probable.
- \$90,000
  > This includes the 100 e-bikes already repaired. Their \$15,000 cost was paid and expensed in Year 1, so no obligation remains for them.
- \$900,000
  > This measures the loss at the e-bikes' selling price, as if Kodiak would refund every remaining sale. Kodiak plans to repair them, so the loss is the cost of the repairs.

An unasserted claim is evaluated in two steps. First, is it probable that a claim will be asserted? Counsel expects claims, so it is. Second, the usual test applies to the outcome: a loss is probable, and the planned repair cost is a reasonable estimate of it. Kodiak accrues 500 × \$150 = \$75,000:

```journal
Dec 31, Year 1
Dr. Loss from product defects[lo] 75,000
    Cr. Estimated liability for product defects[l] 75,000
```

```drawing
id: FIG-FAR-01138
# The bikes already fixed are already paid for
text: A bar. The 600 e-bikes: 100 (fixed) and 500 (still to fix at $150 each: $75,000).
stack max=600 The 600 e-bikes
- gray 100 100 ;; Fixed
- green 500 500 ;; Still to fix at $150 each: __$75,000__
```

</MultipleChoice>

#### One Event, Different Answers {/* #one-event-different-answers */}

One event can lead to several claims, and each is judged on its own. In November, Year 1, Black Bear Inc., which makes paper, learns that solvent from its old storage yard may have reached the wells of three farms. No farmer has complained. What it reports depends on what counsel thinks of the two questions:

| What counsel thinks | In the Year 1 statements |
|---|---|
| The farms use town water, and a claim is unlikely | Nothing, not even a note |
| The farms will claim, and a loss of \$50,000 to \$250,000 is reasonably possible | A note with the range |
| The farms will claim, and a loss is probable, most likely \$120,000 | A \$120,000 liability |

<Picture name="dump-drums" />

A claim by the government over a polluted site is different in one way. When the claim has been made, or is probable, and the company is linked to the site, the loss itself is presumed to be probable (see [Environmental Remediation Liabilities](#environmental-remediation-liabilities)). So a company that finds its own old drums, and knows that the state will act once it hears of them, cannot wait for the state's letter.

<RealExample logos="target" title="A claim that nobody had made yet">

In the last weeks of 2013, thieves took the numbers of about 40 million payment cards from Target. When its fiscal year ended on February 1, 2014, the card networks had not made a claim, but Target's notes said, "we believe it is probable that the payment card networks will make claims against us," and it recorded an amount for them. For more than 80 lawsuits that had already been filed, it recorded nothing, because it did not think that a loss was probable. Its costs for the breach that year were \$61 million, its insurance receivable was \$44 million, and its net expense was \$17 million ([Form 10-K for fiscal 2013](https://www.sec.gov/Archives/edgar/data/27419/000002741914000014/R26.htm)). So a claim that nobody had made was on the books, and claims in court were not: what counts is how likely the claim and the loss are, not whether the papers have arrived.

</RealExample>

<MultipleChoice id="MCQ-FAR-01575">

In December, Year 1, a water tank at a Grizzly Inc. plant burst and flooded three neighbors. A farm has sued, and counsel considers a \$70,000 loss reasonably possible but not probable. A school has made no claim, but counsel considers both a claim and a \$90,000 loss probable. A store has made no claim, and counsel considers one unlikely, although it would probably succeed and cost \$60,000. What total amount should Grizzly accrue at December 31, Year 1?

- \$70,000
  > This accrues the one claim that has been filed. A lawsuit alone does not make a loss probable, and a loss that is only reasonably possible is disclosed, not accrued.
- [o] \$90,000
  > The school has not made its claim, but the claim and the loss are both probable, and the loss can be estimated. Neither of the other two meets the test.
- \$150,000
  > This adds the store because its claim would probably succeed. The first question is whether a claim is probable. For the store it is not, so nothing is accrued.
- \$160,000
  > This adds the farm's suit to the school's claim. The farm's loss is only reasonably possible, so Grizzly describes the suit in the notes and accrues nothing for it.

One event can lead to several claims, and each is judged on its own likelihood, not on whether papers have been filed:

| Property | Claim | Loss | Year 1 statements |
|---|---|---|---|
| Farm | Filed | Reasonably possible | Disclose \$70,000 |
| School | Probable | Probable | Accrue \$90,000 |
| Store | Unlikely | Probable if claimed | Nothing |

So Grizzly accrues \$90,000, for a claim that nobody has made, and nothing for the one that is in court.

```drawing
id: FIG-FAR-01139
# Three neighbors, two questions
text: Questions in order. Is there a claim, or will there probably be one? If no: Store: nothing. Is a loss probable? If no: Farm: disclose $70,000. At the end: School: accrue $90,000.
fork
- Is there a claim, or will there probably be one? | No > Store: nothing
- Is a loss probable? | No > Farm: disclose $70,000
- (end) School: accrue $90,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01576">

In December, Year 1, Panda Industries found that drums it had buried at its plant were leaking solvent. It must tell the state in January, and counsel considers it probable that the state will demand a cleanup. Engineers estimate the cost at \$400,000 to \$700,000, with no best estimate. How should Panda report the leak at December 31, Year 1?

- [o] Accrue \$400,000, and disclose the possible additional loss
  > A claim is probable, and the site is Panda's own, so the loss is presumed to be probable. With no best estimate, Panda accrues the minimum of the range.
- Accrue \$550,000, the middle of the engineers' range
  > The middle of a range is not accrued just because it is in the middle. When no amount is a better estimate than any other, the minimum is accrued.
- Disclose the \$400,000 to \$700,000 range, with no accrual
  > This is the treatment of a loss that is only reasonably possible. When the government's claim is probable and the company is linked to the site, the loss is presumed to be probable.
- Neither accrue nor disclose it until the state makes a claim
  > A claim need not have been made. It is enough that one is probable, and the drums were already leaking at year-end.

For a polluted site, the loss is presumed to be probable when two things are true: a claim has been made or is probable, and the company is linked to the site. Panda buried the drums at its own plant, and the state will probably act once it is told. Panda therefore accrues the \$400,000 minimum in Year 1 and discloses a reasonably possible additional loss of up to \$300,000. It cannot wait for the state's letter.

```drawing
id: FIG-FAR-01140
# Two facts make the cleanup a probable loss
text: Questions in order. Will the state probably make a claim? If no: No loss presumed. Is Panda linked to the site? If no: No loss presumed. At the end: Accrue $400,000, the minimum.
fork
- Will the state probably make a claim? | No > No loss presumed
- Is Panda linked to the site? | No > No loss presumed
- (end) Accrue $400,000, the minimum
```

</MultipleChoice>

### Insurance and Other Recoveries {/* #insurance-and-other-recoveries */}

<Picture name="shield" />

An insurance policy, an indemnity from a supplier, or another party's share of a cleanup can make a loss less painful, but it does not make the liability smaller. The liability is measured on its own. The recovery is a separate **asset**, recognized only when it is **probable**, and only up to the amount of the loss recognized; any recovery expected above that amount is a gain contingency. On the balance sheet the two are reported **gross**. The company owes the plaintiff and the insurer owes the company, so the conditions for offsetting, which require amounts owed between the same two parties, are almost never met. In the income statement, the recovery may reduce the related loss.

Suppose Kodiak's policy covers the lawsuit above a \$75,000 deductible and the insurer has accepted the claim. Kodiak reports the \$200,000 liability and a \$125,000 insurance receivable separately, and its net expense is \$75,000. Netting them into a \$75,000 liability would understate both assets and liabilities by \$125,000.

```drawing
id: FIG-FAR-00153
# The two amounts are owed by, and to, different parties
text: The insurer owes Kodiak $125,000, which is an asset. Kodiak owes the plaintiff $200,000, which is a liability. The insurer and the plaintiff are different parties, so the two amounts are not netted.
slide: far/7.4/insurance/2
svg w=1800 h=350
<g><picture name="insurance" x="170" y="250" width="260" height="240" /><text x="170" y="310" text-anchor="middle" font-weight="500">Insurer</text></g>
<g><picture name="office" x="904" y="250" width="240" height="240" /><text x="904" y="310" text-anchor="middle" font-weight="500">Kodiak</text></g>
<g><picture name="hurt-guest" x="1638" y="250" width="240" height="240" /><text x="1638" y="310" text-anchor="middle" font-weight="500">Plaintiff</text></g>
<road y="130" from="330" to="750" />
<road y="130" from="1060" to="1480" class="green" />
<g><text x="540" y="200" text-anchor="middle" font-weight="500">Owes $125,000</text><text class="ax" x="540" y="250" text-anchor="middle">Kodiak's asset</text></g>
<g><text x="1270" y="200" text-anchor="middle" font-weight="500">Owes $200,000</text><text class="ax" x="1270" y="250" text-anchor="middle">Kodiak's liability</text></g>
[phone]
svg h=640
<g><picture name="insurance" x="110" y="200" width="200" height="190" /><text x="110" y="254" text-anchor="middle" font-weight="500">Insurer</text></g>
<g><picture name="office" x="710" y="200" width="190" height="190" /><text x="710" y="254" text-anchor="middle" font-weight="500">Kodiak</text></g>
<road y="80" from="230" to="600" />
<g><text x="415" y="145" text-anchor="middle" font-weight="500">Owes $125,000</text><text class="ax" x="415" y="192" text-anchor="middle">Kodiak's asset</text></g>
<g><picture name="office" x="110" y="550" width="190" height="190" /><text x="110" y="604" text-anchor="middle" font-weight="500">Kodiak</text></g>
<g><picture name="hurt-guest" x="710" y="550" width="190" height="190" /><text x="710" y="604" text-anchor="middle" font-weight="500">Plaintiff</text></g>
<road y="430" from="230" to="600" class="green" />
<g><text x="415" y="495" text-anchor="middle" font-weight="500">Owes $200,000</text><text class="ax" x="415" y="542" text-anchor="middle">Kodiak's liability</text></g>
```

<MultipleChoice id="MCQ-FAR-00366">

Kodiak Partners is the defendant in a product liability suit over an accident in Year 1. At December 31, Year 1, counsel advises that a loss is probable and that \$500,000 is the best estimate. Before year-end, Kodiak's insurer accepted coverage of the claim in writing, subject to a \$150,000 deductible and a \$2,000,000 policy limit. What amounts should Kodiak report as a litigation liability and an insurance receivable, respectively, in its December 31, Year 1, balance sheet?

- \$150,000; \$0
  > This nets the recovery against the liability and reports only the deductible. Kodiak owes the plaintiff and the insurer owes Kodiak, so the two amounts are reported gross.
- \$500,000; \$0
  > This leaves out the recovery. A recovery that is probable, as the insurer's written acceptance makes this one, is recognized as a separate asset.
- \$500,000; \$150,000
  > This records the deductible as the receivable. The deductible is the part of the loss Kodiak bears itself; the insurer pays the rest.
- [o] \$500,000; \$350,000
  > The liability is the \$500,000 best estimate, measured on its own, and the probable recovery is the loss less the deductible, reported separately as an asset.

Kodiak accrues the probable, estimable loss at its best estimate, \$500,000. The insurer's acceptance makes a recovery probable, so Kodiak also recognizes a receivable for \$500,000 - \$150,000 = \$350,000, which does not exceed the loss recognized; the policy limit is not reached. Offsetting requires amounts owed between the same two parties, so the liability and the receivable are reported gross, while in the income statement the recovery reduces the loss to a net \$150,000:

```journal
Dec 31, Year 1
Dr. Litigation loss[lo] 150,000
Dr. Insurance receivable[a] 350,000
    Cr. Litigation liability[l] 500,000
```

```drawing
id: FIG-FAR-01141
# The insurer pays part, but Kodiak owes all of it
text: Bars to compare. Litigation liability: $500,000 (owed to the plaintiff). Who bears the loss: $350,000 (the insurer: a receivable) and $150,000 (kodiak: the deductible).
stack max=500000 Litigation liability
- dark 500000 $500,000 ;; Owed to the plaintiff
stack max=500000 Who bears the loss
- green 350000 $350,000 ;; The insurer: a receivable
- gray 150000 $150,000 ;; Kodiak: the deductible
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00367">

At December 31, Year 1, counsel considers a loss on a product liability suit against Grizzly Inc. probable and estimates it at \$400,000 to \$1,000,000, with no best estimate. Grizzly's insurer has accepted coverage in writing, with no deductible and a \$2,000,000 policy limit. What amount should Grizzly report as an insurance receivable in its December 31, Year 1, balance sheet?

- \$0
  > This leaves out the recovery. The insurer's written acceptance makes it probable, so Grizzly recognizes it as a separate asset, neither ignored nor netted against the liability.
- [o] \$400,000
  > Grizzly accrues the \$400,000 minimum of the range, and a probable recovery is recognized only up to the amount of the loss recognized.
- \$700,000
  > This is the midpoint of the range. With no best estimate, Grizzly accrues the minimum, and the receivable cannot exceed the loss recognized.
- \$1,000,000
  > This is what the insurer would pay if the loss reached the top of the range. A recovery expected above the \$400,000 loss recognized is a gain contingency, not an asset.

With no best estimate, Grizzly accrues the \$400,000 minimum and discloses a reasonably possible additional loss of up to \$600,000. A probable recovery is recognized as a separate asset, but only up to the loss recognized, so the receivable is \$400,000; any larger recovery if the loss grows is a gain contingency. The liability and the receivable are reported gross, and the net loss in the income statement is \$0.

```drawing
id: FIG-FAR-01142
# The receivable can be no larger than the recorded loss
text: Bars to compare. The loss: $400,000 (accrued) and $600,000 (only disclosed). The receivable from the insurer: $400,000 (stops at the accrued loss).
stack max=1000000 The loss
- gray 400000 $400,000 ;; Accrued
- (hatch) 600000 $600,000 ;; Only disclosed
stack max=1000000 The receivable from the insurer
- green 400000 $400,000 ;; Stops at the accrued loss
```

</MultipleChoice>

#### When a Recovery Becomes Probable {/* #when-a-recovery-becomes-probable */}

The loss and the recovery are judged by the same word, but apart, and often in different years. A company may have to record the whole loss in Year 1 and wait until Year 2 for the asset. These points decide when it goes on the books, and for how much:

- **The other side agrees.** An insurer that has accepted the claim in writing, and can pay, makes a recovery probable. The cash does not have to have arrived.
- **The other side says no.** When the claim for the recovery is disputed or in court, the recovery is presumed not to be probable. Unless strong evidence shows otherwise, there is no asset, and the company reports the whole loss.
- **It is not only insurance.** The same test applies to a claim against a supplier, an earlier owner of a site, or another company that caused part of the damage.
- **The cost of getting it.** Legal fees to pursue a recovery are not part of the liability for the loss. They are expensed as incurred until the recovery is probable and on the books, and any that are still to come then count in measuring it.
- **Where it shows.** The receivable is an asset of its own. In the income statement, a recovery of cleanup costs goes on the same line as the costs.

<RealExample logos="norfolk-southern" title="The costs came first, the insurance later">

In February 2023, a Norfolk Southern train derailed in East Palestine, Ohio. For that year, the railroad recorded \$1,217 million of costs, \$836 million of them for the environmental cleanup, and it recognized \$101 million of insurance. The difference is the \$1,116 million line on [its income statement](../financial-statement-presentation/income-statement.md#income-from-continuing-operations). Its notes said that more would be "reflected in future periods in which recovery is considered probable." It recognized another \$650 million in 2024 and \$338 million in 2025 ([Form 10-K for 2023](https://www.sec.gov/Archives/edgar/data/702165/000070216524000005/R26.htm); [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/702165/000162828026006268/R28.htm)). So most of the insurance went on the books in later years, as it became probable.

</RealExample>

<MultipleChoice id="MCQ-FAR-01577">

In Year 1, Kodiak Corp. accrued \$500,000 to clean up a site and spent \$20,000 on legal fees to sue the site's earlier owner, which denied owing a share. In September, Year 2, after Kodiak issued its Year 1 statements, the earlier owner, which is financially sound, agreed in writing to pay \$350,000. It paid in January, Year 3. By what amounts do these matters decrease Year 1 and increase Year 2 pretax income, respectively?

- \$170,000; \$0
  > This records the recovery in Year 1, with the loss. The earlier owner disputed the claim then, so a recovery was presumed not to be probable.
- \$500,000; \$330,000
  > This holds back the \$20,000 of legal fees and sets it against the recovery. The cost of pursuing a recovery is expensed as incurred until the recovery is probable.
- \$520,000; \$0
  > This waits for the cash in Year 3. The written agreement of a party that can pay makes the recovery probable, so it belongs to Year 2.
- [o] \$520,000; \$350,000
  > Year 1 bears the whole loss and the legal fees. The recovery becomes probable when the earlier owner agrees to pay, so Kodiak recognizes it in Year 2.

The loss and the recovery are judged apart, and here they fall in different years. In Year 1 the loss is probable, but the claim against the earlier owner is disputed, so there is no asset, and the fees to pursue it are an expense: \$500,000 + \$20,000 = \$520,000. The agreement in September, Year 2, makes the recovery probable. It came after the Year 1 statements were issued, so it is news of Year 2:

```journal
Sep, Year 2
Dr. Receivable from earlier owner[a] 350,000
    Cr. Environmental remediation expense[x] 350,000
```

The cash in Year 3 only settles the receivable.

```drawing
id: FIG-FAR-01143
# The agreement, not the cash, brings the money back
text: A timeline. During Year 1: Expenses of $520,000. Statements issued: Year 1 is closed. September, Year 2: Agreement: $350,000 back. January, Year 3: Only cash moves.
timeline 0..26 pad=100
- 1 w=440 During Year 1 ;; Expenses of $520,000
- 9 ^ w=460 Statements issued ;; Year 1 is closed
- 17 w=460 September, Year 2 ;; Agreement: __$350,000 back__
- 24 w=380 January, Year 3 ;; Only cash moves
```

</MultipleChoice>

### Events After the Balance Sheet Date {/* #events-after-the-balance-sheet-date */}

<Picture name="calendar" />

The likelihood test is applied as of the balance sheet date, but evidence keeps arriving until the statements are issued (or, for an entity that is not an SEC filer, available to be issued). Information in that window about a condition that **existed at year-end** is used to decide whether to accrue and how much. If Kodiak settles its lawsuit on February 10 for \$260,000, before its statements are issued, the settlement is the best evidence of the year-end loss: Kodiak accrues \$260,000, an increase of \$60,000 over the \$200,000 minimum. A loss from an event **after** year-end, such as a lawsuit over a January accident, is never accrued in the year-end statements. It is disclosed if leaving it out would make the statements misleading.

In a simulation, the facts usually come from documents such as a letter from the company's lawyer, board minutes, or a contract. Read them for three things: the likelihood of loss, any estimate or range, and when the underlying event happened. What counts is when the event behind the claim occurred, not when the claim was filed or the notice arrived. The [Subsequent Events](../special-topics-and-transactions/subsequent-events.md#type-i-recognized-subsequent-events) chapter covers that timing.

<MultipleChoice id="MCQ-FAR-00368">

Cub Entertainment's financial statements for the year ended December 31, Year 1, will be issued on March 10, Year 2. Which of the following should Cub accrue as a liability in its December 31, Year 1, balance sheet?

- A loss on a suit over a January, Year 2, accident that counsel expects Cub to lose
  > The accident happened after year-end, so no condition existed at the balance sheet date. Cub discloses the suit if leaving it out would make the statements misleading, but it does not accrue it.
- A loss on a suit over a Year 1 accident that counsel considers reasonably possible
  > A loss that is reasonably possible but not probable is disclosed with an estimate or range, not accrued, whenever the underlying event occurred.
- [o] A loss on a suit over a Year 1 accident that Cub settled in February, Year 2
  > The accident, and so the condition, existed at year-end. The settlement, reached before the statements are issued, is the best evidence of the loss at December 31, Year 1, so Cub accrues it.
- The balance due on a noncancelable Year 1 contract for a ride to be delivered in Year 2
  > This is an unexecuted commitment. Neither party has performed, so Cub discloses the commitment if it is significant but records no liability.

Information that arrives after year-end but before the statements are issued is used to measure conditions that existed at the balance sheet date. The settlement of a suit over a Year 1 accident shows the loss that existed at December 31, Year 1, so Cub accrues the settlement amount. A suit over an accident after year-end is a nonrecognized subsequent event, a reasonably possible loss is disclosed only, and an unexecuted purchase commitment is disclosed rather than recorded.

```drawing
id: FIG-FAR-01144
# The accident came before year-end, and so did the loss
text: Questions in order. Did the accident happen by December 31? If no: January accident: a Year 2 event. Is the loss probable? If no: Reasonably possible suit: disclose. At the end: Settled suit: accrue it.
fork
- Did the accident happen by December 31? | No > January accident: a Year 2 event
- Is the loss probable? | No > Reasonably possible suit: disclose
- (end) Settled suit: accrue it
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00369">

On February 10, Year 2, Panda Industries settled for \$240,000 a suit over a Year 1 injury. At December 31, Year 1, counsel had considered a loss of \$100,000 to \$300,000 probable, with no best estimate. On January 25, Year 2, a fire destroyed an uninsured warehouse with a carrying amount of \$500,000. Panda will issue its Year 1 statements on March 15, Year 2. What total loss should Panda report for these matters for Year 1?

- \$100,000
  > This accrues the minimum of counsel's year-end range. The February settlement, reached before the statements are issued, is better evidence of the loss that existed at year-end.
- \$200,000
  > This is the midpoint of counsel's range. A midpoint is never accrued just because it is in the middle, and here the settlement gives the actual amount of the year-end loss.
- [o] \$240,000
  > The injury happened in Year 1, so the settlement measures the loss that existed at year-end. The fire happened after year-end and is not accrued.
- \$740,000
  > This adds the fire loss. The fire occurred after December 31, Year 1, so Panda discloses it if leaving it out would mislead, but it does not recognize it in Year 1.

The likelihood test is applied at the balance sheet date, but information received before the statements are issued about a condition that existed at year-end is used to measure it. The injury existed at December 31, Year 1, and the \$240,000 settlement is the best evidence of the loss, so Panda accrues \$240,000 rather than the \$100,000 minimum. The fire is an event after year-end, so its loss belongs to Year 2.

```drawing
id: FIG-FAR-01145
# One piece of news reaches back, and one does not
text: A timeline. December 31, Year 1: The injury exists. January 25: Fire: a Year 2 loss. February 10: Settled: $240,000 in Year 1. March 15: Statements issued.
timeline 0..10 pad=120
- 0 w=420 December 31, Year 1 ;; The injury exists
- 3.4 ^ w=460 January 25 ;; Fire: a Year 2 loss
- 5.6 w=460 February 10 ;; Settled: __$240,000 in Year 1__
- 10 ^ w=420 March 15 ;; Statements issued
```

</MultipleChoice>

### Settlements After the Statements Are Issued {/* #settlements-after-the-statements-are-issued */}

<Picture name="hourglass" />

The window for using new evidence closes when the statements are issued (or available to be issued). If a matter settles later for a different amount, the earlier statements are not restated. The accrual was the best estimate the information then allowed, so the difference is a **change in accounting estimate**, recognized in income in the period of the settlement. Restatement is reserved for an **error**, such as an accrual that ignored information that was available when the statements were prepared.

Suppose instead that Kodiak issues its Year 1 statements on March 1, Year 2, with the \$200,000 minimum accrued, and settles the suit in August, Year 2, for \$260,000. Kodiak's Year 1 statements stand, and the extra \$60,000 is a Year 2 loss:

```journal
Aug, Year 2
Dr. Litigation liability[l] 200,000
Dr. Litigation loss[lo] 60,000
    Cr. Cash[a] 260,000
```

```drawing
id: FIG-FAR-00154
# The day the statements are issued divides the two years
text: A timeline. Kodiak's year ends on December 31, and it issues its Year 1 statements on March 1, Year 2. If it settles for $260,000 on February 10, before they are issued, the whole $260,000 is a Year 1 loss. If it settles in August, the $200,000 in the Year 1 statements stands, and the other $60,000 is a Year 2 loss.
slide: far/7.4/after
timeline 0..10 pad=0
- 1.2 ^ w=360 December 31, Year 1 ;; The year ends
- 3.1 w=460 February 10: settled // for $260,000 ;; $260,000 in Year 1
- 5 ^ w=420 March 1, Year 2 ;; The statements are issued
- 8 w=460 August: settled // for $260,000 ;; $200,000 in Year 1, // $60,000 in Year 2
- span green 1.2..5 News of the suit counts in Year 1
- span gray 5..10 News of the suit counts in Year 2
```

A settlement below the accrual works the same way in reverse: the excess liability is removed with a credit to income (usually by reducing the litigation loss) in the year of settlement.

<MultipleChoice id="MCQ-FAR-00370">

At December 31, Year 1, counsel considered a loss on a suit against Polar Co. probable and estimated it at \$300,000 to \$800,000, with no best estimate. Polar issued its Year 1 financial statements on March 1, Year 2, and settled the suit for \$450,000 in July, Year 2. What amounts should Polar report as litigation loss for Year 1 and for Year 2, respectively?

- \$0; \$450,000
  > This waits for the settlement to record any loss. At December 31, Year 1, the loss was probable and the minimum of the range was a reasonable estimate, so it was accrued then.
- [o] \$300,000; \$150,000
  > Polar accrued the \$300,000 minimum in Year 1. The settlement came after the statements were issued, so the extra \$150,000 is a change in estimate reported in Year 2.
- \$300,000; \$450,000
  > This counts \$300,000 of the loss twice. The settlement first uses up the \$300,000 liability already accrued; only the excess is a Year 2 expense.
- \$450,000; \$0
  > This restates Year 1 with hindsight. The settlement came after the Year 1 statements were issued, so it is new information, accounted for in Year 2 as a change in estimate.

At December 31, Year 1, the loss was probable and the range gave no best estimate, so Polar accrued the \$300,000 minimum. Because the July settlement came after the statements were issued, it is not used to adjust Year 1. Polar records the payment against the \$300,000 liability and reports the \$150,000 difference as a Year 2 loss. Had the suit settled before March 1, Year 2, the settlement would have been evidence of the year-end condition, and Polar would have accrued \$450,000 in Year 1.

```drawing
id: FIG-FAR-01146
# The settlement uses up the accrual first
text: A bar. The $450,000 settlement: $300,000 (accrued in Year 1) and $150,000 (a Year 2 loss).
stack max=450000 The $450,000 settlement
- gray 300000 $300,000 ;; Accrued in Year 1
- green 150000 $150,000 ;; A Year 2 loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00371">

Polar Co. issued its Year 1 financial statements on March 1, Year 2, with a \$300,000 litigation accrual. In August, Year 2, the suit settled for \$500,000. Which of the following facts would require Polar to restate its Year 1 financial statements rather than report the \$200,000 difference as a Year 2 loss?

- [o] The accrual ignored counsel's year-end estimate of a \$500,000 loss
  > An accrual that ignored information available when the statements were prepared is an error, and an error is corrected by restating the Year 1 statements.
- The settlement amount was above the top of counsel's year-end range
  > A settlement outside the range is still new information that arose after the statements were issued. The accrual was the best estimate then available, so the difference is a change in estimate.
- The accrual was the minimum of a range with no better estimate in it
  > Accruing the minimum when no amount in the range is a better estimate is what U.S. GAAP requires. A higher settlement later is a change in estimate.
- The suit settled after a witness changed testimony in July, Year 2
  > A witness's new testimony in Year 2 is new information. The difference is recognized in Year 2, the period of the settlement.

When a matter settles after the statements are issued for an amount different from the accrual, the difference is normally a change in accounting estimate, recognized in income in the period of the settlement, because the accrual was the best estimate the information then allowed. Restatement is reserved for an error, such as an accrual that ignored information available when the statements were prepared. Only the ignored estimate from counsel makes Polar's \$300,000 accrual an error.

```drawing
id: FIG-FAR-01147
# Was it new information, or information ignored?
text: A table. At year-end, Change in estimate: The best estimate then; Error: Counsel's estimate ignored. Later, Change in estimate: New facts come in; Error: Nothing new. The $200,000, Change in estimate: A Year 2 loss; Error: Restate Year 1.
table | Change in estimate | Error
- At year-end | The best estimate then | Counsel's estimate ignored
- Later | New facts come in | Nothing new
- (total) The $200,000 | A Year 2 loss | __Restate Year 1__
[phone]
table | Estimate | Error
- At year-end | The best // one then | Counsel // ignored
- Later | New facts | Nothing new
- (total) The $200,000 | Year 2 loss | __Restate // Year 1__
```

</MultipleChoice>

### Environmental Remediation Liabilities {/* #environmental-remediation-liabilities */}

<Picture name="farm-well" />

Contaminated soil and groundwater are among the most common loss contingencies, and environmental remediation rules apply the general loss contingency framework to them with a few refinements. A company accrues a remediation liability when a loss is probable and can be reasonably estimated. When a claim has been asserted, or is probable of assertion, and the company is associated with the site (it owned or operated the site, or sent or carried hazardous waste there), an unfavorable outcome is presumed to be probable. Being named a potentially responsible party (PRP) for such a site usually settles the question. The estimate often starts as a range and narrows as studies progress, and the best estimate, or the minimum when no amount is better, is accrued as usual.

Three measurement points are specific to cleanups. First, PRPs are usually jointly and severally liable, so the government could collect the whole cost from any one of them. Each accrues its allocable share, plus its share of any amount that other PRPs or the government will not pay, for example because a PRP is insolvent. Second, the estimate includes the incremental direct costs of the remediation (outside engineers and consultants, contractors, government oversight, and post-remediation monitoring the plan requires) and the compensation of employees expected to spend a significant amount of time directly on it. Third, the accrual is not discounted unless the amount and timing of the payments are fixed or reliably determinable, and a probable recovery from an insurer or another party is a separate asset.

<Picture name="fourth-chair" />

Bear Co. is one of four PRPs at a former landfill. The best estimate of the total cleanup cost is \$2,000,000, and Bear's allocable share is 30%. A PRP with a 20% share is insolvent, and the three paying parties, who hold 80% of the shares, will absorb its \$400,000 in proportion to their own shares. Bear accrues \$600,000 + (30/80 × \$400,000) = \$750,000:

```journal
Dec 31, Year 1
Dr. Environmental remediation expense[x] 750,000
    Cr. Environmental remediation liability[l] 750,000
```

```drawing
id: FIG-FAR-00155
# Three parties pay for the one that cannot
text: Two bars of the $2,000,000 cleanup. By shares, Bear has $600,000 (30%), the two other paying parties have $1,000,000 (50%), and the insolvent party has $400,000 (20%). In the end, Bear pays $750,000 and the two others pay $1,250,000.
slide: far/7.4/cleanup/3
stack max=2000000 Shares of the $2,000,000 cleanup
- green 600000 $600,000 ;; Bear: 30%
- gray 1000000 $1,000,000 ;; Two others: 50%
- (hatch) 400000 $400,000 ;; Insolvent: 20%
stack max=2000000 Who pays
- green 750000 $750,000 ;; Bear: $600,000 + $150,000
- gray 1250000 $1,250,000 ;; Two others: $1,000,000 + $250,000
```

A remediation liability is not an [asset retirement obligation](./current-liabilities.md#asset-retirement-obligations-asc-410-20). An ARO comes from the normal operation of a long-lived asset, such as a legal duty to cap a landfill or remove a platform at the end of its life, and its fair value is added to the asset's cost. A remediation liability comes from improper operation, such as a leak or a spill, so its cost is expensed.

```drawing
id: FIG-FAR-00156
# Did it come from normal use, or did something go wrong?
text: Two obligations. Taking out a well at the end of its life comes from normal use, so it is an asset retirement obligation, and its cost is added to the asset. A leak or a spill means something went wrong, so it is a remediation liability, and its cost is an expense.
slide: far/7.3/why/4
buckets h=210
- ![oil-pump] Normal use
  - Taking out a well at the end of its life
  - Asset retirement obligation: // __add it to the asset__
- ![tank-leak] Something went wrong
  - Cleaning up after a leak or a spill
  - Remediation liability: // __expense it__
```

<MultipleChoice id="MCQ-FAR-00372">

Four companies, including Grizzly Inc., have been named responsible for cleaning up a landfill to which they sent waste. The best estimate of the cost, including required post-remediation monitoring, is \$1,200,000, with no fixed payment schedule. Grizzly's agreed share is 25%. One party, with a 20% share, is insolvent, and the others will absorb its share in proportion to their own. What amount should Grizzly report as an environmental remediation liability at December 31, Year 1?

- \$300,000
  > This is Grizzly's own 25% share only. The accrual also includes Grizzly's share of amounts that other responsible parties will not pay, such as the insolvent party's share.
- \$360,000
  > This applies Grizzly's 25% to the insolvent party's \$240,000. The paying parties hold 80% of the shares between them, so Grizzly absorbs 25/80 of it, not 25%.
- [o] \$375,000
  > Grizzly's \$300,000 share plus 25/80 of the insolvent party's \$240,000 (\$75,000), undiscounted because the timing of the payments is not fixed.
- \$1,200,000
  > This accrues the whole cleanup because the parties are jointly and severally liable. Each party accrues its allocable share, plus its share of what others will not pay.

Grizzly's allocable share is 25% × \$1,200,000 = \$300,000. The insolvent party's share is 20% × \$1,200,000 = \$240,000, and the paying parties, holding 80% of the shares, absorb it in proportion: 25/80 × \$240,000 = \$75,000. The liability is \$300,000 + \$75,000 = \$375,000. The required monitoring is part of the estimate, and the accrual is not discounted because the payment schedule is not fixed.

```drawing
id: FIG-FAR-01148
# Grizzly pays its own share and part of another
text: A bar. Grizzly's $375,000 liability: $300,000 (its own 25%) and $75,000 (25/80 of the insolvent $240,000).
stack max=375000 Grizzly's $375,000 liability
- gray 300000 $300,000 ;; Its own 25%
- green 75000 $75,000 ;; 25/80 of the // insolvent $240,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00373">

Which of the following obligations should Panda Industries account for as an environmental remediation liability rather than as an asset retirement obligation?

- Capping a landfill when it stops accepting waste, as its permit requires
  > The permit creates a legal duty that comes from operating the landfill normally. That is an asset retirement obligation, measured at fair value and added to the landfill's cost.
- [o] Cleaning up solvent that leaked from a corroded tank at a plant
  > A leak is improper operation of the tank. The cleanup is a remediation liability, accrued and expensed when it is probable and reasonably estimable, not capitalized.
- Dismantling a nuclear plant when its operating license expires
  > The law requires decommissioning at the end of the plant's normal life, so it is an asset retirement obligation.
- Removing an offshore platform at the end of its lease, as the lease requires
  > A contract can create the legal duty too. Removal at the end of the platform's normal use is an asset retirement obligation.

Both kinds of obligation are legal duties to spend money on a long-lived asset, but they come from different events. An asset retirement obligation arises from acquiring, building, or normally operating an asset, so its fair value is capitalized as part of the asset's cost and expensed through depreciation and accretion. An environmental remediation liability arises from improper operation, such as a leak or spill, and is accrued and expensed under the loss contingency rules. Only the solvent leak is improper operation.

</MultipleChoice>

#### What Goes Into the Estimate {/* #what-goes-into-the-estimate */}

The liability holds what the cleanup itself will cost the company, including the work of deciding what has to be done and who pays for it. The costs of running a business, and of getting money back, stay out:

| Cost | In the liability? |
|---|---|
| Outside engineers who study the site | Yes |
| Contractors who remove and treat the soil | Yes |
| The government's costs of overseeing the work | Yes |
| Water tests after the cleanup, when the plan requires them | Yes |
| Lawyers who help decide what cleanup is required, or how the companies split it | Yes |
| The company's own employees, for the time they are expected to spend directly on it, when that time is significant | Yes: pay and benefits |
| Lawyers who sue an insurer or another company to get money back | No: expense as incurred, until the recovery is probable |
| Lawyers who defend the company against other claims, such as a neighbor's suit over an illness | No: they follow the company's policy for legal costs |
| Permits and tests that a running factory needs anyway | No: an ordinary operating cost |

For the cost of defending a lawsuit, U.S. GAAP leaves a company a choice. It expenses the fees as they are incurred, or it includes its estimate of them in the loss that it accrues. It keeps to that policy from year to year, and discloses it when the amounts are material.

<Picture name="soil-sample" />

Three more points decide the amount:

- **Part of it may come first.** At the start, often the only cost that anybody can estimate is the study of the site. The company records its share of that, as the minimum, and says in the notes that more will follow. It cannot wait forever: once the study that compares the ways to clean up is substantially complete, it should record at least a minimum for the whole cleanup, even if the shares and the recoveries are still being argued about.
- **Today's laws, and the prices of the day the work is done.** The estimate rests on laws and rules already in force. It is what the work is expected to cost when it is done, so it allows for rising prices.
- **Discounting is a choice, with a condition.** When the amount and the timing of the payments are fixed or reliably determinable, the company may report the present value. The SEC staff adds that the rate should be no higher than the rate on risk-free investments of about the same length. Suppose a company has signed to pay \$500,000 at the end of each of the next three years. At 4%, it could report \$500,000 × 2.775091 = \$1,387,546 in place of \$1,500,000. An estimate that is still a range fails the condition, and is not discounted.

```drawing
id: FIG-FAR-00157
# What can be recorded grows as the work goes on
text: A timeline of a cleanup in four steps. When the study begins, the company records its part of the cost of the study. When the study is almost done, it records at least a minimum for the whole cleanup. The work and the water tests come after that.
slide: far/7.5/amount/3
timeline 0..10
- 0.8 w=300 The study // begins ;; Record its part of the study
- 4.2 w=330 The study // is almost done ;; Record a minimum // for the __whole cleanup__
- 7 w=260 The work
- 9.3 w=260 The tests
```

<MultipleChoice id="MCQ-FAR-01578">

The state has named Polar Co. and two other companies responsible for cleaning up a former dump. Polar can reasonably estimate its share of each of the following costs. Which of the following should Polar include in its environmental remediation liability at December 31, Year 1?

- Lawyers' fees to sue an insurer for part of the cost of the cleanup
  > The cost of getting money back is not a cost of the cleanup. Polar expenses these fees as incurred until the recovery is probable.
- Lawyers' fees to defend a neighbor's suit over an illness
  > This suit is a separate matter, and defending it cleans up nothing. The fees follow Polar's policy for legal costs, outside the remediation liability.
- Fees for the yearly water permit that Polar's own plant needs
  > A running plant needs the permit with or without the cleanup, so the fees are an ordinary operating cost.
- [o] Lawyers' fees to settle how the three companies split the cost
  > Deciding who pays for the cleanup is part of the work of cleaning up, so these fees belong in the liability, as do fees to decide what cleanup is required.

The liability holds what the cleanup itself will cost, including the work of deciding what has to be done and who pays for it. That takes in the study of the site, the contractors, the government's oversight, required tests afterward, and legal work on the scope of the cleanup or on the companies' shares. The costs of recovering money, defending other claims, and running a business stay out. So the same law firm may send Polar one bill that is in the liability and another that is not.

```drawing
id: FIG-FAR-01149
# Some legal fees are part of the cleanup, and some are not
text: In the liability: Studying the site; Doing the work; Settling who pays what. Left out: Suing the insurer; Defending a neighbor's suit; Running Polar's own plant.
buckets
- In the liability
  - Studying the site
  - Doing the work
  - __Settling who pays what__
- Left out
  - Suing the insurer
  - Defending a neighbor's suit
  - Running Polar's own plant
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01579">

In Year 1, the state named Grizzly Inc. and two other companies, all able to pay, responsible for a polluted site. Grizzly's share is 30%. Engineers have begun a study that will cost \$400,000, and the companies have paid \$100,000 of it, each according to its share. The cost of the cleanup itself cannot be estimated yet. What amount should Grizzly report as a remediation liability at December 31, Year 1?

- \$0
  > This waits until the whole cost can be estimated. The study is part of the cleanup's cost, and its amount is known, so Grizzly accrues its share as the minimum.
- [o] \$90,000
  > This is 30% of the \$300,000 of the study's cost that is still to be paid. The notes say that more will follow and that it cannot be estimated yet.
- \$120,000
  > This is 30% of the whole \$400,000. Grizzly has already paid its \$30,000 of the first \$100,000, so that part is no longer owed.
- \$300,000
  > This accrues everything still to be paid for the study. All three companies can pay, so Grizzly accrues only its own 30%.

A company does not wait for a full estimate when part of the cost can be estimated. At the start, that part is often only the study of the site. Grizzly's share of the study is 30% × \$400,000 = \$120,000, and it has paid 30% × \$100,000 = \$30,000, so it still owes \$90,000. Once the study is substantially complete, Grizzly should accrue at least a minimum for the whole cleanup.

```drawing
id: FIG-FAR-01150
# The liability starts with the study
text: A bar. Grizzly's 30% of the $400,000 study: $30,000 (paid) and $90,000 (still owed). The cleanup itself is added once it can be estimated.
stack max=120000 Grizzly's 30% of the $400,000 study
- gray 30000 $30,000 ;; Paid
- green 90000 $90,000 ;; Still owed
small The cleanup itself is added once it can be estimated.
```

</MultipleChoice>

#### A Shared Cleanup From Start to Finish {/* #a-shared-cleanup-from-start-to-finish */}

<Picture name="drum-delivery" />

Years ago, Black Bear Inc. and three other companies sent drums of old solvent to the same dump beside a river. In Year 1, the state names all four as responsible for the cleanup. By December 31, Year 1, these facts are known:

- The engineers' study of the site will cost \$300,000, the state's oversight \$150,000, and the water tests that the plan requires after the cleanup \$450,000.
- The contractors will cost \$2,100,000 to \$2,900,000, and no amount in between is a better estimate.
- Black Bear's share is 40%. Two other companies have 30% and 10%. The fourth, with 20%, is bankrupt and will pay nothing.
- One of Black Bear's own engineers will spend half of next year on the cleanup. Her pay and benefits are \$200,000 a year.
- An insurer whose old policy covers the site has agreed in writing to pay Black Bear \$900,000.
- Neither the amounts nor the dates of the payments are fixed.

The state has made its claim, and Black Bear is linked to the site, so a loss is presumed to be probable. The amount, a step at a time:

| Step | Amount |
|---|---:|
| The cleanup, with the contractors at the low end: \$300,000 + \$2,100,000 + \$150,000 + \$450,000 | \$3,000,000 |
| Black Bear's own share: 40% × \$3,000,000 | \$1,200,000 |
| Its part of the bankrupt company's \$600,000: 40/80 | 300,000 |
| Its own engineer's time: \$200,000 × 1/2 | 100,000 |
| **Liability** | **\$1,600,000** |

The common mistake is in the third row. If each of the three paying companies took its old percentage of the \$600,000 (40%, 30%, and 10%), a fifth of it, \$120,000, would have nobody to pay it, so each one's share is measured against the 80% that is left. Whether the others can pay is a judgment about their finances, and Black Bear looks at it again as the cleanup goes on.

<Picture name="excavator" />

The cleanup could cost \$800,000 more than the low end, and Black Bear would pay 40% of that plus half of the bankrupt company's 20%. So the notes disclose a reasonably possible loss of up to \$400,000 above the amount recorded. Nothing is discounted, because the amounts and dates are not fixed. The insurer has agreed to pay, so that recovery is probable, and it becomes an asset of its own:

```journal
Dec 31, Year 1
Dr. Environmental remediation expense[x] 1,600,000
    Cr. Environmental remediation liability[l] 1,600,000
```

```journal
Dec 31, Year 1
Dr. Insurance receivable[a] 900,000
    Cr. Environmental remediation expense[x] 900,000
```

Black Bear expects to pay \$700,000 of the liability next year, and to collect from the insurer then. The balance sheet shows both amounts in full, and only the income statement puts them together:

```statement
Black Bear Inc.
Where the Cleanup Shows
December 31, Year 1

| Year 1
Balance sheet, assets:
  Insurance receivable | $900,000
Balance sheet, liabilities:
  Environmental remediation, current part | $700,000
  Environmental remediation, noncurrent part | 900,000
Income statement, operating expenses:
  Environmental remediation, net of insurance of $900,000 | $700,000
```

Change one fact, and only one part of the answer moves:

| What if | Liability | Insurance receivable | Expense in Year 1 |
|---|---:|---:|---:|
| As above | \$1,600,000 | \$900,000 | \$700,000 |
| The government pays the bankrupt company's share | 1,300,000 | 900,000 | 400,000 |
| Only the \$300,000 study can be estimated so far, and the insurer has not answered | 150,000 | 0 | 150,000 |
| The insurer says that the policy does not cover the dump, and the two are in court | 1,600,000 | 0 | 1,600,000 |
| The insurer agrees to pay \$2,000,000 | 1,600,000 | 1,600,000 | 0 |

In the third row, Black Bear's part of the study is 40% plus half of 20%, or 50%. In the last row, the asset stops at the loss. The other \$400,000 is a gain contingency, which waits until it is realized.

**One year later.** During Year 2, Black Bear pays \$700,000 for the cleanup and collects the \$900,000 from its insurer. At December 31, Year 2, better information about the site raises its estimate of what is left to \$1,100,000. Without the new estimate, \$900,000 would be left, so the liability goes up by \$200,000. That is a change in estimate, an expense of Year 2, and Year 1 stays as it was. Collecting the insurance brings no income, because the receivable was already on the books:

```journal
Year 2
Dr. Environmental remediation liability[l] 700,000
    Cr. Cash[a] 700,000
```

```journal
Year 2
Dr. Cash[a] 900,000
    Cr. Insurance receivable[a] 900,000
```

```journal
Dec 31, Year 2
Dr. Environmental remediation expense[x] 200,000
    Cr. Environmental remediation liability[l] 200,000
```

<MultipleChoice id="MCQ-FAR-01580">

The state has named four companies responsible for cleaning up a site. Bear Co.'s share is 30%. Another company, with a 25% share, is insolvent, and the paying companies will absorb its share in proportion to their own. The total cost is estimated at \$1,600,000 to \$2,200,000, with no best estimate. What amounts should Bear accrue and disclose as a reasonably possible additional loss, respectively, at December 31, Year 1?

- \$480,000; \$180,000
  > This uses Bear's 30% alone. The accrual and the possible additional loss both include Bear's part of what the insolvent company will not pay.
- \$640,000; \$180,000
  > The accrual is right, but the additional loss is taken at 30%. If the cleanup costs more, the insolvent company will not pay its share of the increase either.
- [o] \$640,000; \$240,000
  > Bear will bear 30/75, or 40%, of every dollar of the cleanup: 40% of the \$1,600,000 minimum, and 40% of the \$600,000 above it.
- \$760,000; \$120,000
  > This accrues 40% of the middle of the range. With no best estimate, Bear accrues its part of the minimum.

The three paying companies hold 100% - 25% = 75% of the shares, so Bear's part of the whole cost is 30/75 = 40%. In two steps, that is its own 30% and 30/75 of the insolvent company's 25%, another 10%.

| | Total | Bear's 40% |
|---|---:|---:|
| Minimum: accrue | \$1,600,000 | \$640,000 |
| Rest of the range: disclose | 600,000 | 240,000 |

```drawing
id: FIG-FAR-01151
# With one company gone, Bear's 30% becomes 40%
text: Bars to compare. Shares of the cost: 30% (Bear), 45% (two others) and 25% (insolvent). Who pays: 40% (Bear) and 60% (two others).
stack max=100 Shares of the cost
- green 30 30% ;; Bear
- gray 45 45% ;; Two others
- (hatch) 25 25% ;; Insolvent
stack max=100 Who pays
- green 40 __40%__ ;; Bear
- gray 60 60% ;; Two others
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01581">

At December 31, Year 1, Panda Industries reported an \$800,000 remediation liability and a \$150,000 insurance receivable for a cleanup. In Year 2, it paid \$200,000 of cleanup costs and collected the \$150,000. At December 31, Year 2, new tests of the soil lead its engineers to estimate the remaining cost at \$840,000. Panda expects no more insurance. What amount should Panda report as environmental remediation expense for Year 2?

- \$40,000
  > This compares the new estimate with the liability at the start of the year. The \$200,000 paid in Year 2 had already brought the liability down to \$600,000.
- \$90,000
  > This takes the \$150,000 collected off the expense. The insurance was recognized in Year 1, so collecting it only turns a receivable into cash.
- [o] \$240,000
  > After the payments, the liability is \$600,000. Raising it to the new estimate of \$840,000 is an expense of Year 2.
- \$440,000
  > This adds the \$200,000 paid to the increase in the estimate. The payments were for costs already expensed in Year 1, so they reduce the liability.

Work out what the liability would be without the new estimate, then compare:

| Remediation liability | Amount |
|---|---:|
| December 31, Year 1 | \$800,000 |
| Paid in Year 2 | (200,000) |
| Before the new estimate | 600,000 |
| Expense for the higher estimate | 240,000 |
| **December 31, Year 2** | **\$840,000** |

The new tests are new information, so the increase is a change in accounting estimate. It is an expense of Year 2, and Year 1 is not restated.

```drawing
id: FIG-FAR-01152
# New tests raise what is left to pay
text: Bars to compare. After the Year 2 payments, by the old estimate: $600,000. By the new estimate: $600,000 and $240,000 (expense of Year 2).
stack max=840000 After the Year 2 payments, by the old estimate
- gray 600000 $600,000
stack max=840000 By the new estimate
- gray 600000 $600,000
- green 240000 $240,000 ;; Expense of Year 2
```

</MultipleChoice>

---

## Guarantees {/* #guarantees */}

<Picture name="stand-ready" />

A guarantee is a promise to pay someone else's obligation if that party does not. When Bear Co. guarantees another company's bank loan, it takes on two obligations at once: it must **stand ready** to pay for the whole term (the noncontingent part), and it must **actually pay** if the borrower defaults (the contingent part). The default may be remote, but the stand-ready obligation is real from the first day.

**Disclosure, even when remote.** Guarantees of the indebtedness of others (including indirect guarantees), standby letters of credit, and guarantees to repurchase receivables that have been sold are disclosed even when the chance of paying is remote. The note gives the nature of the guarantee (its term, how it arose, what would trigger payment, and the current status of the risk), the **maximum potential amount of future payments**, undiscounted and not reduced by possible recoveries, the carrying amount of any liability, and any recourse or collateral that would let the guarantor recover what it pays.

<Picture name="signing" />

**Recognition at inception.** Guarantee accounting rules require the guarantor to recognize a liability at the start of the guarantee for the **fair value** of its stand-ready obligation, even when payment is remote. When the guarantee is issued for a fee in a standalone, arm's-length transaction with an unrelated party, the fee is used as the fair value. The liability is then reduced, with a credit to income, as the guarantor is released from risk, usually by systematic amortization over the term. The contingent part, the chance of actually paying, is accounted for separately: under the CECL credit loss rules for a guarantee of a loan, and under the loss contingency rules for other guarantees.

Bear Co. guarantees a \$900,000, three-year bank loan of an unrelated distributor and receives a \$27,000 fee:

```journal
At inception
Dr. Cash[a] 27,000
    Cr. Guarantee liability[l] 27,000
```

Each year Bear Co. reduces the liability by \$9,000 (debit guarantee liability, credit guarantee fee income), and it discloses the \$900,000 maximum potential payment.

**Dual-liability mechanics under guarantee rules and CECL.** For a financial guarantee in the scope of CECL (a guarantee of a debt instrument not carried at fair value through net income), the guarantor measures and accounts for the two components **separately** rather than combining them into a single liability. At inception, the guarantor recognizes the **noncontingent stand-ready liability** at fair value (here, \$27,000) and **also** separately assesses and recognizes a **CECL contingent credit-loss liability** for lifetime expected credit losses over the contractual period of the guarantee. Suppose at inception Bear Co. estimates lifetime expected credit losses of \$4,500 on the \$900,000 loan; in addition to the \$27,000 stand-ready liability above, Bear separately records:

```journal
At inception
Dr. Credit loss expense[x] 4,500
    Cr. Liability for credit losses on guarantees[l] 4,500
```

The stand-ready liability is amortized to income as Bear is released from risk, while the CECL credit-loss liability is remeasured each reporting period through credit loss expense as expected credit losses change. (For guarantees outside CECL, such as performance guarantees, the contingent obligation instead follows loss contingency rules and is recognized only when a loss is probable and reasonably estimable.)

<RealExample logos="ford" title="The most it could pay, and what is on the books">

The two numbers can be very far apart. At December 31, 2025, the most that Ford could have had to pay on its financial guarantees was \$5.4 billion, and the liability on its books for guarantees and limited indemnities was \$92 million ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/37996/000003799626000015/R133.htm)).

</RealExample>

**Exceptions to recognition, not to disclosure.** In **standalone** financial statements, a parent's guarantee of its subsidiary's debt, a subsidiary's guarantee of its parent's debt, and guarantees between companies under common control are excepted from the initial recognition requirement, though they must still be disclosed. (In consolidated financial statements, intercompany guarantees between a parent and its consolidated subsidiary are eliminated.) Product warranties are a kind of guarantee too, but they follow the warranty rules in [Commitments and Warranties](./commitments-and-warranties.md#warranties).

<MultipleChoice id="MCQ-FAR-00374">

On January 1, Year 1, Panda Industries issued four guarantees. In every case, the chance that Panda will have to pay is remote. For which of the following must Panda recognize a liability at inception for the fair value of its obligation to stand ready to perform?

- A guarantee of a bank loan made to Panda's wholly owned subsidiary
  > A parent's guarantee of its subsidiary's debt is excepted from the recognition rule. Panda discloses it, with the maximum potential payments, but records no liability.
- A guarantee of bonds issued by the parent company that controls Panda
  > A subsidiary's guarantee of its parent's debt is also excepted from recognition, though it must be disclosed.
- [o] A guarantee of a bank loan made to an unrelated dealer, for a fee
  > A guarantee of an unrelated party's debt falls under the recognition rule, so Panda records a liability for its stand-ready obligation, measured at the fee received, even though default is remote.
- A one-year warranty that Panda's products will work as specified
  > Product warranties follow the warranty rules: Panda accrues the expected cost of claims when it makes the sale. They are not measured as a stand-ready obligation at fair value.

A guarantor recognizes a liability at inception for the fair value of its obligation to stand ready to perform, even when payment is remote. An arm's-length fee from an unrelated party is used as that fair value, and the liability is reduced as Panda is released from risk. Guarantees between a parent and its subsidiaries, or between companies under common control, are excepted from recognition but not from disclosure. Product warranties are guarantees too, but they follow their own rules.

```drawing
id: FIG-FAR-01153
# Which guarantees get a liability on day one
text: Questions in order. Does it guarantee somebody's debt? If no: Warranty: under its own rules. Is that somebody outside the group? If no: Parent, subsidiary: disclose only. At the end: Dealer's loan: record the fee.
fork
- Does it guarantee somebody's debt? | No > Warranty: under its own rules
- Is that somebody outside the group? | No > Parent, subsidiary: disclose only
- (end) Dealer's loan: record the fee
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00375">

On April 1, Year 1, Bear Co. received an arm's-length fee of \$48,000 to guarantee the \$1,200,000 principal, but not the interest, of Polar Co.'s four-year bank loan, due in full at maturity. Default is remote, and Bear holds \$300,000 of Polar's equipment as collateral. Bear reduces the guarantee liability straight-line over the term. What amounts should Bear report as its guarantee liability and disclose as the maximum potential amount of future payments, respectively, at December 31, Year 1?

- \$0; \$1,200,000
  > This skips the liability because default is remote. A guarantor recognizes its stand-ready obligation at fair value at inception, however unlikely payment is.
- \$36,000; \$1,200,000
  > This reduces the liability for a full year (\$48,000 ÷ 4). The guarantee began on April 1, so only 9 of the 48 months have passed.
- \$39,000; \$900,000
  > This nets the collateral against the maximum payments. The maximum is disclosed undiscounted and without reduction for possible recoveries; the collateral is disclosed separately.
- [o] \$39,000; \$1,200,000
  > The \$48,000 fee less 9/48 of it (\$9,000) leaves \$39,000, and the maximum potential payment is the full \$1,200,000 of principal Bear might have to pay.

Bear records the \$48,000 fee as a guarantee liability at inception and reduces it as it is released from risk: \$48,000 × 9/48 = \$9,000 is recognized as guarantee fee income in Year 1, leaving \$39,000. The note discloses the nature and term of the guarantee, the \$1,200,000 maximum potential amount of future payments, the \$39,000 carrying amount, and the \$300,000 of collateral Bear could use to recover what it pays.

```drawing
id: FIG-FAR-01154
# The fee is earned month by month
text: A bar. The $48,000 fee, for 48 months: $9,000 (9 months: income) and $39,000 (39 months to go: the liability). The $1,200,000 that Bear might have to pay goes in the notes.
stack max=48000 The $48,000 fee, for 48 months
- gray 9000 $9,000 ;; 9 months: income
- green 39000 $39,000 ;; 39 months to go: the liability
small The $1,200,000 that Bear might have to pay goes in the notes.
```

</MultipleChoice>

### Guarantees Issued Without a Separate Fee {/* #guarantees-issued-without-a-separate-fee */}

<Picture name="loan" />

Not every guarantee comes with a fee that can stand in for its fair value. A seller may guarantee the buyer's bank loan to close the sale of a business, or a company may guarantee an unrelated supplier's loan and charge nothing. The guarantor still recognizes a liability at inception for the fair value of its obligation to stand ready to perform. With no fee to point to, it estimates that fair value, for example as the premium it would charge to issue the same guarantee in a standalone, arm's-length transaction with an unrelated party.

The credit is always to the guarantee liability. The debit depends on how the guarantee arose:

| How the guarantee arose | Debit |
|---|---|
| Standalone, for a fee | Cash or a receivable for the fee |
| As part of a sale of assets, a product line, or a business | Part of the sale proceeds, which reduces the gain on the sale |
| Standalone, to an unrelated party, for no consideration | Expense |

Bear Co. sells a division with a carrying amount of \$850,000 to an unrelated buyer for \$1,000,000 in cash and, to close the deal, guarantees the buyer's \$2,000,000 bank loan. A standalone guarantee would cost \$30,000, so Bear allocates that much of the proceeds to the guarantee:

```journal
At the sale
Dr. Cash[a] 1,000,000
    Cr. Net assets of division[a] 850,000
    Cr. Guarantee liability[l] 30,000
    Cr. Gain on sale of division[g] 120,000
```

The gain is \$120,000, not \$150,000. From then on, Bear reduces the liability as it is released from risk and discloses the guarantee, including the \$2,000,000 maximum potential amount of future payments, like any other.

<MultipleChoice id="MCQ-FAR-00376">

On July 1, Year 1, Polar Co. sold a product line with a carrying amount of \$520,000 for \$600,000 in cash. To complete the sale, Polar guaranteed the buyer's five-year, \$1,500,000 bank loan without charge; at arm's length, it would have charged \$25,000. Default is remote, and Polar reduces the guarantee liability straight-line over the term. What amounts should Polar report as gain on the sale for Year 1 and as guarantee liability at December 31, Year 1, respectively?

- [o] \$55,000; \$22,500
  > Polar allocates \$25,000 of the proceeds to the guarantee, leaving a \$55,000 gain, and reduces the liability by \$2,500 for the 6 months of the 60-month term that have passed.
- \$55,000; \$25,000
  > This allocates the proceeds correctly but does not reduce the liability for the six months that have passed (\$25,000 × 6/60 = \$2,500).
- \$80,000; \$0
  > This records no guarantee because default is remote and no fee was charged. A guarantor recognizes its stand-ready obligation at fair value at inception either way.
- \$80,000; \$22,500
  > This records the guarantee as an expense, as if it had been issued for no consideration. A guarantee given to complete a sale takes part of the sale proceeds, so it reduces the gain.

Because the guarantee was part of the sale, \$25,000 of the \$600,000 of proceeds belongs to the guarantee. The gain is \$600,000 - \$25,000 - \$520,000 = \$55,000. The liability is reduced by \$25,000 × 6/60 = \$2,500 by December 31, leaving \$22,500, and Polar discloses the \$1,500,000 maximum potential amount of future payments.

```drawing
id: FIG-FAR-01155
# Part of the price was for the guarantee
text: A running total: Cash from the buyer, $600,000; for the guarantee, minus $25,000; price of the product line, $575,000; gain, minus $55,000; carrying amount, $520,000. Six of the guarantee's 60 months are over by year-end.
bridge h=360 min=480000 $
- (start) Cash from // the buyer | 600000
- For the // guarantee | -25000
- (total) Price of the // product line | 575000
- Gain | -55000
- (total) Carrying // amount | 520000
small The columns start at $480,000. Six of the guarantee's 60 months are over by year-end.
[phone]
table | Amount
- Cash from the buyer | $600,000
- For the guarantee | (25,000)
- (total) Price of the product line | $575,000
- Gain | (55,000)
- (total) Carrying amount | $520,000
small Six of the guarantee's 60 months are over by year-end.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00377">

In Year 1, Grizzly Inc. guaranteed a \$500,000 bank loan of Polar Co., an unrelated supplier, for no fee and not as part of any other transaction. Default is remote. Grizzly estimates that it would charge \$12,000 to issue the same guarantee in a standalone, arm's-length transaction. Which of the following entries should Grizzly record when it issues the guarantee?

- No entry; disclose only the \$500,000 maximum potential payment
  > A remote chance of default excuses neither recognition nor disclosure. Grizzly recognizes the fair value of its stand-ready obligation and also discloses the \$500,000 maximum.
- Debit a receivable and credit guarantee liability for \$12,000
  > This treats the \$12,000 as a fee Polar owes. Polar pays nothing, so there is no receivable; the cost of a guarantee given away falls on Grizzly.
- Debit guarantee expense and credit guarantee liability for \$500,000
  > This recognizes the maximum potential payment. The liability is the fair value of the stand-ready obligation; the \$500,000 is disclosed, not recorded.
- [o] Debit guarantee expense and credit guarantee liability for \$12,000
  > A guarantee issued on its own to an unrelated party for no consideration is recorded at its estimated fair value, with the debit to expense.

With no fee, Grizzly estimates the fair value of its obligation to stand ready, here the \$12,000 premium it would charge in a standalone, arm's-length transaction. Because the guarantee was issued on its own to an unrelated party for nothing in return, the offsetting debit is to expense. Grizzly then reduces the liability as it is released from risk and discloses the guarantee, including the \$500,000 maximum potential amount of future payments.

```drawing
id: FIG-FAR-01156
# The entry is small, and the note is large
text: Bars to compare. Recorded: what standing ready is worth: $12,000. Disclosed: the most that Grizzly might pay: $500,000.
stack max=500000 Recorded: what standing ready is worth
- green 12000 $12,000
stack max=500000 Disclosed: the most that Grizzly might pay
- (hatch) 500000 $500,000
```

</MultipleChoice>

---

## Gain Contingencies {/* #gain-contingencies */}

<Picture name="jury" />

Gain contingencies are never accrued. A probable or reasonably possible gain may be disclosed, with care not to mislead readers about how likely it is to be realized. Polar Co. files a patent infringement lawsuit against a competitor, and legal counsel considers a favorable outcome **probable**. Polar Co. may only disclose the expected gain in the notes:

> *"The Company is the plaintiff in a patent infringement action. While the outcome cannot be determined with certainty, management believes a favorable resolution is probable."*

The gain is recognized only when **realized**, typically when a court judgment is final or a settlement is reached. A jury verdict that the defendant has appealed is still a gain contingency.

```drawing
id: FIG-FAR-00158
# Polar's gain waits for the end of the case
text: A timeline of Polar Co.'s patent case. While counsel thinks that Polar will probably win, and even after a jury agrees and the competitor appeals, the notes may disclose the gain, and nothing is recorded. The gain is recorded when the judgment is final.
slide: far/7.4/gains/2
timeline 0..10
- 1 w=440 Counsel: a win is probable ;; No entry
- 4.8 w=460 A jury agrees ;; The competitor appeals: // still no entry
- 8.6 w=400 The judgment is final ;; Record the gain
- span gray 1..8.6 A note, at most
```

<MultipleChoice id="MCQ-FAR-00378">

Polar Co. was the plaintiff in three lawsuits during Year 1. Its Year 1 financial statements will be issued on March 5, Year 2.

| Suit | Status | Amount |
|---|---|---:|
| Against a supplier | Settled in November, Year 1; cash received in December, Year 1 | \$120,000 |
| Against a competitor | Jury verdict for Polar in December, Year 1; the competitor appealed in January, Year 2 | 500,000 |
| Against a former distributor | Settled on February 10, Year 2 | 200,000 |

What amount should Polar report as gain from litigation in its Year 1 income statement?

- \$0
  > This treats every suit as a gain contingency. The supplier suit was settled and the cash collected in Year 1, so that gain was realized and is recognized.
- [o] \$120,000
  > Only the supplier settlement was realized in Year 1. The verdict under appeal and the February settlement were still gain contingencies at December 31, Year 1.
- \$320,000
  > This adds the February, Year 2, settlement. A gain contingency that is resolved after year-end is recognized when it is realized, in Year 2, not by adjusting Year 1.
- \$620,000
  > This adds the jury verdict. A verdict that can still be overturned on appeal is not realized, however strong Polar's case looks.

Gain contingencies are not recognized until realized. Of the three suits, only the supplier settlement was realized in Year 1, so Polar reports a \$120,000 gain. The competitor verdict is disclosed, with care not to overstate the likelihood of collection, and the distributor settlement is disclosed as a subsequent event and recognized as a gain in Year 2. Unlike evidence about a loss, a settlement after year-end does not reach back to the year-end statements.

```drawing
id: FIG-FAR-01157
# A gain counts on the day that it becomes certain
text: A timeline. November, Year 1: Supplier settles: $120,000. December, Year 1: Verdict, then an appeal: not yet a gain. February 10, Year 2: Distributor settles: a Year 2 gain.
timeline 0..10 pad=120
- 0.5 w=440 November, Year 1 ;; Supplier settles: __$120,000__
- 4 ^ w=480 December, Year 1 ;; Verdict, then an appeal: // not yet a gain
- 8 w=460 February 10, Year 2 ;; Distributor settles: // a Year 2 gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00379">

Bear Co. was the plaintiff in two lawsuits during Year 1. On December 18, Year 1, Bear signed a final settlement agreement under which a competitor will pay Bear \$150,000 on January 15, Year 2; the competitor is creditworthy. In the other suit, against a supplier, counsel considers a judgment of \$400,000 in Bear's favor probable, and trial is set for May, Year 2. What amount should Bear report as gain from litigation in its Year 1 income statement?

- \$0
  > This waits for the cash. The signed settlement ended the uncertainty in December, so the gain was realized in Year 1, with a receivable for the January payment.
- [o] \$150,000
  > The final settlement resolved the first suit in Year 1. The probable judgment in the second suit is still a gain contingency at year-end.
- \$400,000
  > This recognizes the probable judgment instead of the settlement. A gain contingency is never accrued, however likely, while a settled claim is no longer contingent.
- \$550,000
  > This adds the probable judgment to the settlement. Gains are not recognized before they are realized, so the supplier suit can at most be disclosed.

A gain is recognized when it is realized, typically when a court judgment is final or a settlement is reached, not when the cash arrives. Bear's settlement was final in December, Year 1, so Bear records a \$150,000 receivable and gain. The supplier suit is a gain contingency: however probable the judgment, Bear may only disclose it, with care not to mislead readers about the likelihood of collecting.

```drawing
id: FIG-FAR-01158
# A signed settlement counts before the cash arrives
text: A table. The suit, Competitor: Settled; Supplier: Waiting for trial. Cash, Competitor: Due in January; Supplier: None. Year 1 gain, Competitor: $150,000; Supplier: $0.
table On December 31 | Competitor | Supplier
- The suit | Settled | Waiting for trial
- Cash | Due in January | None
- (total) Year 1 gain | __$150,000__ | $0
```

</MultipleChoice>

### Insurance Proceeds Above a Loss {/* #insurance-proceeds-above-a-loss */}

Insurance can turn a loss into a gain. Property policies often pay replacement cost, which can be far more than the carrying amount of a building that has been depreciated for years. The destruction of the asset is an involuntary conversion, a disposal like a sale, and its gain or loss is recognized even if the proceeds are spent on a replacement. But when the claim is still open at year-end, the timing follows the contingency rules.

<Picture name="check" />

When the asset is destroyed, the company writes off its carrying amount as a loss. If a recovery is probable, it recognizes a receivable, but only up to the loss recognized, so the net loss can fall to zero. Any expected recovery above that amount is a gain contingency, recognized only when it is realized, typically when the claim is settled. An insurer's acceptance of the claim makes the recovery probable, but it does not realize the gain.

Insurance for lost profits works the same way, with one difference. Business interruption coverage that pays for profits lost while operations are shut down does not recover any loss the company has recorded, because profits that were never earned are never recorded. The whole recovery is a gain contingency, recognized when the claim is settled.

On November 20, Year 1, a fire destroys a Panda Industries warehouse with a carrying amount of \$400,000. In December the insurer accepts the claim, and Panda expects about \$650,000 under its replacement cost coverage. Panda writes off the warehouse and recognizes a \$400,000 receivable, so Year 1 shows no net loss:

```journal
Dec 31, Year 1
Dr. Insurance receivable[a] 400,000
    Cr. Warehouse (carrying amount)[a] 400,000
```

The claim settles for \$650,000 in February, Year 2, before Panda issues its Year 1 statements. The settlement resolves a gain contingency, so it does not reach back to Year 1: Panda debits the receivable and credits a gain on involuntary conversion for \$250,000 in Year 2.

```drawing
id: FIG-FAR-00159
# The insurer's $650,000 is split between two years
text: A bar of the $650,000 that the insurer pays. The first $400,000 only makes up for the loss, so it is a receivable in Year 1. The other $250,000 is a gain, recorded in Year 2, when the claim settles.
stack max=650000
- gray 400000 $400,000 ;; Year 1: a receivable, up to the loss
- green 250000 $250,000 ;; Year 2: a gain
```

<MultipleChoice id="MCQ-FAR-00380">

On December 5, Year 1, a flood destroyed equipment that Grizzly Inc. carried at \$180,000 (\$300,000 less accumulated depreciation of \$120,000). Its policy pays replacement cost, about \$260,000, less a \$20,000 deductible. The insurer accepted the claim in writing on December 20 and settled it for \$240,000 on February 5, Year 2, before Grizzly issued its Year 1 statements. What amount should Grizzly report as an insurance receivable at December 31, Year 1?

- \$0
  > This waits for the settlement. The insurer's written acceptance makes a recovery probable, so Grizzly recognizes a receivable up to the loss it has recognized.
- \$160,000
  > This subtracts the deductible from the loss. The deductible reduces what the insurer pays, but the \$240,000 Grizzly expects still covers the whole \$180,000 loss.
- [o] \$180,000
  > The probable recovery is recognized up to the \$180,000 loss written off, so Year 1 shows no net loss. The other \$60,000 is a gain contingency.
- \$240,000
  > This recognizes the expected gain in Year 1. The \$60,000 above the loss is a gain contingency, realized when the claim settles in February, Year 2, and that settlement does not reach back to Year 1.

Grizzly writes off the equipment's \$180,000 carrying amount when the flood destroys it. The insurer's acceptance makes a recovery probable, so Grizzly recognizes a receivable, limited to the loss recognized: \$180,000. The expected recovery above that amount, \$240,000 - \$180,000 = \$60,000, is a gain contingency. It is realized when the claim settles, so Grizzly reports a \$60,000 gain on the involuntary conversion in Year 2.

```drawing
id: FIG-FAR-01159
# The recovery counts only as far as the loss
text: Bars to compare. What the flood took: $180,000 (the equipment's carrying amount). What the insurer will pay: $260,000 less $20,000: $180,000 (a receivable in Year 1) and $60,000 (a gain in Year 2).
stack max=240000 What the flood took
- gray 180000 $180,000 ;; The equipment's carrying amount
stack max=240000 What the insurer will pay: $260,000 less $20,000
- green 180000 $180,000 ;; A receivable in Year 1
- (hatch) 60000 $60,000 ;; A gain in Year 2
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00381">

A fire shut down Kodiak Corp.'s plant in Year 1, and Kodiak claimed \$300,000 of lost profits under its business interruption policy. At December 31, Year 1, the insurer had acknowledged coverage, and counsel considered a recovery of at least \$250,000 probable. On February 10, Year 2, before Kodiak issued its Year 1 statements, the claim settled for \$280,000. How should Kodiak report the claim in its Year 1 income statement?

- [o] Recognize no income until the claim is settled in Year 2
  > Lost profits were never recorded, so the recovery offsets no recognized loss. The whole recovery is a gain contingency, recognized when it is realized at the settlement.
- Recognize income of \$250,000, the recovery counsel considers probable
  > A probable recovery is recognized only up to a loss already recognized. Lost profits are not a recognized loss, so this rule gives nothing to recognize.
- Recognize income of \$280,000, the amount of the February settlement
  > Evidence after year-end measures a loss that existed at year-end, but a gain contingency is recognized only when realized. The February settlement is Year 2 income.
- Recognize income of \$300,000, the lost profits that Kodiak claimed
  > The amount claimed is not even the amount settled, and the claim was unresolved at year-end. A gain is not recognized before it is realized.

Business interruption insurance for lost profits does not recover a loss that Kodiak has recorded, so there is nothing for a probable recovery to offset. The whole recovery is a gain contingency: Kodiak may disclose the pending claim, with care not to overstate it, but recognizes the \$280,000 only when the claim settles in February, Year 2.

```drawing
id: FIG-FAR-01160
# With no recorded loss, all of the recovery is a gain
text: A timeline. The fire, Year 1: Lost profits: no entry. December 31, Year 1: $250,000 is probable: still no entry. February 10, Year 2: Settled: $280,000 of income.
timeline 0..10 pad=130
- 0.5 w=440 The fire, Year 1 ;; Lost profits: no entry
- 5 w=460 December 31, Year 1 ;; $250,000 is probable: // still no entry
- 9 w=440 February 10, Year 2 ;; Settled: __$280,000 of income__
```

</MultipleChoice>

---

## Decision Framework for Loss Contingencies {/* #decision-framework-for-loss-contingencies */}

```mermaid
%% FIG-FAR-00160
graph TD
    A[Loss Contingency Identified] --> B{Is a loss probable?}
    B -- Yes --> C{Can the amount be<br/>reasonably estimated?}
    B -- No --> D{Is a loss<br/>reasonably possible?}
    C -- Yes --> E["Accrue the loss<br/>(debit expense, credit liability)"]
    C -- No --> F[Disclose in notes]
    D -- Yes --> F
    D -- No --> G{Is it a guarantee<br/>of another's debt?}
    G -- Yes --> F
    G -- No --> H[No entry or disclosure]
```

<MultipleChoice id="MCQ-FAR-00382">

At December 31, Year 1, Bear Co.'s counsel and management judge the chance of loss on four matters to be remote. Which of the following must Bear disclose in the notes to its Year 1 financial statements?

- A pending suit by a former employee seeking \$400,000 in back pay and damages
  > A remote loss contingency is generally neither accrued nor disclosed. The size of the plaintiff's demand does not change that.
- A regulator's inquiry into Bear's past emissions reports
  > Like other remote loss contingencies, a remote regulatory matter needs neither accrual nor disclosure.
- A customer's threatened claim over a late delivery
  > A threatened claim with only a remote chance of loss is treated like any other remote contingency: no entry and no disclosure.
- [o] A guarantee of a \$2,000,000 bank loan of an unrelated distributor
  > Guarantees of the debts of others are the exception: they are disclosed even when the chance of paying is remote.

The decision framework ends in "no entry or disclosure" for a remote loss, with one exception: guarantees of the indebtedness of others are disclosed even when the chance of paying is remote. Bear discloses the guarantee's nature and term, the \$2,000,000 maximum potential amount of future payments, and the carrying amount of its guarantee liability. The remote suit, inquiry, and claim need neither accrual nor disclosure.

```drawing
id: FIG-FAR-01161
# Even a remote guarantee is disclosed
text: A remote chance of loss: Suit, inquiry, late delivery: No note; Guarantee of another's debt: Disclose it.
tree
- A remote chance of loss
  - Suit, inquiry, late delivery ;; No note
  - Guarantee of another's debt ;; __Disclose it__
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Situation | Recognize? | Disclose? |
|---|---|---|
| Loss probable and estimable | Yes: best estimate, else minimum of range | Nature; amount if needed; reasonably possible excess |
| Loss probable, not estimable | No | Yes, saying an estimate cannot be made |
| Loss reasonably possible | No | Yes, with an estimate or range |
| Loss remote | No | No, except guarantees |
| Unasserted claim | Only if assertion and loss are both probable, and estimable | If assertion is probable and loss at least reasonably possible |
| Insurance or other recovery | Separate asset when probable, up to the loss | Reported gross |
| Guarantee of another's debt | Stand-ready liability at fair value plus separate CECL credit-loss liability for financial guarantees; recognition exception in standalone statements for parent-subsidiary and common-control guarantees | Always: nature, term, maximum payments, carrying amount |
| Gain contingency | No, until realized | May disclose, without misleading |
| General business risk | No | No |
| Loss event after year-end | No | Yes, if omission would mislead |
| Settlement after the statements are issued | Difference in the year of settlement, as a change in estimate | No restatement of the earlier year |

---

## Common Traps {/* #common-traps */}

- **Netting a recovery.** The liability is reported in full and the insurance receivable separately. Netting leaves income unchanged but understates both sides of the balance sheet.
- **Accruing the midpoint.** With no best estimate, accrue the low end of the range and disclose the rest.
- **Using the notice date instead of the event date.** A claim or notice received after year-end about an event before year-end is evidence about the year-end condition and can require an accrual.
- **Booking "reserves" for future risks.** Tariffs, recessions, and future fires are not contingencies. Neither is self-insurance against losses that have not happened.
- **Recognizing a gain early.** A favorable verdict under appeal, or a settlement reached after year-end, is still a gain contingency at the balance sheet date.
- **Skipping a remote guarantee.** Guarantees of others' debt are disclosed even when remote, and a guarantee fee is a liability first, earned over the term.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-FAR-00001 */} Bear Co.'s counsel says a loss on a breach-of-contract claim is probable and estimates it at \$150,000 to \$450,000, with no amount in the range more likely than any other. What does Bear Co. record and disclose? What changes if counsel names \$250,000 as the most likely amount?

2. {/* #PRB-FAR-00002 */} In December, Cub Entertainment learns that one of its rides injured a guest, who has not complained or contacted a lawyer. Counsel thinks a claim is unlikely to be asserted but would probably succeed if it were. Should Cub accrue, disclose, or do neither?

3. {/* #PRB-FAR-00003 */} Panda Industries guarantees a \$5,000,000 bank loan of its wholly owned subsidiary. Default is remote. Does Panda recognize a liability for the guarantee? What does it disclose?

4. {/* #PRB-FAR-00004 */} Polar Co.'s patent suit against a competitor, in which counsel considered a favorable outcome probable at December 31, settles on February 5 for \$400,000, paid in cash on February 20. Polar's December 31 statements have not yet been issued. How is the settlement reported in them?

:::tip[Answers]

1. Accrue the **minimum, \$150,000**, and disclose the nature of the claim and a reasonably possible additional loss of up to \$300,000. With a best estimate of \$250,000, accrue \$250,000 and disclose up to \$200,000 more.

2. **Neither.** For an unasserted claim, the first question is whether assertion is probable. It is not, so nothing is accrued or disclosed, even though a claim would probably succeed.

3. **No liability**: a parent's guarantee of its subsidiary's debt is excepted from the guarantee recognition rule. Panda still **discloses** the guarantee, including its nature and term and the \$5,000,000 maximum potential payment, even though default is remote.

4. **Not recognized** in the December 31 statements. At year-end the gain was a contingency, and gains are recognized only when realized, here in February. Polar discloses the settlement as a subsequent event and records the \$400,000 gain in the new year.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00383">

At December 31, Year 1, counsel considers a loss of \$300,000 to \$600,000 on a distributor's suit against Bear Co. probable and \$400,000 the most likely amount. Counsel also considers a \$150,000 judgment for Bear on its counterclaim probable. Neither matter is insured. What amounts should Bear report as a litigation liability and as a receivable for the counterclaim, respectively, at December 31, Year 1?

- \$250,000; \$0
  > This nets the counterclaim against the loss. The counterclaim is a gain contingency, so it is not recognized at all, and nothing is available to offset the liability.
- \$300,000; \$0
  > This accrues the minimum of the range. The minimum is used only when no amount is a better estimate; counsel names \$400,000.
- [o] \$400,000; \$0
  > The probable loss is accrued at counsel's best estimate, and the probable counterclaim, a gain contingency, is not recognized until it is realized.
- \$400,000; \$150,000
  > This recognizes the counterclaim because it is probable. A gain contingency is never accrued, however likely, even when it involves the same party as a loss.

The loss and the counterclaim are judged separately, and the asymmetry between losses and gains applies to each. The loss is probable with a best estimate, so Bear accrues \$400,000 and discloses a reasonably possible additional loss of up to \$200,000. The counterclaim is a probable gain contingency: Bear may disclose it, with care not to mislead, but recognizes nothing until it is realized.

```drawing
id: FIG-FAR-01162
# Both are probable, but only the loss is recorded
text: A table. If it goes as expected, The suit: Bear pays $400,000; Bear's counterclaim: Bear gets $150,000. Likelihood, The suit: Probable; Bear's counterclaim: Probable. Recorded, The suit: $400,000; Bear's counterclaim: $0.
table | The suit | Bear's counterclaim
- If it goes as expected | Bear pays $400,000 | Bear gets $150,000
- Likelihood | Probable | Probable
- (total) Recorded | $400,000 | __$0__
[phone]
table | The suit | Counterclaim
- Expected | Bear pays // $400,000 | Bear gets // $150,000
- Likelihood | Probable | Probable
- (total) Recorded | $400,000 | __$0__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00384">

Kodiak Corp. issued its Year 1 statements on March 5, Year 2. At December 31, Year 1, counsel considered a loss on a suit over a customer's November injury probable but could not estimate it. On February 12, Year 2, counsel estimated it at \$80,000 to \$200,000, with no best estimate. Counsel also expects a loss of about \$50,000 for a customer injured on January 20, Year 2. What amount should Kodiak accrue for these matters at December 31, Year 1?

- [o] \$80,000
  > The November injury existed at year-end, and the February estimate, received before the statements were issued, gives a range with no best estimate, so Kodiak accrues its minimum.
- \$130,000
  > This adds the claim for the January injury. That injury happened after year-end, so it is not accrued in the Year 1 statements, though it is disclosed if leaving it out would mislead.
- \$140,000
  > This is the midpoint of the range. When no amount in a range is a better estimate than any other, the accrual is the minimum.
- \$200,000
  > This accrues the top of the range. Kodiak accrues the \$80,000 minimum and discloses a reasonably possible additional loss of up to \$120,000.

A loss is accrued in the year-end statements when it was probable at the balance sheet date and can be reasonably estimated using information available before the statements are issued. The November injury was a probable loss at year-end, and counsel's February estimate supplies the amount: the \$80,000 minimum, since no amount in the range is better. The January injury is a loss event after year-end, so it belongs to Year 2.

```drawing
id: FIG-FAR-01163
# The date of the injury decides the year
text: A table. On December 31, November: A probable loss; January: Nothing had happened. Estimated at, November: $80,000 to $200,000; January: About $50,000. Accrued in Year 1, November: $80,000; January: $0.
table Injured in | November | January
- On December 31 | A probable loss | Nothing had happened
- Estimated at | $80,000 to $200,000 | About $50,000
- (total) Accrued in Year 1 | __$80,000__ | $0
[phone]
table Injured in | November | January
- By year-end | Yes | No
- Estimate | $80,000 // to $200,000 | About // $50,000
- (total) In Year 1 | __$80,000__ | $0
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00385">

In December, Year 1, Polar Co. discovers a wiring defect in space heaters it sold that year. No customer has made a claim, but counsel considers it probable that claims will be asserted and that Polar will lose \$60,000 to \$150,000, with no best estimate. What amounts should Polar accrue and disclose as a reasonably possible loss in excess of the accrual, respectively, at December 31, Year 1?

- [o] \$60,000; \$90,000
  > Assertion and loss are both probable, so Polar accrues the \$60,000 minimum of the range and discloses that the loss could be up to \$90,000 more.
- \$60,000; \$150,000
  > This discloses the top of the range as the excess. The disclosure is of the loss that could exceed the accrual: \$150,000 - \$60,000.
- \$105,000; \$45,000
  > This accrues the midpoint of the range. With no best estimate, the accrual is the minimum, not the midpoint.
- \$150,000; \$0
  > This accrues the top of the range. With no best estimate, Polar accrues the minimum and discloses the rest of the range.

An unasserted claim is first tested for whether assertion is probable. Here it is, so the usual test applies to the outcome: the loss is probable, and the range gives no best estimate, so Polar accrues the \$60,000 minimum. The note describes the defect and the reasonably possible additional loss of up to \$150,000 - \$60,000 = \$90,000.

```drawing
id: FIG-FAR-01164
# No claim has been made, and the loss counts already
text: A bar. Counsel's range, up to $150,000: $60,000 (accrued: the minimum) and $90,000 (disclosed: up to this much more).
stack max=150000 Counsel's range, up to $150,000
- green 60000 $60,000 ;; Accrued: the minimum
- (hatch) 90000 $90,000 ;; Disclosed: up to this much more
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00386">

At December 31, Year 1, counsel considers a loss on a product liability suit against Grizzly Inc. probable, with a best estimate of \$2,500,000. Grizzly's insurer has accepted coverage in writing. The policy pays the part of a loss above a \$100,000 deductible, up to a \$2,000,000 limit. What amounts should Grizzly report as a litigation liability and as an insurance receivable, respectively, at December 31, Year 1?

- \$500,000; \$0
  > This nets the recovery against the liability. Grizzly owes the plaintiff and the insurer owes Grizzly, so the two amounts are reported gross.
- \$2,500,000; \$1,900,000
  > This subtracts the deductible from the policy limit. The deductible comes off the loss, leaving \$2,400,000, and the limit then caps the insurer's payment at \$2,000,000.
- [o] \$2,500,000; \$2,000,000
  > The liability is measured on its own at the best estimate, and the probable recovery is the loss above the deductible, capped at the \$2,000,000 limit.
- \$2,500,000; \$2,400,000
  > This ignores the policy limit. The insurer pays the loss above the deductible only up to \$2,000,000.

Grizzly accrues the probable loss at its \$2,500,000 best estimate. The insurer's acceptance makes a recovery probable: the loss above the deductible is \$2,400,000, but the policy limit caps the payment at \$2,000,000. The liability and the receivable are reported gross, and the net loss in the income statement is \$500,000: the \$100,000 deductible plus the \$400,000 above the limit.

```drawing
id: FIG-FAR-01165
# The policy's limit caps the receivable
text: A bar. The $2,500,000 loss: $2,000,000 (the insurer's limit: a receivable) and $500,000 (left to Grizzly). Grizzly bears the $100,000 deductible and the $400,000 above the limit.
stack max=2500000 The $2,500,000 loss
- green 2000000 $2,000,000 ;; The insurer's limit: a receivable
- gray 500000 $500,000 ;; Left to Grizzly
small Grizzly bears the $100,000 deductible and the $400,000 above the limit.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00387">

Grizzly Inc.'s Year 1 financial statements, issued March 1, Year 2, included a \$500,000 litigation liability, counsel's best estimate based on all information then available. In September, Year 2, Grizzly settled the suit for \$420,000. How should Grizzly report the \$80,000 difference?

- Restate Year 1 to reduce its litigation loss and liability by \$80,000
  > Restatement is reserved for errors. The \$500,000 accrual was the best estimate the information then allowed, so the difference is a change in estimate.
- Disclose it as a gain contingency, without recognizing it in income
  > The settlement ends the uncertainty, so nothing is contingent. The \$80,000 of liability that Grizzly no longer owes is removed now.
- Report a \$420,000 litigation loss in Year 2, when the suit is settled
  > This counts the loss twice. The payment settles the \$500,000 liability accrued in Year 1, so Year 2 bears only the difference.
- [o] Recognize it in Year 2 income, as a reduction of litigation loss
  > A settlement after the statements are issued is a change in estimate. The excess liability is removed with a credit to income in the year of settlement.

The Year 1 accrual was the best estimate available when the statements were issued, so they stand. When the suit settles for less, Grizzly debits the \$500,000 liability, credits cash for \$420,000, and credits the \$80,000 difference to income, usually by reducing litigation loss, in Year 2. Restatement would be required only if the accrual had ignored information available when the Year 1 statements were prepared.

```drawing
id: FIG-FAR-01166
# What the settlement does not use goes to income
text: A T account of Litigation liability: credit side, Accrued in Year 1, $500,000; debit side, Paid in Year 2, $420,000; debit side, To Year 2 income, $80,000; credit side, Left, $0.
tacct Litigation liability
- right Accrued in Year 1 | 500,000
- left Paid in Year 2 | 420,000
- left To Year 2 income | 80,000
- right (total) Left | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00388">

Grizzly Inc. is a potentially responsible party for contamination at a site it bought from Polar Co. The best estimate of its share of the cleanup is \$600,000, with no fixed payment schedule. Polar, which is creditworthy, has confirmed in writing that it will indemnify Grizzly for 40% of the cost. The present value of \$1 at 5% for three periods is 0.863838. What amounts should Grizzly report as a remediation liability and as a receivable from Polar, respectively, at December 31, Year 1?

- \$360,000; \$0
  > This nets Polar's share against the liability. A recovery from another party is a separate asset, and the liability is measured on its own.
- \$518,303; \$207,321
  > This discounts the liability and the receivable. A remediation accrual is not discounted unless the amount and timing of the payments are fixed or reliably determinable.
- \$600,000; \$0
  > This leaves out the indemnity. Polar's written confirmation makes the recovery probable, so it is recognized as a separate asset.
- [o] \$600,000; \$240,000
  > The liability is Grizzly's best estimate, undiscounted because the timing is not fixed, and the probable recovery of 40% is a separate receivable.

Being named a responsible party for a site it owns makes Grizzly's loss probable, and its \$600,000 best estimate is accrued without discounting because the payment schedule is not fixed. Polar's indemnity is a recovery, recognized because Polar's confirmation makes it probable and reported gross: a \$240,000 receivable (40% of \$600,000). The net expense is \$360,000.

```drawing
id: FIG-FAR-01167
# Grizzly owes it all, and Polar owes Grizzly a part
text: Bars to compare. Remediation liability: $600,000 (Grizzly's share of the cleanup). Who bears it: $240,000 (Polar's 40%: a receivable) and $360,000 (Grizzly's net expense).
stack max=600000 Remediation liability
- dark 600000 $600,000 ;; Grizzly's share of the cleanup
stack max=600000 Who bears it
- green 240000 $240,000 ;; Polar's 40%: a receivable
- gray 360000 $360,000 ;; Grizzly's net expense
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00389">

On July 1, Year 1, Bear Co. guaranteed its wholly owned subsidiary's \$2,000,000 bank loan for no fee; a standalone guarantee would cost \$15,000. It also guaranteed an unrelated dealer's \$900,000, three-year bank loan for an arm's-length fee of \$24,000 and reduces that liability straight-line over the term. Default is remote on both loans. What total amount should Bear report as guarantee liabilities at December 31, Year 1?

- \$0
  > This skips both guarantees because default is remote. The dealer guarantee is recognized at inception at the fee received, however unlikely payment is.
- \$16,000
  > This reduces the dealer guarantee for a full year (\$24,000 ÷ 3). The guarantee began on July 1, so only 6 of its 36 months have passed.
- [o] \$20,000
  > The dealer guarantee's \$24,000 fee less 6/36 of it, \$4,000. The guarantee of the subsidiary's loan is disclosed but not recognized.
- \$35,000
  > This also recognizes the subsidiary guarantee at \$15,000. A parent's guarantee of its subsidiary's debt is excepted from the recognition rule, though it must be disclosed.

The dealer guarantee is in the scope of the recognition rule: Bear records the \$24,000 fee as a liability and reduces it by \$24,000 × 6/36 = \$4,000 by December 31, leaving \$20,000. The guarantee of the subsidiary's loan is excepted from recognition. Bear discloses both guarantees, including maximum potential future payments of \$2,000,000 and \$900,000, even though default is remote.

```drawing
id: FIG-FAR-01168
# The same promise, inside and outside the group
text: A table. Loan, Subsidiary: $2,000,000; Dealer: $900,000. Recorded on July 1, Subsidiary: $0; Dealer: $24,000. Six of 36 months, Dealer: (4,000). Liability, Subsidiary: $0; Dealer: $20,000.
table Guarantee for | Subsidiary | Dealer
- Loan | $2,000,000 | $900,000
- Recorded on July 1 | $0 | $24,000
- Six of 36 months | | (4,000)
- (total) Liability | $0 | __$20,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00390">

Panda Industries is suing a competitor for breach of contract. In December, Year 1, Panda rejected a written offer to settle for \$200,000. At December 31, Year 1, counsel considers a judgment of about \$500,000 probable at the trial in June, Year 2. Panda incurred \$40,000 of legal fees on the suit in Year 1. What amount should Panda report as a receivable for the suit at December 31, Year 1?

- [o] \$0
  > The suit is a gain contingency. However likely the judgment and however firm the offer, nothing is recognized until the gain is realized.
- \$200,000
  > This treats the rejected offer as the low end of a range, as if this were a loss. A gain is not recognized before it is realized, and a rejected offer realizes nothing.
- \$350,000
  > This is the midpoint between the offer and the expected judgment. Gain contingencies are not measured and accrued at all, so no point in a range applies.
- \$500,000
  > This accrues the probable judgment. Gain contingencies are never accrued, whatever their likelihood.

Gain contingencies are recognized only when realized, typically when a settlement is reached or a judgment is final. Panda rejected the offer, and the trial has not happened, so it reports no receivable or gain. It may disclose the suit, with care not to mislead readers about the likelihood of collecting. The \$40,000 of legal fees is an expense of Year 1 whatever the outcome.

```drawing
id: FIG-FAR-01169
# On December 31, nothing has been won yet
text: A timeline. December, Year 1: Turns down $200,000. December 31, Year 1: No receivable. June, Year 2: Trial: about $500,000.
timeline 0..10 pad=130
- 0.5 w=460 December, Year 1 ;; Turns down $200,000
- 3.2 ^ w=440 December 31, Year 1 ;; __No receivable__
- 9 w=440 June, Year 2 ;; Trial: about $500,000
```

</MultipleChoice>
