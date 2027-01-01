---
uid: far-cash-and-receivables
description: "Cash equivalents, bank reconciliations, the CECL allowance, notes receivable, factoring, and pledging. Free FAR chapter with practice questions."
---

# Cash and Receivables

<Picture name="cash" />

Cash and receivables are the most liquid assets on the balance sheet, and they are where many FAR simulations begin. The questions combine classification (is this item cash, a cash equivalent, a receivable, or something else?), measurement (how much do we expect to collect?), and journal entries. This chapter starts with cash and the bank reconciliation, then turns to trade receivables: the allowance for credit losses, rollforwards, notes receivable, and transfers of receivables to banks and factors.

## Cash and Cash Equivalents {/* #cash-and-cash-equivalents */}

**Cash** includes currency, coins, and demand deposits that are available for immediate use and free from material restriction. **Cash equivalents** are short-term, highly liquid investments that are readily convertible to known amounts of cash and so close to maturity that the risk of changes in value from interest rates is insignificant. In practice, that means an **original maturity of three months or less**, measured from the date the entity buys the investment.

The "original maturity" test trips up many candidates. Bear Co. buys a Treasury bill on December 1 that matures on February 1. Because only two months remained when Bear bought it, the bill is a cash equivalent. Polar Co. buys a note on March 1 that matures on August 1. Five months remain at purchase, so the note is **not** a cash equivalent, even when only one month remains at a later balance sheet date.

```drawing
id: FIG-FAR-00087
# The months count from the day of purchase
text: A timeline. Polar Co. buys its note on March 1 of Year 1, five months before it matures on August 1, so it is not a cash equivalent. Bear Co. buys its Treasury bill on December 1, two months before it matures on February 1 of Year 2, so it is a cash equivalent.
slide: far/3.1/months/3
timeline pad=0 2..14
- year gray 2..12 Year 1
- year gray 12..14 Year 2
- 2 March 1 ;; Polar Co. buys
- 7 w=330 August 1 ;; Its note matures
- 11 December 1 ;; Bear Co. buys
- 13 February 1 ;; Its bill matures
- span gray 2..7 Five months: not a cash equivalent
- span green 11..13 Two: it is
```

<RealExample logos="berkshire-hathaway" title="Treasury bills on two different lines">

<Picture name="same-bills" />

The test can decide the line for a great deal of money. At the end of 2025, Berkshire Hathaway reported about \$52 billion of cash and cash equivalents in all and, on a line of its own, about \$321 billion of short-term investments in Treasury bills. It counts a bill as a cash equivalent only if the bill matures within three months of the day Berkshire bought it ([annual report for 2025](https://www.berkshirehathaway.com/2025ar/2025ar.pdf)). The rest are the same kind of bill from the same government, with longer to run when Berkshire bought them.

</RealExample>

| Item | Typical treatment |
| --- | --- |
| Currency, coins, and demand deposits | Cash |
| Treasury bills and commercial paper bought within three months of maturity | Cash equivalent |
| Money market funds | Usually a cash equivalent |
| Certificates of deposit with an original maturity over three months | Short-term investment, not cash |
| Post-dated checks and not-sufficient-funds (NSF) checks from customers | Receivable, not cash |
| Employee IOUs and travel advances | Nontrade receivable (reported separately), not cash |
| Undelivered (held) checks written before year-end and kept on hand | Add back to cash and reinstate accounts payable (not an outstanding check) |
| Postage stamps | Prepaid expense |
| Informal (non-legally restricted) compensating balances | Unrestricted cash, with note disclosure |
| Compensating balances legally restricted under a loan agreement | Restricted cash (current or noncurrent, matching the loan) |
| Restricted foreign-currency deposits (subject to exchange controls or repatriation limits) | Restricted cash, separate from unrestricted cash |

At December 31, Bear Co. holds a \$40,000 checking balance, \$500 of petty cash, a \$10,000 Treasury bill bought with two months to maturity, a \$20,000 six-month certificate of deposit, a \$1,000 post-dated check from a customer, and \$200 of postage stamps. Bear reports cash and cash equivalents of \$50,500 (\$40,000 + \$500 + \$10,000). The certificate of deposit is a short-term investment, the check is a receivable, and the stamps are a prepaid expense.

<MultipleChoice id="MCQ-FAR-00175">

At December 31, Year 2, Polar Co. held the following:

| Item | Amount |
|---|---:|
| Checking account, adjusted balance per bank reconciliation | \$62,000 |
| Petty cash | 400 |
| Commercial paper bought December 15, Year 2, maturing February 15, Year 3 (issued with a nine-month term) | 20,000 |
| Money market fund, which Polar's policy treats as a cash equivalent | 8,000 |
| Savings account held as a compensating balance, legally restricted under a loan agreement | 10,000 |
| Six-month certificate of deposit bought October 1, Year 2 | 25,000 |

What amount should Polar report as cash and cash equivalents in its December 31, Year 2, balance sheet?

- \$70,400
  > This leaves out the commercial paper because the issuer sold it with a nine-month term. Original maturity is measured from the date the holder buys the investment, and Polar bought it two months before maturity, so \$90,400 - \$20,000 = \$70,400 leaves out a cash equivalent.
- [o] \$90,400
  > Checking (\$62,000), petty cash (\$400), the commercial paper (\$20,000), and the money market fund (\$8,000).
- \$100,400
  > This includes the compensating balance. Cash legally restricted under a loan agreement is not available for general use, so it is reported separately as restricted cash, not added to reach \$100,400 (\$90,400 + \$10,000).
- \$115,400
  > This includes the certificate of deposit because only three months remain at year-end. The test uses the maturity when Polar bought it, six months, so the certificate is a short-term investment, and \$90,400 + \$25,000 = \$115,400 overstates the total.

Cash equivalents are short-term, highly liquid investments with an original maturity to the holder of three months or less. The commercial paper qualifies because Polar bought it with two months left; the certificate of deposit does not, because Polar bought it with six months left. The compensating balance is legally restricted, so it is reported separately as restricted cash. \$62,000 + \$400 + \$20,000 + \$8,000 = \$90,400.

```drawing
id: FIG-FAR-00400
# What counts is how long was left when Polar bought it
text: A table. Checking account, Counted: $62,000. Petty cash, Counted: 400. Paper, two months left, Counted: 20,000. Money market fund, Counted: 8,000. Restricted savings, Not counted: $10,000. Certificate, six months, Not counted: 25,000. Cash and equivalents, Counted: $90,400.
table | Counted | Not counted
- Checking account | $62,000 |
- Petty cash | 400 |
- Paper, two months left | 20,000 |
- Money market fund | 8,000 |
- Restricted savings | | $10,000
- Certificate, six months | | 25,000
- (total) Cash and equivalents | $90,400 |
```

</MultipleChoice>

### Restricted Cash and Overdrafts {/* #restricted-cash-and-overdrafts */}

<Picture name="locked-jar" />

**Restricted cash** is set aside for a stated purpose, such as debt service, collateral, or plant expansion, or is subject to legal withdrawal limits (such as a legally restricted compensating balance or foreign-currency deposits blocked by exchange controls). If the restriction is material, report it separately from unrestricted cash, as a current or noncurrent asset depending on what the cash is for and when it will be used. Cash set aside to buy or build a long-term asset, such as a plant, is noncurrent even if it will be spent within a year. By contrast, an **informal compensating balance** (an understanding with a lender to maintain an average balance without a legal restriction on withdrawal) remains inside unrestricted cash and cash equivalents, with the arrangement disclosed in the notes. In the statement of cash flows, restricted cash is included with cash and cash equivalents in the beginning and ending balances.

<RealExample logos="lyft" title="Restricted cash on a line of its own">

Lyft shows both treatments. At the end of 2025, it had about \$1.1 billion of cash and cash equivalents and another \$705 million of restricted cash, most of it held as collateral for insurance ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1759509/000162828026006960/R3.htm)). On the balance sheet, the restricted cash is on a line of its own, outside current assets. The statement of cash flows explains the change in the two together, about \$1.8 billion at year-end.

</RealExample>

**Bank overdrafts** are generally reported as **current liabilities**. A negative balance may be offset against another account at the same bank only if the positive balance is **unrestricted** and a **legal right of setoff** exists; an overdraft may not be offset against an account at a different bank or against a legally restricted compensating balance at the same bank. On the statement of cash flows, bank overdrafts that are reported as liabilities are in substance short-term bank borrowings, so changes in them are **financing** cash flows.

<MultipleChoice id="MCQ-FAR-00176">

At December 31, Year 2, Bear Co.'s cash accounts were as follows:

| Account | Balance |
|---|---:|
| Checking account, First Bank | \$38,000 |
| Savings account, First Bank | 12,000 |
| Checking account, Second Bank (overdrawn) | (5,000) |
| Petty cash | 500 |
| Cash held by a trustee in a sinking fund to retire bonds due in Year 7 | 40,000 |

Bear has no other accounts at Second Bank. What amount should Bear report as cash, cash equivalents, and restricted cash at the end of Year 2 in its statement of cash flows?

- \$45,500
  > This nets the Second Bank overdraft against the First Bank accounts and leaves out the sinking fund: \$38,000 + \$12,000 - \$5,000 + \$500 = \$45,500. An overdraft may be offset only against an account at the same bank, and the statement of cash flows includes restricted cash.
- \$50,500
  > This is the cash Bear reports in current assets (\$38,000 + \$12,000 + \$500). The statement of cash flows explains the change in cash, cash equivalents, and restricted cash together, so the \$40,000 in the sinking fund is part of its ending total.
- \$85,500
  > This includes the sinking fund but nets the Second Bank overdraft against the First Bank accounts (\$90,500 - \$5,000). Bear has no positive balance at Second Bank to offset, so the overdraft is a current liability.
- [o] \$90,500
  > The First Bank accounts (\$50,000), petty cash (\$500), and the restricted cash in the sinking fund (\$40,000). The overdraft is reported as a liability.

On its balance sheet, Bear reports cash of \$50,500 in current assets, the \$40,000 sinking fund as restricted cash in noncurrent assets, and the \$5,000 overdraft as a current liability. The statement of cash flows includes restricted cash with cash and cash equivalents in its beginning and ending totals, so the ending total is \$50,500 + \$40,000 = \$90,500.

```drawing
id: FIG-FAR-00401
# The cash flow statement counts restricted cash too
text: Bars to compare. Balance sheet: cash: $50,500. Statement of cash flows: $90,500: $50,500 (cash) and $40,000 (sinking fund). The $5,000 overdraft is a liability, so it is in neither.
stack max=90500 Balance sheet: cash
- gray 50500 $50,500
stack max=90500 Statement of cash flows: $90,500
- gray 50500 $50,500 ;; Cash
- green 40000 $40,000 ;; Sinking fund
small The $5,000 overdraft is a liability, so it is in neither.
```

</MultipleChoice>

### The Cash Equivalents Policy {/* #the-cash-equivalents-policy */}

<Picture name="plan" />

The three-month test sets the outer limit of what may be a cash equivalent, but it does not force every qualifying investment into that line. Under U.S. GAAP, each entity sets a **policy** for which short-term, highly liquid investments that meet the definition it treats as cash equivalents, and it discloses that policy. A company that buys and sells Treasury bills to earn a trading return might report all of them as short-term investments, while a company that parks spare cash in the same bills for a few weeks might report them as cash equivalents. A policy can narrow the category but never widen it: a certificate of deposit bought with six months to maturity is not a cash equivalent under any policy.

A change in the policy is a **change in accounting principle**. Like any voluntary change, it must be justified as preferable, and it is applied retrospectively: the financial statements for earlier years presented for comparison are restated, so that every year shows cash and cash equivalents on the same basis. If Grizzly Inc. decides in Year 2 to treat the 60-day commercial paper it has always reported as short-term investments as cash equivalents, it includes the paper in cash and cash equivalents at the end of both Year 1 and Year 2 in its comparative statements, restates its Year 1 statement of cash flows to match, and describes the change in the notes.

<MultipleChoice id="MCQ-FAR-00177">

In Year 2, Polar Co. begins to treat as cash equivalents the Treasury bills it buys with three months or less to maturity, which it had always reported as short-term investments. The change is justified as preferable. How should Polar report the change in its comparative financial statements for Years 1 and 2?

- [o] As a change in accounting principle, applied retrospectively
  > The policy for which investments are treated as cash equivalents is an accounting principle, and U.S. GAAP requires a change in it to be made by restating the statements for earlier years presented, so both years use the same definition of cash and cash equivalents.
- As a change in accounting principle, applied prospectively
  > This names the right kind of change but the wrong method. A change in the cash equivalents policy is made by restating the comparative statements, not only from Year 2 forward.
- As a change in accounting estimate, applied prospectively
  > Which qualifying investments count as cash equivalents is a choice of policy, not an estimate of an uncertain amount, so the change is not handled prospectively as a change in estimate is.
- As a correction of an error in the previously issued Year 1 statements
  > The old policy was acceptable: GAAP lets each entity choose which qualifying investments to treat as cash equivalents. A move from one acceptable policy to another is not an error correction.

Under U.S. GAAP, each entity decides which short-term, highly liquid investments that meet the definition of cash equivalents it treats as cash equivalents, and it discloses that policy. A change in the policy is a change in accounting principle, made by restating the financial statements for earlier years presented. Polar restates its Year 1 balance sheet and statement of cash flows to include the qualifying Treasury bills in cash and cash equivalents, so both years are on the same basis, and it describes the change in the notes.

```drawing
id: FIG-FAR-00402
# Both years end up on the same basis
text: A table. Year 1, First reported as: Short-term investments; Now shown as: Cash equivalents. Year 2, Now shown as: Cash equivalents.
table Treasury bills in | First reported as | Now shown as
- Year 1 | Short-term investments | __Cash equivalents__
- Year 2 | | Cash equivalents
```

</MultipleChoice>

### Petty Cash Funds {/* #petty-cash-funds */}

<Picture name="petty-keeper" />

