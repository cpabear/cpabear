---
uid: aud-reliability-of-data-and-information
description: "How an auditor judges whether data is reliable: its source, completeness, accuracy, IT controls, and AI. Free AUD chapter with practice questions."
---

# Reliability of Data and Information

Most audit evidence today begins life as data in a client's system: an aging report, a payroll register, a query result, a reconciliation produced by automation software. An elegant regression model or a full-population match still leads to the wrong conclusion if the data underneath it is incomplete, inaccurate, or manipulated. So before relying on data or information, the auditor performs procedures to validate it. This chapter covers the four attributes of reliable data, how the source affects reliability, the specific validation procedures the blueprint names (agreeing information to original sources and validating query criteria), the role of IT general controls, and information generated using technologies such as artificial intelligence.

The 2027 blueprint task reads: perform procedures to validate the reliability (completeness, accuracy, authenticity, and susceptibility to management bias) of data and information from internal and external sources, with examples that include "analyses, schedules or reconciliations generated using various technologies including artificial intelligence." The 2026 task already included artificial intelligence, so only the wording of the example changed.

---

## Attributes of Reliable Data {/* #attributes-of-reliable-data */}

| Attribute | Meaning | What the Auditor Asks |
|---|---|---|
| **Completeness** | The data includes all transactions or items for the relevant period or population | Are records missing? Does the date range cover the whole period? Are there sequence gaps? |
| **Accuracy** | Amounts, dates, descriptions, and classifications match the underlying events | Do totals agree to the source system? Do sample items agree to original documents? |
| **Authenticity** | The data is what it claims to be and has not been fabricated or altered | Can the data be traced to its origin? Are there audit trails and access controls? |
| **Susceptibility to management bias** | The degree to which management could influence the data, intentionally or not | Who selected or filtered the data? Could records have been adjusted or excluded? |

Management bias is often the hardest attribute to evaluate because it can be subtle. Suppose management gives the auditor an extract of "active" customer accounts. The auditor cannot assume the filter did not also drop accounts with disputed balances. The question to ask is whether management had both the **opportunity and the incentive** to shape the data.

<Logos of="jpmorgan-chase" />

