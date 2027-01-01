---
uid: aud-external-confirmations
description: "External confirmations: positive, negative, and blank forms, keeping control, exceptions, and nonresponses. Free AUD chapter with practice questions."
---

# External Confirmations

<Picture name="letter" />

An **external confirmation** is audit evidence obtained as a direct written response to the auditor from a third party (the **confirming party**), on paper or by electronic or other means. Confirmations are persuasive for two reasons: the information comes from outside the entity, and it travels directly to the auditor, so management has no chance to change it. This chapter covers when confirmations are required (an area where AICPA and PCAOB standards differ), the forms of confirmation requests, how the auditor keeps control of the process, what to do when management refuses, and how to evaluate exceptions, nonresponses, and incomplete responses. AICPA auditing standards (GAAS) govern confirmations for nonissuers, and PCAOB standards govern them for issuers.

---

## When Confirmations Are Required {/* #when-confirmations-are-required */}

### Nonissuers: AICPA Standards {/* #nonissuers-aicpa-standards */}

AICPA standards ask the auditor to consider whether to use external confirmations as substantive procedures, and they create a **presumption for accounts receivable**. Under GAAS, the auditor should confirm accounts receivable unless one of these exceptions applies:

1. The overall receivables balance is **immaterial**
2. Confirmation procedures would be **ineffective** (for example, customers are known not to respond)
3. The assessed risk of material misstatement is **low** and other planned substantive procedures address that risk

When the auditor relies on an exception, the reason is documented. AICPA standards do not require confirming cash, although bank confirmations are standard practice.

<MultipleChoice id="MCQ-AUD-00562">

The auditor of Bear Co., a nonissuer, is deciding whether to confirm Bear's accounts receivable, which are material to the financial statements. Under AICPA standards, in which of the following situations may the auditor omit confirmation of the receivables?

- Bear's management asks that its customers not be contacted
  > A management request is not one of the exceptions. The auditor asks why and evaluates the reason, and the presumption to confirm still applies.
- The assessed risk is moderate, and analytical procedures are planned
  > The low-risk exception requires a low assessed risk of material misstatement and other planned substantive procedures that address it. A moderate risk does not qualify.
- [o] Bear's customers are known not to answer confirmation requests
  > When confirmation procedures would be ineffective, for example because customers are known not to respond, the auditor may omit them and documents why.
- The balances are small and the customers are numerous and similar
  > Many small, similar balances are one of the conditions for using negative confirmations, not a reason to skip confirmation altogether.

AICPA auditing standards presume that the auditor will confirm accounts receivable. The auditor may omit confirmation only when the overall balance is immaterial, when confirmation procedures would be ineffective, or when the assessed risk of material misstatement is low and other planned substantive procedures address it, and the auditor documents which exception applies. Customers with a known practice of not answering make confirmation ineffective. A management request triggers the separate procedures for a refusal, and small, homogeneous balances bear on the form of the request, not on whether to confirm.

```drawing
id: FIG-AUD-00916
# Only three things let a nonissuer's auditor skip it
text: Questions in order. Is the whole balance immaterial? If yes: May be omitted. Would confirming be ineffective? (Bear's customers never answer). If yes: May be omitted. Is the risk low, and tested in other ways? If yes: May be omitted. At the end: Confirm the receivables.
fork
- Is the whole balance immaterial? | Yes > May be omitted
- Would confirming be ineffective? ;; Bear's customers never answer | Yes > __May be omitted__
- Is the risk low, and tested in other ways? | Yes > May be omitted
- (end) Confirm the receivables
```

</MultipleChoice>

### Issuers: PCAOB Standards {/* #issuers-pcaob-as-2310 */}

<Picture name="bank" />

PCAOB standards require the auditor of an issuer to:

