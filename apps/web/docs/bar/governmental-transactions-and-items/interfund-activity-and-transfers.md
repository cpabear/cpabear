---
uid: bar-interfund-activity-and-transfers
description: "Interfund loans, services, transfers, and reimbursements, with entries and eliminations. Free BAR chapter with practice questions."
---

# Interfund Activity and Transfers

<Picture name="moves-cash" />

A government with dozens of funds moves resources among them constantly. The General Fund lends cash to a utility, the motor pool bills the police department, and the council sends money to the debt service fund to pay bondholders. Each fund records its side of these **interfund activities** as if it were dealing with an outsider. When the funds are combined into the government-wide statements, though, many of these internal flows would double-count if left in place.

The BAR blueprint asks you to prepare the journal entries for interfund activity and the eliminations made in the government-wide statements. This chapter defines the four kinds of interfund activity under GASB 34, shows the fund entries for each, and then explains which ones are eliminated, which are reclassified, and which survive.

---

## Four Kinds of Interfund Activity {/* #four-kinds-of-interfund-activity */}

GASB 34 sorts interfund activity into two groups. **Reciprocal** activity is the internal equivalent of an exchange: loans and sales of services. **Nonreciprocal** activity is the internal equivalent of a nonexchange: transfers and reimbursements.

| Kind | What it is | Fund reporting |
|----------|-------------|---------------------|
| **Interfund loans** | Amounts provided with a requirement for repayment | Due from / due to other funds (advances if long-term); not revenue or expenditure |
| **Interfund services provided and used** | Sales of goods or services between funds at prices equivalent to external exchange values | Revenue in the seller; expenditure or expense in the buyer |
| **Interfund transfers** | Flows of assets without an equivalent flow in return and without a requirement for repayment | Transfers in and out: other financing sources and uses in governmental funds |
| **Interfund reimbursements** | Repayments to the fund that paid for an expenditure or expense that belongs to another fund | Not reported as interfund activity: the paying fund reduces its expenditure, and the responsible fund records it |

<Picture name="friend-loan" />

Two classifications trip candidates up. A loan that will not be repaid within a reasonable time is not really a loan: the part not expected to be repaid is reported as a **transfer**. And a **reimbursement** is about correcting which fund bears a cost that one fund paid on another's behalf, while a **transfer** is a deliberate shift of resources, usually authorized in the budget, such as the General Fund's annual subsidy to a transit system or its payment to the debt service fund.

```drawing
id: FIG-BAR-00239
# Loans and services go both ways
text: The four kinds of interfund activity. In a loan, cash goes out now and comes back later. In a sale of services, one fund provides the service and the other pays for it. In a transfer, cash goes out and nothing comes back. In a reimbursement, a fund pays back a cost of its own that another fund had paid.
svg h=250
<text x="0" y="36" font-weight="500">Loan</text><arrow x="0" y="62" width="380" height="80" class="gray" text="Cash now" /><arrow x="0" y="156" width="380" height="80" class="green" way="back" text="Cash later" />
<text x="433" y="36" font-weight="500">Services</text><arrow x="433" y="62" width="380" height="80" class="gray" text="Water" /><arrow x="433" y="156" width="380" height="80" class="green" way="back" text="Payment" />
<text x="866" y="36" font-weight="500">Transfer</text><arrow x="866" y="62" width="380" height="80" class="gray" text="Cash" /><text class="ax" x="866" y="208">Nothing comes back</text>
<text x="1300" y="36" font-weight="500">Reimbursement</text><arrow x="1300" y="62" width="380" height="80" class="gray" text="Cash" /><text class="ax" x="1300" y="208">For its own cost</text>
[phone]
svg h=525 w=760
<text x="0" y="36" font-weight="500">Loan</text><arrow x="0" y="62" width="360" height="80" class="gray" text="Cash now" /><arrow x="0" y="156" width="360" height="80" class="green" way="back" text="Cash later" />
<text x="400" y="36" font-weight="500">Services</text><arrow x="400" y="62" width="360" height="80" class="gray" text="Water" /><arrow x="400" y="156" width="360" height="80" class="green" way="back" text="Payment" />
<text x="0" y="346" font-weight="500">Transfer</text><arrow x="0" y="372" width="360" height="80" class="gray" text="Cash" /><text class="ax" x="0" y="512">Nothing comes back</text>
<text x="400" y="346" font-weight="500">Reimbursement</text><arrow x="400" y="372" width="360" height="80" class="gray" text="Cash" /><text class="ax" x="400" y="512">For its own cost</text>
```

<MultipleChoice id="MCQ-BAR-01159">

During Year 2, Bear City's water utility, an enterprise fund, had the following inflows:

| Item | Amount |
|---|--:|
| Water sold to residents and businesses | \$3,000,000 |
| Water billed to the general fund for city buildings, at standard rates | 70,000 |
| Annual operating subsidy from the general fund | 250,000 |
| Repayment from the general fund for a repair at city hall, a general fund building, that the utility had paid for | 15,000 |

What amount should the water utility fund report as charges for services in its Year 2 statement of revenues, expenses, and changes in fund net position?

- \$3,000,000
  > This leaves out the water billed to the general fund. An interfund service at external prices is revenue to the seller, just as a sale to an outside customer is.
- [o] \$3,070,000
  > Water sold to outside customers (\$3,000,000) plus water sold to the general fund at standard rates (\$70,000).
- \$3,085,000
  > This adds the repayment for the city hall repair. A reimbursement is not revenue: the utility reduces the expense it recorded for a cost that belonged to the general fund.
- \$3,320,000
  > This adds the operating subsidy. A flow from the general fund with nothing given in return and no repayment required is a transfer, reported outside operating revenues.

The water billed to the general fund is an interfund service provided and used, so the utility reports it as revenue at the same rates other customers pay: \$3,000,000 + \$70,000 = \$3,070,000. The subsidy is an interfund transfer, and the repayment is an interfund reimbursement that reduces the utility's repair expense.

</MultipleChoice>

---

## Fund-Level Journal Entries {/* #fund-level-journal-entries */}

### Interfund Loans {/* #interfund-loans */}

The General Fund lends \$200,000 to the Water Utility Fund, to be repaid next year.

General Fund:

```journal
Dr. Due from Water Utility Fund[a] 200,000
Cr. Cash[a] 200,000
```

Water Utility Fund:

```journal
Dr. Cash[a] 200,000
Cr. Due to General Fund[l] 200,000
```

When the loan is repaid, both entries reverse. If the utility turns out to be unable to repay \$50,000 of it, that part stops being a loan and becomes a transfer. The General Fund debits a transfer out and credits the receivable for \$50,000, and the utility debits the payable and credits a transfer in. What the paperwork calls the \$50,000 does not matter. A long-term interfund loan is called an **advance** (advance to or from other funds). In the lending governmental fund, the advance is a long-term receivable, so an equal amount of fund balance is nonspendable unless the repayments are already restricted, committed, or assigned.

<MultipleChoice id="MCQ-BAR-01160">

At December 31, Year 2, Bear City's general fund reports the following receivables from other funds:

| Receivable | Amount |
|---|--:|
| Due from the water utility fund, for a loan repayable in March, Year 3 | \$150,000 |
| Advance to the transit fund, repayable in Year 6 | 400,000 |
| Advance to the parking fund, repayable in Year 5; a council ordinance commits the repayments to a parks program | 200,000 |

