---
uid: far-adjusting-journal-entries
description: "Adjusting journal entries for accruals and deferrals, with examples, and how correcting entries differ. Free FAR chapter with practice questions."
---

# Adjusting Journal Entries

<Picture name="receipts" />

During the year, most entries are triggered by cash: a customer pays, a supplier is paid, payroll goes out. At period-end, though, some revenues have been earned and some expenses incurred without any cash moving yet, and some cash that already moved relates partly to the next period. **Adjusting journal entries** fix that timing so the statements are on the accrual basis, with revenues and expenses in the period they belong to. This chapter covers the four types of adjustment, shows what goes wrong when one is missed, and distinguishes adjustments from corrections of errors.

Three features make adjusting entries easy to spot. They are recorded at period-end, before the financial statements are issued. They do not involve cash. And each one touches one income statement account and one balance sheet account.

## The Four Types of Adjustment {/* #the-four-types-of-adjustment */}

Every adjustment is either an accrual or a deferral. **Accruals** record revenue or expense before cash changes hands. **Deferrals** adjust amounts for which cash changed hands first.

```drawing
id: FIG-FAR-00016
# Ask which came first, the work or the cash
text: Two kinds of adjustment. When the work came first, as with wages not paid yet or a job not billed yet, it is an accrual. When the cash came first, as with insurance paid a year ahead or a subscription collected a year ahead, it is a deferral.
slide: far/1.2/map/2
buckets h=190
- ![hourglass] The work came first
  - This is __an accrual__
  - Wages, not paid yet
  - Consulting, not billed yet
- ![cash] The cash came first
  - This is __a deferral__
  - Insurance, paid a year ahead
  - A subscription, sold a year ahead
```

### Accrued Revenue {/* #accrued-revenue */}

Revenue has been earned, but cash has not been received and the customer may not yet have been billed. Kodiak Partners earns \$8,000 of consulting revenue in December and bills the client in January. On December 31, it records:

```journal
Dr. Accounts receivable[a]       8,000
    Cr. Consulting revenue[r]        8,000
```

### Accrued Expense {/* #accrued-expense */}

An expense has been incurred, but cash has not yet been paid. Panda Industries owes employees \$12,000 for the last week of the year and will pay them in January. On December 31, it records:

```journal
Dr. Wages expense[x]            12,000
    Cr. Wages payable[l]            12,000
```

#### Interest on a Note {/* #interest-on-a-note */}

<Picture name="calendar" />

Interest is the most common accrual, because it builds up with the passage of time whether or not a payment is due. A borrower accrues interest expense and interest payable for the time that has passed since interest was last paid; the lender records the mirror image, interest receivable and interest income. The amount is the principal times the annual rate times the fraction of a year that has passed:

$$
\text{Accrued interest} = \text{Principal} \times \text{Annual rate} \times \frac{\text{Months outstanding}}{12}
$$

On November 1, Panda Industries borrows \$60,000 from its bank on a six-month, 9% note, with principal and interest due April 30. By December 31 the note has been outstanding for two months, so Panda has incurred \$900 of interest (\$60,000 × 9% × 2/12), even though it pays nothing until April:

```journal
Dec 31
Dr. Interest expense[x]            900
    Cr. Interest payable[l]            900
```

The rate on a note is an annual rate even when the note runs for less than a year, so always multiply by the fraction of the year. Count the months from the date the note was signed, or from the last interest payment, to the balance sheet date. The interest for the months after year-end belongs to the next period, even though it will be paid in the same check.

```drawing
id: FIG-FAR-00017
# Only two of the six months are in Year 1
text: Panda's note runs from November 1 of Year 1 to April 30 of Year 2. The two months up to December 31 are Year 1's, with $900 of interest. The four months after it are Year 2's, with $1,800. All $2,700 is paid on April 30.
slide: far/1.2/accrue/4
timeline -1..7 pad=0
- year gray -1..2 Year 1
- year gray 2..7 Year 2
- 0 w=300 November 1 ;; Panda borrows $60,000
- 1.999 w=300 December 31 ;; Year-end
- 6 w=300 April 30 ;; All $2,700 is paid
- span green 0..2 $900 of interest
- span gray 2..6 $1,800 of interest
```

<MultipleChoice id="MCQ-FAR-00892">

On September 1, Year 1, Grizzly Inc. borrowed \$120,000 from its bank on a two-year, 8% note. Interest is payable each August 31, beginning August 31, Year 2, and the principal is due at maturity. At December 31, Year 1, the bank's prime rate was 7%. Grizzly has recorded no interest on the note. What amount should Grizzly report as interest payable in its December 31, Year 1, balance sheet?

