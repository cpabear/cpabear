---
uid: aud-reliability-of-data-and-information
description: "How an auditor judges whether data is reliable: its source, completeness, accuracy, IT controls, and AI. Free AUD chapter with practice questions."
---

# Reliability of Data and Information

<Picture name="typing" />

Most audit evidence today begins life as data in a client's system: an aging report, a payroll register, a query result, a reconciliation produced by automation software. An elegant regression model or a full-population match still leads to the wrong conclusion if the data underneath it is incomplete, inaccurate, or manipulated. So before relying on data or information, the auditor performs procedures to validate it. This chapter covers the four attributes of reliable data, how the source affects reliability, specific validation procedures (agreeing information to original sources and validating query criteria), the role of IT general controls, and information generated using technologies such as artificial intelligence.

---

## Attributes of Reliable Data {/* #attributes-of-reliable-data */}

| Attribute | Meaning | What the Auditor Asks |
|---|---|---|
| **Completeness** | The data includes all transactions or items for the relevant period or population | Are records missing? Does the date range cover the whole period? Are there sequence gaps? |
| **Accuracy** | Amounts, dates, descriptions, and classifications match the underlying events | Do totals agree to the source system? Do sample items agree to original documents? |
| **Authenticity** | The data is what it claims to be and has not been fabricated or altered | Can the data be traced to its origin? Are there audit trails and access controls? |
| **Susceptibility to management bias** | The degree to which management could influence the data, intentionally or not | Who selected or filtered the data? Could records have been adjusted or excluded? |

Management bias is often the hardest attribute to evaluate because it can be subtle. Suppose management gives the auditor an extract of "active" customer accounts. The auditor cannot assume the filter did not also drop accounts with disputed balances. The question to ask is whether management had both the **opportunity and the incentive** to shape the data.

<RealExample logos="jpmorgan-chase" title="A customer list that passed the wrong test">

<Picture name="form" />