A list can pass one of these tests and fail another. In 2021 JPMorgan Chase was about to buy Frank, a startup that helped students with financial aid forms and said that it had more than 4 million customers. An outside firm did what it was asked to do: it counted the rows of the customer list and checked that the fields were filled in, according to the [prosecutors' filing](https://business.cch.com/srd/20250915_US-v-Javice_sentencing_memo_US.pdf). The bank paid \$175 million. The real number of customers, [the SEC said](https://www.sec.gov/newsroom/press-releases/2023-74), was less than 300,000. The rest had been made up. In March 2025 a jury convicted the founder and another executive of fraud. Both appealed.

```drawing
# Frank's list in 2021: complete, but not authentic
text: Frank's customers, in millions. The list that it handed over in 2021 had about 4.3 million names. The SEC said that fewer than 0.3 million were real.
slide: aud/7.4/hook/4
[left 38]
image same-faces 1:1 w=420
[right]
columns h=300
- gray Names on the list | 4.3
- green Real customers, // at most | 0.3
small In millions
```

<MultipleChoice id="MCQ-AUD-00465">

To test the warranty liability of Kodiak Corp., the auditor asks for a list of open warranty claims. Kodiak's controller provides a list of "significant" claims, choosing which claims to include based on her own judgment. The controller's bonus depends on Kodiak meeting an earnings target. Which procedure best addresses the reliability concern this list raises?

- [o] Extract all open claims from the system and apply the auditor's own criteria
  > The concern is management bias: the controller had the opportunity (she chose the claims) and an incentive (the bonus). Taking the full population from the system and selecting with the auditor's own criteria removes her influence.
- Agree each claim on the controller's list to the customer's claim form
  > This tests the accuracy and authenticity of the claims on the list, but it cannot reveal claims she left off.
- Recompute the total of the list and agree it to the warranty liability
  > Recomputing the list tests its arithmetic. The list is a subset the controller chose, so its total says nothing about the claims she excluded.
- Obtain the controller's written representation that no significant claims were omitted
  > A representation from the person whose judgment is in question is weak evidence and cannot replace testing the full population.

The four attributes of reliable data are completeness, accuracy, authenticity, and susceptibility to management bias. A list whose contents a person with an incentive selected by judgment raises bias, and the omissions it could hide raise completeness. Testing the items on the list cannot address either problem. The auditor obtains the full population of open claims directly from the claims system (validating that extract in turn) and applies its own selection criteria.

</MultipleChoice>

---

## Internal vs. External Sources {/* #internal-vs-external-sources */}

The source of data strongly affects how much testing it needs.

| Factor | Internal Source | External Source |
|---|---|---|
| **Examples** | General ledger extracts, subledger reports, ERP transaction files, management-prepared schedules | Bank statements, confirmations, government databases, market price feeds, credit agency reports |
| **Independence from management** | Low: management controls the systems that produce it | High: produced by parties independent of the entity |
| **General reliability** | Lower, unless supported by effective controls | Higher, because of that independence |
| **Typical auditor procedures** | Test IT general controls, reconcile to control totals, agree samples to source documents | Consider the source's reputation, check for interception or alteration, obtain it directly where possible |

**Example:** To evaluate Bear Co.'s allowance for doubtful accounts, the auditor needs the receivables aging report. Management exports it from the ERP system. The auditor reconciles its total to the general ledger, agrees a sample of invoices to sales orders and shipping documents (including the aging buckets), and relies on tested IT general controls over the billing module. A credit report on Bear Co.'s largest customer, obtained by the auditor directly from a credit agency, needs much less testing because management did not produce it.

External information that **reaches the auditor through the company** is a middle case. A price file or bank data that the company downloads and hands over could have been altered along the way. PCAOB amendments to AS 1105, effective for fiscal years beginning on or after December 15, 2025, specify the auditor's responsibilities here: the auditor understands where the information came from and how the company received, maintained, and processed it, and then either tests the company's controls over that information or tests the information to determine whether the company modified it, for example by comparing it with the same information obtained directly from the source.

```drawing
# PCAOB: two ways to test what came through the company
text: Under the PCAOB's rule for issuers, bank data goes from the bank to Bear Co. and then to the auditor. The auditor either tests Bear's controls over the data or tests the data itself, for example by comparing it with a copy that comes straight from the bank.
slide: aud/7.4/out/2
svg h=440
<trail y="140" stops="180, 840, 1500" />
<icon name="landmark" x="180" y="36" size="64" /><text x="180" y="206" text-anchor="middle" font-weight="500">The bank</text>
<icon name="building-2" x="840" y="36" size="64" /><text x="840" y="206" text-anchor="middle" font-weight="500">Bear Co.</text><text x="840" y="256" text-anchor="middle">Test its controls over the data</text>
<icon name="search" x="1500" y="36" size="64" /><text x="1500" y="206" text-anchor="middle" font-weight="500">The auditor</text>
<road curve="180 240 200 360 1480 360 1500 240" class="green" />
<text x="840" y="400" text-anchor="middle">Or compare it with the bank's own copy</text>
[phone]
svg h=470
<trail y="140" stops="90, 380, 670" />
<icon name="landmark" x="90" y="40" size="60" /><text x="90" y="202" text-anchor="middle" font-weight="500">The bank</text>
<icon name="building-2" x="380" y="40" size="60" /><text x="380" y="202" text-anchor="middle" font-weight="500">Bear Co.</text><text x="380" y="250" text-anchor="middle">Test its controls</text>
<icon name="search" x="670" y="40" size="60" /><text x="670" y="202" text-anchor="middle" font-weight="500">The auditor</text>
<road curve="90 236 110 370 650 370 670 236" class="green" />
<text x="380" y="396" text-anchor="middle">Or compare it with<tspan x="380" dy="46">the bank's own copy</tspan></text>
```

<MultipleChoice id="MCQ-AUD-00466">

Polar Inc., an issuer, values its investments in traded debt securities using year-end prices that its treasury staff download from a pricing service and store in Polar's investment system. Polar gives the auditor a file of those prices. The auditor has decided not to test Polar's controls over the price data. Under PCAOB auditing standards, which procedure would best determine whether Polar modified the prices?

- Agree the prices in the file to those recorded in Polar's investment subledger
  > Agreeing the file to Polar's own records shows that the two are consistent, but both could carry the same altered price.
- Recompute each investment's fair value by multiplying the prices by quantities held
  > Recomputation tests the arithmetic of the valuation and takes the prices as given. It cannot show whether they were changed.
- Obtain management's written representation that the price file was not altered
  > A representation from the party whose information is being tested does not determine whether the information was modified.
- [o] Compare a selection of prices with prices obtained directly from the service
  > Comparing the company's prices with the same information the auditor obtains directly from the source tests whether the company modified them.

External information that reaches the auditor through the company sits between internal and external evidence: it started with an independent source but passed through the company's hands. Under the amended AS 1105, the auditor understands where the information came from and how the company received, maintained, and processed it, and then either tests the company's controls over it or tests the information itself for modification. Because the auditor chose not to test controls, it compares a selection of Polar's prices with the same prices obtained directly from the pricing service.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00467">

The auditor of Grizzly Inc. is gathering evidence for the year-end audit. Which of the following would ordinarily need the most testing before the auditor relies on it?

- [o] A schedule of accrued liabilities that Grizzly's staff prepared from its ERP system
  > Management controls the system and prepares the schedule, so the auditor tests it, for example by reconciling it to the ledger, agreeing items to source documents, and relying on tested IT general controls.
- A bank confirmation that the auditor sent and received directly
  > The bank is independent of Grizzly, and the response came straight to the auditor, so it needs much less testing.
- A credit report on a major customer that the auditor obtained from a credit agency
  > A credit agency is independent of Grizzly, and the auditor obtained the report directly, so it needs much less testing than information Grizzly produces.
- Closing prices for Grizzly's equity securities that the auditor obtained from the exchange
  > The prices come from an independent source and reached the auditor directly, without passing through Grizzly.

The source of data strongly affects how much testing it needs. Information from management's own systems, such as general ledger extracts and management-prepared schedules, has low independence from management and is reliable only to the extent it is supported by effective controls and testing: reconciling to control totals, agreeing items to source documents, and testing IT general controls. Information produced by parties independent of the entity and obtained directly by the auditor is generally more reliable and needs much less testing.

</MultipleChoice>

### Evaluating an External Information Source {/* #evaluating-an-external-information-source */}

External information is not reliable just because it comes from outside the entity. Entities and auditors draw on many **external information sources**, such as pricing services, published interest and exchange rates, government statistics, industry reports, and credit agencies, and their reliability varies. The auditor considers factors such as these:

- **Independence from the entity.** Could the entity influence what the source says, for example because it commissioned, paid for, or reviewed the information?
- **Authority and competence.** Is the source recognized as authoritative, such as a central bank or a securities exchange, or known for expertise in the subject? Is it subject to regulatory oversight?
- **Market acceptance.** Do others use the information for the same purpose?
- **How the information was developed.** Is it an observed fact, such as a closing price on an exchange, or the output of a model whose assumptions require judgment?

The last factor matters most for prices. A pricing service that reports the closing price of a heavily traded stock is passing on an observed fact. The same service may value a corporate bond that rarely trades with a model built on prices of similar bonds and its own assumptions. For that bond, the auditor needs to understand the service's method and inputs, and may compare the price with a second source, before relying on it.

**Example:** To evaluate Bear Co.'s inventory reserve, the auditor considers two outlooks on demand for Bear's main product. One is published by a government statistics agency. The other was commissioned and paid for by Bear's management, which reviewed a draft before it was final. The government data needs much less evaluation; the commissioned report could reflect what management wanted to hear.

<MultipleChoice id="MCQ-AUD-00468">

Panda Industries' auditor is evaluating Panda's estimate of the net realizable value of its specialty steel inventory. Four external sources of steel price data are available. Which source would require the most additional evaluation before the auditor relies on it?

- Futures prices published by a regulated commodities exchange
  > Prices from a regulated exchange are observed, widely used, and outside Panda's influence, so they need little evaluation.
- [o] A market study that Panda commissioned and reviewed in draft
  > A source the entity can influence is less independent. Panda commissioned the study and saw it before it was final, so the auditor evaluates its methods and conclusions before relying on it.
- Producer price indexes published by a government statistics agency
  > A government statistics agency is an authoritative source, independent of Panda, whose data are widely used.
- Price data from a trade publication used across the steel industry
  > Information that others in the industry use for the same purpose has general market acceptance, and nothing suggests Panda can shape it.

Information from outside the entity varies in reliability. The auditor considers the source's independence from the entity, including whether the entity could influence it; its authority, competence, and regulatory oversight; whether others use the information for the same purpose; and how the information was developed. A study that Panda commissioned and reviewed in draft could reflect management's preferences, so it needs the most evaluation, such as understanding its methods and comparing its conclusions with independent data. Exchange prices, government indexes, and a widely used trade publication are outside Panda's influence.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00469">

Polar Inc. holds two investments that it values using prices from the same pricing service: shares of a company listed on a major stock exchange, and corporate bonds that rarely trade. For the bonds, the service uses a model based on prices of similar bonds and its own assumptions. Which procedure is most important before the auditor relies on the bond price?

- Agreeing the bond price to the pricing service's published report
  > Agreeing the price to the service's report shows that Polar used the service's figure, not whether the figure is reliable.
- Recomputing the bonds' fair value by multiplying the price by the units held
  > Recomputation tests the arithmetic of the valuation and takes the price as given.
- Relying on the bond price because the share price from the service was reliable
  > The share price is an observed exchange price, while the bond price is the output of a model. Reliability for one does not carry over to the other.
- [o] Understanding the service's model and inputs for the bonds
  > When an external source provides a model's output rather than an observed price, the auditor needs to understand the method and inputs before relying on it, and may compare the price with a second source.

How an external source develops information affects its reliability. The listed share price is an observed fact from an exchange, so the auditor can rely on it with little evaluation. The bond price is the output of the service's model, built on similar bonds and the service's own assumptions, so the auditor needs to understand the method and inputs, and may compare the price with a second source, before relying on it. Agreeing the price to the service's report or recomputing the fair value would show only that Polar used the price correctly.

</MultipleChoice>

---

## Procedures to Validate Reliability {/* #procedures-to-validate-reliability */}

### Agreeing Information to Original Sources {/* #agreeing-information-to-original-sources */}

The most direct procedure is to select items from the data and agree them to the **original source documents**: invoices, contracts, purchase orders, or receipts. Comparing the key fields (date, amount, customer or vendor, description) tests **accuracy**, and finding legitimate support tests **authenticity**. Selections should cover different periods, transaction types, and dollar ranges, plus any large or unusual items, so that the test reaches the parts of the data that matter most.

### Validating Search or Query Criteria {/* #validating-search-or-query-criteria */}

When data comes from a query, report, or filter, the auditor must make sure the **criteria used to produce it** captured the right population.

| Step | What the Auditor Does |
|---|---|
| **Review the query logic** | Examine the SQL statement, report parameters, or filter settings |
| **Test boundary conditions** | Check that date ranges, account codes, and other filters capture the full population |
| **Reperform the extraction** | Run the same query independently and compare the result to management's extract |
| **Look for exclusions** | Determine whether any filter could leave out relevant transactions |

**Example:** For journal entry testing, the Bear Co. audit team requests all journal entries over \$50,000 posted during the year. Reviewing the query, the auditor finds it pulled entries only from the "Operating" ledger and skipped the "Adjusting" and "Closing" ledgers. The revised extract adds 23 entries totaling \$1.8 million. Those entries, made at period end and outside routine processing, are exactly the kind most at risk of management override.

```drawing
# Which entries did Bear's query leave out?
text: Bear Co.'s journal entries over $50,000 are in three ledgers. The query read the Operating ledger. It skipped the Adjusting and Closing ledgers, which held 23 entries for $1.8 million, made at period end.
slide: aud/7.4/query/2
tree
- Entries over $50,000
  - Operating ledger ;; Read
  - Adjusting ledger ;; __=yellow Skipped__
  - Closing ledger ;; __=yellow Skipped__
text The two skipped ledgers held 23 entries for $1.8 million
```

<MultipleChoice id="MCQ-AUD-00470">

For journal entry testing at Grizzly Inc., the auditor receives a report, produced by Grizzly's IT staff, of all manual journal entries over \$25,000 posted during the year. The auditor learns that Grizzly's accountants also post some manual entries through a spreadsheet upload tool, which the system tags as "Interface" rather than "Manual." Which procedure would most likely reveal whether the report left out relevant entries?

- Agree a sample of the listed entries to their supporting documentation
  > Vouching listed entries tests whether they are supported. An entry the report left out never appears on it, so it cannot be selected.
- [o] Review the report's filters to see which entry sources it captured
  > Examining the query logic shows whether the report selected only entries tagged "Manual" and so excluded manual entries uploaded through the spreadsheet tool.
- Recompute the report's column totals and its footings for each month
  > Footing the report tests its arithmetic. It says nothing about entries that were never included.
- Ask the IT staff member who ran the report whether it is complete
  > Inquiry of the person who ran the report is weak evidence and would not reveal a filter problem that person did not notice.

When data come from a query or report, the auditor validates the criteria that produced them: reviewing the query logic, testing boundary conditions such as date ranges and account codes, reperforming the extraction, and looking for filters that could exclude relevant items. Here the risk is a filter on entry source that treats uploaded manual entries as automated. Manual entries posted outside routine processing carry a high risk of management override, so a report that misses them would undermine the journal entry testing.

</MultipleChoice>

### Reconciling to Control Totals {/* #reconciling-to-control-totals */}

Reconciling an extract to **control totals** in the source system gives evidence that the extraction did not drop or add records. The auditor compares the extract's **dollar total** to the general ledger or trial balance and its **record count** to the source system's count, and investigates any difference, however small.

**Example:** The auditor extracts Polar Inc.'s 14,800 payroll transactions for the year. Gross pay in the extract totals \$28.4 million, which agrees to payroll expense in the general ledger, and the record count agrees to the payroll system's report. That is evidence the extract is complete and accurate in total, though not yet at the level of individual records.

<MultipleChoice id="MCQ-AUD-00471">

To search for duplicate payments, the auditor extracts Kodiak Corp.'s cash disbursements for the year from its accounting system. The extract's dollar total of \$41,250,000 agrees with total disbursements in the general ledger. The extract contains 18,996 records, but the accounting system reports 19,000 disbursement records for the year. Performance materiality is \$300,000. What should the auditor do?

- Rely on the extract, because its dollar total agrees with the general ledger
  > Agreement in total does not show that every record was extracted. Missing records can net to zero or be offset by others, which is why the record count is compared too.
- Rely on the extract, because four records are too few to matter
  > A record count difference is investigated however small it is. Four missing disbursements could be the very duplicates or unusual payments the test is meant to find.
- Rely on the extract after obtaining management's representation that it is complete
  > A representation does not explain the difference. The auditor needs to find out why the counts do not agree.
- [o] Investigate the difference in record counts before relying on the extract
  > A record count that does not agree with the source system means the extraction dropped or added records, and the auditor investigates any difference, however small.

Reconciling an extract to control totals in the source system shows whether the extraction dropped or added records. The auditor compares the extract's dollar total with the general ledger and its record count with the source system's count, and investigates any difference, however small. Here the totals agree but four records are missing, which could happen if the missing records net to zero, such as a payment and its reversal. Until the auditor knows why, it cannot conclude that the extract is complete, and the size of performance materiality does not change that.

</MultipleChoice>

#### Hash Totals {/* #hash-totals */}

Dollar totals and record counts can both agree while individual records have been changed. If someone alters the vendor number on a payment, redirecting it to a different vendor, the extract still has the same number of records and the same dollar total. A **hash total** catches changes like this. It is the sum of a field that has no meaning as a total, such as vendor numbers, customer numbers, or invoice numbers, computed both on the source data and on the extract. The sum itself means nothing, but if any value in the field changes, is dropped, or is added, the two hash totals no longer agree, unless several changes happen to offset each other exactly.

Three payments are enough to show it. Someone changes the vendor number on the first one from 218 to 281:

```drawing
# Only the hash total sees the changed vendor number
text: Three payments in the payables system and in the extract. In the system they go to vendors 218, 305, and 142, for $640, $1,250, and $480. In the extract, vendor 218 has become 281. Both have 3 records and a dollar total of $2,370, but the hash total of the vendor numbers is 665 in the system and 728 in the extract.
slide: aud/6.4/file
[left 50]
doc Payables system ;; 3 records
- Vendor 218 | $640
- Vendor 305 | 1,250
- Vendor 142 | 480
- (total) Dollar total | $2,370
- Hash total | 665
[right]
doc Extract ;; 3 records
- Vendor __=yellow 281__ | $640
- Vendor 305 | 1,250
- Vendor 142 | 480
- (total) Dollar total | $2,370
- Hash total | __=yellow 728__
```

Auditors use hash totals the same way the entity's own batch controls use them: as a quick check that a file arrived intact. A difference tells the auditor that the data changed somewhere between the system and the extract, and the auditor finds out why before relying on it.

**Example:** The auditor extracts Bear Co.'s 6,200 vendor payments for a duplicate payment test. The record count and the \$18.4 million total agree to the payables system. But the sum of the vendor numbers in the extract is 41,773,905, while the same sum computed from the payables system is 41,780,221. At least one payment's vendor number differs between the two, so the auditor compares the files record by record to find it.

<MultipleChoice id="MCQ-AUD-00472">

To validate an extract of Grizzly Inc.'s 12,500 sales invoices for a revenue analytic, the auditor wants a control total that would reveal whether any invoice in the extract carries a different customer number than it does in Grizzly's billing system. Which control total would best serve this purpose?

- [o] The sum of the invoices' customer numbers
  > A hash total of customer numbers changes whenever any customer number changes, so comparing it between the system and the extract reveals an altered field that other totals miss.
- The number of invoice records in the extract
  > A record count changes only when records are dropped or added. A changed customer number leaves the count the same.
- The sum of the invoice amounts in the extract
  > A dollar total changes only when amounts change. Moving an invoice to a different customer leaves the total the same.
- The number of distinct customers in the extract
  > A count of customers would miss a change from one existing customer number to another, because the same customers would still appear.

A record count detects records that were dropped or added, and a dollar total detects changes in amounts, but neither changes when a non-amount field such as the customer number is altered. A hash total, the sum of a field that has no meaning as a total, changes when any value in the field changes. Computing it in the billing system and on the extract and comparing the two shows whether any customer number differs. A count of distinct customers would miss a change from one existing customer to another.

</MultipleChoice>

### Testing Completeness in More Detail {/* #testing-completeness-in-more-detail */}

Totals can agree even when individual records are missing and offset by others, so the auditor also tests completeness more finely:

| Test | Procedure | What It Detects |
|---|---|---|
| **Record counts** | Compare the number of records to the source system's log | Missing or duplicated records |
| **Date range coverage** | Check the earliest and latest dates against the audit period | Truncated periods (for example, data that starts February 1) |
| **Sequence gap analysis** | Check document numbers for gaps and duplicates | Missing or renumbered documents |
| **Cross-referencing** | Compare the population to an independent source, such as bank statements | Items recorded in one system but missing from another |

**Example:** Grizzly Inc. issues prenumbered invoices numbered 10001 through 10847. The extract should contain all 847. If invoices 10512 through 10519 are missing, the gap could mean unrecorded sales, voided invoices that were not documented, or an extraction error, and the auditor investigates.

<MultipleChoice id="MCQ-AUD-00473">

Sloth Security's billing system issues prenumbered invoices. For a revenue analytic, the auditor obtains an extract of the year's 9,600 invoices, and the extract's dollar total agrees to sales revenue in the general ledger. The auditor is concerned that some invoices issued during the year are missing from both the extract and the ledger. Which procedure would best address this concern?

- Agreeing a sample of invoices in the extract to shipping documents and contracts
  > This tests the accuracy and occurrence of invoices that are in the extract. An invoice missing from the extract can never be selected.
- [o] Scanning the invoice numbers in the extract for gaps and duplicates
  > Prenumbered documents make omissions visible. A gap in the sequence points to an invoice that is missing, voided, or deleted, and the auditor investigates each one.
- Reperforming the footing of the extract and agreeing it to the ledger again
  > The totals already agree. When the same invoices are missing from both the extract and the ledger, the totals still agree, so repeating the comparison adds nothing.
- Sorting the extract for invoices with unusual amounts, dates, or customers
  > Looking for outliers can find suspicious recorded items, but it cannot reveal invoices that are not in the extract at all.

Agreeing an extract's total to the general ledger shows that the extraction did not drop or add records relative to the ledger. It cannot show that the ledger itself is complete. Finer completeness tests look for items missing from both: sequence gap analysis of prenumbered documents, record counts compared with the source system's log, and cross-referencing to an independent population such as shipping records.

</MultipleChoice>

### Spreadsheets and Other User-Developed Tools {/* #spreadsheets-and-other-user-developed-tools */}

Many schedules the auditor receives are built in spreadsheets: an allowance calculation, a lease schedule, a bonus accrual. Spreadsheets are flexible, and that is the problem. Unlike a system module, a spreadsheet rarely has controls over who can change it or testing of its changes, and its errors are hard to see. The common ones are:

- **Hard-coded values**, where someone types a number over a formula, so the cell no longer updates when its inputs change
- **Formula errors**, such as a sum whose range stops short of the last rows, or a reference to the wrong cell
- **Stale inputs**, such as rates or balances pasted in from an earlier period or an earlier version of the file
- **Broken or outdated links** to other files

So the auditor does not rely on a spreadsheet's output just because its total agrees to the ledger, since the ledger entry may have been made from the spreadsheet. The auditor agrees the inputs to their sources, tests the key formulas or recomputes the result independently, and looks for typed-in values in cells that should hold formulas. Who prepared and reviewed the spreadsheet, and whether management controls changes to it, tell the auditor how much of this testing to do.

**Example:** Kodiak Corp.'s bonus accrual spreadsheet shows a total of \$840,000, the amount recorded. The auditor finds that the total cell holds a typed-in number rather than a formula. Summing the individual bonuses gives \$910,000, so the accrual is understated by \$70,000.

```drawing
# The total does not add up its own column
text: Kodiak's bonus spreadsheet lists $500,000 for managers, $260,000 for plant staff, and $150,000 for office staff, which add up to $910,000. The total cell says $840,000, because somebody typed the number in.
slide: aud/7.4/query/3
[left 52]
doc Bonus accrual ;; Kodiak Corp.
- Managers | $500,000
- Plant staff | 260,000
- Office staff | 150,000
- (total) Total, typed in | __=yellow $840,000__
[right]
text The lines add up to $910,000
text The accrual is $70,000 too low
```

<MultipleChoice id="MCQ-AUD-00474">

Cub Entertainment calculates its allowance for credit losses in a spreadsheet that applies a loss rate to each aging category. The spreadsheet's \$420,000 total agrees with the allowance recorded in the general ledger, and its aging totals agree with the receivables subledger. Which procedure would provide the best evidence that the spreadsheet's calculation is correct?

- Agreeing the spreadsheet's \$420,000 total to the general ledger again
  > The ledger entry was made from the spreadsheet, so agreement shows only that the spreadsheet's figure was recorded, not that it was computed correctly.
- Obtaining the controller's representation that the spreadsheet is accurate
  > A representation adds management's word, not evidence about the formulas or the values in the spreadsheet.
- [o] Recomputing the allowance and checking for typed-in values
  > Recomputing the allowance from the tested aging totals and loss rates, and looking for numbers typed over formulas, tests the calculation itself.
- Agreeing the loss rates in the spreadsheet to those used in the prior year
  > Consistency with last year says nothing about whether this year's formulas compute correctly, and the rates themselves may need updating for current conditions.

Spreadsheets rarely have the change and access controls of a system module, and their errors, such as typed-in values over formulas, sum ranges that miss rows, and stale inputs, are hard to see. A spreadsheet total that agrees to the ledger proves little, because the ledger entry was made from the spreadsheet. The auditor agrees the inputs to their sources, recomputes the result or tests the key formulas, and looks for typed-in values in cells that should hold formulas. A representation or a comparison with last year's rates does not test the calculation.

</MultipleChoice>

---

## IT General Controls Over Data-Generating Systems {/* #it-general-controls-over-data-generating-systems */}

The reliability of electronic data depends on the **IT general controls (ITGCs)** over the systems that produce it.

| ITGC Area | Why It Matters for Data Reliability |
|---|---|
| **Access controls** | Limit who can create, change, or delete data |
| **Program change management** | Keep system changes from corrupting data or altering processing logic |
| **IT operations** | Make sure batch jobs, interfaces, and backups run completely and correctly |
| **Program development** | Make sure new applications are tested before they go live |

**Example:** Sloth Security generates monthly invoices from a custom billing system. The auditor finds that billing access is limited to authorized clerks, every system change is tested and approved, and the IT manager reviews nightly batch logs each morning. Effective ITGCs give the auditor more confidence in billing data drawn from the system.

If ITGCs are **deficient**, the auditor cannot rely on the affected data to the same degree. The options are to test the data more extensively, obtain it from another source, or rely less on data-dependent procedures and do more of other substantive work.

<MultipleChoice id="MCQ-AUD-00475">

The auditor of Sloth Security planned to use invoice data from Sloth's billing system in a substantive analytical procedure for revenue. Testing of IT general controls shows that programmers can change the billing program in production without testing or approval, and that several did so during the year. Which response is most appropriate?

- Use the data as planned, since the extract's total agrees to the ledger
  > The ledger is fed by the same billing system, so agreement between the two cannot show that the program changes left the data intact.
- Use the data as planned, and report the deficiency to those charged with governance
  > The deficiency may need to be communicated, but reporting it does not fix the reliability problem. The auditor cannot rely on the data to the same degree.
- [o] Test the billing data more directly, such as agreeing more invoices to contracts
  > With deficient change controls, the auditor tests the data more extensively, obtains it from another source, or relies less on procedures that depend on the data.
- Express a qualified opinion, since the billing data cannot be relied on
  > A deficiency in IT general controls is not a scope limitation. The auditor can still obtain sufficient evidence through other procedures.

The reliability of system-generated data depends on the IT general controls over the system that produces it. Uncontrolled program changes mean the billing logic could have been altered in ways that corrupt the data, so the auditor cannot rely on it as planned. The auditor responds by testing the data more extensively (for example, agreeing more invoices to contracts and shipping evidence), obtaining it from another source, or shifting to substantive procedures that do not depend on the data. The deficiency is also evaluated for communication, but that does not replace the extra testing.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00476">

Bear Co.'s point-of-sale system sends each day's sales to the general ledger in a nightly batch interface. The auditor learns that the interface sometimes stops partway through a batch, and that no one reviews the batch logs or compares the records sent with the records received. Access to both systems is limited to authorized staff. In which area of IT general controls is this a deficiency?

- Access controls
  > Access controls limit who can create, change, or delete data. Access here is limited to authorized staff, and the problem is not who can reach the data.
- [o] IT operations
  > IT operations controls make sure batch jobs, interfaces, and backups run completely and correctly. An interface that can fail partway through with no one checking leaves the ledger incomplete.
- Program change management
  > Change management keeps program changes from corrupting data or altering processing logic. Nothing suggests the interface program was changed.
- Program development
  > Program development controls make sure new applications are tested before they go live. The interface is in routine use, and the failure is in how its runs are monitored.

The reliability of electronic data depends on the IT general controls over the systems that produce it. Access controls limit who can change data, program change management protects processing logic, program development covers new applications, and IT operations make sure scheduled jobs and interfaces run completely and correctly. An interface that can fail without anyone noticing is an IT operations deficiency that threatens the completeness of sales in the ledger, so the auditor tests the sales data more extensively or obtains it from another source.

</MultipleChoice>

---

## Information Generated Using Technology and AI {/* #information-generated-using-technology-and-ai */}

Entities increasingly use artificial intelligence, robotic process automation, and machine learning to produce analyses, schedules, and reconciliations, and even estimates. The output looks authoritative, but its reliability depends on the same things as any other data, plus a few new risks.

| Factor | Auditor's Consideration |
|---|---|
| **Inputs** | Are the data fed into the tool complete and accurate? |
| **Model or logic** | How was the model designed, trained, and validated? Can its logic be explained? |
| **Automated workflows** | Are there controls over the workflow, its exceptions, and manual overrides? |
| **Bias and error** | Could the tool systematically over- or understate values, or produce plausible but fabricated results? Has the entity checked it against known outcomes? |
| **Opacity** | If the auditor cannot understand or test the logic (a "black box"), the output is less reliable |

**Example:** Cub Entertainment uses an AI-based tool to estimate its allowance for expected credit losses. The auditor cannot accept the tool's output at face value. The auditor tests the input data (historical losses and current receivables), obtains an understanding of the model and how it was validated, compares the output to an independent expectation, and considers whether management could have adjusted the model's parameters to reach a desired answer.

Typical procedures for technology-generated information are:

1. **Understand the technology**: obtain a description of the system, model, or tool
2. **Validate the inputs**: apply the same reliability procedures as for any other data
3. **Test the processing**: where possible, recalculate or reperform what the tool does
4. **Assess controls**: evaluate ITGCs and application controls over the tool, including access, change management, and monitoring
5. **Compare outputs**: agree the output to independent expectations or other sources
6. **Involve specialists**: for complex models, consider an IT audit specialist or data scientist

<MultipleChoice id="MCQ-AUD-00477">

Panda Industries estimates its reserve for obsolete inventory with a machine learning tool licensed from a software vendor. The vendor will not disclose how the model works, and the auditor cannot recalculate or reperform the tool's output. The auditor has tested the item-level sales and inventory data fed into the tool and found them complete and accurate. How should the auditor regard the tool's estimate?

- As reliable, because the data fed into the tool were tested and found reliable
  > Reliable inputs are necessary but not enough. If the auditor cannot understand or test what the tool does with them, the output is still less reliable.
- As reliable, because the tool was developed by an outside software vendor
  > The vendor wrote the software, but the estimate is Panda's, produced by Panda's use of the tool. It is management-produced information, not evidence from an independent source.
- [o] As less reliable, and seek other evidence, such as an independent expectation
  > When the auditor cannot understand or test the logic of a "black box," its output is less reliable. The auditor compares the estimate with an independent expectation or obtains evidence another way.
- As unusable, and disclaim an opinion, because the inventory cannot be audited
  > Opacity limits reliance on the tool, not the audit. The auditor can still develop its own expectation or test the reserve directly, so a scope limitation does not follow.

Information produced with technology is only as reliable as its inputs, its logic, and the controls over it. If the auditor cannot understand or test the model's logic, the output is less reliable, however good the inputs. The typical procedures are to understand the technology, validate the inputs, test the processing, assess the controls, and compare the output with independent expectations, involving specialists for complex models. Because the processing cannot be tested here, the auditor relies on other evidence, such as its own expectation of obsolete inventory built from the tested sales and inventory data.

</MultipleChoice>

### Applying the Four Attributes to an AI-Generated Schedule {/* #applying-the-four-attributes-to-an-ai-generated-schedule */}

**Example:** Polar Inc. uses a generative AI tool to read its 240 lease contracts and produce a lease schedule (commencement date, term, monthly payment, renewal options) that feeds its lease liability calculation. The auditor wants to use the schedule as evidence and asks the same four questions as for any other schedule, plus one about the tool itself.

| Attribute | What Could Go Wrong With the AI Tool | What the Auditor Does |
|---|---|---|
| **Completeness** | The tool skips contracts it cannot read, such as poor scans or handwritten amendments, or was never given some contracts | Agrees the number of contracts processed to the contract repository and the tool's error log; traces recurring payments to lessors in the cash disbursements records to the schedule to find leases that are missing |
| **Accuracy** | The tool misreads a term or invents one that is not in the contract (often called a "hallucination") | Agrees a sample of extracted terms to the signed contracts, focusing on the fields that drive the accounting (payments, term, options), and recalculates the liability from the verified terms |
| **Authenticity** | Someone edits the schedule after the tool produces it, or the tool was fed drafts instead of signed contracts | Obtains the output directly from the tool or its run log and compares it with the schedule management provided; checks that the source documents are executed contracts |
| **Susceptibility to management bias** | Management writes the prompts, chooses the settings, and decides which outputs to override | Reads the prompts and settings; reviews manual overrides, who approved them, and whether they consistently push the liability in one direction (for example, shorter lease terms) |
| **Controls over the tool** | The model, prompts, or settings change during the year without testing, or no one checks the output | Evaluates access to the tool, change management over model versions and prompts, and how precisely management reviews the output against the contracts before it is recorded |

The same risks can be placed along the route that the schedule takes from the signed contracts to the auditor:

```drawing
# Where can Polar's lease schedule go wrong?
text: The route of the lease schedule. From the 240 signed contracts, some may never reach the tool, a completeness risk. The AI tool may misread or invent a term, an accuracy risk. Management may edit the output or steer it, a risk of authenticity and bias. The auditor gets the schedule at the end of the route.
slide: aud/7.4/auth
svg h=350
<trail y="150" stops="200, 627, 1053, 1480" />
<icon name="files" x="200" y="48" size="60" /><text x="200" y="216" text-anchor="middle" font-weight="500">240 contracts</text><text x="200" y="266" text-anchor="middle">Is one missing?</text><text x="200" y="316" text-anchor="middle" class="ax">Completeness</text>
<icon name="bot" x="627" y="48" size="60" /><text x="627" y="216" text-anchor="middle" font-weight="500">AI tool</text><text x="627" y="266" text-anchor="middle">Is a term wrong?</text><text x="627" y="316" text-anchor="middle" class="ax">Accuracy</text>
<icon name="user" x="1053" y="48" size="60" /><text x="1053" y="216" text-anchor="middle" font-weight="500">Management</text><text x="1053" y="266" text-anchor="middle">Was it changed?</text><text x="1053" y="316" text-anchor="middle" class="ax">Authenticity, bias</text>
<icon name="search" x="1480" y="48" size="60" /><text x="1480" y="216" text-anchor="middle" font-weight="500">The auditor</text><text x="1480" y="266" text-anchor="middle">Gets the schedule</text>
[phone]
list numbers
- 240 contracts: is one missing? ;; Completeness
- AI tool: is a term wrong? ;; Accuracy
- Management: was it changed? ;; Authenticity, bias
- The auditor gets the schedule
```

If the auditor tests the controls over the tool and finds them effective, the auditor can test fewer contracts directly. If the auditor cannot get comfortable, for example because the tool's output cannot be explained or agreed to the contracts, the auditor does not rely on the schedule and instead obtains the evidence another way, such as testing the leases directly from the contracts.

The same thinking applies to the audit team's own tools: evidence produced by the firm's software, including AI tools the firm has approved, is only as reliable as the data it used and the team's understanding of how it works. The team checks a tool's output against source documents before relying on it, just as it would review a staff member's work.

<MultipleChoice id="MCQ-AUD-00478">

Cub Entertainment uses a generative AI tool to read its customer contracts and produce a schedule of contract terms that management uses to measure revenue. The auditor obtains the schedule directly from the tool's run log and compares it with the schedule management gave the audit team. Which attribute of reliability does this procedure mainly address?

- Accuracy
  > Accuracy asks whether the terms match the contracts. The auditor tests it by agreeing a sample of extracted terms to the signed contracts, which this comparison does not do.
- Completeness
  > Completeness asks whether every contract was processed. The auditor tests it by agreeing the number of contracts processed to the contract repository and the tool's error log.
- [o] Authenticity
  > Comparing management's copy with the output taken straight from the tool shows whether anyone changed the schedule after the tool produced it, that is, whether the data are what they claim to be.
- Susceptibility to management bias
  > Bias concerns how management shaped the output through prompts, settings, and overrides. The auditor addresses it by reading the prompts and settings and reviewing the overrides.

Each attribute calls for its own procedure. For an AI-generated schedule, the auditor agrees a sample of terms to the contracts (accuracy), reconciles the contracts processed to the repository (completeness), compares the schedule received with the tool's own output and checks that the tool read executed contracts (authenticity), and reviews the prompts, settings, and overrides (susceptibility to management bias).

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00479">

The audit team for Polar Inc. uses an AI tool that its own firm has approved to read Polar's 240 lease contracts and list each lease's term and monthly payment. The team will use the list to recalculate Polar's lease liability. Which statement about the tool's output is correct?

- It needs no testing, because the firm approved the tool before the audit began
  > Approval at the firm level shows the tool is acceptable to use, not that its output on Polar's contracts is right. The team still checks the output before relying on it.
- It is evidence independent of Polar, because the tool belongs to the audit firm
  > The tool is the firm's, but the data come from Polar's contracts, and the output is only as reliable as those data and the tool's processing of them.
- It removes the need to understand how the tool works, because it reads every contract
  > Reading every contract does not make every reading correct. The team must understand how the tool works and check what it produced.
- [o] It is checked against the signed contracts before the team relies on it
  > Evidence produced by the firm's own software is only as reliable as the data it used and the team's understanding of how it works, so the team checks the output against source documents.

The same reliability thinking applies to the audit team's own tools. Evidence produced by the firm's software, including AI tools the firm has approved, is only as reliable as the data it used and the team's understanding of how it works. So the team checks the extracted terms against the signed contracts before using them, just as it would review a staff member's work.

</MultipleChoice>

### Reconciliations Produced by Automation {/* #reconciliations-produced-by-automation */}

Many entities now reconcile accounts with software that matches items between two sources, such as the bank statement and the cash ledger, or the payables subledger and the general ledger, and reports only what it cannot match. The output looks clean, but two features need attention.

First, **matching rules** decide what counts as a match. A tool set to treat items as matched when their amounts differ by less than a tolerance, or to write off unmatched differences below a threshold, can hide many small differences that add up to a large one. The auditor reads the rules and tolerances, asks who can change them, and obtains the total of the differences the tool cleared or wrote off.

Second, a reconciliation is only as good as the two **balances** it starts from. The auditor agrees each balance to a reliable source, such as a bank statement or confirmation the auditor obtains directly, rather than to figures someone typed into the reconciliation. It then examines the reconciling items that remain, paying attention to large or old items and to items that never seem to clear.

**Example:** Cub Entertainment's tool reconciles about 40,000 card sales a month between its card processor's reports and its sales ledger, treating differences under \$25 as matched. The auditor finds 3,800 such differences in December alone, totaling \$61,000, all in the same direction: the ledger shows more sales than the processor settled. A pattern like that calls for investigation, not automatic matching.

<MultipleChoice id="MCQ-AUD-00480">

Grizzly Inc. reconciles its cash ledger to its bank statements with software that marks a ledger item and a bank item as matched when their amounts differ by less than \$100, and writes the difference off to miscellaneous expense. The year-end reconciliation shows no unmatched items. Which procedure would best address the risk that this setting creates?

- Agreeing the reconciled book balance to the general ledger cash account
  > The book balance is one side of the reconciliation. Agreeing it to the ledger says nothing about the differences the tolerance cleared.
- Reperforming the year-end reconciliation with the same software settings
  > Running the tool again with the same rules produces the same result. It does not test whether the rules hide differences.
- Asking the treasurer whether the tool ever cleared a large difference
  > No single write-off can exceed \$100. The risk is in the total and pattern of many small write-offs, which inquiry does not measure.
- [o] Totaling the differences the tool wrote off during the year
  > A tolerance can hide many small differences that add up to a large amount or a pattern. The auditor obtains their total, reviews the matching rules, and investigates any pattern.

Matching rules decide what an automated reconciliation treats as reconciled. A tolerance that matches items differing by less than \$100 and writes off the difference can hide many small differences that add up to a material amount, or a pattern such as a steady leak of cash. The auditor reads the rules and tolerances, asks who can change them, and obtains the total of the differences written off, investigating any pattern. Rerunning the tool with the same settings or agreeing one side of the reconciliation would not reveal what the tolerance cleared.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00481">

Bear Co.'s automated reconciliation of its main bank account at December 31, Year 1, shows a bank balance of \$1,240,000, outstanding checks of \$310,000, deposits in transit of \$95,000, and a book balance of \$1,025,000, which agrees with the general ledger. Bear's treasury staff entered the bank balance into the reconciliation. Which procedure would provide the best evidence about the bank balance used in the reconciliation?

- Agreeing it to the copy of the December bank statement in Bear's files
  > A statement that passes through Bear's hands could have been altered. The auditor obtains bank evidence directly.
- [o] Agreeing it to bank evidence the auditor obtains directly
  > A reconciliation is only as good as the balances it starts from. A confirmation or statement the auditor receives directly from the bank is evidence Bear's staff could not change.
- Recomputing the reconciliation and agreeing the book balance to the ledger
  > Recomputation checks the arithmetic and takes the bank balance as given, and the book balance is the other side of the reconciliation.
- Tracing the deposits in transit to the January bank statement
  > This tests one reconciling item, which the auditor also does, but it gives no evidence about the bank balance itself.

A reconciliation is only as good as the two balances it starts from. The book balance agrees with the general ledger, but Bear's treasury staff typed in the bank balance, so the auditor agrees it to evidence from the bank that does not pass through Bear's hands, such as a confirmation or a statement the auditor obtains directly. A copy from Bear's files could have been altered, recomputing the arithmetic takes the balance as given, and tracing deposits in transit tests a reconciling item. The auditor also tests the reconciling items and checks the arithmetic: \$1,240,000 - \$310,000 + \$95,000 = \$1,025,000.

</MultipleChoice>

---

## Relationship to Audit Data Analytics {/* #relationship-to-audit-data-analytics */}

Validating data is a **prerequisite** to any audit data analytic. If the auditor skips it, even a sophisticated analysis is undermined: unreliable data can create false exceptions or hide real misstatements. When an analysis produces odd results, the auditor should also consider whether a data problem, rather than a misstatement, is the cause. The [Audit Data Analytics](./audit-data-analytics.md) chapter shows where these procedures fit in the analytics process.

:::tip

On the exam, when an answer choice validates the data **before** the analysis is run (reconciling the extract to the ledger, checking the query criteria), it is usually the better choice.

:::

<MultipleChoice id="MCQ-AUD-00482">

The auditor runs an analytic on Cub Entertainment's merchandise sales by store and month. It shows that 14 of Cub's 60 stores had no sales in March, although all 60 were open, while the other 46 stores show unusually high March sales. The extract's total for the year agrees with merchandise revenue in the general ledger. What should the auditor consider first?

- [o] Whether a data problem, such as miscoded store numbers, explains the result
  > Odd results from an analytic can come from the data rather than the business. Sales missing at some stores and too high at others, with the total intact, point to how sales were coded to stores.
- Whether managers at the 14 stores are concealing cash sales from Cub
  > Concealment would not make other stores' sales unusually high. The auditor rules out a data problem before treating the pattern as a sign of fraud.
- Whether March merchandise revenue is understated by the missing stores' sales
  > Total revenue agrees with the ledger, and the other stores show extra March sales, so the pattern does not by itself suggest that revenue is understated.
- Whether to propose an adjustment for the 14 stores' estimated March sales
  > Proposing an adjustment before understanding the cause would treat a possible data problem as a misstatement.

Validating data is a prerequisite to any audit data analytic, and when an analysis produces odd results, the auditor considers whether a data problem, rather than a misstatement, is the cause. Open stores with no March sales, alongside unusually high March sales elsewhere and a total that agrees with the ledger, suggest sales coded to the wrong stores or a flaw in the extraction. The auditor resolves that first and evaluates only results that survive the data check as possible misstatements.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| **Four attributes** | Completeness, accuracy, authenticity, and susceptibility to management bias |
| **Internal vs. external** | External data is generally more reliable; internal data needs more testing; external data received through the company needs its own evaluation |
| **Agreeing to sources** | Agree extracted items to original documents to test accuracy and authenticity |
| **Query validation** | Review and reperform the criteria used to produce the data |
| **Control totals and completeness** | Reconcile totals and record counts; test date ranges, sequences, and cross-references |
| **IT general controls** | Effective ITGCs support reliance on system data; deficient ITGCs call for more testing |
| **Technology and AI** | Understand inputs, logic, and controls over the tool; test the output's completeness, accuracy, authenticity, and susceptibility to bias like any other management-produced data |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00483">

For a test of Bear Co.'s additions to equipment, the auditor selects 40 records from an extract of the year's additions and, for each, examines the vendor invoice and the signed purchase approval, comparing the date, amount, and description. Which attributes of the extract's reliability does this procedure mainly address?

- [o] Accuracy and authenticity
  > Comparing the key fields with the invoices tests accuracy, and finding legitimate, approved support for each record tests whether the records are genuine.
- Completeness and accuracy
  > The selection starts from records already in the extract, so it cannot reveal additions that are missing from it.
- Completeness and authenticity
  > Starting from the extract cannot reveal missing additions, and the comparison of dates, amounts, and descriptions is a test of accuracy.
- Accuracy and susceptibility to management bias
  > Bias concerns how management selected, filtered, or adjusted the data. Agreeing records to invoices does not show whether anything was left out or shaped.

Each attribute calls for its own procedure. Agreeing records from the data to original source documents tests accuracy, by comparing the key fields, and authenticity, by showing that each record has legitimate support. Because the selection starts from records already in the extract, it cannot reveal additions that were left out, so completeness needs a different test, such as reconciling the extract to the ledger or tracing purchase invoices for equipment to the extract. Management bias is addressed by asking who selected or filtered the data and by reviewing adjustments.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00484">

For journal entry testing, Kodiak Partners' IT staff extract every entry with a posting date from January 1 through December 31, Year 2. The auditor learns that Kodiak's year-end adjusting entries are posted in mid-January, Year 3, with an effective date of December 31, Year 2. Which reliability problem does this filter create?

- Inaccuracy, because January postings will show the wrong amounts
  > Nothing suggests the amounts are wrong. The problem is which entries the filter includes.
- Inauthenticity, because entries posted after year-end are not genuine
  > Posting adjusting entries after year-end with a year-end effective date is a normal part of closing. The entries are genuine; they are just missing from the extract.
- [o] Incompleteness, because the year-end adjustments are left out
  > A filter on posting date stops at December 31, so it misses entries posted in January that belong to Year 2, the period-end adjustments most at risk of management override.
- Management bias, because Kodiak's staff chose the date filter
  > Nothing suggests the filter was chosen to shape the results. A routine date filter simply misses entries posted after year-end, which makes the population incomplete.

When data come from a query, the auditor validates the criteria, including boundary conditions such as date ranges. Filtering on posting date leaves out entries posted after year-end with a year-end effective date, here the year-end adjusting entries. Those period-end entries, made outside routine processing, are among the most important for journal entry testing, so the extract is incomplete for its purpose. The auditor has the extract rerun on effective date and reconciles the entries to the change in the trial balance for the year.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00485">

Polar Inc. uses a vendor's machine learning tool to estimate its warranty reserve. In the first quarter, the auditor tested the tool's logic by recalculating its output for a sample of products and found it accurate. Testing of IT general controls later shows that Polar's IT staff installed a new version of the model in August without testing or approval. Which response is most appropriate?

- Rely on the tool for the year, because the first-quarter tests found it accurate
  > The first-quarter tests show how the earlier version worked. An untested change in August means the logic that produced the year-end estimate may be different.
- Rely on the tool, because the model was developed by an outside software vendor
  > The estimate is Polar's, produced by Polar's use of the tool, and Polar installed the new version without testing it. Who wrote the software does not make the output reliable.
- Disclaim an opinion, because the estimate can no longer be audited
  > Deficient change controls limit reliance on the tool, not the audit. The auditor can test the current version or develop its own expectation.
- [o] Test the year-end output of the new version, or develop an expectation
  > With deficient change management, the auditor cannot carry the earlier tests forward. It tests the output of the version actually used at year-end, or obtains evidence another way.

The reliability of system output depends on the IT general controls over the system, and for technology tools that includes change management over models and their settings. Program change controls keep processing logic from changing without testing; here the model changed in August without testing or approval, so the first-quarter tests no longer show how the tool produced the year-end estimate. The auditor tests the new version's output, for example by recalculating it or comparing it with known outcomes, or obtains evidence another way, such as its own expectation of the reserve. The deficiency is also evaluated for communication.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00486">

Bear Co. uses a generative AI tool to extract lease terms from its contracts, and its staff may override an extracted term after reviewing the contract. The auditor reviews all 30 overrides made during the year. In 27 of them, staff shortened the lease term, each time reducing the lease liability, and the same manager approved all 30. Which attribute of reliability does this pattern mainly call into question?

- [o] Management bias
  > Overrides that consistently push the liability in one direction, approved by one person, suggest that management may be shaping the output.
- Completeness of the data
  > Completeness asks whether every contract was processed. The overrides change terms of contracts that were processed.
- Accuracy of the data
  > The auditor will agree the overridden terms to the contracts to test accuracy, but the one-directional pattern itself points to management's influence over the data.
- Authenticity of the data
  > Authenticity asks whether the data are what they claim to be, for example whether the schedule was altered after the tool produced it. These overrides are recorded and approved.

Susceptibility to management bias is the degree to which management could influence the data. For an AI-generated schedule, management writes the prompts, chooses the settings, and decides which outputs to override. Overrides that nearly all push the lease liability down, approved by one manager, are the kind of pattern the auditor looks for. The auditor agrees the overridden terms to the signed contracts and asks why the tool's readings were changed. Completeness and authenticity concern whether all contracts were processed and whether the schedule was altered after the tool produced it.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00487">

The auditor plans an analytic that compares every one of Grizzly Inc.'s purchase invoices with the related purchase order and receiving report, using extracts from three of Grizzly's systems. Which step should the auditor perform before running the analytic?

- Selecting a sample of matched invoices to vouch to supporting documents
  > Vouching matched items comes after the analytic and tests its results. It does not show that the extracts are complete and accurate.
- [o] Reconciling each extract to its source system's totals and record counts
  > Validating the data is a prerequisite to any analytic. Reconciling each extract to control totals in its source system shows whether the extraction dropped or added records.
- Asking Grizzly's purchasing manager which invoices are likely to be exceptions
  > Inquiry may help interpret the results later, but it does nothing to validate the data the analytic will use.
- Obtaining management's representation that the extracts are complete
  > A representation adds management's word, not evidence. The auditor tests the extracts itself.

Validating data is a prerequisite to any audit data analytic: unreliable data can create false exceptions or hide real misstatements. Before matching invoices, purchase orders, and receiving reports, the auditor reconciles each extract to its source system's totals and record counts and validates the query criteria used to produce it. Vouching matched items tests results after the fact, and neither an inquiry nor a representation validates the data.

</MultipleChoice>
