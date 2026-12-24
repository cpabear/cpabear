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

## internal-vs-external-data
title: Testing internal vs. external data
section: internal-vs-external-sources

More testing: client's ERP report or credit agency data?

???

**The ERP report.** Management controls the system that produces it, so the auditor tests IT general controls, reconciles to control totals, and agrees samples to source documents.

External data is generally more reliable because its source is independent of management.

## external-source-factors
title: Evaluating an external source
section: evaluating-an-external-information-source

External information source: four reliability factors

???

1. **Independence** from the entity.
2. **Authority and competence.**
3. **Market acceptance:** others use the information for the same purpose.
4. **How it was developed:** an observed fact or the output of a model.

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

## automated-matching-tolerance
title: Tolerance in automated matching
section: reconciliations-produced-by-automation

Tool matches differences under \$25. One month: 2,000 averaging \$20, all one direction.

Total, and why it matters?

???

**\$40,000** (2,000 × \$20). A matching tolerance can hide many small differences that add up to a large one, and a one-way pattern calls for investigation.

The auditor reads the matching rules, asks who can change them, and obtains the total the tool cleared.