A list can pass one of these tests and fail another. In 2021 JPMorgan Chase was about to buy Frank, a startup that helped students with financial aid forms and said that it had more than 4 million customers. An outside firm did what it was asked to do: it counted the rows of the customer list and checked that the fields were filled in, according to the [prosecutors' filing](https://business.cch.com/srd/20250915_US-v-Javice_sentencing_memo_US.pdf). The bank paid \$175 million. The real number of customers, [the SEC said](https://www.sec.gov/newsroom/press-releases/2023-74), was less than 300,000. The rest had been made up. In March 2025 a jury convicted the founder and another executive of fraud. Both appealed.

```drawing
id: FIG-AUD-00165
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

</RealExample>

<MultipleChoice id="MCQ-AUD-00465">

To test the warranty liability of Kodiak Corp., the auditor asks for a list of open warranty claims. Kodiak's controller provides a list of "significant" claims, choosing which claims to include based on her own judgment. The controller's bonus depends on Kodiak meeting an earnings target. Which of the following procedures best addresses the reliability concern this list raises?

- [o] Extract all open claims from the system and apply the auditor's own criteria
  > The concern is management bias: the controller had the opportunity (she chose the claims) and an incentive (the bonus). Taking the full population from the system and selecting with the auditor's own criteria removes her influence.
- Agree each claim on the controller's list to the customer's claim form
  > This tests the accuracy and authenticity of the claims on the list, but it cannot reveal claims she left off.
- Recompute the total of the list and agree it to the warranty liability
  > Recomputing the list tests its arithmetic. The list is a subset the controller chose, so its total says nothing about the claims she excluded.
- Obtain the controller's written representation that no significant claims were omitted
  > A representation from the person whose judgment is in question is weak evidence and cannot replace testing the full population.

The four attributes of reliable data are completeness, accuracy, authenticity, and susceptibility to management bias. A list whose contents a person with an incentive selected by judgment raises bias, and the omissions it could hide raise completeness. Testing the items on the list cannot address either problem. The auditor obtains the full population of open claims directly from the claims system (validating that extract in turn) and applies its own selection criteria.

```drawing
id: FIG-AUD-00848
# A claim left off the list cannot be tested
text: Two lists. The claims system has an open claim that the controller's list leaves out. Starting from the system finds it. Testing the claims on the controller's list never would.
svg h=350
<text x="0" y="38" font-weight="600">Claims system</text><path d="M0 58H560" stroke="var(--text)" stroke-width="3" /><text x="1120" y="38">Controller's list</text><path d="M1120 58H1680" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="560" height="40" fill="var(--line)" /><rect x="1120" y="78" width="560" height="40" fill="var(--line)" /><path d="M574 98H1106M1092 86L1106 98L1092 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="560" height="40" fill="var(--line)" /><rect x="1120" y="134" width="560" height="40" fill="var(--line)" /><path d="M574 154H1106M1092 142L1106 154L1092 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="560" height="40" fill="var(--line)" /><rect x="1120" y="190" width="560" height="40" fill="var(--line)" /><path d="M574 210H1106M1092 198L1106 210L1092 222" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="246" width="560" height="40" fill="var(--green)" /><rect x="1122" y="248" width="556" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><path d="M574 266H1106M1092 254L1106 266L1092 278" fill="none" stroke="var(--green)" stroke-width="4" /><rect x="0" y="302" width="560" height="40" fill="var(--line)" /><rect x="1120" y="302" width="560" height="40" fill="var(--line)" /><path d="M574 322H1106M1092 310L1106 322L1092 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small Testing the controller's list would never reach the missing claim.
[phone]
svg h=350
<text x="0" y="38" font-weight="600">Claims system</text><path d="M0 58H290" stroke="var(--text)" stroke-width="3" /><text x="470" y="38">Controller's list</text><path d="M470 58H760" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="290" height="40" fill="var(--line)" /><rect x="470" y="78" width="290" height="40" fill="var(--line)" /><path d="M304 98H456M442 86L456 98L442 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="290" height="40" fill="var(--line)" /><rect x="470" y="134" width="290" height="40" fill="var(--line)" /><path d="M304 154H456M442 142L456 154L442 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="290" height="40" fill="var(--line)" /><rect x="470" y="190" width="290" height="40" fill="var(--line)" /><path d="M304 210H456M442 198L456 210L442 222" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="246" width="290" height="40" fill="var(--green)" /><rect x="472" y="248" width="286" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><path d="M304 266H456M442 254L456 266L442 278" fill="none" stroke="var(--green)" stroke-width="4" /><rect x="0" y="302" width="290" height="40" fill="var(--line)" /><rect x="470" y="302" width="290" height="40" fill="var(--line)" /><path d="M304 322H456M442 310L456 322L442 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small Testing the controller's list would never reach the missing claim.
```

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

External information that **reaches the auditor through the company** is a middle case. A price file or bank data that the company downloads and hands over could have been altered along the way. PCAOB standards specify the auditor's responsibilities here: the auditor understands where the information came from and how the company received, maintained, and processed it, and then either tests the company's controls over that information or tests the information to determine whether the company modified it, for example by comparing it with the same information obtained directly from the source.

```drawing
id: FIG-AUD-00166
# PCAOB: two ways to test what came through the company
text: Under the PCAOB's rule for issuers, bank data goes from the bank to Bear Co. and then to the auditor. The auditor either tests Bear's controls over the data or tests the data itself, for example by comparing it with a copy that comes straight from the bank.
slide: aud/7.4/out/2
svg h=552
<trail y="230" stops="180, 840, 1500" />
<picture name="bank" x="180" y="170" width="170" height="170" /><text x="180" y="318" text-anchor="middle" font-weight="500">The bank</text>
<picture name="office" x="840" y="170" width="170" height="170" /><text x="840" y="318" text-anchor="middle" font-weight="500">Bear Co.</text><text x="840" y="368" text-anchor="middle">Test its controls over the data</text>
<picture name="audit" x="1500" y="170" width="170" height="170" /><text x="1500" y="318" text-anchor="middle" font-weight="500">The auditor</text>
<road curve="180 352 200 472 1480 472 1500 352" class="green" />
<text x="840" y="512" text-anchor="middle">Or compare it with the bank's own copy</text>
[phone]
svg h=566
<trail y="210" stops="90, 380, 670" />
<picture name="bank" x="90" y="150" width="150" height="150" /><text x="90" y="298" text-anchor="middle" font-weight="500">The bank</text>
<picture name="office" x="380" y="150" width="150" height="150" /><text x="380" y="298" text-anchor="middle" font-weight="500">Bear Co.</text><text x="380" y="346" text-anchor="middle">Test its controls</text>
<picture name="audit" x="670" y="150" width="150" height="150" /><text x="670" y="298" text-anchor="middle" font-weight="500">The auditor</text>
<road curve="90 332 110 466 650 466 670 332" class="green" />
<text x="380" y="492" text-anchor="middle">Or compare it with<tspan x="380" dy="46">the bank's own copy</tspan></text>
```

<MultipleChoice id="MCQ-AUD-00466">

The auditor of Polar Inc., an issuer, receives year-end security prices that Polar's staff downloaded from a pricing service and will not test controls over the data. Under PCAOB auditing standards, which of the following procedures would best determine whether Polar modified the prices?

- Agree the prices in the file to those recorded in Polar's investment subledger
  > Agreeing the file to Polar's own records shows that the two are consistent, but both could carry the same altered price.
- Recompute each investment's fair value by multiplying the prices by quantities held
  > Recomputation tests the arithmetic of the valuation and takes the prices as given. It cannot show whether they were changed.
- Obtain management's written representation that the price file was not altered
  > A representation from the party whose information is being tested does not determine whether the information was modified.
- [o] Compare a selection of prices with prices obtained directly from the service
  > Comparing the company's prices with the same information the auditor obtains directly from the source tests whether the company modified them.

External information that reaches the auditor through the company sits between internal and external evidence: it started with an independent source but passed through the company's hands. Under PCAOB standards, the auditor understands where the information came from and how the company received, maintained, and processed it, and then either tests the company's controls over it or tests the information itself for modification. Because the auditor chose not to test controls, it compares a selection of Polar's prices with the same prices obtained directly from the pricing service.

```drawing
id: FIG-AUD-00849
# A second copy shows whether the first was changed
text: The path of two copies of the same prices. Polar's file goes from the pricing service to Polar and then to the auditor. The auditor's own copy comes straight from the service, and the two are compared.
svg h=202
<text x="540" y="36" class="ax" text-anchor="start">Pricing service</text><text x="1110" y="36" class="ax" text-anchor="middle">Polar</text><text x="1680" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="100">Polar's price file</text><path d="M560 86H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="560" cy="86" r="13" fill="var(--quiet)" /><circle cx="1110" cy="86" r="13" fill="var(--quiet)" /><circle cx="1660" cy="86" r="13" fill="var(--quiet)" /><text x="0" y="178">The auditor's copy</text><path d="M560 164H1660" stroke="var(--green)" stroke-width="5" /><circle cx="560" cy="164" r="13" fill="var(--green)" /><circle cx="1660" cy="164" r="13" fill="var(--green)" />
[phone]
svg h=294
<text x="0" y="36" class="ax" text-anchor="start">Pricing service</text><text x="380" y="36" class="ax" text-anchor="middle">Polar</text><text x="760" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="110">Polar's price file</text><path d="M20 148H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="20" cy="148" r="13" fill="var(--quiet)" /><circle cx="380" cy="148" r="13" fill="var(--quiet)" /><circle cx="740" cy="148" r="13" fill="var(--quiet)" /><text x="0" y="228">The auditor's copy</text><path d="M20 266H740" stroke="var(--green)" stroke-width="5" /><circle cx="20" cy="266" r="13" fill="var(--green)" /><circle cx="740" cy="266" r="13" fill="var(--green)" />
```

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

```drawing
id: FIG-AUD-00850
# Only one of the four starts with Grizzly
text: The path of four pieces of evidence. The bank confirmation, the credit report, and the closing prices go straight from an outside source to the auditor. The schedule of accruals starts with Grizzly.
svg h=358
<text x="540" y="36" class="ax" text-anchor="start">Outside source</text><text x="1110" y="36" class="ax" text-anchor="middle">Grizzly</text><text x="1680" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="100">Bank confirmation</text><path d="M560 86H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="560" cy="86" r="13" fill="var(--quiet)" /><circle cx="1660" cy="86" r="13" fill="var(--quiet)" /><text x="0" y="178">Credit report</text><path d="M560 164H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="560" cy="164" r="13" fill="var(--quiet)" /><circle cx="1660" cy="164" r="13" fill="var(--quiet)" /><text x="0" y="256">Closing prices</text><path d="M560 242H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="560" cy="242" r="13" fill="var(--quiet)" /><circle cx="1660" cy="242" r="13" fill="var(--quiet)" /><text x="0" y="334">Accruals schedule</text><path d="M1110 320H1660" stroke="var(--green)" stroke-width="5" /><circle cx="1110" cy="320" r="13" fill="var(--green)" /><circle cx="1660" cy="320" r="13" fill="var(--green)" />
[phone]
svg h=530
<text x="0" y="36" class="ax" text-anchor="start">Outside source</text><text x="380" y="36" class="ax" text-anchor="middle">Grizzly</text><text x="760" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="110">Bank confirmation</text><path d="M20 148H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="20" cy="148" r="13" fill="var(--quiet)" /><circle cx="740" cy="148" r="13" fill="var(--quiet)" /><text x="0" y="228">Credit report</text><path d="M20 266H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="20" cy="266" r="13" fill="var(--quiet)" /><circle cx="740" cy="266" r="13" fill="var(--quiet)" /><text x="0" y="346">Closing prices</text><path d="M20 384H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="20" cy="384" r="13" fill="var(--quiet)" /><circle cx="740" cy="384" r="13" fill="var(--quiet)" /><text x="0" y="464">Accruals schedule</text><path d="M380 502H740" stroke="var(--green)" stroke-width="5" /><circle cx="380" cy="502" r="13" fill="var(--green)" /><circle cx="740" cy="502" r="13" fill="var(--green)" />
```

</MultipleChoice>

### Evaluating an External Information Source {/* #evaluating-an-external-information-source */}

<Picture name="consultant" />

External information is not reliable just because it comes from outside the entity. Entities and auditors draw on many **external information sources**, such as pricing services, published interest and exchange rates, government statistics, industry reports, and credit agencies, and their reliability varies. The auditor considers factors such as these:

- **Independence from the entity.** Could the entity influence what the source says, for example because it commissioned, paid for, or reviewed the information?
- **Authority and competence.** Is the source recognized as authoritative, such as a central bank or a securities exchange, or known for expertise in the subject? Is it subject to regulatory oversight?
- **Market acceptance.** Do others use the information for the same purpose?
- **How the information was developed.** Is it an observed fact, such as a closing price on an exchange, or the output of a model whose assumptions require judgment?

The last factor matters most for prices. A pricing service that reports the closing price of a heavily traded stock is passing on an observed fact. The same service may value a corporate bond that rarely trades with a model built on prices of similar bonds and its own assumptions. For that bond, the auditor needs to understand the service's method and inputs, and may compare the price with a second source, before relying on it.

**Example:** To evaluate Bear Co.'s inventory reserve, the auditor considers two outlooks on demand for Bear's main product. One is published by a government statistics agency. The other was commissioned and paid for by Bear's management, which reviewed a draft before it was final. The government data needs much less evaluation; the commissioned report could reflect what management wanted to hear.

<MultipleChoice id="MCQ-AUD-00468">

Panda Industries' auditor is evaluating Panda's estimate of the net realizable value of its specialty steel inventory. Four external sources of steel price data are available. Which of the following sources would require the most additional evaluation before the auditor relies on it?

- Futures prices published by a regulated commodities exchange
  > Prices from a regulated exchange are observed, widely used, and outside Panda's influence, so they need little evaluation.
- [o] A market study that Panda commissioned and reviewed in draft
  > A source the entity can influence is less independent. Panda commissioned the study and saw it before it was final, so the auditor evaluates its methods and conclusions before relying on it.
- Producer price indexes published by a government statistics agency
  > A government statistics agency is an authoritative source, independent of Panda, whose data are widely used.
- Price data from a trade publication used across the steel industry
  > Information that others in the industry use for the same purpose has general market acceptance, and nothing suggests Panda can shape it.

Information from outside the entity varies in reliability. The auditor considers the source's independence from the entity, including whether the entity could influence it; its authority, competence, and regulatory oversight; whether others use the information for the same purpose; and how the information was developed. A study that Panda commissioned and reviewed in draft could reflect management's preferences, so it needs the most evaluation, such as understanding its methods and comparing its conclusions with independent data. Exchange prices, government indexes, and a widely used trade publication are outside Panda's influence.

```drawing
id: FIG-AUD-00851
# Which source could Panda influence?
text: Out of Panda's reach: Exchange prices; Government indexes; The trade publication. Within its reach: The study that it paid for and read in draft.
buckets
- Out of Panda's reach
  - Exchange prices
  - Government indexes
  - The trade publication
- __Within its reach__
  - The study that it paid for and read in draft
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00469">

Polar Inc. uses a pricing service to value exchange-listed shares and rarely traded corporate bonds. The service prices the bonds with a model based on similar bonds and its own assumptions. Which of the following procedures is most important before the auditor relies on the bond price?

- Agreeing the bond price to the pricing service's published report
  > Agreeing the price to the service's report shows that Polar used the service's figure, not whether the figure is reliable.
- Recomputing the bonds' fair value by multiplying the price by the units held
  > Recomputation tests the arithmetic of the valuation and takes the price as given.
- Relying on the bond price because the share price from the service was reliable
  > The share price is an observed exchange price, while the bond price is the output of a model. Reliability for one does not carry over to the other.
- [o] Understanding the service's model and inputs for the bonds
  > When an external source provides a model's output rather than an observed price, the auditor needs to understand the method and inputs before relying on it, and may compare the price with a second source.

How an external source develops information affects its reliability. The listed share price is an observed fact from an exchange, so the auditor can rely on it with little evaluation. The bond price is the output of the service's model, built on similar bonds and the service's own assumptions, so the auditor needs to understand the method and inputs, and may compare the price with a second source, before relying on it. Agreeing the price to the service's report or recomputing the fair value would show only that Polar used the price correctly.

```drawing
id: FIG-AUD-00852
# One service, and two kinds of price
text: The pricing service: Share price: Seen on an exchange; Bond price: Worked out by a model.
tree
- The pricing service
  - Share price ;; Seen on an exchange
  - __Bond price__ ;; Worked out by a model
```

</MultipleChoice>

---

## Procedures to Validate Reliability {/* #procedures-to-validate-reliability */}

### Agreeing Information to Original Sources {/* #agreeing-information-to-original-sources */}

<Picture name="exception-list" />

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
id: FIG-AUD-00167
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

Grizzly Inc. gives the auditor a report of all manual journal entries. Some manual entries are posted through a spreadsheet upload tool, which the system tags as "Interface" rather than "Manual." Which of the following procedures would most likely reveal whether the report left out relevant entries?

- Agree a sample of the listed entries to their supporting documentation
  > Vouching listed entries tests whether they are supported. An entry the report left out never appears on it, so it cannot be selected.
- [o] Review the report's filters to see which entry sources it captured
  > Examining the query logic shows whether the report selected only entries tagged "Manual" and so excluded manual entries uploaded through the spreadsheet tool.
- Recompute the report's column totals and its footings for each month
  > Footing the report tests its arithmetic. It says nothing about entries that were never included.
- Ask the IT staff member who ran the report whether it is complete
  > Inquiry of the person who ran the report is weak evidence and would not reveal a filter problem that person did not notice.

When data come from a query or report, the auditor validates the criteria that produced them: reviewing the query logic, testing boundary conditions such as date ranges and account codes, reperforming the extraction, and looking for filters that could exclude relevant items. Here the risk is a filter on entry source that treats uploaded manual entries as automated. Manual entries posted outside routine processing carry a high risk of management override, so a report that misses them would undermine the journal entry testing.

```drawing
id: FIG-AUD-00853
# The tag decides what the report shows
text: Manual entries: Typed in: Tagged "Manual": in the report; Uploaded: Tagged "Interface": left out.
tree
- Manual entries
  - Typed in ;; Tagged "Manual": in the report
  - Uploaded ;; Tagged "Interface": __=yellow left out__
```

</MultipleChoice>

### Reconciling to Control Totals {/* #reconciling-to-control-totals */}

<Picture name="lost-invoice" />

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

```drawing
id: FIG-AUD-00854
# The dollars agree, but four records are gone
text: A table. Dollar total, System: $41,250,000; Extract: $41,250,000. Records, System: 19,000; Extract: 18,996.
table | System | Extract
- Dollar total | $41,250,000 | $41,250,000
- Records | 19,000 | __=yellow 18,996__
```

</MultipleChoice>

#### Hash Totals {/* #hash-totals */}

Dollar totals and record counts can both agree while individual records have been changed. If someone alters the vendor number on a payment, redirecting it to a different vendor, the extract still has the same number of records and the same dollar total. A **hash total** catches changes like this. It is the sum of a field that has no meaning as a total, such as vendor numbers, customer numbers, or invoice numbers, computed both on the source data and on the extract. The sum itself means nothing, but if any value in the field changes, is dropped, or is added, the two hash totals no longer agree, unless several changes happen to offset each other exactly.

Three payments are enough to show it. Someone changes the vendor number on the first one from 218 to 281:

```drawing
id: FIG-AUD-00168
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

<Picture name="calculator-tape" />

Auditors use hash totals the same way the entity's own batch controls use them: as a quick check that a file arrived intact. A difference tells the auditor that the data changed somewhere between the system and the extract, and the auditor finds out why before relying on it.

**Example:** The auditor extracts Bear Co.'s 6,200 vendor payments for a duplicate payment test. The record count and the \$18.4 million total agree to the payables system. But the sum of the vendor numbers in the extract is 41,773,905, while the same sum computed from the payables system is 41,780,221. At least one payment's vendor number differs between the two, so the auditor compares the files record by record to find it.

<MultipleChoice id="MCQ-AUD-00472">

To validate an extract of Grizzly Inc.'s 12,500 sales invoices for a revenue analytic, the auditor wants a control total that would reveal whether any invoice in the extract carries a different customer number than it does in Grizzly's billing system. Which of the following control totals would best serve this purpose?

- [o] The sum of the invoices' customer numbers
  > A hash total of customer numbers changes whenever any customer number changes, so comparing it between the system and the extract reveals an altered field that other totals miss.
- The number of invoice records in the extract
  > A record count changes only when records are dropped or added. A changed customer number leaves the count the same.
- The sum of the invoice amounts in the extract
  > A dollar total changes only when amounts change. Moving an invoice to a different customer leaves the total the same.
- The number of distinct customers in the extract
  > A count of customers would miss a change from one existing customer number to another, because the same customers would still appear.

A record count detects records that were dropped or added, and a dollar total detects changes in amounts, but neither changes when a non-amount field such as the customer number is altered. A hash total, the sum of a field that has no meaning as a total, changes when any value in the field changes. Computing it in the billing system and on the extract and comparing the two shows whether any customer number differs. A count of distinct customers would miss a change from one existing customer to another.

```drawing
id: FIG-AUD-00855
# Change one customer number, and only one total moves
text: A table. Number of records: The same. Sum of the amounts: The same. Number of customers: Maybe the same. Sum of customer numbers: Different.
table Control total | After the change
- Number of records | The same
- Sum of the amounts | The same
- Number of customers | Maybe the same
- Sum of customer numbers | __Different__
```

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

Sloth Security's auditor obtains an extract of the year's prenumbered invoices, whose total agrees to the general ledger. The auditor is concerned that some invoices are missing from both the extract and the ledger. Which of the following procedures would best address this concern?

- Agreeing a sample of invoices in the extract to shipping documents and contracts
  > This tests the accuracy and occurrence of invoices that are in the extract. An invoice missing from the extract can never be selected.
- [o] Scanning the invoice numbers in the extract for gaps and duplicates
  > Prenumbered documents make omissions visible. A gap in the sequence points to an invoice that is missing, voided, or deleted, and the auditor investigates each one.
- Reperforming the footing of the extract and agreeing it to the ledger again
  > The totals already agree. When the same invoices are missing from both the extract and the ledger, the totals still agree, so repeating the comparison adds nothing.
- Sorting the extract for invoices with unusual amounts, dates, or customers
  > Looking for outliers can find suspicious recorded items, but it cannot reveal invoices that are not in the extract at all.

Agreeing an extract's total to the general ledger shows that the extraction did not drop or add records relative to the ledger. It cannot show that the ledger itself is complete. Finer completeness tests look for items missing from both: sequence gap analysis of prenumbered documents, record counts compared with the source system's log, and cross-referencing to an independent population such as shipping records.

```drawing
id: FIG-AUD-00856
# A gap in the numbers shows what both files lack
text: A row of prenumbered invoices, in order, with one number missing. The gap shows that an invoice is in neither the extract nor the ledger.
svg h=162
<rect x="0" y="6" width="96" height="96" fill="var(--line)" /><path d="M96 54H140" stroke="var(--line)" stroke-width="5" /><rect x="140" y="6" width="96" height="96" fill="var(--line)" /><path d="M236 54H280" stroke="var(--line)" stroke-width="5" /><rect x="280" y="6" width="96" height="96" fill="var(--line)" /><path d="M376 54H420" stroke="var(--line)" stroke-width="5" /><rect x="420" y="6" width="96" height="96" fill="var(--line)" /><path d="M516 54H560" stroke="var(--line)" stroke-width="5" /><rect x="560" y="6" width="96" height="96" fill="var(--line)" /><path d="M656 54H700" stroke="var(--line)" stroke-width="5" /><rect x="700" y="6" width="96" height="96" fill="var(--line)" /><path d="M796 54H840" stroke="var(--line)" stroke-width="5" /><rect x="840" y="6" width="96" height="96" fill="var(--line)" /><path d="M936 54H980" stroke="var(--green)" stroke-width="5" /><rect x="982" y="8" width="92" height="92" fill="none" stroke="var(--green)" stroke-width="4" stroke-dasharray="10 9" /><path d="M1076 54H1120" stroke="var(--green)" stroke-width="5" /><rect x="1120" y="6" width="96" height="96" fill="var(--line)" /><path d="M1216 54H1260" stroke="var(--line)" stroke-width="5" /><rect x="1260" y="6" width="96" height="96" fill="var(--line)" /><path d="M1356 54H1400" stroke="var(--line)" stroke-width="5" /><rect x="1400" y="6" width="96" height="96" fill="var(--line)" /><path d="M1496 54H1540" stroke="var(--line)" stroke-width="5" /><rect x="1540" y="6" width="96" height="96" fill="var(--line)" /><text x="1028" y="148" text-anchor="middle" style="fill:var(--green)">Missing</text>
small The extract still agrees with the ledger, which lacks the same invoice.
[phone]
svg h=112
<rect x="0" y="6" width="46" height="46" fill="var(--line)" /><path d="M46 29H63" stroke="var(--line)" stroke-width="5" /><rect x="63" y="6" width="46" height="46" fill="var(--line)" /><path d="M109 29H126" stroke="var(--line)" stroke-width="5" /><rect x="126" y="6" width="46" height="46" fill="var(--line)" /><path d="M172 29H189" stroke="var(--line)" stroke-width="5" /><rect x="189" y="6" width="46" height="46" fill="var(--line)" /><path d="M235 29H252" stroke="var(--line)" stroke-width="5" /><rect x="252" y="6" width="46" height="46" fill="var(--line)" /><path d="M298 29H315" stroke="var(--line)" stroke-width="5" /><rect x="315" y="6" width="46" height="46" fill="var(--line)" /><path d="M361 29H378" stroke="var(--line)" stroke-width="5" /><rect x="378" y="6" width="46" height="46" fill="var(--line)" /><path d="M424 29H441" stroke="var(--green)" stroke-width="5" /><rect x="443" y="8" width="42" height="42" fill="none" stroke="var(--green)" stroke-width="4" stroke-dasharray="10 9" /><path d="M487 29H504" stroke="var(--green)" stroke-width="5" /><rect x="504" y="6" width="46" height="46" fill="var(--line)" /><path d="M550 29H567" stroke="var(--line)" stroke-width="5" /><rect x="567" y="6" width="46" height="46" fill="var(--line)" /><path d="M613 29H630" stroke="var(--line)" stroke-width="5" /><rect x="630" y="6" width="46" height="46" fill="var(--line)" /><path d="M676 29H693" stroke="var(--line)" stroke-width="5" /><rect x="693" y="6" width="46" height="46" fill="var(--line)" /><text x="464" y="98" text-anchor="middle" style="fill:var(--green)">Missing</text>
small The extract still agrees with the ledger, which lacks the same invoice.
```

</MultipleChoice>

### Spreadsheets and Other User-Developed Tools {/* #spreadsheets-and-other-user-developed-tools */}

<Picture name="exhibits" />

Many schedules the auditor receives are built in spreadsheets: an allowance calculation, a lease schedule, a bonus accrual. Spreadsheets are flexible, and that is the problem. Unlike a system module, a spreadsheet rarely has controls over who can change it or testing of its changes, and its errors are hard to see. The common ones are:

- **Hard-coded values**, where someone types a number over a formula, so the cell no longer updates when its inputs change
- **Formula errors**, such as a sum whose range stops short of the last rows, or a reference to the wrong cell
- **Stale inputs**, such as rates or balances pasted in from an earlier period or an earlier version of the file
- **Broken or outdated links** to other files

So the auditor does not rely on a spreadsheet's output just because its total agrees to the ledger, since the ledger entry may have been made from the spreadsheet. The auditor agrees the inputs to their sources, tests the key formulas or recomputes the result independently, and looks for typed-in values in cells that should hold formulas. Who prepared and reviewed the spreadsheet, and whether management controls changes to it, tell the auditor how much of this testing to do.

**Example:** Kodiak Corp.'s bonus accrual spreadsheet shows a total of \$840,000, the amount recorded. The auditor finds that the total cell holds a typed-in number rather than a formula. Summing the individual bonuses gives \$910,000, so the accrual is understated by \$70,000.

```drawing
id: FIG-AUD-00169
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

Cub Entertainment calculates its allowance for credit losses in a spreadsheet that applies a loss rate to each aging category. The spreadsheet's \$420,000 total agrees with the allowance recorded in the general ledger, and its aging totals agree with the receivables subledger. Which of the following procedures would provide the best evidence that the spreadsheet's calculation is correct?

- Agreeing the spreadsheet's \$420,000 total to the general ledger again
  > The ledger entry was made from the spreadsheet, so agreement shows only that the spreadsheet's figure was recorded, not that it was computed correctly.
- Obtaining the controller's representation that the spreadsheet is accurate
  > A representation adds management's word, not evidence about the formulas or the values in the spreadsheet.
- [o] Recomputing the allowance and checking for typed-in values
  > Recomputing the allowance from the tested aging totals and loss rates, and looking for numbers typed over formulas, tests the calculation itself.
- Agreeing the loss rates in the spreadsheet to those used in the prior year
  > Consistency with last year says nothing about whether this year's formulas compute correctly, and the rates themselves may need updating for current conditions.

Spreadsheets rarely have the change and access controls of a system module, and their errors, such as typed-in values over formulas, sum ranges that miss rows, and stale inputs, are hard to see. A spreadsheet total that agrees to the ledger proves little, because the ledger entry was made from the spreadsheet. The auditor agrees the inputs to their sources, recomputes the result or tests the key formulas, and looks for typed-in values in cells that should hold formulas. A representation or a comparison with last year's rates does not test the calculation.

```drawing
id: FIG-AUD-00857
# The ledger only copies the spreadsheet's total
text: A timeline. Aging and loss rates. Spreadsheet: $420,000. General ledger: $420,000. A period: Recompute this step. A period: Only a copy.
timeline 0..2 pad=60
- 0 w=420 Aging and loss rates
- 1 w=420 Spreadsheet ;; $420,000
- 2 w=420 General ledger ;; $420,000
- span green 0..1 Recompute this step
- span gray 1..2 Only a copy
```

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

<Picture name="servers" />

**Example:** Sloth Security generates monthly invoices from a custom billing system. The auditor finds that billing access is limited to authorized clerks, every system change is tested and approved, and the IT manager reviews nightly batch logs each morning. Effective ITGCs give the auditor more confidence in billing data drawn from the system.

If ITGCs are **deficient**, the auditor cannot rely on the affected data to the same degree. The options are to test the data more extensively, obtain it from another source, or rely less on data-dependent procedures and do more of other substantive work.

<MultipleChoice id="MCQ-AUD-00475">

The auditor of Sloth Security planned to use invoice data from Sloth's billing system in a substantive analytical procedure for revenue. Testing of IT general controls shows that programmers can change the billing program in production without testing or approval, and that several did so during the year. Which of the following responses is most appropriate?

- Use the data as planned, since the extract's total agrees to the ledger
  > The ledger is fed by the same billing system, so agreement between the two cannot show that the program changes left the data intact.
- Use the data as planned, and report the deficiency to those charged with governance
  > The deficiency may need to be communicated, but reporting it does not fix the reliability problem. The auditor cannot rely on the data to the same degree.
- [o] Test the billing data more directly, such as agreeing more invoices to contracts
  > With deficient change controls, the auditor tests the data more extensively, obtains it from another source, or relies less on procedures that depend on the data.
- Express a qualified opinion, since the billing data cannot be relied on
  > A deficiency in IT general controls is not a scope limitation. The auditor can still obtain sufficient evidence through other procedures.

The reliability of system-generated data depends on the IT general controls over the system that produces it. Uncontrolled program changes mean the billing logic could have been altered in ways that corrupt the data, so the auditor cannot rely on it as planned. The auditor responds by testing the data more extensively (for example, agreeing more invoices to contracts and shipping evidence), obtaining it from another source, or shifting to substantive procedures that do not depend on the data. The deficiency is also evaluated for communication, but that does not replace the extra testing.

```drawing
id: FIG-AUD-00858
# When the program is open to change, test what comes out
text: Questions in order. Do the controls over the billing program work? (Programmers changed it without approval). If yes: Use the data as planned. Can the data be tested directly? If yes: Test more of the data. At the end: Use evidence from another source.
fork
- Do the controls over the billing program work? ;; Programmers changed it without approval | Yes > Use the data as planned
- Can the data be tested directly? | Yes > __Test more of the data__
- (end) Use evidence from another source
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00476">

A nightly batch interface from Bear Co.'s point-of-sale system to the general ledger sometimes stops partway through, and no one reviews the batch logs. Access to both systems is limited to authorized staff. In which area of IT general controls is this a deficiency?

- Access controls
  > Access controls limit who can create, change, or delete data. Access here is limited to authorized staff, and the problem is not who can reach the data.
- [o] IT operations
  > IT operations controls make sure batch jobs, interfaces, and backups run completely and correctly. An interface that can fail partway through with no one checking leaves the ledger incomplete.
- Program change management
  > Change management keeps program changes from corrupting data or altering processing logic. Nothing suggests the interface program was changed.
- Program development
  > Program development controls make sure new applications are tested before they go live. The interface is in routine use, and the failure is in how its runs are monitored.

The reliability of electronic data depends on the IT general controls over the systems that produce it. Access controls limit who can change data, program change management protects processing logic, program development covers new applications, and IT operations make sure scheduled jobs and interfaces run completely and correctly. An interface that can fail without anyone noticing is an IT operations deficiency that threatens the completeness of sales in the ledger, so the auditor tests the sales data more extensively or obtains it from another source.

```drawing
id: FIG-AUD-00859
# Some sales never reach the ledger, and no one knows
text: A timeline. Point of sale: All of the sales. Nightly batch: Stops partway. General ledger: Some of the sales. Seeing that jobs run to the end is the task of IT operations.
timeline 0..2 pad=60
- 0 w=420 Point of sale ;; All of the sales
- 1 w=420 Nightly batch ;; __=yellow Stops partway__
- 2 w=420 General ledger ;; Some of the sales
small Seeing that jobs run to the end is the task of IT operations.
```

</MultipleChoice>

---

## Information Generated Using Technology and AI {/* #information-generated-using-technology-and-ai */}

<Picture name="ai-black-box" />

Entities increasingly use artificial intelligence, robotic process automation, and machine learning to produce analyses, schedules, reconciliations, and estimates. Although the output often looks polished and authoritative, it is still management-produced information whose reliability depends on the same four attributes as any other data (completeness, accuracy, authenticity, and susceptibility to management bias), plus the added risk that a model's inner workings can act as a black box. Before relying on an AI-generated schedule or report, the auditor verifies the source data and tests the output against underlying documents and independent expectations.

| Factor | Auditor's Consideration |
|---|---|
| **Inputs** | Are the data fed into the tool complete and accurate? |
| **Model or logic** | How was the model designed, trained, and validated? Can its logic be explained? |
| **Automated workflows** | Are there controls over the workflow, its exceptions, and manual overrides? |
| **Bias and error** | Could the tool systematically over- or understate values, or produce plausible but fabricated results? Has the entity checked it against known outcomes? |
| **Opacity** | If the auditor cannot understand or test the logic (a "black box"), the output is less reliable |

**Example:** Cub Entertainment uses an AI-based tool to estimate its allowance for expected credit losses. The auditor cannot accept the tool's output at face value. The auditor tests the input data (historical losses and current receivables), obtains an understanding of the model and how it was validated, compares the output to an independent expectation, and considers whether management could have adjusted the model's parameters to reach a desired answer.

<Picture name="robot-reader" />

Typical procedures for technology-generated information are:

1. **Understand the technology**: obtain a description of the system, model, or tool
2. **Validate the inputs**: apply the same reliability procedures as for any other data
3. **Test the processing**: where possible, recalculate or reperform what the tool does
4. **Assess controls**: evaluate ITGCs and application controls over the tool, including access, change management, and monitoring
5. **Compare outputs**: agree the output to independent expectations or other sources
6. **Involve specialists**: for complex models, consider an IT audit specialist or data scientist

<MultipleChoice id="MCQ-AUD-00477">

Panda Industries estimates its reserve for obsolete inventory with a vendor's machine learning tool. The auditor found the input data complete and accurate but cannot reperform the output, and the vendor will not disclose how its model works. How should the auditor regard the estimate?

- As reliable, because the data fed into the tool were tested and found reliable
  > Reliable inputs are necessary but not enough. If the auditor cannot understand or test what the tool does with them, the output is still less reliable.
- As reliable, because the tool was developed by an outside software vendor
  > The vendor wrote the software, but the estimate is Panda's, produced by Panda's use of the tool. It is management-produced information, not evidence from an independent source.
- [o] As less reliable, and seek other evidence, such as an independent expectation
  > When the auditor cannot understand or test the logic of a "black box," its output is less reliable. The auditor compares the estimate with an independent expectation or obtains evidence another way.
- As unusable, and disclaim an opinion, because the inventory cannot be audited
  > Opacity limits reliance on the tool, not the audit. The auditor can still develop its own expectation or test the reserve directly, so a scope limitation does not follow.

Information produced with technology is only as reliable as its inputs, its logic, and the controls over it. If the auditor cannot understand or test the model's logic, the output is less reliable, however good the inputs. The typical procedures are to understand the technology, validate the inputs, test the processing, assess the controls, and compare the output with independent expectations, involving specialists for complex models. Because the processing cannot be tested here, the auditor relies on other evidence, such as its own expectation of obsolete inventory built from the tested data.

```drawing
id: FIG-AUD-00860
# Good inputs do not vouch for a closed box
text: A table. Data going in: Yes: complete and accurate. The model: No: the vendor will not say. The estimate: Only against its own expectation.
table Part | Can the auditor test it?
- Data going in | Yes: complete and accurate
- The model | __=yellow No: the vendor will not say__
- The estimate | Only against __its own expectation__
[phone]
table Part | Can it be tested?
- Data going in | Yes
- The model | __=yellow No__
- The estimate | Against __another one__
```

</MultipleChoice>

### Applying the Four Attributes to an AI-Generated Schedule {/* #applying-the-four-attributes-to-an-ai-generated-schedule */}

<Picture name="ai-schedule-magnifier" />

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
id: FIG-AUD-00170
# Where can Polar's lease schedule go wrong?
text: The route of the lease schedule. From the 240 signed contracts, some may never reach the tool, a completeness risk. The AI tool may misread or invent a term, an accuracy risk. Management may edit the output or steer it, a risk of authenticity and bias. The auditor gets the schedule at the end of the route.
slide: aud/7.4/auth
svg h=452
<trail y="230" stops="200, 627, 1053, 1480" />
<picture name="contract" x="200" y="170" width="170" height="170" /><text x="200" y="318" text-anchor="middle" font-weight="500">240 contracts</text><text x="200" y="368" text-anchor="middle">Is one missing?</text><text x="200" y="418" text-anchor="middle" class="ax">Completeness</text>
<picture name="robot" x="627" y="170" width="170" height="170" /><text x="627" y="318" text-anchor="middle" font-weight="500">AI tool</text><text x="627" y="368" text-anchor="middle">Is a term wrong?</text><text x="627" y="418" text-anchor="middle" class="ax">Accuracy</text>
<picture name="boss" x="1053" y="170" width="170" height="170" /><text x="1053" y="318" text-anchor="middle" font-weight="500">Management</text><text x="1053" y="368" text-anchor="middle">Was it changed?</text><text x="1053" y="418" text-anchor="middle" class="ax">Authenticity, bias</text>
<picture name="audit" x="1480" y="170" width="170" height="170" /><text x="1480" y="318" text-anchor="middle" font-weight="500">The auditor</text><text x="1480" y="368" text-anchor="middle">Gets the schedule</text>
[phone]
list numbers
- 240 contracts: is one missing? ;; Completeness
- AI tool: is a term wrong? ;; Accuracy
- Management: was it changed? ;; Authenticity, bias
- The auditor gets the schedule
```

<Picture name="waiting-contracts" />

If the auditor tests the controls over the tool and finds them effective, the auditor can test fewer contracts directly. If the auditor cannot get comfortable, for example because the tool's output cannot be explained or agreed to the contracts, the auditor does not rely on the schedule and instead obtains the evidence another way, such as testing the leases directly from the contracts.

The same thinking applies to the audit team's own tools: evidence produced by the firm's software, including AI tools the firm has approved, is only as reliable as the data it used and the team's understanding of how it works. The team checks a tool's output against source documents before relying on it, just as it would review a staff member's work.

<MultipleChoice id="MCQ-AUD-00478">

Cub Entertainment uses a generative AI tool to read its customer contracts and produce a schedule of contract terms that management uses to measure revenue. The auditor obtains the schedule directly from the tool's run log and compares it with the schedule management gave the audit team. Which of the following attributes of reliability does this procedure mainly address?

- Accuracy
  > Accuracy asks whether the terms match the contracts. The auditor tests it by agreeing a sample of extracted terms to the signed contracts, which this comparison does not do.
- Completeness
  > Completeness asks whether every contract was processed. The auditor tests it by agreeing the number of contracts processed to the contract repository and the tool's error log.
- [o] Authenticity
  > Comparing management's copy with the output taken straight from the tool shows whether anyone changed the schedule after the tool produced it, that is, whether the data are what they claim to be.
- Susceptibility to management bias
  > Bias concerns how management shaped the output through prompts, settings, and overrides. The auditor addresses it by reading the prompts and settings and reviewing the overrides.

Each attribute calls for its own procedure. For an AI-generated schedule, the auditor agrees a sample of terms to the contracts (accuracy), reconciles the contracts processed to the repository (completeness), compares the schedule received with the tool's own output and checks that the tool read executed contracts (authenticity), and reviews the prompts, settings, and overrides (susceptibility to management bias).

```drawing
id: FIG-AUD-00861
# Each comparison answers its own question
text: A table. The signed contracts: Accuracy. The number of contracts: Completeness. The tool's own run log: Authenticity. The prompts and overrides: Management bias.
table Compare the schedule with | To test
- The signed contracts | Accuracy
- The number of contracts | Completeness
- The tool's own run log | __Authenticity__
- The prompts and overrides | Management bias
[phone]
table Compare with | To test
- The contracts | Accuracy
- Their number | Completeness
- The run log | __Authenticity__
- The overrides | Bias
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00479">

The audit team for Polar Inc. uses an AI tool that its own firm has approved to read Polar's 240 lease contracts and list each lease's term and monthly payment. The team will use the list to recalculate Polar's lease liability. Which of the following statements about the tool's output is correct?

- It needs no testing, because the firm approved the tool before the audit began
  > Approval at the firm level shows the tool is acceptable to use, not that its output on Polar's contracts is right. The team still checks the output before relying on it.
- It is evidence independent of Polar, because the tool belongs to the audit firm
  > The tool is the firm's, but the data come from Polar's contracts, and the output is only as reliable as those data and the tool's processing of them.
- It removes the need to understand how the tool works, because it reads every contract
  > Reading every contract does not make every reading correct. The team must understand how the tool works and check what it produced.
- [o] It is checked against the signed contracts before the team relies on it
  > Evidence produced by the firm's own software is only as reliable as the data it used and the team's understanding of how it works, so the team checks the output against source documents.

The same reliability thinking applies to the audit team's own tools. Evidence produced by the firm's software, including AI tools the firm has approved, is only as reliable as the data it used and the team's understanding of how it works. So the team checks the extracted terms against the signed contracts before using them, just as it would review a staff member's work.

```drawing
id: FIG-AUD-00862
# An approved tool can still misread a lease
text: A timeline. 240 contracts: Signed. The firm's AI tool: Reads them. List of terms: Check it here. Lease liability: Recalculated.
timeline 0..3 pad=60
- 0 w=300 240 contracts ;; Signed
- 1 w=300 The firm's AI tool ;; Reads them
- 2 w=300 List of terms ;; __Check it here__
- 3 w=300 Lease liability ;; Recalculated
```

</MultipleChoice>

### Reconciliations Produced by Automation {/* #reconciliations-produced-by-automation */}

Many entities now reconcile accounts with software that matches items between two sources, such as the bank statement and the cash ledger, or the payables subledger and the general ledger, and reports only what it cannot match. The output looks clean, but two features need attention.

<Picture name="same-card" />

First, **matching rules** decide what counts as a match. A tool set to treat items as matched when their amounts differ by less than a tolerance, or to write off unmatched differences below a threshold, can hide many small differences that add up to a large one. The auditor reads the rules and tolerances, asks who can change them, and obtains the total of the differences the tool cleared or wrote off.

Second, a reconciliation is only as good as the two **balances** it starts from. The auditor agrees each balance to a reliable source, such as a bank statement or confirmation the auditor obtains directly, rather than to figures someone typed into the reconciliation. It then examines the reconciling items that remain, paying attention to large or old items and to items that never seem to clear.

**Example:** Cub Entertainment's tool reconciles about 40,000 card sales a month between its card processor's reports and its sales ledger, treating differences under \$25 as matched. The auditor finds 3,800 such differences in December alone, totaling \$61,000, all in the same direction: the ledger shows more sales than the processor settled. A pattern like that calls for investigation, not automatic matching.

<MultipleChoice id="MCQ-AUD-00480">

Grizzly Inc. reconciles its cash ledger to its bank statements with software that marks a ledger item and a bank item as matched when their amounts differ by less than \$100, and writes the difference off to miscellaneous expense. The year-end reconciliation shows no unmatched items. Which of the following procedures would best address the risk that this setting creates?

- Agreeing the reconciled book balance to the general ledger cash account
  > The book balance is one side of the reconciliation. Agreeing it to the ledger says nothing about the differences the tolerance cleared.
- Reperforming the year-end reconciliation with the same software settings
  > Running the tool again with the same rules produces the same result. It does not test whether the rules hide differences.
- Asking the treasurer whether the tool ever cleared a large difference
  > No single write-off can exceed \$100. The risk is in the total and pattern of many small write-offs, which inquiry does not measure.
- [o] Totaling the differences the tool wrote off during the year
  > A tolerance can hide many small differences that add up to a large amount or a pattern. The auditor obtains their total, reviews the matching rules, and investigates any pattern.

Matching rules decide what an automated reconciliation treats as reconciled. A tolerance that matches items differing by less than \$100 and writes off the difference can hide many small differences that add up to a material amount, or a pattern such as a steady leak of cash. The auditor reads the rules and tolerances, asks who can change them, and obtains the total of the differences written off, investigating any pattern. Rerunning the tool with the same settings or agreeing one side of the reconciliation would not reveal what the tolerance cleared.

```drawing
id: FIG-AUD-00863
# Each one is small, and no one adds them up
text: Many small bars, each under a dashed line at $100: the differences that the software wrote off. Beside them, one large block for their total.
svg h=244
<rect x="0" y="128" width="36" height="52" fill="var(--line)" /><rect x="56" y="110" width="36" height="70" fill="var(--line)" /><rect x="112" y="142" width="36" height="38" fill="var(--line)" /><rect x="168" y="119" width="36" height="61" fill="var(--line)" /><rect x="224" y="105" width="36" height="75" fill="var(--line)" /><rect x="280" y="136" width="36" height="44" fill="var(--line)" /><rect x="336" y="114" width="36" height="66" fill="var(--line)" /><rect x="392" y="123" width="36" height="57" fill="var(--line)" /><rect x="448" y="108" width="36" height="72" fill="var(--line)" /><rect x="504" y="131" width="36" height="49" fill="var(--line)" /><rect x="560" y="117" width="36" height="63" fill="var(--line)" /><rect x="616" y="102" width="36" height="78" fill="var(--line)" /><rect x="672" y="139" width="36" height="41" fill="var(--line)" /><rect x="728" y="112" width="36" height="68" fill="var(--line)" /><rect x="784" y="125" width="36" height="55" fill="var(--line)" /><rect x="840" y="106" width="36" height="74" fill="var(--line)" /><rect x="896" y="133" width="36" height="47" fill="var(--line)" /><rect x="952" y="120" width="36" height="60" fill="var(--line)" /><path d="M0 88H988" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" /><text x="0" y="68">Under $100 each</text><rect x="1180" y="10" width="300" height="170" fill="var(--green)" /><path d="M0 180H1480" stroke="var(--text)" stroke-width="3" /><text x="0" y="228" class="ax">Differences written off</text><text x="1180" y="228" class="ax">Their total</text>
[phone]
svg h=244
<rect x="0" y="128" width="24" height="52" fill="var(--line)" /><rect x="36" y="110" width="24" height="70" fill="var(--line)" /><rect x="72" y="142" width="24" height="38" fill="var(--line)" /><rect x="108" y="119" width="24" height="61" fill="var(--line)" /><rect x="144" y="105" width="24" height="75" fill="var(--line)" /><rect x="180" y="136" width="24" height="44" fill="var(--line)" /><rect x="216" y="114" width="24" height="66" fill="var(--line)" /><rect x="252" y="123" width="24" height="57" fill="var(--line)" /><rect x="288" y="108" width="24" height="72" fill="var(--line)" /><rect x="324" y="131" width="24" height="49" fill="var(--line)" /><rect x="360" y="117" width="24" height="63" fill="var(--line)" /><rect x="396" y="102" width="24" height="78" fill="var(--line)" /><path d="M0 88H420" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" /><text x="0" y="68">Under $100 each</text><rect x="520" y="10" width="240" height="170" fill="var(--green)" /><path d="M0 180H760" stroke="var(--text)" stroke-width="3" /><text x="0" y="228" class="ax">Differences written off</text><text x="520" y="228" class="ax">Their total</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00481">

In Bear Co.'s automated year-end bank reconciliation, the book balance agrees with the general ledger, and Bear's treasury staff entered the bank balance. Which of the following procedures would provide the best evidence about the bank balance used in the reconciliation?

- Agreeing it to the copy of the December bank statement in Bear's files
  > A statement that passes through Bear's hands could have been altered. The auditor obtains bank evidence directly.
- [o] Agreeing it to bank evidence the auditor obtains directly
  > A reconciliation is only as good as the balances it starts from. A confirmation or statement the auditor receives directly from the bank is evidence Bear's staff could not change.
- Recomputing the reconciliation and agreeing the book balance to the ledger
  > Recomputation checks the arithmetic and takes the bank balance as given, and the book balance is the other side of the reconciliation.
- Tracing the deposits in transit to the January bank statement
  > This tests one reconciling item, which the auditor also does, but it gives no evidence about the bank balance itself.

A reconciliation is only as good as the two balances it starts from. The book balance agrees with the general ledger, but Bear's treasury staff typed in the bank balance, so the auditor agrees it to evidence from the bank that does not pass through Bear's hands, such as a confirmation or a statement the auditor obtains directly. A copy from Bear's files could have been altered, recomputing the arithmetic takes the balance as given, and tracing deposits in transit tests a reconciling item. The auditor also tests the reconciling items and checks the arithmetic.

```drawing
id: FIG-AUD-00864
# Only one balance has not been in Bear's hands
text: The path of three bank balances. The one that the treasury staff entered and the statement copy in Bear's files pass through Bear. The bank's confirmation comes straight to the auditor.
svg h=280
<text x="540" y="36" class="ax" text-anchor="start">Bank</text><text x="1110" y="36" class="ax" text-anchor="middle">Bear</text><text x="1680" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="100">Treasury's entry</text><path d="M560 86H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="560" cy="86" r="13" fill="var(--quiet)" /><circle cx="1110" cy="86" r="13" fill="var(--quiet)" /><circle cx="1660" cy="86" r="13" fill="var(--quiet)" /><text x="0" y="178">Copy in Bear's files</text><path d="M560 164H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="560" cy="164" r="13" fill="var(--quiet)" /><circle cx="1110" cy="164" r="13" fill="var(--quiet)" /><circle cx="1660" cy="164" r="13" fill="var(--quiet)" /><text x="0" y="256">Confirmation</text><path d="M560 242H1660" stroke="var(--green)" stroke-width="5" /><circle cx="560" cy="242" r="13" fill="var(--green)" /><circle cx="1660" cy="242" r="13" fill="var(--green)" />
[phone]
svg h=412
<text x="0" y="36" class="ax" text-anchor="start">Bank</text><text x="380" y="36" class="ax" text-anchor="middle">Bear</text><text x="760" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="110">Treasury's entry</text><path d="M20 148H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="20" cy="148" r="13" fill="var(--quiet)" /><circle cx="380" cy="148" r="13" fill="var(--quiet)" /><circle cx="740" cy="148" r="13" fill="var(--quiet)" /><text x="0" y="228">Copy in Bear's files</text><path d="M20 266H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="20" cy="266" r="13" fill="var(--quiet)" /><circle cx="380" cy="266" r="13" fill="var(--quiet)" /><circle cx="740" cy="266" r="13" fill="var(--quiet)" /><text x="0" y="346">Confirmation</text><path d="M20 384H740" stroke="var(--green)" stroke-width="5" /><circle cx="20" cy="384" r="13" fill="var(--green)" /><circle cx="740" cy="384" r="13" fill="var(--green)" />
```

</MultipleChoice>

---

## Relationship to Audit Data Analytics {/* #relationship-to-audit-data-analytics */}

<Picture name="laptops" />

Validating data is a **prerequisite** to any audit data analytic. If the auditor skips it, even a sophisticated analysis is undermined: unreliable data can create false exceptions or hide real misstatements. When an analysis produces odd results, the auditor should also consider whether a data problem, rather than a misstatement, is the cause. The [Audit Data Analytics](./audit-data-analytics.md) chapter shows where these procedures fit in the analytics process.

:::tip

On the exam, when an answer choice validates the data **before** the analysis is run (reconciling the extract to the ledger, checking the query criteria), it is usually the better choice.

:::

<MultipleChoice id="MCQ-AUD-00482">

An analytic shows no March merchandise sales at 14 of Cub Entertainment's 60 stores, all of which were open, and unusually high March sales at the other 46. Annual sales agree with the general ledger. Which of the following should the auditor consider first?

- [o] Whether a data problem, such as miscoded store numbers, explains the result
  > Odd results from an analytic can come from the data rather than the business. Sales missing at some stores and too high at others, with the total intact, point to how sales were coded to stores.
- Whether managers at the 14 stores are concealing cash sales from Cub
  > Concealment would not make other stores' sales unusually high. The auditor rules out a data problem before treating the pattern as a sign of fraud.
- Whether March merchandise revenue is understated by the missing stores' sales
  > Total revenue agrees with the ledger, and the other stores show extra March sales, so the pattern does not by itself suggest that revenue is understated.
- Whether to propose an adjustment for the 14 stores' estimated March sales
  > Proposing an adjustment before understanding the cause would treat a possible data problem as a misstatement.

Validating data is a prerequisite to any audit data analytic, and when an analysis produces odd results, the auditor considers whether a data problem, rather than a misstatement, is the cause. Open stores with no March sales, alongside unusually high March sales elsewhere and a total that agrees with the ledger, suggest sales coded to the wrong stores or a flaw in the extraction. The auditor resolves that first and evaluates only results that survive the data check as possible misstatements.

```drawing
id: FIG-AUD-00865
# The missing sales may sit in the other stores
text: A bar. Cub's 60 stores in March: 46 (unusually high sales) and 14 (no sales). The year's total agrees with the ledger.
stack max=60 Cub's 60 stores in March
- green 46 46 ;; Unusually high sales
- (hatch) 14 14 ;; No sales
small The year's total agrees with the ledger.
```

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

```drawing
id: FIG-AUD-00866
# The extract cannot show what it lacks
text: Two lists. The vendor invoices include one for an addition that is not in the extract. Going from the extract to the invoices tests each record that is there, but never reaches the missing one.
svg h=350
<text x="0" y="38" font-weight="600">Extract of additions</text><path d="M0 58H560" stroke="var(--text)" stroke-width="3" /><text x="1120" y="38">Vendor invoices</text><path d="M1120 58H1680" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="560" height="40" fill="var(--line)" /><rect x="1120" y="78" width="560" height="40" fill="var(--line)" /><path d="M574 98H1106M1092 86L1106 98L1092 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="560" height="40" fill="var(--line)" /><rect x="1120" y="134" width="560" height="40" fill="var(--line)" /><path d="M574 154H1106M1092 142L1106 154L1092 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="560" height="40" fill="var(--line)" /><rect x="1120" y="190" width="560" height="40" fill="var(--line)" /><path d="M574 210H1106M1092 198L1106 210L1092 222" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="2" y="248" width="556" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="1120" y="246" width="560" height="40" fill="var(--green)" /><rect x="0" y="302" width="560" height="40" fill="var(--line)" /><rect x="1120" y="302" width="560" height="40" fill="var(--line)" /><path d="M574 322H1106M1092 310L1106 322L1092 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small Each arrow tests accuracy and authenticity. Nothing leads to the missing one.
[phone]
svg h=350
<text x="0" y="38" font-weight="600">Extract of additions</text><path d="M0 58H290" stroke="var(--text)" stroke-width="3" /><text x="470" y="38">Vendor invoices</text><path d="M470 58H760" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="290" height="40" fill="var(--line)" /><rect x="470" y="78" width="290" height="40" fill="var(--line)" /><path d="M304 98H456M442 86L456 98L442 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="290" height="40" fill="var(--line)" /><rect x="470" y="134" width="290" height="40" fill="var(--line)" /><path d="M304 154H456M442 142L456 154L442 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="290" height="40" fill="var(--line)" /><rect x="470" y="190" width="290" height="40" fill="var(--line)" /><path d="M304 210H456M442 198L456 210L442 222" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="2" y="248" width="286" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><rect x="470" y="246" width="290" height="40" fill="var(--green)" /><rect x="0" y="302" width="290" height="40" fill="var(--line)" /><rect x="470" y="302" width="290" height="40" fill="var(--line)" /><path d="M304 322H456M442 310L456 322L442 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small Each arrow tests accuracy and authenticity. Nothing leads to the missing one.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00484">

For journal entry testing, Kodiak Partners' IT staff extract every entry with a posting date from January 1 through December 31, Year 2. The auditor learns that Kodiak's year-end adjusting entries are posted in mid-January, Year 3, with an effective date of December 31, Year 2. Which of the following reliability problems does this filter create?

- Inaccuracy, because January postings will show the wrong amounts
  > Nothing suggests the amounts are wrong. The problem is which entries the filter includes.
- Inauthenticity, because entries posted after year-end are not genuine
  > Posting adjusting entries after year-end with a year-end effective date is a normal part of closing. The entries are genuine; they are just missing from the extract.
- [o] Incompleteness, because the year-end adjustments are left out
  > A filter on posting date stops at December 31, so it misses entries posted in January that belong to Year 2, the period-end adjustments most at risk of management override.
- Management bias, because Kodiak's staff chose the date filter
  > Nothing suggests the filter was chosen to shape the results. A routine date filter simply misses entries posted after year-end, which makes the population incomplete.

When data come from a query, the auditor validates the criteria, including boundary conditions such as date ranges. Filtering on posting date leaves out entries posted after year-end with a year-end effective date, here the year-end adjusting entries. Those period-end entries, made outside routine processing, are among the most important for journal entry testing, so the extract is incomplete for its purpose. The auditor has the extract rerun on effective date and reconciles the entries to the change in the trial balance for the year.

```drawing
id: FIG-AUD-00867
# The filter stops just before the adjusting entries
text: A timeline. Mid-January: Adjusting entries posted. A period: What the filter keeps.
timeline 0..14 pad=60
- year gray 0..12 Year 2
- 12.5 w=420 Mid-January ;; __=yellow Adjusting entries posted__
- span green 0..12 What the filter keeps
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00485">

In the first quarter, the auditor tested the vendor's machine learning tool that Polar Inc. uses to estimate its warranty reserve and found it accurate. In August, Polar's IT staff installed a new version of the model without testing or approval. Which of the following responses is most appropriate?

- Rely on the tool for the year, because the first-quarter tests found it accurate
  > The first-quarter tests show how the earlier version worked. An untested change in August means the logic that produced the year-end estimate may be different.
- Rely on the tool, because the model was developed by an outside software vendor
  > The estimate is Polar's, produced by Polar's use of the tool, and Polar installed the new version without testing it. Who wrote the software does not make the output reliable.
- Disclaim an opinion, because the estimate can no longer be audited
  > Deficient change controls limit reliance on the tool, not the audit. The auditor can test the current version or develop its own expectation.
- [o] Test the year-end output of the new version, or develop an expectation
  > With deficient change management, the auditor cannot carry the earlier tests forward. It tests the output of the version actually used at year-end, or obtains evidence another way.

The reliability of system output depends on the IT general controls over the system, and for technology tools that includes change management over models and their settings. Program change controls keep processing logic from changing without testing; here the model changed in August without testing or approval, so the first-quarter tests no longer show how the tool produced the year-end estimate. The auditor tests the new version's output, for example by recalculating it or comparing it with known outcomes, or obtains evidence another way, such as its own expectation of the reserve. The deficiency is also evaluated for communication.

```drawing
id: FIG-AUD-00868
# The tests stop where the new version starts
text: A timeline. First quarter: Tested. August: New version. Year-end: Estimate. A period: Old version. A period: Test this one.
timeline 0..12 pad=60
- 2 w=300 First quarter ;; Tested
- 7.5 w=300 August ;; New version
- 12 w=300 Year-end ;; Estimate
- span gray 0..7.5 Old version
- span green 7.5..12 Test this one
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00486">

Bear Co.'s staff may override lease terms that a generative AI tool extracts from its contracts. One manager approved all 30 overrides, 27 of which shortened the lease term and reduced the lease liability. Which attribute of reliability does this pattern mainly call into question?

- [o] Management bias
  > Overrides that consistently push the liability in one direction, approved by one person, suggest that management may be shaping the output.
- Completeness of the data
  > Completeness asks whether every contract was processed. The overrides change terms of contracts that were processed.
- Accuracy of the data
  > The auditor will agree the overridden terms to the contracts to test accuracy, but the one-directional pattern itself points to management's influence over the data.
- Authenticity of the data
  > Authenticity asks whether the data are what they claim to be, for example whether the schedule was altered after the tool produced it. These overrides are recorded and approved.

Susceptibility to management bias is the degree to which management could influence the data. For an AI-generated schedule, management writes the prompts, chooses the settings, and decides which outputs to override. Overrides that nearly all push the lease liability down, approved by one manager, are the kind of pattern the auditor looks for. The auditor agrees the overridden terms to the signed contracts and asks why the tool's readings were changed. Completeness and authenticity concern whether all contracts were processed and whether the schedule was altered after the tool produced it.

```drawing
id: FIG-AUD-00869
# Of 30 changes, 27 push the same way
text: A bar. 30 overrides: 27 (shorter lease, smaller liability) and 3 (other).
stack max=30 30 overrides
- green 27 27 ;; __Shorter lease, smaller liability__
- gray 3 3 ;; Other
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00487">

The auditor plans an analytic that compares every one of Grizzly Inc.'s purchase invoices with the related purchase order and receiving report, using extracts from three of Grizzly's systems. Which of the following steps should the auditor perform before running the analytic?

- Selecting a sample of matched invoices to vouch to supporting documents
  > Vouching matched items comes after the analytic and tests its results. It does not show that the extracts are complete and accurate.
- [o] Reconciling each extract to its source system's totals and record counts
  > Validating the data is a prerequisite to any analytic. Reconciling each extract to control totals in its source system shows whether the extraction dropped or added records.
- Asking Grizzly's purchasing manager which invoices are likely to be exceptions
  > Inquiry may help interpret the results later, but it does nothing to validate the data the analytic will use.
- Obtaining management's representation that the extracts are complete
  > A representation adds management's word, not evidence. The auditor tests the extracts itself.

Validating data is a prerequisite to any audit data analytic: unreliable data can create false exceptions or hide real misstatements. Before matching invoices, purchase orders, and receiving reports, the auditor reconciles each extract to its source system's totals and record counts and validates the query criteria used to produce it. Vouching matched items tests results after the fact, and neither an inquiry nor a representation validates the data.

```drawing
id: FIG-AUD-00870
# The match is only as good as its three extracts
text: Match all purchases: Once each extract is reconciled: Invoices; Purchase orders; Receiving reports.
tree
- Match all purchases ;; __Once each extract is reconciled__
  - Invoices
  - Purchase orders
  - Receiving reports
```

</MultipleChoice>
