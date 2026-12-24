---
chapter: aud-reliability-of-data-and-information
---

## four-attributes
title: Four attributes of reliable data
section: attributes-of-reliable-data

Reliable data: four attributes

???

1. **Completeness:** all items for the period or population are included.
2. **Accuracy:** amounts, dates, and classifications match the underlying events.
3. **Authenticity:** the data is what it claims to be and has not been fabricated or altered.
4. **Susceptibility to management bias:** how far management could influence it.

## opportunity-and-incentive
title: Extract filtered by management
section: attributes-of-reliable-data

Extract filtered by management: question about bias

???

Whether management had both the **opportunity and the incentive** to shape the data. The filter gave it the opportunity, so the auditor cannot assume that nothing important was dropped.

## internal-vs-external-data
title: Testing internal vs. external data
section: internal-vs-external-sources

More testing: client's ERP report or credit agency data?

???

**The ERP report.** Management controls the system that produces it, so the auditor tests IT general controls, reconciles to control totals, and agrees samples to source documents.

External data is generally more reliable because its source is independent of management.

## external-data-through-the-company
title: External data received through the company
section: internal-vs-external-sources

Issuer passes on external data: what to test

???

**Either** the company's **controls** over the information **or** the **information itself**, to determine whether the company modified it.

One such test is comparing the file with the same information obtained directly from the source.

## external-source-factors
title: Evaluating an external source
section: evaluating-an-external-information-source

External information source: four reliability factors

???

1. **Independence** from the entity.
2. **Authority and competence.**
3. **Market acceptance:** others use the information for the same purpose.
4. **How it was developed:** an observed fact or the output of a model.

## observed-vs-modeled-price
title: Prices from a pricing service
section: evaluating-an-external-information-source

More audit work: price of active stock or inactive bond?

???

**The bond.** Its value comes from a model with assumptions, so the auditor needs to understand the service's method and inputs, and may compare the price with a second source.

The stock's closing price is an observed fact.

## agreeing-to-source-documents
title: Agreeing data to source documents
section: agreeing-information-to-original-sources

Agreeing an extract to invoices: two attributes tested

???

**Accuracy**, by comparing the date, amount, party, and description, and **authenticity**, by finding legitimate support.

It starts from items already in the extract, so it does not show whether any are missing.

## validating-query-criteria
title: Validating query criteria
section: validating-search-or-query-criteria

Validating query criteria: four steps

???

1. **Review the query logic:** the SQL, parameters, or filter settings.
2. **Test boundary conditions**, such as date ranges and account codes.
3. **Reperform the extraction** independently.
4. **Look for exclusions** that leave out relevant transactions.

## filtered-disbursements
title: Query limited to cleared checks
section: validating-search-or-query-criteria

Query limited to cleared checks: which attribute fails?

???

**Completeness.** The filter leaves out outstanding checks and any payments that are not checks. The auditor has the criteria corrected and obtains a revised extract before testing.

## control-totals
title: Reconciling to control totals
section: reconciling-to-control-totals

Control totals for an extract: which two?

???

- The **dollar total**, against the general ledger or trial balance.
- The **record count**, against the source system's count.

Agreement shows that the extraction did not drop or add records. It is evidence about the extract in total, not yet about individual records.

## hash-total
title: Hash total
section: hash-totals

Hash total: meaning, and what it catches

???

The **sum of a field that has no meaning as a total**, such as vendor or invoice numbers, computed on both the source and the extract.

It catches a **changed value** in that field, such as a payment redirected to a different vendor.

## hash-total-difference
title: Interpreting a hash total difference
section: hash-totals

Dollars and count agree. Vendor numbers sum to 8,412 in the source, 8,419 in the extract.

Conclusion?

???

**At least one vendor number changed** between the system and the extract. The auditor compares the files record by record and finds out why before relying on the data.

The sums themselves mean nothing. What matters is that they do not agree.

## completeness-tests
title: Detailed tests of completeness
section: testing-completeness-in-more-detail

Extract completeness: three tests beyond record counts

???

