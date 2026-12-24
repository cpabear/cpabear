---
uid: aud-audit-sampling-concepts
description: "Audit sampling basics: populations, statistical and nonstatistical sampling, and sampling risk. Free AUD chapter with practice questions."
---

# Audit Sampling Concepts

No auditor examines every invoice, paycheck, and receivable. Instead, the auditor tests part of a population and uses the results to reach a conclusion about the whole. That shortcut is what makes an audit affordable, but it carries a cost: the part tested may not look like the whole. This chapter explains what counts as audit sampling, how the auditor matches the sampling method to the procedure, how to choose the population to sample, and the risks that come with drawing conclusions from a sample. The next two chapters apply these ideas to tests of controls and to tests of details.

---

## What Counts as Audit Sampling {/* #what-counts-as-audit-sampling */}

**Audit sampling** is applying an audit procedure to less than 100% of the items in a population so that the items selected are expected to be representative, and then using the results to reach a conclusion about the entire population. The key word is *representative*: the auditor projects what the sample shows onto the items that were never looked at.

Not every selection of fewer than all items is sampling. When the auditor tests every item over \$50,000 in an account, or every journal entry posted on a weekend, the auditor is **selecting specific items**. The results tell the auditor about those items only; they are not projected to the rest of the population. If the remaining items could still hold a material misstatement, the auditor may sample them separately or apply other procedures.

Technology has made this distinction more practical. With audit data analytics, the auditor can run a query over all 40,000 of Bear Co.'s journal entries and flag the 120 that were posted after hours by senior management. Testing those 120 entries is a test of specific items, not sampling, and the analytic itself examined 100% of the population. Sampling remains useful when each item must be examined by hand, for example when the evidence is a signed approval on a paper invoice or a customer's confirmation reply.

<MultipleChoice id="MCQ-AUD-00602">

The auditor of Bear Co. performs four procedures on Bear's Year 2 records. Which of them is audit sampling?

- Testing every journal entry that was posted on a weekend
  > Testing every item with a chosen characteristic is selecting specific items. The results describe those entries only and are not projected to the rest.
- [o] Testing 60 invoices chosen at random from 8,000
  > The procedure is applied to less than 100% of the population, in a way expected to be representative, so the results can support a conclusion about all 8,000 invoices.
- Examining all 25 receivable balances over \$100,000 each
  > Testing every item above a threshold is selecting specific items. Its results are not projected to the smaller balances.
- Running a query over all 40,000 of Bear's journal entries
  > An analytic run over the entire population examines 100% of the items, so there is no sampling risk and nothing to project.

Audit sampling applies a procedure to less than 100% of a population so that the items selected are expected to be representative, and uses the results to reach a conclusion about the whole population. Selecting specific items, such as every item over a threshold or every entry with an unusual feature, is not sampling, because the results are not projected to the items not tested. A procedure applied to every item, such as a data analytic over all the entries, is not sampling either.

</MultipleChoice>

---

## Matching the Method to the Procedure {/* #matching-the-method-to-the-procedure */}

The 2027 blueprint frames the choice in two pairs: the sampling method (attributes or variables) must fit the objective of the procedure (a test of controls or a test of details).

| Procedure | Sampling method | What the auditor measures | Question answered |
|---|---|---|---|
| **Test of controls** | **Attribute sampling** | The rate of deviation from a control (a yes/no characteristic) | Is the control operating effectively enough to rely on? |
| **Test of details** | **Variables sampling** (classical variables sampling or probability-proportional-to-size sampling) | The dollar amount of misstatement | Is the account balance or class of transactions materially misstated? |

Attribute sampling counts how often something happens. Each purchase order either carries the required approval or it does not. Variables sampling measures how much: each receivable is overstated by some number of dollars, or it is not misstated at all. A single sample can serve both purposes (a **dual-purpose test**), such as examining an invoice for approval and for the correct amount, but the auditor evaluates the deviation rate and the dollar misstatements separately.

<MultipleChoice id="MCQ-AUD-00603">

The auditor of Grizzly Industries selects a sample of 80 sales invoices and examines each one for two things: evidence that the credit manager approved the sale, and whether the invoice was priced correctly. The sample turns up 3 invoices without approval and \$2,400 of pricing errors. How should the auditor evaluate the results?

- [o] Evaluate the deviation rate and the misstatements separately
  > In a dual-purpose test, the missing approvals are evaluated as a deviation rate for the control, and the pricing errors as dollar misstatements in the balance.
