---
uid: aud-financial-statement-assertions
description: "Audit assertions for the AUD CPA exam: existence, completeness, rights, valuation, cutoff, and more, with the tests for each. Free chapter with questions."
---

# Financial Statement Assertions

<Picture name="canoe-list" />

When a company hands its auditor a balance sheet, it is making claims. A line that says inventory is \$2 million claims that the goods are there, that they belong to the company, that none were left out, and that they are worth that much. These claims are the **assertions**. An auditor doesn't test "the inventory" so much as each claim about it, which is why nearly every procedure in this book has the name of an assertion beside it.

This chapter explains what assertions are and how the two sets of standards group them. It then takes them one at a time: what each claims, how it can be false, and how an auditor checks it. The last sections show which way each kind of error runs, how to tell similar assertions apart, and how to match an assertion with a procedure. AICPA auditing standards (GAAS) and PCAOB standards group these assertions slightly differently, though they cover the same risks.

---

## What an Assertion Is {/* #what-an-assertion-is */}

<Picture name="explains-books" />

**Assertions** are the representations, explicit or implicit, that management makes when it presents financial statements. A balance sheet line reading "Accounts receivable, \$4 million" asserts that the receivables exist, that all of them are included, that the entity owns them, and that they are stated at the right amount. The auditor uses assertions to decide what could go wrong and to design procedures that address each risk.

```drawing
id: FIG-AUD-00066
# One line on the balance sheet makes four claims
text: Accounts receivable of $4 million makes four claims. The receivables are real, which is existence. They are all here, which is completeness. They belong to the entity, which is rights and obligations. The amount is right, which is accuracy, valuation, and allocation.
slide: aud/1.3/who/2
tree
- Accounts receivable, $4 million
  - They are real ;; Existence
  - They are all here ;; Completeness
  - They are ours ;; Rights and // obligations
  - The amount is right ;; Accuracy, valuation, // and allocation
[phone]
table The claim | The assertion
- They are real | Existence
- They are all here | Completeness
- They are ours | Rights and obligations
- The amount is right | Accuracy, valuation, and allocation
```

Management rarely says any of this out loud, and it doesn't have to. Nobody writes "and we haven't left any receivables out" on a balance sheet, but a reader is entitled to assume it. That is why the definition includes implicit representations.

### Relevant Assertions {/* #relevant-assertions */}