What amount of nonspendable fund balance should the general fund report for these receivables?

- [o] \$400,000
  > The advance to the transit fund is a long-term receivable whose repayments are not otherwise constrained, so an equal amount of fund balance is nonspendable.
- \$550,000
  > This adds the short-term loan to the water utility. It will be collected in March, so it is spendable; only long-term interfund receivables give rise to nonspendable fund balance.
- \$600,000
  > This adds the parking fund advance. When the repayments of a long-term receivable are already committed, the amount is reported as committed fund balance instead of nonspendable.
- \$750,000
  > This treats every interfund receivable as nonspendable. Short-term amounts due from other funds are spendable, and an advance whose repayments are committed is classified as committed.

An interfund advance is a long-term receivable, so the lending governmental fund reports an equal amount of fund balance as nonspendable, unless the repayments are already restricted, committed, or assigned. The transit fund advance qualifies, so \$400,000 is nonspendable. The parking fund advance adds \$200,000 to committed fund balance, and the short-term loan to the water utility is spendable.

```drawing
id: FIG-BAR-01207
# Two tests before a receivable is called nonspendable
text: Questions in order. Is it repaid within a year? If yes: Spendable: $150,000. Are its repayments already committed? If yes: Committed: $200,000. At the end: Nonspendable: $400,000.
fork
- Is it repaid within a year? | Yes > Spendable: $150,000
- Are its repayments already committed? | Yes > Committed: $200,000
- (end) Nonspendable: $400,000
```

</MultipleChoice>

#### Borrowing From Another Fund vs. Issuing Bonds {/* #borrowing-from-another-fund-vs-issuing-bonds */}

<Picture name="borrow-next-door" />

A governmental fund reports money it borrows from another fund very differently from money it borrows from investors. When a capital projects fund issues bonds, the proceeds are an **other financing source**, and the bonds themselves are not a liability of the fund: they are general long-term debt, reported only in the government-wide statements. When the same fund borrows from the General Fund instead, nothing is reported among other financing sources. Interfund loans are reported only as interfund receivables and payables, so the borrowing fund records a liability, due to the General Fund or, for a long-term loan, an **advance from** the General Fund, and keeps it on its own balance sheet until the loan is repaid, however many years that takes. Its fund balance does not change, because the cash it received is matched by the liability.

For example, a capital projects fund sells \$2,000,000 of bonds at face value and receives a \$600,000 advance from the General Fund, repayable over four years:

```journal
Dr. Cash[a] 2,600,000
Cr. Other Financing Sources (Bond Proceeds)[ofs] 2,000,000
Cr. Advance From General Fund[l] 600,000
```

The bond proceeds raise the fund's fund balance by \$2,000,000. The advance raises it by nothing.

```drawing
id: FIG-BAR-00240
# Only the bonds raise fund balance
text: The $2,600,000 of cash that a capital projects fund receives. The $2,000,000 from its bonds is an other financing source, so it raises fund balance. The $600,000 advance from the General Fund is a liability of the fund, so it raises fund balance by nothing.
stack max=2600000 $2,600,000 of cash
- green 2000000 $2,000,000 from bonds ;; Raises fund balance
- (hatch) 600000 $600,000 advance ;; A liability
```

<MultipleChoice id="MCQ-BAR-01161">

During Year 2, Bear City's fire station capital projects fund received the following:

| Inflow | Amount |
|---|--:|
| Proceeds of general obligation bonds, issued at face value | \$3,000,000 |
| State construction grant, with all eligibility requirements met | 500,000 |
| Advance from the general fund, repayable over five years | 800,000 |
| Transfer from the general fund, with no repayment required | 400,000 |

What amount should the capital projects fund report as other financing sources in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- \$3,000,000
  > This leaves out the transfer from the general fund. A transfer in is an other financing source, reported in the same section as the bond proceeds.
- [o] \$3,400,000
  > The bond proceeds (\$3,000,000) and the transfer in (\$400,000). The advance is a liability of the fund, and the grant is revenue.
- \$3,900,000
  > This adds the state grant. A grant is intergovernmental revenue, reported with the fund's revenues, not among other financing sources.
- \$4,200,000
  > This adds the advance from the general fund. An interfund loan is reported only as an interfund payable, never as an other financing source, however long its term.

Bond proceeds and transfers in are other financing sources: \$3,000,000 + \$400,000 = \$3,400,000. The \$800,000 advance is an interfund loan, so the capital projects fund reports it as a liability, an advance from the general fund, and the general fund reports a matching receivable. The bonds themselves are general long-term debt, reported in the government-wide statements rather than in the fund, and the state grant is revenue.

</MultipleChoice>

### Interfund Services Provided and Used {/* #interfund-services-provided-and-used */}

The Water Utility Fund bills the General Fund \$50,000 for water used in city buildings, at the same rates other customers pay.

Water Utility Fund:

```journal
Dr. Due from General Fund[a] 50,000
Cr. Charges for Services[r] 50,000
```

General Fund:

```journal
Dr. Expenditures[xp] 50,000
Cr. Due to Water Utility Fund[l] 50,000
```

<MultipleChoice id="MCQ-BAR-01162">

During Year 2, Bear City's General Fund had the following transactions with other funds:

| Transaction | Amount |
|---|--:|
| Vehicle charges billed by the motor pool, an internal service fund, for police cars, at rates set to recover the motor pool's costs | \$120,000 |
| Water billed by the water utility fund for city buildings, at standard rates | 50,000 |
| Payment to the motor pool to buy new vehicles, with no repayment required | 200,000 |

The motor pool also billed the water utility \$30,000 for its trucks. What amount should the General Fund report as expenditures for these items in Year 2?

- \$50,000
  > This leaves out the motor pool's charges. Billings by an internal service fund are interfund services, which the fund that buys them reports as expenditures.
- [o] \$170,000
  > The motor pool's vehicle charges (\$120,000) and the water bill (\$50,000), both interfund services provided and used.
- \$200,000
  > This adds the motor pool's billing to the water utility. That service was bought by the utility, which reports it as its own expense.
- \$370,000
  > This adds the payment for new vehicles. A flow with nothing received in return and no repayment required is a transfer out, an other financing use, not an expenditure.

Interfund services provided and used, including an internal service fund's billings to the departments it serves, are reported as revenue by the seller and as an expenditure by a governmental fund that buys them (or an expense, if the buyer is a proprietary fund). The General Fund's expenditures for these items are \$120,000 + \$50,000 = \$170,000. The \$200,000 is a transfer out, and the \$30,000 is the water utility's expense.

</MultipleChoice>

#### Payments in Lieu of Taxes {/* #payments-in-lieu-of-taxes */}

<Picture name="water-company" />

A city-owned utility pays no property tax, but it still receives police and fire protection, street maintenance, and the other services the city provides to every property owner. Many cities therefore have their utilities make an annual **payment in lieu of taxes** (PILOT) to the General Fund.

How the payment is reported depends on what the utility gets for it. If the PILOT is reasonably equivalent in value to the general government services the utility receives, it is an interfund service provided and used: revenue of the General Fund and an expense of the utility, like any other sale of services between funds. If it is not, because the council sets it to support the General Fund's budget without regard to the services the utility receives, it is an interfund **transfer**: a transfer in (an other financing source) of the General Fund and, under GASB 103, a noncapital subsidy provided by the utility.