- **Date range coverage:** truncated periods.
- **Sequence gap analysis:** missing or renumbered documents.
- **Cross-referencing** to an independent source, such as bank statements: items recorded in one system but missing from another.

## sequence-gap-count
title: Counting a sequence gap
section: testing-completeness-in-more-detail

Prenumbered invoices 3001 through 3350; extract holds 346.

Number missing?

???

**4.** The range holds 3350 - 3001 + 1 = 350 invoices.

The missing invoices could be unrecorded sales, voided invoices that were not documented, or an extraction error, so the auditor investigates.

## spreadsheet-errors
title: Common spreadsheet errors
section: spreadsheets-and-other-user-developed-tools

Four common errors in client spreadsheets

???

1. **Hard-coded values** typed over formulas.
2. **Formula errors**, such as a sum that stops short of the last rows.
3. **Stale inputs** from an earlier period or version.
4. **Broken or outdated links** to other files.

## spreadsheet-agrees-to-ledger
title: Spreadsheet total that agrees to the ledger
section: spreadsheets-and-other-user-developed-tools

Spreadsheet agrees to the ledger: reliable?

???

**No.** The ledger entry may have been made from the spreadsheet, so the agreement proves little.

The auditor agrees the inputs to their sources, tests key formulas or recomputes the result, and looks for typed-in values where formulas should be.

## hard-coded-total
title: Typed-in total on a schedule
section: spreadsheets-and-other-user-developed-tools

Bonuses: \$120,000, \$90,000, \$60,000. Accrued from a typed-in total: \$240,000.

Misstatement?

???

**Understated by \$30,000.** The bonuses add up to \$270,000, and \$270,000 - \$240,000 = \$30,000. A typed-in total does not update when the items change.

## itgc-areas
title: Four areas of IT general controls
section: it-general-controls-over-data-generating-systems

Four areas of IT general controls

???

1. **Access controls:** who can create, change, or delete data.
2. **Program change management:** changes do not corrupt data or logic.
3. **IT operations:** batch jobs, interfaces, and backups run completely and correctly.
4. **Program development:** new applications are tested before they go live.

## deficient-itgcs
title: Response to deficient IT general controls
section: it-general-controls-over-data-generating-systems

Deficient IT general controls: three options

???

1. **Test the data more extensively.**
2. Obtain the data from **another source**.
3. Rely less on data-dependent procedures and do **more of other substantive work**.

## ai-schedule-failures
title: What can go wrong with an AI schedule
section: applying-the-four-attributes-to-an-ai-generated-schedule

AI output attribute: (a) skips, (b) inventions, (c) edits, (d) one-way overrides

???

- (a) **Completeness**
- (b) **Accuracy** (a "hallucination")
- (c) **Authenticity**
- (d) **Susceptibility to management bias**

## unexplainable-ai-output
title: AI output that cannot be explained
section: applying-the-four-attributes-to-an-ai-generated-schedule

AI schedule can't be explained or agreed to contracts

???

**Not rely on the schedule**, and obtain the evidence another way, such as testing the leases directly from the contracts.

## automated-matching-tolerance
title: Tolerance in automated matching
section: reconciliations-produced-by-automation

Tool matches differences under \$25. One month: 2,000 averaging \$20, all one direction.

Total, and why it matters?

???

**\$40,000** (2,000 × \$20). A matching tolerance can hide many small differences that add up to a large one, and a one-way pattern calls for investigation.

The auditor reads the matching rules, asks who can change them, and obtains the total the tool cleared.

## reconciliation-balances
title: Balances in an automated reconciliation
section: reconciliations-produced-by-automation

Automated bank reconciliation balances: check what?

???

That each agrees to a **reliable source**, such as a bank statement or confirmation the auditor obtains directly, and not to figures someone typed into the reconciliation.

## unreliable-data-effects
title: Effect of unreliable data on analytics
section: relationship-to-audit-data-analytics

Unreliable data in an ADA: two effects

???

**Create false exceptions** or **hide real misstatements**.

So the auditor validates the data before running the analysis, and considers a data problem as a possible cause when the results look odd.