- Combine the deviations and misstatements into one error rate
  > A missing approval is a yes/no control deviation, and a pricing error is a dollar amount. They answer different questions and cannot be added into one rate.
- Evaluate only the dollar misstatements, since dollars matter most
  > The approval control was also tested, so its deviation rate must be evaluated to decide whether the control can be relied on.
- Evaluate only the deviations, since the test began as a control test
  > The pricing errors are evidence about the dollar amount of misstatement and must be projected and evaluated as well.

Attribute sampling measures how often a control fails; variables sampling measures how many dollars of misstatement an account contains. A single sample can serve both purposes, as here, but the auditor evaluates the two results separately: the 3 missing approvals as a deviation rate compared with the tolerable deviation rate, and the \$2,400 of pricing errors as misstatements projected to the population and compared with tolerable misstatement.

</MultipleChoice>

---

## Choosing the Population {/* #choosing-the-population */}

A sample can only tell the auditor about the population it was drawn from, so the population has to fit the objective of the procedure. Two questions settle the choice.

**Does the population point in the right direction?** To test whether recorded items are real (existence or occurrence), the auditor samples from the recorded items, such as Bear Co.'s aged list of receivables, and looks for support. To test whether anything was left out (completeness), sampling the recorded items is useless, because an omitted item is not on the list. The auditor instead samples from a population that would contain the omitted items, such as receiving reports or cash disbursements made after year-end, and traces them into the records.

**Is the population complete?** Before selecting the sample, the auditor obtains evidence that the listing to be sampled is complete, for example by footing Bear Co.'s receivables listing and agreeing its total to the general ledger. Auditing standards require this whenever the auditor samples from information the entity produced. A sample drawn from a listing that leaves out one branch office says nothing about that branch.