For example, Bear City's water utility pays the General Fund \$120,000 a year, an amount that approximates the value of the fire, police, and street services its plant and lines receive. Each fund records it as an interfund service.

Water Utility Fund:

```journal
Dr. Payment in Lieu of Taxes Expense[x] 120,000
Cr. Cash[a] 120,000
```

General Fund:

```journal
Dr. Cash[a] 120,000
Cr. Payment in Lieu of Taxes Revenue[r] 120,000
```

The name does not decide the treatment. A payment with no reasonable relationship to the services received is a transfer, whatever the ordinance calls it.

<MultipleChoice id="MCQ-BAR-01163">

During Year 2, Bear City's general fund received the following payments from two enterprise funds:

| Payment | Amount |
|---|--:|
| Electric utility's payment in lieu of taxes, which approximates the value of the police, fire, and street services the city provides to the utility | \$300,000 |
| Parking fund's annual payment, which the council sets each year to help balance the general fund's budget, unrelated to any services the parking fund receives | 150,000 |
| Electric utility's repayment of an insurance premium that the general fund paid on the utility's behalf | 20,000 |

What amount should the general fund report as transfers in for Year 2?

- \$0
  > This treats both payments as interfund services. Only a payment that is reasonably equivalent in value to the services received is a service; the parking fund's payment is unrelated to services, so it is a transfer.
- [o] \$150,000
  > The parking fund's payment, which has no relationship to services received, is a transfer. The electric utility's payment is interfund service revenue, and its repayment of the premium is a reimbursement.
- \$170,000
  > This adds the repayment of the insurance premium. A reimbursement is not a transfer: the general fund reduces the expenditure it recorded for a cost that belonged to the utility.
- \$450,000
  > This treats every payment in lieu of taxes as a transfer. The electric utility's payment approximates the value of the services it receives, so it is an interfund service, reported as revenue.

A payment in lieu of taxes is an interfund service provided and used when it is reasonably equivalent in value to the general government services the utility receives, and a transfer when it is not. The electric utility's \$300,000 meets that test, so it is general fund revenue. The parking fund's \$150,000 is set to support the general fund's budget without regard to services, so it is a transfer in, an other financing source. The \$20,000 is a reimbursement that reduces the general fund's expenditures. Transfers in are \$150,000.

```drawing
id: FIG-BAR-01208
# Three payments in, and only one is a transfer
text: Questions in order. Does it repay the utility's own cost? If yes: Reimbursement: $20,000. Is it worth about what the services are? If yes: Service: $300,000. At the end: Transfer in: $150,000.
fork
- Does it repay the utility's own cost? | Yes > Reimbursement: $20,000
- Is it worth about what the services are? | Yes > Service: $300,000
- (end) Transfer in: $150,000
```

</MultipleChoice>

### Interfund Transfers {/* #interfund-transfers */}

The General Fund transfers \$500,000 to a capital projects fund to help pay for a new station.

General Fund:

```journal
Dr. Transfer Out to Capital Projects Fund[ofu] 500,000
Cr. Cash[a] 500,000
```

Capital Projects Fund:

```journal
Dr. Cash[a] 500,000
Cr. Transfer In from General Fund[ofs] 500,000
```

In governmental funds, transfers in are **other financing sources** and transfers out are **other financing uses**, reported after revenues and expenditures. In a proprietary fund, under **GASB 103**, transfers are **noncapital subsidies** (or, if restricted for capital assets, other nonoperating revenues), as explained in [Proprietary Funds Financial Statements](../governmental-financial-statements/proprietary-funds-financial-statements.md).

<MultipleChoice id="MCQ-BAR-01164">

During Year 2, Bear City's transit system, an enterprise fund, collected \$2,000,000 of fares from riders and \$40,000 from the General Fund for employee bus passes at standard fares. It also received two transfers from the General Fund: a \$300,000 operating subsidy and \$500,000 restricted to buying new buses. What amounts should the transit fund report as noncapital subsidies and as other nonoperating revenues, respectively, in its Year 2 statement of revenues, expenses, and changes in fund net position?

- \$0; \$0
  > This puts both transfers on a separate transfers line after the nonoperating items, the superseded GASB 34 format. Under GASB 103, transfers are subsidies or other nonoperating items.
- \$0; \$800,000
  > This reports both transfers with the other nonoperating revenues. Only a transfer restricted for capital assets goes there; the operating subsidy is a noncapital subsidy.
- [o] \$300,000; \$500,000
  > The operating subsidy is a noncapital subsidy, and the transfer restricted for buses is reported with the other nonoperating revenues.
- \$800,000; \$0
  > This reports the transfer for buses as a noncapital subsidy. A transfer restricted for capital assets is reported with the other nonoperating revenues.

In a proprietary fund under GASB 103, transfers in are noncapital subsidies, unless they are restricted for capital assets, in which case they are reported with the other nonoperating revenues. The \$300,000 operating subsidy is a noncapital subsidy, and the \$500,000 for buses is an other nonoperating revenue. The \$40,000 for bus passes is an interfund service at standard fares, so it is operating revenue, like the riders' fares.

```drawing
id: FIG-BAR-01209
# What the money is for decides where it is reported
text: Bus passes, $40,000: Operating revenue. Running costs, $300,000: Noncapital subsidy. New buses, $500,000: Other nonoperating revenue.
cards h=200
- ![ticket] Bus passes, $40,000 ;; Operating revenue
- ![coins] Running costs, $300,000 ;; Noncapital subsidy
- ![buses] New buses, $500,000 ;; Other nonoperating revenue
```

</MultipleChoice>

### Interfund Reimbursements {/* #interfund-reimbursements */}

The General Fund paid \$30,000 for supplies that belong to a special revenue fund. The special revenue fund now repays it.

General Fund (the expenditure was never really its own, so it reverses it):

```journal
Dr. Cash[a] 30,000
Cr. Expenditures[xp] 30,000
```

Special Revenue Fund:

```journal
Dr. Expenditures[xp] 30,000
Cr. Cash[a] 30,000
```

No transfer accounts are used. After the reimbursement, the expenditure appears only in the fund that should bear it.

<MultipleChoice id="MCQ-BAR-01165">

During Year 2, Bear City's general fund had the following transactions with other funds:

| Transaction | Amount |
|---|--:|
| Annual operating subsidy paid to the transit enterprise fund | \$400,000 |
| Cash sent to the debt service fund for this year's principal and interest | 650,000 |
| Loan to the transit fund, of which the council has determined \$200,000 will not be repaid | 300,000 |
| Payment to the water utility fund for water used by city departments, at standard rates | 80,000 |
| Repayment received from a special revenue fund for supplies the general fund bought on its behalf | 30,000 |

What amount should the general fund report as transfers out in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- \$600,000
  > This treats the cash sent to the debt service fund as a debt service expenditure. The debt service fund pays the bondholders and records the expenditure; the general fund's payment to it, with no repayment required, is a transfer.
- \$850,000
  > This treats the transit subsidy as an expenditure. A subsidy sent to another fund, with nothing received in return and no repayment required, is a transfer.
- \$1,050,000
  > This reports the whole \$300,000 as a loan. The \$200,000 that will not be repaid is not really a loan, so it is reported as a transfer.
- [o] \$1,250,000
  > The transit subsidy (\$400,000), the transfer to the debt service fund (\$650,000), and the part of the loan that will not be repaid (\$200,000).