Most companies keep a small amount of currency on hand for minor payments, such as postage or a courier, in a **petty cash fund** run on the **imprest system**. The company writes a check to set up the fund at a fixed amount, and a custodian pays small bills from it, keeping a receipt for each. No entry is made when the custodian pays a bill. When the fund runs low, the company **replenishes** it with a check for the amount needed to bring the currency back to the fixed amount, and it records the expenses then, from the receipts. The Petty Cash account itself changes only when the fund is set up or its fixed amount is changed. If the receipts and the remaining currency do not add up to the fixed amount, the difference goes to **cash over and short**, an expense when cash is short and a revenue when it is over.

Bear Co. keeps a \$400 petty cash fund. When the fund is replenished, it holds receipts for \$150 of postage and \$210 of office supplies, and \$32 of currency. The receipts and currency total \$392, so the fund is \$8 short, and Bear writes a check for \$368, the amount that restores the currency to \$400:

```journal
Dr. Postage expense[x] 150
Dr. Office supplies expense[x] 210
Dr. Cash over and short[x] 8
    Cr. Cash[a] 368
```

A fund is also replenished at year-end, so that the expenses paid from it fall in the right year and the petty cash reported is currency actually on hand.

<MultipleChoice id="MCQ-FAR-00178">

Polar Co. keeps a \$300 petty cash fund under the imprest system. On December 31, Year 2, the fund held \$66 of currency and receipts for office supplies of \$110, postage of \$85, and courier charges of \$32. Polar replenished the fund that day and, at the same time, increased its fixed amount to \$500. What amount should Polar credit to cash on December 31, Year 2?

- \$234
  > This replenishes the fund to \$300 but leaves out the increase. Raising the fixed amount to \$500 takes another \$200, debited to Petty cash.
- \$427
  > This adds the \$200 increase to the \$227 of receipts but leaves out the \$7 shortage. The check must bring the currency back to the fixed amount, so it also covers the missing \$7, debited to cash over and short.
- [o] \$434
  > The check restores the \$234 spent or missing (\$300 - \$66) and adds \$200 to raise the fund to \$500.
- \$500
  > This writes a check for the whole new fixed amount, as if the fund were being set up from nothing. The \$66 already in the fund stays there, so only \$434 more brings it to \$500.

The receipts total \$227 (\$110 + \$85 + \$32), and with the \$66 of currency they account for \$293, so the fund is \$7 short. Replenishing it to \$300 takes \$234, and raising it to \$500 takes \$200 more:

```journal
Dec 31, Year 2
Dr. Office supplies expense[x] 110
Dr. Postage expense[x] 85
Dr. Delivery expense[x] 32
Dr. Cash over and short[x] 7
Dr. Petty cash[a] 200
    Cr. Cash[a] 434
```

```drawing
id: FIG-FAR-00403
# One check fills the fund, and then makes it larger
text: A bar. The new fund: $500: $66 (on hand), $234 (back up to $300) and $200 (from $300 up to $500). The check is for $234 + $200 = $434.
stack max=500 The new fund: $500
- gray 66 $66 ;; On hand
- green 234 $234 ;; Back up to $300
- dark 200 $200 ;; From $300 up to $500
small The check is for $234 + $200 = $434.
```

</MultipleChoice>

## Bank Reconciliations {/* #bank-reconciliations */}

The cash balance in the general ledger rarely agrees with the bank statement on the same date, because each side knows about items the other has not yet recorded. A **bank reconciliation** brings both balances to the same **true (adjusted) cash balance**, the amount reported on the balance sheet.

```drawing
id: FIG-FAR-00088
# Each side knows something the other does not
text: The company's books on the left and the bank's record on the right, each with an arrow to the true cash balance between them. The books still lack the bank's fees, interest, and returned checks. The bank still lacks the latest deposits and the checks that nobody has cashed.
slide: far/3.2/two/3
svg h=480
<picture name="ledger" x="255" y="290" width="330" height="260" />
<picture name="bank" x="1350" y="290" width="330" height="260" />
<text x="255" y="352" text-anchor="middle" font-weight="500">The company's books</text>
<text class="ax" x="255" y="406" text-anchor="middle">Not in them yet: bank fees,</text>
<text class="ax" x="255" y="450" text-anchor="middle">interest, and returned checks</text>
<text x="1350" y="352" text-anchor="middle" font-weight="500">The bank's record</text>
<text class="ax" x="1350" y="406" text-anchor="middle">Not in it yet: the last deposits,</text>
<text class="ax" x="1350" y="450" text-anchor="middle">and checks not cashed</text>
<road y="180" from="455" to="610" class="green" />
<road y="180" from="1140" to="980" class="green" />
<text x="790" y="172" text-anchor="middle" font-weight="500">The true</text>
<text x="790" y="222" text-anchor="middle" font-weight="500">cash balance</text>
[phone]
svg h=560
<picture name="ledger" x="150" y="210" width="230" height="190" />
<picture name="bank" x="670" y="210" width="230" height="190" />
<text x="150" y="268" text-anchor="middle" font-weight="500">The books</text>
<text x="670" y="268" text-anchor="middle" font-weight="500">The bank</text>
<text class="ax" x="0" y="340">The books still lack bank fees,</text>
<text class="ax" x="0" y="384">interest, and returned checks.</text>
<text class="ax" x="0" y="456">The bank still lacks the last deposits,</text>
<text class="ax" x="0" y="500">and checks not cashed.</text>
<road y="126" from="285" to="325" class="green" />
<road y="126" from="535" to="495" class="green" />
<text x="410" y="118" text-anchor="middle" font-weight="500">The true</text>
<text x="410" y="164" text-anchor="middle" font-weight="500">balance</text>
```

The trick is to sort each reconciling item by who does not yet know about it:

| Adjust the balance per bank for | Adjust the balance per books for |
| --- | --- |
| Deposits in transit (add) | Collections made by the bank, such as a note receivable, and interest earned (add) |
| Outstanding checks (subtract) | Bank service charges (subtract) |
| Bank errors (add or subtract) | NSF checks returned by the bank (subtract) |
| | Errors in the company's books (add or subtract) |

<Picture name="check-back" />

Only the book-side items need journal entries. The bank-side items will clear on their own when the bank records them.

**Example.** At December 31, Bear Co.'s bank statement shows \$48,000 and its general ledger shows \$45,860. Bear identifies the following:

- deposits in transit of \$6,000 and outstanding checks of \$7,500
- a bank service charge of \$50
- a customer's \$1,200 check returned NSF
- a \$1,800 note receivable collected by the bank for Bear
- a \$450 check to a supplier that Bear recorded as \$540

| Balance per bank | | Balance per books | |
| --- | --: | --- | --: |
| Balance, Dec 31 | \$48,000 | Balance, Dec 31 | \$45,860 |
| Add: deposits in transit | 6,000 | Add: note collected by bank | 1,800 |
| Less: outstanding checks | (7,500) | Add: error on check (\$540 - \$450) | 90 |
| | | Less: NSF check | (1,200) |
| | | Less: service charge | (50) |
| **Adjusted cash balance** | **\$46,500** | **Adjusted cash balance** | **\$46,500** |

Bear records the book-side items in one entry. The NSF check goes back into accounts receivable, because the customer still owes the money, and the check error is corrected against accounts payable:

```journal
Dec 31
Dr. Cash[a] 640
Dr. Accounts receivable[a] 1,200
Dr. Bank service charge expense[x] 50
    Cr. Notes receivable[a] 1,800
    Cr. Accounts payable[l] 90
```

