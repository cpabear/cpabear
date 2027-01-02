---
uid: aud-auditing-payables-and-expenses
description: "Auditing payables: expenditure cycle controls and the search for unrecorded liabilities. Free AUD chapter with practice questions."
---

# Auditing Payables and Expenses

<Picture name="bills" />

The expenditure cycle covers everything from a purchase request to the payment that settles it. For receivables, the auditor worries that management has recorded too much. For payables, the worry runs the other way: a company that wants to look healthier simply leaves bills unrecorded, which understates both liabilities and expenses. That is why the audit of payables centers on **completeness**. This chapter covers the controls in the cycle, the search for unrecorded liabilities, confirmations of payables, and the testing of expenses.

---

## Controls in the Expenditure Cycle {/* #controls-in-the-expenditure-cycle */}

The basic control design separates the people who authorize purchases, receive the goods, record the liability, and pay the bill.

| Function | Responsibility |
|---|---|
| **Requisitioning department** | Requests goods or services, with approval |
| **Purchasing** | Selects the vendor and issues a prenumbered **purchase order** |
| **Receiving** | Counts and inspects goods on arrival and prepares a **receiving report** |
| **Accounts payable** | Matches documents, records the liability, and prepares the payment voucher |
| **Treasurer** | Reviews the approved voucher package, signs or releases the payment, and cancels the supporting documents so they cannot be paid twice |

The central control is the **three-way match**. Before an invoice is approved for payment, accounts payable compares the **purchase order** (what was authorized, at what price), the **receiving report** (what actually arrived), and the **vendor invoice** (what the vendor is billing). All three must agree on items and quantities, the invoice must charge the price on the purchase order, and any difference is resolved before payment.

```drawing
id: FIG-AUD-00285
# Three papers, from three places, meet in accounts payable
text: Purchasing sends accounts payable the purchase order, receiving sends the receiving report, and the vendor sends its invoice. Accounts payable matches all three and prepares a voucher. The treasurer pays it and cancels the papers.
slide: aud/6.9/people/2
svg h=454
<g><rect x="2" y="2" width="400" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="202" y="53" text-anchor="middle">Purchasing</text><text x="202" y="97" text-anchor="middle" class="ax">Purchase order</text></g>
<g><rect x="2" y="167" width="400" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="202" y="218" text-anchor="middle">Receiving</text><text x="202" y="262" text-anchor="middle" class="ax">Receiving report</text></g>
<g><rect x="2" y="332" width="400" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="202" y="383" text-anchor="middle">The vendor</text><text x="202" y="427" text-anchor="middle" class="ax">Vendor invoice</text></g>
<g><rect x="640" y="167" width="400" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="218" text-anchor="middle">Accounts payable</text><text x="840" y="262" text-anchor="middle" class="ax">Matches all three</text></g>
<g><rect x="1278" y="167" width="400" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1478" y="218" text-anchor="middle">Treasurer</text><text x="1478" y="262" text-anchor="middle" class="ax">Pays and cancels</text></g>
<path d="M406 62L520 62L520 200L632 200M617.5 191.1L632 200L617.5 208.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M406 227L632 227M617.5 218.1L632 227L617.5 235.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M406 392L520 392L520 254L632 254M617.5 245.1L632 254L617.5 262.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1044 227L1270 227M1255.5 218.1L1270 227L1255.5 235.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="1157" y="205" text-anchor="middle">Voucher</text>
[phone]
svg h=524 w=760
<g><rect x="2" y="2" width="330" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="167" y="53" text-anchor="middle">Purchasing</text><text x="167" y="97" text-anchor="middle" class="ax">Purchase order</text></g>
<g><rect x="2" y="152" width="330" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="167" y="203" text-anchor="middle">Receiving</text><text x="167" y="247" text-anchor="middle" class="ax">Receiving report</text></g>
<g><rect x="2" y="302" width="330" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="167" y="353" text-anchor="middle">The vendor</text><text x="167" y="397" text-anchor="middle" class="ax">Vendor invoice</text></g>
<path d="M336 62L382 62L382 188L420 188M405.5 179.1L420 188L405.5 196.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M336 212L420 212M405.5 203.1L420 212L405.5 220.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M336 362L382 362L382 236L420 236M405.5 227.1L420 236L405.5 244.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="428" y="152" width="330" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="593" y="203" text-anchor="middle">Accounts payable</text><text x="593" y="247" text-anchor="middle" class="ax">Matches all three</text></g>
<path d="M593 276L593 390M601.9 375.5L593 390L584.1 375.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="615" y="345">Voucher</text>
<g><rect x="428" y="398" width="330" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="593" y="449" text-anchor="middle">Treasurer</text><text x="593" y="493" text-anchor="middle" class="ax">Pays and cancels</text></g>
```

**Example.** Bear Co. orders 500 units at \$10 each. The receiving report shows 480 units, but the vendor bills for 500. The accounts payable clerk catches the 20-unit difference, contacts the vendor, and approves payment of \$4,800 for the units actually received.

```drawing
id: FIG-AUD-00286
# Bear pays for the 480 units that came
text: Three papers side by side. The purchase order is for 500 units at $10 each, the receiving report shows 480 units, and the vendor invoice bills 500. Bear Co. pays for 480 units at $10, which is $4,800.
slide: aud/6.9/three/2
svg h=262
<g><rect x="4" y="4" width="500" height="250" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="62" font-weight="500">Purchase order</text><text x="32" y="108" class="ax">What was ordered</text><text x="32" y="176">500 units</text><text x="32" y="226">$10 each</text></g>
<g><rect x="590" y="4" width="500" height="250" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="618" y="62" font-weight="500">Receiving report</text><text x="618" y="108" class="ax">What came</text><rect x="606" y="139" width="468" height="50" rx="4" fill="var(--tint)" /><text x="618" y="176">480 units</text></g>
<g><rect x="1176" y="4" width="500" height="250" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="1204" y="62" font-weight="500">Vendor invoice</text><text x="1204" y="108" class="ax">What is billed</text><text x="1204" y="176">500 units</text></g>
eq 480 units | × $10 | = [g:$4,800 to pay]
[phone]
svg h=696 w=760
<g><rect x="4" y="4" width="752" height="246" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="62" font-weight="500">Purchase order</text><text x="32" y="108" class="ax">What was ordered</text><text x="32" y="176">500 units</text><text x="32" y="226">$10 each</text></g>
<g><rect x="4" y="272" width="752" height="198" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="330" font-weight="500">Receiving report</text><text x="32" y="376" class="ax">What came</text><rect x="20" y="407" width="720" height="50" rx="4" fill="var(--tint)" /><text x="32" y="444">480 units</text></g>
<g><rect x="4" y="492" width="752" height="198" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="550" font-weight="500">Vendor invoice</text><text x="32" y="596" class="ax">What is billed</text><text x="32" y="664">500 units</text></g>
eq 480 units | × $10 | = [g:$4,800 to pay]
```