Transfers are flows of assets between funds with no equivalent flow in return and no requirement for repayment: \$400,000 + \$650,000 + \$200,000 = \$1,250,000 of transfers out, reported as other financing uses. The other \$100,000 of the loan remains a receivable from the transit fund. The water bill is an interfund service at external prices, so it is an expenditure of the general fund, and the special revenue fund's repayment is a reimbursement that reduces the general fund's expenditures.

```drawing
id: FIG-BAR-01210
# Part of the loan is a transfer too
text: A running total: Transit subsidy, $400,000; debt service fund, plus $650,000; loan that will not be repaid, plus $200,000; transfers out, $1,250,000.
bridge h=360 $
- (start) Transit // subsidy | 400000
- Debt service // fund | +650000
- Loan that will // not be repaid | +200000
- (total) Transfers // out | 1250000
[phone]
table | Amount
- Transit subsidy | $400,000
- Debt service fund | 650,000
- Loan that will not be repaid | 200,000
- (total) Transfers out | $1,250,000
```

</MultipleChoice>

---

## Where It Appears in the Fund Statements {/* #where-it-appears-in-the-fund-statements */}

<Picture name="ledger" />

On the **governmental funds balance sheet**, "due from other funds" and "due to other funds" are current assets and liabilities, and "advances to (from) other funds" are long-term.

On the **governmental funds statement of revenues, expenditures, and changes in fund balances**, transfers appear in the other financing sources and uses section:

```
  Revenues                                    X,XXX
- Expenditures                               (X,XXX)
= Excess (deficiency) of revenues
    over expenditures                         X,XXX
  Other financing sources (uses):
    Transfers in                              X,XXX
    Transfers out                            (X,XXX)
  Unusual or infrequent items (if any)        X,XXX
= Net change in fund balances                 X,XXX
```

<MultipleChoice id="MCQ-BAR-01166">

Bear City's General Fund reports the following for Year 2:

| Item | Amount |
|---|--:|
| Revenues | \$10,000,000 |
| Expenditures | 9,200,000 |
| Transfer out to the debt service fund | 450,000 |
| Transfer in from the water utility fund | 150,000 |
| Loan to the transit fund, repayable in Year 3 | 100,000 |

What amount should the General Fund report as the excess of revenues over expenditures in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- \$350,000
  > This treats the transfer out as an expenditure. Transfers are other financing uses, reported after the excess of revenues over expenditures.
- \$500,000
  > This is the net change in fund balances, which also includes both transfers. The transfers come after the excess of revenues over expenditures, in the other financing sources and uses section.
- \$700,000
  > This treats the loan as an expenditure. A loan to another fund is a receivable, due from the transit fund, and does not affect the operating statement.
- [o] \$800,000
  > Revenues of \$10,000,000 less expenditures of \$9,200,000. Transfers are reported below this line, and the loan is a receivable.

The excess (deficiency) of revenues over expenditures compares revenues with expenditures only: \$10,000,000 - \$9,200,000 = \$800,000. Transfers in and out follow in the other financing sources (uses) section, giving a net change in fund balances of \$800,000 - \$450,000 + \$150,000 = \$500,000. The loan to the transit fund is reported as a due from other funds on the balance sheet.

```drawing
id: FIG-BAR-01211
# Transfers come in only after the $800,000
text: A running total: Revenues less expenditures, $800,000; transfer out, minus $450,000; transfer in, plus $150,000; change in fund balance, $500,000.
bridge h=360 $
- (start) Revenues less // expenditures | 800000
- Transfer out | -450000
- Transfer in | +150000
- (total) Change in // fund balance | 500000
[phone]
table | Amount
- Revenues less expenditures | $800,000
- Transfer out | (450,000)
- Transfer in | 150,000
- (total) Change in fund balance | $500,000
```

</MultipleChoice>

### Nonroutine Transfers and Note Disclosures {/* #nonroutine-transfers-and-note-disclosures */}

Most transfers recur every year, such as the General Fund's payment to the debt service fund or its subsidy to the transit system. Some happen once. When a capital project is finished, for example, the capital projects fund often sends its leftover cash to the debt service fund that pays the project's bonds, and then closes. Older materials call a one-time transfer of a fund's remaining balance a **residual equity transfer** and report it as a direct adjustment to fund balance. GASB 34 eliminated that category. Every interfund transfer, routine or not, is reported the same way: as a transfer in or out among the other financing sources and uses of a governmental fund (and as a subsidy or other nonoperating item in a proprietary fund).

<Picture name="notes" />

The face of the statements shows only totals, so GASB 38 requires the notes to explain interfund activity:

- **Interfund balances:** the amounts due from other funds, by individual major fund, with the other funds in groups; the purpose of the balances; and the amount of any balances not expected to be repaid within one year of the statement date.
- **Interfund transfers:** the amounts transferred, with the same groupings; a general description of the principal purposes of the transfers; and the description and amount of each significant transfer that is not expected to occur routinely or is inconsistent with the activities of the fund making it.

A transfer from a capital projects fund to the General Fund to cover an operating deficit is the classic transfer that needs its own description: a capital projects fund exists to acquire or build capital assets, not to pay for operations.

<MultipleChoice id="MCQ-BAR-01167">

In Year 2, Bear City closed its library capital projects fund and sent the fund's remaining \$90,000 of cash to the debt service fund, with no repayment required. How should the debt service fund report the \$90,000 in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- [o] As a transfer in among other financing sources
  > Every interfund transfer, routine or one-time, is reported as a transfer in or out in the other financing sources and uses section.
- As a direct addition to its beginning fund balance
  > This is the residual equity transfer of older materials, a category GASB 34 eliminated. A closing fund's transfer of its remaining resources is reported like any other transfer.
- As a reduction of its debt service expenditures
  > Reducing expenditures is the treatment for a reimbursement, which corrects which fund bears a cost. The capital projects fund paid no cost on the debt service fund's behalf.
- As miscellaneous revenue of the debt service fund
  > Resources moved from one of the city's funds to another are not revenue. A flow with nothing given in return and no repayment required is a transfer.

GASB 34 replaced the old split between operating transfers and residual equity transfers with a single category, interfund transfers. The debt service fund reports a \$90,000 transfer in and the capital projects fund a \$90,000 transfer out, both in the other financing sources and uses section. Because the transfer will not recur, Bear City also describes it in the notes if it is significant.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01168">

At December 31, Year 2, Bear City's general fund reports the following receivables from other funds:

| Receivable | Amount |
|---|--:|
| Due from the parking fund, for a loan repayable in April, Year 3 | \$120,000 |
| Advance to the transit fund, repayable in four annual installments of \$100,000 beginning June 30, Year 3 | 400,000 |
| Due from a special revenue fund, for supplies the general fund bought on its behalf, repaid in January, Year 3 | 25,000 |

What amount should Bear City disclose in its notes as interfund balances not expected to be repaid within one year of the statement date?

- \$100,000
  > This is the installment due on June 30, Year 3, which will be repaid within one year. The disclosure covers the installments due after that.
- [o] \$300,000
  > The three installments of the transit fund advance due after December 31, Year 3. Everything else will be repaid during Year 3.
- \$400,000
  > This treats the whole advance as long-term. The installment due on June 30, Year 3, will be repaid within one year of the statement date.
