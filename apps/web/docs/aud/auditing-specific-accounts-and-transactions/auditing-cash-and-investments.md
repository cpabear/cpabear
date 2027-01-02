---
uid: aud-auditing-cash-and-investments
description: "Auditing cash and investments: bank confirmations, reconciliations, kiting, lapping, and securities. Free AUD chapter with practice questions."
---

# Auditing Cash and Investments

<Picture name="pocket" />

Cash is the most liquid asset an entity owns, which makes it the easiest to steal and one of the easiest balances to manipulate around year-end. Investments raise a different problem: the balance may be easy to confirm, but its fair value can rest on models and judgment. This chapter covers the core cash procedures (confirmation and the bank reconciliation), two cash fraud schemes the exam likes (lapping and kiting), and then the audit of investments in securities, with emphasis on the audit considerations for measuring and disclosing fair value.

---

## Confirming Cash {/* #confirming-cash */}

The auditor confirms cash balances directly with the financial institutions that hold them. For bank deposits and loans, the AICPA's **Standard Form to Confirm Account Balance Information with Financial Institutions** asks the bank to report each deposit balance and each direct loan, with its interest rate, due date, and collateral. Many confirmations are now sent and returned electronically through an intermediary service, which the auditor must evaluate for reliability (see [External Confirmations](../audit-evidence-and-procedures/external-confirmations.md)).

<Picture name="letter" />

The auditor sends requests to **every bank the client did business with during the year**, including banks where the client closed an account. An account closed in March may have been reopened, and a bank relationship may include a loan the client has not recorded. The standard form does not ask the bank to search its records comprehensively, so the auditor confirms lines of credit, compensating balance arrangements, and guarantees separately, usually with letters addressed to the bank officer responsible for the relationship.

For issuers, PCAOB standards (under the confirmation standard effective for fiscal years ending on or after June 15, 2025) **require** the auditor to confirm cash and cash equivalents held by third parties, or to obtain the same evidence by directly accessing information held by a knowledgeable external source, such as the bank's records. For nonissuers, current AICPA auditing standards (GAAS) leave the decision to confirm cash to the auditor's judgment, although confirming bank balances is standard practice. A revised AICPA confirmation standard adds an explicit cash confirmation requirement for nonissuers, but it is effective for periods ending on or after December 15, 2028, and is not testable until 2029.

<MultipleChoice id="MCQ-AUD-00660">

Kodiak Corp. used four banks during Year 1. It closed its account at North Bank in April, Year 1. At December 31, Year 1, Kodiak had a material balance at South Bank, a material balance and a term loan at East Bank, and an immaterial balance at West Bank. To which banks should Kodiak's auditor send confirmation requests?

- East Bank only
  > This confirms only the bank with a recorded loan. The standard form also asks each bank to report deposit balances, and the auditor confirms with every bank the client used, not just its lenders.
- East Bank and South Bank
  > This limits the requests to material balances. An immaterial balance at West Bank does not rule out an unrecorded loan or other arrangement there, and this choice also skips the closed account at North Bank.
- East Bank, South Bank, and West Bank
  > This leaves out North Bank because the account was closed. An account closed in April may have been reopened, and the bank may hold a loan Kodiak has not recorded.
- [o] All four banks
  > The auditor sends requests to every bank the client did business with during the year, including a bank where the client closed its account.

The auditor confirms cash with every bank the client did business with during the year, whatever the size of the year-end balance and even where the client closed its account during the year. A reply can reveal a balance or a loan the client did not record, which requests sent only to banks with known material balances would miss. Kodiak used all four banks during Year 1, so all four receive requests.

```drawing
id: FIG-AUD-01148
# Every bank used in Year 1 gets a request
text: Four bars across Year 1. Kodiak used North Bank until April. It used South Bank, with a material balance, East Bank, with a material balance and a loan, and West Bank, with an immaterial balance, all year. All four get a request.
svg h=270
<text x="0" y="50" font-weight="500">North Bank</text><path d="M260 38H540" stroke="var(--green)" stroke-width="30" /><text class="ax" x="1140" y="50">Closed in April</text>
<text x="0" y="120" font-weight="500">South Bank</text><path d="M260 108H1100" stroke="var(--line)" stroke-width="30" /><text class="ax" x="1140" y="120">Material balance</text>
<text x="0" y="190" font-weight="500">East Bank</text><path d="M260 178H1100" stroke="var(--line)" stroke-width="30" /><text class="ax" x="1140" y="190">Material balance and a loan</text>
<text x="0" y="260" font-weight="500">West Bank</text><path d="M260 248H1100" stroke="var(--line)" stroke-width="30" /><text class="ax" x="1140" y="260">Immaterial balance</text>
small Each bar is the part of Year 1 when Kodiak used the bank.
[phone]
svg h=470
<text x="0" y="40"><tspan font-weight="500">North Bank</tspan><tspan dx="22" class="ax">Closed in April</tspan></text><path d="M0 80H266" stroke="var(--green)" stroke-width="30" />
<text x="0" y="158"><tspan font-weight="500">South Bank</tspan><tspan dx="22" class="ax">Material balance</tspan></text><path d="M0 198H800" stroke="var(--line)" stroke-width="30" />
<text x="0" y="276"><tspan font-weight="500">East Bank</tspan><tspan dx="22" class="ax">Material balance and a loan</tspan></text><path d="M0 316H800" stroke="var(--line)" stroke-width="30" />
<text x="0" y="394"><tspan font-weight="500">West Bank</tspan><tspan dx="22" class="ax">Immaterial balance</tspan></text><path d="M0 434H800" stroke="var(--line)" stroke-width="30" />
small Each bar is the part of Year 1 when Kodiak used the bank.
```

</MultipleChoice>

---

## Testing the Bank Reconciliation {/* #testing-the-bank-reconciliation */}

<Picture name="bookkeeper" />

The client's year-end bank reconciliation connects the balance the bank reports to the balance in the general ledger. The auditor tests it by:

1. Agreeing the **balance per bank** to the bank confirmation and the **balance per books** to the general ledger.
2. Recalculating the reconciliation.
3. Tracing **outstanding checks** to checks that cleared the bank after year-end, and investigating any that are unusually large or long outstanding.
4. Tracing **deposits in transit** to deposits the bank recorded shortly after year-end. A deposit that takes a week to appear deserves a question.
5. Examining support for any other reconciling items.

The key evidence for steps 3 and 4 is a **cutoff bank statement**: a statement covering a short period after year-end (often 7 to 10 days) that the bank sends **directly to the auditor**. Because it never passes through the client's hands, the client cannot alter it to hide a problem.

<Picture name="both-ways" />

The cutoff bank statement also supports a test in the other direction. The auditor compares the checks dated on or before year-end that cleared on the cutoff statement with the list of outstanding checks. A check that cleared but is missing from the list means outstanding checks were understated, which inflates the adjusted bank balance. Leaving checks off the list is a classic way for an employee who prepares the reconciliation to hide a cash shortage, and tracing only the checks on the list will never find it.

Say that the list of outstanding checks at Grizzly Kayaks Inc. has checks 201 and 204 on it. Both cleared in January, so the test from the list to the bank finds nothing wrong. Check 203, for \$8,000, is dated December 24 and also cleared in January. Only the test from the bank to the list finds it.

```drawing
id: FIG-AUD-00255
# Only the test that starts at the bank finds check 203
text: Two papers side by side. The client's list of outstanding checks has check 201 for $6,000 and check 204 for $9,000, and both are on the cutoff bank statement too. The bank statement also shows check 203 for $8,000, a December check that is not on the client's list.
slide: aud/10.2/checks/2
svg h=430 w=1680
<rect x="4" y="4" width="600" height="410" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1076" y="4" width="600" height="410" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="70" font-weight="500">The client's list</text><path class="gr" d="M44 104H564" />
<text x="1116" y="70" font-weight="500">Cutoff bank statement</text><path class="gr" d="M1116 104H1636" />
<text x="44" y="180">201</text><text x="564" y="180" text-anchor="end">$6,000</text>
<text x="44" y="360">204</text><text x="564" y="360" text-anchor="end">$9,000</text>
<text x="1116" y="180">201</text><text x="1636" y="180" text-anchor="end">$6,000</text>
<text x="1116" y="270">203</text><text x="1636" y="270" text-anchor="end">$8,000</text>
<text x="1116" y="360">204</text><text x="1636" y="360" text-anchor="end">$9,000</text>
<pointer from="640 168" to="1040 168" class="dark" bend="0" />
<pointer from="640 348" to="1040 348" class="dark" bend="0" />
<pointer from="1040 258" to="640 258" class="green" bend="0" />
<text x="564" y="270" text-anchor="end" style="fill:var(--quiet)">Not on the list</text>
[phone]
table Check | On the list | At the bank
- 201, $6,000 | Yes | Yes
- 203, $8,000 | __=yellow No__ | Yes
- 204, $9,000 | Yes | Yes
```