- \$2,400
  > This counts three months, October through December. The note was signed on September 1, so September is the first month of interest, and four months have passed by December 31.
- [o] \$3,200
  > \$120,000 × 8% × 4/12. Interest has built up for September through December, and none of it has been paid.
- \$6,400
  > This is the interest for the eight months from January 1 to August 31, Year 2. That interest has not been incurred yet; it belongs to Year 2.
- \$9,600
  > This is a full year's interest, the amount Grizzly will pay on August 31, Year 2. Only the four months that have passed by December 31 are a Year 1 liability.

Interest accrues with time. From September 1 to December 31, the note has been outstanding four months, so Grizzly has incurred \$120,000 × 8% × 4/12 = \$3,200 of interest, which it will pay with the rest of the year's interest on August 31, Year 2. The prime rate does not matter: interest is computed at the note's stated rate.

```journal
Dec 31, Year 1
Dr. Interest expense[x] 3,200
    Cr. Interest payable[l] 3,200
```

</MultipleChoice>

### Deferred Revenue {/* #deferred-revenue */}

Cash has already been received, but the revenue has not yet been earned. The receipt creates a liability, and the adjustment moves the earned portion to revenue. On October 1, Cub Entertainment collects \$36,000 for a 12-month subscription:

```journal
Oct 1
Dr. Cash[a]                     36,000
    Cr. Unearned revenue[l]         36,000
```

By December 31, three months have been earned (\$36,000 × 3/12):

```journal
Dec 31
Dr. Unearned revenue[l]          9,000
    Cr. Subscription revenue[r]      9,000
```

```drawing
id: FIG-FAR-00018
# Three of the 12 months are earned
text: The $36,000 that Cub Entertainment collected on October 1, as a bar. By December 31, $9,000 is earned, which is revenue, and $27,000 is still owed to the subscriber, which is a liability.
slide: far/1.2/unearned/2
stack max=36000 The subscription sold on October 1: $36,000
- green 9000 $9,000 ;; Earned: revenue
- gray 27000 $27,000 ;; Still owed: a liability
```

<RealExample logos="netflix" title="Monthly fees billed before the month starts">

<Picture name="movie-night" />

Netflix has the same liability every month, because it bills its members before each month starts. At the end of 2025, it had billed about \$1.8 billion that it had not earned yet, mostly monthly fees, equal to about two weeks of its annual revenue. It reports the amount as deferred revenue, a current liability, and expected most of it to become revenue within the next month ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1065280/000106528026000034/R6.htm)).

</RealExample>

### Deferred Expense {/* #deferred-expense */}

Cash has already been paid, but part of what was bought is still unused at year-end. The payment creates an asset, and the adjustment moves the used portion to expense. On July 1, Bear Co. pays \$24,000 for one year of insurance coverage:

```journal
Jul 1
Dr. Prepaid insurance[a]        24,000
    Cr. Cash[a]                     24,000
```

By December 31, six months of coverage have expired (\$24,000 × 6/12):

```journal
Dec 31
Dr. Insurance expense[x]        12,000
    Cr. Prepaid insurance[a]        12,000
```

#### Depreciation {/* #depreciation */}

Depreciation is a deferral on a larger scale. When a company buys equipment, it pays first and records an asset, and each period an adjustment moves the part of the cost used up to expense, just as with prepaid insurance. Two things differ. The amount is an estimate, based on the asset's cost, salvage value, and useful life, rather than a fraction of a contract term. And the credit goes to **accumulated depreciation**, a contra-asset, rather than to the equipment account, so the balance sheet keeps showing the original cost beside the total depreciation to date. Cost less accumulated depreciation is the asset's **carrying amount**.

On April 1, Bear Co. buys a delivery van for \$50,000. It expects to use the van for five years and then sell it for \$5,000, and it uses the straight-line method. Annual depreciation is \$9,000 (\$45,000 ÷ 5), and by December 31 the van has been in service for nine months, so the adjustment is \$6,750 (\$9,000 × 9/12):

```journal
Dec 31
Dr. Depreciation expense[x]      6,750
    Cr. Accumulated depreciation[ca] 6,750
```

The van's carrying amount at December 31 is \$43,250 (\$50,000 - \$6,750). Like the other adjustments, the entry pairs one income statement account with one balance sheet account and involves no cash.