- \$545,000
  > This is the total of all interfund receivables, which the notes also show by fund. The separate disclosure asked about covers only the balances not expected to be repaid within one year.

GASB 38 requires the notes to show interfund balances by fund, to state their purpose, and to disclose the amount not expected to be repaid within one year of the statement date. The parking fund loan and the special revenue fund's balance will be repaid early in Year 3, and the first \$100,000 installment of the transit fund advance falls due on June 30, Year 3. The remaining three installments, \$300,000, are due after December 31, Year 3.

```drawing
id: FIG-BAR-01212
# Only the first installment falls inside the next year
text: A timeline. December 31, Year 2. A period: Within one year. June, Year 3: $100,000. June, Year 4: $100,000. June, Year 5: $100,000. June, Year 6: $100,000. A period: Disclosed: $300,000.
timeline 0..4
- 0 w=300 December 31, Year 2
- span gray 0..1 Within one year
- 0.5 ^ w=280 June, Year 3 ;; $100,000
- 1.5 ^ w=280 June, Year 4 ;; $100,000
- 2.5 ^ w=280 June, Year 5 ;; $100,000
- 3.5 ^ w=280 June, Year 6 ;; $100,000
- span green 1..4 Disclosed: $300,000
```

</MultipleChoice>

---

## Eliminations in the Government-Wide Statements {/* #eliminations-in-the-government-wide-statements */}

The government-wide statements have two columns for the primary government: **governmental activities** and **business-type activities**. The question for each interfund item is whether both sides land in the same column.

| Kind of activity | Both sides in the same column | Sides in different columns |
|------------------------|--------------------------|----------------------|
| Interfund loans (due to/from) | Eliminated | Reported as **internal balances**, which offset in the total column |
| Interfund transfers | Eliminated | Reported on the **transfers** line, which offsets in the total column |
| Interfund services provided and used | Not eliminated between functions (see internal service funds below) | Not eliminated; reported as revenue and expense |
| Interfund reimbursements | Already removed at the fund level | Already removed at the fund level |

**Interfund services between functions are not eliminated** because they reflect real costs of the buying function at real prices. When a water utility bills the police department at its standard rates, public safety really does incur a water expense, and the utility really does earn charges for services.

**Internal service funds** are the exception. Most of their customers are governmental departments, and their assets and liabilities are folded into governmental activities. If their billings to those departments stayed in, governmental activities would show the motor pool's costs twice: once as the motor pool's own salaries and depreciation, and again as the departments' charges. So the billings are eliminated, and any profit or loss the internal service fund made is allocated back to the functions it billed. The details are in [Deriving Government-Wide Financial Statements](deriving-government-wide-financial-statements.md).

:::tip[Exam Tip]

Ask two questions. First: is it an interfund service at external prices between functions? If yes, it stays (unless it is an internal service fund billing). Second: does it cross between governmental and business-type activities? If yes, loans become internal balances and transfers stay on the transfers line. If it is neither, eliminate it.

:::

```drawing
id: FIG-BAR-00241
# The motor pool's bill goes, and the water bill stays
text: Two bills to the police department in the government-wide statements. The motor pool is an internal service fund inside governmental activities, as the police are, so its bill is eliminated. The water utility is in business-type activities and bills at its standard rates, so its bill stays, as revenue in one column and an expense in the other.
svg h=310
<rect x="0" y="0" width="1040" height="310" fill="var(--track)" /><rect x="1054" y="0" width="626" height="310" fill="var(--track)" />
<text x="30" y="56" font-weight="500">Governmental activities</text><text x="1084" y="56" font-weight="500">Business-type activities</text>
<picture name="workshop" x="150" y="229" width="150" height="150" /><text x="150" y="268" text-anchor="middle">Motor pool</text>
<picture name="city-safety-hub" x="790" y="229" width="150" height="150" /><text x="790" y="268" text-anchor="middle">Police</text>
<picture name="well-pump" x="1520" y="229" width="150" height="150" /><text x="1520" y="268" text-anchor="middle">Water utility</text>
<arrow x="270" y="118" width="410" height="80" class="gray" text="Eliminated" />
<arrow x="900" y="118" width="500" height="80" class="green" way="back" text="Stays" />
[phone]
cards h=230
- ![workshop] The motor pool bills the police ;; Both governmental: eliminated
- ![well-pump] The water utility bills the police ;; Across the columns: it stays
```

<MultipleChoice id="MCQ-BAR-01169">

At December 31, Year 2, Bear City's fund balance sheets show the following interfund amounts. The water utility is an enterprise fund, and the internal service fund serves mainly governmental departments.

| Fund | Interfund receivable | Amount |
|---|---|--:|
| General fund | Due from the water utility fund, for a short-term loan | \$150,000 |
| Water utility fund | Due from the general fund, for water billed at standard rates | 60,000 |
| General fund | Due from a special revenue fund | 40,000 |
| Internal service fund | Due from the general fund | 25,000 |

What amount should Bear City report as internal balances for governmental activities in its December 31, Year 2, government-wide statement of net position?

- [o] \$90,000
  > Governmental activities are owed \$150,000 by the water utility and owe it \$60,000, a net internal receivable of \$90,000. The other two balances are both inside governmental activities and are eliminated.
- \$130,000
  > This adds the \$40,000 due from the special revenue fund. Both funds are governmental, so the receivable and the payable cancel within the governmental activities column.
- \$150,000
  > This counts only the loan. The \$60,000 the general fund owes for water is also a balance between governmental and business-type activities, so it is netted into internal balances.
- \$210,000
  > This adds the \$60,000 the general fund owes instead of subtracting it. A payable to business-type activities reduces governmental activities' net internal balance.

Interfund receivables and payables between funds in the same column are eliminated, and those between governmental and business-type activities become internal balances, which offset in the total column. The general fund's \$150,000 receivable from the water utility and its \$60,000 payable to it net to an internal balance of \$90,000 for governmental activities (and a negative \$90,000 for business-type activities). The special revenue fund and the internal service fund are both part of governmental activities, so their balances with the general fund are eliminated.