If the two adjusted balances do not agree, something is unreconciled. Investigate before booking a plug: the difference is usually an unrecorded book-side item or an error on one side, and only a book-side item calls for an adjustment to the general ledger. [Exercise 1 in Reconciliations and Rollforwards](../reconciliations/reconciliations-and-rollforwards.md#exercise-1-bear-co-bank-reconciliation) works a reconciliation that does not balance, from the bank statement to the adjusting entry.

<MultipleChoice id="MCQ-FAR-00179">

Polar Co.'s general ledger showed a cash balance of \$65,210 at December 31, Year 2. Its bank reconciliation at that date identified the following items:

| Item | Amount |
|---|---:|
| Deposit in transit | \$7,400 |
| Outstanding checks | 12,600 |
| Bank service charge | 100 |
| Customer's check returned for not-sufficient funds (NSF) | 1,800 |
| Interest earned on the account, credited by the bank | 300 |

Polar also found that a \$2,450 check to a supplier had been recorded in the ledger as \$2,540. What amount should Polar report as cash in its December 31, Year 2, balance sheet?

- \$58,500
  > This also adjusts the book balance for the deposit in transit and the outstanding checks. Those items are already in Polar's ledger; they adjust the bank's balance, not the books. Applying them again gives \$63,700 + \$7,400 - \$12,600 = \$58,500.
- \$63,400
  > This leaves out the \$300 of interest (\$63,700 - \$300). The bank has credited it but Polar has not recorded it, so it is a book-side addition.
- \$63,520
  > This corrects the check error in the wrong direction, subtracting \$90 instead of adding it (\$63,700 - \$180). Polar recorded \$90 too much as a payment (\$2,540 - \$2,450), so the correction adds \$90 to its cash balance.
- [o] \$63,700
  > The ledger balance of \$65,210, less the \$100 service charge and the \$1,800 NSF check, plus the \$300 of interest and the \$90 overstatement of the supplier check.

The book-side items are the ones the bank knew about and Polar did not, plus Polar's own error: \$65,210 - \$100 - \$1,800 + \$300 + \$90 = \$63,700. As a check, the bank balance must have been \$68,900, because \$68,900 + \$7,400 - \$12,600 = \$63,700. Only the book-side items need journal entries.

```drawing
id: FIG-FAR-00404
# Fix only what Polar's own books missed or got wrong
text: A running total: Polar's ledger, $65,210; service charge, minus $100; returned check, minus $1,800; interest, plus $300; error in a check, plus $90; cash, $63,700.
bridge h=360 min=63000 $
- (start) Polar's // ledger | 65210
- Service // charge | -100
- Returned // check | -1800
- Interest | +300
- Error in // a check | +90
- (total) Cash | 63700
small The columns start at $63,000.
[phone]
table | Amount
- Polar's ledger | $65,210
- Service charge | (100)
- Returned check | (1,800)
- Interest | 300
- Error in a check | 90
- (total) Cash | $63,700
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00180">

Bear Co.'s December 31, Year 2, bank reconciliation lists the following reconciling items. Which of them requires a journal entry in Bear's general ledger?

- [o] Interest of \$85 that the bank credited to Bear's account in December
  > Bear learned of the interest from the bank statement and has not recorded it. It is a book-side item, so Bear debits cash and credits interest income.
- A \$6,200 deposit recorded December 31 and credited by the bank January 2
  > This is a deposit in transit. Bear's books are right; it adjusts the balance per bank and clears on its own in January.
- A \$3,400 check written December 29 that had not cleared the bank by year-end
  > This is an outstanding check. Bear recorded it when it was written, so it adjusts the balance per bank, with no entry.
- A \$500 check of another bank customer that the bank charged to Bear's account
  > This is a bank error. Bear's books are right, so the \$500 is added back to the balance per bank, and Bear asks the bank to reverse the charge.

Only book-side items need journal entries: the items the bank knew about and Bear did not, such as interest, service charges, NSF checks, and collections, plus errors in Bear's own books. Deposits in transit and outstanding checks clear when the bank catches up, and the bank corrects its own errors.

```drawing
id: FIG-FAR-00405
# Who has not recorded it yet?
text: A table. Interest of $85, Who is behind: Bear; Bear's entry: Yes. Deposit on December 31, Who is behind: The bank; Bear's entry: No. Check on December 29, Who is behind: The bank; Bear's entry: No. Another customer's check, Who is behind: The bank; Bear's entry: No.
table Item | Who is behind | Bear's entry
- Interest of $85 | Bear | __Yes__
- Deposit on December 31 | The bank | No
- Check on December 29 | The bank | No
- Another customer's check | The bank | No
```

</MultipleChoice>

### Finding Deposits in Transit and Outstanding Checks {/* #finding-deposits-in-transit-and-outstanding-checks */}

<Picture name="dropoff" />

Exam problems and simulations often give a month's deposits and checks as totals, from the cash records and the bank statement, and leave you to work out which ones are still in transit at month-end. The logic is a rollforward. Every deposit the company records eventually reaches the bank, so the deposits in transit at the end of the month are the ones in transit at the start, plus the ones recorded during the month, less the ones the bank credited during the month. Checks work the same way:

$$
\text{Ending deposits in transit} = \text{Beginning deposits in transit} + \text{Deposits per books} - \text{Deposits credited by bank}
$$

$$
\text{Ending outstanding checks} = \text{Beginning outstanding checks} + \text{Checks per books} - \text{Checks paid by bank}
$$

Use deposits and checks only. The bank statement's credits may also include a note the bank collected or interest it paid, and its charges may include service fees or NSF checks. Those are book-side reconciling items, so take them out of the bank's totals first.

At November 30, Bear Co. had deposits in transit of \$4,000 and outstanding checks of \$6,500. In December, Bear recorded deposits of \$70,000 and checks of \$58,000. The bank's December statement shows credits of \$72,500, including a \$1,500 note it collected for Bear, and charges of \$61,300, including a \$300 NSF check. The bank credited \$71,000 of deposits, so \$3,000 is in transit at December 31 (\$4,000 + \$70,000 - \$71,000). It paid \$61,000 of checks, so \$3,500 is outstanding (\$6,500 + \$58,000 - \$61,000).

```drawing
id: FIG-FAR-00089
# What is left at the end is still on its way
text: Two T accounts for Bear Co. in December. Deposits in transit start at $4,000, rise by $70,000 of deposits recorded, fall by $71,000 credited by the bank, and end at $3,000. Outstanding checks start at $6,500, rise by $58,000 of checks written, fall by $61,000 paid by the bank, and end at $3,500.
slide: far/3.2/find/2
[left 47]
tacct Deposits in transit
- left Nov. 30 | 4,000
- left Recorded | 70,000
- right Credited | 71,000
- left (total) Dec. 31 | 3,000
[right]
tacct Outstanding checks
- right Nov. 30 | 6,500
- right Written | 58,000
- left Paid | 61,000
- right (total) Dec. 31 | 3,500
```

<MultipleChoice id="MCQ-FAR-00181">

Polar Co. had deposits in transit of \$6,000 at November 30, Year 2, all of which the bank credited in December. During December, Polar recorded deposits of \$84,000. Its December bank statement shows total credits of \$85,500, including a \$2,500 note receivable collected for Polar, and an ending balance of \$50,000. Checks outstanding at December 31 total \$9,500. What amount should Polar report as cash in its December 31, Year 2, balance sheet?

- \$41,500
  > This treats all \$83,000 of deposits the bank credited as December deposits, leaving only \$1,000 in transit. The bank's credits include the \$6,000 Polar deposited in November, so \$7,000 of December's deposits are still in transit.
- \$45,000
  > This counts the \$2,500 note collection as a deposit the bank credited, leaving \$4,500 in transit. The collection is a book-side item; the deposits the bank credited are \$85,500 - \$2,500 = \$83,000.
- \$46,500
  > This uses November's \$6,000 of deposits in transit. Those cleared in December; the deposits in transit at December 31 are the December deposits the bank had not yet credited, \$7,000.
- [o] \$47,500
  > The \$50,000 balance per bank, plus \$7,000 of deposits in transit, less \$9,500 of outstanding checks.

Deposits the bank credited in December are \$85,500 - \$2,500 = \$83,000, so deposits in transit at December 31 are \$6,000 + \$84,000 - \$83,000 = \$7,000. The adjusted bank balance is \$50,000 + \$7,000 - \$9,500 = \$47,500, the cash Polar reports. On the book side, Polar records the \$2,500 note collection, which its ledger does not yet show.

```drawing
id: FIG-FAR-00406
# The bank has still not seen $7,000 of deposits
text: A T account of Deposits in transit: debit side, November 30, $6,000; debit side, Recorded by Polar, $84,000; credit side, Credited by the bank, $83,000; debit side, December 31, $7,000. Cash: $50,000 + $7,000 - $9,500 = $47,500.
tacct Deposits in transit
- left November 30 | 6,000
- left Recorded by Polar | 84,000
- right Credited by the bank | 83,000
- left (total) December 31 | 7,000
small Cash: $50,000 + $7,000 - $9,500 = $47,500.
```

</MultipleChoice>

## Trade Receivables {/* #trade-receivables */}

Receivables are claims to cash arising from sales, loans, or other transactions. **Accounts receivable** are open-account customer balances. **Notes receivable** are written promises to pay, usually with interest and a specific maturity date. Other receivables include interest receivable, advances to employees, and tax refunds.

Trade receivables are reported at their amortized cost (for most trade receivables, the amount billed) less an **allowance for credit losses**, which leaves the net amount the entity expects to collect:

$$
\text{Net receivables} = \text{Gross receivables} - \text{Allowance for credit losses}
$$

Expected sales returns are also estimated at the time of sale. Under the revenue recognition standard, that estimate reduces revenue and is recorded as a refund liability (with an asset for the right to recover the goods), not as part of the credit loss allowance. The [revenue recognition chapter](../special-topics-and-transactions/revenue-contract-costs-and-special-arrangements.md#customer-right-of-return) works an example.

<MultipleChoice id="MCQ-FAR-00182">

Grizzly Inc. has trade accounts receivable of \$400,000 and an aging schedule that calls for an allowance for credit losses of \$14,000. It expects customers to return goods sold for \$9,000 that cost \$6,000, and it has recorded a refund liability and an asset for its right to recover the goods. What amount should Grizzly report as net accounts receivable in its December 31, Year 2, balance sheet?

- \$377,000
  > This also deducts the \$9,000 of expected returns, as if they were part of the allowance (\$400,000 - \$14,000 - \$9,000). Expected returns reduce revenue and are recorded as a refund liability, not as a reduction of receivables.
- \$383,000
  > This deducts the expected returns net of the \$6,000 asset for the goods Grizzly expects to get back (\$386,000 - \$3,000). Neither the refund liability nor that asset is part of the measurement of receivables.
- [o] \$386,000
  > The \$400,000 billed, less the \$14,000 allowance for credit losses. The expected returns are a separate refund liability.
- \$392,000
  > This adds the \$6,000 asset for the right to recover goods to receivables (\$386,000 + \$6,000). That asset is a claim on the returned goods, not on cash from customers, and it is reported separately.

Trade receivables are reported at amortized cost, here the amount billed, less the allowance for credit losses: \$400,000 - \$14,000 = \$386,000. The expected returns were dealt with when the sales were made: revenue excludes the \$9,000, which is a refund liability, and the \$6,000 cost of the goods Grizzly expects to get back is a separate asset. Neither touches the receivable or the allowance for credit losses.

```drawing
id: FIG-FAR-00407
# Returns have accounts of their own
text: A table. Billed to customers, Receivables: $400,000. Allowance for credit losses, Receivables: (14,000). Refunds expected, Elsewhere: $9,000, a liability. Goods coming back, Elsewhere: $6,000, an asset. Net receivables, Receivables: $386,000.
table | Receivables | Elsewhere
- Billed to customers | $400,000 |
- Allowance for credit losses | (14,000) |
- Refunds expected | | $9,000, a liability
- Goods coming back | | $6,000, an asset
- (total) Net receivables | $386,000 |
```

</MultipleChoice>

### Sales Returns and Cash Discounts {/* #sales-returns-and-cash-discounts */}

Two adjustments often appear alongside trade receivables: estimated sales returns and customer discounts.

**Estimated sales returns.** When customers have a right to return goods, the seller estimates returns at the time of sale, reduces revenue, and records a **refund liability** (a current liability) along with a **return asset** (for the right to recover the returned goods, less any expected recovery costs). Suppose Bear Co. sells merchandise on account for \$100,000 (cost \$60,000) and estimates that 4% (\$4,000, costing \$2,400) will be returned in saleable condition:

```journal
Dr. Accounts receivable[a]                   100,000
    Cr. Sales revenue[r]                          96,000
    Cr. Refund liability[l]                        4,000
```

```journal
Dr. Cost of goods sold[x]                     57,600
Dr. Return asset (right to recover goods)[a]   2,400
    Cr. Inventory[a]                              60,000
```

When a customer actually returns \$3,000 of goods (cost \$1,800) before paying, Bear settles part of the refund liability and moves the goods back into inventory:

```journal
Dr. Refund liability[l]                        3,000
    Cr. Accounts receivable[a]                     3,000
```

```journal
Dr. Inventory[a]                               1,800
    Cr. Return asset (right to recover goods)[a]   1,800
```

**Trade discounts versus cash (sales) discounts.** A **trade discount** is a reduction from list price (for example, a 20% volume discount off a \$10,000 list price, making the invoice price \$8,000). Trade discounts are **never recorded** in the ledger: both the receivable and sales revenue are recorded directly at the \$8,000 invoice price.

A **cash (sales) discount** rewards early payment, written in shorthand such as **2/10, n/30** (a 2% discount if paid within 10 days; otherwise the full invoice is due in 30 days). Suppose Bear sells goods on account for an invoice price of \$10,000 with terms 2/10, n/30 (a \$200 discount if paid early):

**Gross method.** Bear records the receivable and revenue at the full \$10,000 invoice price:

```journal
At sale (gross method)
Dr. Accounts receivable[a]     10,000
    Cr. Sales revenue[r]           10,000
```

If the customer pays within 10 days, Bear records the \$200 discount in a contra-revenue account:

```journal
Collected within discount period (gross method)
Dr. Cash[a]                     9,800
Dr. Sales discounts[cr]           200
    Cr. Accounts receivable[a]     10,000
```

If the customer pays after 10 days, Bear debits Cash and credits Accounts receivable for \$10,000.

**Net method.** Bear records the sale net of the 2% discount (\$9,800), which aligns with variable consideration under the revenue recognition standard when customers are expected to take the discount:

```journal
At sale (net method)
Dr. Accounts receivable[a]      9,800
    Cr. Sales revenue[r]            9,800
```

If the customer pays within 10 days, Bear debits Cash and credits Accounts receivable for \$9,800. If the customer misses the discount period and pays \$10,000 after 10 days, the extra \$200 is recorded as financing-type revenue (sales discounts forfeited):

```journal
Collected after discount period (net method)
Dr. Cash[a]                    10,000
    Cr. Accounts receivable[a]      9,800
    Cr. Sales discounts forfeited[r]  200
```

### Credit Balances and Nontrade Receivables {/* #credit-balances-and-nontrade-receivables */}

<Picture name="paid-too-much" />

The accounts receivable control account is a net figure, and some of what it nets belongs elsewhere on the balance sheet. When a customer overpays, pays in advance, or is owed a refund for goods it returned after paying, its subledger account has a **credit balance**: the company owes the customer. Credit balances are reported as a current liability, not netted against other customers' debit balances, because one customer's overpayment does not reduce what another owes.

**Nontrade receivables**, such as advances to officers and employees, loans to affiliated companies, income tax refunds, and notes received on the sale of property, do not arise from sales to customers. They are reported apart from trade receivables, and receivables from officers, employees, and affiliated companies are always shown separately rather than under a general heading such as accounts receivable. Each nontrade receivable is current or noncurrent according to when it will be collected.

<Picture name="phone-plan" />

Receivables from customers follow a broader rule. Installment and other deferred accounts and notes receivable are current assets, even when some installments fall due more than a year away, as long as their terms conform to the normal trade practices of the business.

Grizzly Inc.'s control account shows \$188,000 at December 31, Year 2: customer debit balances of \$200,000 less credit balances of \$12,000 from overpayments. With an allowance for credit losses of \$8,000, Grizzly reports trade accounts receivable of \$192,000 (\$200,000 - \$8,000) and a current liability of \$12,000.

<MultipleChoice id="MCQ-FAR-00183">

At December 31, Year 2, Polar Co.'s accounts receivable account had a balance of \$272,000, made up of the following:

| Item | Amount |
|---|---:|
| Customer accounts with debit balances | \$250,000 |
| Customer accounts with credit balances from overpayments | (6,000) |
| Advance to Polar's president, due in Year 4 | 20,000 |
| Income tax refund receivable | 8,000 |

Polar's allowance for credit losses on its customer accounts is \$10,000. What amount should Polar report as trade accounts receivable, net, in its December 31, Year 2, balance sheet?

- \$234,000
  > This nets the \$6,000 of credit balances against the debit balances (\$240,000 - \$6,000). Polar owes the customers with credit balances, so those balances are a current liability.
- [o] \$240,000
  > The customer debit balances of \$250,000, less the \$10,000 allowance. The credit balances, the advance, and the tax refund are all reported elsewhere.
- \$248,000
  > This counts the income tax refund as a trade receivable (\$240,000 + \$8,000). It is a nontrade receivable: current, but reported apart from the amounts customers owe.
- \$260,000
  > This includes the advance to Polar's president (\$240,000 + \$20,000). A receivable from an officer is always shown separately, never within trade receivables, and this one is noncurrent because it is due in Year 4.

Trade receivables are the amounts customers owe for goods and services: \$250,000 less the \$10,000 allowance, or \$240,000. The \$6,000 of credit balances is a current liability, the \$8,000 tax refund is a current nontrade receivable, and the \$20,000 advance to the president is reported separately as a noncurrent receivable.

```drawing
id: FIG-FAR-00408
# Only what customers owe is a trade receivable
text: A table. Customers, less the allowance, Amount: $240,000; Reported as: Trade receivables. Overpaid accounts, Amount: 6,000; Reported as: Current liability. Tax refund, Amount: 8,000; Reported as: Current, nontrade. President's advance, Amount: 20,000; Reported as: Noncurrent.
table | Amount | Reported as
- Customers, less the allowance | __$240,000__ | Trade receivables
- Overpaid accounts | 6,000 | Current liability
- Tax refund | 8,000 | Current, nontrade
- President's advance | 20,000 | Noncurrent
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00184">

Panda Industries sells equipment on 24-month installment terms, a normal trade practice in its industry. At December 31, Year 2, its receivables were as follows:

| Receivable | Amount |
|---|---:|
| Installment receivables from customers, of which \$110,000 is due after December 31, Year 3 | \$300,000 |
| Trade accounts receivable, net of the allowance | 90,000 |
| Loan to an affiliated company, due June 30, Year 3 | 25,000 |
| Note received on the sale of a warehouse, due December 31, Year 5 | 50,000 |

What amount should Panda report as noncurrent receivables in its December 31, Year 2, balance sheet?

- [o] \$50,000
  > Only the warehouse note is noncurrent: it is a nontrade receivable due in Year 5. The installment receivables follow Panda's normal trade terms, so all of them are current.
- \$75,000
  > This also treats the loan to the affiliate as noncurrent because it is not a trade receivable (\$50,000 + \$25,000). A nontrade receivable is classified by when it will be collected, and this one is due within a year.
- \$160,000
  > This applies the one-year test to the installment receivables, adding the \$110,000 due after Year 3 to the \$50,000 note. Installment receivables whose terms conform to normal trade practice are current assets even when some installments are due after one year.
- \$350,000
  > This treats all of the installment receivables as noncurrent because their terms run longer than a year (\$300,000 + \$50,000). Installment terms that are normal for the business keep them in current assets.

Installment and deferred receivables from customers are current assets when their terms conform to the normal trade practices of the business, so all \$300,000 is current. The trade accounts receivable and the affiliate loan, due June 30, Year 3, are current too, with the affiliate loan shown separately from trade receivables. Only the \$50,000 warehouse note, due in Year 5, is noncurrent.

```drawing
id: FIG-FAR-00409
# Normal trade terms keep all the installments current
text: Current: $300,000 of installments; $90,000 of trade accounts; $25,000 loan, due June 30. Noncurrent: $50,000 note, due in Year 5.
buckets
- Current
  - $300,000 of installments
  - $90,000 of trade accounts
  - $25,000 loan, due June 30
- Noncurrent
  - $50,000 note, due in Year 5
```

</MultipleChoice>

## The Allowance for Credit Losses (CECL) {/* #the-allowance-for-credit-losses-cecl */}

U.S. generally accepted accounting principles (GAAP) use the **current expected credit loss (CECL)** model (**ASC 326**) for trade receivables and most other financial assets measured at amortized cost. Under CECL, an entity records an allowance for the **lifetime expected credit losses** on its receivables, starting the day they are recognized. The estimate draws on historical loss experience, adjusted for current conditions and reasonable and supportable forecasts. The goal is to show the expected loss in the period of the sale, before any specific account goes bad.

<RealExample logos="jpmorgan-chase" title="The first quarter of CECL, and of the pandemic">

<Picture name="telescope" />

The first quarter of 2020 showed how far ahead of the write-offs the expense can run. JPMorgan Chase adopted CECL on January 1, and the change alone, which was not an expense, raised its allowance by about \$4.3 billion. Over the next three months, it wrote off only about \$1.5 billion of loans, net of recoveries. But the pandemic had begun, and its forecast now had the economy shrinking fast, so it recorded a provision (its name for credit loss expense) of about \$8.3 billion. The allowance on its loans and lending commitments together, about \$14.3 billion at the start of the year, ended March at about \$25.4 billion ([Form 10-Q for the first quarter of 2020](https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/1q20-10-q.pdf)).

</RealExample>

The **direct write-off method**, which records expense only when a specific account proves uncollectible, is not acceptable under GAAP when credit losses are material. It recognizes the expense in the wrong period and overstates receivables until the write-off.

Say that Bear Co. sells \$3,000 of skis on credit to a shop in June of Year 1, and the shop closes in November of Year 2 without having paid:

```drawing
id: FIG-FAR-00090
# Waiting puts the loss in the wrong year
text: A timeline of two years. Bear Co. makes the sale in June of Year 1, and the shop closes in November of Year 2. With an allowance, the expected loss is recorded in Year 1, with the sale. With direct write-off, the loss is recorded in Year 2.
slide: far/3.4/early/2
timeline pad=0 0..24
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- 5.5 w=360 June ;; The sale
- 22 w=360 November ;; The shop closes
table What goes in each year | Year 1 | Year 2
- With an allowance | The sale and the expected loss | Nothing new
- With direct write-off | The sale alone | __=yellow The loss__
```

<MultipleChoice id="MCQ-FAR-00185">

Bear Co. sells to retailers on 30-day terms. Under the current expected credit loss (CECL) model, when does Bear first recognize credit losses on a trade receivable, and for what losses?

- When a loss on the receivable becomes probable, for that loss
  > This is the incurred loss model that CECL replaced. Waiting until a loss is probable pushes the expense past the period of the sale.
- When the customer fails to pay, for the amount written off
  > This is the direct write-off method, which is not acceptable under GAAP when credit losses are material, because it records the expense in the wrong period.
- When the receivable becomes past due, for its lifetime expected losses
  > This waits for a sign of trouble, a missed due date. CECL does not: Bear records an allowance for expected losses on current accounts too, from the day it recognizes them.
- [o] When the receivable is recognized, for its lifetime expected losses
  > CECL requires an allowance for lifetime expected credit losses from the day the receivable is recognized, so the expense falls in the period of the sale.

Under CECL, the allowance covers the lifetime expected credit losses on a receivable from the day it is recognized. The estimate draws on historical loss experience, adjusted for current conditions and reasonable and supportable forecasts, so the expense is recognized in the period of the sale, before any account is past due or goes bad.

```drawing
id: FIG-FAR-00410
# CECL does not wait for a sign of trouble
text: A timeline. The sale: Lifetime losses, at once. Past due: Too late. Loss is probable: The old model. Never paid: Direct write-off.
timeline 0..3 pad=200
- 0 The sale ;; __Lifetime losses, at once__
- 1 Past due ;; Too late
- 2 Loss is probable ;; The old model
- 3 Never paid ;; Direct write-off
```

</MultipleChoice>

### Estimating the Allowance {/* #estimating-the-allowance */}

<Picture name="aging-piles" />

Most trade receivable questions use one of two approaches. The **percentage of receivables** approach applies a single expected loss rate to the ending balance. The **aging** approach groups balances by how long they have been outstanding and applies a higher loss rate to older groups, because they are less likely to be collected. Either way, the result is the **required ending balance** of the allowance. Credit loss expense is whatever adjustment brings the allowance to that balance.

Both approaches estimate losses for pools of receivables that share risk characteristics, such as customer type, credit rating, or age. A receivable that no longer shares them, such as the balance of a customer that has filed for bankruptcy, is taken out of the pool and evaluated on its own: its allowance is the part of that balance the entity does not expect to collect. Leaving it in the pool as well would count its loss twice.

:::note[Practical expedient for current receivables]

Under FASB's 2025 guidance for short-term receivables, any entity may elect a **practical expedient** for current accounts receivable and current contract assets arising from revenue contracts with customers: it may assume that current conditions at the balance sheet date do not change over the asset's remaining life. That removes the need for a macroeconomic forecast, though the entity must still adjust historical loss rates for current conditions, such as a customer known to be in financial distress.

An entity **other than a public business entity** (a private company or not-for-profit entity) that elects the practical expedient may also make an **accounting policy election** to consider cash collected after the balance sheet date through a date on or before the date the financial statements are available to be issued: balances collected by that cutoff date need no allowance. The subsequent-collections election is available **only** if the entity also elects the practical expedient.

**Required disclosures.** An entity that elects the practical expedient discloses that policy election. A non-PBE that also elects to consider subsequent collections discloses both elections and the **cutoff date** through which subsequent collections were considered (a date on or before the financial statements are available to be issued).

**Worked comparison (PBE vs. non-PBE).** At December 31, Year 2, a company has \$200,000 of current trade accounts receivable from customer contracts and a 3% expected loss rate based on historical experience adjusted for December 31 current conditions. Between January 1 and February 20, Year 3 (the date the statements are available to be issued), customers pay \$140,000 of those year-end receivables, leaving \$60,000 uncollected:

- **Public business entity (practical expedient only):** May assume December 31 conditions persist, but cannot reduce the allowance for subsequent collections. Required allowance = 3% × \$200,000 = **\$6,000**.
- **Non-PBE (practical expedient + subsequent-collections election, cutoff February 20, Year 3):** No allowance is needed on the \$140,000 collected by February 20. Required allowance = 3% × \$60,000 = **\$1,800**.

This guidance is eligible for testing starting April 1, 2026.

:::

<MultipleChoice id="MCQ-FAR-00186">

Grizzly Inc.'s aging schedule for its \$500,000 of accounts receivable showed:

| Age | Balance | Expected loss rate |
|---|---:|---:|
| Current | \$300,000 | 1% |
| 1-60 days past due | 120,000 | 4% |
| Over 60 days past due | 80,000 | 15% |

The over-60-day group includes \$40,000 owed by Kodiak Corp., which filed for bankruptcy. That balance no longer shares the risk characteristics of the others, and Grizzly expects to collect 25% of it. Before adjustment, the allowance for credit losses had a \$6,000 credit balance. What amount should Grizzly report as the allowance for credit losses in its December 31, Year 2, balance sheet?

- \$19,800
  > This applies the 15% pool rate to Kodiak's balance as if it were like the rest: \$3,000 + \$4,800 + 15% of \$80,000 (\$12,000) = \$19,800. A receivable that no longer shares the pool's risk characteristics is evaluated on its own, and Grizzly expects to lose 75% of this one.
- \$23,800
  > This uses 25% as Kodiak's loss rate (\$13,800 + \$10,000). Grizzly expects to collect 25%, so it expects to lose 75%, or \$30,000.
- [o] \$43,800
  > The pool without Kodiak requires \$13,800 (\$3,000 + \$4,800 + 15% of the remaining \$40,000 over 60 days), and Kodiak's balance requires \$30,000 (75% of \$40,000).
- \$49,800
  > This adds Kodiak's \$30,000 loss but leaves its balance in the over-60-day pool too, so 15% of the same \$40,000 is counted again (\$19,800 + \$30,000).

The pool excludes Kodiak: 1% of \$300,000 + 4% of \$120,000 + 15% of \$40,000 = \$13,800. Kodiak is measured on its own: \$40,000 × 75% = \$30,000. The required allowance is \$43,800. The \$6,000 unadjusted balance does not change it; it only sets credit loss expense, \$37,800.

```drawing
id: FIG-FAR-00411
# One customer needs more than all the others together
text: Bars to compare. Receivables: $500,000: $460,000 (the pool, at 1%, 4%, and 15%) and $40,000 (Kodiak). Allowance: $43,800: $13,800 (the pool) and $30,000 (Kodiak, 75% of its balance).
stack max=500000 Receivables: $500,000
- gray 460000 $460,000 ;; The pool, at 1%, 4%, and 15%
- green 40000 $40,000 ;; Kodiak
stack max=43800 Allowance: $43,800
- gray 13800 $13,800 ;; The pool
- green 30000 $30,000 ;; Kodiak, 75% of its balance
```

</MultipleChoice>

### Recording the Allowance, Write-Offs, and Recoveries {/* #recording-the-allowance-write-offs-and-recoveries */}

Polar Co. begins the year with a \$5,000 credit balance in the allowance. During the year it writes off \$4,500 of specific accounts and recovers \$500 of an account written off earlier. At December 31, gross accounts receivable are \$200,000, and its aging schedule shows:

| Age | Balance | Expected loss rate | Required allowance |
| --- | --: | --- | --: |
| Current | \$150,000 | 1% | \$1,500 |
| 1-30 days past due | 30,000 | 5% | 1,500 |
| 31-90 days past due | 15,000 | 10% | 1,500 |
| Over 90 days past due | 5,000 | 30% | 1,500 |
| **Total** | **\$200,000** | | **\$6,000** |

A write-off removes a specific account from both receivables and the allowance. It does **not** create credit loss expense, because the expense was recognized when the allowance was established:

```journal
Dr. Allowance for credit losses[ca] 4,500
    Cr. Accounts receivable[a] 4,500
```

A recovery first reinstates the account:

```journal
Dr. Accounts receivable[a] 500
    Cr. Allowance for credit losses[ca] 500
```

and then records the collection:

```journal
Dr. Cash[a] 500
    Cr. Accounts receivable[a] 500
```

Before the year-end adjustment, the allowance has a credit balance of \$1,000 (\$5,000 - \$4,500 + \$500). The aging requires \$6,000, so credit loss expense is \$5,000:

```journal
Dec 31
Dr. Credit loss expense[x] 5,000
    Cr. Allowance for credit losses[ca] 5,000
```

<Picture name="ski-shop-closed" />

Polar reports accounts receivable of \$200,000 less an allowance of \$6,000, or \$194,000 net. Notice that net receivables did not change when the account was written off: gross receivables and the allowance fell by the same amount.

Before the adjustment, always check which side the allowance's balance is on. Had Polar written off \$2,000 more during the year, with the same aging at the end of it, the allowance would have a \$1,000 debit balance (\$5,000 - \$6,500 + \$500). Credit loss expense would then have to cover that shortfall too, for \$7,000 in all:

```drawing
id: FIG-FAR-00091
# From a debit balance, it takes more expense to get there
text: Two bars that end at the $6,000 credit balance the aging requires. From a $1,000 credit balance, the expense is $5,000. From a $1,000 debit balance, on the other side of zero, it is $7,000.
slide: far/3.4/debit/2
svg h=440
<g><line x1="300" y1="60" x2="300" y2="270" style="stroke:var(--line);stroke-width:3" /><line x1="300" y1="336" x2="300" y2="430" style="stroke:var(--line);stroke-width:3" /><text x="300" y="36" text-anchor="middle" style="fill:var(--quiet)">Zero</text></g>
<g><line x1="1420" y1="60" x2="1420" y2="430" style="stroke:var(--line);stroke-width:3" /><text x="1420" y="36" text-anchor="middle" style="fill:var(--quiet)">Required: $6,000</text></g>
<text x="487" y="122">From a $1,000 credit</text>
<g><bar x="487" y="146" width="927" class="gray" height="70" /></g>
<text x="1400" y="122" text-anchor="end" font-weight="500">Expense: $5,000</text>
<text x="113" y="312">From a $1,000 debit</text>
<g><bar x="113" y="336" width="1301" class="green" height="70" /></g>
<text x="1400" y="312" text-anchor="end" font-weight="500">Expense: $7,000</text>
[phone]
svg h=520
<g><line x1="150" y1="60" x2="150" y2="280" style="stroke:var(--line);stroke-width:3" /><line x1="150" y1="400" x2="150" y2="510" style="stroke:var(--line);stroke-width:3" /><text x="150" y="36" text-anchor="middle" style="fill:var(--quiet)">Zero</text></g>
<g><line x1="810" y1="60" x2="810" y2="510" style="stroke:var(--line);stroke-width:3" /><text x="816" y="36" text-anchor="end" style="fill:var(--quiet)">Required: $6,000</text></g>
<text x="260" y="112">From a $1,000 credit</text>
<text x="260" y="162" font-weight="500">Expense: $5,000</text>
<g><bar x="260" y="186" width="544" class="gray" height="70" /></g>
<text x="40" y="332">From a $1,000 debit</text>
<text x="40" y="382" font-weight="500">Expense: $7,000</text>
<g><bar x="40" y="410" width="764" class="green" height="70" /></g>
```

<MultipleChoice id="MCQ-FAR-00187">

Grizzly Inc. estimates its allowance for credit losses with an aging schedule. At January 1, Year 2, the allowance had a credit balance of \$20,000. During Year 2, Grizzly wrote off \$26,000 of customer accounts and recovered \$4,000 of accounts written off in Year 1. At December 31, Year 2, gross accounts receivable were \$640,000, and the aging schedule showed a required allowance of \$25,000. What amount should Grizzly report as credit loss expense for Year 2?

- \$22,000
  > This is the direct write-off method: write-offs less recoveries (\$26,000 - \$4,000). GAAP requires the allowance method, under which expense is the amount needed to bring the allowance to its required balance.
- \$25,000
  > This is the required ending balance of the allowance. Before the adjustment the allowance has a \$2,000 debit balance, so the expense must also cover that shortfall.
- [o] \$27,000
  > The allowance stands at a \$2,000 debit balance before adjustment (\$20,000 - \$26,000 + \$4,000), so bringing it to a \$25,000 credit balance takes \$27,000 of expense.
- \$31,000
  > This leaves out the \$4,000 recovery, so the allowance looks like a \$6,000 debit (\$20,000 - \$26,000) and the expense \$25,000 + \$6,000. Reinstating an account written off earlier credits the allowance, which reduces the expense needed at year-end.

Write-offs reduce the allowance and recoveries restore it, so the unadjusted balance is \$20,000 - \$26,000 + \$4,000 = \$2,000 debit. Credit loss expense is whatever brings the allowance to the \$25,000 the aging requires: \$25,000 + \$2,000 = \$27,000. Grizzly reports net receivables of \$615,000 (\$640,000 - \$25,000).

```drawing
id: FIG-FAR-00412
# The expense is what brings the allowance to $25,000
text: A T account of Allowance for credit losses: credit side, January 1, $20,000; debit side, Written off, $26,000; credit side, Recovered, $4,000; credit side, Credit loss expense, $27,000; credit side, December 31, $25,000.
tacct Allowance for credit losses
- right January 1 | 20,000
- left Written off | 26,000
- right Recovered | 4,000
- right Credit loss expense | __27,000__
- right (total) December 31 | 25,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00188">

On March 15, Year 2, Polar Co. wrote off a \$4,000 account receivable under the allowance method. Before the write-off, its allowance for credit losses had a credit balance of \$12,000. What effect did the write-off have on Polar's net accounts receivable and Year 2 net income, respectively?

- Decreases; decreases
  > This treats the write-off as creating credit loss expense, as the direct write-off method would. Under the allowance method, the expense was recognized when the allowance was established.
- Decreases; no effect
  > This sees that gross receivables fall but misses that the allowance falls by the same amount, which leaves the net amount unchanged.
- No effect; decreases
  > This gets the balance sheet right but records an expense. The write-off debits the allowance, a balance sheet account, not credit loss expense.
- [o] No effect; no effect
  > The entry reduces gross receivables and the allowance by \$4,000 each, so net receivables do not change, and no expense is recorded.

A write-off removes a specific account that the allowance already provided for:

```journal
Mar 15, Year 2
Dr. Allowance for credit losses[ca] 4,000
    Cr. Accounts receivable[a] 4,000
```

Gross receivables and the allowance fall together, so net receivables stay the same, and the entry touches no income statement account. Credit loss expense comes only from the adjustment that brings the allowance to its required balance.

```drawing
id: FIG-FAR-00413
# Both accounts fall by the same $4,000
text: A T account of Accounts receivable: credit side, Written off, $4,000. A T account of Allowance for credit losses: debit side, Written off, $4,000; credit side, Before, $12,000; credit side, After, $8,000.
[left 50]
tacct Accounts receivable
- right Written off | 4,000
[right]
tacct Allowance for credit losses
- left Written off | 4,000
- right Before | 12,000
- right (total) After | 8,000
```

</MultipleChoice>

### Rollforwards and Reconciliations {/* #rollforwards-and-reconciliations */}

A **rollforward** explains how a balance moved from the beginning of the period to the end, and it is a favorite simulation format because it can be used to solve for any one missing amount. The two rollforwards for receivables are:

| Accounts receivable | | Allowance for credit losses | |
| --- | --: | --- | --: |
| Beginning balance | \$180,000 | Beginning balance | \$5,000 |
| Add: credit sales | 900,000 | Add: credit loss expense | 5,000 |
| Less: write-offs | (4,500) | Less: write-offs | (4,500) |
| Add: recoveries reinstated | 500 | Add: recoveries | 500 |
| Less: cash collected | (876,000) | | |
| **Ending balance** | **\$200,000** | **Ending balance** | **\$6,000** |

If the cash collected were unknown, you could solve for it as the amount that makes the column foot to \$200,000.

The same logic applies to the **accounts receivable subledger**, which lists each customer's balance. The subledger total should equal the general ledger control account. When it does not, trace each difference to its source, such as a credit memo entered in the subledger but not posted to the ledger. Adjust the general ledger only for errors in the ledger itself, and correct subledger errors in the subledger. [Exercise 2 in Reconciliations and Rollforwards](../reconciliations/reconciliations-and-rollforwards.md#exercise-2-polar-co-trade-receivables) carries Polar Co. into the next year: it builds the rollforward from the sales journal, cash receipts, credit memos, write-offs, and recoveries, reconciles the subledger to the ledger, and recomputes the allowance on the corrected aging.

<MultipleChoice id="MCQ-FAR-00189">

Polar Co.'s accounts receivable were \$150,000 at January 1, Year 2, and \$170,000 at December 31, Year 2. During Year 2, Polar made credit sales of \$900,000 and cash sales of \$60,000, issued \$15,000 of credit memos for returns and allowances, and wrote off \$7,000 of accounts. It also reinstated and collected a \$2,000 account that it had written off in Year 1. What amount did Polar collect from customers on account during Year 2?

- \$858,000
  > This leaves the recovery out of the rollforward (\$860,000 - \$2,000). Reinstating the account adds \$2,000 to receivables, and collecting it is part of the cash collected on account.
- [o] \$860,000
  > \$150,000 + \$900,000 of credit sales + \$2,000 reinstated - \$15,000 of credit memos - \$7,000 of write-offs - \$170,000 ending balance.
- \$867,000
  > This treats the write-offs as collections (\$860,000 + \$7,000). A write-off removes an account from receivables and the allowance without any cash coming in.
- \$875,000
  > This ignores the credit memos (\$860,000 + \$15,000). Returns and allowances reduce what customers owe, so they are a decrease in receivables that is not a collection.

Solve the receivables rollforward for the missing line. The increases are the credit sales and the reinstated account; the decreases are the credit memos, the write-offs, and the collections. Collections are \$150,000 + \$900,000 + \$2,000 - \$15,000 - \$7,000 - \$170,000 = \$860,000. The cash sales never passed through receivables.

```drawing
id: FIG-FAR-00414
# Collections are the one line missing
text: A T account of Accounts receivable: debit side, January 1, $150,000; debit side, Credit sales, $900,000; debit side, Reinstated, $2,000; credit side, Credit memos, $15,000; credit side, Written off, $7,000; credit side, Collected, $860,000; debit side, December 31, $170,000.
tacct Accounts receivable
- left January 1 | 150,000
- left Credit sales | 900,000
- left Reinstated | 2,000
- right Credit memos | 15,000
- right Written off | 7,000
- right Collected | __860,000__
- left (total) December 31 | 170,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00190">

At December 31, Year 2, Polar Co.'s accounts receivable control account shows \$86,500, and its customer subledger totals \$84,600. A review traces the difference to three items:

| Item | Amount |
|---|---:|
| Approved credit memo entered in the subledger; never posted to the general ledger | \$1,500 |
| Valid invoice recorded in the ledger by a manual entry; never entered in the subledger | 1,000 |
| Invoice entered twice in the subledger and once in the ledger | 600 |

By what amount should Polar reduce accounts receivable in its general ledger?

- [o] \$1,500
  > Only the credit memo is an error in the ledger. The missing invoice and the duplicate are errors in the subledger, corrected there with no ledger entry.
- \$1,900
  > This books the whole difference between the two records as a plug (\$86,500 - \$84,600). Part of the difference comes from errors in the subledger, which the ledger does not share.
- \$2,100
  > This also takes the duplicated invoice out of the ledger (\$1,500 + \$600). The ledger recorded that invoice once, correctly; the duplicate is deleted from the subledger.
- \$2,500
  > This also removes the valid invoice from the ledger to match the subledger (\$1,500 + \$1,000). The ledger is right about that invoice; the customer's subledger account needs it added.

Adjust the general ledger only for errors in the ledger itself, and correct subledger errors in the subledger. The ledger falls by the \$1,500 credit memo, to \$85,000. The subledger rises by the missing \$1,000 invoice and falls by the \$600 duplicate, to \$85,000 as well.

```journal
Dec 31, Year 2
Dr. Sales returns and allowances[cr] 1,500
    Cr. Accounts receivable[a] 1,500
```

```drawing
id: FIG-FAR-00415
# Fix each error in the book that has it
text: A table. Before, General ledger: $86,500; Subledger: $84,600. Credit memo, General ledger: (1,500). Missing invoice, Subledger: 1,000. Invoice entered twice, Subledger: (600). After, General ledger: $85,000; Subledger: $85,000.
table | General ledger | Subledger
- Before | $86,500 | $84,600
- Credit memo | __(1,500)__ |
- Missing invoice | | 1,000
- Invoice entered twice | | (600)
- (total) After | $85,000 | $85,000
```

</MultipleChoice>

## Notes Receivable {/* #notes-receivable */}

<Picture name="signing" />

An **interest-bearing note** is recorded at its face amount, and interest income is accrued over its life. A **non-interest-bearing note**, or one with an unreasonably low stated rate, is recorded at the **present value** of its future cash receipts, discounted at the market rate of interest. The difference between face value and present value is a **discount**, amortized to interest income over the life of the note.

Sloth Security sells merchandise and accepts a \$50,000 note due in two years. The note states no interest, and the market rate is 8%:

$$
\text{Present value} = \frac{\$50{,}000}{1.08^2} \approx \$42{,}867
$$

```journal
Dr. Notes receivable[a] 50,000
    Cr. Sales revenue[r] 42,867
    Cr. Discount on notes receivable[ca] 7,133
```

The \$7,133 discount becomes interest income under the effective interest method: \$3,429 in the first year (\$42,867 × 8%) and \$3,704 in the second (\$46,296 × 8%), which brings the carrying amount to \$50,000 at maturity. Recording the full \$50,000 as revenue would overstate sales and understate interest income. When payment is due within one year of the sale, the revenue recognition standard lets the seller skip this discounting as a practical expedient. Long-term notes receivable are financial assets carried at amortized cost subject to the CECL model; because they are not current trade accounts receivable or contract assets from customer revenue contracts, they are **ineligible** for the 2025 FASB short-term receivable practical expedient and non-PBE subsequent-collections election.

```drawing
id: FIG-FAR-00092
# The note grows to its face amount
text: The carrying amount of Sloth Security's note. It starts at $42,867 at the sale, grows by $3,429 of interest in the first year and $3,704 in the second, and reaches $50,000 at maturity.
slide: far/3.5/grow
bridge h=340 max=51000 min=38000 $
- (start) At the sale | 42867
- Interest, // year 1 | +3429
- Interest, // year 2 | +3704
- (total) At maturity | 50000
small The columns start at $38,000
```

<MultipleChoice id="MCQ-FAR-00191">

On January 1, Year 1, Panda Industries sold merchandise and accepted a \$133,100 non-interest-bearing note due December 31, Year 3. The merchandise has no established cash price, and the market rate of interest for a note of this kind is 10%. The present value of \$1 at 10% for three periods is 0.751315. Panda amortizes the discount using the effective interest method. What amount should Panda report as interest income on the note for Year 2?

- [o] \$11,000
  > The note is recorded at \$100,000 (\$133,100 × 0.751315, rounded). Year 1 interest of \$10,000 raises the carrying amount to \$110,000, and 10% of that is \$11,000.
- \$11,033
  > This spreads the \$33,100 discount evenly over the three years (\$33,100 ÷ 3). The effective interest method applies the market rate to the carrying amount, so interest income grows each year.
- \$12,100
  > This applies 10% to the carrying amount at the end of Year 2 (\$121,000), which gives Year 3's interest. Interest for a year is based on the carrying amount at the start of that year.
- \$13,310
  > This applies 10% to the \$133,100 face amount. The face amount already includes the interest, so the market rate is applied to the note's present value, its carrying amount.

Panda records the note at its present value, \$133,100 × 0.751315 = \$100,000, with a \$33,100 discount (the difference between face value and present value). Interest income each year is 10% of the carrying amount at the start of the year: \$10,000 for Year 1, \$11,000 for Year 2 (on \$110,000), and \$12,100 for Year 3 (on \$121,000), which brings the carrying amount to \$133,100 at maturity.

```drawing
id: FIG-FAR-00416
# Each year's 10% is on a larger amount
text: A running total: Worth on day one, $100,000; Year 1, plus $10,000; Year 2, plus $11,000; Year 3, plus $12,100; due at maturity, $133,100.
bridge h=360 min=80000 $
- (start) Worth on // day one | 100000
- Year 1 | +10000
- Year 2 | +11000
- Year 3 | +12100
- (total) Due at // maturity | 133100
small The columns start at $80,000.
[phone]
table | Amount
- Worth on day one | $100,000
- Year 1 | 10,000
- Year 2 | 11,000
- Year 3 | 12,100
- (total) Due at maturity | $133,100
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00192">

On January 1, Year 2, Panda Industries sold merchandise that cost \$70,000 and accepted a \$100,000, two-year note from the customer. The note bears interest at 2%, payable each December 31, far below the 10% market rate for a note of this kind, and the merchandise has no established cash price. Present value factors at 10% for two periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.826446 |
| Present value of an ordinary annuity of \$1 | 1.735537 |
| Present value of an annuity due of \$1 | 1.909091 |

What amount should Panda report as sales revenue from this sale?

- \$82,645
  > This discounts only the \$100,000 due at maturity (\$100,000 × 0.826446). The customer also pays \$2,000 of interest each year, and the present value of those payments is part of what Panda receives.
- [o] \$86,116
  > The present value of the cash Panda will receive at the market rate: \$100,000 × 0.826446 + \$2,000 × 1.735537.
- \$86,463
  > This uses the annuity due factor for the interest (\$82,645 + \$2,000 × 1.909091). The interest is paid at the end of each year, so the payments are an ordinary annuity.
- \$100,000
  > This records the note at its face amount. A note with an unreasonably low stated rate is recorded at the present value of its cash flows at the market rate.

When a note's stated rate is unreasonably low, the sale is measured at the present value of the note's cash flows, discounted at the market rate: \$100,000 × 0.826446 = \$82,645 for the principal, plus \$2,000 × 1.735537 = \$3,471 for the interest, or \$86,116. The \$13,884 difference from face value is a discount, amortized to interest income over the two years along with the stated interest.

```journal
Jan 1, Year 2
Dr. Notes receivable[a] 100,000
    Cr. Sales revenue[r] 86,116
    Cr. Discount on notes receivable[ca] 13,884
```

```drawing
id: FIG-FAR-00417
# Part of the $100,000 is interest in disguise
text: A bar. The note: $100,000: $86,116 (worth at 10%: sales revenue) and $13,884 (discount: interest). $82,645 for the principal + $3,471 for the interest payments = $86,116.
stack max=100000 The note: $100,000
- green 86116 $86,116 ;; Worth at 10%: sales revenue
- (hatch) 13884 $13,884 ;; Discount: interest
small $82,645 for the principal + $3,471 for the interest payments = $86,116
```

</MultipleChoice>

### Discounting a Note at a Bank {/* #discounting-a-note-at-a-bank */}

<Picture name="note-for-cash" />

A company that needs cash before a note matures can **discount** it, transferring it to a bank in exchange for the maturity value less the bank's charge. Work it in four steps:

1. Compute the **maturity value**: face value plus interest to maturity.
2. Compute the **bank discount**: maturity value × bank discount rate × time remaining to maturity.
3. Compute the **proceeds**: maturity value less the bank discount.
4. Compare the proceeds with the note's carrying amount (face value plus interest accrued to date) to find the gain or loss.

Grizzly Inc. holds a \$20,000, 9%, six-month note dated March 1. On May 1, after accruing two months of interest (\$300), it discounts the note at a bank at 12%, and the transfer qualifies as a sale. The maturity value is \$20,900 (\$20,000 + \$20,000 × 9% × 6/12). The bank discount for the four months remaining is \$836 (\$20,900 × 12% × 4/12), so the proceeds are \$20,064. The carrying amount is \$20,300, so Grizzly records a \$236 loss:

```journal
May 1
Dr. Cash[a] 20,064
Dr. Loss on sale of note receivable[lo] 236
    Cr. Notes receivable[a] 20,000
    Cr. Interest receivable[a] 300
```

Why a loss, when the note still pays interest? In its last four months, the note earns \$600 (\$20,000 × 9% × 4/12), but the bank charges \$836 for them, at a higher rate and on the whole maturity value. Grizzly covers the difference:

```drawing
id: FIG-FAR-00093
# The bank charges more than the note will still earn
text: A timeline from March 1 to September 1. Grizzly Inc. earns $300 of interest in the first two months. It takes the $20,000 note to the bank on May 1, and the bank waits four months for the $20,900. Under it, a bar of the bank's $836 charge: $600 is the interest that the note still earns, and $236 is Grizzly's loss.
slide: far/3.5/bank/2
timeline pad=0 0..6
- 0 w=330 March 1 ;; $20,000 note
- 2 w=330 May 1 ;; To the bank
- 6 w=330 September 1 ;; $20,900 due
- span gray 0..2 Grizzly earns $300
- span green 2..6 The bank waits four months
stack max=836 The bank's charge: $836
- gray 600 $600 ;; Interest the note still earns
- dark 236 $236 ;; Grizzly's loss
```

<Picture name="bank-returns" />

Discounting is a transfer of a receivable, so the sale-or-borrowing test in the next section applies to it. Banks often discount notes **with recourse**: if the maker does not pay at maturity, the company that discounted the note must. When the transfer still qualifies as a sale, the company records its recourse obligation as a liability at fair value, which increases the loss. When it does **not** qualify as a sale (a **secured borrowing**), the note and accrued interest stay on the books, no loss on sale is recorded, and the proceeds are recorded as a borrowing liability:

```journal
May 1 (Failed sale: secured borrowing)
Dr. Cash[a]                                   20,064
    Cr. Liability on discounted note receivable[l] 20,064
```

Over the remaining four months, Grizzly continues accruing the \$600 of interest income on the note while accruing \$836 of interest expense on the liability (\$20,900 maturity value minus \$20,064 proceeds), spreading the same \$236 net cost over the borrowing term.

**Dishonored notes.** If the maker fails to pay a note at maturity, the note is **dishonored**. For an **undiscounted note** held by Grizzly, the full maturity value (face amount plus total interest earned) is reclassified out of Notes receivable into Accounts receivable (and evaluated for expected credit losses under CECL):

```journal
Sep 1 (Undiscounted note dishonored at maturity)
Dr. Accounts receivable[a]        20,900
    Cr. Notes receivable[a]           20,000
    Cr. Interest receivable[a]           300
    Cr. Interest income[r]               600
```

If a **discounted note sold with recourse** is dishonored at maturity and the bank charges Grizzly the \$20,900 maturity value plus a \$50 protest fee (\$20,950 total), Grizzly pays the bank, extinguishes any recourse liability it recorded at sale (say \$200), and records a receivable from the defaulting maker (evaluating any further expected credit loss under CECL):

```journal
Sep 1 (Discounted note with recourse dishonored)
Dr. Accounts receivable[a]        20,950
Dr. Recourse liability[l]            200
    Cr. Cash[a]                       20,950
    Cr. Allowance for credit losses[ca]  200
```

<MultipleChoice id="MCQ-FAR-00193">

On April 1, Year 2, Polar Co. accepted a customer's \$30,000, 8%, nine-month note with all interest due at maturity. On July 1, Year 2, after accruing interest to that date, Polar discounted the note at its bank at 10% with recourse. The transfer qualifies as a sale, and the recourse obligation has a fair value of \$200. What amount should Polar report as a loss on the transfer?

- \$390
  > This is the loss before the recourse obligation (\$30,600 - \$30,210). Polar must record that obligation as a liability at its fair value, which adds \$200 to the loss.
- \$500
  > This computes the bank's discount on the \$30,000 face amount (\$1,500), which gives proceeds of \$30,300 and a loss of \$30,600 - \$30,300 + \$200. The bank discounts what it will collect at maturity, the \$31,800 maturity value, so the discount is \$1,590.
- [o] \$590
  > The proceeds are \$30,210 (\$31,800 maturity value less a \$1,590 discount). Net of the \$200 recourse liability, Polar receives \$30,010 for a note carried at \$30,600.
- \$1,790
  > This adds the \$200 recourse liability to the bank's whole \$1,590 discount (\$1,590 + \$200). The maturity value includes \$1,200 of interest for the six months after the transfer, which offsets most of the discount.

The maturity value is \$30,000 + \$30,000 × 8% × 9/12 = \$31,800. The bank's discount for the six months remaining is \$31,800 × 10% × 6/12 = \$1,590, so the proceeds are \$30,210. The carrying amount is the face amount plus three months of accrued interest, \$30,600. The loss is \$30,600 - (\$30,210 - \$200) = \$590.

```journal
Jul 1, Year 2
Dr. Cash[a] 30,210
Dr. Loss on sale of note receivable[lo] 590
    Cr. Notes receivable[a] 30,000
    Cr. Interest receivable[a] 600
    Cr. Recourse liability[l] 200
```

```drawing
id: FIG-FAR-00418
# The bank takes its 10% on the maturity value
text: A timeline. April 1: Note for $30,000. July 1: Sold to the bank for $30,210. Maturity: Pays $31,800. A period: Polar earns $600. A period: The bank earns $1,590. Loss: $30,600 on the books - ($30,210 - $200 for recourse) = $590.
timeline 0..9
- 0 April 1 ;; Note for $30,000
- 3 July 1 ;; Sold to the bank for $30,210
- 9 Maturity ;; Pays $31,800
- span gray 0..3 Polar earns $600
- span green 3..9 The bank earns $1,590
small Loss: $30,600 on the books - ($30,210 - $200 for recourse) = $590.
```

</MultipleChoice>

### Using the Cash Price to Value a Note {/* #using-the-cash-price-to-value-a-note */}

When a note received in a sale states no interest or an unreasonably low rate, the seller has to split the note into a sale and a loan. Discounting at the market rate is one way to do it, used when the goods have no established cash price. When they do have one, the cash selling price is the better evidence: it is what the customer would have paid without financing, so it is the revenue, and everything the note adds above it is interest. (The general rule for a note exchanged for goods or services is to use the fair value of the goods or the market value of the note, whichever is more clearly determinable.) The rate that discounts the note's payments to the cash price, its **implicit rate**, then drives interest income under the effective interest method.

```drawing
id: FIG-FAR-00094
# Which amount is the sale?
text: Three questions about a note from a sale. Is its rate below the market rate? If not, the sale is the face amount. Is it due more than a year after the sale? If not, the face amount is allowed. Is the goods' cash price unknown? If the goods have an established one, that is the sale. If all three answers are yes, the sale is the note's present value.
slide: far/3.5/price/4
fork
- Is the rate below the market rate? | No > Face amount
- Is it due more than a year after the sale? | No > Face amount is allowed
- Is the cash price unknown? | No > The cash price
- (end) Present value
```

<Picture name="loan" />

On the balance sheet, the unamortized discount is a direct deduction from the face amount of the note, not a separate liability or deferred credit, so the note appears at its carrying amount.

Polar Co. sells a machine from its inventory that it regularly sells for \$50,000 cash and accepts a \$60,500 non-interest-bearing note due in two years. It records sales revenue of \$50,000, not \$60,500:

```journal
Dr. Notes receivable[a] 60,500
    Cr. Sales revenue[r] 50,000
    Cr. Discount on notes receivable[ca] 10,500
```

The implicit rate is 10%, because \$50,000 × 1.10 × 1.10 = \$60,500. Interest income is \$5,000 in the first year and \$5,500 in the second. After the first year, Polar reports the note at \$60,500 less a \$5,500 unamortized discount, or \$55,000.

<MultipleChoice id="MCQ-FAR-00194">

On July 1, Year 2, Bear Co. sold a machine from its inventory and accepted a \$145,200 non-interest-bearing note due June 30, Year 4. The machine cost Bear \$90,000. Bear's list price for the machine is \$130,000, but it regularly sells the machine for \$120,000 in cash. What amount should Bear report as sales revenue from this sale in Year 2?

- [o] \$120,000
  > The established cash selling price is the clearest evidence of what the machine sold for. The other \$25,200 of the note is interest, earned over the two years.
- \$126,000
  > This adds the \$6,000 of interest earned from July 1 to December 31, Year 2 (10% of \$120,000 for half a year). That amount is income for Year 2, but it is interest income, not sales revenue.
- \$130,000
  > This uses the list price. Bear regularly sells the machine for \$120,000 in cash, so that is its cash selling price; the list price is not what customers pay.
- \$145,200
  > This records the note's face amount as revenue. The note includes two years of interest, which is recognized as interest income, not as part of the sale.

The note states no interest, so Bear splits it into a sale and a loan. The machine has an established cash selling price of \$120,000, which is the revenue, and the \$90,000 cost goes to cost of goods sold. The \$25,200 discount is interest at the implicit rate of 10% (\$120,000 × 1.10 × 1.10 = \$145,200), recognized over the two years, \$6,000 of it in Year 2.

```drawing
id: FIG-FAR-00419
# The cash price splits the note in two
text: Bars to compare. The note: $145,200: $120,000 (cash price: sales revenue) and $25,200 (interest, over two years). List price, not what Bear usually gets: $130,000.
stack max=145200 The note: $145,200
- green 120000 $120,000 ;; Cash price: sales revenue
- (hatch) 25200 $25,200 ;; Interest, over two years
stack max=145200 List price, not what Bear usually gets
- gray 130000 $130,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00195">

On January 1, Year 1, Grizzly Inc. completed a consulting engagement for a client and accepted a \$66,550 non-interest-bearing note due December 31, Year 3. Grizzly's established cash price for the engagement is \$50,000, and the rate that discounts the note to that price is 10%. Grizzly uses the effective interest method. What amount should Grizzly report for the note, net of the unamortized discount, in its December 31, Year 2, balance sheet?

- \$55,000
  > This is the carrying amount after one year. By December 31, Year 2, Grizzly has recognized two years of interest, \$5,000 and \$5,500.
- [o] \$60,500
  > The \$50,000 cash price plus interest of \$5,000 for Year 1 and \$5,500 for Year 2; that is, the \$66,550 face amount less the \$6,050 of discount still unamortized.
- \$61,033
  > This amortizes the \$16,550 discount on a straight-line basis, \$5,517 a year. The effective interest method applies 10% to the carrying amount, so less interest is recognized in the early years.
- \$66,550
  > This reports the note at its face amount, with the unamortized discount shown elsewhere, such as a deferred credit. The discount is a direct deduction from the face amount of the note.

Grizzly records the note at the \$50,000 cash price, with a \$16,550 discount. Interest at 10% of the carrying amount is \$5,000 for Year 1, which brings the carrying amount to \$55,000, and \$5,500 for Year 2, which brings it to \$60,500. On the balance sheet, the \$6,050 of discount still unamortized is deducted from the \$66,550 face amount, so the note is reported at \$60,500.

```drawing
id: FIG-FAR-00420
# Two years of interest are in, and one is still to come
text: A running total: Cash price, $50,000; Year 1, plus $5,000; Year 2, plus $5,500; end of Year 2, $60,500; Year 3, plus $6,050; due, $66,550.
bridge h=360 min=40000 $
- (start) Cash price | 50000
- Year 1 | +5000
- Year 2 | +5500
- (total) End of // Year 2 | 60500
- Year 3 | +6050
- (total) Due | 66550
small The columns start at $40,000.
[phone]
table | Amount
- Cash price | $50,000
- Year 1 | 5,000
- Year 2 | 5,500
- (total) End of Year 2 | $60,500
- Year 3 | 6,050
- (total) Due | $66,550
```

</MultipleChoice>

## Transfers of Receivables {/* #transfers-of-receivables */}

Companies also raise cash from receivables before customers pay. The accounting question is always the same: did the company **sell** the receivables, or did it **borrow** using them as collateral?

Under U.S. GAAP for transfers of financial assets, a transfer is a **sale** only if the transferor gives up control. All three conditions must be met: the receivables are legally isolated from the transferor (beyond the reach of its creditors, even in bankruptcy), the transferee has the right to pledge or exchange them, and the transferor does not keep effective control (for example, through an agreement to repurchase them). If any condition fails, the transfer is a **secured borrowing**: the receivables stay on the balance sheet, and the cash received is recorded as a liability.

```drawing
id: FIG-FAR-00095
# Three yeses make it a sale
text: Three questions, in order. Are the receivables out of reach of the seller's creditors? Can the buyer pledge or exchange them? Has the seller given up effective control? A no to any of them makes the transfer a secured borrowing. Three yeses make it a sale.
slide: far/3.6/test/2
stairs
- Out of reach // of creditors? | No > Secured borrowing
- Can the buyer // pledge or resell them? | No > Secured borrowing
- Has the seller // given up control? | No > Secured borrowing
- (end) Sale
```

<RealExample logos="t-mobile, verizon" title="Receivables sold, and receivables borrowed against">

<Picture name="phone-bills" />

Two phone companies show the difference on a balance sheet.

T-Mobile sells some of its customers' monthly bills and phone installments to outside companies that it does not control. At the end of 2025, about \$1.65 billion of those receivables were off its balance sheet, and its losses on these sales for the year were \$58 million ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1283699/000128369926000010/R15.htm)).

Verizon moves receivables like these into separate companies that borrow against them. It still controls those companies, so everything stays on its own balance sheet: about \$30 billion of receivables and about \$27 billion of debt ([Form 10-K for 2025](https://www.verizon.com/about/sites/default/files/2025-Annual-Report-on-Form-10k.pdf)).

</RealExample>

Two common borrowing arrangements are the simplest.

In a **pledge**, the company uses its receivables in general as collateral for a loan. It records only the loan and discloses the pledge in the notes, leaving Accounts receivable untouched. If Polar Co. borrows \$30,000 on a bank note secured by a general pledge of \$50,000 of receivables:

```journal
Pledging receivables
Dr. Cash[a]                      30,000
    Cr. Notes payable[l]             30,000
```

In an **assignment**, specific receivables are assigned to a lender as collateral. The company reclassifies the assigned receivables to a separate account, records the loan, and discloses the arrangement. Panda Industries assigns \$50,000 of specific receivables to its bank as collateral for a \$40,000 loan, and the bank keeps a 1% (\$400) finance fee from the proceeds. A fee paid to the lender is a discount on the note, reported as a direct reduction of the note payable and amortized to interest expense over the loan's term:

```journal
Reclassify assigned receivables
Dr. Accounts receivable assigned[a] 50,000
    Cr. Accounts receivable[a]          50,000
```

```journal
Record the borrowing
Dr. Cash[a]                         39,600
Dr. Discount on notes payable[cl]      400
    Cr. Notes payable[l]                40,000
```

As customers pay the assigned accounts, Panda reduces `Accounts receivable assigned` and remits cash plus interest to the bank. If customers pay \$22,000 and Panda remits \$22,000 of principal plus \$300 of interest to the bank:

```journal
Collection on assigned accounts
Dr. Cash[a]                         22,000
    Cr. Accounts receivable assigned[a] 22,000
```

```journal
Remittance to lender
Dr. Notes payable[l]                22,000
Dr. Interest expense[x]                300
    Cr. Cash[a]                         22,300
```

<Picture name="factor-buys" />

In **factoring**, the company transfers receivables to a finance company (the factor). In a factoring **without recourse**, the factor bears the credit risk. In a factoring **with recourse**, the seller must reimburse the factor for accounts that prove uncollectible. A transfer with recourse can still be a sale if all three control conditions are met. The seller then records the recourse obligation as a liability at fair value, which increases the loss on the sale.

Bear Co. factors \$120,000 of receivables without recourse (assuming no existing allowance on those accounts). The factor charges a 2% fee (\$2,400) and holds back 5% (\$6,000) to cover returns and allowances, which it will pay Bear once the accounts are settled:

```journal
Factoring without recourse (sale)
Dr. Cash[a]                         111,600
Dr. Due from factor[a]                6,000
Dr. Loss on sale of receivables[lo]   2,400
    Cr. Accounts receivable[a]          120,000
```

Two amounts keep the cash below \$120,000, but only the fee is a loss. The holdback is still Bear's money:

```drawing
id: FIG-FAR-00096
# Where the $120,000 goes
text: From $120,000 of receivables, the factor keeps a 2% fee of $2,400, which is Bear Co.'s loss, and holds back 5%, or $6,000, which it will pay later. Bear gets $111,600 in cash today.
slide: far/3.6/factor/2
bridge h=380 max=121000 min=104000 $
- (start) Receivables | 120000
- Fee: // a loss | -2400
- Held back: // due from factor | -6000
- (total) Cash today | 111600
small The columns start at $104,000
[phone]
bridge h=380 max=121000 min=104000 $
- (start) Sold | 120000
- Fee | -2400
- Held // back | -6000
- (total) Cash // today | 111600
small The columns start at $104,000
```

Four variations come up regularly on the exam.

**With recourse (sale).** If the transfer still meets all three sale conditions and Bear's recourse obligation has a fair value of \$1,500, Bear also credits Recourse liability for \$1,500, raising Loss on sale of receivables to \$3,900.

**Existing allowance for credit losses.** If the \$120,000 of factored receivables already carried a \$1,000 Allowance for credit losses (carrying amount \$119,000), Bear derecognizes the allowance alongside the receivables, which lowers the loss on sale from \$2,400 to \$1,400:

```journal
Sale of receivables with existing allowance
Dr. Cash[a]                         111,600
Dr. Due from factor[a]                6,000
Dr. Allowance for credit losses[ca]   1,000
Dr. Loss on sale of receivables[lo]   1,400
    Cr. Accounts receivable[a]          120,000
```

**Settling the holdback.** Once the factored accounts settle, the factor deducts any actual customer returns and allowances from the holdback and pays Bear the rest. If customers return \$1,800 of goods, the factor pays Bear \$4,200 (if Bear had already accrued a refund liability for those returns, it debits Refund liability instead of Sales returns and allowances):

```journal
Settlement of factor holdback
Dr. Cash[a]                           4,200
Dr. Sales returns and allowances[cr]  1,800
    Cr. Due from factor[a]                6,000
```

**Failed sale (secured borrowing).** If the transfer fails any of the three sale conditions (for example, Bear is obligated to repurchase the receivables), Bear keeps the receivables on its balance sheet, records no loss on sale, and recognizes a secured borrowing liability for the cash received (amortizing the \$2,400 financing cost to interest expense over the borrowing term, just like a discount on a note payable):

```journal
Failed sale (secured borrowing, net presentation)
Dr. Cash[a]                         111,600
    Cr. Secured borrowing[l]            111,600
```

:::tip[Sale or borrowing?]

When an exam question describes a receivables transfer, decide first whether the seller gave up control. A sale removes the receivables and produces a gain or loss. A secured borrowing leaves the receivables on the books and adds a liability, with the lender's charges recognized as interest expense over the term of the borrowing.

:::

<MultipleChoice id="MCQ-FAR-00196">

Bear Co. transfers \$200,000 of trade receivables to a finance company for cash. The receivables are legally isolated from Bear and its creditors. In which of the following cases should Bear account for the transfer as a secured borrowing rather than a sale?

- The finance company takes the credit risk and may resell the receivables
  > A transfer without recourse in which the transferee can pledge or exchange the receivables is the clearest case of a sale: Bear has given up control.
- [o] Bear is both entitled and obligated to buy the receivables back before maturity
  > An agreement that both entitles and obligates Bear to repurchase the receivables before they mature means Bear keeps effective control, so the transfer fails the sale conditions.
- Bear guarantees collection of the receivables, and all three control conditions are met
  > Recourse alone does not make a transfer a borrowing. When the control conditions are met, the transfer is a sale, and Bear records the recourse obligation as a liability, which increases the loss.
- The finance company holds back 5% of the price to cover sales returns
  > A holdback for returns and allowances is common in a sale, and Bear records it as a receivable from the factor. It does not affect whether control has passed.

Under U.S. GAAP, a transfer is a sale only if the receivables are legally isolated from the transferor, the transferee can pledge or exchange them, and the transferor does not keep effective control. A repurchase agreement keeps effective control with Bear, so Bear leaves the receivables on its balance sheet, records the cash received as a liability, and treats the finance company's charges as interest.

```drawing
id: FIG-FAR-00421
# Has Bear let go of the receivables?
text: A table. Buyer may resell them, Control: Passes; Treated as: Sale. Bear guarantees collection, Control: Passes; Treated as: Sale, with a liability. Buyer holds back 5%, Control: Passes; Treated as: Sale. Bear must buy them back, Control: Stays with Bear; Treated as: Borrowing.
table The deal | Control | Treated as
- Buyer may resell them | Passes | Sale
- Bear guarantees collection | Passes | Sale, with a liability
- Buyer holds back 5% | Passes | Sale
- Bear must buy them back | __Stays with Bear__ | __Borrowing__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00197">

On October 1, Year 2, Grizzly Inc. factored \$80,000 of trade receivables with recourse. The factor charged a 3% fee and held back 10% of the receivables to cover sales returns and allowances, which it will pay Grizzly once the accounts are settled. The transfer meets all three conditions for a sale, and Grizzly's recourse obligation has a fair value of \$1,000. What amount should Grizzly report as a loss on the sale of the receivables?

- \$0
  > This treats the transfer as a secured borrowing because Grizzly gave recourse, with the fee recorded as interest. Recourse alone does not make a transfer a borrowing, and this one meets the sale conditions.
- \$2,400
  > This is the factor's fee alone. Grizzly must also record its recourse obligation as a liability at fair value, which adds \$1,000 to the loss.
- [o] \$3,400
  > The \$2,400 fee (3% of \$80,000) plus the \$1,000 recourse liability. The \$8,000 holdback is an amount due from the factor, not a cost.
- \$11,400
  > This treats the \$8,000 holdback as part of the loss (\$2,400 + \$8,000 + \$1,000). The factor will pay it once the accounts are settled, so Grizzly records it as a receivable from the factor.

The transfer is a sale, so Grizzly removes the receivables and records what it received: \$69,600 of cash (\$80,000 less the \$2,400 fee and the \$8,000 holdback) and an \$8,000 receivable from the factor, less a \$1,000 recourse liability, for a net \$76,600 (\$69,600 + \$8,000 - \$1,000). The \$3,400 shortfall from the \$80,000 of receivables given up is the loss.

```journal
Oct 1, Year 2
Dr. Cash[a] 69,600
Dr. Due from factor[a] 8,000
Dr. Loss on sale of receivables[lo] 3,400
    Cr. Accounts receivable[a] 80,000
    Cr. Recourse liability[l] 1,000
```

```drawing
id: FIG-FAR-00422
# The loss is what Grizzly did not get back
text: A running total: Cash, $69,600; held back by the factor, plus $8,000; recourse liability, minus $1,000; received, net, $76,600; loss, plus $3,400; given up, $80,000.
bridge h=360 min=60000 $
- (start) Cash | 69600
- Held back // by the factor | +8000
- Recourse // liability | -1000
- (total) Received, // net | 76600
- Loss | +3400
- (total) Given up | 80000
small The columns start at $60,000.
[phone]
table | Amount
- Cash | $69,600
- Held back by the factor | 8,000
- Recourse liability | (1,000)
- (total) Received, net | $76,600
- Loss | 3,400
- (total) Given up | $80,000
```

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00198">

At December 31, Year 2, Panda Industries' records showed the following:

| Item | Amount |
|---|---:|
| Checking account, balance per bank statement | \$54,000 |
| Deposits in transit | 6,000 |
| Outstanding checks | 9,500 |
| Petty cash fund, replenished December 31 | 500 |
| Treasury bill bought December 1, Year 2, maturing February 28, Year 3 | 25,000 |
| Certificate of deposit bought November 1, Year 2, maturing April 30, Year 3 | 30,000 |

Panda's bank reconciliation has no other reconciling items, and its policy treats every investment that qualifies as a cash equivalent. What amount should Panda report as cash and cash equivalents in its December 31, Year 2, balance sheet?

- [o] \$76,000
  > The adjusted checking balance of \$50,500 (\$54,000 + \$6,000 - \$9,500), the \$500 of petty cash, and the \$25,000 Treasury bill, which Panda bought with less than three months to maturity.
- \$79,500
  > This uses the \$54,000 balance per bank (\$54,000 + \$500 + \$25,000). The bank has not yet recorded the deposits in transit or paid the outstanding checks, so the balance sheet reports the adjusted balance, \$50,500.
- \$85,500
  > This adds the deposits in transit but does not subtract the outstanding checks (\$54,000 + \$6,000 + \$500 + \$25,000). Panda recorded those checks when it wrote them, so its true balance is already lower, even though the bank has not paid them yet.
- \$106,000
  > This includes the certificate of deposit, which Panda bought with six months to maturity (\$76,000 + \$30,000). It is a short-term investment, not a cash equivalent, even though only four months remain at year-end.

Cash on the balance sheet is the adjusted balance from the bank reconciliation: \$54,000 + \$6,000 - \$9,500 = \$50,500. Cash equivalents are investments with an original maturity of three months or less when acquired, so the Treasury bill qualifies and the certificate of deposit does not. \$50,500 + \$500 + \$25,000 = \$76,000.

```drawing
id: FIG-FAR-00423
# From the bank's balance to what Panda reports
text: A running total: Bank statement, $54,000; deposits in transit, plus $6,000; checks outstanding, minus $9,500; petty cash, plus $500; Treasury bill, plus $25,000; reported, $76,000. The six-month certificate is left out.
bridge h=360 min=40000 $
- (start) Bank // statement | 54000
- Deposits // in transit | +6000
- Checks // outstanding | -9500
- Petty cash | +500
- Treasury // bill | +25000
- (total) Reported | 76000
small The columns start at $40,000. The six-month certificate is left out.
[phone]
table | Amount
- Bank statement | $54,000
- Deposits in transit | 6,000
- Checks outstanding | (9,500)
- Petty cash | 500
- Treasury bill | 25,000
- (total) Reported | $76,000
small The six-month certificate is left out.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00199">

At December 31, Year 2, Grizzly Inc. had the following bank accounts:

| Account | Balance |
|---|---:|
| First Bank, general checking | \$42,000 |
| First Bank, payroll account (overdrawn) | (7,000) |
| Second Bank, checking (overdrawn) | (3,000) |
| Third Bank, savings | 15,000 |

Grizzly has no other bank accounts, and it offsets overdrafts wherever GAAP permits. What amounts should Grizzly report as cash and as a current liability for bank overdrafts in its December 31, Year 2, balance sheet, respectively?

- \$47,000; \$0
  > This nets both overdrafts against the positive balances (\$42,000 - \$7,000 - \$3,000 + \$15,000). An overdraft may be offset only against an account at the same bank, and Grizzly has no positive balance at Second Bank.
- [o] \$50,000; \$3,000
  > The First Bank payroll overdraft is offset against the First Bank checking account (\$42,000 - \$7,000), and the Third Bank savings is added. The Second Bank overdraft has nothing at its own bank to offset, so it is a current liability.
- \$54,000; \$7,000
  > This offsets the wrong overdraft (\$42,000 - \$3,000 + \$15,000 = \$54,000). The \$3,000 at Second Bank cannot be netted against accounts at other banks, while the \$7,000 at First Bank can be offset against Grizzly's other First Bank account.
- \$57,000; \$10,000
  > This offsets nothing (\$42,000 + \$15,000 = \$57,000, and \$7,000 + \$3,000 = \$10,000 of overdrafts). Grizzly offsets wherever GAAP permits, and GAAP permits the First Bank overdraft to be offset against the positive balance at the same bank.

A negative balance may be offset against a positive balance at the same bank, but not against an account at a different bank. Cash is \$42,000 - \$7,000 + \$15,000 = \$50,000, and the \$3,000 Second Bank overdraft is a current liability.

```drawing
id: FIG-FAR-00424
# An overdraft offsets only cash at the same bank
text: A table. First Bank: $42,000 - $7,000, Cash: $35,000. Second Bank, Overdraft: $3,000. Third Bank, Cash: 15,000. Reported, Cash: $50,000; Overdraft: $3,000.
table | Cash | Overdraft
- First Bank: $42,000 - $7,000 | $35,000 |
- Second Bank | | $3,000
- Third Bank | 15,000 |
- (total) Reported | $50,000 | $3,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00200">

Bear Co.'s adjusted cash balance at December 31, Year 2, was \$38,600. Its bank reconciliation at that date listed deposits in transit of \$4,200, outstanding checks of \$7,100, and a \$350 check written by another bank customer that the bank charged to Bear's account in error. What balance did Bear's December 31, Year 2, bank statement show?

- \$35,350
  > This works back with the deposits in transit and outstanding checks on the wrong sides (\$38,600 + \$4,200 - \$7,100 - \$350). The bank has not yet recorded Bear's deposits or paid its checks, so in reaching the adjusted balance, deposits in transit are added to the bank's figure and outstanding checks subtracted; working back reverses that.
- [o] \$41,150
  > Working back from the adjusted balance: \$38,600 - \$4,200 + \$7,100 - \$350.
- \$41,500
  > This leaves out the bank error (\$38,600 - \$4,200 + \$7,100). The bank's balance is \$350 too low because of the wrong charge, so the reconciliation adds \$350 to it.
- \$41,850
  > This treats the bank error as a deduction from the bank's balance, so working back adds it (\$41,500 + \$350). The bank charged Bear for another customer's check, so its balance is too low, and the \$350 is added back.

On the bank side, the adjusted balance equals the balance per bank, plus deposits in transit, less outstanding checks, plus the \$350 the bank charged in error. So the balance per bank is \$38,600 - \$4,200 + \$7,100 - \$350 = \$41,150. As a check, \$41,150 + \$4,200 - \$7,100 + \$350 = \$38,600.

```drawing
id: FIG-FAR-00425
# Going back to the bank's balance turns each sign around
text: A running total: Adjusted balance, $38,600; deposits in transit, minus $4,200; checks outstanding, plus $7,100; the bank's error, minus $350; bank statement, $41,150.
bridge h=360 min=30000 $
- (start) Adjusted // balance | 38600
- Deposits // in transit | -4200
- Checks // outstanding | +7100
- The bank's // error | -350
- (total) Bank // statement | 41150
small The columns start at $30,000.
[phone]
table | Amount
- Adjusted balance | $38,600
- Deposits in transit | (4,200)
- Checks outstanding | 7,100
- The bank's error | (350)
- (total) Bank statement | $41,150
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00201">

Kodiak Corp.'s allowance for credit losses had a credit balance of \$18,000 at January 1, Year 2, and \$22,000 at December 31, Year 2. Kodiak recorded credit loss expense of \$30,000 for Year 2 and recovered \$3,000 of accounts written off in earlier years. Gross accounts receivable rose from \$400,000 to \$450,000 during the year. What amount of accounts receivable did Kodiak write off in Year 2?

- \$23,000
  > This subtracts the recoveries (\$18,000 + \$30,000 - \$3,000 - \$22,000). Reinstating a recovered account credits the allowance, so recoveries are an addition in the rollforward, alongside credit loss expense.
- \$26,000
  > This leaves out the \$3,000 of recoveries, which raised the allowance during the year (\$18,000 + \$30,000 - \$22,000).
- [o] \$29,000
  > The beginning balance of \$18,000, plus \$30,000 of expense and \$3,000 of recoveries, less the \$22,000 ending balance.
- \$30,000
  > This assumes write-offs equal credit loss expense, as they would under the direct write-off method. Under the allowance method, expense is the amount that brings the allowance to its required balance, and write-offs are a separate line.

The allowance rollforward is beginning balance + credit loss expense + recoveries - write-offs = ending balance. Solving, \$18,000 + \$30,000 + \$3,000 - write-offs = \$22,000, so write-offs are \$29,000. The change in gross receivables is not needed.

```drawing
id: FIG-FAR-00426
# Three amounts are known, so the fourth follows
text: A running total: January 1, $18,000; expense, plus $30,000; recovered, plus $3,000; written off, minus $29,000; December 31, $22,000.
bridge h=360 $
- (start) January 1 | 18000
- Expense | +30000
- Recovered | +3000
- Written off | -29000
- (total) December 31 | 22000
[phone]
table | Amount
- January 1 | $18,000
- Expense | 30,000
- Recovered | 3,000
- Written off | (29,000)
- (total) December 31 | $22,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00202">

On January 1, Year 2, Polar Co. sold land for a \$100,000 non-interest-bearing note due December 31, Year 4. The land had no established cash price, and the market rate of interest for such a note is 8%. Polar uses the effective interest method. Present value factors at 8% are:

| Periods | Present value of \$1 |
|---|---:|
| 1 | 0.925926 |
| 2 | 0.857339 |
| 3 | 0.793832 |

What amount should Polar report as notes receivable in current assets in its December 31, Year 3, balance sheet?

- \$0
  > This leaves the note in noncurrent assets, where it was reported a year earlier. A nontrade receivable is classified by when it will be collected, and at December 31, Year 3, this note is due within a year.
- \$85,734
  > This is the carrying amount at December 31, Year 2. By December 31, Year 3, Polar has recognized a second year of interest, which raises the carrying amount to \$92,593.
- [o] \$92,593
  > The note is recorded at \$79,383 (\$100,000 × 0.793832) and grows by 8% a year to \$92,593, the present value of \$100,000 due in one year. It is due within a year, so it is current.
- \$100,000
  > This reports the note at its face amount. The \$7,407 of discount not yet amortized is deducted from the face amount, so the note is reported at its carrying amount.

The note states no interest and the land has no established cash price, so Polar records the note at its present value at the market rate: \$100,000 × 0.793832 = \$79,383. Interest of 8% on the carrying amount raises it to \$85,734 at the end of Year 2 and \$92,593 at the end of Year 3, which equals \$100,000 × 0.925926. At December 31, Year 3, the note is due within a year, so it is a current nontrade receivable.

```drawing
id: FIG-FAR-00427
# With a year to go, the note is current
text: A timeline. January 1, Year 2: $79,383. December 31, Year 2: $85,734. December 31, Year 3: $92,593. December 31, Year 4: $100,000. A period: Noncurrent. A period: Current. The note grows by 8% a year.
timeline 0..3
- 0 January 1, Year 2 ;; $79,383
- 1 December 31, Year 2 ;; $85,734
- 2 December 31, Year 3 ;; $92,593
- 3 December 31, Year 4 ;; $100,000
- span gray 0..2 Noncurrent
- span green 2..3 Current
small The note grows by 8% a year.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00996">

On November 1, Year 2, Panda Industries assigned \$70,000 of accounts receivable, which it continues to collect, as collateral for a \$50,000 bank loan with interest paid monthly. By December 31, Year 2, it had collected \$30,000 of them and paid \$25,000 of that cash on the loan's principal. What amounts should Panda report as accounts receivable assigned and note payable in its December 31, Year 2, balance sheet, respectively?

- \$0; \$0
  > This treats the assignment as a sale of the receivables. An assignment uses specific receivables as collateral for a loan, so Panda keeps the receivables and owes the bank.
- [o] \$40,000; \$25,000
  > The \$30,000 collected comes out of Accounts receivable assigned (\$70,000 - \$30,000), and the \$25,000 paid to the bank comes off the note (\$50,000 - \$25,000).
- \$40,000; \$50,000
  > This reduces the receivables for the collections but leaves the note at the amount borrowed. The \$25,000 Panda paid the bank repaid part of the loan.
- \$70,000; \$25,000
  > This leaves the assigned receivables at the amount assigned. Customers paid \$30,000 of them, and collections reduce Accounts receivable assigned as they would any receivable.

An assignment is a secured borrowing. Panda records the loan and moves the assigned receivables to a separate account:

```journal
Nov 1, Year 2
Dr. Cash[a] 50,000
    Cr. Notes payable[l] 50,000
```

```journal
Nov 1, Year 2
Dr. Accounts receivable assigned[a] 70,000
    Cr. Accounts receivable[a] 70,000
```

Collections on the assigned accounts reduce that account, and the cash paid to the bank reduces the note:

```journal
Nov to Dec, Year 2
Dr. Cash[a] 30,000
    Cr. Accounts receivable assigned[a] 30,000
```

```journal
Nov to Dec, Year 2
Dr. Notes payable[l] 25,000
    Cr. Cash[a] 25,000
```

At December 31, Year 2, Panda reports accounts receivable assigned of \$70,000 - \$30,000 = \$40,000 and a note payable of \$50,000 - \$25,000 = \$25,000, and discloses the assignment. The \$5,000 of collections Panda kept is its own cash, and the monthly interest is expense as it accrues.

```drawing
id: FIG-FAR-00428
# The receivables and the loan shrink separately
text: Bars to compare. Receivables assigned: $70,000: $40,000 (still owed by customers) and $30,000 (collected). Note payable: $50,000: $25,000 (still owed to the bank) and $25,000 (paid).
stack max=70000 Receivables assigned: $70,000
- green 40000 $40,000 ;; Still owed by customers
- (hatch) 30000 $30,000 ;; Collected
stack max=70000 Note payable: $50,000
- green 25000 $25,000 ;; Still owed to the bank
- (hatch) 25000 $25,000 ;; Paid
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00204">

On December 1, Year 2, Grizzly Inc. transferred \$80,000 of trade receivables to a finance company for \$72,000 and is both entitled and obligated to repurchase them before they mature. At December 31, Year 2, its customers owed \$300,000, including the \$80,000, and its aging of the \$300,000 called for a \$9,000 allowance for credit losses. What total amount of trade receivables, net of the allowance, should Grizzly report at that date?

- \$211,000
  > This removes the transferred receivables as if Grizzly had sold them (\$300,000 - \$80,000 - \$9,000). Its agreement to repurchase them keeps effective control with Grizzly, so the transfer is a secured borrowing and the receivables stay on its balance sheet.
- \$219,000
  > This nets the \$72,000 owed to the finance company against the receivables (\$291,000 - \$72,000). The cash received is a liability, reported separately; the receivables are collateral for it.
- \$283,000
  > This also writes the transferred receivables down by the \$8,000 difference between their face amount and the cash received, as if Grizzly had sold them at a loss (\$291,000 - \$8,000). In a secured borrowing, that difference is the finance company's charge, recognized as interest, not a loss on the receivables.
- [o] \$291,000
  > All \$300,000 of receivables, including the transferred ones, less the \$9,000 allowance. The \$72,000 received is a liability.

A transfer is a sale only if the transferor gives up control. An agreement that both entitles and obligates Grizzly to repurchase the receivables keeps effective control with Grizzly, so it accounts for a secured borrowing: the receivables stay on its books, still measured at amortized cost less the allowance for credit losses, and the \$72,000 received is a liability. Net trade receivables are \$300,000 - \$9,000 = \$291,000, and Grizzly discloses that \$80,000 of them serve as collateral.

```drawing
id: FIG-FAR-00429
# The $80,000 never left Grizzly's books
text: A bar. Receivables: $300,000: $220,000 (kept) and $80,000 (transferred, but still Grizzly's). $300,000 - $9,000 allowance = $291,000. The $72,000 received is a liability.
stack max=300000 Receivables: $300,000
- gray 220000 $220,000 ;; Kept
- green 80000 $80,000 ;; Transferred, but still Grizzly's
small $300,000 - $9,000 allowance = $291,000. The $72,000 received is a liability.
```

</MultipleChoice>