- **Confirm cash and cash equivalents held by third parties**, or obtain the evidence by **directly accessing** the information held by a knowledgeable external source (for example, through an arrangement in which the auditor, not the company, retrieves the bank's records)
- **Confirm accounts receivable** or use direct access. If neither is feasible, the auditor performs other substantive procedures, including tests of details that obtain external evidence indirectly, such as examining subsequent cash receipts and comparing them with remittance advices and shipping documents.
- **Control** the selection, sending, and receipt of confirmation requests
- Use **negative confirmations only together with other substantive procedures**, never as the only evidence

If the auditor responds to a significant risk involving cash or receivables without confirming or using direct access, the auditor must communicate that response to the audit committee.

<MultipleChoice id="MCQ-AUD-00563">

Polar Inc. is an issuer with a December 31, Year 2, year-end. It holds cash at two banks and invests its excess cash in a money market account with a broker. The auditor has assessed the risk of material misstatement of cash as low. Under PCAOB auditing standards, which of the following procedures would meet the auditor's requirement for these balances?

- Inspecting the year-end statements that Polar's treasurer downloads and sends to the auditor
  > Statements that pass through Polar's hands do not come directly from the bank or the broker. PCAOB standards require confirmation or the auditor's own direct access to the information the external source holds.
- Omitting confirmation, since the risk is low and analytical procedures address it
  > A low-risk exception exists only in the AICPA's presumption to confirm receivables for a nonissuer. PCAOB standards have no such exception for cash held by third parties.
- [o] Retrieving the balances from each institution's system through access the auditor controls
  > Directly accessing the information a knowledgeable external source holds, with the auditor rather than Polar retrieving it, is an accepted alternative to confirmation under PCAOB standards.
- Agreeing the balances to Polar's bank reconciliations and its general ledger
  > Reconciliations and the ledger are Polar's own records, so agreeing them to each other provides no evidence from outside Polar.

PCAOB standards require the auditor of an issuer to confirm cash and cash equivalents held by third parties, or to obtain the evidence by directly accessing information held by a knowledgeable external source, as when the auditor, not the company, retrieves the institution's records. Documents that pass through the company's hands and the company's own reconciliations do not meet the requirement. The AICPA exceptions for an immaterial balance, ineffective procedures, or low risk apply to the presumption to confirm receivables in a nonissuer audit, not to cash under PCAOB standards, so the low assessed risk does not change the answer.

```drawing
id: FIG-AUD-00917
# Direct access never goes through Polar
text: The path of three pieces of evidence to the auditor. Direct access goes straight from the bank or broker to the auditor. The statements that the treasurer downloads pass through Polar. Polar's reconciliation starts at Polar.
svg h=280
<text x="540" y="36" class="ax" text-anchor="start">Bank or broker</text><text x="1110" y="36" class="ax" text-anchor="middle">Polar</text><text x="1680" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="100">Direct access</text><path d="M560 86H1660" stroke="var(--green)" stroke-width="5" /><circle cx="560" cy="86" r="13" fill="var(--green)" /><circle cx="1660" cy="86" r="13" fill="var(--green)" /><text x="0" y="178">Downloaded statements</text><path d="M560 164H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="560" cy="164" r="13" fill="var(--quiet)" /><circle cx="1110" cy="164" r="13" fill="var(--quiet)" /><circle cx="1660" cy="164" r="13" fill="var(--quiet)" /><text x="0" y="256">Reconciliation</text><path d="M1110 242H1660" stroke="var(--quiet)" stroke-width="5" /><circle cx="1110" cy="242" r="13" fill="var(--quiet)" /><circle cx="1660" cy="242" r="13" fill="var(--quiet)" />
[phone]
svg h=412
<text x="0" y="36" class="ax" text-anchor="start">Bank or broker</text><text x="380" y="36" class="ax" text-anchor="middle">Polar</text><text x="760" y="36" class="ax" text-anchor="end">Auditor</text><text x="0" y="110">Direct access</text><path d="M20 148H740" stroke="var(--green)" stroke-width="5" /><circle cx="20" cy="148" r="13" fill="var(--green)" /><circle cx="740" cy="148" r="13" fill="var(--green)" /><text x="0" y="228">Downloaded statements</text><path d="M20 266H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="20" cy="266" r="13" fill="var(--quiet)" /><circle cx="380" cy="266" r="13" fill="var(--quiet)" /><circle cx="740" cy="266" r="13" fill="var(--quiet)" /><text x="0" y="346">Reconciliation</text><path d="M380 384H740" stroke="var(--quiet)" stroke-width="5" /><circle cx="380" cy="384" r="13" fill="var(--quiet)" /><circle cx="740" cy="384" r="13" fill="var(--quiet)" />
```

</MultipleChoice>

---

## Forms of Confirmation Requests {/* #forms-of-confirmation-requests */}

### Positive Confirmations {/* #positive-confirmations */}

A **positive confirmation** asks the confirming party to respond **in every case**, whether or not it agrees.

- A **blank (open) form** gives no amount and asks the respondent to fill in the balance. It is **more reliable**, because the respondent cannot simply sign next to the auditor's number, but it usually gets **fewer responses** because it takes more effort.
- A **formatted (closed) form** shows the recorded balance and asks the respondent to agree or describe any difference. It gets more responses, but a busy respondent may sign without checking.

Say that Koala Stores owes Bear Co. \$42,000 according to Bear's records. The two forms put the question to Koala in different ways:

```drawing
id: FIG-AUD-00205
# The same balance, asked in two ways
text: Two confirmation requests from Bear Co. to its customer, Koala Stores. The blank form leaves the amount empty for Koala to fill in, so Koala has to look it up. The formatted form states the $42,000 in Bear's records and asks whether Koala agrees, which it could sign without checking.
slide: aud/8.7/forms
[left 50]
doc Blank form ;; To Koala Stores
- Amount you owed Bear Co. on December 31 | $______
note Fewer replies, better evidence ;; Koala has to look it up
[right]
doc Formatted form ;; To Koala Stores
- Amount you owed Bear Co. on December 31 | $42,000
- Do you agree? | Yes / No
note More replies, weaker evidence ;; Koala could sign without checking
```

<MultipleChoice id="MCQ-AUD-00564">

Kodiak Corp.'s auditor is considering blank positive confirmation forms for receivables. Compared with formatted forms, which show the balance owed, how do blank forms affect the reliability of each response and the expected response rate, respectively?

- Lower; lower
  > A blank form is the more reliable of the two positive forms, because the customer must supply the balance from its own records rather than agree to Kodiak's figure.
- Lower; higher
  > This reverses both effects. It describes the formatted form compared with the blank one: easier to answer, but a busy respondent may sign without checking.
- [o] Higher; lower
  > The customer cannot simply sign next to the auditor's number, so each reply is more reliable, but the extra effort means fewer customers respond.
- Higher; higher
  > A blank form is more reliable, but it takes the respondent more effort to look up and write in the balance, so it usually draws fewer responses, not more.

Both forms are positive confirmations, so the auditor expects a reply in every case and follows up on nonresponses. A blank (open) form gives no amount, so a reply reflects the customer's own records and is more reliable, but it takes more effort and usually gets fewer responses. A formatted (closed) form gets more responses, but a respondent may agree to the amount shown without checking it.

```drawing
id: FIG-AUD-00918
# The form that is harder to answer is the better evidence
text: A table. The customer has to, Blank form: Look up the amount; Formatted form: Agree to the amount. Replies, Blank form: Fewer; Formatted form: More. Each reply is, Blank form: More reliable; Formatted form: Less reliable.
table | Blank form | Formatted form
- The customer has to | Look up the amount | Agree to the amount
- Replies | __Fewer__ | More
- Each reply is | __More reliable__ | Less reliable
```

</MultipleChoice>

#### Confirming Invoices Instead of Balances {/* #confirming-invoices-instead-of-balances */}

<Picture name="invoice" />

A request works only if the confirming party can answer it. In designing a positive request, the auditor considers what the respondent's own records can readily show. Some customers, especially large companies and governments, pay through **voucher systems** that track each invoice separately and never compute a running balance owed to each supplier. Asked to confirm a total balance, such a customer often cannot answer, or answers without really checking.

For these customers the auditor can ask instead about the **individual invoices** that make up the balance: their numbers, dates, and amounts, and whether each was unpaid at year-end. More customers reply, and each reply is more reliable, because the respondent is checking something its records actually contain. The auditor covers any part of the balance the request leaves out with other procedures, such as examining payments received after year-end.

**Example:** Bear Co. sells to Grizzly County, which pays suppliers invoice by invoice through a voucher system. Bear's \$240,000 receivable from the county consists of four invoices. Rather than asking the county to confirm the \$240,000 total, the auditor lists the four invoices on the request and asks the county to confirm that each was open at December 31.

<MultipleChoice id="MCQ-AUD-00565">

Polar Inc.'s auditor sends positive requests asking customers to confirm their year-end balances. Several of Polar's largest customers, which owe \$1,800,000 in total, have replied in past years that their payment systems track open invoices individually and cannot report a total balance owed to one supplier. How should the auditor most likely design the requests to those customers?

- As negative requests, so that the customers need to reply only if they disagree
  > Negative requests treat silence as agreement, which tells the auditor little when respondents cannot easily check what they are asked. These are also large balances, not small, homogeneous ones.
- As blank requests, asking each customer to fill in the balance it owes Polar
  > A blank request still asks for a total balance, which these customers' systems cannot produce, so it would draw even fewer useful replies.
- As the same balance requests, followed by alternative procedures if unanswered
  > This plans for nonresponses instead of designing a request the customers can answer, giving up external evidence the auditor could have obtained.
- [o] As requests listing the open invoices, asking the customers to confirm each
  > A request is designed around what the respondent can confirm. Customers that track invoices individually can confirm each open invoice from their own records.

In designing a confirmation request, the auditor considers whether the confirming party can readily confirm or provide the information requested. Customers whose payment systems track invoices individually often cannot confirm a total balance, so the auditor lists the open invoices that make up the balance and asks the customer to confirm each. The replies are more likely to come back and more reliable, because the customers check them against their own records. Negative and blank requests do not solve the problem, and planning on alternative procedures gives up evidence the auditor could have obtained.

```drawing
id: FIG-AUD-00919
# Ask for what the customer's system can answer
text: Two requests to the same large customer. One asks for the total balance that it owes Polar, which its system cannot report. The other lists its open invoices and asks about each one, which it can look up.
[left 50]
doc One total ;; To a large customer
- Balance that you owe Polar | $______
note The system cannot report it
[right]
doc A list of invoices ;; To the same customer
- First open invoice | Yes / No
- Second open invoice | Yes / No
note __Each one can be looked up__
```

</MultipleChoice>

### Negative Confirmations {/* #negative-confirmations */}

<Picture name="unread" />

A **negative confirmation** asks the confirming party to respond **only if it disagrees**. Silence is treated as agreement, which is the weakness: the auditor cannot tell whether a recipient checked the balance and agreed, or never opened the request.

Under AICPA standards, negative confirmations may be the **sole** substantive procedure for an assertion only when **all** of these conditions are met:

1. The risk of material misstatement is assessed as **low**, and the auditor has obtained evidence that the relevant controls operate effectively
2. The population consists of a **large number of small, homogeneous** balances or transactions
3. A **very low exception rate** is expected
4. The auditor knows of no circumstances that would cause recipients to **disregard** the requests

Under PCAOB standards, negative confirmations are never enough on their own.

| Feature | Positive (Blank) | Positive (Formatted) | Negative |
|---|---|---|---|
| **Reliability** | Highest | High | Lowest |
| **Response rate** | Lower | Higher | Not applicable (silence counts as agreement) |
| **Best for** | High-risk, material balances | Most balances | Large populations of small, low-risk balances |
| **Nonresponses** | Follow up; alternative procedures | Follow up; alternative procedures | No individual follow-up, but the overall lack of exceptions is less persuasive |

<MultipleChoice id="MCQ-AUD-00566">

Polar Inc., an issuer, has 4,000 small, similar receivables with a low assessed risk of misstatement, effective controls, a very low expected exception rate, and no reason to expect customers to ignore requests. How may the auditor use negative confirmations for these accounts?

- As the only substantive procedure, because all four conditions are met
  > The four conditions come from the AICPA standards for nonissuers. PCAOB standards never allow negative confirmations to be the only substantive procedure.
- [o] Only together with other substantive procedures for the same accounts
  > PCAOB standards permit negative requests for an issuer but treat them as weak evidence, so they must be combined with other substantive procedures, such as examining subsequent cash receipts.
- Not at all, because PCAOB standards require a positive request to every customer
  > PCAOB standards do not require a positive request to every customer or forbid negative requests. They limit how much the auditor can rely on them.
- Only after telling the audit committee that positive requests were not used
  > The audit committee communication under PCAOB standards concerns a significant risk involving cash or receivables that was addressed without confirmation or direct access. It does not govern negative requests.

AICPA standards let negative confirmations stand alone when four conditions are all met: a low assessed risk with evidence that the relevant controls operate effectively, a large number of small, homogeneous balances, a very low expected exception rate, and no reason to expect recipients to disregard the requests. PCAOB standards have no such exception. For an issuer, negative requests are always supplemented by other substantive procedures, because silence does not show that anyone checked the balance.

```drawing
id: FIG-AUD-00920
# For an issuer, the four conditions do not matter
text: Questions in order. Is the client an issuer? (Polar is). If yes: Always add other procedures. Are all four conditions met? If no: Add other procedures. At the end: Negative requests may stand alone.
fork
- Is the client an issuer? ;; Polar is | Yes > __Always add other procedures__
- Are all four conditions met? | No > Add other procedures
- (end) Negative requests may stand alone
```

</MultipleChoice>

---

## What Auditors Commonly Confirm {/* #what-auditors-commonly-confirm */}

| Account | Confirmed With | Typical Information |
|---|---|---|
| **Cash** | Banks and other financial institutions | Balances, loans, lines of credit, compensating balances, collateral |
| **Accounts receivable** | Customers | Balances, invoice amounts, terms, disputed items, side agreements |
| **Accounts payable** | Vendors, especially major suppliers even if the recorded balance is small or zero | Amounts owed; mainly tests **completeness**, so blank forms are common |
| **Loans and notes payable** | Lenders | Principal, interest rate, maturity, collateral, covenants, guarantees |
| **Investments** | Custodians, brokers | Securities held and their quantities |
| **Inventory held by others** | Warehouses, consignees | Quantities held for the entity |

Letters to the entity's lawyers about litigation are a related form of external evidence, covered in [Litigation, Claims, and Assessments](../auditing-specific-accounts-and-transactions/litigation-claims-and-assessments.md).

**Example:** Bear Co., a nonissuer, has three banks and 365 customers. The auditor sends positive confirmations to all three banks, positive confirmations to the 25 largest customers (78% of receivables), and negative confirmations to the other 340 customers, whose balances are all under \$5,000. The negative requests are acceptable as the only substantive procedure for those small balances because all four conditions are met: the auditor assessed the risk as low and tested controls over billing and cash receipts, the balances are small and similar, few exceptions are expected, and nothing suggests customers would ignore the requests. If Bear Co. were an issuer, the negative requests would have to be combined with other substantive procedures.

```drawing
id: FIG-AUD-00206
# 25 of Bear's 365 customers owe most of its receivables
text: Two bars. The first splits Bear Co.'s 365 customers into 25 that get positive requests and 340 that get negative ones. The second splits its receivables: the 25 customers owe 78% of them, and the 340 owe the other 22%. Under the AICPA's rules, the negative requests may stand alone for the 340, because all four conditions are met. Under the PCAOB's, they never may.
stack max=365 365 customers
- green 25 25
- gray 340 340 ;; Negative requests alone, which the AICPA allows here and the PCAOB never does
stack max=100 What they owe
- green 78 78% ;; Positive requests to the 25 largest
- gray 22 22% ;; The other 340
```

<MultipleChoice id="MCQ-AUD-00567">

The auditor of Panda Industries is concerned that Panda understated its accounts payable at year-end to improve its current ratio before a loan renewal. The auditor decides to send confirmation requests to vendors. Which vendors should the auditor select?

- [o] Major suppliers during the year, even those with zero recorded balances
  > A vendor that sold a lot to Panda but shows a small or zero balance is where an unrecorded liability would hide, so selecting by volume of business tests completeness.
- Vendors with the largest balances on Panda's year-end accounts payable listing
  > Selecting from the largest recorded balances tests existence. A liability that was never recorded cannot be selected from the listing.
- A random sample of vendors drawn from Panda's year-end accounts payable listing
  > Any sample drawn from the listing starts with recorded amounts, so it cannot reveal liabilities that are missing from it.
- Vendors whose recorded balances already agree with their monthly statements
  > Balances that already agree with vendor statements add little evidence, and the selection still starts from recorded amounts rather than from Panda's suppliers.

The risk is understatement, so the relevant assertion is completeness, and the sample must come from a source that includes liabilities missing from the records. For payables that source is the list of vendors Panda does business with, so the auditor confirms major suppliers, including those with small or zero recorded balances. The requests usually ask the vendor to state the balance (a blank form) rather than agree to Panda's figure. The auditor also searches for unrecorded liabilities by examining payments after year-end.

```drawing
id: FIG-AUD-00921
# A payable left out is not on Panda's own list
text: Two lists. Panda's suppliers during the year include one that is not on the year-end payables listing. Going from the suppliers to the listing finds it. A selection made from the listing never would.
svg h=350
<text x="0" y="38" font-weight="600">Suppliers</text><path d="M0 58H560" stroke="var(--text)" stroke-width="3" /><text x="1120" y="38">Payables listing</text><path d="M1120 58H1680" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="560" height="40" fill="var(--line)" /><rect x="1120" y="78" width="560" height="40" fill="var(--line)" /><path d="M574 98H1106M1092 86L1106 98L1092 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="560" height="40" fill="var(--line)" /><rect x="1120" y="134" width="560" height="40" fill="var(--line)" /><path d="M574 154H1106M1092 142L1106 154L1092 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="560" height="40" fill="var(--green)" /><rect x="1122" y="192" width="556" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><path d="M574 210H1106M1092 198L1106 210L1092 222" fill="none" stroke="var(--green)" stroke-width="4" /><rect x="0" y="246" width="560" height="40" fill="var(--line)" /><rect x="1120" y="246" width="560" height="40" fill="var(--line)" /><path d="M574 266H1106M1092 254L1106 266L1092 278" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="302" width="560" height="40" fill="var(--line)" /><rect x="1120" y="302" width="560" height="40" fill="var(--line)" /><path d="M574 322H1106M1092 310L1106 322L1092 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small A selection from the payables listing would never include the missing one.
[phone]
svg h=350
<text x="0" y="38" font-weight="600">Suppliers</text><path d="M0 58H290" stroke="var(--text)" stroke-width="3" /><text x="470" y="38">Payables listing</text><path d="M470 58H760" stroke="var(--text)" stroke-width="3" /><rect x="0" y="78" width="290" height="40" fill="var(--line)" /><rect x="470" y="78" width="290" height="40" fill="var(--line)" /><path d="M304 98H456M442 86L456 98L442 110" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="134" width="290" height="40" fill="var(--line)" /><rect x="470" y="134" width="290" height="40" fill="var(--line)" /><path d="M304 154H456M442 142L456 154L442 166" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="190" width="290" height="40" fill="var(--green)" /><rect x="472" y="192" width="286" height="36" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 9" /><path d="M304 210H456M442 198L456 210L442 222" fill="none" stroke="var(--green)" stroke-width="4" /><rect x="0" y="246" width="290" height="40" fill="var(--line)" /><rect x="470" y="246" width="290" height="40" fill="var(--line)" /><path d="M304 266H456M442 254L456 266L442 278" fill="none" stroke="var(--quiet)" stroke-width="4" /><rect x="0" y="302" width="290" height="40" fill="var(--line)" /><rect x="470" y="302" width="290" height="40" fill="var(--line)" /><path d="M304 322H456M442 310L456 322L442 334" fill="none" stroke="var(--quiet)" stroke-width="4" />
small A selection from the payables listing would never include the missing one.
```

</MultipleChoice>

### Confirming Terms and Side Agreements {/* #confirming-terms-and-side-agreements */}

<Picture name="customer-lunch" />

Confirmations are not limited to balances. A request can ask the confirming party about the **terms** of a contract or transaction, such as delivery terms, rights of return, payment terms, or a bill-and-hold arrangement, and about the **absence** of conditions that would change the accounting. A side agreement is the classic example: an understanding outside the written contract that lets a customer return unsold goods or delay payment until it resells them. A balance confirmation can come back in full agreement while a side agreement makes the revenue premature. When the risk lies in the terms, as it often does with the presumed fraud risk in revenue recognition, the auditor confirms the terms, including that no side agreements exist.

Who receives the request matters as much as what it asks. Responses are more relevant and reliable when the request goes to someone at the confirming party who is **knowledgeable** about the information being confirmed. A customer's accounts payable clerk can confirm an amount owed but may know nothing of terms negotiated by the purchasing director, so a request about terms goes to the person who negotiated or approved them.

**Example:** In the last week of the year, Grizzly Inc. recorded \$2.5 million of sales to two distributors, double their usual orders. The auditor sends each distributor's purchasing director a request that states the contract terms and asks the director to confirm them and to state whether any other agreement allows returns, price reductions, or delayed payment.

<MultipleChoice id="MCQ-AUD-00568">

Kodiak Corp., whose sales director earns a revenue bonus, recorded unusually large year-end sales to a new distributor, which has confirmed the balance it owes. Which of the following procedures would best address the risk that the sales should not have been recognized?

- [o] Confirming the sale terms, including that no side agreements exist
  > A balance confirmation can agree while a side agreement, such as a right to return unsold goods, makes the revenue premature. Confirming the terms and the absence of side agreements addresses that risk directly.
- Sending a second balance confirmation to a different employee
  > Another balance confirmation repeats evidence the auditor already has. The risk lies in the terms of the sales, not in the amount owed.
- Examining Kodiak's sales invoices and shipping documents for the sales
  > Kodiak's own documents show that goods were billed and shipped. They would not reveal an agreement made outside the written contract.
- Obtaining the sales director's written statement that the sales are final
  > A statement from the person whose bonus depends on the sales is weak evidence and cannot replace evidence from the distributor.

A balance confirmation shows that the distributor agrees it owes the amount, but it says nothing about terms that could make the revenue premature, such as a right to return unsold goods or to delay payment until the goods are resold. Large year-end sales to a new customer, with a bonus tied to revenue, point to that risk. Confirming the relevant terms, and the absence of side agreements, with someone at the distributor who knows the arrangement addresses it directly. Kodiak's own invoices and shipping documents show what was billed and shipped, not what was agreed outside the written contract.

```drawing
id: FIG-AUD-00922
# A balance can be right, and the sale still too early
text: A table. Do you owe this amount?, Balance: Yes; Terms: Yes. May you return the goods?, Balance: Not asked; Terms: Yes. May you pay after you resell them?, Balance: Not asked; Terms: Yes.
table What the distributor is asked | Balance | Terms
- Do you owe this amount? | Yes | Yes
- May you return the goods? | __=yellow Not asked__ | Yes
- May you pay after you resell them? | __=yellow Not asked__ | Yes
[phone]
table Is it asked? | Balance | Terms
- Do you owe it? | Yes | Yes
- May you return it? | __=yellow No__ | Yes
- May you pay later? | __=yellow No__ | Yes
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00569">

Bear Co.'s auditor wants to confirm the terms of a bill-and-hold arrangement under which a major customer asked Bear to store \$800,000 of finished goods until the customer's new warehouse opens. To whom at the customer should the auditor most appropriately address the confirmation request?

- The accounts payable clerk who processes Bear's invoices
  > The clerk can confirm amounts billed and paid but is unlikely to know the storage and delivery terms the customer negotiated.
- The receiving supervisor at the customer's current warehouse
  > A receiving supervisor sees goods that arrive. These goods have not been delivered, and the supervisor would not know the terms under which Bear holds them.
- [o] The operations director who negotiated the arrangement
  > Responses are more relevant and reliable when the request goes to someone knowledgeable about the information being confirmed, here the person who negotiated the terms.
- Bear's sales manager who handles the customer's account
  > Bear's own employee is not a confirming party. A reply from inside Bear is not an external confirmation.

Responses to confirmation requests are more relevant and reliable when the request goes to a person at the confirming party who is knowledgeable about the information to be confirmed. The terms of a bill-and-hold arrangement, such as whether the customer asked for it and when delivery will occur, are known to whoever negotiated them, here the operations director. An accounts payable clerk or a receiving supervisor sees only part of the transaction, and Bear's own sales manager cannot provide external evidence.

```drawing
id: FIG-AUD-00923
# Who at the customer knows the whole arrangement?
text: Payables clerk: Sees the invoices. Receiving supervisor: Sees what arrives. Operations director: Agreed on the terms.
cards h=210
- ![brown-clerk] Payables clerk ;; Sees the invoices
- ![shipping-log] Receiving supervisor ;; Sees what arrives
- ![handshake] __Operations director__ ;; Agreed on the terms
```

</MultipleChoice>

---

## Maintaining Control Over the Process {/* #maintaining-control-over-the-process */}

<Picture name="ash-offers" />

The value of a confirmation depends on management having no opportunity to intercept, alter, or fabricate it. The auditor must therefore **control the process from start to finish**:

- The auditor selects the items, prepares the requests, and sends them **directly** to the confirming parties. The client may authorize the request (banks often require the customer's consent), but the client does not send it.
- The auditor verifies addresses and contact details **independently**, for example against the respondent's website, rather than relying only on a list from management.
- Responses go **directly to the auditor**, never to the client.

A client who insists on mailing the requests, or a response that arrives at the client's office, undermines the evidence.

```drawing
id: FIG-AUD-00207
# The request and the reply never pass through the client
text: The auditor picks the balances, checks the addresses, and sends the request straight to the bank or customer, which answers from its own records and sends the reply straight back to the auditor. The client may authorize the request, which banks often require, but never sends it.
slide: aud/8.7/direct
svg h=640
<picture name="audit" x="210" y="210" width="220" height="210" /><text x="210" y="266" text-anchor="middle" font-weight="500">The auditor</text><text x="210" y="316" text-anchor="middle" class="ax">Picks the balances and</text><text x="210" y="362" text-anchor="middle" class="ax">checks the addresses</text>
<picture name="teller" x="1430" y="210" width="230" height="200" /><text x="1430" y="266" text-anchor="middle" font-weight="500">The bank or customer</text><text x="1430" y="316" text-anchor="middle" class="ax">Answers from its</text><text x="1430" y="362" text-anchor="middle" class="ax">own records</text>
<picture name="office" x="820" y="520" width="200" height="190" /><text x="820" y="576" text-anchor="middle" font-weight="500">The client</text><text x="820" y="626" text-anchor="middle" class="ax">May authorize it, but never sends it</text>
<pointer from="340 96" to="1290 96" class="green" bend="-0.04" /><text x="820" y="42" text-anchor="middle">1. The request</text>
<pointer from="1290 136" to="340 136" class="green" bend="-0.04" /><text x="820" y="212" text-anchor="middle">2. The reply</text>
<pointer from="930 430" to="1270 376" class="gray" bend="0.12" />
[phone]
svg w=760 h=990
<picture name="audit" x="84" y="160" width="160" height="160" /><text x="190" y="56" font-weight="500">The auditor</text><text x="190" y="104" class="ax">Picks the balances and</text><text x="190" y="150" class="ax">checks the addresses</text>
<picture name="teller" x="84" y="590" width="160" height="146" /><text x="190" y="504" font-weight="500">The bank or customer</text><text x="190" y="552" class="ax">Answers from its own records</text>
<picture name="office" x="84" y="984" width="160" height="150" /><text x="190" y="880" font-weight="500">The client</text><text x="190" y="928" class="ax">May authorize the request,</text><text x="190" y="974" class="ax">but never sends it</text>
<pointer from="62 180" to="62 426" class="green" bend="0.06" /><text x="190" y="290">1. The request goes down</text>
<pointer from="106 426" to="106 180" class="green" bend="0.06" /><text x="190" y="348">2. The reply comes back</text>
<pointer from="84 812" to="84 612" class="gray" bend="0.08" />
```

Peregrine Financial Group, a futures broker that held its customers' money, shows what happens when the client is allowed in. In the audit for 2011, [the CFTC found](https://www.cftc.gov/PressRoom/PressReleases/6675-13), its auditor "relied on Peregrine's accounting staff to prepare the confirmation request and identify the proper recipient." According to the CFTC, the request went to "a post office box that was secretly controlled by" its chief executive, who forged a bank employee's signature and confirmed a false balance. In July 2012, [the CFTC said](https://www.cftc.gov/PressRoom/PressReleases/6300-12), Peregrine claimed to hold more than \$220 million of its customers' money and held about \$5.1 million.

<MultipleChoice id="MCQ-AUD-00570">

While preparing confirmation requests for Grizzly Inc.'s receivables, the auditor notices that Grizzly's customer list gives a post office box in the same city as Grizzly's headquarters as the address of a large new customer, whose balance is \$260,000. Grizzly's controller offers to mail all the requests to save the auditor time. Which of the following actions is most appropriate?

- [o] Verify the customer's address from a source independent of Grizzly
  > Management could supply an address it controls. Checking the address against a source outside Grizzly keeps the request from being intercepted and the response from being fabricated.
- Send the request to the address on Grizzly's list, since Grizzly authorized the request
  > The client may authorize a request, but the auditor does not rely only on management's list for contact details, especially when an address looks unusual.
- Accept the controller's offer, provided the auditor prepares and signs each request
  > Preparing the requests is not enough. The auditor sends them directly, because a client who mails them has a chance to intercept or alter them.
- Ask Grizzly's sales manager to confirm that the address belongs to the customer
  > The sales manager works for Grizzly, so the answer is not independent of management and does nothing to rule out an address that Grizzly controls.

The value of a confirmation depends on the auditor controlling the process from start to finish: selecting the items, preparing the requests, verifying addresses and contact details independently, sending the requests directly, and receiving the responses directly. A post office box near the client's own office, given for a large new customer, could route the request back to someone at Grizzly, as it would for a fictitious sale. The auditor checks the address against a source outside Grizzly before sending, and mails the request itself rather than accepting the controller's offer.

```drawing
id: FIG-AUD-00924
# Who would open the request at that post office box?
text: The address on Grizzly's list: A real customer: Answers from its own records; Someone at Grizzly: Confirms a false sale.
tree
- The address on Grizzly's list
  - A real customer ;; Answers from its own records
  - __=yellow Someone at Grizzly__ ;; Confirms a false sale
```

</MultipleChoice>

### Electronic Confirmations and Intermediaries {/* #electronic-confirmations-and-intermediaries */}

<Picture name="laptop" />

Most bank confirmations, and many receivable confirmations, now go through **secure electronic platforms** operated by **intermediaries**. These are fast, leave a complete audit trail, and reduce the risk of interception. They do not remove the auditor's responsibility. The auditor evaluates the intermediary's controls over the process (often using its SOC report), how it authenticates respondents, and whether it has any relationship with the entity that could compromise the responses. The auditor also evaluates **intermediary override risk**, including whether management or another party could intercept, reroute, or manipulate requests and replies through the intermediary channel (for example, by substituting unauthorized respondent contacts or overriding platform controls).

<MultipleChoice id="MCQ-AUD-00571">

Bear Co.'s auditor sends its bank confirmation requests through a secure electronic platform operated by an intermediary, which forwards each request to the bank and returns the bank's response to the auditor. The platform keeps a complete record of every request and response. Which of the following is the auditor's responsibility for these confirmations?

- None beyond reading the responses, since the intermediary is responsible for the process
  > Using an intermediary does not shift responsibility for the evidence. The auditor still has to be satisfied that the process produces reliable responses.
- Mailing paper confirmations to each bank as well, to corroborate the electronic responses
  > Paper requests are for respondents that are not on a platform. Nothing requires sending both, and a well-controlled platform reduces the risk of interception.
- Having Bear's management evaluate the platform, since Bear authorized the requests
  > Bear may authorize the requests, but evaluating whether the evidence is reliable is the auditor's job, not management's.
- [o] Evaluating the intermediary's controls, such as by using its SOC report
  > The auditor evaluates the intermediary's controls over the process, how it authenticates respondents, and whether it has any relationship with Bear that could compromise the responses.

Electronic platforms are fast, leave a complete audit trail, and reduce the risk of interception, but they do not remove the auditor's responsibility. The auditor evaluates the intermediary's controls over the confirmation process, often using a SOC report on the intermediary, along with how it authenticates respondents and whether it has any relationship with the entity that could compromise the responses. The audit trail is useful, but it does not show that the responses came from the banks.

```drawing
id: FIG-AUD-00925
# The platform handles the request and the reply
text: A timeline. Auditor: Sends. Platform. Bank: Replies. Platform. Auditor: Receives. Its SOC report helps the auditor to evaluate its controls.
timeline 0..4 pad=60
- 0 w=300 Auditor ;; Sends
- 1 w=300 __Platform__
- 2 w=300 Bank ;; Replies
- 3 w=300 __Platform__
- 4 w=300 Auditor ;; Receives
small Its SOC report helps the auditor to evaluate its controls.
```

</MultipleChoice>

### Paper Confirmations {/* #paper-confirmations */}

Paper confirmations are still used when respondents are not on an electronic platform. The auditor mails them directly, with return envelopes addressed to the auditor, and is alert to signs that a response was altered or did not come from the expected party.

---

## When Management Refuses to Allow a Confirmation {/* #when-management-refuses-to-allow-a-confirmation */}

Sometimes management asks the auditor not to confirm a particular balance. The auditor must:

1. **Ask why**, and seek evidence about whether the reason is valid and reasonable (for example, an ongoing legal dispute with the customer)
2. **Evaluate the implications** for the assessed risk of material misstatement, including the risk of **fraud**, and for the other procedures planned
3. **Perform alternative procedures** to obtain relevant and reliable evidence

<Picture name="says-no" />

If the refusal is **unreasonable**, or alternative procedures cannot provide sufficient evidence, the auditor communicates the matter to those charged with governance and considers the effect on the audit and the opinion. When alternative procedures fail, that usually means a **scope limitation**, which leads to a qualified opinion or a disclaimer. When they succeed, an unreasonable refusal still goes to those charged with governance, but it does not by itself limit the scope of the audit.

**Example:** Grizzly Inc.'s management refuses to let the auditor confirm balances with its five largest customers, saying the customers would take their business elsewhere if they received audit confirmations. The auditor finds the explanation unreasonable, because confirmations are routine business practice, and tells the audit committee. Alternative procedures (subsequent cash receipts, shipping documents, contracts) do not provide enough evidence for these material balances, so the auditor issues a qualified opinion because of the scope limitation.

```drawing
id: FIG-AUD-00208
# After a refusal, the other evidence decides
text: Two outcomes after management refuses to allow a confirmation. If alternative procedures give enough evidence, the refusal does not by itself limit the scope of the audit, but an unreasonable one still goes to those charged with governance. If they do not, as at Grizzly, the auditor tells those charged with governance, and the usual result is a scope limitation, with a qualified opinion or a disclaimer.
slide: aud/8.7/refuse/2
buckets
- Alternative procedures give enough evidence
  - No scope limitation from the refusal alone
  - If it was unreasonable, tell those charged with governance
- They do not, as at Grizzly
  - Tell those charged with governance
  - Usually a scope limitation: __=yellow a qualified opinion or a disclaimer__
```

<MultipleChoice id="MCQ-AUD-00572">

The auditor of Grizzly Inc., a nonissuer, selects a \$350,000 receivable from Kodiak Corp. for confirmation. Grizzly's management asks the auditor not to send the request, explaining that Grizzly is suing Kodiak over the invoices that make up the balance and that Grizzly's lawyers have asked that all contact with Kodiak go through counsel. What should the auditor do?

- Express a qualified opinion because of the scope limitation
  > A refusal leads to a scope limitation only if alternative procedures cannot provide sufficient evidence, and the auditor has not yet performed them.
- [o] Seek evidence about the reason, then perform alternative procedures
  > The auditor asks why, seeks evidence that the reason is valid (for example, by inspecting the court filings), evaluates the effect on assessed risks, including fraud risk, and performs alternative procedures.
- Send the request anyway, since the auditor controls the confirmation process
  > Controlling the process means the auditor sends and receives the requests itself. It does not mean overriding management's request without evaluating it.
- Withdraw from the engagement, since management has limited the audit's scope
  > Withdrawal is far too severe a response to a refusal with a plausible, verifiable reason. The auditor evaluates the reason and seeks other evidence first.

When management refuses to let the auditor confirm a balance, AICPA standards require the auditor to inquire about the reasons and seek evidence about their validity and reasonableness, evaluate the implications for the assessed risks of material misstatement (including fraud) and for other procedures, and perform alternative procedures. Pending litigation is a common, reasonable reason, and court filings can corroborate it. Only if the refusal is unreasonable or alternative procedures fail does the auditor communicate with those charged with governance and determine the implications for the audit and the opinion, and only failed alternative procedures lead to a scope limitation. The dispute also raises a valuation question, which the auditor addresses through the legal letter and an evaluation of collectibility.

```drawing
id: FIG-AUD-00926
# A good reason still leaves the balance to test
text: Questions in order. Is the reason valid? (Court filings can show it). If no: Tell those charged with governance. Do other procedures give the evidence? If no: A scope limitation. At the end: Go on with the audit.
fork
- Is the reason valid? ;; Court filings can show it | No > Tell those charged with governance
- Do other procedures give the evidence? | No > A scope limitation
- (end) Go on with the audit
```

</MultipleChoice>

---

## Evaluating Responses {/* #evaluating-responses */}

### Is the Response Reliable? {/* #is-the-response-reliable */}

<Picture name="ash-reply" />

Before relying on a response, the auditor considers whether it really came from the confirming party and reached the auditor directly. A response from an unexpected email address, a reply routed through the client, or signs of alteration call for follow-up, such as contacting the confirming party directly. An **oral** response is not an external confirmation. Restrictive language or a disclaimer in a response may also limit how much the auditor can rely on it.

<RealExample logos="parmalat, bank-of-america" title="A bank confirmation that the SEC called forged">

A forged reply can look exactly like a real one. In 2003, [the SEC alleged](https://www.sec.gov/litigation/complaints/comp18527.htm) that Parmalat, an Italian dairy company, had reported 3.95 billion euros of cash and securities, about \$4.9 billion, in an account at Bank of America in New York. A subsidiary's auditors, it said, had relied on a confirmation that seemed to come from the bank. According to the complaint, "The accounts and assets did not exist and the purported confirmation had been forged."

</RealExample>

<Picture name="bank-visit" />

Going back to the source is how such replies are caught. In 2011, the auditor of Longtop Financial Technologies, a Chinese software company listed in New York, already had the banks' written replies when it decided to visit some of the banks. There it learned, [the auditor wrote](https://www.sec.gov/Archives/edgar/data/1412494/000095012311052882/d82501exv99w2.htm), that "confirmation replies previously received were said to be false." By its account, it began a second round of confirmations on May 17, which company officials stopped within hours. Five days later it resigned, citing "the deliberate interference by the management in our audit process."

<MultipleChoice id="MCQ-AUD-00573">

Panda Industries' auditor emails a positive confirmation request to a customer's accounts payable department, at an address the auditor took from the customer's website. A reply agreeing with Panda's recorded balance of \$85,000 arrives a day later from a free webmail account whose name resembles the customer's, not from the customer's own domain. What should the auditor do next?

- [o] Contact the customer directly to verify that it sent the reply
  > A reply from an unexpected address may not have come from the confirming party. Contacting the customer through contact details the auditor verified independently resolves the doubt.
- Accept the reply, because it agrees with Panda's recorded balance
  > Agreement with the records says nothing about who sent the reply. A fabricated response would be written to agree.
- Ask Panda's credit manager to call the customer and confirm the balance by phone
  > The client would control the contact, and an oral response is not an external confirmation.
- Treat the reply as a nonresponse and examine Panda's copies of the invoices
  > The auditor first tries to resolve its doubts about the reply's source. Panda's own invoices are internal documents and weaker evidence than a reliable reply from the customer.

Before relying on a response, the auditor considers whether it really came from the confirming party and reached the auditor directly. A reply from an unexpected email address is a warning sign, because anyone can open a webmail account with a similar name. The auditor obtains further evidence to resolve the doubt, for example by contacting the customer through independently verified contact details. Agreement with the recorded balance does not help, and a phone call arranged by the client is neither independent nor a written response.

```drawing
id: FIG-AUD-00927
# The right amount does not prove who sent it
text: Questions in order. Did it come from the customer's own domain? If yes: Evaluate the reply. Does the customer say that it sent it? (Call a number that the auditor finds). If no: Do not rely on it. At the end: Rely on the reply.
fork
- Did it come from the customer's own domain? | Yes > Evaluate the reply
- Does the customer say that it sent it? ;; Call a number that the auditor finds | No > Do not rely on it
- (end) Rely on the reply
```

</MultipleChoice>

#### Disclaimers and Restrictive Language {/* #disclaimers-and-restrictive-language */}

Many responses, especially from banks, arrive with a disclaimer or other restrictive language. Its effect depends on what it says. Wording that only limits the respondent's legal exposure, such as "provided as a courtesy, without warranty or liability" or "provided solely for use in your audit," does not ordinarily make the response unreliable. Wording that casts doubt on the **completeness or accuracy** of the information itself is different, such as "this information may not include all accounts," "this information is not guaranteed to be accurate or current," or "the recipient may not rely on this information."

<Picture name="phonecall" />

When restrictive language raises doubt, the auditor may ask the respondent to clarify or remove it, or perform other procedures to obtain the evidence the response was meant to provide. If the auditor concludes that a response is not reliable, it evaluates the effect on its assessment of the related risks of material misstatement, including the risk of fraud, and on its other procedures.

**Example:** Polar Inc.'s bank confirms a \$2,000,000 loan balance and adds, "This information is provided as a courtesy and without liability." The auditor can rely on the reply. A second bank confirms a deposit balance but adds, "This response may not include all accounts or obligations." That wording undercuts the completeness of the reply, so the auditor asks the bank to clarify and reads Polar's loan agreements and board minutes for borrowings that might be missing.

```drawing
id: FIG-AUD-00209
# One bank protects itself, and the other doubts its answer
text: Two bank replies about Polar. The first confirms a $2,000,000 loan and says that the information is provided as a courtesy and without liability, which only protects the bank, so the auditor can rely on it. The second confirms a deposit and says that the response may not include all accounts or obligations, which casts doubt on the answer, so the auditor asks the bank to clarify.
slide: aud/8.8/bank
[left 50]
doc The first bank ;; Reply to Polar's auditor
- Loan balance | $2,000,000
- "...provided as a courtesy and without liability" |
note __Rely on it__ ;; The words limit what the bank can be sued for
[right]
doc The second bank ;; Reply to Polar's auditor
- Deposit balance | Confirmed
- "...may not include all accounts or obligations" |
note __=yellow Ask the bank to clarify__ ;; The words are about the answer itself
```

<MultipleChoice id="MCQ-AUD-00574">

Grizzly Inc.'s auditor receives four bank confirmation replies, each agreeing with Grizzly's records. Each bank has added a different statement to its reply. Which of the following statements would most likely require the auditor to perform further procedures before relying on the reply?

- "This information is furnished as a courtesy, without warranty or liability."
  > Language that only limits the bank's legal exposure does not ordinarily make a reply unreliable.
- [o] "Our response may not include all accounts held by the customer."
  > This casts doubt on the completeness of the information itself, so the auditor asks the bank to clarify or obtains the evidence another way.
- "This response is provided solely for use in connection with your audit."
  > Limiting who may use the reply does not cast doubt on the information in it. It is a common restriction that does not affect reliability.
- "The bank assumes no responsibility for decisions based on this response."
  > Disclaiming responsibility for how the reply is used limits the bank's liability. It does not suggest the information is wrong or incomplete.

Restrictive language in a confirmation reply affects reliability only when it casts doubt on the information itself. Statements that limit the bank's liability or say the reply is for the audit only are common and do not ordinarily make a response unreliable. A statement that the reply may not include all accounts undercuts its completeness, which is much of the reason for confirming with a bank. The auditor asks the bank to clarify or obtains the evidence in other ways, and if it concludes the reply is unreliable, it evaluates the effect on its risk assessment, including fraud risk, and on its other procedures.

```drawing
id: FIG-AUD-00928
# Three banks protect themselves, and one doubts its answer
text: Limits what the bank answers for: No warranty or liability; For your audit only; No responsibility for decisions. Limits the answer itself: May not include all accounts.
buckets
- Limits what the bank answers for
  - No warranty or liability
  - For your audit only
  - No responsibility for decisions
- Limits the answer itself
  - __=yellow May not include all accounts__
```

</MultipleChoice>

### Exceptions {/* #exceptions */}

An **exception** is a response that differs from the entity's records. Not every exception is a misstatement.

| Type of Exception | Common Cause | Auditor's Response |
|---|---|---|
| **Timing difference** | Payment or goods in transit at year-end | Verify the timing; check that cutoff is correct |
| **Dispute** | Customer disputes an invoice or claims an unrecorded credit | Investigate whether the recorded balance is correct |
| **Misstatement** | Wrong amount recorded, or a fictitious transaction | Propose an adjustment; consider the cause, including fraud |
| **Respondent error** | The confirming party made a mistake | Resolve with the respondent |

<Picture name="postbox" />

**Example:** Bear Co.'s auditor sends positive confirmations to 30 customers. Twenty-five agree without exception. Three report payments mailed before year-end that arrived in January, which the auditor verifies in the January cash receipts records. One customer disputes a \$12,000 invoice for goods it returned as defective in November; receiving records show the return arrived but was never recorded, so the auditor proposes a \$12,000 reduction of receivables. The last customer reports owing nothing on a recorded \$45,000 balance, and investigation shows that a sales manager recorded a fictitious sale. That finding triggers expanded fraud procedures.

```drawing
id: FIG-AUD-00210
# Five replies do not match, and two of them are misstatements
text: The replies of Bear's 30 customers, one dot for each. 25 agree. 3 paid before year-end and the money came in January, a timing difference that the auditor checks in the January cash receipts. 1 returned $12,000 of goods in November, which nobody recorded, so receivables are reduced by $12,000. 1 owes nothing on a $45,000 balance, a fictitious sale, so the auditor expands the fraud procedures.
slide: aud/8.8/five/4
svg h=430
<circle cx="12" cy="25" r="10" fill="var(--ahead)" /><circle cx="40" cy="25" r="10" fill="var(--ahead)" /><circle cx="68" cy="25" r="10" fill="var(--ahead)" /><circle cx="96" cy="25" r="10" fill="var(--ahead)" /><circle cx="124" cy="25" r="10" fill="var(--ahead)" /><circle cx="152" cy="25" r="10" fill="var(--ahead)" /><circle cx="180" cy="25" r="10" fill="var(--ahead)" /><circle cx="208" cy="25" r="10" fill="var(--ahead)" /><circle cx="236" cy="25" r="10" fill="var(--ahead)" /><circle cx="264" cy="25" r="10" fill="var(--ahead)" /><circle cx="292" cy="25" r="10" fill="var(--ahead)" /><circle cx="320" cy="25" r="10" fill="var(--ahead)" /><circle cx="348" cy="25" r="10" fill="var(--ahead)" /><circle cx="12" cy="55" r="10" fill="var(--ahead)" /><circle cx="40" cy="55" r="10" fill="var(--ahead)" /><circle cx="68" cy="55" r="10" fill="var(--ahead)" /><circle cx="96" cy="55" r="10" fill="var(--ahead)" /><circle cx="124" cy="55" r="10" fill="var(--ahead)" /><circle cx="152" cy="55" r="10" fill="var(--ahead)" /><circle cx="180" cy="55" r="10" fill="var(--ahead)" /><circle cx="208" cy="55" r="10" fill="var(--ahead)" /><circle cx="236" cy="55" r="10" fill="var(--ahead)" /><circle cx="264" cy="55" r="10" fill="var(--ahead)" /><circle cx="292" cy="55" r="10" fill="var(--ahead)" /><circle cx="320" cy="55" r="10" fill="var(--ahead)" />
<text x="430" y="53" font-weight="500" text-anchor="end">25</text><text x="470" y="30">They agree</text><text x="470" y="78" class="ax">No exception</text>
<circle cx="12" cy="150" r="10" fill="var(--quiet)" /><circle cx="40" cy="150" r="10" fill="var(--quiet)" /><circle cx="68" cy="150" r="10" fill="var(--quiet)" />
<text x="430" y="163" font-weight="500" text-anchor="end">3</text><text x="470" y="140">They paid before year-end, and the money came in January</text><text x="470" y="188" class="ax">Timing: check the January cash receipts</text>
<circle cx="12" cy="260" r="10" fill="var(--green)" />
<text x="430" y="273" font-weight="500" text-anchor="end">1</text><text x="470" y="250">It returned $12,000 of goods in November, and nobody recorded it</text><text x="470" y="298" class="ax">A misstatement: reduce receivables by $12,000</text>
<circle cx="12" cy="370" r="10" fill="var(--green)" />
<text x="430" y="383" font-weight="500" text-anchor="end">1</text><text x="470" y="360">It owes nothing on a $45,000 balance</text><text x="470" y="408" class="ax">A fictitious sale: expand the fraud procedures</text>
[phone]
svg w=760 h=853
<circle cx="12" cy="14" r="11" fill="var(--ahead)" /><circle cx="42" cy="14" r="11" fill="var(--ahead)" /><circle cx="72" cy="14" r="11" fill="var(--ahead)" /><circle cx="102" cy="14" r="11" fill="var(--ahead)" /><circle cx="132" cy="14" r="11" fill="var(--ahead)" /><circle cx="162" cy="14" r="11" fill="var(--ahead)" /><circle cx="192" cy="14" r="11" fill="var(--ahead)" /><circle cx="222" cy="14" r="11" fill="var(--ahead)" /><circle cx="252" cy="14" r="11" fill="var(--ahead)" /><circle cx="282" cy="14" r="11" fill="var(--ahead)" /><circle cx="312" cy="14" r="11" fill="var(--ahead)" /><circle cx="342" cy="14" r="11" fill="var(--ahead)" /><circle cx="372" cy="14" r="11" fill="var(--ahead)" /><circle cx="402" cy="14" r="11" fill="var(--ahead)" /><circle cx="432" cy="14" r="11" fill="var(--ahead)" /><circle cx="462" cy="14" r="11" fill="var(--ahead)" /><circle cx="492" cy="14" r="11" fill="var(--ahead)" /><circle cx="522" cy="14" r="11" fill="var(--ahead)" /><circle cx="552" cy="14" r="11" fill="var(--ahead)" /><circle cx="582" cy="14" r="11" fill="var(--ahead)" /><circle cx="612" cy="14" r="11" fill="var(--ahead)" /><circle cx="642" cy="14" r="11" fill="var(--ahead)" /><circle cx="672" cy="14" r="11" fill="var(--ahead)" /><circle cx="702" cy="14" r="11" fill="var(--ahead)" /><circle cx="732" cy="14" r="11" fill="var(--ahead)" />
<text x="0" y="76"><tspan font-weight="500">25</tspan> agree</text><text x="0" y="123" class="ax">No exception</text>
<circle cx="12" cy="206" r="11" fill="var(--quiet)" /><circle cx="42" cy="206" r="11" fill="var(--quiet)" /><circle cx="72" cy="206" r="11" fill="var(--quiet)" />
<text x="0" y="268"><tspan font-weight="500">3</tspan> paid before year-end, and</text><text x="0" y="315">the money came in January</text><text x="0" y="362" class="ax">Timing: check January cash receipts</text>
<circle cx="12" cy="445" r="11" fill="var(--green)" />
<text x="0" y="507"><tspan font-weight="500">1</tspan> returned $12,000 of goods in</text><text x="0" y="554">November, and nobody recorded it</text><text x="0" y="601" class="ax">Reduce receivables by $12,000</text>
<circle cx="12" cy="684" r="11" fill="var(--green)" />
<text x="0" y="746"><tspan font-weight="500">1</tspan> owes nothing on a $45,000 balance</text><text x="0" y="793" class="ax">A fictitious sale: expand the</text><text x="0" y="840" class="ax">fraud procedures</text>
```

<MultipleChoice id="MCQ-AUD-00575">

Polar Inc.'s auditor sends positive confirmations of December 31, Year 1, receivable balances to 20 customers. Sixteen agree with Polar's records. The other four report the differences below, which the auditor has investigated:

| Difference reported by the customer | Amount |
|---|---:|
| Payment mailed December 30, Year 1, received and recorded by Polar on January 3, Year 2 | \$8,000 |
| Goods shipped December 30, Year 1, under terms passing control to the customer on delivery; delivered January 4, Year 2; recorded by Polar as a December sale | 6,000 |
| Invoice disputed for goods the customer returned in December; Polar's receiving records show the return arrived but was never recorded | 10,000 |
| Balance reported too low because the customer posted a payment meant for another supplier to Polar's account; the customer agrees it erred | 3,000 |

What is the total misstatement of Polar's receivables shown by these responses?

- \$10,000
  > This treats the shipment as a timing difference without checking cutoff. Control passed on delivery in January, so Polar recorded the sale and the receivable a period early.
- [o] \$16,000
  > The unrecorded return (\$10,000) and the early-recorded sale (\$6,000) overstate Polar's receivables. The other two differences are not errors in Polar's records.
- \$19,000
  > This also counts the customer's own posting error. A respondent error is resolved with the customer; Polar's balance is correct.
- \$24,000
  > This also counts the payment in transit. Polar had not received the cash at December 31, so its receivable was correctly stated at year-end.

Not every exception is a misstatement. The payment mailed December 30 is a timing difference: Polar correctly carried the receivable until the cash arrived. The customer's misposted payment is a respondent error. The other two are misstatements: a return that arrived but was never recorded (\$10,000), and a sale recorded in December although control passed on delivery in January, a cutoff error (\$6,000). Together they overstate receivables by \$16,000, and the auditor also asks why the return and the cutoff were missed.

```drawing
id: FIG-AUD-00929
# Two of the four differences are Polar's mistakes
text: A bar. Differences reported: $27,000: $3,000 (misposted), $8,000 (check in the mail), $10,000 (return not recorded) and $6,000 (sale too early). Misstated: $10,000 + $6,000 = $16,000.
stack max=27000 Differences reported: $27,000
- gray 3000 $3,000 ;; Misposted
- gray 8000 $8,000 ;; Check in the mail
- green 10000 $10,000 ;; Return not recorded
- green 6000 $6,000 ;; Sale too early
small Misstated: $10,000 + $6,000 = $16,000
```

</MultipleChoice>

### Nonresponses {/* #nonresponses */}

When a positive confirmation is not returned, the auditor sends a second request and may contact the respondent. If there is still no response, the auditor performs **alternative procedures**. For receivables, these include:

- Examining **subsequent cash receipts** (the strongest alternative: payment after year-end shows the receivable existed)
- Examining **shipping documents**, invoices, and customer orders
- Reviewing **correspondence** with the customer

One exception matters. If the auditor has decided that a response to a positive confirmation is **necessary** to obtain sufficient evidence (for example, to confirm the terms of a large, unusual sale), alternative procedures will not provide that evidence. Without the response, the auditor must consider the effect on the audit and the opinion.

```drawing
id: FIG-AUD-00211
# When a positive request gets no reply
text: Two questions after a positive request goes unanswered. If a second request brings a reply, the auditor evaluates it. If not, and the auditor had decided that a reply is necessary, nothing else will do, and the auditor considers the effect on the audit and the opinion. Otherwise, the auditor performs alternative procedures, of which cash received after year-end is the strongest.
slide: aud/8.8/koala/2
fork
- Does a second request bring a reply? | Yes > Evaluate the reply
- Had the auditor decided that a reply is necessary? | Yes > Consider the effect on the audit and the opinion
- (end) Alternative procedures
small Cash received after year-end is the strongest evidence
```

<MultipleChoice id="MCQ-AUD-00576">

Grizzly Inc.'s auditor sent a positive confirmation request to a customer whose \$48,000 balance at December 31, Year 1, is made up of three invoices. After a second request, the customer still has not replied, and the auditor had not judged a response necessary. Which of the following alternative procedures would provide the best evidence that the receivable existed at year-end?

- Agreeing the balance to the aged trial balance and the general ledger
  > Agreeing the balance to Grizzly's own records shows that the records are consistent with each other, not that the customer owes the amount.
- Asking Grizzly's credit manager to call the customer and confirm the balance
  > The client would control the communication, and an oral response is not an external confirmation, so this evidence is weak.
- Inspecting Grizzly's copies of the three sales invoices that make up the balance
  > Grizzly prepares its invoices, so they are internal documents. They support the sale but are less persuasive than evidence from the customer.
- [o] Examining January cash receipts that the customer applied to those invoices
  > A payment after year-end that the customer applied to the specific year-end invoices is evidence from outside Grizzly that the receivable existed.

When a positive request goes unanswered after follow-up, the auditor performs alternative procedures, unless a response was necessary to obtain sufficient evidence. For receivables, examining subsequent cash receipts, matched to the remittance advice and the specific invoices open at year-end, is the strongest alternative; shipping documents and correspondence help when the customer has not yet paid. A payment for a later sale says nothing about the year-end balance, which is why the match to specific invoices matters.

```drawing
id: FIG-AUD-00930
# A later payment points back to the invoices it pays
text: A timeline. Three invoices, $48,000 in all, were open on December 31, Year 1. In January, the customer pays those same three invoices, which shows that the receivable existed at year-end.
timeline 0..1 pad=60
- 0 w=420 December 31 ;; Three open invoices: $48,000
- 1 w=420 January ;; Cash for the same three
- span green 0..1 The balance was real
```

</MultipleChoice>

#### Requests Returned Undelivered {/* #requests-returned-undelivered */}

<Picture name="empty-address" />

A positive request that comes back undelivered, whether a letter returned by the post office or an email that bounces, counts as a **nonresponse**. But it deserves more attention than a request that is simply ignored, because it raises a question about the confirming party itself. A customer that cannot be reached at the address in the client's records may have moved, or the address may be wrong, but the customer may also not exist.

The auditor first finds out why the request failed. It obtains a correct address from a source independent of the client, such as the customer's website or a business directory, and sends the request again. It considers whether the failure points to a **fictitious** customer or another fraud risk, and it performs alternative procedures, giving particular weight to evidence from outside the client, such as cash received from the customer after year-end. Several failed requests for customers recorded near year-end form a pattern that is a warning sign in itself.

<Picture name="search" />

**Example:** Two of Kodiak Corp.'s confirmation requests come back marked "addressee unknown." The auditor finds one customer's new address on its website, resends the request, and receives an agreeing reply. For the other, a \$95,000 balance from a sale in late December, the auditor finds no public record of the business and no payment since year-end. The auditor treats the balance as a possible fictitious sale and expands its procedures.

<MultipleChoice id="MCQ-AUD-00577">

Panda Industries' auditor mails positive confirmation requests to 40 customers. The post office returns three of them as undeliverable. All three customers were added to Panda's customer list in December, and their balances total \$310,000. Which of the following responses is most appropriate?

- Treat the three as exceptions and project their total to the population
  > An undelivered request is a nonresponse, not an exception. No customer has reported a difference that could be projected.
- Ask Panda's credit manager for updated addresses and mail the requests again
  > The wrong addresses came from Panda's records, which is part of what needs explaining. The auditor obtains contact details from a source independent of Panda.
- Replace the three customers with three others selected at random
  > Replacing the selections would drop exactly the balances that raise questions. Nonresponses are followed up and covered by alternative procedures, not swapped out.
- [o] Verify the customers independently and consider whether they are fictitious
  > A request returned undelivered raises the question of whether the customer exists. New customers with large December balances and addresses that do not work call for independent verification and attention to fraud risk.

A request returned undelivered is a nonresponse, but it also raises the question of whether the confirming party exists. New customers with large balances added in December, whose addresses do not work, fit the pattern of fictitious sales. The auditor obtains contact information from sources independent of Panda, resends the requests where it finds the customers, considers the fraud risk, and performs alternative procedures that rely on evidence from outside Panda, such as cash received after year-end. Addresses from Panda's own staff and replacing the selections would both leave the question unanswered.

```drawing
id: FIG-AUD-00931
# New in December, and already impossible to reach
text: A timeline. December: Added to the customer list. Year-end: Owe $310,000. Requests mailed: Undeliverable.
timeline 0..2 pad=60
- 0 w=420 December ;; Added to the customer list
- 1 w=420 Year-end ;; Owe $310,000
- 2 w=420 Requests mailed ;; __=yellow Undeliverable__
```

</MultipleChoice>

### Incomplete Responses {/* #incomplete-responses */}

A response that confirms only part of the information, such as some invoices but not others, is followed up with the respondent, and alternative procedures are performed for the unconfirmed portion.

---

## AICPA and PCAOB Requirements Compared {/* #aicpa-and-pcaob-requirements-compared */}

| Topic | PCAOB (Issuers) | AICPA (Nonissuers) |
|---|---|---|
| **Accounts receivable** | Confirm or use direct access; if neither is feasible, other substantive procedures that obtain external evidence indirectly | Presumed to be confirmed unless immaterial, ineffective, or low risk with other procedures addressing it |
| **Cash held by third parties** | Confirm or use direct access | No explicit requirement (though standard practice) |
| **Negative confirmations** | Only together with other substantive procedures | May be the sole procedure if all four conditions are met |
| **Direct access to an external source** | Recognized as an alternative to confirmation | Not explicitly addressed in the confirmation standard |
| **Control of the process** | Auditor controls selection, sending, and receipt | Auditor maintains control |
| **Management refusal** | Evaluate reasons; consider fraud risk and scope limitation | Same |

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| **Definition** | A direct written response to the auditor from a third party |
| **AICPA receivables presumption** | Confirm unless immaterial, ineffective, or low risk with other procedures; document the reason |
| **PCAOB requirements** | Confirm (or directly access) cash held by third parties and receivables; negative confirmations never alone |
| **Positive vs. negative** | Positive requires a response; negative only on disagreement and is weaker |
| **Blank vs. formatted** | Blank is more reliable; formatted gets more responses |
| **Control** | The auditor controls selection, sending, and receipt; responses come directly to the auditor |
| **Management refusal** | Evaluate reasonableness and fraud risk; alternative procedures; possible scope limitation |
| **Nonresponses** | Follow up, then alternative procedures (subsequent cash receipts), unless a response is necessary |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00578">

Polar Inc., an issuer, has material receivables from government agencies whose policies forbid answering confirmation requests or allowing direct access to their records. The auditor identified no significant risk. Under PCAOB auditing standards, which of the following approaches meets the auditor's requirement for these receivables?

- Sending negative confirmations, since the agencies need to reply only if they disagree
  > Under PCAOB standards, negative confirmations are never the only substantive procedure, and from agencies that ignore requests, silence would mean nothing.
- Omitting tests of these receivables, since confirmation is not feasible
  > When neither confirmation nor direct access is feasible, PCAOB standards require other substantive procedures, not none.
- [o] Comparing later cash receipts with remittance advices and shipping documents
  > If confirmation and direct access are not feasible, PCAOB standards call for other substantive procedures, including tests of details that obtain external evidence indirectly, such as this one.
- Telling the audit committee that the receivables will not be confirmed
  > The audit committee communication concerns a significant risk addressed without confirmation or direct access, and it never replaces substantive procedures. No significant risk exists here.

PCAOB standards require the auditor of an issuer to confirm receivables or obtain the evidence by directly accessing information held by a knowledgeable external source. If neither is feasible, the auditor performs other substantive procedures, including tests of details that obtain external evidence indirectly, such as examining cash received after year-end and comparing it with remittance advices and shipping documents. Negative confirmations are never enough on their own for an issuer, skipping the receivables is not an option, and the audit committee communication applies to a significant risk addressed without confirmation or direct access.

```drawing
id: FIG-AUD-00932
# The order in which the PCAOB wants the evidence
text: Questions in order. Will the agencies answer requests? If yes: Confirm. May the auditor read their records? If yes: Use direct access. At the end: Examine later cash receipts. Matched to remittance advices and shipping documents.
fork
- Will the agencies answer requests? | Yes > Confirm
- May the auditor read their records? | Yes > Use direct access
- (end) Examine later cash receipts
small Matched to remittance advices and shipping documents.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00579">

To test the completeness of Bear Co.'s accounts payable, the auditor will send confirmation requests to Bear's major suppliers, including several whose recorded balances are zero. Which of the following forms of request is most appropriate?

- [o] Positive requests that leave the balance owed blank for the supplier to fill in
  > A blank request asks the supplier to state what Bear owes from its own records, so a liability missing from Bear's records shows up as a difference.
- Positive requests that show Bear's recorded balance for the supplier to agree
  > A formatted request invites the supplier to agree with Bear's figure, and for a zero balance that means agreeing that nothing is owed without checking.
- Negative requests that show Bear's recorded balance and ask for replies only on disagreement
  > Silence counts as agreement, so a supplier that ignores the request confirms nothing. Negative requests suit large numbers of small, low-risk balances, not major suppliers tested for completeness.
- Positive requests that list Bear's recorded invoices for the supplier to confirm
  > Listing recorded invoices asks the supplier about items Bear already recorded. An invoice Bear never recorded would not appear on the request.

For payables the risk is understatement, so confirmations test completeness, and the request should draw out amounts missing from Bear's records. A blank positive request asks the supplier to state what Bear owes, so an unrecorded liability shows up as a difference. A formatted request or a list of recorded invoices invites the supplier to agree with what Bear already recorded, and a negative request treats silence as agreement. Blank requests draw fewer replies, so the auditor follows up on nonresponses and also searches for unrecorded liabilities among payments made after year-end.

```drawing
id: FIG-AUD-00933
# Only the blank request can bring out a missing bill
text: Two requests to a supplier with no recorded balance. The blank one leaves the amount that Bear owes empty, so the supplier states what is owed. The formatted one shows $0 and asks whether the supplier agrees, which it may do without checking.
[left 50]
doc Blank ;; To a supplier with no recorded balance
- Amount that Bear owes you | $______
note __The supplier states what is owed__
[right]
doc Formatted ;; To the same supplier
- Amount that Bear owes you | $0
- Do you agree? | Yes / No
note The supplier may just agree
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00580">

Grizzly Inc.'s auditor plans to send its bank and customer confirmation requests through an electronic confirmation platform operated by an intermediary. In evaluating the platform, the auditor learns four facts about it. Which of the following facts would most concern the auditor about the reliability of the responses?

- The platform keeps a complete record of every request and response
  > A complete audit trail is one of the platform's strengths. It helps the auditor show what was sent and received.
- [o] Grizzly's CFO is a director and part owner of the platform's operator
  > The auditor evaluates whether the intermediary has any relationship with the entity that could compromise the responses. An operator partly owned and directed by Grizzly's CFO is not independent of Grizzly's management.
- The platform authenticates each respondent before accepting a reply
  > Authenticating respondents helps show that each reply came from the intended confirming party, which supports reliability.
- The platform's service auditor issued a SOC report with an unmodified opinion
  > An unmodified SOC report on the intermediary's controls supports the auditor's evaluation of the platform.

Electronic platforms do not remove the auditor's responsibility for confirmations. The auditor evaluates the intermediary's controls over the process, often using its SOC report, how it authenticates respondents, and whether it has any relationship with the entity that could compromise the responses. A platform operator in which Grizzly's CFO has an ownership interest and a board seat is not independent of Grizzly's management, so the auditor considers whether the responses could be intercepted or altered and may send its requests another way.

```drawing
id: FIG-AUD-00934
# The same person stands at both ends
text: Grizzly's CFO: Runs Grizzly's finances: The balances to confirm; Part owner of the platform: The replies come through it.
tree
- Grizzly's CFO
  - Runs Grizzly's finances ;; The balances to confirm
  - __Part owner of the platform__ ;; The replies come through it
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00581">

Bear Co.'s management asks the auditor not to confirm its largest customer's balance, for a reason the auditor finds unreasonable. Alternative procedures show that the customer paid the full balance in January. Which of the following should the auditor do?

- Express a qualified opinion because of the scope limitation
  > The alternative procedures provided relevant and reliable evidence about the balance, so the refusal has not kept the auditor from obtaining sufficient appropriate evidence.
- Take no further action, since the alternative procedures succeeded
  > An unreasonable refusal is communicated to those charged with governance whatever the alternative procedures show, and it may point to a fraud risk.
- [o] Inform those charged with governance and assess the implications
  > When management's refusal is unreasonable, the auditor communicates with those charged with governance and determines the implications for the audit and the opinion, including any fraud risk.
- Withdraw from the engagement, since management restricted the audit
  > Withdrawal is far too severe. The auditor has evidence about the balance and considers what the refusal implies for the rest of the audit.

When management refuses to let the auditor send a confirmation request, AICPA auditing standards require the auditor to ask why and seek evidence about the reason, evaluate the implications for the assessed risks, including fraud risk, and perform alternative procedures. If the refusal is unreasonable, or alternative procedures fail, the auditor communicates with those charged with governance and determines the implications for the audit and the opinion. Here the refusal is unreasonable, so the communication is required even though the January payment gives good evidence that the balance existed. Because sufficient evidence was obtained, a scope limitation does not follow.

```drawing
id: FIG-AUD-00935
# Evidence settles the scope, but not the refusal
text: A table. Reasonable, Other procedures work: Go on; They fail: Report it: scope limitation. Unreasonable, Other procedures work: Report it; They fail: Report it: scope limitation. Reported to those charged with governance.
table The refusal was | Other procedures work | They fail
- Reasonable | Go on | Report it: scope limitation
- Unreasonable | __Report it__ | Report it: scope limitation
small Reported to those charged with governance.
[phone]
table Refusal | Others work | Others fail
- Reasonable | Go on | Report it
- Unreasonable | __Report it__ | Report it
small Reported to those charged with governance. Only failed procedures limit the scope.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00582">

Kodiak Corp.'s customer replies to a positive confirmation of its \$95,000 balance, which consists of five invoices. The customer confirms three invoices totaling \$60,000 and leaves the other two, totaling \$35,000, blank. What should the auditor do about the \$35,000?

- Propose an adjustment, because the customer did not confirm the amount
  > An unconfirmed amount is not a misstatement. No one has reported that the two invoices are wrong; the evidence about them is simply missing.
- Accept the reply, because most of the balance was confirmed
  > Confirming part of the balance gives no evidence about the rest. The two unconfirmed invoices need evidence of their own.
- Treat the whole \$95,000 as a nonresponse and set the reply aside
  > The reply is good evidence for the three invoices it confirmed. Only the unconfirmed portion needs more work.
- [o] Follow up and perform alternative procedures on the two invoices
  > A response that confirms only part of the information is followed up with the respondent, and the auditor performs alternative procedures for the unconfirmed portion.

A response that confirms only part of the information is an incomplete response. The auditor follows up with the customer, for example by asking about the two blank invoices, and performs alternative procedures for the unconfirmed portion, such as examining cash received after year-end for those invoices, or the related shipping documents and customer orders. The reply remains good evidence for the three invoices it confirmed, and an unconfirmed amount is not by itself a misstatement.

```drawing
id: FIG-AUD-00936
# Half an answer covers only the part it answers
text: A bar. Customer's balance: $95,000: $60,000 (three invoices confirmed) and $35,000 (two left blank: follow up).
stack max=95000 Customer's balance: $95,000
- gray 60000 $60,000 ;; Three invoices confirmed
- green 35000 __$35,000__ ;; Two left blank: follow up
```

</MultipleChoice>