```drawing
id: FIG-BAR-01213
# What each side owes the other nets to $90,000
text: Bars to compare. The water utility owes the general fund: $60,000 and $90,000 (internal balance). The general fund owes the water utility: $60,000.
stack max=150000 The water utility owes the general fund
- gray 60000 $60,000
- green 90000 $90,000 ;; Internal balance
stack max=150000 The general fund owes the water utility
- gray 60000 $60,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01170">

Bear City's water utility is an enterprise fund, and its motor pool is an internal service fund that serves mainly governmental departments. Which of the following interfund activities is reported as both a revenue and an expense in the city's government-wide statement of activities?

- [o] The water utility's bill to the police department for water
  > This is an interfund service between functions in different columns. Public safety really incurs the water cost, and the utility really earns the charges, so neither side is eliminated.
- The motor pool's bill to the police department for vehicle use
  > Internal service fund billings to governmental departments are eliminated, and any profit or loss is allocated back to the functions billed, so the motor pool's costs are not counted twice.
- The General Fund's transfer to the debt service fund for bond payments
  > Both funds are governmental, so the transfer in and the transfer out are eliminated within the governmental activities column.
- The General Fund's operating subsidy to the water utility
  > A transfer between governmental and business-type activities is reported on the transfers line, not as revenue and expense, and it offsets in the total column.

Interfund services provided and used between functions are not eliminated, because they reflect real costs of the buying function at real prices: the police department reports a water expense, and the utility reports charges for services. Internal service fund billings are the exception and are eliminated. Transfers within governmental activities are eliminated, and transfers between governmental and business-type activities go on the transfers line.

</MultipleChoice>

### Internal Service Funds That Mainly Serve Enterprise Funds {/* #internal-service-funds-that-mainly-serve-enterprise-funds */}

Most internal service funds are folded into governmental activities because most of their customers are governmental departments. The rule really turns on who the customers are. When enterprise funds are the predominant or only participants in an internal service fund, such as a garage that maintains the trucks of the water, sewer, and electric utilities, GASB 34 reports that fund's assets and liabilities in the **business-type activities** column instead. In the fund statements it is still an internal service fund, shown with the city's other internal service funds; only its government-wide column changes.

Moving the fund to the other column changes how its interfund activity is treated, because the elimination rules depend on columns, not on fund types. Its billings to the utilities, and its balances and transfers with enterprise funds, are now inside business-type activities, so they are eliminated there. Its balances and transfers with the General Fund and other governmental funds now cross between the columns, so they become internal balances and appear on the transfers line.

<Picture name="truck-repair" />

For example, the General Fund lends \$200,000 to a utility garage fund that mainly serves enterprise funds. In the government-wide statement of net position, the loan is an internal balance: \$200,000 for governmental activities and (\$200,000) for business-type activities. Had the garage mainly served governmental departments, the same loan would be eliminated within governmental activities.

<MultipleChoice id="MCQ-BAR-01171">

Bear City's fleet fund, an internal service fund, maintains vehicles almost entirely for the city's water, sewer, and electric utilities, which are enterprise funds. At December 31, Year 2, the city's funds report the following interfund receivables:

| Fund | Interfund receivable | Amount |
|---|---|--:|
| General fund | Due from the fleet fund, for a short-term loan | \$200,000 |
| General fund | Due from the water utility fund, for a short-term loan | 100,000 |
| Fleet fund | Due from the electric utility fund, for vehicle maintenance billed | 60,000 |
| Special revenue fund | Due from the general fund, for a cost it paid on the general fund's behalf | 30,000 |

What amount should Bear City report as internal balances for governmental activities in its December 31, Year 2, government-wide statement of net position?

- \$100,000
  > This treats the fleet fund as part of governmental activities, as most internal service funds are, and eliminates the general fund's loan to it. Because enterprise funds are its main customers, it is reported with business-type activities.
- \$270,000
  > This subtracts the \$30,000 the general fund owes the special revenue fund. Both are governmental funds, so that balance is eliminated within governmental activities.
- [o] \$300,000
  > The general fund's receivables from the fleet fund (\$200,000) and from the water utility (\$100,000) both cross from governmental to business-type activities.
- \$360,000
  > This adds the fleet fund's receivable from the electric utility. Both of those funds are in business-type activities, so that balance is eliminated there.

An internal service fund whose main customers are enterprise funds is reported in the business-type activities column. The general fund's \$200,000 receivable from the fleet fund and its \$100,000 receivable from the water utility therefore become internal balances of \$300,000 for governmental activities (and (\$300,000) for business-type activities). The fleet fund's receivable from the electric utility is eliminated within business-type activities, and the special revenue fund's receivable from the general fund is eliminated within governmental activities.

</MultipleChoice>

---

## Comprehensive Example: Bear City {/* #comprehensive-example-bear-city */}

Bear City has these interfund transactions during the year. The water utility and the transit system are enterprise funds (business-type activities). The General Fund, debt service fund, and special revenue fund are governmental.

| # | Transaction | Amount |
|---|-------------|-------:|
| 1 | General Fund lends cash to the Water Utility Fund, repayable next year | \$100,000 |
| 2 | Water Utility Fund bills the General Fund for water at standard rates | \$75,000 |
| 3 | General Fund transfers an operating subsidy to the Transit Fund | \$300,000 |
| 4 | General Fund transfers cash to the Debt Service Fund | \$400,000 |
| 5 | Special Revenue Fund reimburses the General Fund for supplies | \$20,000 |

### Step 1: Fund Entries {/* #step-1-fund-entries */}

**Transaction 1, loan.** General Fund, then Water Utility Fund:

```journal
Dr. Due from Water Utility Fund[a] 100,000
Cr. Cash[a] 100,000
```

```journal
Dr. Cash[a] 100,000
Cr. Due to General Fund[l] 100,000
```

**Transaction 2, interfund service.** Water Utility Fund, then General Fund (unpaid at year-end):

```journal
Dr. Due from General Fund[a] 75,000
Cr. Charges for Services[r] 75,000
```

```journal
Dr. Expenditures[xp] 75,000
Cr. Due to Water Utility Fund[l] 75,000
```

**Transaction 3, transfer.** General Fund, then Transit Fund:

```journal
Dr. Transfer Out to Transit Fund[ofu] 300,000
Cr. Cash[a] 300,000
```

```journal
Dr. Cash[a] 300,000
Cr. Transfer In from General Fund[tr] 300,000
```

<Picture name="buses" />

The transit fund's account is still a transfer, but because the subsidy is not restricted for capital assets, the transit fund's statement of revenues, expenses, and changes in fund net position reports it among the noncapital subsidies, below operating income, under GASB 103.

**Transaction 4, transfer.** General Fund, then Debt Service Fund:

```journal
Dr. Transfer Out to Debt Service Fund[ofu] 400,000
Cr. Cash[a] 400,000
```

```journal
Dr. Cash[a] 400,000
Cr. Transfer In from General Fund[ofs] 400,000
```

**Transaction 5, reimbursement.** General Fund, then Special Revenue Fund:

```journal
Dr. Cash[a] 20,000
Cr. Expenditures[xp] 20,000
```

```journal
Dr. Expenditures[xp] 20,000
Cr. Cash[a] 20,000
```

### Step 2: Government-Wide Treatment {/* #step-2-government-wide-treatment */}

| # | Columns involved | Treatment |
|---|------------------------|----------------------|
| 1 | Governmental and business-type | Reclassify to **internal balances** |
| 2 | Governmental and business-type | Not eliminated. Business-type activities report \$75,000 of charges for services; governmental activities report \$75,000 of expense in the functions that used the water. The unpaid \$75,000 is an internal balance. |
| 3 | Governmental and business-type | Reported on the **transfers** line: (\$300,000) governmental, \$300,000 business-type |
| 4 | Governmental only | **Eliminated** |
| 5 | Governmental only | Nothing to do; already netted in the funds |

The elimination of transaction 4 within governmental activities:

```journal
Dr. Transfer In from General Fund[ofs] 400,000
Cr. Transfer Out to Debt Service Fund[ofu] 400,000
```

### Step 3: The Result {/* #step-3-the-result */}

The due to and due from amounts from transactions 1 and 2 become internal balances. Governmental activities have a net internal receivable of \$25,000 (\$100,000 lent less \$75,000 owed for water), and business-type activities have the matching \$25,000 payable.

| Line | Governmental activities | Business-type activities | Total |
|------|------------------------:|------------------------:|---------------:|
| Internal balances (statement of net position) | \$25,000 | (\$25,000) | \$0 |
| Transfers (statement of activities) | (\$300,000) | \$300,000 | \$0 |
| Transfer between General Fund and Debt Service Fund | Eliminated | | |

Both internal balances and transfers net to zero in the total column, so neither changes the net position of the primary government as a whole. They only move resources between the two columns.

```drawing
id: FIG-BAR-00242
# Three amounts cross between the columns
text: Bear City's transactions between governmental and business-type activities. The General Fund lends the water utility $100,000 and owes it $75,000 for water, so the internal balance is $25,000. The General Fund also gives the transit fund $300,000, which is reported on the transfers line. The $400,000 for the debt service fund never leaves governmental activities, so it is eliminated.
svg h=300
<rect x="0" y="0" width="420" height="300" fill="var(--track)" /><rect x="1260" y="0" width="420" height="300" fill="var(--track)" />
<text x="210" y="138" text-anchor="middle" font-weight="500"><tspan x="210">Governmental</tspan><tspan x="210" dy="42">activities</tspan></text>
<text x="1470" y="138" text-anchor="middle" font-weight="500"><tspan x="1470">Business-type</tspan><tspan x="1470" dy="42">activities</tspan></text>
<arrow x="440" y="10" width="800" height="84" class="gray" text="Loan to the water utility: $100,000" />
<arrow x="440" y="108" width="800" height="84" class="gray" way="back" text="Owed for water: $75,000" />
<arrow x="440" y="206" width="800" height="84" class="green" text="Transfer to transit: $300,000" />
[phone]
svg h=420 w=760
<rect x="0" y="0" width="372" height="120" fill="var(--track)" /><rect x="388" y="0" width="372" height="120" fill="var(--track)" />
<text x="186" y="52" text-anchor="middle" font-weight="500"><tspan x="186">Governmental</tspan><tspan x="186" dy="42">activities</tspan></text>
<text x="574" y="52" text-anchor="middle" font-weight="500"><tspan x="574">Business-type</tspan><tspan x="574" dy="42">activities</tspan></text>
<arrow x="0" y="140" width="760" height="82" class="gray" text="Loan to the water utility: $100,000" />
<arrow x="0" y="236" width="760" height="82" class="gray" way="back" text="Owed for water: $75,000" />
<arrow x="0" y="332" width="760" height="82" class="green" text="Transfer to transit: $300,000" />
```

<MultipleChoice id="MCQ-BAR-01172">

During Year 2, Bear City recorded the following interfund transfers. The water utility and the transit system are enterprise funds, and the motor pool is an internal service fund that serves mainly governmental departments.

| Transfer | Amount |
|---|--:|
| General fund to the debt service fund | \$500,000 |
| General fund to the transit fund, an operating subsidy | 250,000 |
| General fund to a capital projects fund | 300,000 |
| General fund to the motor pool fund, to buy vehicles | 80,000 |
| Water utility fund to the general fund | 100,000 |

What amount should Bear City report on the transfers line for governmental activities in its Year 2 government-wide statement of activities?

- (\$1,030,000)
  > This nets every transfer the general fund made and received. Transfers between funds in the same column, here the debt service, capital projects, and motor pool funds, are eliminated.
- (\$230,000)
  > This treats the transfer to the motor pool as a transfer to business-type activities. An internal service fund that serves mainly governmental departments is part of governmental activities, so that transfer is eliminated.
- [o] (\$150,000)
  > The \$250,000 subsidy to the transit fund less the \$100,000 received from the water utility, the only transfers between governmental and business-type activities.
- \$0
  > This eliminates every transfer. Only transfers within a column are eliminated; those between governmental and business-type activities stay on the transfers line and offset in the total column.

Only transfers that cross between governmental and business-type activities appear on the transfers line. The general fund's subsidy to the transit fund (\$250,000 out) and the water utility's transfer to the general fund (\$100,000 in) both cross, for net transfers of (\$150,000) for governmental activities and \$150,000 for business-type activities. The debt service, capital projects, and motor pool funds are all part of governmental activities, so the general fund's transfers to them are eliminated.

</MultipleChoice>

---

## Summary {/* #summary */}

| Kind | Fund reporting | Government-wide |
|-------|----------|----------|
| Interfund loans | Due from / due to (advances if long-term) | Eliminated within a column; internal balances between columns |
| Interfund services provided and used | Revenue and expenditure or expense | Not eliminated (except internal service fund billings, which are eliminated and allocated back) |
| Interfund transfers | Other financing sources and uses (governmental funds); noncapital subsidies or other nonoperating items (proprietary funds) | Eliminated within a column; transfers line between columns |
| Interfund reimbursements | Reduce the paying fund's expenditure | Already removed |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-01173">

In Year 2, Bear City's general fund paid a \$12,000 insurance premium for the garage of the city's parking fund, an enterprise fund, and recorded an expenditure. The parking fund repaid it later that year. What should the general fund and the parking fund report for the \$12,000 in their Year 2 operating statements, respectively?

- Revenue; insurance expense
  > This treats the repayment as revenue of the general fund. A repayment of a cost paid on another fund's behalf is a reimbursement, which reduces the general fund's expenditures.
- Transfer in; noncapital subsidy
  > This treats the repayment as a transfer. A transfer has no equivalent flow in return, but here the parking fund repaid a cost that was its own.
- Reduction of expenditures; noncapital subsidy
  > The general fund's side is right, but a reimbursement is not reported as interfund activity. The parking fund records the premium as its own insurance expense, not as a subsidy.
- [o] Reduction of expenditures; insurance expense
  > The general fund reverses the expenditure it recorded, and the parking fund records the expense that belongs to it.

A reimbursement repays the fund that paid for an expenditure or expense belonging to another fund, and it is not reported as interfund activity. The general fund reduces its expenditures by \$12,000, and the parking fund reports \$12,000 of insurance expense. After the reimbursement, the cost appears only in the fund that should bear it.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01174">

During Year 2, Bear City's motor pool, an internal service fund that serves mainly governmental departments, had the following inflows:

| Inflow | Amount |
|---|--:|
| Vehicle charges billed to the general fund's departments, at rates set to recover the motor pool's costs | \$520,000 |
| Vehicle charges billed to the water utility fund | 80,000 |
| Transfer from the general fund, restricted to buying new vehicles | 300,000 |
| Loan from the water utility fund, repayable in Year 3 | 100,000 |

What amount should the motor pool report as operating revenues in its Year 2 statement of revenues, expenses, and changes in fund net position?

- \$80,000
  > This eliminates the billings to the general fund's departments, a step taken only in the government-wide statements. In the motor pool's own fund statements, every billing for its services is operating revenue.
- \$520,000
  > This leaves out the billing to the water utility. A sale of services to an enterprise fund is an interfund service, revenue to the seller just as a sale to a governmental department is.
- [o] \$600,000
  > The billings to the general fund's departments (\$520,000) and to the water utility (\$80,000), both interfund services provided and used.
- \$900,000
  > This adds the transfer for new vehicles. Under GASB 103, a transfer restricted for capital assets is reported with the other nonoperating revenues, not as operating revenue.

Interfund services provided and used are revenue to the seller, whichever fund buys them, so the motor pool's operating revenues are \$520,000 + \$80,000 = \$600,000. The transfer restricted to buying vehicles is reported with the other nonoperating revenues, and the loan is a liability, due to the water utility fund. The elimination of the motor pool's billings to governmental departments happens only when the government-wide statements are prepared.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01175">

Bear City's general fund reports the following for Year 2:

| Item | Amount |
|---|--:|
| Revenues, before the items below | \$9,000,000 |
| Expenditures, before the items below | 8,600,000 |
| Payment in lieu of taxes from the electric utility, approximately equal to the value of the general government services the utility receives | 200,000 |
| Transfer to the debt service fund for this year's principal and interest | 500,000 |
| Repayment from a special revenue fund for supplies the general fund bought on its behalf and charged to its own expenditures | 30,000 |

What amount should the general fund report as the excess of revenues over expenditures in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- \$130,000
  > This subtracts the transfer to the debt service fund, which gives the net change in fund balance. A transfer is an other financing use, reported below the excess of revenues over expenditures.
- \$430,000
  > This treats the payment in lieu of taxes as a transfer in. A payment that is reasonably equivalent in value to the services the utility receives is an interfund service, reported as revenue.
- \$600,000
  > This treats the special revenue fund's repayment as a transfer in. A repayment of a cost the general fund paid on another fund's behalf is a reimbursement, which reduces the general fund's expenditures.
- [o] \$630,000
  > Revenues of \$9,200,000, including the payment in lieu of taxes, less expenditures of \$8,570,000 after the reimbursement.

Revenues are \$9,000,000 + \$200,000 = \$9,200,000, because the payment in lieu of taxes is an interfund service. Expenditures are \$8,600,000 - \$30,000 = \$8,570,000, because the reimbursement removes a cost that belonged to the special revenue fund. The excess of revenues over expenditures is \$9,200,000 - \$8,570,000 = \$630,000. The \$500,000 transfer out follows in the other financing sources (uses) section, so the net change in fund balance is \$130,000.

```drawing
id: FIG-BAR-01214
# The excess moves with two items, not with the transfer
text: A running total: Before the items, $400,000; payment in lieu of taxes, plus $200,000; cost that was repaid, plus $30,000; excess, $630,000. The $500,000 transfer comes below this line.
bridge h=360 $
- (start) Before // the items | 400000
- Payment in lieu // of taxes | +200000
- Cost that was // repaid | +30000
- (total) Excess | 630000
small The $500,000 transfer comes below this line.
[phone]
table | Amount
- Before the items | $400,000
- Payment in lieu of taxes | 200,000
- Cost that was repaid | 30,000
- (total) Excess | $630,000
small The $500,000 transfer comes below this line.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01176">