```drawing
id: FIG-FAR-00019
# Year 1 uses up $6,750 of the van's cost
text: The van's $50,000 cost, as a bar. The first $6,750 is used up in Year 1 and is depreciation expense. The next $38,250 is used up in later years. The last $5,000 is the salvage value, which is never depreciated. The last two parts together are the carrying amount, $43,250.
slide: far/1.2/equip/2
stack max=50000 What the van cost: $50,000
- green 6750 $6,750 ;; Year 1
- gray 38250 $38,250 ;; Later years
- (hatch) 5000 $5,000 ;; Salvage value
```

<MultipleChoice id="MCQ-FAR-00893">

On October 1, Year 1, Polar Co. bought equipment for \$84,000. Polar expects to use it for eight years and then sell it for \$12,000, and it uses the straight-line method. At December 31, Year 1, the equipment's fair value is \$80,000. What amount should Polar report as the equipment's carrying amount in its December 31, Year 1, balance sheet?

- \$75,000
  > This subtracts a full year of depreciation. Polar has used the equipment for three months, October through December, so Year 1 bears only \$2,250.
- \$80,000
  > This is the equipment's fair value. Equipment is reported at cost less accumulated depreciation, not at fair value.
- \$81,375
  > This ignores the \$12,000 salvage value. Straight-line depreciation spreads cost less salvage value, \$72,000, over the eight years.
- [o] \$81,750
  > Annual depreciation is \$9,000 (\$72,000 ÷ 8), so three months is \$2,250, and the carrying amount is \$84,000 - \$2,250.

Polar paid for the equipment up front, and each period's adjustment moves the cost used up to expense, with the credit to accumulated depreciation. Annual depreciation is (\$84,000 - \$12,000) ÷ 8 = \$9,000; for October through December it is \$9,000 × 3/12 = \$2,250. The carrying amount is \$84,000 less \$2,250 of accumulated depreciation, or \$81,750.

```journal
Dec 31, Year 1
Dr. Depreciation expense[x] 2,250
    Cr. Accumulated depreciation[ca] 2,250
```

</MultipleChoice>

### Summary of Effects {/* #summary-of-effects */}

| Situation at year-end | Balance sheet effect of the adjustment | Income statement effect |
| --- | --- | --- |
| Earned but not yet collected | Asset increases (receivable) | Revenue increases |
| Incurred but not yet paid | Liability increases (payable) | Expense increases |
| Collected before earned | Liability decreases (unearned revenue) | Revenue increases |
| Paid before incurred | Asset decreases (prepaid) | Expense increases |

<RealExample logos="american-airlines" title="Tickets, wages, and planes at one airline">

<Picture name="plane" />

An airline has most of these at once. At the end of 2025, the balance sheet of American Airlines Group had about \$7.2 billion of "air traffic liability," for tickets sold for flights that had not left yet, and about \$2.1 billion of accrued salaries and wages, which its people had earned and it had not paid yet. Costs that it had paid ahead were in another line, prepaid expenses and other, of about \$0.8 billion. And accumulated depreciation and amortization was about \$25.2 billion, the part of its planes and equipment that had already gone to expense ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/6201/000000620126000014/R5.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00894">

Kodiak Partners has unadjusted Year 1 pretax income of \$150,000. At December 31, Year 1, it has not recorded \$2,000 of interest earned on a note receivable or \$7,000 of wages earned by employees and payable in January. Prepaid insurance includes \$18,000 paid on October 1 for one year of coverage, and unearned revenue includes \$12,000 received on December 1 for four months of services beginning that day. What amount should Kodiak report as Year 1 pretax income?

- [o] \$143,500
  > \$150,000 + \$2,000 of interest - \$7,000 of wages - \$4,500 of expired insurance + \$3,000 of earned revenue.
- \$145,000
  > This records the two accruals but skips the deferrals. The insurance payment and the advance were recorded in balance sheet accounts, so the expired and earned parts must still be moved to the income statement.
- \$148,500
  > This records the two deferrals but skips the accruals, perhaps because no cash has moved. That is exactly why accruals are needed: the interest was earned and the wages incurred in Year 1.
- \$150,500
  > This leaves out the accrued wages. The employees earned them in Year 1, so they are a Year 1 expense even though Kodiak pays them in January.

Each adjustment touches one income statement account and one balance sheet account. Accrued interest adds \$2,000 of revenue; accrued wages add \$7,000 of expense; three months of insurance have expired (\$18,000 × 3/12 = \$4,500 of expense); and one month of the advance has been earned (\$12,000 × 1/4 = \$3,000 of revenue). \$150,000 + \$2,000 - \$7,000 - \$4,500 + \$3,000 = \$143,500.