Not every assertion matters for every account. An assertion is **relevant** when it has an identified risk of material misstatement: a reasonable possibility that a misstatement will occur and, if it does, a reasonable possibility that it will be material. A class of transactions, an account balance, or a disclosure with at least one relevant assertion is **significant**, and the auditor performs substantive procedures for each of its relevant assertions. [Assessing the Risk of Material Misstatement](./risk-assessment-procedures.md#financial-statement-level-and-assertion-level) covers how those risks are found.

<Picture name="watched-count" />

The auditor decides which assertions are relevant **before considering any related controls**, so the decision rests on inherent risk. A good control may lower control risk for the existence of inventory, but it does not make existence any less relevant. PCAOB standards leave controls out of the decision too.

**Example:** Bear Co. has \$900,000 in a U.S. dollar checking account and \$3,000,000 of outdoor gear in two warehouses.

- **Cash:** Existence is relevant, because the money might not be there. Valuation usually isn't: a dollar in a U.S. bank account is worth a dollar.
- **Inventory:** Several assertions are relevant. Gear can be stolen or miscounted (existence and completeness), some of it may belong to a supplier (rights and obligations), and last year's jackets may sell for less than they cost (valuation).

<MultipleChoice id="MCQ-AUD-01896">

In planning the audit of Panda Industries, a nonissuer, the auditor judges that there is a reasonable possibility that a material amount of recorded inventory does not exist, because the goods are small and easy to steal. Panda counts its inventory every month, and in past audits those counts worked well. Is existence a relevant assertion for Panda's inventory?

- No, because the monthly counts reduce the risk to a low level
  > Controls may lower control risk, but whether an assertion is relevant is decided before any related controls are considered.
- No, unless the auditor tests the monthly counts this year
  > Testing the counts bears on control risk. It does not decide whether the assertion is relevant, which depends on inherent risk alone.
- [o] Yes, because relevance is decided before considering controls
  > The auditor has identified a risk of material misstatement for existence. That makes the assertion relevant, whatever controls Panda has.
- Yes, because every assertion is relevant for a material account
  > An account can be large and still have assertions with no identified risk of material misstatement, such as the valuation of cash in a U.S. dollar account.

An assertion is relevant when it has an identified risk of material misstatement, and AICPA auditing standards have the auditor decide this before considering any related controls, on the basis of inherent risk. Here the goods are easy to steal, and there is a reasonable possibility of a material misstatement, so existence is relevant and inventory is a significant account balance. The monthly counts matter at the next step, when the auditor assesses control risk and decides how much substantive work to do.

</MultipleChoice>

---

## The Two Groups of Assertions {/* #the-two-groups-of-assertions */}

Under AICPA auditing standards (GAAS), the assertions fall into two groups: those about classes of transactions and events, and those about account balances. Each group includes the related disclosures. The parentheses say which group an assertion is in:

| Assertion | Meaning |
|---|---|
| **Occurrence** (transactions) | Recorded transactions and events actually happened and pertain to the entity |
| **Existence** (balances) | Recorded assets, liabilities, and equity interests exist |
| **Rights and obligations** (balances) | The entity holds the rights to its assets, and its liabilities are its obligations |
| **Completeness** (both) | Everything that should be recorded or disclosed has been |
| **Accuracy** (transactions); **accuracy, valuation, and allocation** (balances) | Amounts are recorded correctly and balances are stated at appropriate amounts |
| **Cutoff** (transactions) | Transactions are recorded in the correct period |
| **Classification** (both) | Items are recorded in the proper accounts |
| **Presentation** (both) | Items are appropriately aggregated or disaggregated and clearly described, and disclosures are relevant and understandable |

<Picture name="calendar" />

The split follows the statements. Revenue and expenses build up over a year, so the questions are whether each transaction **happened** and whether it fell in **that year**: occurrence and cutoff. A balance is what is there on one date, so the questions are whether the item **exists** on that date and whether it **belongs** to the entity: existence, and rights and obligations. Completeness, accuracy, classification, and presentation apply to both.

Transactions have no separate rights assertion because occurrence covers it. A sale has to have happened **and** pertain to the entity. If a sister company made the sale, it fails occurrence in this entity's books, however real it was.

<MultipleChoice id="MCQ-AUD-01897">

The auditor of Kodiak Corp., a nonissuer, is listing the assertions to consider for Kodiak's year-end account balances and for its transactions during the year. Which of the following assertions applies to the account balances but not to the transactions?

- Completeness
  > Completeness is in both groups. Transactions can be left out of the records, and so can assets and liabilities.
- [o] Existence
  > Existence asks whether an asset, a liability, or an equity interest is there on a given date, so it is about balances. For transactions, the matching question is whether they occurred.
- Classification
  > Classification is in both groups. A transaction or a balance can be recorded in the wrong account.
- Cutoff
  > Cutoff is the reverse: it applies to transactions, which have to fall in the correct period, and not to balances.

Under AICPA auditing standards, two assertions are for transactions only, occurrence and cutoff, and two are for balances only, existence and rights and obligations. Completeness, accuracy, classification, and presentation are in both groups, though for balances accuracy becomes accuracy, valuation, and allocation. The logic is the calendar: transactions happen over a period, while a balance is what the entity owns or owes on one date.

</MultipleChoice>

### The PCAOB's Five Assertions {/* #the-pcaobs-five-assertions */}

PCAOB standards group the assertions into five. The ideas are the same; only the grouping differs:

| PCAOB Standards | What it takes in from the AICPA's list |
|---|---|
| **Existence or occurrence** | Existence; occurrence |
| **Completeness** | Completeness |
| **Valuation or allocation** | Accuracy; accuracy, valuation, and allocation |
| **Rights and obligations** | Rights and obligations |
| **Presentation and disclosure** | Classification; presentation |

**Cutoff** has no line of its own here, so an error in it goes under one of the others. A January sale recorded in December did not occur in the year under audit, a problem of existence or occurrence. A December sale recorded in January is missing from the year, a problem of completeness.

Neither set of standards insists on these labels. An auditor may group or word the assertions differently, as long as they still cover the ways in which the statements could be materially misstated.

<MultipleChoice id="MCQ-AUD-01898">

The auditor of Grizzly Industries, an issuer, finds that goods Grizzly shipped on January 4, Year 3, were recorded as Year 2 sales. The audit team works with the five assertions in PCAOB standards. Which of the following assertions about Year 2 revenue does this misstatement most directly affect?

- [o] Existence or occurrence
  > The sale did not occur in Year 2, so Year 2 revenue includes a transaction that had not happened yet.
- Completeness
  > Completeness fails when something is missing from the year. A December, Year 2, sale recorded in January would be missing; here a sale was added that does not belong.
- Presentation and disclosure
  > This assertion concerns how items are classified, described, and disclosed. The sale is described properly but recorded in the wrong year.
- Valuation or allocation
  > Valuation concerns amounts. Nothing suggests that the amount of the sale is wrong, only that it belongs to another year.

The PCAOB's five assertions are existence or occurrence, completeness, valuation or allocation, rights and obligations, and presentation and disclosure. Cutoff is not one of them, so a cutoff error is assigned by its effect. Recording a January, Year 3, shipment in December, Year 2, puts a sale in Year 2 that had not occurred, which overstates Year 2 revenue. An auditor of a nonissuer who uses the AICPA's list would call the same error a cutoff misstatement.

</MultipleChoice>

---

## The Assertions One at a Time {/* #the-assertions-one-at-a-time */}

Each assertion answers a plain question. Learn the question first, and the name is easier to keep.

### Occurrence and Existence {/* #occurrence-and-existence */}

<Picture name="cardboard-customer" />

**Is it real?** **Occurrence** asks this about transactions: the recorded sale, purchase, or paycheck happened, and it pertains to the entity. **Existence** asks it about balances: the recorded asset, liability, or equity interest is there at the balance sheet date. Both fail when something is recorded that shouldn't be, so a failure **overstates** the amount.

- **How it goes wrong:** a sale to an invented customer, the same invoice recorded twice, a paycheck for someone who has left, or inventory on the books that was stolen.
- **How the auditor checks:** start from what is recorded, and look for the thing itself or for proof from outside. Vouch recorded sales to shipping documents, confirm receivables and bank balances, inspect equipment, and observe the inventory count.

**Example:** Grizzly Inc.'s payroll register lists 212 employees in December. The auditor picks 25 names from the register and looks for each one's personnel file and approved time records. One name has neither, and no supervisor has heard of the person. The paychecks were recorded, but nobody did the work, so that part of payroll expense fails occurrence.

<MultipleChoice id="MCQ-AUD-00189">

The auditor of Grizzly Inc. selects a sample of entries recorded in the sales journal during the year and examines the customer order, shipping document, and sales invoice for each. Which of the following assertions does this procedure primarily address?

- Completeness
  > Completeness is tested in the opposite direction: starting from shipping documents and tracing them into the sales journal to see whether every shipment was recorded.
- Cutoff
  > A cutoff test focuses on transactions near year-end to see whether they were recorded in the right period. This sample is drawn from the whole year, and the test asks whether the sales happened, not when.
- [o] Occurrence
  > Starting from recorded sales and vouching them to orders, shipping documents, and invoices tests whether the recorded sales actually took place.
- Rights and obligations
  > Rights and obligations is an assertion about account balances, such as whether Grizzly owns its receivables. It does not address whether recorded sales took place.

The direction of the test decides the assertion. Vouching starts from an entry in the records and looks for the evidence behind it, so it addresses whether recorded transactions occurred and pertain to the entity. Tracing starts from source documents and follows them into the records, so it addresses completeness. A sales journal entry with no shipping document behind it would suggest a fictitious sale, an occurrence problem.

</MultipleChoice>

### Completeness {/* #completeness */}

<Picture name="missing-month" />

**Is anything missing?** Everything that should have been recorded or disclosed has been. When completeness fails, something was left out, so the amount is **understated**.

This is often the hardest assertion to test. An item that was left out can't be found by looking at what is recorded, however long you look. The auditor has to start somewhere else: shipping documents, receiving reports, a lease, or the bills paid after year-end.

- **How it goes wrong:** a December delivery whose bill hasn't come yet, cash sales that never reach the register, or a loan that nobody told the accountant about.
- **How the auditor checks:** trace source documents into the records, account for every number in a series of prenumbered documents, examine payments made after year-end, and compare what is recorded with what should be there.

**Example:** Honey Entertainment rents its hall for \$6,000 a month, and its rent expense for the year is \$66,000.

- **Vouching:** the auditor checks each recorded payment against the landlord's bill. All 11 are right.
- **Comparing with the lease:** 12 months × \$6,000 = \$72,000, so \$6,000 is missing.

The month that isn't there is December, which was neither paid nor accrued. Only the second test could find it.

<MultipleChoice id="MCQ-AUD-01899">

Cub Entertainment runs 14 theaters. Each has its own electric meter and gets one bill a month. The auditor counts the electric bills that Cub recorded in Year 2 and compares the number with 168, which is 14 theaters times 12 months. Which of the following assertions about utilities expense does this procedure primarily address?

- Accuracy
  > Accuracy would be tested by comparing the recorded amounts with the bills. This procedure counts bills and does not look at amounts.
- [o] Completeness
  > The auditor knows from outside the ledger how many bills there should be. A count below 168 would show that some were never recorded.
- Classification
  > Classification would be tested by reading what is in the account to see whether it belongs there. This procedure asks how many bills there are.
- Occurrence
  > Occurrence would be tested by starting from recorded bills and looking for support. This procedure starts from the number that should be there.

Completeness asks whether everything that should have been recorded has been. A missing bill cannot be found among the recorded ones, so the auditor starts from an independent expectation. With 14 meters and 12 months, 168 bills should be in the account. If Cub recorded only 165, three are missing, and utilities expense and accounts payable are probably understated.

</MultipleChoice>

### Rights and Obligations {/* #rights-and-obligations */}

<Picture name="my-truck" />

**Is it ours?** The entity holds or controls the rights to its assets, and its recorded liabilities are its own obligations. The assertion is about balances alone. An item can be there, counted, and correctly priced, and still belong to somebody else.

- **How it goes wrong:** goods held for a supplier are counted as inventory, receivables stay on the books after they were sold, or a loan that the owner took out personally is recorded as the company's.
- **How the auditor checks:** read the papers that say who owns or owes what, such as deeds, vehicle titles, consignment and factoring agreements, and loan agreements.

Learning that an asset is **pledged** is part of this work, but a pledge is not a sale. Receivables that secure a bank loan still belong to the borrower, so they stay on its balance sheet, and the pledge is disclosed.

**Example:** Panda Industries' year-end count includes 300 wooden puzzles at \$40 each, or \$12,000. The auditor sees all 300 on the shelf, so they exist. But the supplier's agreement says that Panda holds them on consignment and pays only for those it sells. They are the supplier's goods, and Panda's inventory is \$12,000 too high.

<MultipleChoice id="MCQ-AUD-00190">

During Year 2, Polar Inc. sold a group of its customer accounts to a finance company without recourse. At December 31, Year 2, the auditor reads the sale agreements and compares the accounts sold with Polar's year-end receivables listing to see whether any of them are still included. Which of the following assertions does this procedure primarily address?

- Completeness
  > Completeness asks whether every receivable Polar is owed has been recorded. This procedure looks for items that should not be on the listing, the opposite concern.
- Existence
  > A sold account still exists, because the customer still owes the money. The question is to whom: once sold, it is the finance company's asset, not Polar's.
- [o] Rights and obligations
  > Comparing the accounts sold with the listing tests whether Polar holds the rights to the receivables it reports. Accounts sold without recourse belong to the buyer.
- Accuracy, valuation, and allocation
  > Valuation concerns whether receivables are stated at the amount expected to be collected, after the allowance for credit losses. Ownership is a separate question.

The rights and obligations assertion is that the entity holds the rights to its recorded assets and that its recorded liabilities are its obligations. Receivables that were sold raise exactly this question: the customer still owes the amount, but the right to collect it belongs to the buyer. Reading the sale agreements and comparing them with the year-end listing tests whether Polar reports only receivables it owns.

</MultipleChoice>

### Accuracy, Valuation, and Allocation {/* #accuracy-valuation-and-allocation */}

<Picture name="torn-tent" />

**Is the amount right?** For transactions, the assertion is **accuracy**: the recorded amount matches what happened. For balances, it is **accuracy, valuation, and allocation**, because a balance needs more than correct arithmetic:

- **Accuracy:** the quantity, the price, and the math are right.
- **Valuation:** the balance is what the accounting rules call for on that date. Receivables are net of expected credit losses, inventory is written down when it will sell for less than it cost, and trading securities are at fair value.
- **Allocation:** a cost is divided properly between periods or accounts. Depreciation spreads a machine's cost over its life, and factory overhead is split between the goods still on hand and the goods sold.

This is the assertion that goes with estimates and judgment, so it is where management's optimism tends to show.

- **How it goes wrong:** a \$2,500 sale is typed in as \$5,200, old stock is kept at full cost, or a useful life is too long.
- **How the auditor checks:** compare prices with invoices and price lists, recalculate, look at which customers paid after year-end, compare costs with recent selling prices, and test the assumptions behind each estimate.

**Example:** Kodiak Corp. bought a machine for \$500,000 at the start of the year. The machine is on the factory floor, Kodiak owns it, and the cost agrees with the invoice. Kodiak depreciates it over 20 years with no salvage value, but it has replaced every machine of this kind after 8 years.

- **Recorded depreciation:** \$500,000 ÷ 20 = \$25,000
- **Depreciation over 8 years:** \$500,000 ÷ 8 = \$62,500
- **Error:** \$62,500 - \$25,000 = **\$37,500** too little expense, and an asset that is \$37,500 too high

Three assertions hold, and the allocation is wrong.

<MultipleChoice id="MCQ-AUD-01900">

Grizzly Industries, an issuer, assigns part of its factory overhead to the goods in ending inventory. The auditor recomputes the overhead rate from Grizzly's cost and production records and applies it to the units on hand at December 31, Year 2. Using the assertions in PCAOB standards, which of the following assertions about inventory does this procedure primarily address?

- Existence or occurrence
  > Existence concerns whether the units are there, which the auditor tests by observing the count. This procedure takes the units as given and tests their cost.
- Rights and obligations
  > Rights and obligations concerns whether the units belong to Grizzly. Recomputing overhead says nothing about ownership.
- Presentation and disclosure
  > This assertion concerns how inventory is classified, described, and disclosed. The auditor is testing the amount, not the wording around it.
- [o] Valuation or allocation
  > Dividing overhead between the goods on hand and the goods sold is an allocation, and recomputing it tests whether inventory is stated at the right amount.

The PCAOB calls this assertion valuation or allocation, and the AICPA calls it accuracy, valuation, and allocation. Either way, it asks whether items are stated at appropriate amounts, including whether costs are divided properly between accounts and periods. Factory overhead has to be split between ending inventory and cost of goods sold. If too much is left in inventory, the asset and net income are both overstated, even though every unit exists and belongs to Grizzly.

</MultipleChoice>

### Cutoff {/* #cutoff */}

<Picture name="books-close" />

**Is it in the right period?** The sale, purchase, or payment was recorded in the period in which it took place. Cutoff is about transactions alone, and the risk gathers in the few days on either side of year-end.

- **How it goes wrong:** a company holds its books open and records January shipments as December sales, or it records a December delivery only when the bill comes in January.
- **How the auditor checks:** take the last few shipping and receiving documents before year-end and the first few after it, and compare their dates with the dates in the records.

A cutoff error touches two years. A January sale recorded in December makes this year's revenue too high and next year's too low. It reaches the balance sheet as well, since the receivable for a January sale isn't owed on December 31. [Auditing Receivables and Revenue](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md) works through a cutoff test for sales.

<MultipleChoice id="MCQ-AUD-00196">

The auditor of Cub Entertainment, a nonissuer, selects the sales recorded in the last five days of Year 2 and the first five days of Year 3 and compares the date each was recorded with the date on its shipping document. Which of the following assertions does this procedure primarily address?

- Occurrence
  > Vouching recorded sales from across the year to shipping documents tests whether the sales happened. This test is aimed at the days around year-end and asks when the sales happened.
- Completeness
  > Completeness is tested by tracing shipping documents into the sales journal to find sales that were never recorded. This test compares the dates of recorded sales with their shipments.
- Classification
  > Classification asks whether transactions were recorded in the proper accounts, such as sales rather than other income. This test concerns dates, not accounts.
- [o] Cutoff
  > Comparing the recording dates of sales near year-end with their shipping dates tests whether each sale was recorded in the correct period.

The cutoff assertion is that transactions are recorded in the correct period. A cutoff test focuses on transactions just before and just after year-end and compares the date each was recorded with the date it took place, here the shipping date. A Year 3 shipment recorded as a Year 2 sale, for example, would overstate Year 2 revenue.

</MultipleChoice>

### Classification {/* #classification */}

<Picture name="aud/1.4/wrong-tray" />

**Is it in the right account?** The transaction or balance is real, and its amount and period are right, but it was put in the wrong place.

- **How it goes wrong:** a repair is recorded as equipment, a gain on an old truck is included in sales, a whole loan payment is charged to interest expense, a loan due in six months is reported as long-term debt, or restricted cash is included in unrestricted cash.
- **How the auditor checks:** read the invoices, loan agreements, and descriptions behind large or unusual entries and balances, above all in accounts where mistakes tend to collect, such as repairs, legal fees, other income, cash restrictions, and debt maturities.

A classification error can leave net income alone and still mislead. **Example:** Polar Inc. sells an old delivery truck at a gain of \$18,000 and records the gain in sales revenue. Net income is the same either way. But sales and gross profit are \$18,000 too high, and a lender who watches Polar's gross margin sees a better business than there is.

Other classification errors do change net income. A \$30,000 repair recorded as equipment moves an expense of this year into later years, so this year's income is too high.

Classification applies to balance sheet accounts as well as transactions. **Balance sheet example:** Bear Co. owes \$250,000 on a bank loan that matures in six months, with no agreement to refinance it, and reports the entire loan as long-term debt. Total liabilities do not change, but current liabilities are \$250,000 too low and Bear's current ratio looks stronger than it is. Including cash restricted under a debt covenant inside unrestricted cash creates the same kind of balance sheet classification error.

<MultipleChoice id="MCQ-AUD-01901">

In December, Bear Co. made a \$40,000 payment on its bank loan, which was \$34,000 of principal and \$6,000 of interest. Bear's bookkeeper recorded the payment on the day it was made and charged all \$40,000 to interest expense. The amount agrees with the bank's statement. Which of the following assertions does this error most directly relate to?

- [o] Classification
  > The payment was real, for the right total, and in the right period, but \$34,000 of it was recorded in interest expense when it belonged in the loan payable account.
- Occurrence
  > The payment did take place, and it was Bear's own payment, so the recorded transaction occurred.
- Rights and obligations
  > Bear signed for the loan and owes it, so the debt is Bear's own obligation. The error is in how the payment was recorded.
- Completeness
  > The whole payment was recorded. Nothing was left out of the records; part of it is in the wrong account.

Classification means that transactions are recorded in the proper accounts. A loan payment has two parts, and only the interest is an expense; the principal reduces the liability. Charging all \$40,000 to interest expense overstates the expense by \$34,000 and leaves the loan payable \$34,000 too high. The auditor would find it by reading the loan statement behind the entry, or by noticing that interest expense is too high for the amount borrowed.

</MultipleChoice>

### Presentation {/* #presentation */}

<Picture name="notes-check" />

**Can a reader understand it?** Items are combined or broken out at a sensible level and clearly described, and the related disclosures are relevant and understandable. The records can be perfect and the statements still poor.

- **How it goes wrong:** a large loan to the chief executive sits inside "other assets," unlike items share one line, or a note is so technical that it tells a reader nothing.
- **How the auditor checks:** read the statements and notes as an outsider would, agree them to the audited records, and compare them with a checklist of what the framework requires.

Classification is about the account in which something was **recorded**. Presentation is about how the accounts are grouped and described on the **page**.

### Assertions About Disclosures {/* #assertions-about-disclosures */}

Disclosures carry assertions too, and a misstatement in a note can matter as much as one in a balance. Under AICPA auditing standards, each assertion also covers the related disclosures, and the auditor can adapt the assertions for disclosures that do not tie to a recorded amount, such as the description of a pending lawsuit. Applied to disclosures, the main assertions mean:

- **Occurrence** (and rights and obligations): the events and transactions disclosed actually happened and pertain to the entity.
- **Completeness:** every disclosure the framework requires has been included.
- **Accuracy:** the amounts and other information disclosed are appropriately measured and described.
- **Presentation:** disclosures are relevant and understandable, with items suitably aggregated or disaggregated and clearly described.

<Picture name="board" />

The completeness assertion deserves particular care, because an omitted disclosure leaves nothing in the records to vouch. The auditor looks for what should be there, by reading the minutes of board meetings, significant contracts, and the lawyers' responses to its inquiries.

**Example:** Kodiak Corp.'s notes include a table of debt maturities for the next five years. The auditor recomputes the table from the loan agreements, which tests accuracy. Reading the board's minutes, it finds a large purchase commitment, signed in November, that the notes do not mention: a completeness problem. And the note on Kodiak's loan covenants is correct but so technical that a reader cannot tell whether Kodiak complies with them, a presentation problem.

<MultipleChoice id="MCQ-AUD-00191">

Near the end of the audit of Sloth Security, a nonissuer, the auditor reads the minutes of board meetings, the responses to its inquiries of Sloth's lawyers, and Sloth's significant contracts, looking for guarantees and commitments that the notes to the financial statements do not mention. Which of the following assertions about disclosures does this procedure primarily address?

- Occurrence
  > Occurrence asks whether the events and transactions that are disclosed actually happened and pertain to Sloth. This procedure looks for items left out of the notes.
- [o] Completeness
  > Searching the minutes, the lawyers' responses, and contracts for guarantees and commitments the notes omit tests whether every required disclosure has been included.
- Presentation
  > Presentation concerns whether disclosures are relevant, understandable, and clearly described. It asks how disclosed items are shown, not whether some are missing.
- Accuracy, valuation, and allocation
  > This assertion concerns whether disclosed amounts are appropriately measured. A guarantee missing from the notes is not mismeasured; it is not disclosed at all.

Under AICPA auditing standards, each assertion covers the related disclosures. Completeness means every disclosure the framework requires has been included. Because an omitted disclosure leaves nothing in the records to vouch, the auditor looks for what should be there, in board minutes, significant contracts, and the lawyers' responses. Occurrence, accuracy, and presentation concern disclosures that were made.

</MultipleChoice>

---

## Which Way the Error Runs {/* #which-way-the-error-runs */}

Some assertions can fail in only one direction, and that tells the auditor where to look:

| Assertion that fails | What happened | Effect on the amount |
|---|---|---|
| **Occurrence or existence** | A recorded item isn't real | Overstated |
| **Rights and obligations** | A recorded item isn't the entity's | Overstated |
| **Completeness** | A real item isn't recorded | Understated |
| **Accuracy, valuation, and allocation** | The amount is wrong | Either way |
| **Cutoff** | The period is wrong | Overstated in one period, understated in the other |
| **Classification** | The account is wrong | One account overstated, another understated |

Managers who want their results to look better overstate assets and revenue and understate liabilities and expenses. So for **assets and revenue**, the auditor usually worries most about existence and occurrence, and for **liabilities and expenses**, about completeness. The worry turns around when the motive does. An owner who wants a smaller tax bill has a reason to leave sales out.

<Picture name="shipping-log" />

The direction of a test often decides which assertion it addresses. **Vouching** starts with an item in the records and examines the documents that support it, so it tests existence or occurrence: a recorded sale with no shipping document behind it may never have happened. **Tracing** starts with source documents and follows them into the records, so it tests completeness: a shipping document with no matching sale in the sales journal points to a sale that was never recorded.

```drawing
id: FIG-AUD-00067
# The direction of the test decides what it can find
text: Source documents at the left, the accounting records at the right. Tracing goes from the documents to the records and tests completeness: is anything missing? Vouching goes from the records back to the documents and tests existence or occurrence: is it real?
slide: aud/1.3/comp/3
svg h=510
<arrow x="180" y="0" width="1320" class="green" text="Tracing tests completeness: is anything missing?" />
<g><picture name="three-folders" x="250" y="296" width="180" height="180" /><text x="250" y="352" text-anchor="middle" font-weight="500">Source documents</text></g>
<g><picture name="ledger" x="1430" y="296" width="180" height="180" /><text x="1430" y="352" text-anchor="middle" font-weight="500">The records</text></g>
<arrow x="180" y="410" width="1320" class="gray" way="back" text="Vouching tests existence or occurrence: is it real?" />
[phone]
svg h=560
<arrow x="0" y="0" width="760" class="green" text="Tracing tests completeness" />
<g><picture name="three-folders" x="160" y="300" width="170" height="170" /><text x="160" y="356" text-anchor="middle" font-weight="500">Source documents</text></g>
<g><picture name="ledger" x="640" y="300" width="170" height="170" /><text x="640" y="356" text-anchor="middle" font-weight="500">The records</text></g>
<arrow x="0" y="420" width="760" class="gray" way="back" text="Vouching tests existence or occurrence" />
```

[Audit Evidence](../audit-evidence-and-procedures/audit-evidence.md#direction-of-testing-vouching-and-tracing) works through both directions with one company's sales.

<RealExample logos="luckin-coffee, monsanto" title="Sales that never happened, and rebates left out">

Two SEC cases show the two problems.

In December 2020, the SEC said that Luckin Coffee had made up more than \$300 million of retail sales from at least April 2019 through January 2020 ([press release](https://www.sec.gov/newsroom/press-releases/2020-319)). A sale that is in the books and never happened is a problem of occurrence.

In 2016, the SEC found that Monsanto had left \$44.5 million of rebates that it had promised to two distributors out of its books for fiscal 2009, which made its revenue too high ([order](https://www.sec.gov/files/litigation/admin/2016/33-10037.pdf)). A rebate that is owed and not in the books is a problem of completeness.

Both companies settled without admitting or denying what the SEC said.

</RealExample>

<MultipleChoice id="MCQ-AUD-01902">

Kodiak Corp.'s loan agreement does not allow its total liabilities to be more than twice its equity. At December 31, Year 2, by Kodiak's own figures, liabilities are 1.95 times equity. For which of the following assertions about accounts payable does this most increase the auditor's concern?

- [o] Completeness
  > Kodiak stays inside the limit only if its liabilities are low, so it has a reason to leave some payables out.
- Existence
  > Recording payables that do not exist would raise liabilities and bring Kodiak closer to breaking the limit. Management has no reason to do that.
- Rights and obligations
  > Recording somebody else's debts as its own would also raise liabilities, which is the opposite of what Kodiak needs.
- Classification
  > Moving a payable to another liability account would not change total liabilities, so it would not help Kodiak meet the limit.

The auditor asks which way management would want the number to go. Kodiak is close to a limit on its liabilities, so the pressure is to report too little, and an unrecorded liability is a failure of completeness. Existence and rights and obligations fail when something is recorded that should not be, which overstates the balance. The auditor would respond with a stronger search for unrecorded liabilities, such as examining payments and unpaid bills after year-end.

</MultipleChoice>

---

## Telling Similar Assertions Apart {/* #telling-similar-assertions-apart */}

Two assertions often seem to fit the same facts. For an item that is in the records, five questions in order usually settle it. Stop at the first "no":

```drawing
id: FIG-AUD-00068
# Five questions about an item in the records
text: Five questions in order, each with the assertion that fails if the answer is no. Is it real? Existence or occurrence. Is it the entity's own? Rights and obligations. Is the amount right? Accuracy or valuation. Is it in the right period? Cutoff. Is it in the right account? Classification. If every answer is yes, what is left is how the statements present it.
fork branch=560
- Is it real? | No > Existence or occurrence
- Is it the entity's own? | No > Rights and obligations
- Is the amount right? | No > Accuracy or valuation
- Is it in the right period? | No > Cutoff
- Is it in the right account? | No > Classification
- (end) What is left is presentation
[phone]
table The question | If the answer is no
- Is it real? | Existence or occurrence
- Is it the entity's own? | Rights and obligations
- Is the amount right? | Accuracy or valuation
- Is it in the right period? | Cutoff
- Is it in the right account? | Classification
```

<Picture name="signpost" />

Completeness isn't among the five, because they start from an item that is recorded. If the item isn't in the records at all, completeness is the answer.

These are the pairs that are easiest to confuse:

- **Existence or rights:** Is it missing, or there but somebody else's? Stolen goods fail existence. Consigned goods fail rights.
- **Existence or valuation:** Is the debt made up, or real but unlikely to be paid? An invented customer fails existence. A bankrupt one fails valuation.
- **Completeness or cutoff:** Was it never recorded, or recorded in the wrong period? A shipment nobody billed fails completeness. A December shipment recorded in January fails cutoff.
- **Accuracy or classification:** Is the number wrong, or the account? A \$2,500 sale recorded at \$5,200 fails accuracy. A \$2,500 repair recorded as equipment fails classification.

Colonial Bank, one of the 25 largest banks in the United States until it failed in 2009, shows three of these claims failing in one set of books. The Justice Department [said in 2011](https://www.fhfaoig.gov/Content/Files/862%20CRM.pdf) that the bank's books held about \$900 million of home loans from one lender "when in fact the loans had already been sold to Freddie Mac and other investors". Those loans were real, and somebody else owned them, so they fail **rights**. By August 2009, the books also held about \$500 million of loans in fake pools, which fail **existence**, and loans with "little to no value", which fail **valuation**. A jury convicted the lender's chairman, and others pleaded guilty.

<MultipleChoice id="MCQ-AUD-01903">

Sloth Security lists six vans among its fixed assets. The auditor sees all six in Sloth's parking lot. The registration papers show that a rental company owns two of the vans and rents them to Sloth by the week. Which of the following assertions about the two vans is false?

- Existence
  > The auditor saw both vans in the parking lot, so they exist. The problem is who owns them.
- [o] Rights and obligations
  > The rental company owns the two vans, so Sloth does not hold the rights to them and should not list them among its assets.
- Completeness
  > Completeness fails when something is left out. The vans were put in when they should not have been.
- Accuracy, valuation, and allocation
  > This assertion concerns the amount at which an asset is stated. The two vans should not be stated at any amount, because they are not Sloth's.

Existence and rights and obligations are easy to confuse, because both fail when a balance includes something it should not. The difference is what the auditor would find by looking. A van that was never bought would not be in the parking lot, an existence problem. These vans are there, but the registration papers show that they belong to a rental company. Seeing an asset is evidence that it exists and is not evidence of who owns it, so the auditor reads titles and registrations as well.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01904">

On December 30, Year 1, Polar Inc., a nonissuer, shipped goods to a customer FOB shipping point for \$48,000. The auditor finds that Polar recorded the sale on January 5, Year 2. How does this affect Polar's Year 1 financial statements, and which of the following assertions does it most directly relate to?

- Revenue is overstated; occurrence
  > The sale took place in Year 1 but is not in Year 1's revenue, so that revenue is too low. Occurrence fails when a recorded sale did not happen.
- Revenue is overstated; cutoff
  > Cutoff is the right assertion, but the direction is backward. Revenue would be overstated if a January sale had been recorded in December.
- Revenue is understated; accuracy
  > The direction is right, but the \$48,000 is the correct amount. It is in the wrong year, not at the wrong figure.
- [o] Revenue is understated; cutoff
  > Polar earned the revenue when it shipped the goods on December 30, Year 1, and recorded it a year too late.

Under FOB shipping point terms, control passes to the customer at shipment, so the sale belongs in Year 1. Recording it on January 5 makes Year 1 revenue \$48,000 too low and Year 2 revenue \$48,000 too high. The sale is in the records for the right amount but in the wrong period, which is cutoff. Had Polar never recorded the shipment at all, the failure would be completeness.

</MultipleChoice>

---

## From an Assertion to a Procedure {/* #from-an-assertion-to-a-procedure */}

Once the auditor knows which claim is at risk, the procedure follows from one question: if this claim were false, where would it show?

| Procedure | Assertion it mainly tests |
|---|---|
| Confirm receivables with customers | Existence |
| Go from the inventory list to the goods on the floor | Existence |
| Go from the goods on the floor to the inventory list | Completeness |
| Examine payments and unpaid bills after year-end | Completeness of payables |
| Compare interest expense with the recorded debt | Completeness of debt |
| Read deeds, titles, and consignment agreements | Rights and obligations |
| Recompute depreciation or accrued interest | Accuracy, valuation, and allocation |
| Review the aging and the cash collected after year-end | Valuation of receivables |
| Compare shipping dates around year-end with recorded dates | Cutoff |
| Read the invoices behind repairs expense | Classification |
| Compare the notes with a disclosure checklist | Completeness and presentation of disclosures |

<Picture name="one-light" />

One procedure can say something about several assertions, and it never covers them all. A customer who confirms a balance shows that the debt exists and that the customer owes it to this company. The reply says little about whether the customer can pay, and nothing about receivables that were left off the list. The auditor therefore plans the work assertion by assertion, and [strong evidence about one cannot stand in for another](../audit-evidence-and-procedures/audit-evidence.md#evidence-about-one-assertion-cannot-replace-another).

Completeness calls for the most thought, because the auditor first has to work out what should be there. **Example:** Kodiak Corp.'s balance sheet shows \$500,000 of bank loans, and every one of them agrees with a letter from the bank. Its interest expense for the year is \$48,000, and its loans, which did not change during the year, all charge 6%.

- **Debt that would explain the interest:** \$48,000 ÷ 6% = \$800,000
- **Debt on the balance sheet:** \$500,000
- **Interest with no loan behind it:** the interest on \$300,000

The letters showed that the recorded loans exist. Only the interest points to a loan that was never recorded.

:::tip[Exam Tip]

When a question describes a procedure and asks for the assertion, find where the auditor **starts**. Starting from the records tests whether what is recorded is real. Starting from outside the records, with documents, goods, or later payments, tests whether anything is missing.

:::

<MultipleChoice id="MCQ-AUD-01905">

Kodiak Partners reports notes payable that averaged \$1,000,000 during Year 2, all at a fixed rate of 6%, and interest expense of \$96,000. The auditor has agreed the interest expense to payments that Kodiak made to lenders. What does this comparison most likely suggest?

- Some recorded notes payable may not exist
  > If some recorded notes did not exist, Kodiak would have paid less interest than the recorded debt calls for, not more.
- [o] Some notes payable may not have been recorded
  > Interest of \$96,000 at 6% goes with about \$1,600,000 of debt, so Kodiak may owe about \$600,000 that is not on its books.
- Interest expense may have been recorded in the wrong period
  > The \$96,000 was agreed to payments, and it is more than a year and a half of interest on the recorded notes. A few days on either side of year-end could not explain it.
- Notes payable may be recorded at too high an amount
  > Overstated notes would make the recorded interest look too low for the debt. Here it is too high.

Interest expense gives the auditor a view of debt that does not depend on the list of notes. The recorded notes should have cost about \$1,000,000 × 6% = \$60,000. Kodiak paid \$96,000, which at 6% is the interest on \$1,600,000. The likely reason is debt that Kodiak has not recorded, a failure of completeness. The auditor would ask for the loan agreements behind each payment, read the minutes for new borrowing, and confirm balances with every lender that Kodiak paid.

```drawing
id: FIG-AUD-01033
# Kodiak pays interest on debt that its books do not show
text: A bar. Interest paid: $96,000: $60,000 (6% of the $1,000,000 recorded) and $36,000 (6% of another $600,000).
stack max=96000 Interest paid: $96,000
- gray 60000 $60,000 ;; 6% of the $1,000,000 recorded
- green 36000 __$36,000__ ;; 6% of another $600,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01906">

The auditor of Panda Industries has observed the year-end inventory count and is satisfied that the goods are there and belong to Panda. The remaining concern is that some toys are out of fashion. Which of the following procedures best addresses the assertion at risk?

- Tracing more test counts from the warehouse floor to the count sheets
  > This tests whether goods on the floor were left off the list, which is completeness. It says nothing about what the goods are worth.
- Confirming with a public warehouse the goods that it holds for Panda
  > Confirming goods held by others tests whether they exist and belong to Panda, which the auditor is already satisfied about.
- Examining receiving reports for the last week of the year
  > Receiving reports near year-end test whether purchases were recorded in the right period, which is cutoff.
- [o] Comparing the toys' costs with their selling prices after year-end
  > If the toys now sell for less than they cost, inventory is stated too high. Later selling prices, less the costs to sell, show whether a write-down is needed.

The concern about toys going out of fashion is about valuation: inventory may have to be written down to what it will bring in. Evidence about existence and ownership, however strong, does not answer that. The auditor compares cost with net realizable value, using prices from sales after year-end less the costs to sell, and looks at how slowly the toys are selling. The first step is always to name the assertion at risk, and the second is to pick the procedure that would show it to be false.

</MultipleChoice>

---

## One Company, Several Mistakes {/* #one-company-several-mistakes */}

A single number can be wrong in several ways at once, and the errors can hide one another. The next two examples take one number apart, first a balance and then a year of transactions.

### A Balance: Sloth's Receivables {/* #a-balance-sloths-receivables */}

For Sloth Security's accounts receivable at year-end, the auditor asks:

- **Existence:** Do the recorded receivables represent amounts real customers owe?
- **Completeness:** Have all amounts customers owe been recorded?
- **Accuracy, valuation, and allocation:** Are receivables stated at the amount expected to be collected, after the allowance for credit losses?
- **Rights and obligations:** Does Sloth own the receivables, or were some sold or pledged?

<Picture name="alarm-install" />

Suppose the books show \$400,000, and each question turns up a problem. A customer that owes \$30,000 does not exist. An alarm that Sloth put in on December 18, for \$25,000, was billed only in January and is not in the balance. Honey Entertainment is real, but it is closing, and \$55,000 of what it owes will never be collected. And \$40,000 was billed for another company, Kodiak Alarms, which owns the money. The balance should be \$300,000:

```drawing
id: FIG-AUD-00069
# Four mistakes in one receivables balance
text: From the $400,000 on Sloth Security's books to the $300,000 that is right. Take off $30,000 from a customer that does not exist, add $25,000 that was left out, take off $55,000 that will not be collected, and take off $40,000 that belongs to another company.
slide: aud/1.3/val/3
bridge h=440 $
- (start) On the // books | 400000
- Not real: // existence | -30000
- Left out: // completeness | +25000
- Uncollectible: // valuation | -55000
- Not Sloth's: // rights | -40000
- (total) Should be | 300000
[phone]
table Sloth's receivables | Amount
- On the books | $400,000
- Not real ;; Existence | (30,000)
- Left out ;; Completeness | 25,000
- Uncollectible ;; Valuation | (55,000)
- Not Sloth's ;; Rights | (40,000)
- (total) Should be | $300,000
```

### A Year of Transactions: Grizzly's Sales {/* #a-year-of-transactions-grizzlys-sales */}

Grizzly Inc. recorded \$900,000 of sales in Year 2. The auditor finds five mistakes:

- **Occurrence:** a \$60,000 sale was made to a customer that does not exist. Take off \$60,000.
- **Completeness:** goods shipped in December for \$35,000 were never billed or recorded. Add \$35,000.
- **Accuracy:** a \$25,000 order was entered as \$52,000. Take off \$27,000.
- **Cutoff:** goods shipped on January 4, Year 3, for \$80,000 were recorded in December. Take off \$80,000.
- **Classification:** \$18,000 of interest income was recorded in sales. Take off \$18,000, and report it as interest income.

```drawing
id: FIG-AUD-00070
# Five mistakes in one year's sales
text: From the $900,000 of sales on Grizzly's books to the $750,000 that is right. Take off $60,000 for a sale that never happened, add $35,000 that was left out, take off $27,000 entered by mistake, take off $80,000 that belongs to next year, and take off $18,000 that is interest income.
bridge h=440 $
- (start) On the // books | 900
- Made up | -60
- Left out | +35
- Mistyped | -27
- Next // year's | -80
- Interest // income | -18
- (total) Should be | 750
small In thousands of dollars
[phone]
table Grizzly's sales | Amount
- On the books | $900,000
- Made up ;; Occurrence | (60,000)
- Left out ;; Completeness | 35,000
- Mistyped ;; Accuracy | (27,000)
- Next year's ;; Cutoff | (80,000)
- Interest income ;; Classification | (18,000)
- (total) Should be | $750,000
```

Sales are \$150,000 too high, though the mistakes add up to \$220,000, because the shipment that was left out hides part of the rest. The last mistake is the only one that leaves net income alone, since the interest was income all along.

<MultipleChoice id="MCQ-AUD-01907">

Panda Industries recorded revenue of \$3,000,000 for Year 2 and sells all of its goods FOB shipping point. The auditor finds the following:

| Finding | Amount |
|---|---:|
| A sale recorded twice | \$50,000 |
| Goods shipped on December 29, Year 2, and never recorded | \$30,000 |
| Goods shipped on January 2, Year 3, and recorded in December, Year 2 | \$45,000 |
| Balance due on a November, Year 2, sale to a customer that went bankrupt in late December | \$20,000 |

What amount should Panda report as revenue for Year 2?

- \$2,905,000
  > This takes off the duplicate and the January shipment but leaves out the \$30,000 of goods shipped on December 29, which were Year 2 sales.
- \$2,915,000
  > This also takes off the \$20,000 due from the bankrupt customer. That sale was real, and the loss is a credit loss on the receivable, not a reduction of revenue.
- [o] \$2,935,000
  > \$3,000,000 less the \$50,000 duplicate, plus the \$30,000 left out, less the \$45,000 that belongs to Year 3.
- \$2,980,000
  > This corrects the duplicate and the unrecorded shipment but leaves the January shipment in Year 2 revenue.

Three findings change revenue. The duplicate fails occurrence (minus \$50,000), the unrecorded December shipment fails completeness (plus \$30,000), and the January shipment fails cutoff (minus \$45,000): \$3,000,000 - \$50,000 + \$30,000 - \$45,000 = \$2,935,000. The bankrupt customer's sale happened, for the right amount and in the right year. Its problem is the valuation of the receivable, which Panda corrects through credit loss expense and the allowance.

```drawing
id: FIG-AUD-01034
# Three findings change revenue, and the bankruptcy does not
text: A running total: Recorded, $3,000,000; recorded twice, minus $50,000; left out, plus $30,000; shipped in Year 3, minus $45,000; Year 2 revenue, $2,935,000.
bridge h=360 min=2800000 $
- (start) Recorded | 3000000
- Recorded // twice | -50000
- Left out | +30000
- Shipped in // Year 3 | -45000
- (total) Year 2 // revenue | 2935000
small The columns start at $2,800,000.
[phone]
table | Amount
- Recorded | $3,000,000
- Recorded twice | (50,000)
- Left out | 30,000
- Shipped in Year 3 | (45,000)
- (total) Year 2 revenue | $2,935,000
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Assertion | The question | Where the auditor looks |
|---|---|---|
| **Occurrence** | Did it happen, and to us? | From the records to the documents |
| **Existence** | Is it there? | Counts, inspection, replies from customers |
| **Completeness** | Is anything missing? | From documents and later payments to the records |
| **Rights and obligations** | Is it ours? | Titles, deeds, and agreements |
| **Accuracy, valuation, and allocation** | Is the amount right? | Prices, estimates, and the arithmetic |
| **Cutoff** | Is it in the right period? | Documents on both sides of year-end |
| **Classification** | Is it in the right account? | Invoices behind large or unusual entries |
| **Presentation** | Is it clear to a reader? | The statements and notes themselves |

- An assertion is **relevant** when it has an identified risk of material misstatement, before considering controls.
- The PCAOB's list has five: existence or occurrence, completeness, valuation or allocation, rights and obligations, and presentation and disclosure.
- Existence, occurrence, and rights and obligations fail by **overstating**. Completeness fails by **understating**.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-01908">

At year-end, a customer that owes Polar Inc., an issuer, \$75,000 is bankrupt, and receivables that Polar sold without recourse in November are still on its list. Under the assertions in PCAOB standards, which assertions about receivables do the two findings affect, respectively?

- [o] Valuation or allocation; rights and obligations
  > The bankruptcy lowers the amount Polar can expect to collect, and the receivables that were sold no longer belong to Polar.
- Existence or occurrence; rights and obligations
  > The second is right. But the bankrupt customer still owes the \$75,000, so the receivable exists; what has changed is how much of it Polar will collect.
- Existence or occurrence; completeness
  > Neither fits. The first receivable exists but may not be collected, and the second is on the list when it should not be, which is not an omission.
- Valuation or allocation; existence or occurrence
  > The first is right. But the receivables that were sold are still real debts that customers owe; they are owed to the buyer rather than to Polar.

For each finding, ask what is wrong with the recorded item. The bankrupt customer's debt is real, and it is Polar's, but it is not worth \$75,000, so the allowance is the issue: valuation or allocation. The receivables sold in November are real debts at the right amounts, but Polar gave up its rights to them, so they fail rights and obligations. Existence would fail only if a customer did not owe the money at all.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01909">

In January, Year 3, Honey Entertainment received a \$22,000 bill for advertisements that ran in November, Year 2. The bill was not recorded or accrued at December 31, Year 2. Which assertion about advertising expense does this affect, and what is the effect on Year 2 net income?

- Occurrence; net income is understated
  > The advertisements did run, so the expense occurred. It was left out of the records, which makes net income too high.
- Occurrence; net income is overstated
  > The effect on net income is right, but occurrence fails when a recorded expense did not happen. This one happened and was not recorded.
- Completeness; net income is understated
  > The assertion is right. But an expense that is left out makes expenses too low and net income too high.
- [o] Completeness; net income is overstated
  > The November expense is missing from Year 2, so expenses are \$22,000 too low and net income, before taxes, is that much too high.

The advertisements ran in Year 2, so their cost is a Year 2 expense whether or not the bill has come. Leaving it out is a failure of completeness for both the expense and the related liability. Expenses are understated, and net income is overstated. The auditor finds such items by examining bills received and payments made after year-end and asking which year each belongs to.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01910">

Honeycomb & Hollow LLP audits both nonissuers and issuers, and its staff use the list of assertions in the standards that apply to each engagement. Which of the following has a place of its own in the AICPA's list but not among the five assertions in PCAOB standards?

- Rights and obligations
  > Rights and obligations is in both lists under the same name.
- Completeness
  > Completeness is in both lists under the same name.
- [o] Cutoff
  > AICPA standards list cutoff for transactions. Under the PCAOB's list, a cutoff error is a problem of occurrence or completeness, depending on its direction.
- Existence
  > Existence is in the PCAOB's list, where it is joined with occurrence as existence or occurrence.

The PCAOB's five assertions are existence or occurrence, completeness, valuation or allocation, rights and obligations, and presentation and disclosure. The AICPA's list separates transactions from balances and names cutoff and classification on their own. In a PCAOB audit, recording next year's sale early is a failure of existence or occurrence, and recording this year's sale late is a failure of completeness. The ideas match, so an auditor who understands one list can use the other.

```drawing
id: FIG-AUD-01035
# One AICPA name covers two PCAOB ones
text: A table. Next year's sale, recorded early, AICPA: Cutoff; PCAOB: Existence or occurrence. This year's sale, recorded late, AICPA: Cutoff; PCAOB: Completeness.
table The error | AICPA | PCAOB
- Next year's sale, recorded early | Cutoff | __Existence or occurrence__
- This year's sale, recorded late | Cutoff | __Completeness__
[phone]
table Cutoff error (AICPA) | PCAOB assertion
- Next year's sale, early | __Existence or occurrence__
- This year's sale, late | __Completeness__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01911">

Grizzly Industries, an issuer, reports 10,000 shares of a listed company at fair value. The auditor confirms the shares with the broker and compares the price Grizzly used with the exchange's closing price on December 31, Year 2. Under PCAOB standards, which of the following assertions does the price comparison primarily address?

- [o] Valuation or allocation
  > The investment is reported at fair value, so its price on December 31 decides the amount. Checking that price tests whether the balance is stated at the right amount.
- Existence or occurrence
  > The broker's confirmation addressed whether the shares are there. The closing price would be the same whether Grizzly owned any shares or not.
- Rights and obligations
  > The confirmation is also evidence that the broker holds the shares for Grizzly. The price says nothing about who owns them.
- Presentation and disclosure
  > This assertion concerns how the investment is classified, described, and disclosed. Comparing prices does not test that.

The two procedures answer different questions about one balance. Confirming the shares with the broker shows that they exist and that they are held for Grizzly. Agreeing the price to the exchange's closing price shows that the balance is measured as the framework requires, at fair value on the balance sheet date. An auditor who stopped at the confirmation would know that Grizzly has 10,000 shares and not what they are worth.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01912">

Honey Entertainment's balance sheet at December 31, Year 2, includes a \$150,000 bank loan. The loan agreement names Honey's owner as the only borrower. The owner used the money to buy a house, and Honey has not guaranteed the loan. Which assertion about the loan payable is false, and what is the effect on Honey's liabilities?

- Existence; overstated
  > The effect is right, but the loan does exist, as the agreement shows. What is wrong is whose debt it is.
- [o] Rights and obligations; overstated
  > The loan is the owner's obligation, not Honey's, so recording it makes Honey's liabilities \$150,000 too high.
- Rights and obligations; understated
  > The assertion is right. But a debt that is not Honey's was added to its balance sheet, which makes liabilities too high.
- Completeness; understated
  > Completeness fails when an obligation of the entity is left out. This one was put in and is not the entity's.

Rights and obligations has two halves. The entity holds the rights to its assets, and its liabilities are its own obligations. The second half fails here: the owner alone signed for the loan and spent the money on a house, so the debt is not Honey's. Like a failure of existence, it overstates the balance. The auditor finds it by reading who the borrower is in the loan agreement, not by confirming that the bank is owed \$150,000.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01913">

Grizzly Inc.'s long-term debt is stated correctly in its balance sheet at \$6,000,000. The note on debt includes every item that the framework requires and is clearly written. But its table of maturities shows \$400,000 due in Year 4, while the loan agreements show \$4,000,000. Which of the following assertions about disclosures does this error relate to?

- Occurrence
  > Occurrence asks whether the events and transactions that are disclosed happened and pertain to Grizzly. The loans are real, and they are Grizzly's.
- Completeness
  > Completeness asks whether a required disclosure is missing. The table is there and has a figure for Year 4; the figure is wrong.
- Presentation
  > Presentation asks whether a disclosure is relevant, understandable, and clearly described. The table is clear; it says something untrue.
- [o] Accuracy
  > The amount disclosed for Year 4 does not agree with the loan agreements, so the information was not appropriately measured.

Each assertion covers the related disclosures. The auditor can ask the same questions of a note as of a balance: did it happen, is anything missing, is the amount right, and can a reader follow it? Here only the third answer is no. The balance sheet amount is correct, but a reader who plans around the table would think that \$400,000 rather than \$4,000,000 has to be repaid in Year 4. The auditor finds this by recomputing the table from the loan agreements.

</MultipleChoice>