Each of the following Year 2 interfund transfers of Bear City is significant in amount. Which of them must Bear City describe individually, with its amount, in the notes to its Year 2 financial statements?

- The general fund's annual transfer to the debt service fund for principal and interest
  > A routine transfer that fits the purposes of both funds is covered by the general description of the principal purposes of the city's transfers.
- The general fund's annual operating subsidy to the transit fund, set in each year's budget
  > An operating subsidy budgeted every year recurs routinely, so the notes cover it in the general description of transfer purposes.
- [o] A capital projects fund's transfer to the general fund to cover an operating deficit
  > A capital projects fund exists to acquire or build capital assets, so a transfer from it to pay for operations is inconsistent with its activities and is not expected to recur.
- The water utility's annual transfer to the general fund to support general operations
  > A transfer the utility makes every year is routine. The notes include it in the amounts transferred by fund and in the general description of purposes.

GASB 38 requires the notes to present transfers by fund, to describe the principal purposes of the government's transfers, and to describe, with its amount, each significant transfer that is not expected to occur routinely or is inconsistent with the activities of the fund making it. The capital projects fund's transfer to cover an operating deficit is both. The other three recur every year as part of the city's normal operations.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01177">

On January 1, Year 2, Bear City's general fund lent \$300,000 to the transit fund, an enterprise fund. At December 31, Year 2, the city council determined that \$100,000 of the loan will never be repaid; the other \$200,000 is due in Year 3. What amounts should Bear City report for governmental activities as internal balances in its December 31, Year 2, statement of net position and on the transfers line of its Year 2 statement of activities, respectively?