**Example.** Kodiak Partners' December 31 bank reconciliation shows a balance per bank of \$425,000, outstanding checks of \$42,000, and a deposit in transit of \$15,000. The auditor agrees \$425,000 to the bank confirmation and recalculates: \$425,000 - \$42,000 + \$15,000 = \$398,000, which agrees with the general ledger. Using the cutoff bank statement through January 10, the auditor confirms that the outstanding checks cleared and that the bank recorded the \$15,000 deposit on January 2.

<RealExample logos="patisserie-valerie" title="A cake shop's bank reconciliations">

<Picture name="layer-cake" />

Every reconciling item has to be followed up. Patisserie Valerie was a chain of cake shops in Britain. In 2016, one of its bank accounts held about £543,000 by the bank's own letter, next to £10.6 million of reconciling items. In another account, more than 300 of the deposits that it counted at year-end, September 30, were dated in October. The auditor did not follow them up. Britain's Financial Reporting Council, which [fined the audit firm £2.34 million](https://www.frc.org.uk/documents/1405/Grant_Thornton_Patisserie_Valerie_Final_Report.pdf) in 2021, wrote that "no reconciliation can be audited properly without checking the transaction date to see that it was before year end." The audit followed British standards, but the test is the same one.

</RealExample>

<MultipleChoice id="MCQ-AUD-00661">

Bear Co.'s cashier, who prepares the bank reconciliation, may have concealed a theft by omitting checks from the December 31, Year 1, outstanding check list. The auditor has a cutoff statement directly from the bank. Which of the following procedures would most likely detect the concealment?

- Tracing each check on the outstanding check list to the cutoff bank statement
  > This starts from the listed checks and confirms that they were real and cleared. A check left off the list is never selected, so this direction cannot find it.
- Agreeing the balance per bank on the reconciliation to the bank confirmation
  > The balance per bank is correct; the concealment is in a reconciling item. Agreeing the bank balance does not reveal checks missing from the outstanding list.
- Tracing the deposits in transit to deposits on the cutoff bank statement
  > This tests whether the listed deposits were real and timely. The suspected scheme understates outstanding checks rather than inventing deposits.
- [o] Comparing checks dated by year-end that cleared in January with the list
  > Checks dated on or before December 31 that cleared in early January were outstanding at year-end. Any such check missing from the list reveals understated outstanding checks.

Understating outstanding checks raises the adjusted bank balance so that it agrees with a book balance that includes cash the cashier has taken. To detect it, the auditor starts from evidence outside the reconciliation, the checks dated on or before year-end that cleared on the cutoff bank statement, and compares them with the list of outstanding checks. The cutoff statement comes directly from the bank, so the cashier cannot alter it. Tracing the listed checks tests the other direction and would not find the omitted ones.

</MultipleChoice>

### Reconciling Items That Need an Entry {/* #reconciling-items-that-need-an-entry */}

A reconciling item can be real and still need an entry. For each one, ask which side has to catch up. When the bank is behind, as with a deposit in transit or an outstanding check, the books are already right and nothing is recorded. When the books are behind, as with a customer's check that the bank returned or a bank fee, cash is misstated until the client records the item, so the auditor proposes an entry.

A deposit in transit is real only if the company had the money by year-end. An old outstanding check needs a question, not a guess: the payee may have lost it and still be owed, or the payment may never have been owed at all.

**Example.** Grizzly Kayaks Inc.'s reconciliation starts at a bank balance of \$160,000 and ends at the book balance of \$178,000. The auditor tests each line:

| Item on the client's reconciliation | Amount | What the auditor finds |
|---|---:|---|
| Deposit 1 | \$12,000 | Checks received on December 31, at the bank on January 2: a real deposit in transit |
| Deposit 2 | 20,000 | Store sales of January 3 to 8, recorded in December: not cash at year-end |
| Outstanding checks | (17,000) | Real, but an \$8,000 December check was left off the list, and so was a \$10,000 check for a transfer to another account |
| Customer's returned check | 3,000 | Real, but the books have not recorded it |

The auditor builds the year-end balance from the bank's number: \$160,000 + \$12,000 - \$35,000 of checks = **\$137,000**. Entries for deposit 2, the returned check, and the transfer, which was recorded in January, bring the books down by \$33,000 to \$145,000. The last \$8,000, the amount of the omitted check, is still unexplained. One bookkeeper opens the bank statements, records the cash, and prepares the reconciliation, and nobody reviews it, so the auditor treats the difference as a possible shortage and reports it to a level of management above the bookkeeper.

### Proof of Cash {/* #proof-of-cash */}

A year-end bank reconciliation proves only that two balances agree on one date. It cannot reveal a receipt and a disbursement of the same amount that were both left out of the books during the month, because they cancel out in the ending balance. A **proof of cash**, sometimes called a four-column reconciliation, closes that gap. It reconciles the beginning balance, the month's receipts, the month's disbursements, and the ending balance, each per bank and per books. Each column must reconcile on its own, so the auditor sees the month's flows and not just its ending position.

<Picture name="calculator-tape" />

To reconcile receipts, the auditor starts with deposits per bank, subtracts the deposits in transit at the beginning of the month (recorded in the books last month), and adds the deposits in transit at the end of the month (recorded in the books but not yet by the bank). The result should equal receipts per books. Disbursements work the same way with outstanding checks: checks paid per bank, less outstanding checks at the beginning of the month, plus outstanding checks at the end, should equal disbursements per books.

**Example.** In December, Polar Inc.'s bank credited deposits of \$610,000. Deposits in transit were \$30,000 at November 30 and \$45,000 at December 31, so receipts per books should be \$610,000 - \$30,000 + \$45,000 = \$625,000. Polar's cash receipts journal shows \$600,000: \$25,000 reached the bank but never reached the books. If the ending balances still reconcile, a matching \$25,000 disbursement must be missing from the books too, the pattern left by an employee who deposits an unrecorded receipt and then withdraws it. A proof of cash is most useful when controls over cash are weak or fraud is suspected.

<MultipleChoice id="MCQ-AUD-00662">

Kodiak Partners' bank statement shows checks paid of \$480,000 in December, and its cash disbursements journal shows \$475,000. Outstanding checks were \$55,000 at November 30 and \$70,000 at December 31. What amount of December disbursements does a proof of cash show as missing from the books?

- \$5,000
  > This compares checks paid per bank with disbursements per books without adjusting for outstanding checks. Checks outstanding at the start of the month were recorded in November, and checks outstanding at the end were recorded in December but not yet paid.
- \$10,000
  > This reverses the adjustment, adding the beginning outstanding checks and subtracting the ending ones. Checks outstanding at November 30 were recorded in the books last month, so they are subtracted.
- [o] \$20,000
  > Disbursements per books should be \$480,000 - \$55,000 + \$70,000 = \$495,000. The journal shows \$475,000, so \$20,000 of disbursements the bank paid are missing from the books.
- \$75,000
  > This adds the December 31 outstanding checks but does not subtract the November 30 ones, which the bank paid in December even though the books recorded them in November.

In a proof of cash, checks paid per bank, less outstanding checks at the beginning of the month, plus outstanding checks at the end, should equal disbursements per books: \$480,000 - \$55,000 + \$70,000 = \$495,000. Kodiak's journal shows \$475,000, so \$20,000 of disbursements are missing from the books, which the auditor investigates.

```drawing
id: FIG-AUD-01149
# What December's journal should have shown
text: A running total: Paid by the bank, $480,000; written earlier, minus $55,000; still outstanding, plus $70,000; written in December, $495,000. The journal shows $475,000, so $20,000 is missing.
bridge h=360 $ min=300000
- (start) Paid by // the bank | 480000
- Written // earlier | -55000
- Still // outstanding | 70000
- (total) Written in // December | 495000
small The journal shows $475,000, so $20,000 is missing.
[phone]
table December checks | Amount
- Paid by the bank | $480,000
- Written before December | (55,000)
- Still outstanding at month-end | 70,000
- (total) Written in December | $495,000
- In the journal | 475,000
- (total) Missing | __$20,000__
```

</MultipleChoice>

---

## Cash Fraud Schemes {/* #cash-fraud-schemes */}

### Lapping {/* #lapping */}

<Picture name="next-hole" />

**Lapping** hides the theft of customer payments by applying later payments to the accounts of earlier customers. An employee at Panda Industries pockets a \$1,000 check from Customer A. When Customer B pays \$1,200, the employee credits \$1,000 of it to Customer A's account. When Customer C pays, part of that payment goes to Customer B, and so on. The shortage never disappears; it just moves from account to account, usually growing over time.

```drawing
id: FIG-AUD-00256
# The $1,000 shortage moves, and never goes away
text: Three rows, one for each customer. Customer A's account is $1,000 short from the day its check is stolen until Customer B pays. Customer B's account is then short until Customer C pays, and Customer C's account until the next payment comes.
slide: aud/10.1/hole/3
svg h=460 w=1680
<text class="ax" x="380" y="32">A pays</text><text class="ax" x="760" y="32">B pays</text><text class="ax" x="1140" y="32">C pays</text><text class="ax" x="1520" y="32" text-anchor="middle">Next payment</text>
<path class="gr" d="M380 56V156M760 56V296M1140 56V436M1520 56V436" />
<text x="0" y="128" font-weight="500">Customer A</text><bar x="380" y="80" width="380" class="hatch" /><text x="790" y="130">B's money covers it</text>
<text x="0" y="268" font-weight="500">Customer B</text><bar x="760" y="220" width="380" class="hatch" /><text x="1170" y="270">C's covers it</text>
<text x="0" y="408" font-weight="500">Customer C</text><bar x="1140" y="360" width="380" class="hatch" /><text x="1110" y="410" text-anchor="end">Now this account is short</text>
[phone]
svg h=560 w=760
<text class="ax" x="0" y="32">A pays</text><text class="ax" x="230" y="32">B pays</text><text class="ax" x="460" y="32">C pays</text><text class="ax" x="760" y="32" text-anchor="end">Next</text>
<path class="gr" d="M2 56V78M230 56V78M460 56V78M690 56V78" />
<text x="0" y="136">Customer A's account is short</text><bar x="0" y="156" width="230" class="hatch" />
<text x="230" y="296">Customer B's account is short</text><bar x="230" y="316" width="230" class="hatch" />
<text x="760" y="456" text-anchor="end">Customer C's account is short</text><bar x="460" y="476" width="230" class="hatch" />
```

Lapping requires an employee who handles cash receipts and can also post to customer accounts, so the best prevention is segregating those duties. To detect it, the auditor compares the names, dates, and amounts on the **detailed deposit slips** (or the remittance list prepared when mail is opened) with the postings to individual customer accounts. Lapping shows up as payments posted to the wrong customers or posted days after the cash arrived. **Confirming receivables** can also expose it, because customers whose payments were diverted report balances lower than the client's records show.

```drawing
id: FIG-AUD-00257
# The totals agree, and the names do not
text: Two papers for the day Customer B's check is deposited. The deposit slip lists $1,200 from Customer B. The postings to customer accounts give $1,000 to Customer A and $200 to Customer B, also $1,200 in all.
slide: aud/10.1/find
[left 48]
doc Detailed deposit slip ;; The day Customer B pays
- Customer B | $1,200
- (total) Total | $1,200
[right]
doc Postings to customer accounts ;; The same day
- __=yellow Customer A__ | $1,000
- Customer B | 200
- (total) Total | $1,200
```

Two more controls matter here. An employee who can also write off accounts can end the chain by writing off the \$1,000 as a bad debt, and the theft is hidden for good. So someone who handles neither cash nor customer records, often the treasurer, should approve write-offs. And because lapping needs a new payment to cover the last one, it comes apart when the employee is away. A **mandatory vacation**, during which someone else does the job, does not prevent lapping, but it often brings it to light.

<MultipleChoice id="MCQ-AUD-00663">

At Panda Industries, the same employee opens the mail, prepares the daily deposit, and posts customer payments to the accounts receivable subsidiary ledger. The auditor is concerned that the employee may be stealing customer payments and covering the shortage with later payments from other customers. Which of the following procedures would most likely detect this scheme?

- Preparing a schedule of transfers between Panda's bank accounts around year-end
  > A bank transfer schedule is the tool for kiting, which exploits the float between banks. It says nothing about which customer accounts were credited for which payments.
- [o] Comparing the details on deposit slips with the postings to customer accounts
  > Lapping shows up as payments posted to the wrong customers or days after the cash arrived. Matching names, dates, and amounts on the deposit detail to the customer postings exposes it.
- Tracing deposits in transit on the reconciliation to the cutoff bank statement
  > This tests whether year-end deposits were real and recorded in the right period. Lapped payments are deposited; the problem is the account they are posted to.
- Counting petty cash on a surprise basis on the last day of the year
  > A surprise count tests the petty cash fund. The scheme involves customer remittances and receivables postings, not petty cash.

The scheme described is lapping: stealing one customer's payment and applying later payments to that customer's account. Lapping requires one person to handle receipts and post to customer accounts, so segregating those duties prevents it. To detect it, the auditor compares the detail of deposit slips (or the remittance list) with the postings to individual customer accounts, looking for payments credited to the wrong customer or posted later than they were received. Confirming receivables can also reveal it.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00664">

At Grizzly Inc., one clerk opens the mail, lists the customer checks received, prepares the daily bank deposit, and posts customer payments to the accounts receivable subsidiary ledger. A supervisor in another department approves all credit memos. Which of the following changes would most effectively prevent the clerk from lapping customer payments?

- [o] Having another employee post payments to customer accounts
  > Lapping requires one person who both handles receipts and posts to customer accounts. Without posting access, the clerk cannot credit an earlier customer's account with a later customer's payment to cover a theft.
- Requiring the clerk to deposit each day's receipts intact
  > The clerk both lists the checks and prepares the deposit, so no one else would know if a check were withheld, and the clerk still controls the postings that hide the shortage.
- Having the clerk also prepare the monthly bank reconciliation
  > This adds another incompatible duty instead of removing one. Lapped payments are deposited, so the reconciliation would not reveal the misapplied postings anyway.
- Requiring the clerk to take a two-week vacation each year
  > A required vacation can help detect lapping, because the scheme needs daily upkeep and may come to light while someone else does the work. It exposes the scheme after the fact rather than preventing it.

Lapping requires an employee who handles cash receipts and can also post to customer accounts, so the best prevention is to segregate those duties: the person who opens the mail and prepares the deposit should not post to the subsidiary ledger. Required vacations and confirmations of receivables are detective measures that can expose lapping once it has started. Independent approval of credit memos addresses a different scheme, hiding a theft by writing off a customer's balance.

```drawing
id: FIG-AUD-01150
# Split these two jobs, and lapping cannot start
text: The clerk: Opens the mail; Lists the checks; Prepares the deposit. Another employee: Posts to customer accounts.
buckets h=200
- ![mailbox] The clerk
  - Opens the mail
  - Lists the checks
  - Prepares the deposit
- ![ledger] Another employee
  - __Posts to customer accounts__
```

</MultipleChoice>

### Kiting {/* #kiting */}

<Picture name="check-kite" />

**Kiting** exploits the float, the days between depositing a check in one bank and that check clearing the bank it was drawn on. Near year-end, an employee at Bear Co. writes a check on Bank A and deposits it in Bank B. If the deposit is recorded before year-end but the disbursement is recorded after year-end, the same cash appears in both accounts on the balance sheet, overstating cash. Kiting can also conceal a shortage in one account.

<RealExample logos="keybank" title="A check kite between three banks">

A kite can also be a way to borrow from the banks without asking. A payroll company in Indiana wrote checks on its account at one bank and deposited them at KeyBank, covered those with checks from a third bank, and covered the third bank with wires from KeyBank. The scheme began in 2014. In July 2019 the checks came back unpaid, and KeyBank [said that it was out about \$122 million](https://www.bankingdive.com/news/KeyCorp-SEC-fraud-wire-transfer/558946/). The company's owner pleaded guilty and in 2023 was [sentenced to eight years in prison](https://www.wvpe.org/wvpe-news/2023-11-03/elkhart-business-owner-to-serve-eight-years-in-prison-for-fraud). An audit looks for the same trick in the days around year-end.

</RealExample>

The auditor's main tool is a **bank transfer schedule**, which lists every transfer between the client's accounts in the days around year-end, with the dates each side was recorded in the books and cleared each bank.

| Transfer | Disbursement recorded in books | Cleared Bank A | Receipt recorded in books | Cleared Bank B | Problem? |
|---|---|---|---|---|---|
| #1 | 12/30 | 1/3 | 12/30 | 1/2 | No, both sides recorded in December |
| #2 | **1/3** | 1/5 | **12/31** | 1/4 | **Yes, receipt recorded before the disbursement** |
| #3 | 12/29 | 1/2 | 12/29 | 1/3 | No, both sides recorded in December |

<Picture name="moves-cash" />

Transfer #2 is the warning sign. Bear Co. recorded the deposit in Bank B on December 31 but did not record the matching disbursement from Bank A until January 3, so the transferred amount is counted twice in year-end cash.

The opposite pattern, a disbursement recorded in December and the matching receipt in January, leaves the transferred cash out of both accounts at year-end and understates cash. That is a cutoff error the auditor would ask the client to correct, but it is not the double counting that kiting relies on.

A client that is hiding a kite can leave it off a schedule that it prepares. So the auditor also starts from the bank statements: for each check between the company's own accounts that the bank paid in the first days of January, the auditor looks up both book dates, to see that the receipt and the disbursement are in the same year.

```drawing
id: FIG-AUD-00258
# Where is the money on December 31, by the books?
text: Two timelines across year-end, by the dates in the books. In transfer 2, the receipt in Bank B is recorded on December 31 and the disbursement from Bank A on January 3, so at year-end the money is in both accounts and cash is overstated. In the opposite pattern, the disbursement is recorded on December 31 and the receipt on January 3, so the money is in neither account and cash is understated.
slide: aud/10.1/kite
cap Transfer 2: a kite
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- 3 w=420 December 31 ;; Into Bank B
- 6.4 w=420 January 3 ;; Out of Bank A
- span gray 3..6.4 __=yellow In both: cash too high__
cap The opposite: a cutoff error
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- 3 w=420 December 31 ;; Out of Bank A
- 6.4 w=420 January 3 ;; Into Bank B
- span gray 3..6.4 In neither: cash too low
```

<MultipleChoice id="MCQ-AUD-00665">

Panda Industries moves cash between its accounts at two banks. The auditor prepares the following schedule of transfers made near December 31, Year 1, Panda's year-end:

| Transfer | Disbursement recorded in books | Check cleared paying bank | Receipt recorded in books | Deposit cleared receiving bank |
|---|---|---|---|---|
| 1 | Dec. 28 | Jan. 2 | Dec. 28 | Dec. 31 |
| 2 | Dec. 31 | Jan. 4 | Jan. 2 | Jan. 3 |
| 3 | Jan. 3 | Jan. 6 | Dec. 31 | Jan. 5 |
| 4 | Jan. 2 | Jan. 5 | Jan. 2 | Jan. 4 |

Which of the following transfers most likely indicates kiting?

- Transfer 1
  > Both sides were recorded in December, so the books count the cash only once. The check was still outstanding at year-end, which is ordinary float that the bank reconciliation lists as an outstanding check.
- Transfer 2
  > The disbursement was recorded in December but the receipt not until January, so at year-end the cash is in neither account on the books. That cutoff error understates cash; kiting overstates it.
- [o] Transfer 3
  > The receipt was recorded on December 31 but the matching disbursement not until January 3, so the same cash appears in both accounts on the December 31 books.
- Transfer 4
  > Both sides were recorded in January, after year-end, so the transfer has no effect on year-end cash.

At year-end, kiting overstates cash by recording a transfer's receipt before year-end and its disbursement after year-end, so the same cash is counted in both accounts. The bank transfer schedule exposes it by comparing the dates on which the two sides were recorded in the books. Only Transfer 3 has a December receipt and a January disbursement. Differences between book dates and clearing dates, as in Transfer 1, are normal reconciling items, and Transfer 2 has the opposite cutoff problem, which understates cash.

</MultipleChoice>

### Holding Checks at Year-End {/* #holding-checks-at-year-end */}

Not every year-end cash scheme involves theft. A company that wants a better current ratio can write checks to its vendors in the last days of December, record them as paid, and hold them in a drawer until January. The books show less cash and fewer payables, but the vendors have not been paid. Because current assets and current liabilities fall by the same amount, the current ratio rises whenever it is above 1 to 1, and a loan covenant that requires a minimum ratio gives management a reason to try it. The correction reverses the December entries, restoring both cash and payables at year-end, and records the payments in January, when the checks were released.

<Picture name="drawer-check" />

**Example.** At December 31, Grizzly Inc.'s books show current assets of \$900,000 and current liabilities of \$500,000, a current ratio of 1.8 to 1. Grizzly recorded \$100,000 of checks to vendors on December 30 but did not mail them until January 12. Correcting the error adds \$100,000 back to both cash and accounts payable, so the ratio is really \$1,000,000 ÷ \$600,000, or about 1.67 to 1.

The cutoff bank statement exposes the scheme. Checks mailed promptly usually clear within a week or so, but held checks clear late, often after the cutoff period ends, so a large amount of late-December checks still unpaid at the end of the cutoff period deserves a question. The auditor finds when those checks cleared on the January bank statement and, when the delay is unusual, can ask the vendors when the payments arrived. If the cutoff period ends on January 10, none of Grizzly's checks can have cleared by then, because they are still in the drawer.

```drawing
id: FIG-AUD-00259
# Grizzly's checks are still unpaid when the cutoff period ends
text: A timeline. Grizzly records the checks as paid on December 30, in Year 1. The cutoff bank statement ends on January 10, and none of the checks has cleared. They are mailed on January 12, so they clear after that.
slide: aud/10.1/held/4
timeline 0..26 pad=0
- year gray 0..5 Year 1
- year gray 5..26 Year 2
- 3.5 w=400 December 30 ;; Recorded as paid
- 14.5 ^ w=520 January 10 ;; The cutoff statement ends, // and none has cleared
- 16.5 w=330 January 12 ;; Mailed
- 23.5 w=300 Later ;; They clear
```

<MultipleChoice id="MCQ-AUD-00666">

Bear Co., whose loan agreement requires a current ratio of at least 1.8 to 1, reports current assets of \$1,200,000 and current liabilities of \$600,000 at December 31, Year 1. It recorded \$200,000 of vendor checks in December but did not mail them until January. What is the corrected current ratio?

- 1.50 to 1
  > This adds the \$200,000 back to accounts payable but not to cash. The checks were never released, so the cash was still Bear's at year-end.
- [o] 1.75 to 1
  > Restoring the held checks adds \$200,000 to both cash and accounts payable: \$1,400,000 ÷ \$800,000 = 1.75 to 1, below the covenant's 1.8 to 1.
- 2.00 to 1
  > This is the ratio as Bear reported it. Recording checks that were not released understates both cash and payables and makes the ratio look better than it is.
- 2.33 to 1
  > This adds the \$200,000 back to cash but leaves accounts payable understated. Bear still owed the vendors at year-end, so the payables are restored too.

Checks that are recorded but held until after year-end understate both cash and accounts payable. Because Bear's current ratio is above 1 to 1, reducing both sides by the same amount raises it, here from a true 1.75 to 1 to a reported 2.00 to 1, above the 1.8 to 1 the covenant requires. The correction restores \$200,000 to each: \$1,400,000 ÷ \$800,000 = 1.75 to 1. The auditor would then consider the covenant violation's effect on the classification of the loan.

```drawing
id: FIG-AUD-01151
# Put the $200,000 back, and the covenant fails
text: Columns. Reported $1,200,000 ÷ $600,000: 2. Required: 1.8. Corrected $1,400,000 ÷ $800,000: 1.75.
columns h=340
- gray Reported // $1,200,000 ÷ $600,000 | 2.00
- gray Required | 1.80
- green Corrected // $1,400,000 ÷ $800,000 | 1.75
[phone]
table Ratio of 1.80 required | Reported | Corrected
- Assets | $1,200,000 | $1,400,000
- Liabilities | $600,000 | $800,000
- Ratio | 2.00 | __1.75__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00667">

The auditor of Polar Inc. suspects that Polar recorded checks to vendors in late December, Year 1, but held them until well into January, Year 2, to improve its current ratio. The auditor has obtained a cutoff bank statement covering January 1 through January 10, Year 2, directly from the bank. Which of the following findings would most likely support the suspicion?

- [o] Most late-December checks to vendors had not cleared by January 10
  > Checks mailed promptly usually clear within about a week. Checks still outstanding at the end of the cutoff period suggest they were not released when Polar recorded them.
- Deposits in transit at year-end were credited by the bank on January 2
  > Deposits credited by the bank within a day or two of year-end are what the auditor expects. The suspected scheme involves disbursements, not deposits.
- Several December checks on the outstanding list cleared on January 4 and 5
  > Checks written in December that clear early in January are ordinary float, the reason checks appear on the outstanding list at all.
- The balance per bank agrees with the amount on the bank confirmation
  > Agreement between the bank statement and the confirmation supports the bank balance. Holding checks does not change the bank balance; it changes the books.

Recording checks in December but holding them until January understates both cash and payables, which raises a current ratio that is above 1 to 1. The cutoff bank statement exposes it: checks mailed promptly clear within a week or so, while held checks clear late, often after the cutoff period ends. The auditor follows up on a large amount of late-December checks still unpaid at January 10 by finding when they cleared on the January bank statement and, if needed, asking the vendors when the payments arrived.

</MultipleChoice>

---

## Investments in Securities {/* #investments-in-securities */}

### Existence, Rights, and Classification {/* #existence-rights-and-classification */}

<Picture name="coin-move" />

Most securities are held by a broker, bank, or trustee, so the auditor **confirms** the holdings with the custodian: a description and quantity of each security, and whether any are pledged or restricted. Securities the client holds itself are **inspected**, and the inspection takes place at the same time as the cash count (or with all liquid assets under the auditor's control). Otherwise an employee could use cash to cover missing securities, or securities to cover missing cash, by moving them between counts.

A confirmation has to come from whoever really holds the securities, not from whoever reports them. Bernard Madoff's firm listed shares on its customers' statements that it had never bought. One fund's statement showed about \$2.5 billion of them at January 31, 2005. That day, by a [report of the SEC's inspector general](https://www.sec.gov/files/oig-509-exec-summary.pdf), the depository that keeps nearly everyone's shares had less than \$18 million in the firm's account. The small accounting firm that audited Madoff's firm gave clean reports for 17 years. In 2009, the SEC [charged](https://www.sec.gov/litigation/litreleases/lr-20959) that the accounting firm had performed no procedures to confirm that the securities existed, and it agreed to a [partial judgment](https://www.sec.gov/enforcement-litigation/litigation-releases/lr-21274) without admitting or denying the charge.

<Picture name="hourglass" />

Classification drives the accounting, so the auditor gathers evidence about management's intent. A debt security can be carried at amortized cost as held-to-maturity only if the entity has the positive intent and ability to hold it to maturity. The auditor looks for support in investment committee minutes and the entity's history of holding (or selling) such securities, and obtains a written representation about intent. The auditor also evaluates management's assessment of credit losses on debt securities.

<MultipleChoice id="MCQ-AUD-00668">

Grizzly Inc. keeps stock certificates and a large cash fund in a safe at its headquarters. The auditor plans to inspect the certificates at the same time as counting the cash. What is the main reason for this timing?

- To verify that the securities are reported at their fair value
  > Inspecting certificates supports existence and ownership, not valuation. Fair value is tested by agreeing prices to an outside source or evaluating how management measured them, whenever the inspection takes place.
- [o] To keep an employee from covering a shortage of one with the other
  > If the counts took place at different times, an employee could use cash to replace missing securities, or securities to replace missing cash, by moving them between the counts.
- To confirm that none of the securities is pledged as collateral
  > Pledges and restrictions are confirmed with the custodian or the lender and found in loan agreements and minutes. Counting cash at the same time does not reveal them.
- To limit the number of visits the audit team makes to the headquarters
  > Saving a visit may be a side benefit, but the reason for the timing is the quality of the evidence, not the audit team's convenience.

Securities the client holds itself are inspected, and the inspection takes place at the same time as the cash count, or with all liquid assets under the auditor's control at once. Counting them at different times would let an employee hide a shortage in one by moving assets from the other between counts. Securities held by a broker are confirmed with the broker instead.

</MultipleChoice>

### Equity Method Investments {/* #equity-method-investments */}

For an **equity method investment**, the evidence for the entity's share of earnings comes from the investee's financial statements. The auditor reads the investee's audited statements and the auditor's report on them and decides whether they are satisfactory for this purpose. The auditor also evaluates any difference between the investee's year-end and the entity's year-end, and obtains evidence for any material difference between the investment's carrying amount and the entity's share of the investee's net assets. If the investee's statements are unaudited, or the report is not satisfactory, the auditor (or another auditor) performs procedures on the investee's financial information. For nonissuers, AICPA group audit standards set out these requirements, because an equity method investee is treated as a component of the group.

<MultipleChoice id="MCQ-AUD-00669">

Bear Co. uses the equity method for its 30% investment in Polar Inc., a listed company. Another firm expressed an unmodified opinion on Polar's Year 1 financial statements. Which of the following provides the primary evidence for Bear's share of Polar's earnings?

- [o] Polar's audited financial statements and the report on them
  > Bear's share of earnings is computed from Polar's net income, so the auditor reads Polar's audited statements and the auditor's report on them and decides whether they are satisfactory for this purpose.
- The quoted market price of Polar's shares at December 31, Year 1
  > A market price is evidence of fair value. Under the equity method, the investment is adjusted for the investor's share of earnings, which the share price does not measure.
- A confirmation from Polar of the number of shares that Bear owns
  > Confirming the shares held supports existence and the 30% ownership, but it says nothing about how much Polar earned.
- A written representation from Bear's management about Polar's income
  > A representation from the investor's own management is internal and cannot replace evidence from the investee's financial statements.

For an equity method investment, the evidence for the investor's share of earnings comes from the investee's financial statements. The auditor reads the investee's audited statements and the auditor's report on them and decides whether they are satisfactory, and evaluates any difference between the two year-ends. If Polar's statements were unaudited, or the report were not satisfactory, the auditor or another auditor would perform procedures on Polar's financial information. The market price and the share count are evidence about other matters.

</MultipleChoice>

### Fair Value: Audit Considerations {/* #fair-value-audit-considerations */}

<Picture name="no-price" />

Fair value is an accounting estimate, so AICPA auditing standards (GAAS) for nonissuers and PCAOB standards for issuers govern the work, and the approaches from [Auditing Accounting Estimates](./auditing-accounting-estimates.md) apply: the auditor tests how management measured fair value, develops an independent estimate, or uses evidence from events after year-end. What changes from one security to the next is how much judgment the measurement involves, and the fair value hierarchy is a good guide to the risk.

- **Level 1 (quoted prices in active markets).** The risk is low. The auditor agrees the prices to an independent source as of the measurement date, such as the closing exchange price on December 31, and recalculates quantity times price.
- **Level 2 (observable inputs other than Level 1 quoted prices).** Many securities, such as corporate bonds, are priced by a **pricing service** or a broker. The auditor evaluates the source (as described below) and often compares a sample of prices to a second independent source.
- **Level 3 (unobservable inputs).** The value comes from a model, such as discounted cash flows for a private company investment. The auditor tests management's method, significant assumptions (such as the discount rate and projected cash flows), and data, or develops an independent estimate. A valuation specialist is often involved. Because small changes in assumptions can move the value a great deal, the auditor pays close attention to sensitivity and to bias.

<Picture name="investment-fair-value-tiers" />

Say that a stake in a private company is expected to pay \$200,000 a year for good, and that management values it at \$200,000 ÷ 10% = \$2,000,000. At a discount rate of 12.5%, the same cash flows are worth only \$1,600,000. When one assumption moves the value that much, it gets most of the auditor's attention.

```drawing
id: FIG-AUD-00260
# The cash stays the same, and the rate moves the value
text: A curve of the value of $200,000 a year at discount rates from 7% to 14%. The value is $2,500,000 at 8%, $2,000,000 at 10%, and $1,600,000 at 12.5%.
slide: aud/10.3/rate
chart h=520 x=7..14 y=0..3000000:1000000 $ xt="8 8%, 10 10%, 12.5 12.5%"
- line gray 7,2857143 7.5,2666667 8,2500000 8.5,2352941 9,2222222 9.5,2105263 10,2000000 10.5,1904762 11,1818182 11.5,1739130 12,1666667 12.5,1600000 13,1538462 13.5,1481481 14,1428571
- dot dark 8,2500000 at=8.2,2760000 ;; $2,500,000
- dot green 10,2000000 at=10.2,2270000 ;; $2,000,000: management's rate
- dot dark 12.5,1600000 at=11.3,1330000 ;; $1,600,000
[phone]
chart h=560 x=7..14 y=0..3000000:1000000 $ xt="8 8%, 10 10%, 12.5 12.5%"
- line gray 7,2857143 7.5,2666667 8,2500000 8.5,2352941 9,2222222 9.5,2105263 10,2000000 10.5,1904762 11,1818182 11.5,1739130 12,1666667 12.5,1600000 13,1538462 13.5,1481481 14,1428571
- dot dark 8,2500000 at=8.3,2760000 ;; $2,500,000
- dot green 10,2000000 at=10.3,2270000 ;; $2,000,000
- dot dark 12.5,1600000 at=9.9,1330000 ;; $1,600,000
```

The auditor's responsibility is to evaluate fair value **as of the measurement date**, using conditions that existed at that date. The auditor is not responsible for predicting future market moves. A market decline in February does not make a December 31 fair value wrong, although a significant decline may call for a subsequent events disclosure.

Disclosure is part of the measurement, not an afterthought. The auditor checks that the notes present the level of the hierarchy for each class of securities, the valuation techniques and significant inputs for Level 2 and Level 3 measurements, and the changes in Level 3 measurements during the year: a reconciliation of the opening and closing balances for a public business entity, or the purchases, issues, and transfers into and out of Level 3 for other entities.

<MultipleChoice id="MCQ-AUD-00670">

Kodiak Corp. reports listed equity securities at their fair value of \$5,000,000 at December 31, Year 1, based on closing exchange prices, which the auditor has agreed to an independent source. Before the auditor's report date, a broad market decline in February, Year 2, reduces the securities' fair value to \$3,500,000. What should the auditor do?

- Require Kodiak to remeasure the securities at their February fair value
  > Fair value is measured as of the balance sheet date, using conditions that existed then. A decline in February reflects later conditions, so it is not recognized in the Year 1 statements.
- Qualify the opinion because the year-end fair value is no longer reliable
  > The year-end value was supported by closing prices at the measurement date. Later market moves do not make it unreliable, and nothing limits the auditor's evidence.
- [o] Accept the year-end value and evaluate whether the decline must be disclosed
  > The decline is a nonrecognized subsequent event. The year-end measurement stands, and the auditor evaluates whether the decline is significant enough that disclosure is needed to keep the statements from being misleading.
- Take no action, because events after year-end are outside the scope of the audit
  > The auditor's responsibility extends to subsequent events up to the report date. A significant decline may require disclosure, which the auditor must evaluate.

The auditor evaluates fair value as of the measurement date, using conditions that existed at that date, and is not responsible for predicting later market moves. A market decline after year-end does not change the December 31 measurement, so no adjustment is made. Because the decline happened before the report date, the auditor considers whether it is significant enough to require disclosure as a nonrecognized subsequent event.

```drawing
id: FIG-AUD-01152
# The February price says nothing about December 31
text: A timeline. December 31: Measured: $5,000,000. February: The market falls: $3,500,000. Later: The auditor's report.
timeline 0..5 pad=0
- year gray 0..2 Year 1
- year gray 2..5 Year 2
- 1.95 ^ w=330 December 31 ;; __Measured: $5,000,000__
- 3.2 w=330 February ;; The market falls: $3,500,000
- 4.3 w=330 Later ;; The auditor's report
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00671">

At December 31, Year 1, Kodiak Corp. holds four investments measured at fair value, each with a carrying amount of about \$2,000,000. Which investment's fair value most likely carries the highest risk of material misstatement?

- Shares of a company listed on a national stock exchange
  > These are Level 1: the fair value is the quantity times a closing price that the auditor can agree to an independent source. The risk is low.
- Treasury notes priced from quotes in an active dealer market
  > Quoted prices in an active market make these Level 1, so the measurement involves little judgment.
- Corporate bonds priced by a pricing service from trades of similar bonds
  > These are Level 2. Observable inputs limit the judgment involved, and the auditor can compare the prices with a second source.
- [o] A stake in a private company valued with a discounted cash flow model
  > This is a Level 3 measurement based on unobservable inputs, such as projected cash flows and a discount rate. Small changes in those assumptions can move the value a great deal, and they are open to management bias.

The fair value hierarchy is a good guide to the risk in a fair value measurement. Level 1 prices are quoted in active markets and easy to verify, and Level 2 inputs are observable, which limits judgment. Level 3 measurements rest on models and unobservable inputs, so they involve the most judgment, are the most sensitive to assumptions, and are the most exposed to bias. The private company stake is the only Level 3 measurement. Because the four carrying amounts are similar, size does not separate them.

</MultipleChoice>

### Pricing Services and Broker Quotes {/* #pricing-services-and-broker-quotes */}

<Picture name="price-list" />

A price from an outside source is not automatically good evidence. Both AICPA auditing standards (GAAS) and PCAOB standards ask the same questions about it.

For a **pricing service**, a firm that sells uniform prices to subscribers, reliability depends on the service's experience with the type of security, whether its method is consistent with the fair value framework, and whether management has a relationship with the service that would let it influence the price. Relevance depends on what the price is based on. Trades of the identical security in an active market are the strongest evidence; trades of similar securities are weaker, and the auditor asks how the service chose them; when there have been no recent trades, the auditor evaluates how the price was developed and whether its inputs reflect what market participants would assume. When several pricing services price the same security, mostly from observable inputs, and their prices agree, the auditor needs less information about each service's methods.

<Picture name="turns-dial" />

A good service can still return a bad price if somebody feeds it bad numbers. The Infinity Q Diversified Alpha Fund told investors, and its auditor, that a pricing service valued its swaps independently. The investment chief of the fund's manager was in fact putting wrong numbers into the service's model. In October 2020, the auditor gave the fund's August statements a clean report. Four months later the fund, overvalued by hundreds of millions of dollars, stopped paying investors out. In [a 2026 order](https://www.sec.gov/files/litigation/admin/2026/34-104936.pdf), the SEC found that the auditor had not agreed the terms of the swaps to their term sheets. The auditor settled without admitting or denying the findings.

A **broker quote** is most persuasive when it is timely (as of the measurement date), binding on the broker, free of disclaimers, and from an unaffiliated market maker that trades that type of security. An indicative, nonbinding quote is weaker, and the auditor often looks for another pricing source.

Management sometimes **adjusts** an outside price, for example by applying a discount for lack of marketability or replacing a quote it considers stale. An adjustment is a significant assumption, so the auditor asks why it was made, obtains evidence that market participants would make it, and notices whether management's adjustments always move the value in the direction that helps reported results.

<MultipleChoice id="MCQ-AUD-00672">

Bear Co. holds a thinly traded corporate bond that it measures at fair value. The bond has not traded for several months, so management supports its fair value at December 31, Year 1, with a quote from a broker or dealer. Which of the following quotes would provide the most persuasive evidence of the bond's fair value?

- [o] A binding December 31 quote from an unaffiliated dealer that makes a market in such bonds
  > This quote meets every test: it is as of the measurement date, it commits the dealer to trade at that price, and it comes from an independent market maker that trades this type of bond.
- A nonbinding, indicative December 31 quote from an unaffiliated dealer that makes a market in such bonds
  > An indicative quote is the dealer's view of value, not a price at which it will trade. It is weaker evidence, and the auditor would usually look for another pricing source.
- A binding February 15 quote from an unaffiliated dealer that makes a market in such bonds
  > Fair value is measured as of December 31. A February price reflects market conditions after year-end, so it is less relevant to the year-end measurement than an otherwise identical December 31 quote.
- A binding December 31 quote from a broker-dealer owned by Bear's chief executive officer
  > A broker owned by Bear's CEO is not independent of management, which may be able to influence the price. The relationship makes the quote less reliable.

A broker quote is most persuasive when it is timely (as of the measurement date), binding on the broker, free of disclaimers, and from an unaffiliated market maker that trades that type of security. Each wrong choice fails one of those tests: an indicative quote is not binding, a February quote is not as of the measurement date, and a broker owned by an officer is not independent of the entity. When the only available quote is weak, the auditor looks for another pricing source or evaluates how the price was developed.

```drawing
id: FIG-AUD-01153
# Only one quote passes all three tests
text: A table. Independent dealer, binding, December 31?: Yes; Binding?: Yes; Unaffiliated?: Yes. Independent dealer, indicative, December 31?: Yes; Binding?: No; Unaffiliated?: Yes. Independent dealer, February 15, December 31?: No; Binding?: Yes; Unaffiliated?: Yes. Broker owned by Bear's CEO, December 31?: Yes; Binding?: Yes; Unaffiliated?: No.
table Quote | December 31? | Binding? | Unaffiliated?
- __Independent dealer, binding__ | Yes | Yes | Yes
- Independent dealer, indicative | Yes | No | Yes
- Independent dealer, February 15 | No | Yes | Yes
- Broker owned by Bear's CEO | Yes | Yes | No
[phone]
table Quote | On time | Binding | Independent
- __The best__ | Yes | Yes | Yes
- Indicative | Yes | No | Yes
- February | No | Yes | Yes
- CEO's broker | Yes | Yes | No
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00673">

Polar Inc. measures its investment in a thinly traded equity security at fair value. A pricing service reports a December 31, Year 1, price of \$40 per share. Management considers that price stale, replaces it with its own estimate of \$46 per share, and records the higher amount. What should the auditor do about the adjustment?

- Accept the \$46 price as a matter of management's judgment
  > An adjustment to an outside price is a significant assumption. Management's judgment does not support itself; the auditor asks why it was made and looks for evidence.
- [o] Obtain evidence that market participants would make the adjustment
  > Management's change to the outside price is a significant assumption, so the auditor asks why it was made and obtains evidence that market participants would price the security the same way.
- Require Polar to record the pricing service's \$40 price instead
  > An outside price is not automatically right, and replacing a stale quote can be appropriate. The auditor evaluates the adjustment rather than rejecting it out of hand.
- Ask the pricing service to confirm the \$46 price as of December 31
  > The service reported \$40; the \$46 is management's own estimate. The service cannot confirm an amount it did not produce.

When management adjusts a price from an outside source, for example by replacing a quote it considers stale, the adjustment is a significant assumption. The auditor asks why it was made, obtains evidence that market participants would make it, and notices whether management's adjustments consistently move values in the direction that helps reported results, as this one does by raising the value from \$40 to \$46 per share.

```drawing
id: FIG-AUD-01154
# The last $6 a share rests on management's word
text: A bar. Polar's recorded price: $46 per share: $40 (from the pricing service) and $6 (needs evidence).
stack max=46 Polar's recorded price: $46 per share
- gray 40 $40 ;; From the pricing service
- (hatch) 6 $6 ;; __Needs evidence__
```

</MultipleChoice>

### Example: Grizzly Industries' Portfolio {/* #example-grizzly-industries-portfolio */}

<Picture name="share-price" />

Grizzly Industries holds listed equity securities, corporate bonds, and a minority stake in a private company. The auditor:

- Confirms the listed securities and bonds with the brokerage firm and confirms the private company shares with the investee.
- Agrees the year-end prices of the listed equities (Level 1) to closing exchange prices.
- Obtains an understanding of how the pricing service values the corporate bonds (Level 2) and compares a sample of its prices to a second pricing source.
- Engages a valuation specialist to evaluate the discounted cash flow model for the private company stake (Level 3), tests the projected cash flows against the investee's budgets and history, and compares the discount rate to rates for similar companies.
- Notes that a comparable private company was sold in January at a price consistent with Grizzly's valuation, which corroborates the year-end amount.
- Reviews the fair value disclosures, including the changes in the Level 3 measurement during the year.

<MultipleChoice id="MCQ-AUD-00674">

Panda Industries measures its infrequently traded corporate bonds at fair value using prices that a pricing service develops from recent trades of similar bonds. Which of the following procedures would best test the bonds' fair value at December 31, Year 1?

- Agree the prices to closing exchange prices on December 31, Year 1
  > This is the procedure for Level 1 securities with quoted prices in an active market. These bonds trade infrequently and have no closing exchange price to agree to.
- Read the investment committee minutes approving the purchase
  > The minutes show that the purchase was authorized and bear on management's intent, which drives classification. They do not show what the bonds were worth at year-end.
- [o] Compare a sample of the prices with a second pricing source
  > For Level 2 securities priced by a pricing service, the auditor evaluates the service and often compares a sample of its prices with a second independent source.
- Engage a valuation specialist to build a discounted cash flow model
  > A specialist and a model are typical for Level 3 measurements, such as a private company stake, where observable inputs are lacking. Observable prices for similar bonds make that unnecessary here.

The bonds are a Level 2 measurement: their fair value comes from observable inputs other than quoted prices for the identical security, here trades of similar bonds. The auditor evaluates the pricing service, including its experience with this type of bond and how it develops its prices, and often compares a sample of the prices with a second independent source. Agreeing prices to an exchange fits Level 1, a model and a specialist fit Level 3, and the committee minutes address authorization and classification rather than value.

```drawing
id: FIG-AUD-01155
# The test follows from where the price comes from
text: A table. 1, The price rests on: A quoted price for the same security; A fitting test: Agree it to the exchange. 2, The price rests on: Trades of similar bonds; A fitting test: Compare it with a second source. 3, The price rests on: A model; A fitting test: Bring in a specialist.
table Level | The price rests on | A fitting test
- 1 | A quoted price for the same security | Agree it to the exchange
- 2 | __Trades of similar bonds__ | Compare it with a second source
- 3 | A model | Bring in a specialist
[phone]
table Level | Rests on | Test
- 1 | A quoted price | Agree it to the exchange
- 2 | __Similar trades__ | Use a second source
- 3 | A model | Bring in a specialist
```

</MultipleChoice>

### Credit Losses on Debt Securities {/* #credit-losses-on-debt-securities */}

<Picture name="share-drop" />

When the fair value of an available-for-sale debt security falls below its amortized cost, management's accounting turns on two judgments that the auditor must test: whether the entity intends (or more likely than not will be required) to sell the security before recovering its amortized cost, and how much of the decline reflects an expected **credit loss** rather than a noncredit fair value change. If a sale is intended or likely to be forced, the entire decline to fair value belongs in earnings; otherwise, only the credit-loss portion (capped at the decline to fair value) goes to earnings through an allowance, and the rest goes to other comprehensive income.

Because those judgments directly affect valuation, classification, and earnings, the auditor gathers corroborating evidence on both fronts rather than accepting management's conclusions at face value. For management's **intent**, the auditor reads investment committee and board minutes, compares past holding-or-selling behavior, inquires of management, and obtains a written representation. For **forced-sale risk**, the auditor inspects cash flow forecasts, upcoming debt maturities, liquidity needs, and loan covenants. For the **credit-loss estimate**, the auditor tests management's expected cash flow assumptions and fair value measurement against independent evidence, such as the issuer's financial condition, credit ratings, market spreads, and payment history, and checks the related allowance and fair value disclosures.

<Picture name="bond" />

**Example.** Panda Industries holds an available-for-sale bond with an amortized cost of \$1,000,000 and a fair value of \$880,000. Management asserts it does not plan to sell the bond and estimates expected cash flows with a present value of \$940,000, recording a \$60,000 credit loss in earnings and \$60,000 in other comprehensive income. In auditing the valuation, the auditor verifies the \$880,000 fair value against independent pricing sources, evaluates the \$940,000 cash flow estimate against the issuer's credit profile, and inspects minutes and debt covenants for evidence of intent or liquidity pressure. If the minutes reveal that the investment committee voted in December to sell the bond, management's assertion fails and the entire \$120,000 decline belongs in earnings.

```drawing
id: FIG-AUD-00261
# Where the $120,000 decline goes
text: Two bars of the $120,000 by which the bond's amortized cost exceeds its fair value. If Panda does not intend to sell and will not have to, $60,000 is a credit loss in earnings and $60,000 goes to other comprehensive income. If it intends to sell, all $120,000 goes to earnings.
stack max=120000 Panda is not selling
- green 60000 $60,000 ;; Earnings: the credit loss
- gray 60000 $60,000 ;; Other comprehensive income
stack max=120000 Panda has decided to sell
- green 120000 $120,000 ;; Earnings: all of it
```

<MultipleChoice id="MCQ-AUD-00675">

Grizzly Inc. holds an available-for-sale corporate bond whose fair value (\$420,000) is below its amortized cost (\$500,000). Management asserts it does not intend to sell the bond, will not be required to sell it before recovery, and estimates a \$30,000 credit loss based on its own projection of expected cash flows, recording the remaining \$50,000 decline in other comprehensive income. Which of the following procedures provides the most persuasive audit evidence for evaluating management's credit-loss assessment?

- Obtain a written representation from management confirming the \$30,000 estimate
  > Written representations are required to support management's assertions, including intent, but they are internal and do not provide sufficient appropriate evidence on their own to corroborate management's cash flow assumptions or credit-loss estimate.
- [o] Test cash flow assumptions against credit data and review debt covenants
  > Auditing the credit-loss assessment requires testing both the expected cash flow estimate (against external evidence such as the issuer's financial condition, credit ratings, and payment history) and management's ability to hold the bond without a forced sale (by reviewing cash flow forecasts, debt maturities, and covenants).
- Recalculate the \$80,000 total decline using amortized cost and fair value
  > Recalculating the total unrealized loss checks arithmetic, but it does not test whether management properly separated credit losses from noncredit fair value changes or whether a forced sale is likely.
- Confirm the bond's quantity and amortized cost with the brokerage custodian
  > Confirming holdings with the custodian provides evidence about existence and rights, not about the reasonableness of management's credit-loss estimate or ability to hold the bond.

To audit management's credit-loss assessment for an available-for-sale debt security whose fair value is below amortized cost, the auditor must obtain evidence on two fronts: whether management intends or more likely than not will be required to sell the security before recovery (tested through minutes, cash flow forecasts, debt maturities, and loan covenants), and whether the estimated expected cash flows are reasonable (tested like any accounting estimate against independent evidence such as the issuer's financial condition, credit ratings, and payment history). Recalculating the total decline, confirming holdings, or relying solely on written representations does not test those judgments.

```drawing
id: FIG-AUD-01156
# Two judgments decide where the decline goes
text: The $80,000 decline: Can Grizzly hold the bond?: Minutes, forecasts, covenants; Is $30,000 the credit loss?: Credit ratings, payment history.
tree
- The $80,000 decline
  - Can Grizzly hold the bond? ;; Minutes, forecasts, covenants
  - Is $30,000 the credit loss? ;; Credit ratings, payment history
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00676">

Panda Industries holds an available-for-sale bond whose fair value has fallen below its amortized cost, and Panda has not decided to sell it. In evaluating Panda's accounting for the decline, which of the following findings would most likely mean that the entire decline must be recognized in earnings?

- An issuer that has made every interest payment on time this year
  > Timely payments bear on whether there is a credit loss, and they suggest there is none. They say nothing about whether Panda will have to sell the bond.
- A fair value that has been below amortized cost for one month
  > How long the decline has lasted does not, by itself, send it to earnings. The tests are intent to sell, a likely forced sale, and the size of any credit loss.
- A committee resolution approving holding the bond to maturity
  > A decision to hold the bond supports the conclusion that Panda will not sell it, which keeps the part of the decline not caused by credit out of earnings.
- [o] A forecast showing Panda must sell investments to repay a loan
  > If Panda more likely than not will be required to sell the bond before it recovers its amortized cost, the entire decline to fair value is recognized in earnings, as it would be if Panda intended to sell.

When an available-for-sale debt security's fair value is below its amortized cost, the entire decline goes to earnings if the entity intends to sell the security or more likely than not will be required to sell it before recovery. Otherwise only the credit loss goes to earnings. A cash forecast showing that Panda needs to sell investments to repay a loan is evidence of a likely forced sale, so the auditor reads forecasts, debt maturities, and covenants as well as the minutes and management's representations.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00677">

Kodiak Corp., an issuer, holds cash in accounts at three banks and in a money market fund held by a broker, which Kodiak reports as a cash equivalent. Kodiak gives its auditor copies of the year-end statements for all four accounts. Which of the following describes the auditor's responsibility under PCAOB standards for obtaining evidence about these balances?

- The auditor decides whether to confirm them, as a matter of judgment
  > This describes the current AICPA standard for nonissuers. For an issuer, PCAOB standards require confirmation of cash and cash equivalents held by third parties, or direct access to the holder's records.
- The auditor must confirm the bank accounts but not the money market fund
  > The PCAOB requirement covers cash equivalents held by third parties as well as bank balances, so the money market fund held by the broker is included.
- The auditor may rely on the account statements that Kodiak provided
  > Statements that pass through the client's hands are less reliable than evidence the auditor obtains directly, and they do not meet the requirement.
- [o] The auditor must confirm them or directly access the holders' records
  > PCAOB standards require the auditor to confirm cash and cash equivalents held by third parties, or to obtain the same evidence by directly accessing information held by a knowledgeable external source.

For issuers, PCAOB standards require the auditor to confirm cash and cash equivalents held by third parties, or to obtain relevant and reliable evidence by directly accessing information maintained by a knowledgeable external source, such as the bank's or the broker's records. Both the bank accounts and the money market fund held by the broker are covered. Statements Kodiak supplies do not meet the requirement, and the AICPA's current standard for nonissuers, which leaves confirming cash to the auditor's judgment, does not apply to an issuer.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00678">

Polar Inc.'s December 31, Year 1, bank reconciliation adjusts the \$300,000 bank balance for \$40,000 of outstanding checks and a \$25,000 deposit in transit to agree with the \$285,000 ledger balance. The outstanding list omits a \$12,000 check dated December 28 that cleared on January 5. How much cash should Polar report?

- \$248,000
  > This subtracts all \$52,000 of outstanding checks but leaves out the \$25,000 deposit in transit, which Polar recorded in December and the bank credited later.
- [o] \$273,000
  > The corrected adjusted bank balance is \$300,000 - \$52,000 + \$25,000. The book balance of \$285,000 is \$12,000 too high, which suggests that a shortage was concealed.
- \$285,000
  > This accepts the reconciliation as prepared. The check missing from the outstanding list understates outstanding checks by \$12,000, so the reconciliation balances only because of the omission.
- \$297,000
  > This adds the omitted check instead of subtracting it. A check written before year-end that had not cleared reduces the adjusted bank balance.

The check was written on December 28 and cleared in January, so it was outstanding at year-end. Outstanding checks were therefore \$52,000, not \$40,000, and the adjusted bank balance is \$300,000 - \$52,000 + \$25,000 = \$273,000. The general ledger's \$285,000 is \$12,000 higher, the pattern left when someone hides a cash shortage by leaving checks off the outstanding list. The auditor proposes reducing cash to \$273,000 and investigates the shortage as a possible fraud.

```drawing
id: FIG-AUD-01157
# One check left off the list hides $12,000
text: A running total: Bank balance, $300,000; listed checks, minus $40,000; omitted check, minus $12,000; deposit in transit, plus $25,000; cash, $273,000.
bridge h=360 $ min=200000
- (start) Bank // balance | 300000
- Listed // checks | -40000
- Omitted // check | -12000
- Deposit // in transit | 25000
- (total) Cash | 273000
[phone]
table Bank reconciliation | Amount
- Bank balance | $300,000
- Checks on the list | (40,000)
- __The omitted check__ | (12,000)
- Deposit in transit | 25,000
- (total) Cash | $273,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00679">

Panda Industries reports cash of \$600,000 at December 31, Year 1. The auditor's bank transfer schedule shows three transfers between Panda's accounts near year-end:

| Transfer | Amount | Disbursement recorded in books | Receipt recorded in books |
|---|---:|---|---|
| 1 | \$40,000 | Dec. 29 | Dec. 29 |
| 2 | 60,000 | Jan. 3 | Dec. 31 |
| 3 | 25,000 | Dec. 31 | Jan. 2 |

What amount should Panda report as cash at December 31, Year 1, after the transfers are corrected?

- \$515,000
  > This subtracts both Transfer 2 and Transfer 3. Transfer 3's disbursement was recorded without its receipt, which understates cash, so its amount is added back.
- \$540,000
  > This removes the double-counted \$60,000 from Transfer 2 but leaves Transfer 3's cutoff error, which understates cash by \$25,000.
- [o] \$565,000
  > Transfer 2 counts \$60,000 in both accounts, so it is removed, and Transfer 3 leaves \$25,000 out of both, so it is added back: \$600,000 - \$60,000 + \$25,000.
- \$600,000
  > This accepts the reported balance. Transfers 2 and 3 have their two sides recorded in different years, which misstates year-end cash.

A transfer between the entity's own accounts should leave total cash unchanged, so both sides belong in the same period. Transfer 2 recorded the receipt in December and the disbursement in January, the kiting pattern that counts the \$60,000 twice. Transfer 3 is the opposite cutoff error: the disbursement was recorded in December and the receipt in January, so \$25,000 is in neither account. Transfer 1 was recorded on both sides in December and needs no correction. Corrected cash is \$600,000 - \$60,000 + \$25,000 = \$565,000.

```drawing
id: FIG-AUD-01158
# One transfer counted twice, and one not at all
text: A running total: Reported, $600,000; transfer 2: in both, minus $60,000; transfer 3: in neither, plus $25,000; corrected, $565,000.
bridge h=360 $ min=450000
- (start) Reported | 600000
- Transfer 2: // in both | -60000
- Transfer 3: // in neither | 25000
- (total) Corrected | 565000
[phone]
table Cash | Amount
- Reported | $600,000
- Transfer 2: in both accounts | (60,000)
- Transfer 3: in neither | 25,000
- (total) Corrected | $565,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00680">

Grizzly Inc.'s broker confirms 10,000 shares of a listed company, 4,000 of them pledged as collateral. The shares cost \$42 each and closed at \$50 on December 31, Year 1, and \$56 on February 15, Year 2. What amount should Grizzly report for them at December 31, Year 1?

- \$300,000
  > This leaves out the 4,000 pledged shares. Pledging shares as collateral restricts them but does not transfer ownership, so Grizzly still reports them and discloses the pledge.
- \$420,000
  > This is Grizzly's cost. Equity securities with a readily determinable fair value are measured at fair value.
- [o] \$500,000
  > All 10,000 shares at the December 31 closing price of \$50, the fair value at the measurement date.
- \$560,000
  > This uses the February 15 price. Fair value is measured at the balance sheet date, and a later price reflects later market conditions.

The confirmation supports existence and shows that 4,000 shares are pledged. Pledged securities still belong to Grizzly, so all 10,000 shares are reported, and the pledge is disclosed. Fair value is measured as of the balance sheet date using conditions at that date, so the shares are reported at 10,000 × \$50 = \$500,000. The February price reflects later conditions and is not used.

```drawing
id: FIG-AUD-01159
# Pledged shares still belong to Grizzly
text: A bar. 10,000 shares at $50: $500,000: 6,000 (free to sell) and 4,000 (pledged: reported, and disclosed).
stack max=10000 10,000 shares at $50: $500,000
- green 6000 6,000 ;; Free to sell
- green 4000 4,000 ;; __Pledged__: reported, and disclosed
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00681">

Kodiak Partners, which is not a public business entity, holds investments in private companies that it measures at fair value using Level 3 inputs. In reviewing Kodiak's fair value notes, what should the auditor expect Kodiak to disclose about changes in its Level 3 measurements during the year?

- [o] Its purchases, issues, and transfers into and out of Level 3
  > An entity that is not a public business entity discloses its purchases and issues of Level 3 items and the transfers into and out of Level 3, rather than a full reconciliation.
- A reconciliation of the opening and closing Level 3 balances
  > A full reconciliation of the opening and closing Level 3 balances is required of a public business entity. Kodiak is not one.
- Nothing, because Level 3 disclosures apply only to public entities
  > Entities that are not public business entities still disclose information about Level 3 measurements, including how they changed during the year, in a reduced form.
- Only the year-end balance of each class of Level 3 investment
  > The year-end amount at each level is disclosed, but the auditor also expects information about how the Level 3 measurements changed during the year.

The auditor checks that the notes present the level of the hierarchy for each class of investments, the valuation techniques and significant inputs for Level 2 and Level 3 measurements, and the changes in Level 3 measurements during the year. A public business entity provides a reconciliation of the opening and closing balances. Other entities, such as Kodiak, disclose their purchases, issues, and transfers into and out of Level 3 instead.

</MultipleChoice>