```drawing
id: FIG-FAR-01004
# Four adjustments on the way to the right income
text: A running total: Before, $150,000; interest earned, plus $2,000; wages owed, minus $7,000; insurance used up, minus $4,500; one month earned, plus $3,000; adjusted, $143,500.
bridge h=360 min=135000 $
- (start) Before | 150000
- Interest // earned | +2000
- Wages // owed | -7000
- Insurance // used up | -4500
- One month // earned | +3000
- (total) Adjusted | 143500
small The columns start at $135,000.
[phone]
table | Amount
- Before | $150,000
- Interest earned | 2,000
- Wages owed | (7,000)
- Insurance used up | (4,500)
- One month earned | 3,000
- (total) Adjusted | $143,500
```

</MultipleChoice>

## Why Adjusting Entries Matter {/* #why-adjusting-entries-matter */}

Because each adjustment touches both statements, a missing adjusting entry misstates both. Return to Bear Co., which paid \$24,000 for annual insurance on July 1. If Bear Co. makes no adjusting entry on December 31, prepaid insurance is overstated by \$12,000 and insurance expense is understated by \$12,000, so pretax income is overstated by \$12,000.

When you work an adjustment problem, start by asking whether cash or performance came first. If performance came first, you are accruing a receivable or a payable. If cash came first, you are reducing an unearned revenue liability or a prepaid asset.

<Picture name="refile" />

The direction of a deferral adjustment also depends on how the cash was first recorded. Some companies post a prepayment straight to expense, or a customer's advance straight to revenue, and adjust at year-end. The adjustment then runs the other way: it moves the part not yet used or earned back to the balance sheet. Had Bear Co. debited the \$24,000 to insurance expense on July 1, its December 31 entry would debit prepaid insurance and credit insurance expense for \$12,000. The adjusted balances are the same either way, but a missed adjustment now has the opposite effect: prepaid insurance is understated by \$12,000, and pretax income is understated by \$12,000.

```drawing
id: FIG-FAR-00020
# Either way, Year 1's insurance expense is $12,000
text: Bear Co.'s Insurance Expense account, two ways. When the $24,000 went to prepaid insurance on July 1, the December 31 entry debits expense for $12,000. When the $24,000 went to expense on July 1, the December 31 entry credits expense for $12,000. Both accounts end with a debit balance of $12,000.
slide: far/1.2/flip
[left 50]
text The asset was debited on July 1
tacct Insurance expense
- left Dec 31 | 12,000
- left (total) Balance | 12,000
[right]
text The expense was debited on July 1
tacct Insurance expense
- left Jul 1 | 24,000
- right Dec 31 | 12,000
- left (total) Balance | 12,000
```

<MultipleChoice id="MCQ-FAR-00895">

On November 1, Year 1, Polar Co. collected \$18,000 for maintenance services to be performed evenly from that day through April 30, Year 2, credited it to service revenue, and made no adjusting entry at year-end. Ignore income taxes. What is the effect of the omission on Polar's December 31, Year 1, liabilities and Year 1 net income, respectively?

- No effect; overstated
  > This sees that revenue is too high but misses the other side of the entry. The \$12,000 for services not yet performed is an obligation to the customer, so it belongs in unearned revenue, a liability.
- Overstated; understated
  > This is the effect of a missed adjustment under the usual recording, a credit to unearned revenue. Polar credited revenue instead, so its missed adjustment runs the other way.
- Understated; no effect
  > This misses where the credit went. The \$12,000 that should be a liability was recorded as revenue, so net income is overstated by the same amount that liabilities are understated.
- [o] Understated; overstated
  > Polar has earned two of the six months (\$6,000), so \$12,000 of the revenue it recorded is still unearned. Without the adjustment, liabilities are \$12,000 too low and net income \$12,000 too high.

Because Polar credited revenue when it collected the cash, the year-end adjustment moves the unearned part back to a liability: \$18,000 × 4/6 = \$12,000.

```journal
Dec 31, Year 1
Dr. Service revenue[r] 12,000
    Cr. Unearned revenue[l] 12,000
```

Omitting it overstates Year 1 revenue and net income by \$12,000 and understates liabilities by the same amount. If the error is never corrected, it reverses in Year 2, when Polar earns the \$12,000 without recording it as revenue.

</MultipleChoice>

### Counterbalancing Errors {/* #counterbalancing-errors */}

A missed accrual or deferral does not stay wrong forever. It is a **counterbalancing error**: the misstatement of one year's income reverses in the next, because the cash or the earned revenue eventually lands in the following year's accounts.