The auditor also defines the **sampling unit**, the individual item selected (a customer balance, an invoice, one day's reconciliation, or, in probability-proportional-to-size sampling, a single dollar), and decides what counts as a deviation or a misstatement before testing begins.

<MultipleChoice id="MCQ-AUD-00604">

The auditor of Polar Inc. plans a sample to test whether Polar's accounts payable at December 31, Year 1, are complete. From which population should the auditor select the sample?

- Balances on the year-end accounts payable listing
  > Sampling recorded balances tests whether they exist and are accurate. A liability Polar failed to record is not on the listing, so it can never be selected.
- Vendor invoices recorded in the December purchases journal
  > These invoices were already recorded. Vouching them supports the occurrence of recorded purchases but cannot reveal one that was left out.
- [o] Cash disbursements made in January and February, Year 2
  > Payments made after year-end include payments of liabilities that existed at December 31. Tracing them back to the year-end records can reveal a liability that was never recorded.
- Cash disbursements made in December, Year 1
  > December payments settled liabilities before year-end, so they were no longer payables at December 31. They come from the wrong period to reveal an unrecorded year-end liability.

To test completeness, the auditor samples from a population that would contain the omitted items and traces them into the records. Unrecorded payables at year-end usually show up when they are paid, so cash disbursements after year-end (along with receiving reports and unmatched vendor invoices) are the natural population. Sampling the recorded payables points in the other direction and tests existence. Before sampling, the auditor also obtains evidence that the population listing is complete.

</MultipleChoice>

### What Counts as a Misstatement or Deviation {/* #what-counts-as-a-misstatement-or-deviation */}

What counts as a misstatement (or, in a test of controls, a deviation) depends on the **objective** of the procedure, so the auditor defines it before testing begins. Suppose the auditor confirms Bear Co.'s receivables to test their **existence**. A payment that a customer mailed before year-end and that Bear received a few days after is not a misstatement: the receivable still existed at year-end. A payment posted to the wrong customer's account does not change total receivables, so it is not a misstatement for this test either, although it may matter elsewhere, for example in assessing fraud risk or the allowance for credit losses. A balance billed for goods that were never shipped is a misstatement.

Some selected items cannot be tested as planned. AU-C 530 gives two rules:

- If the procedure **does not apply** to a selected item, such as a properly voided check in a test of whether payments were approved, the auditor performs the procedure on a **replacement** item.
- If the auditor **cannot perform** the designed procedure or a suitable alternative on a selected item, for example because the supporting documents have been lost, the auditor treats the item as a **deviation** in a test of controls or a **misstatement** in a test of details.

An unanswered confirmation is not, by itself, an item that cannot be tested: the auditor turns to alternative procedures, such as examining cash received after year-end and the documents behind it. Only when no suitable alternative works does the item count as a misstatement. The auditor also considers whether the reason an item could not be tested points to a risk of fraud.

<MultipleChoice id="MCQ-AUD-00605">

To test the existence of Kodiak Partners' receivables at December 31, Year 1, the auditor confirms a sample of customer balances. The replies show three differences:

| Difference | Amount |
|---|---:|
| A payment the customer mailed on December 29 and Kodiak received on January 3 | \$4,000 |
| A customer's payment that Kodiak posted to another customer's account | 2,500 |
| An invoice billed for goods that were never shipped | 1,800 |

What total misstatement should the auditor project to the population for this test?

- [o] \$1,800
  > Only the invoice for goods never shipped overstates receivables. The payment in transit and the misposting do not affect the existence of total receivables at year-end.
- \$4,300
  > This adds the misposted payment. Posting a payment to the wrong customer leaves total receivables unchanged, so it is not a misstatement in a test of existence, though it may matter elsewhere.
- \$5,800
  > This adds the payment in transit. Kodiak had not received the payment by year-end, so its receivable still existed; the difference is only a matter of timing.
- \$8,300
  > This counts every difference as a misstatement. What counts depends on the objective of the test, and for existence the payment in transit and the misposting do not.

Before testing, the auditor defines a misstatement in light of the procedure's objective. For the existence of total receivables, a payment in transit at year-end is a timing difference, and a payment posted to the wrong customer's account leaves the total unchanged, so neither is a misstatement for this test. The invoice for goods never shipped is, so \$1,800 is projected. The misposting is still followed up, because it may point to a control problem or to fraud and may affect the aging used for the allowance for credit losses.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00606">

In a test of details of Sloth Security's receivables, one customer selected for the sample did not reply to two confirmation requests. A flood destroyed Sloth's records of cash received after year-end and its shipping documents for that customer, so the auditor cannot perform any alternative procedure for the balance. How should the auditor treat the balance in evaluating the sample?

- Replace it with another randomly selected customer balance
  > Replacement is for items to which the procedure does not apply, such as a properly voided document. This balance is subject to the test; the auditor simply cannot complete it.
- Exclude it and project from the remaining sample items
  > Dropping the item would leave it untested while the projection treats the sample as fully examined. AU-C 530 requires the item to be counted as a misstatement.
- Count it as correct, since nothing shows it is misstated
  > The absence of evidence is not evidence that the balance is right. An item the auditor cannot test is treated as a misstatement.
- [o] Treat it as a misstatement in evaluating the sample
  > When neither the designed procedure nor a suitable alternative can be performed on a selected item, AU-C 530 requires the auditor to treat it as a misstatement in a test of details.

An unanswered confirmation normally leads to alternative procedures, such as examining cash received after year-end and shipping documents. When no suitable alternative can be performed, AU-C 530 requires the auditor to treat the item as a misstatement (or, in a test of controls, a deviation) when evaluating the sample. Replacement is only for items to which the procedure does not apply. The auditor also considers whether the reason the item could not be tested has implications for the risk of fraud.

</MultipleChoice>

---

## Statistical and Nonstatistical Sampling {/* #statistical-and-nonstatistical-sampling */}

Either attribute or variables sampling can be statistical or nonstatistical. Both are acceptable under AICPA and PCAOB standards, and both can provide sufficient appropriate evidence when properly applied.

| Feature | Statistical sampling | Nonstatistical sampling |
|---|---|---|
| **Selection** | Random-based selection, so every item has a known chance of selection | Judgmental selection, still expected to be representative |
| **Evaluation** | Probability theory measures sampling risk | The auditor's judgment evaluates the results |
| **Sampling risk** | Quantified (for example, 5% risk at 95% confidence) | Considered, but not measured |

The difference lies in how sampling risk is handled, not in the quality of the evidence. A nonstatistical sample should usually be about as large as a well-designed statistical sample for the same objective. Professional judgment runs through both approaches: the auditor still defines the population, sets the acceptable risk and tolerable error, and decides what the results mean.

<MultipleChoice id="MCQ-AUD-00607">

The auditor of Kodiak Partners plans a test of details of accounts receivable. A well-designed statistical sample for the test would contain about 90 items, but the auditor prefers nonstatistical sampling for this engagement. Which sample size is most appropriate for the nonstatistical sample?

- About 30 items, since nonstatistical sampling need not measure risk
  > Nonstatistical sampling does not quantify sampling risk, but it still has to hold that risk to an acceptable level. A much smaller sample would leave more risk than the auditor planned to accept.
- About 60 items, since judgment replaces probability theory
  > Using judgment to evaluate the results does not make a smaller sample adequate. The same objective calls for about the same amount of evidence.
- [o] About 90 items, about as large as the statistical sample
  > A nonstatistical sample should usually be about as large as a well-designed statistical sample for the same objective.
- About 180 items, twice as large to offset the unmeasured risk
  > Nonstatistical sampling does not call for doubling the sample. A size close to that of a well-designed statistical sample is generally appropriate.

Statistical and nonstatistical sampling differ in how sampling risk is handled, not in the quality of the evidence. Statistical sampling uses random-based selection and probability theory to measure sampling risk; nonstatistical sampling relies on the auditor's judgment to evaluate it. Both are acceptable, and a nonstatistical sample should usually be about as large as a well-designed statistical sample for the same objective, here about 90 items.

</MultipleChoice>

### Selection Methods {/* #selection-methods */}

| Method | How it works | Use |
|---|---|---|
| **Random selection** | Every item has an equal chance, typically chosen with a random number generator | Statistical or nonstatistical |
| **Systematic selection** | Every *n*th item after a random start | Statistical if the start is random; the auditor must make sure the population has no pattern that lines up with the interval |
| **Monetary unit selection** | Every *n*th dollar, so larger items are more likely to be chosen | Probability-proportional-to-size sampling (see the substantive tests chapter) |
| **Haphazard selection** | The auditor picks items without a structured technique but avoids conscious bias | Nonstatistical only |
| **Block selection** | A contiguous group, such as all December disbursements | Rarely appropriate on its own, because one block seldom represents a full year |

<MultipleChoice id="MCQ-AUD-00608">

Sloth Security receives and deposits cash every day of the week. To test the daily review of cash receipts for Year 1, the auditor plans to select every 7th day of the year after a random start between 1 and 7. Sloth's largest and most error-prone receipts arrive on Mondays. What is the main weakness of this selection plan?

- Systematic selection can be used only in nonstatistical sampling
  > Systematic selection with a random start can be used in statistical sampling. The method is not the problem; the interval is.
- [o] Every day selected falls on the same day of the week
  > An interval of 7 lines up with the weekly pattern, so the sample is all Mondays or contains no Mondays at all. Either way it does not represent the year.
- The random start turns the method into haphazard selection
  > A random start is what makes systematic selection random-based. Haphazard selection uses no structured technique at all.
- Days with larger receipts are more likely to be chosen
  > That describes monetary unit selection, which favors larger items. Systematic selection by day gives each day the same chance.

Systematic selection picks every nth item after a random start, and with a random start it can be used in statistical sampling. Its weakness is a pattern in the population that lines up with the interval. Here the interval of 7 matches the weekly cycle, so all of the roughly 52 days selected fall on one weekday: if the start is a Monday, the sample holds only the busiest days, and otherwise it never tests a Monday. The auditor should choose an interval that does not match the weekly cycle or use random selection.

</MultipleChoice>

### What Makes a Sample Statistical {/* #what-makes-a-sample-statistical */}

AU-C 530 defines statistical sampling by two features, and a sample must have **both** to qualify:

1. **Random selection** of the sample items, and
2. **A statistical technique to evaluate the results**, including a measurement of sampling risk.

A sample that lacks either one is nonstatistical. An auditor who picks items with a random number generator but then evaluates the results by judgment, without measuring sampling risk, has drawn a nonstatistical sample, however carefully the items were chosen. Haphazard and block selection, which are not random-based, cannot support a statistical sample at all.

Statistical sampling helps the auditor design an efficient sample, measure how much evidence the sample provides, and state the sampling risk in numbers, which helps when a conclusion has to be defended. Its costs are the training, software, and effort that random selection and formal evaluation require. Neither approach gives better evidence: properly applied, both are acceptable.

**Example:** The auditor of Polar Inc. selects 80 receivable balances with a random number generator and finds \$3,200 of overstatements. It projects them to the population and compares the projection with tolerable misstatement using its judgment, without computing an allowance for sampling risk. The selection was random, but the evaluation was not statistical, so the sample is nonstatistical. To make it statistical, the auditor would evaluate the results with a technique that measures sampling risk, such as PPS or classical variables sampling.

<MultipleChoice id="MCQ-AUD-00609">

The auditor of Grizzly Industries uses a random number generator to select 70 vendor invoices for a test of details. It projects the misstatements it finds to the population and compares the projection with tolerable misstatement using its judgment, without computing an allowance for sampling risk. How should this sampling approach be described?

- Statistical, because the items were selected at random
  > Random selection is only one of the two features. A statistical sample also evaluates the results with a statistical technique that measures sampling risk.
- Statistical, because the misstatements were projected to the population
  > Misstatements are projected in every sample, statistical or not. Projection alone does not measure sampling risk.
- [o] Nonstatistical, because sampling risk was not measured
  > A statistical sample needs both random selection and a statistical evaluation that measures sampling risk. Without the second, the sample is nonstatistical.
- Not audit sampling, because the results were judged rather than measured
  > The procedure was applied to less than 100% of the invoices and the results were projected to the population, so it is audit sampling, of the nonstatistical kind.

Under AU-C 530, statistical sampling has two characteristics: random selection of the sample items and the use of a statistical technique to evaluate the results, including measurement of sampling risk. A sample that lacks either is nonstatistical. Here the selection was random, but the auditor evaluated the projection by judgment, so the approach is nonstatistical sampling, which is acceptable when properly applied.

</MultipleChoice>

---

## Sampling Risk and Nonsampling Risk {/* #sampling-risk-and-nonsampling-risk */}

**Sampling risk** is the risk that the auditor's conclusion from a sample differs from the conclusion the auditor would reach if the entire population were tested. It exists only because the auditor looked at a sample. Larger samples reduce it, and testing 100% of the items eliminates it.

**Nonsampling risk** is the risk of a wrong conclusion for any other reason: choosing a procedure that cannot detect the problem (vouching recorded payables will never find an unrecorded one), misreading the evidence, or failing to recognize a deviation. A larger sample does nothing for nonsampling risk. Adequate planning, supervision, and the firm's quality management reduce it.

<MultipleChoice id="MCQ-AUD-00610">

The auditor of Kodiak Partners tests a sample of 60 cash disbursements for evidence that each was approved before payment. Which of the following is an example of nonsampling risk?

- [o] A staff auditor overlooks a missing approval on a sampled disbursement
  > Failing to recognize a deviation in an item that was examined has nothing to do with which items were selected. A larger sample would not prevent it, so it is nonsampling risk.
- The sample's deviation rate is lower than the deviation rate in the population
  > A sample that happens to look better than the population is the definition of sampling risk: the conclusion would differ if every disbursement were tested.
- The sample suggests the control fails, though it operates effectively
  > This is the risk of assessing control risk too high, one of the four sampling risks. It arises because only part of the population was examined.
- A different random sample of 60 would have produced a different conclusion
  > Variation in results from one sample to another is sampling risk. It shrinks as the sample grows and disappears when every item is tested.

Sampling risk is the risk that a conclusion based on a sample differs from the conclusion the auditor would reach by testing the entire population, and a larger sample reduces it. Nonsampling risk is the risk of a wrong conclusion for any other reason, such as choosing an inappropriate procedure, misreading evidence, or failing to recognize a deviation. Planning, supervision, and quality management reduce nonsampling risk; sample size does not.

</MultipleChoice>

### The Four Sampling Risks {/* #the-four-sampling-risks */}

Sampling risk can push the auditor in either direction, and the consequences are not equal.

| Procedure | Risk to audit **effectiveness** (wrong opinion) | Risk to audit **efficiency** (extra work) |
|---|---|---|
| **Test of controls** | **Risk of assessing control risk too low** (risk of overreliance): the sample suggests the control works when it does not | **Risk of assessing control risk too high** (risk of underreliance): the sample suggests the control fails when it works |
| **Test of details** | **Risk of incorrect acceptance**: the sample suggests the balance is fairly stated when it is materially misstated | **Risk of incorrect rejection**: the sample suggests the balance is misstated when it is fairly stated |

The effectiveness risks are the dangerous ones. If the auditor relies on a control that does not work, or accepts a balance that is materially wrong, the audit can end in an inappropriate opinion. The efficiency risks are costly but self-correcting: the auditor does more testing than needed, and the extra work usually reveals that the population was fine.

:::tip[Memory Aid]

The risks that threaten the opinion are the ones that make things look **better** than they are: control risk assessed **too low**, and **incorrect acceptance**. Sample size planning focuses on these two.

:::

<MultipleChoice id="MCQ-AUD-00611">

The auditor of Kodiak Partners tests a sample of purchase orders for the required approval and concludes that the control is operating effectively. In fact, the deviation rate in the population is well above the auditor's tolerable rate. Which sampling risk did the auditor encounter, and does it threaten the audit's effectiveness or its efficiency, respectively?

- Risk of overreliance; efficiency
  > The risk is named correctly, but relying on a control that does not work can lead to too little substantive testing and an inappropriate opinion. That threatens effectiveness, not just efficiency.
- Risk of underreliance; efficiency
  > Underreliance is the opposite case: the sample suggests the control fails when it works. It costs extra work but does not threaten the opinion.
- Risk of incorrect acceptance; effectiveness
  > Incorrect acceptance is the matching risk in a test of details, where the auditor accepts a materially misstated balance. This was a test of controls.
- [o] Risk of overreliance; effectiveness
  > The sample made the control look better than it is, so control risk was assessed too low, and relying on the control can leave material misstatements undetected.

In a test of controls, the risk of assessing control risk too low (overreliance) threatens effectiveness, and the risk of assessing it too high (underreliance) threatens efficiency. In a test of details, the matching risks are incorrect acceptance (effectiveness) and incorrect rejection (efficiency). The risks that make things look better than they are threaten the opinion, so sample size planning focuses on them.

</MultipleChoice>

### Confidence Level {/* #confidence-level */}

The **confidence level** (also called the reliability level) is the complement of the effectiveness risk the auditor is willing to accept: the risk of assessing control risk too low in a test of controls, or the risk of incorrect acceptance in a test of details.

$$
\text{Confidence Level} + \text{Acceptable Sampling Risk} = 100\%
$$

If the auditor will accept only a 5% risk of incorrect acceptance when testing Bear Co.'s accounts receivable, the auditor is working at a 95% confidence level. Moving to 90% confidence (10% risk) allows a smaller sample, and moving to 99% confidence requires a larger one.

<MultipleChoice id="MCQ-AUD-00612">

In testing Bear Co.'s accounts receivable, the auditor will accept a 10% risk of incorrect acceptance and a 25% risk of incorrect rejection. What confidence level is the auditor working at?

- 10%
  > This is the risk of incorrect acceptance itself. The confidence level is its complement.
- 65%
  > This subtracts both risks from 100%. The confidence level is the complement of the effectiveness risk alone.
- 75%
  > This uses the risk of incorrect rejection, an efficiency risk. The confidence level is set by the risk of incorrect acceptance.
- [o] 90%
  > The confidence level is 100% minus the 10% risk of incorrect acceptance, the effectiveness risk in a test of details.

The confidence level, or reliability level, is the complement of the effectiveness risk the auditor will accept: the risk of incorrect acceptance in a test of details, or the risk of assessing control risk too low in a test of controls. Here 100% - 10% = 90%. The risk of incorrect rejection threatens only the audit's efficiency and does not set the confidence level.

</MultipleChoice>

#### Setting the Acceptable Risk {/* #setting-the-acceptable-risk */}

The confidence level is a judgment, and it depends on how much the auditor is relying on the sample.

In a **test of controls**, the sample is usually the main evidence that the control operated effectively, so auditors accept only a low risk of assessing control risk too low, commonly 5% or 10%.

In a **test of details**, the acceptable risk of incorrect acceptance depends on how much other evidence the auditor has about the same assertion. Two things drive it:

- **The assessed risk of material misstatement.** The higher the assessed risk, the lower the risk of incorrect acceptance the auditor can accept, and the larger the sample.
- **Other substantive procedures directed at the same assertion.** A substantive analytical procedure or another test of details aimed at the same assertion shares the work of detecting misstatement, so the sample can carry a higher risk of incorrect acceptance and be smaller. Procedures aimed at a different assertion do not count.

**Example:** For the existence of Bear Co.'s receivables, the auditor assesses the risk of material misstatement as low and also performs a precise substantive analytical procedure on sales and receivables. It might accept a 20% risk of incorrect acceptance (80% confidence) for its confirmation sample. Had the risk been high and the confirmations the only evidence about existence, it would accept only 5% (95% confidence), and the sample would be much larger.

<MultipleChoice id="MCQ-AUD-00613">

The auditor of Panda Industries plans confirmation samples to test the existence of receivables at four divisions. The divisions differ only in the assessed risk of material misstatement for existence and in the other substantive procedures the auditor will perform. For which division can the sample carry the highest acceptable risk of incorrect acceptance?

- High assessed risk; a substantive analytical procedure addresses existence
  > A high assessed risk calls for a low risk of incorrect acceptance, even with help from an analytical procedure.
- [o] Low assessed risk; a substantive analytical procedure addresses existence
  > A low assessed risk and another substantive procedure aimed at the same assertion both allow a higher risk of incorrect acceptance, and so a smaller sample.
- Low assessed risk; no other substantive procedure addresses existence
  > With no other procedure aimed at existence, the confirmations carry the whole load, so the acceptable risk is lower than when an analytical procedure shares it.
- Low assessed risk; a substantive analytical procedure addresses valuation
  > A procedure aimed at valuation provides no evidence about existence, so it does not allow a higher risk of incorrect acceptance for the existence test.

In a test of details, the acceptable risk of incorrect acceptance rises as the assessed risk of material misstatement falls and as other substantive procedures directed at the same assertion provide more assurance. Only the division with a low assessed risk and an analytical procedure aimed at existence has both. A procedure aimed at another assertion, such as valuation, does not count. In tests of controls, by contrast, auditors usually accept only a low risk of assessing control risk too low, commonly 5% or 10%.

</MultipleChoice>

---

## How the Next Two Chapters Fit {/* #how-the-next-two-chapters-fit */}

The chapter on tests of controls covers attribute sampling in detail: defining a deviation, setting the tolerable deviation rate, sizing the sample, and comparing the upper deviation rate to the tolerable rate. The chapter on substantive tests covers variables sampling: probability-proportional-to-size sampling, the classical methods (mean-per-unit, ratio, and difference estimation), stratification, and how to project the misstatements found in a sample onto the whole population.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00614">

To test the existence of Grizzly Industries' receivables, the auditor confirms all 12 customer balances over \$200,000 and a random sample of 60 of the remaining 3,000 balances. The 12 large balances make up 45% of the account. How should the auditor use the misstatements found in the confirmations?

- Project the misstatements in all 72 balances to the whole account
  > This treats the 12 large balances as part of the sample. Items chosen because they exceed a threshold are specific items, and their results are not projected.
- [o] Project only the misstatements in the 60 to the smaller balances
  > The 60 balances chosen at random are the audit sample, and they represent only the 3,000 balances they were drawn from. Misstatements in the 12 large balances are counted in full, not projected.
- Evaluate the 60 as an attribute sample of the deviation rate
  > Attribute sampling measures how often a control fails. Confirming balances is a test of details, which measures dollars of misstatement with variables sampling.
- Project nothing, since the 12 balances were chosen deliberately
  > Choosing some items deliberately does not keep the random selection of the rest from being a sample. The 60 represent the smaller balances, so their misstatements are projected.

Testing every balance over \$200,000 is selecting specific items: any misstatement in the 12 is an actual misstatement, counted in full and not projected to anything else. The 60 balances chosen at random from the other 3,000 are an audit sample. Because confirmation here is a test of details, the sample is evaluated with variables sampling, which measures dollars of misstatement, and its misstatements are projected to the 3,000 smaller balances only. The auditor then considers the projected misstatement together with the misstatements found in the 12 large balances.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00615">

The auditor of Sloth Security plans to test the existence of receivables by confirming a sample of balances selected from an aged receivables listing that Sloth's accounting staff prepared. The listing shows 2,400 customer balances totaling \$6,200,000. Which step do auditing standards require before the auditor selects the sample?

- Ask management to represent in writing that the listing is complete
  > A written representation does not replace evidence. The auditor must obtain evidence that information the entity produced is complete before relying on it.
- Remove the balances under \$500 as too small to matter
  > Dropping items makes the population incomplete, so the sample would say nothing about the balances removed. The concern is the reverse: making sure nothing is missing.
- Stratify the listing so the largest balances are tested separately
  > Stratifying can make a sample more efficient, but it is a choice, not a requirement, and it does nothing to show that the listing is complete.
- [o] Foot the listing and agree its total to the general ledger
  > Footing the listing and agreeing its total to the general ledger gives evidence that the population is complete before the sample is drawn from it.

A sample can describe only the population it is drawn from. When the auditor samples from information the entity produced, such as Sloth's aged receivables listing, auditing standards require evidence that the listing is complete before the sample is selected, and footing the listing and agreeing its total to the general ledger provides it. A management representation is not a substitute for that evidence, removing small balances would leave part of the account outside the population, and stratifying is an optional step that makes the sample more efficient.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00616">

To test whether Panda Industries' cash disbursements for Year 1 were approved before payment, the auditor examines all 400 disbursements made in December, Year 1, the busiest month of the year. Panda made about 4,500 disbursements during the year. What is the main weakness of this selection?

- [o] One month is unlikely to represent the whole year
  > Block selection takes a contiguous group. Approvals in the other eleven months may have been handled differently or by other people, so one month seldom represents the year.
- Larger disbursements are more likely to be selected
  > That describes monetary unit selection, which picks every nth dollar. Here every December disbursement was examined, whatever its size.
- The interval may line up with a pattern in the population
  > That is the weakness of systematic selection, which picks every nth item after a random start. Block selection uses no interval.
- Block selection can be used only in statistical sampling
  > Block selection is not random-based, so it cannot support a statistical sample at all. The problem is that it seldom represents the population.

Block selection takes a contiguous group of items, such as all the disbursements of one month. It is rarely appropriate on its own, because one block seldom represents a full year: the control may have operated differently in other months, under other staff, or before a change in procedures. Here the auditor tested 400 of about 4,500 disbursements, all from December, so the results say little about the rest of Year 1. Random selection, or systematic selection with a random start, across the whole year would avoid the problem.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00617">

To test the completeness of Polar Inc.'s accounts payable, a staff auditor vouches a random sample of 40 balances from Polar's year-end payables listing to vendor invoices and finds no exceptions. The senior on the engagement proposes doubling the sample to 80 balances. What kind of risk does this procedure leave, and would doubling the sample reduce it, respectively?

- Risk of incorrect acceptance; reduced
  > Incorrect acceptance is a sampling risk. The problem here is not which payables were drawn but the direction of the test, and a larger sample from the same listing would not fix it.
- Risk of incorrect rejection; reduced
  > Incorrect rejection is the risk of concluding that a fairly stated balance is misstated, an efficiency risk. It does not describe a test that cannot find an omitted liability.
- [o] Nonsampling risk; not reduced
  > Vouching recorded payables can never find a liability that was never recorded. That is the risk of choosing a procedure that cannot detect the problem, and more items from the same listing do not help.
- Nonsampling risk; reduced
  > The risk is named correctly, but sample size does nothing for nonsampling risk. Every balance added comes from the same listing, which cannot contain an unrecorded payable.

To test completeness, the auditor samples from a population that would contain the omitted items, such as cash disbursements after year-end or receiving reports, and traces them into the records. Sampling Polar's recorded payables points the wrong way: an unrecorded liability is not on the listing, so it can never be selected, however many balances are tested. A wrong conclusion caused by choosing a procedure that cannot detect the problem is nonsampling risk. A larger sample reduces only sampling risk; planning and supervision, here a change of population, address nonsampling risk.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00618">

In a test of details, the auditor of Bear Co. concludes from a sample that Bear's accounts receivable are materially misstated. In fact, the balance is fairly stated. Which of the following is the most likely consequence?

- An unmodified opinion on materially misstated statements
  > That results from incorrect acceptance, where a misstated balance looks fairly stated. Here the sample made a fairly stated balance look misstated.
- Too little substantive testing because a weak control was relied on
  > That follows from assessing control risk too low in a test of controls. This was a test of details, and the sample made the balance look worse, not better.
- More substantive testing because an effective control was not relied on
  > That follows from assessing control risk too high, the efficiency risk in a test of controls. The matching risk in a test of details is incorrect rejection.
- [o] Extra audit work that usually shows the balance is fairly stated
  > This is the risk of incorrect rejection. The auditor expands testing or asks Bear to investigate, and the additional evidence usually shows that the balance was fairly stated.

The sample made a fairly stated balance look materially misstated, which is the risk of incorrect rejection in a test of details. It threatens the audit's efficiency rather than its effectiveness: the auditor responds with more testing or asks Bear to investigate, and the additional evidence usually reveals that the balance was fine. The risks that threaten the opinion are the ones that make things look better than they are: incorrect acceptance in a test of details and assessing control risk too low in a test of controls.

</MultipleChoice>