<RealExample logos="amazon" title="An invoice for 7,000 toothbrushes">

<Picture name="toothbrushes" />

A bill for the wrong goods fails the same test. In August 2020, prosecutors in New York [charged four people](https://www.theregister.com/2020/08/20/amazon_fraud_bust/) who sold goods to Amazon. In one example, prosecutors said, the sellers had promised disinfectant spray, sent 7,000 toothbrushes instead, and billed \$94.03 for each one, and Amazon paid \$658,210. Comparing the item on the invoice with the item on the purchase order is meant to stop such a bill before anyone pays it.

</RealExample>

Two more controls protect the payments themselves. Adding a vendor to the **vendor master file**, or changing a vendor's address or bank account, requires approval, and the people who process invoices and payments cannot make those changes themselves, so no one in the cycle can set up a fictitious vendor and pay it. And when the treasurer signs or releases a payment, the invoice and its supporting documents are **canceled** (stamped or perforated "paid"), so they cannot support a second payment.

<RealExample logos="google, facebook" title="Fake bills from a company with a familiar name">

The match does not check whose bank account the money goes to. From 2013 to 2015, a man in Lithuania used a company with the same name as a real hardware supplier of Google and Facebook. The two companies received fake bills, with forged contracts and letters, and [paid more than \$100 million](https://www.npr.org/2019/03/25/706715377/) into his accounts. He pleaded guilty in 2019, and both companies said that they had recovered all or most of the money. That is why a new bank account for a vendor is confirmed with the vendor, at a phone number already on file, and approved by someone who does not pay the bills.

</RealExample>

<MultipleChoice id="MCQ-AUD-00730">

Bear Co.'s auditor is evaluating controls in the expenditure cycle. Several of Bear's vendors send a second copy of an invoice when payment is slow, and the auditor is concerned that Bear could pay the same invoice twice. Which of the following controls would most likely prevent a duplicate payment?

- Accounting for the sequence of prenumbered purchase orders
  > Accounting for prenumbered purchase orders shows that every order issued was recorded. It says nothing about whether an invoice has already been paid.
- Matching each invoice to a purchase order and a receiving report
  > The three-way match confirms that the goods were ordered and received at the billed price. A second copy of an invoice that was already paid would match the same purchase order and receiving report again.
- Approving all additions to the vendor master file
  > Approving new vendors guards against payments to fictitious vendors. A duplicate invoice comes from a real vendor that is already approved.
- [o] Canceling the supporting documents when the payment is signed
  > Once the treasurer marks the invoice, purchase order, and receiving report as paid, the same documents cannot support a second payment, so a second copy of the invoice has nothing valid to match.

The risk here is a second payment of a valid invoice. The control that addresses it is the treasurer's cancellation of the voucher package (stamping or perforating the invoice and its supporting documents "paid") when the payment is signed or released, so the documents cannot be presented again. The three-way match is the central control over paying only for goods that were ordered and received, but on its own it does not stop a duplicate copy of an invoice that matches the same documents. As a detective backup, the auditor can use data analytics to scan the year's disbursements for payments with the same vendor, amount, and invoice number.

```drawing
id: FIG-AUD-01228
# A second copy passes the match but not the stamp
text: A table. Three-way match, First invoice: Passes; Second copy: Passes too. Supporting papers, First invoice: Not yet canceled; Second copy: Canceled.
table | First invoice | Second copy
- Three-way match | Passes | __=yellow Passes too__
- Supporting papers | Not yet canceled | __Canceled__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00731">

Bear Co. ordered 1,000 units of a part at \$8.00 each, which purchasing confirms is the agreed price, and received 950 in good condition. The vendor's invoice bills 1,000 units at \$8.20 each. What amount should be approved for payment after a proper three-way match?

- [o] \$7,600
  > The 950 units actually received, at the \$8.00 price the purchase order authorized: 950 × \$8.00 = \$7,600.
- \$7,790
  > This pays for the units received but at the invoice price of \$8.20. The invoice price disagrees with the purchase order, and purchasing confirmed that \$8.00 is the agreed price.
- \$8,000
  > This pays for the 1,000 units ordered. Only 950 units arrived, so the receiving report limits the payment.
- \$8,200
  > This pays the invoice as billed, skipping the match. The invoice overstates both the quantity received and the agreed price.

The three-way match compares the purchase order (what was authorized, at what price), the receiving report (what actually arrived), and the vendor invoice (what the vendor is billing). All three must agree on items and quantities, the invoice must charge the price on the purchase order, and any difference is resolved before payment. Bear should pay for the 950 units received at the agreed \$8.00, or \$7,600.

```drawing
id: FIG-AUD-01229
# The match takes two things off the vendor's bill
text: A running total: Invoice, $8,200; 20 cents over the price, minus $200; 50 units that never came, minus $400; to pay, $7,600. The 50 units are at the agreed $8.00.
bridge h=340 min=7000 $
- (start) Invoice | 8200
- 20 cents // over the price | -200
- 50 units // that never came | -400
- (total) To pay | 7600
small The columns start at $7,000. The 50 units are at the agreed $8.00.
[phone]
table | Amount
- Invoice | $8,200
- 20 cents over the price | (200)
- 50 units that never came | (400)
- (total) To pay | $7,600
small The 50 units are at the agreed $8.00.
```

</MultipleChoice>

---

## The Search for Unrecorded Liabilities {/* #the-search-for-unrecorded-liabilities */}

<Picture name="found-bill" />

The most important substantive procedure in the cycle is the **search for unrecorded liabilities**. Its logic is simple: an unrecorded liability is not in the accounting records, so the auditor cannot find it by sampling the records. Instead, the auditor starts with evidence **outside** the payables ledger and works back to see whether the liability was recorded at year-end.

The auditor:

1. **Examines cash disbursements made after year-end** and the related invoices, looking for payments that relate to goods or services received before year-end.
2. **Reviews unmatched receiving reports** from before year-end that have no recorded invoice or payable.
3. **Examines unpaid invoices and vendor statements** received after year-end.
4. **Inquires** of management and the purchasing department about obligations that might not have been recorded.

The search usually runs from year-end up to near the report date, and the larger the payments, the more of them the auditor examines.

**Example.** Reviewing Kodiak Partners' January disbursements, the auditor finds a \$150,000 payment to Sloth Security for consulting work performed in December. Kodiak had not accrued the liability, so the auditor proposes an adjusting entry:

```journal
December 31
Dr. Consulting Expense[x] 150,000
Cr. Accounts Payable[l] 150,000
```

```drawing
id: FIG-AUD-00287
# The money left in January, and the work was done in December
text: A timeline. Sloth Security did its consulting work in December. At December 31, Kodiak Partners had recorded no payable for it. It paid $150,000 in January. The auditor searches the payments from year-end to near the report date.
slide: aud/11.1/date
timeline 0..110
- span green 0..31 Sloth's work
- span gray 31..104 The auditor searches the payments
- 31 w=200 December 31 ;; No payable is recorded
- 54 w=240 January ;; Kodiak pays $150,000
- 104 w=300 The report date
```

<Picture name="walnut-grower" />

In August 2010, just after its year ended on July 31, Diamond Foods mailed checks to its walnut growers. About \$20 million in them was not on the books at year-end. The company said that this part was an advance on the next crop. But the [SEC said](https://sec.gov/litigation/complaints/2014/comp-pr2014-4-diamond.pdf) that the paper that came with the checks read "Final Payment 2009 Crop," for walnuts already delivered, that more than \$400,000 went to growers with no contract for the next crop, and that the company's 2010 earnings were \$10.5 million too high. Diamond [settled in January 2014](https://www.sec.gov/news/press-release/2014-4) without admitting or denying it. For each large payment after year-end, the search pulls the paper behind it and asks what it was for.

<MultipleChoice id="MCQ-AUD-00732">

The auditor of Bear Co. examines payments made in January, Year 2. Except where noted, their invoices are not on the December 31, Year 1, accounts payable listing. Which of the following payments points to a liability that Bear should have recorded at year-end?

- [o] Payment for machine repairs completed on December 28
  > The repairs were performed before year-end, so Bear owed for them at December 31 even though the invoice came later. The invoice is not on the listing, so the liability was left out.
- Payment for raw materials shipped FOB shipping point on January 3
  > Under FOB shipping point, Bear obtained the materials when they were shipped on January 3. The purchase and the liability belong to Year 2.
- Payment of a December supplies invoice that is on the listing
  > This liability was recorded at year-end. The January payment supports it but reveals nothing that was left out.
- Payment of a deposit on equipment to be delivered in March
  > Bear had received nothing by December 31, so it owed nothing then. The deposit is a prepayment made in Year 2, and the order is at most a purchase commitment.

The search for unrecorded liabilities starts outside the payables records and asks, for each item, when the goods or services were received. A January payment for goods or services received in December is a December 31 liability whatever the invoice date, so if it is not on the year-end listing, it was left out. Payments for goods received in January or for items not yet delivered belong to Year 2, and paying an invoice that is already on the listing confirms a recorded liability rather than revealing a missing one.

```drawing
id: FIG-AUD-01230
# Ask when Bear got what it paid for
text: A timeline. December 28: Repairs completed: owed. January 3: Materials shipped. March: Equipment comes. Bear paid for all three in January.
timeline -6..60 pad=0
- year gray -6..26 Year 1
- year gray 26..60 Year 2
- 15 w=420 December 28 ;; Repairs completed: __owed__
- 32 w=300 January 3 ;; Materials shipped
- 54 w=300 March ;; Equipment comes
small Bear paid for all three in January.
```

</MultipleChoice>

### What a Missing Bill Does to the Statements {/* #what-a-missing-bill-does-to-the-statements */}

A liability that was left out does not always change income. It depends on where the other side of the entry belongs. Suppose that Polar Inc.'s year-end records are missing a bill of \$100,000:

| The missing bill is for | Income before tax | Assets | Liabilities |
|---|---|---|---|
| December's security guards | \$100,000 too high | Correct | \$100,000 too low |
| Goods on the way to Polar, FOB shipping point, that nobody counted | Correct | \$100,000 too low | \$100,000 too low |
| Goods in Polar's warehouse that were counted in inventory | \$100,000 too high | Correct | \$100,000 too low |

In the last row, the goods are in ending inventory but not in purchases. So cost of goods sold, which is beginning inventory plus purchases less ending inventory, comes out \$100,000 too low.

The second row is not harmless, even though income is right. Say that Polar reports current assets of \$800,000 and current liabilities of \$400,000, a current ratio of 2.0. With the goods and the bill, the amounts are \$900,000 and \$500,000, and the ratio is 1.8. A lender whose loan agreement asks for at least 1.9 would want to know.

---

## Confirming Accounts Payable {/* #confirming-accounts-payable */}

Confirming payables is not required, and auditors use it less often than receivable confirmations, because the auditor can usually get reliable external evidence from vendor invoices and statements. When the auditor does confirm payables, the design is the mirror image of a receivables confirmation.

| | Accounts receivable confirmations | Accounts payable confirmations |
|---|---|---|
| **Main risk** | Overstatement | Understatement |
| **Assertion** | Existence | Completeness |
| **Whom to ask** | Customers with large recorded balances | Major vendors, including those with **small or zero recorded balances** |
| **Form** | Often states the balance | Usually asks the vendor to fill in the amount owed (a blank form) |

<Picture name="mailbox" />

A vendor the client buys from every month that shows a zero balance at year-end is exactly where an unrecorded invoice would hide, so the auditor selects vendors from a list of every vendor the client used during the year, such as the vendor master file or the cash disbursement records, not from the year-end payables listing, which leaves out every vendor with no recorded balance. Payables confirmations are most useful when controls are weak, when vendor statements are not available, or when the auditor suspects the client is holding back invoices.

**Example.** Polar Inc. buys raw materials from the same five suppliers every month, but two of them show no balance at December 31. The auditor sends blank confirmation requests to all five. One of the two replies that Polar owes \$62,000 for December shipments, which Polar has not recorded.

<MultipleChoice id="MCQ-AUD-00733">

The auditor of Bear Co. suspects that Bear held back vendor invoices at December 31, Year 1, to make its results look better, and plans to confirm accounts payable. Which vendors should the auditor select for confirmation?

- Vendors with the largest recorded balances at year-end
  > Selecting the largest recorded balances is the approach for receivables, where the risk is overstatement. Here the risk is understatement, and a held-back invoice can leave a large supplier with a small or zero balance.
- [o] Regular vendors, including those with small or zero balances
  > The concern is completeness, so the auditor selects the vendors Bear buys from regularly, whatever their recorded balance. A regular vendor with a zero balance is where an unrecorded invoice would hide.
- Vendors whose year-end balances were paid in full in January
  > These balances were recorded, and the January payments already support them. Confirming them adds little evidence about liabilities that were never recorded.
- Vendors chosen at random from the year-end payables listing
  > The listing includes only vendors with a recorded balance, so a vendor whose invoices were all held back is not on it. A sample from the recorded population cannot test completeness.

For payables, the main risk is understatement, so confirmations address completeness. The auditor selects from a list of all vendors the client used during the year, such as the vendor master file or the cash disbursement records, and focuses on major and regular suppliers, including those with small or zero year-end balances. The requests usually leave the amount blank and ask the vendor to state what Bear owes. The size of a recorded balance is the selection criterion for receivables, not for payables.

</MultipleChoice>

### Vendor Statements {/* #vendor-statements */}

When the auditor does not confirm payables, the vendors' own monthly statements are the usual outside evidence. A vendor statement lists what the vendor believes it is owed, so reconciling it to the client's balance for that vendor can bring an unrecorded invoice to light. It is weaker evidence than a confirmation, though. The statement is mailed to the client, which could alter it or hold back one that shows an unwelcome balance, while a confirmation goes from the auditor to the vendor and back without passing through the client's hands.

```drawing
id: FIG-AUD-00288
# The statement passes through the client, and the confirmation does not
text: Two routes. A vendor statement goes from the vendor to the client, which could change it, and from the client to the auditor. A confirmation goes from the auditor to the vendor and straight back.
slide: aud/11.1/statement/3
svg h=350
<text x="0" y="72" font-weight="500">Statement</text>
<text x="0" y="296" font-weight="500">Confirmation</text>
<g><rect x="300" y="2" width="300" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="450" y="75" text-anchor="middle">Vendor</text></g>
<g><rect x="840" y="2" width="300" height="120" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="990" y="75" text-anchor="middle">Client</text></g>
<g><rect x="1378" y="2" width="300" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1528" y="75" text-anchor="middle">Auditor</text></g>
<path d="M604 62L832 62M817.5 53.1L832 62L817.5 70.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1144 62L1370 62M1355.5 53.1L1370 62L1355.5 70.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="300" y="226" width="300" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="450" y="299" text-anchor="middle">Vendor</text></g>
<g><rect x="1378" y="226" width="300" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1528" y="299" text-anchor="middle">Auditor</text></g>
<path d="M604 286L1370 286M1355.5 277.1L1370 286L1355.5 294.9M618.5 294.9L604 286L618.5 277.1" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="990" y="166" text-anchor="middle" class="ax">It could change the statement</text>
[phone]
svg h=540 w=760
<text x="165" y="36" text-anchor="middle" font-weight="500">Statement</text>
<text x="595" y="36" text-anchor="middle" font-weight="500">Confirmation</text>
<g><rect x="2" y="64" width="326" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="165" y="132" text-anchor="middle">Vendor</text></g>
<g><rect x="2" y="244" width="326" height="110" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="165" y="290" text-anchor="middle">Client</text><text x="165" y="334" text-anchor="middle" class="ax">could change it</text></g>
<g><rect x="2" y="424" width="326" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="165" y="492" text-anchor="middle">Auditor</text></g>
<g><rect x="432" y="64" width="326" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="595" y="132" text-anchor="middle">Vendor</text></g>
<g><rect x="432" y="424" width="326" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="595" y="492" text-anchor="middle">Auditor</text></g>
<path d="M165 178L165 238M173.9 223.5L165 238L156.1 223.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M165 358L165 418M173.9 403.5L165 418L156.1 403.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M595 178L595 418M603.9 403.5L595 418L586.1 403.5M586.1 192.5L595 178L603.9 192.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
```

<Picture name="delivery-truck" />

Most differences between a vendor statement and the client's records are timing differences: a payment the client mailed in late December that the vendor recorded in January, or an invoice for goods that were still in transit at year-end. The auditor sorts out each difference by asking which side has it right at year-end. A payment in transit needs no entry, because the client has already recorded it. An invoice the client should have recorded, because it already owned the goods or had received the service, is a misstatement. So is a **credit memo**, the vendor's notice that the client owes less because it returned goods or was overcharged, that the client never recorded.

| Difference at year-end | Who has it right? | What the client does |
|---|---|---|
| Payment in the mail | Client | Nothing |
| Goods in transit, shipped FOB destination | Client | Nothing until they arrive |
| Goods in transit, shipped FOB shipping point | Vendor | Records the purchase and the payable |
| Credit memo that the client did not record | Vendor | Reduces the payable |

**Example.** Panda Industries' records show \$48,000 owed to a supplier at December 31. The supplier's statement shows \$70,000. The difference consists of a \$12,000 check that Panda mailed on December 30 and the supplier recorded on January 4, and a \$10,000 invoice for goods shipped FOB shipping point on December 28 that Panda had not recorded. The payment is a timing difference. The invoice is a liability Panda should have recorded, because it owned the goods once they shipped, so the correct balance is \$58,000. Correcting the supplier's side is the check: \$70,000 - \$12,000 = \$58,000. When the two sides do not meet, a difference is still unexplained.

```drawing
id: FIG-AUD-00289
# Panda owes $58,000 of the $70,000
text: The supplier's statement of $70,000 in three parts. $48,000 is in Panda's records too. $10,000 is an invoice that Panda never recorded, and owes. $12,000 is already paid, by a check that was in the mail at year-end. The first two parts make $58,000.
slide: aud/11.1/statement/2
stack max=70000 The supplier's statement: $70,000
- gray 48000 $48,000 ;; In Panda's records
- green 10000 $10,000 ;; Owed, but // not recorded
- (hatch) 12000 $12,000 ;; Paid, check // in the mail
eq $48,000 | + $10,000 | = [g:$58,000 owed]
```

<MultipleChoice id="MCQ-AUD-00734">

At December 31, Year 1, Bear Co.'s records show \$60,000 owed to Polar Inc., but Polar's December statement shows \$85,000. Bear mailed a \$15,000 check on December 29 that Polar recorded on January 3, and did not record Polar's \$10,000 invoice for goods shipped FOB shipping point on December 28. What amount should Bear report as owed to Polar?

- \$60,000
  > This accepts Bear's listing. Under FOB shipping point, Bear owned the goods once they shipped on December 28, so the \$10,000 invoice is a year-end liability.
- [o] \$70,000
  > Bear's \$60,000 plus the \$10,000 unrecorded invoice. Polar's \$85,000 less the \$15,000 payment in transit gives the same amount.
- \$85,000
  > This accepts Polar's statement. Bear mailed and recorded the \$15,000 payment in December, so at year-end Polar's balance is too high by that amount.
- \$95,000
  > This adds the unrecorded invoice to Polar's balance, which already includes it. The invoice is missing from Bear's records, not from Polar's.

The auditor reconciles the vendor statement to Bear's records and asks which side is right for each difference. Bear mailed and recorded the \$15,000 payment in December, so it is a timing difference that needs no entry. The \$10,000 invoice is for goods Bear owned at year-end under FOB shipping point terms, so Bear should have recorded it. The correct balance is \$60,000 + \$10,000 = \$70,000, which also equals Polar's \$85,000 less the \$15,000 payment in transit.

```drawing
id: FIG-AUD-01231
# Each side is missing one thing that the other knows
text: A table. Balance, Bear's records: $60,000; Polar's statement: $85,000. Goods shipped December 28, Bear's records: 10,000; Polar's statement: Already in. Check in the mail, Bear's records: Already in; Polar's statement: (15,000). Owed, Bear's records: $70,000; Polar's statement: $70,000.
table | Bear's records | Polar's statement
- Balance | $60,000 | $85,000
- Goods shipped December 28 | 10,000 | Already in
- Check in the mail | Already in | (15,000)
- (total) Owed | $70,000 | $70,000
[phone]
table | Bear | Polar
- Balance | $60,000 | $85,000
- Goods shipped | 10,000 |
- Check in the mail | | (15,000)
- (total) Owed | $70,000 | $70,000
```

</MultipleChoice>

---

## Other Procedures for Payables and Expenses {/* #other-procedures-for-payables-and-expenses */}

| Procedure | Assertion addressed |
|---|---|
| Search for unrecorded liabilities; confirm vendors with small or zero balances | Completeness |
| Vouch recorded payables to purchase orders, receiving reports, and invoices | Existence |
| Test purchases cutoff using receiving reports near year-end | Cutoff |
| Recalculate accruals such as wages, interest, and utilities | Accuracy, valuation, and allocation |
| Review expense accounts for items that belong elsewhere (for example, capital expenditures charged to repairs) | Classification |
| Review notes for purchase commitments and other obligations | Presentation |

Purchases cutoff works exactly as described in [Auditing Inventory and Cost of Sales](./auditing-inventory-and-cost-of-sales.md): goods received before year-end should be recorded as purchases and payables, and goods received after year-end should not, unless they were shipped FOB shipping point before year-end. The buyer owns those goods while they are still in transit, so it records the purchase and the payable.

<MultipleChoice id="MCQ-AUD-00735">

Reviewing Grizzly Inc.'s repairs and maintenance expense, the auditor finds a \$90,000 charge for a new roof that extends a warehouse's useful life by ten years. It agrees with the contractor's invoice and was recorded in November, when the work was done. Which assertion does this review primarily address?

- Occurrence
  > Occurrence asks whether a recorded transaction really happened. The roof was installed and billed, so the charge is real; the question is which account it belongs in.
- Completeness
  > Completeness asks whether all transactions were recorded. The roof was recorded, and reviewing recorded expenses cannot find an omitted one.
- [o] Classification
  > Reviewing expense accounts for items that belong elsewhere, such as capital expenditures charged to repairs, tests whether transactions are recorded in the proper accounts.
- Accuracy, valuation, and allocation
  > This assertion concerns whether amounts are recorded correctly, tested by recalculating accruals and vouching amounts. The \$90,000 agrees with the invoice; the problem is the account, not the amount.

The auditor reviews expense accounts for items that belong elsewhere, a test of classification. A cost that extends an asset's useful life should be capitalized, so the \$90,000 roof belongs in property, plant, and equipment rather than in repairs and maintenance. The charge is real, agrees with the invoice, and was recorded in the period the work was done, so occurrence, accuracy, and cutoff are not the issue.

</MultipleChoice>

### Testing Expenses {/* #testing-expenses */}

<Picture name="audit" />

Most expense accounts are tested with a mix of **analytical procedures** and **tests of details**. The auditor compares each expense by month and against the prior year and the budget, and investigates fluctuations that the auditor's understanding of the business does not explain. Expenses that can be predicted, such as rent under a lease or depreciation, are often tested by recalculation. The auditor also examines large or unusual entries, vouching them to invoices and approvals, and tests **prepaid expenses** and **accrued liabilities** together with the expense accounts they affect.

**Example.** On October 1, Polar Supply Inc. paid \$36,000 for 12 months of insurance and charged all of it to expense. Three months had passed by December 31, so the expense of Year 1 is \$36,000 × 3/12 = \$9,000, and the other \$27,000 is a prepaid asset. One computation has tested both accounts, and it shows that insurance expense is overstated by \$27,000.

**Example.** Polar's repairs expense runs at about \$5,000 or \$6,000 a month, except in September, when it was \$51,000. The auditor vouches the month's entries and finds two invoices: \$5,000 to fix a loading door, and \$46,000 for a new forklift that will last eight years. The forklift is real, and its amount is right, but it is in the wrong account, so the misstatement is one of classification. Polar moves the \$46,000 to equipment and depreciates it.

```drawing
id: FIG-AUD-01720
# One month of repairs does not look like the others
text: Repairs expense by month. July $5,000, August $6,000, September $51,000, October $6,000, and November $5,000. September includes a forklift for $46,000, which is an asset.
slide: aud/11.10/spike
columns h=360 $
- Jul | 5,000
- Aug | 6,000
- green Sep | 51,000
- Oct | 6,000
- Nov | 5,000
small September includes a new forklift for $46,000, which is an asset.
```

The same error can go the other way. An asset charged to expense is found in the expense accounts, above all in repairs. An expense recorded as an asset, which makes profit look better, is found by vouching the additions to property and equipment.

<Picture name="lawyer" />

Some expense accounts are worth vouching even when their amounts are small, because the invoices say something that the amounts do not. Legal fees may show a lawsuit, or a lawyer, that management never mentioned. Consulting fees for vague "services" raise the question of whether there is a contract and whether any work was done. Officers' travel and expense reports show whether someone other than the officer approved them and whether the trip was for the business.

Data analytics makes some expenditure tests far more powerful. The auditor can scan every disbursement for the year to find **duplicate payments** (same vendor, amount, and invoice number) or compare the vendor master file with the employee master file to find vendors that share an address or bank account with an employee, a common sign of fictitious vendor fraud. Neither search replaces the other. A clerk who bills the company every month through a made-up consulting firm gives each invoice a new number, so a search for duplicates finds nothing.

:::warning[Common Exam Trap]

For accounts payable, the primary concern is **completeness** (understatement); for accounts receivable, it is **existence** (overstatement). Vouching recorded payables tests existence and will never find an unrecorded liability. To test completeness, the auditor must start outside the payables records.

:::

<MultipleChoice id="MCQ-AUD-00736">

The auditor of Panda Industries is concerned that an employee in accounts payable has set up a fictitious vendor and is paying it for services Panda never received. The auditor has electronic access to Panda's master files and to all of its disbursement records for the year. Which of the following data analytic tests would most likely detect this scheme?

- Scanning disbursements for matching vendor, amount, and invoice number
  > This test finds duplicate payments of the same invoice. A fictitious vendor's invoices are each new, so they would not repeat.
- Comparing each month's expenses with the prior year and the budget
  > A monthly comparison can flag an unexplained fluctuation, but steady payments to a fictitious vendor can blend in with normal spending, and the test does not point to a vendor.
- Recalculating rent expense from the terms of Panda's leases
  > Recalculation suits predictable expenses such as rent. It does not test payments to other vendors.
- [o] Matching vendor addresses and bank accounts to employee records
  > An employee who creates a fictitious vendor often uses his or her own address or bank account, so comparing the vendor master file with the employee master file can flag the vendor.

Data analytics lets the auditor test every disbursement and every vendor rather than a sample. To find fictitious vendors, the auditor compares the vendor master file with the employee master file, looking for vendors that share an address or bank account with an employee. Scanning for the same vendor, amount, and invoice number finds duplicate payments, a different problem, and analytical comparisons and recalculations are not aimed at a particular vendor.

</MultipleChoice>

### Debit Balances in Accounts Payable {/* #debit-balances-in-accounts-payable */}

The accounts payable listing sometimes includes vendors with **debit balances**: the client paid an invoice twice, paid in advance, or returned goods after paying for them. A debit balance is not a reduction of what the client owes its other vendors. It is a claim against that vendor, an asset, and GAAP does not allow it to be offset against amounts owed to different vendors. Netting understates both the liability and the asset, and it can hide an overpayment that was never recovered or a payment to a vendor that does not exist.

<Picture name="check" />

The auditor reviews the listing for debit balances, investigates the larger ones by examining the related payments and correspondence, and proposes reclassifying material amounts to a current asset, such as other receivables or prepaid expenses. A debit balance caused by a duplicate payment is also a sign that the controls described earlier in this chapter failed.

**Example.** Grizzly Inc.'s payables listing totals \$455,000, the net of \$480,000 of credit balances and \$25,000 of debit balances. Of the debit balances, \$18,000 is a duplicate payment that the vendor has agreed to refund, and \$7,000 is an advance on goods to be delivered in February. Grizzly should report accounts payable of \$480,000 and \$25,000 of current assets: an \$18,000 receivable and a \$7,000 prepayment.

<MultipleChoice id="MCQ-AUD-00737">

Kodiak Corp.'s accounts payable subsidiary ledger shows credit balances of \$620,000 and, for other vendors, debit balances of \$35,000 from duplicate and advance payments. The general ledger shows the net \$585,000. How should the auditor expect Kodiak to report the \$35,000?

- [o] As a current asset, separate from accounts payable
  > Debit balances are claims against those vendors, so they are reported as assets, such as other receivables or prepaid expenses, and accounts payable is reported at \$620,000.
- As a reduction of the credit balances in accounts payable
  > A debit balance with one vendor cannot be offset against amounts owed to other vendors. Netting understates both the liabilities and the assets.
- As an addition to the credit balances in accounts payable
  > The debit balances are amounts the vendors owe Kodiak or goods Kodiak has paid for in advance. They are not amounts Kodiak owes.
- As an expense of the year in which the payments were made
  > A duplicate payment is usually recoverable from the vendor, and an advance becomes inventory or an expense when the goods or services arrive. Neither is an expense now.

The accounts payable listing should not net debit balances against credit balances owed to other vendors. Kodiak reports accounts payable of \$620,000 and reclassifies the \$35,000 of debit balances to current assets: a receivable for the duplicate payments and a prepayment for the advances. The auditor also follows up on the duplicate payments, which point to a weakness in the controls over disbursements.

```drawing
id: FIG-AUD-01232
# Netting hides $35,000 on both sides of the balance sheet
text: Bars to compare. The general ledger's net payables: $585,000. What Kodiak owes its vendors: $620,000 (accounts payable). What other vendors owe Kodiak: $35,000 (current asset).
stack max=620000 The general ledger's net payables
- gray 585000 $585,000
- (hatch) 35000
stack max=620000 What Kodiak owes its vendors
- green 620000 $620,000 ;; Accounts payable
stack max=620000 What other vendors owe Kodiak
- green 35000 $35,000 ;; Current asset
```

</MultipleChoice>

### Purchase Commitments {/* #purchase-commitments */}

A **purchase commitment** is a contract to buy goods or services in the future at a set price. Because nothing has been delivered or billed, a commitment leaves no trace in the payables records, yet a large one binds the entity to future cash outflows, so significant purchase commitments are disclosed in the notes. A commitment can also require a loss. When an entity has a firm, noncancelable commitment to buy inventory that it has not hedged, and the market price falls below the contract price by year-end, it recognizes the loss in earnings, measured the same way as a write-down of inventory on hand, along with a liability. A rise in price is not recognized.

<Picture name="handshake" />

Since the accounting records will not show them, the auditor looks for commitments elsewhere. It reads significant contracts and the board minutes, inquires of purchasing personnel, reviews open purchase orders for unusually large or long-term orders, and may confirm the terms of significant contracts with the vendors. It then compares the contract prices with year-end market prices.

**Example.** On November 1, Bear Co. signed a noncancelable contract to buy 10,000 units of a raw material in March at \$20 a unit. By December 31 the market price had fallen to \$17. Bear recognizes a loss of 10,000 × \$3 = \$30,000 and a liability for the same amount, and it discloses the commitment.

```drawing
id: FIG-AUD-00290
# Only a fall in the price is recorded
text: Three cards for a contract to buy 10,000 units at $20 each. If the market price falls to $17, Bear Co. records a loss of $30,000 and a liability. If the price rises, it records nothing. Either way, it discloses a significant commitment.
slide: aud/11.1/promise/3
cards h=220
- ![coins-down] The price falls to $17 ;; Record a $30,000 loss and a liability
- ![coins] The price rises ;; Record nothing
- ![contract] Either way ;; Disclose a significant commitment
```

<MultipleChoice id="MCQ-AUD-00738">

On October 1, Year 1, when the market price was \$16, Panda Industries signed a noncancelable, unhedged contract to buy 20,000 units in February at \$15 each. The price was \$12 at December 31, Year 1, and \$13 on February 20, Year 2. What loss should Panda recognize in Year 1?

- \$0
  > Disclosure alone is not enough when the market price of the goods under a firm, noncancelable commitment has fallen below the contract price by year-end. The loss is recognized.
- \$40,000
  > This uses the February price of \$13. The loss is measured at the balance sheet date; the later recovery reflects conditions after year-end.
- [o] \$60,000
  > At December 31 the market price was \$3 below the \$15 contract price, so the loss is 20,000 × \$3.
- \$80,000
  > This measures the decline from the \$16 price at signing. The loss is the excess of the contract price over the year-end market price, not the change in market price.

A loss on a firm, noncancelable, unhedged commitment to buy inventory is recognized when the market price falls below the contract price, measured as it would be for inventory on hand: (\$15 - \$12) × 20,000 = \$60,000, with a liability for the same amount. The measurement uses the price at the balance sheet date, so the partial recovery in February does not reduce it. Panda also discloses the commitment.

```drawing
id: FIG-AUD-01233
# The loss is the gap on December 31
text: A line of the market price against the contract price of $15. The market price is $16 on October 1, $12 on December 31, and $13 on February 20. The loss is the $3 between the contract price and the price on December 31, for 20,000 units.
chart h=480 x=0..5 y=0..20:5 $ xt="0 October 1, 3 December 31, 4.7 February 20" left=130 right=130
- hline gray 15
- line green 0,16 3,12 4.7,13
- dot green 3,12
- note 0.9,18.3 ;; Contract: $15
- note 2.45,8.5 ;; $12: a loss of $3 a unit
- note 4.25,10.3 ;; $13
small Market price of a unit. The $3 on 20,000 units is $60,000.
[phone]
chart h=480 x=0..5 y=0..20:5 $ xt="0 Oct. 1, 3 Dec. 31, 4.7 Feb. 20" left=95 right=80
- hline gray 15
- line green 0,16 3,12 4.7,13
- dot green 3,12
- note 0.8,18.3 ;; Contract: $15
- note 2.2,8.3 ;; $12: $3 lost
- note 4.3,10 ;; $13
small Market price of a unit. The $3 on 20,000 units is $60,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00739">

The auditor of Polar Inc. wants to learn whether Polar has entered into any significant contracts to buy raw materials in future periods at fixed prices. Which of the following procedures would most likely bring such commitments to the auditor's attention?

- Vouching recorded purchases to the related vendor invoices
  > Vouching starts from purchases already recorded. A commitment for future deliveries has not been recorded, so it cannot be selected.
- Tracing receiving reports to entries in the purchases journal
  > Receiving reports cover goods that have arrived. Goods under a commitment for future periods have not arrived yet.
- Confirming year-end balances owed to Polar's major vendors
  > A confirmation of balances asks what Polar owes now. Nothing is owed yet under a commitment for future deliveries, unless the request asks about contracts specifically.
- [o] Inquiring of purchasing staff and reading contracts
  > Commitments leave no trace in the accounting records, so the auditor asks the people who negotiate them and reads the contracts and the board minutes.

Purchase commitments are not recorded until the goods or services are received, so procedures that start from the accounting records or from goods received cannot find them. The auditor inquires of purchasing personnel, reads significant contracts and the board minutes, reviews open purchase orders, and may confirm the terms of significant contracts with the vendors. It then compares contract prices with year-end market prices to see whether a loss must be recognized, and checks that significant commitments are disclosed.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00740">

Bear Co.'s accounts payable department files each receiving report until the matching vendor invoice arrives, then performs the three-way match and records the liability. At December 31, Year 1, the file of unmatched receiving reports holds reports dated December 18 through December 31. Why should the auditor examine these receiving reports?

- To test that recorded payables are supported by real purchases
  > That is a test of existence, which starts from recorded payables. These receiving reports have no recorded payable yet.
- To confirm that the prices billed agree with the purchase orders
  > Price agreement is checked in the three-way match once the invoice arrives. These goods have not been billed or matched.
- [o] To find goods received before year-end with no recorded payable
  > Goods received in December are owed for at December 31, whether or not the invoice has arrived. Unmatched receiving reports point straight to liabilities that are not yet recorded.
- To check that no vendor invoice has been paid more than once
  > Duplicate payments involve invoices that have been recorded and paid. These receiving reports have no invoice recorded at all.

Because Bear records a liability only after the invoice arrives and the three-way match is done, goods received late in the year can be owed for at year-end with nothing recorded. Reviewing unmatched receiving reports from before year-end is part of the search for unrecorded liabilities: each December report without a recorded payable is a liability Bear should accrue at December 31.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00741">

Bear Co.'s December 31, Year 1, accounts payable listing agrees with the general ledger. In its search for unrecorded liabilities, the auditor examines these payments made in January, Year 2:

| Payment for | Amount | On the year-end listing? |
|---|---:|---|
| Legal services performed in December, billed January 10 | \$22,000 | No |
| Goods shipped FOB shipping point December 29, received January 4 | 30,000 | No |
| Goods shipped FOB destination December 30, received January 3 | 16,000 | No |
| December rent | 9,000 | Yes |
| Advertising for a campaign that ran in January | 14,000 | No |

What amount of unrecorded liabilities should the auditor propose adding to accounts payable at December 31, Year 1?

- \$22,000
  > This includes only the legal services. Under FOB shipping point, Bear owned the goods once they shipped on December 29, so it owed for them at year-end.
- [o] \$52,000
  > The December legal services, \$22,000, and the goods shipped FOB shipping point before year-end, \$30,000, were owed at December 31 but not recorded.
- \$61,000
  > This also adds the December rent, which is already on the listing. Adding it again would count it twice.
- \$68,000
  > This also adds the goods shipped FOB destination. The seller owned those goods until they arrived on January 3, so Bear owed nothing for them at year-end.

The search for unrecorded liabilities asks, for each later payment, when the services were received or the goods became Bear's. The legal services were performed in December, and the goods shipped FOB shipping point became Bear's when they shipped on December 29, so both were liabilities at December 31: \$22,000 + \$30,000 = \$52,000. The goods shipped FOB destination and the January advertising belong to Year 2, and the rent was already recorded.

```drawing
id: FIG-AUD-01234
# Two of the five payments were owed and left out
text: Bars to compare. Owed at year-end, and not on the listing: $52,000: $22,000 (legal services in December) and $30,000 (goods shipped December 29). Nothing to add: $16,000 (came January 3), $9,000 (on the list) and $14,000 (January ads).
stack max=52000 Owed at year-end, and not on the listing: $52,000
- green 22000 $22,000 ;; Legal services in December
- green 30000 $30,000 ;; Goods shipped December 29
stack max=52000 Nothing to add
- (hatch) 16000 $16,000 ;; Came January 3
- (hatch) 9000 $9,000 ;; On the list
- (hatch) 14000 $14,000 ;; January ads
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00742">

In which of the following situations would the auditor of Polar Inc. most likely decide to confirm accounts payable?

- [o] Purchasing controls are weak and vendor statements are unavailable
  > Confirmations are most useful when controls are weak and vendor statements cannot be relied on, because the auditor then needs evidence directly from the vendors about what Polar owes.
- Purchasing controls are strong and vendor statements all reconcile
  > Strong controls and vendor statements that reconcile already provide reliable evidence about payables, so confirmation would add little.
- Most year-end balances were paid in January and agree to invoices
  > Payments after year-end that agree with invoices already support the recorded balances. Confirmation of payables is aimed at what was not recorded.
- Polar's accounts receivable have already been confirmed this year
  > Receivable confirmations address the existence of amounts customers owe Polar. They say nothing about whether Polar's payables are complete.

Confirming payables is not required, because vendor invoices and statements usually provide reliable outside evidence. It is most useful when controls are weak, when vendor statements are not available, or when the auditor suspects that the client is holding back invoices. When the auditor does confirm, it selects regular vendors, including those with small or zero balances, and usually asks them to fill in the amount owed.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00743">

The auditor of Grizzly Inc. wants evidence that the accounts payable recorded at December 31, Year 1, represent goods and services that Grizzly actually received. Which of the following procedures would provide it?

- Examining January disbursements and the invoices behind them
  > This is the search for unrecorded liabilities. It starts outside the payables records and tests completeness, not whether recorded payables are real.
- Confirming payables with vendors that show zero balances
  > Confirming vendors with small or zero balances looks for liabilities that were never recorded, a completeness test.
- Recalculating accrued liabilities such as wages and interest
  > Recalculation tests whether accruals are computed correctly, which addresses accuracy and valuation rather than whether purchases occurred.
- [o] Vouching recorded payables to receiving reports and invoices
  > Starting from the recorded payables and examining the receiving reports and invoices behind them tests whether each recorded liability is for goods or services actually received.

The direction of a test determines the assertion it addresses. Vouching recorded payables to purchase orders, receiving reports, and vendor invoices starts with what is recorded and looks for support, a test of existence. The search for unrecorded liabilities and confirmations of vendors with small or zero balances run the other way and test completeness, the main concern for payables, and recalculating accruals tests accuracy and valuation.

</MultipleChoice>