<Picture name="dominoes" />

Suppose Panda Industries forgets to accrue the \$12,000 of wages its employees earned in the last week of Year 1. Year 1 wages expense is \$12,000 too low, so Year 1 net income and retained earnings are \$12,000 too high, and wages payable are \$12,000 too low. In January, Panda pays the wages and, with no payable to reduce, debits the whole \$12,000 to wages expense. Now Year 2 net income is \$12,000 too low. Over the two years the errors cancel, so retained earnings at the end of Year 2 are right, and so is the balance sheet at that date, provided Panda accrues correctly at the end of Year 2.

| | Year 1 | Year 2 |
|---|---|---|
| Net income | Overstated \$12,000 | Understated \$12,000 |
| Retained earnings, end of year | Overstated \$12,000 | Correct |
| Wages payable, end of year | Understated \$12,000 | Correct |

Say that Panda's net income should have been \$80,000 in Year 1 and \$90,000 in Year 2. The error reports \$92,000 and then \$78,000, and both pairs add up to \$170,000:

```drawing
id: FIG-FAR-00021
# One year is too high, and the next is too low
text: Panda's net income, as it should be and with the missed accrual. Year 1 should be $80,000 and is reported as $92,000. Year 2 should be $90,000 and is reported as $78,000. The two years add up to $170,000 either way.
slide: far/1.2/skip/4
columns h=260 $
- (legend) gray As it should be
- (legend) green With the error
- Year 1 | 80,000 | 92,000
- Year 2 | 90,000 | 78,000
[phone]
stack max=92000 Year 1, as it should be
- gray 80000 $80,000
stack max=92000 Year 1, with the error
- green 92000 $92,000
stack max=92000 Year 2, as it should be
- gray 90000 $90,000
stack max=92000 Year 2, with the error
- green 78000 $78,000
```

<Picture name="error-correction-eraser" />

A missed deferral works the same way. If Bear Co. never moves the expired \$12,000 out of prepaid insurance at the end of Year 1, that cost reaches expense when the policy runs out in Year 2, overstating Year 1 income and understating Year 2 income by the same amount. Not every error counterbalances, though. A missed depreciation entry leaves accumulated depreciation understated and retained earnings overstated until it is corrected or the asset is retired, because nothing in the next year's routine entries brings it back.

Say that Bear buys trucks at the start of Year 1 and forgets the year's \$5,000 of depreciation, and then records \$5,000 in Year 2 and in Year 3, as it should. Accumulated depreciation stays \$5,000 behind at every year-end, and retained earnings stay \$5,000 too high:

```drawing
id: FIG-FAR-01687
# Accumulated depreciation is $5,000 behind, every year
text: Pairs of columns for Bear Co.'s accumulated depreciation, what it should be beside what the books show. End of Year 1, $5,000 and zero. End of Year 2, $10,000 and $5,000. End of Year 3, $15,000 and $10,000.
slide: far/1.7/noncb/2
columns h=260 $
- (legend) gray As it should be
- (legend) green On the books
- End of Year 1 | 5,000 | 0
- End of Year 2 | 10,000 | 5,000
- End of Year 3 | 15,000 | 10,000
[phone]
table Year-end | Right | Booked
- Year 1 | $5,000 | $0
- Year 2 | 10,000 | 5,000
- Year 3 | 15,000 | 10,000
```

What the entry is depends on when the error is found. For Panda's \$12,000 of wages, before income taxes:

- **Before the Year 1 books are closed,** it is an ordinary accrual: debit wages expense and credit wages payable.
- **During Year 2, after the wages are paid,** Year 1's expense has already been closed into retained earnings, so the entry goes there: debit retained earnings and credit wages expense, which takes the \$12,000 out of Year 2.
- **After the Year 2 books are closed,** there is no entry to make, because retained earnings are already right. If the two years' income statements are presented again, though, both are corrected.