- [o] \$200,000; (\$100,000)
  > The \$200,000 still to be repaid is a balance between governmental and business-type activities, and the \$100,000 that will not be repaid is a transfer to business-type activities.
- \$200,000; \$0
  > This reduces the receivable but then eliminates the transfer. A transfer between governmental and business-type activities is reported on the transfers line, not eliminated.
- \$300,000; (\$100,000)
  > This reports the \$100,000 as a transfer but also leaves it in the receivable. The part not expected to be repaid comes out of the interfund balances when it becomes a transfer.
- \$300,000; \$0
  > This reports the whole \$300,000 as a loan. The \$100,000 that will never be repaid is not really a loan, so it is reported as a transfer.

The part of an interfund loan that is not expected to be repaid within a reasonable time is reported as a transfer from the lending fund to the borrowing fund, and the interfund balances are reduced by that amount. The general fund's remaining \$200,000 receivable from the transit fund crosses between the columns, so it is an internal balance of governmental activities, and the \$100,000 transfer appears on the transfers line as (\$100,000) for governmental activities and \$100,000 for business-type activities. Both lines net to zero in the total column.

```drawing
id: FIG-BAR-01215
# The part that will never come back is no longer a loan
text: A bar. The $300,000 lent to the transit fund: $200,000, due in Year 3 (internal balance) and $100,000, never repaid (transfer).
stack max=300000 The $300,000 lent to the transit fund
- green 200000 $200,000, due in Year 3 ;; Internal balance
- dark 100000 $100,000, never repaid ;; Transfer
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01178">

During Year 2, Bear City's general fund transferred \$400,000 to the transit fund, an enterprise fund, as an operating subsidy, and \$250,000 to the debt service fund for bond payments. What is the effect of these two transfers on the Year 2 change in net position of governmental activities and of the total primary government, respectively, in the government-wide statement of activities?

- (\$650,000); (\$650,000)
  > This treats both transfers as if the resources left the city. Transfers move resources among the city's own funds, so neither changes the net position of the primary government as a whole.
- (\$650,000); \$0
  > This keeps the transfer to the debt service fund. Both funds are governmental, so that transfer is eliminated within governmental activities.
- (\$400,000); (\$400,000)
  > This treats the transit subsidy as an expense of the primary government. It is a transfer between the two columns, which offsets in the total column.
- [o] (\$400,000); \$0
  > The transfer to the transit fund moves resources to business-type activities, while the transfer to the debt service fund is eliminated within governmental activities. The transfers line nets to zero in the total column.

Only transfers between governmental and business-type activities appear on the transfers line. The \$400,000 subsidy reduces the change in net position of governmental activities and increases that of business-type activities by the same amount, so the total primary government column is unaffected. The \$250,000 transfer to the debt service fund stays inside governmental activities and is eliminated.

```drawing
id: FIG-BAR-01216
# A transfer moves net position and never adds any
text: A table. To the transit fund, Governmental: ($400,000); Business-type: $400,000; Total: $0. To the debt service fund, Governmental: Eliminated; Total: 0. Effect, Governmental: ($400,000); Business-type: $400,000; Total: $0.
table Transfer | Governmental | Business-type | Total
- To the transit fund | ($400,000) | $400,000 | $0
- To the debt service fund | Eliminated | | 0
- (total) Effect | ($400,000) | $400,000 | __$0__
[phone]
table Transfer | Transit | Debt service
- Governmental | ($400,000) | Eliminated
- Business-type | 400,000 |
- (total) Total | __$0__ | $0
```

</MultipleChoice>