[The Entry Depends on When the Error Is Found](../special-topics-and-transactions/accounting-changes-and-error-corrections.md#the-entry-depends-on-when-the-error-is-found) works through more errors this way, including ones that do not counterbalance.

<MultipleChoice id="MCQ-FAR-00896">

At December 31, Year 1, Grizzly Inc. failed to accrue \$9,000 of loan interest, which it expensed when paid in January. The error was never discovered, and interest was accrued correctly at December 31, Year 2. Ignore income taxes. What is the effect on Grizzly's Year 2 net income and year-end Year 2 retained earnings, respectively?

- No effect; overstated
  > This treats the error as Year 1's alone. Year 1 income and retained earnings were overstated by \$9,000, but the January payment charged that interest to Year 2, which reverses the error.
- Overstated; overstated
  > This is the effect at the end of Year 1, not Year 2. In Year 2 the error runs the other way, because Year 2 expense includes \$9,000 of Year 1 interest.
- [o] Understated; no effect
  > Year 2 interest expense includes the \$9,000 that belonged to Year 1, so Year 2 net income is \$9,000 too low. That offsets Year 1's \$9,000 overstatement, so retained earnings at the end of Year 2 are right.
- Understated; understated
  > This sees Year 2's understatement but forgets that Year 1 income, and so Year 2's beginning retained earnings, was overstated by the same \$9,000. The two cancel.

The missed accrual is a counterbalancing error. In Year 1, interest expense is understated, so net income and retained earnings are overstated by \$9,000 and interest payable is understated. In Year 2, the payment is debited entirely to interest expense, so Year 2 expense is overstated and net income understated by \$9,000. By December 31, Year 2, the two cancel in retained earnings, and because Grizzly accrued correctly at the end of Year 2, its balance sheet at that date is right.

```drawing
id: FIG-FAR-01006
# The same $9,000, wrong twice, in opposite directions
text: A table. Interest expense, Year 1: Too low; Year 2: Too high. Net income, Year 1: Too high; Year 2: Too low. Ending retained earnings, Year 1: Too high; Year 2: Correct.
table | Year 1 | Year 2
- Interest expense | Too low | Too high
- Net income | Too high | __Too low__
- (total) Ending retained earnings | Too high | __Correct__
```

</MultipleChoice>

## Correcting Entries Are Different {/* #correcting-entries-are-different */}

An adjusting entry updates timing. A **correcting entry** fixes an error, such as a payment posted to the wrong account. Correcting entries may involve cash and may touch two balance sheet accounts or two income statement accounts; adjusting entries do not. Errors discovered after the statements are issued are corrected under the error correction rules covered in the accounting changes chapter.

<RealExample logos="macys" title="False accruals, corrected year by year">

<Picture name="packages" />

Entries that look like ordinary adjustments can need correcting, too. In November 2024, Macy's found that one employee had hidden about \$151 million of delivery expense over about three years with what it called "erroneous accounting accrual entries." The expense was missing from the years it belonged to, so income was too high and liabilities were too low. Macy's went back and corrected each year, and its net income for fiscal 2023 went from \$105 million to \$45 million ([Form 8-K of December 11, 2024](https://www.sec.gov/Archives/edgar/data/794367/000162828024050691/m-20241211xexx991.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00897">

Before issuing its Year 1 financial statements, Bear Co.'s accountant prepared the following entries at December 31, Year 1. Each one debits the first account named and credits the second. Which of them is an adjusting entry rather than a correcting entry?

- Cash and accounts receivable, for a customer payment that was never posted
  > This records a transaction that was missed, so it fixes an error. A correcting entry may involve cash; an adjusting entry never does.
- [o] Interest receivable and interest income, for interest earned in December
  > Interest earned but not yet received is accrued revenue. The entry updates timing at period-end, pairs one balance sheet account with one income statement account, and involves no cash.
- Service revenue and sales revenue, for service fees posted to the sales account
  > This fixes a posting error between two income statement accounts. An adjusting entry always pairs one income statement account with one balance sheet account.
- Supplies and utilities expense, for a supplies purchase posted to utilities expense
  > This entry has the shape of an adjustment (one balance sheet account, one income statement account, and no cash), but its purpose is to fix a misposting. That makes it a correcting entry.

Ask what the entry is for. An adjusting entry updates timing at period-end, so that revenues and expenses fall in the period they belong to; it touches one income statement account and one balance sheet account and never involves cash. A correcting entry fixes an error, such as a missed or misposted transaction, and it may involve cash or two accounts of the same kind. Only the interest accrual is a timing adjustment.

</MultipleChoice>

### Three Steps to a Correcting Entry {/* #three-steps-to-a-correcting-entry */}

Any wrong entry can be fixed in the same three steps: write down the entry that was posted, write the entry that should have been posted, and record the difference between them. (Reversing the whole wrong entry and then posting the right one gives the same balances.)

**A payment recorded as a sale.** A customer sends Kodiak Supply Corp. a \$4,500 check for an invoice from two months ago. The clerk debits cash and credits sales revenue. The debit is right. The credit should have gone to accounts receivable, because the sale was already recorded when it was made. So only the credit side needs fixing:

```journal
Dr. Sales Revenue[r] 4,500
    Cr. Accounts Receivable[a] 4,500
```

**The wrong account and the wrong amount.** Kodiak pays \$3,200 in cash for supplies that it will use next year. The clerk posts the purchase to utilities expense and swaps two digits, so the entry says \$2,300. Cash went down by \$900 too little, so this correction has to include cash:

```journal
Dr. Supplies[a] 3,200
    Cr. Utilities Expense[x] 2,300
    Cr. Cash[a] 900
```

**An asset recorded as an expense.** Kodiak buys a \$24,000 machine that starts work on July 1, Year 1. It should last four years and then be worth \$4,000, but the clerk charges the whole cost to repairs expense. Moving the cost to an asset account is only half of the correction. An asset also needs depreciation, and none was recorded: (\$24,000 - \$4,000) ÷ 4 years is \$5,000 a year, so \$2,500 for the six months of Year 1.

```journal
Dr. Machinery[a] 24,000
    Cr. Repairs Expense[x] 24,000
```

```journal
Dr. Depreciation Expense[x] 2,500
    Cr. Accumulated Depreciation[ca] 2,500
```

Together, the two entries raise Year 1 income before tax by **\$21,500** (\$24,000 - \$2,500).

A trial balance would not have shown any of these mistakes. Each wrong entry had equal debits and credits, so the two columns still agreed. All three were also found before the Year 1 books were closed. Once a year has been closed, its income statement accounts are back at zero, and the correction goes through retained earnings, as [Correcting Entries](../special-topics-and-transactions/accounting-changes-and-error-corrections.md#correcting-entries) explains.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00898">

Kodiak Partners collected \$410,000 from clients during Year 2 and paid \$140,000 of salaries. Its fees receivable, for work performed but not yet collected, were \$22,000 at January 1, Year 2, and \$30,000 at December 31, Year 2. Its unearned fees, for work clients paid for in advance, were \$15,000 at January 1 and \$9,000 at December 31. What amount should Kodiak report as fee revenue for Year 2?

- \$412,000
  > This subtracts the \$6,000 decrease in unearned fees. A decrease means Kodiak earned \$6,000 more of the fees clients paid in advance than it collected in new advances, so it adds to revenue.
- \$418,000
  > This adjusts for the receivables but ignores the unearned fees. Advances collected in earlier years and earned in Year 2 are Year 2 revenue, and new advances still unearned at year-end are not.
- [o] \$424,000
  > \$410,000 collected + \$8,000 increase in fees receivable + \$6,000 decrease in unearned fees.
- \$433,000
  > This counts the whole \$15,000 of beginning unearned fees as earned but forgets that \$9,000 of the year's collections are still unearned at December 31.

Revenue is the cash collected, adjusted for the two accounts that separate earning from collecting. Fees receivable rose \$8,000, so Kodiak earned \$8,000 more than it collected for work already done (an accrual). Unearned fees fell \$6,000, so Kodiak earned \$6,000 more from advances than it received in new ones (a deferral). \$410,000 + \$8,000 + \$6,000 = \$424,000. The salaries are an expense and do not affect revenue.

```drawing
id: FIG-FAR-01008
# Kodiak earned more than it collected, in two ways
text: A running total: Collected, $410,000; receivables grew, plus $8,000; advances worked off, plus $6,000; fee revenue, $424,000.
bridge h=340 min=395000 $
- (start) Collected | 410000
- Receivables // grew | +8000
- Advances // worked off | +6000
- (total) Fee // revenue | 424000
small The columns start at $395,000.
[phone]
table | Amount
- Collected | $410,000
- Receivables grew | 8,000
- Advances worked off | 6,000
- (total) Fee revenue | $424,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00899">

Panda Industries debits purchases of office supplies to supplies on hand, which had a balance of \$3,200 at January 1, Year 2. During Year 2, it received and recorded \$18,500 of supplies, of which \$1,500 was unpaid at year-end. Another \$2,000 of supplies was on order. A count at December 31, Year 2, found \$2,700 of supplies on hand. What amount should Panda report as supplies expense for Year 2?

- \$17,500
  > This counts only the supplies Panda has paid for. The \$1,500 still owed is a payable, but those supplies were received and were available for use like the rest.
- [o] \$19,000
  > \$3,200 on hand at January 1 + \$18,500 received - \$2,700 on hand at December 31.
- \$21,000
  > This adds the \$2,000 of supplies on order. Panda had not received them, so they were not available for use in Year 2.
- \$21,700
  > This is the unadjusted balance of the account, all the supplies available for use. The \$2,700 counted at year-end is still an asset.

Supplies are a deferred expense: Panda recorded the purchases as an asset, and the year-end adjustment moves the supplies used to expense. Before adjustment the account shows \$21,700 (\$3,200 + \$18,500); the count shows that \$2,700 remains, so \$19,000 was used. Whether Panda has paid for the supplies does not change what it used.

```journal
Dec 31, Year 2
Dr. Supplies expense[x] 19,000
    Cr. Supplies on hand[a] 19,000
```

```drawing
id: FIG-FAR-01009
# What was there and is gone was used
text: A T account of Supplies on hand: debit side, January 1, $3,200; debit side, Received, $18,500; credit side, Used, $19,000; debit side, December 31, $2,700.
tacct Supplies on hand
- left January 1 | 3,200
- left Received | 18,500
- right __Used__ | 19,000
- left (total) December 31 | 2,700
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00900">

On April 1, Year 1, Grizzly Inc. paid \$36,000 for 12 months of warehouse rent, beginning that day, and debited the payment to rent expense. The lease can be renewed for another 12 months at \$39,000. Which of the following adjusting entries should Grizzly record at December 31, Year 1?

- [o] Debit prepaid rent \$9,000; credit rent expense \$9,000
  > Three months of the rent, January through March of Year 2, are still unused at December 31 (\$36,000 × 3/12). Because Grizzly charged the whole payment to expense, the adjustment moves that part back to an asset.
- Debit prepaid rent \$27,000; credit rent expense \$27,000
  > This moves the used rent, nine months, back to the balance sheet. The used part is a Year 1 expense and should stay in rent expense; only the unused three months are an asset.
- Debit rent expense \$9,000; credit prepaid rent \$9,000
  > This has the right amount but runs the wrong way. Rent expense is overstated before the adjustment, so the entry must credit it.
- Debit rent expense \$27,000; credit prepaid rent \$27,000
  > This is the adjustment Grizzly would make had it debited the payment to prepaid rent. It charged expense instead, so the adjustment runs the other way.

Ask how the cash was first recorded. Grizzly debited \$36,000 to rent expense, but by December 31 only nine months, \$27,000, have been used. The adjustment moves the unused \$9,000 to prepaid rent, leaving rent expense at \$27,000 and prepaid rent at \$9,000, the same balances Grizzly would have reached had it debited prepaid rent first. The renewal terms do not affect Year 1.

```drawing
id: FIG-FAR-01010
# Three of the 12 months are still ahead
text: A timeline. April 1: Pays $36,000. December 31: Year-end. March 31: Lease ends. A period: $27,000 of rent expense. A period: $9,000 prepaid.
timeline 0..12 pad=40
- 0 w=300 April 1 ;; Pays $36,000
- 9 w=300 December 31 ;; Year-end
- 12 w=300 March 31 ;; Lease ends
- span gray 0..9 $27,000 of rent expense
- span green 9..12 $9,000 prepaid
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00901">

On July 1, Year 1, Bear Co. debited repairs expense for the \$20,000 cost of a machine placed in service that day. Bear depreciates machinery by the straight-line method over five years with a \$4,000 salvage value. It found the error on December 31, Year 1, before the books were closed. By what amount will the correcting entry and the related depreciation adjustment together increase Bear's Year 1 pretax income?

- \$16,800
  > This takes a full year of depreciation, \$3,200. The machine was placed in service on July 1, so Year 1 bears six months.
- \$18,000
  > This ignores the \$4,000 salvage value. Straight-line depreciation spreads cost less salvage value, \$16,000, over the five years.
- [o] \$18,400
  > Moving the machine out of repairs expense adds \$20,000 to pretax income, and six months of depreciation, \$16,000 ÷ 5 × 6/12 = \$1,600, takes back \$1,600.
- \$20,000
  > This makes the correcting entry but not the adjustment. Once the machine is recorded as an asset, the part of its cost used up in Year 1 must be depreciated.

Two entries are needed. The correcting entry fixes the error by moving the \$20,000 from repairs expense to machinery. The adjusting entry then records depreciation for July through December: (\$20,000 - \$4,000) ÷ 5 × 6/12 = \$1,600. Pretax income rises by \$20,000 - \$1,600 = \$18,400.

```journal
Dec 31, Year 1
Dr. Machinery[a] 20,000
    Cr. Repairs expense[x] 20,000
```

```journal
Dec 31, Year 1
Dr. Depreciation expense[x] 1,600
    Cr. Accumulated depreciation[ca] 1,600
```

</MultipleChoice>
