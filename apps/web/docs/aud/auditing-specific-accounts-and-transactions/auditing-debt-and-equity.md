---
uid: aud-auditing-debt-and-equity
description: "Auditing debt, covenants, equity, and payroll: the key assertions, controls, and audit procedures. Free AUD chapter with practice questions."
---

# Auditing Debt and Equity

<Picture name="reads-loan" />

Debt and equity transactions are usually few in number but large in amount, and almost all of them are governed by documents: loan agreements, bond indentures, the articles of incorporation, and board resolutions. That makes this part of the audit document-heavy and well suited to confirmation and recalculation. The bigger risks are an unrecorded borrowing, a covenant violation that changes how debt must be classified, and an equity transaction that was never authorized. This chapter covers debt, then equity, and ends with the payroll cycle, which is audited with similar tools.

---

## Debt {/* #debt */}

### Confirmation and Documents {/* #confirmation-and-documents */}

The auditor confirms debt directly with lenders, bond trustees, and other creditors, asking for the principal outstanding, interest rate, maturity dates, collateral, and any unused lines of credit. Requests go to every lender the client did business with during the year, including those with no recorded balance, because a confirmation from a lender the client "forgot" is one of the few ways to find an **unrecorded borrowing**. The bank confirmation used for cash also reports direct loans.

<RealExample logos="americanas" title="Debt that the banks knew about">

<Picture name="supplier-paid" />

A lender knows what it is owed, even when the borrower's books do not show it. In 2023, Americanas, one of Brazil's best-known chains of stores, said that its books had been falsified for years. By its own account, banks had paid its suppliers, and it owed the banks the money, with interest, but had not shown that as debt. In its [restated statements](https://api.mziq.com/mzfilemanager/v2/d/347dba24-05d2-479e-a775-2ea8677c50f2/a0a24676-9552-a96e-80b1-b5c6a7a90e46?origin=1), prepared under international accounting standards, debt at the end of 2021 went from 12.0 billion reais to 27.6 billion.

```drawing
id: FIG-AUD-00291
# Americanas' restatement more than doubled its 2021 debt
text: One bar of the debt that Americanas had at the end of 2021, by its own restated statements, in billions of Brazilian reais. It first reported 12.0 billion, and the corrections added 15.6 billion, for 27.6 billion in all.
slide: aud/11.2/banks/4
stack max=27.6 In all, 27.6 billion Brazilian reais
- gray 12 12.0 billion ;; First reported
- green 15.6 15.6 billion ;; Added in the restatement
```

</RealExample>

The auditor reads the loan agreements and bond indentures and traces their key terms to the financial statements: the interest rate, the maturity schedule, the collateral, and the **restrictive covenants**. The board minutes should show authorization for new borrowings, refinancings, and early repayments.

<MultipleChoice id="MCQ-AUD-00744">

During Year 1, Bear Co. had accounts at four banks and recorded loans from two of them. The auditor wants evidence that Bear has no unrecorded bank loans at December 31, Year 1. Which of the following procedures would most likely provide it?

- Agreeing the schedule of notes payable to the general ledger
  > The schedule and the ledger both contain only recorded loans, so agreeing them cannot reveal a loan that was never recorded.
- Vouching recorded loan proceeds to the related bank deposit records
  > Vouching starts with recorded loans and tests their existence. An unrecorded loan has no entry to vouch.
- Recalculating discount amortization on the recorded bonds payable
  > This tests the measurement of debt already on the books, not whether other debt exists.
- [o] Confirming loans with every bank Bear used during the year
  > The bank confirmation asks each bank to report the direct loans it has made to Bear, so confirming with all four banks, including the two with no recorded loan, can reveal a borrowing Bear left off its books.

An unrecorded loan is a completeness problem, so the evidence has to come from outside Bear's debt records. The auditor sends confirmations to every bank and lender the client did business with during the year, including those with no recorded balance, and reads the board minutes for authorized borrowings. The other three procedures start from recorded debt and test its existence or measurement.

</MultipleChoice>

### Recalculation and Cutoff {/* #recalculation-and-cutoff */}

Interest expense and the related accrual are tested by recalculation. Bear Co. has a \$2,000,000 term loan at 6%, with interest paid monthly in arrears. The auditor recalculates annual interest expense of \$2,000,000 × 6% = \$120,000 and a year-end accrual of one month's interest, \$120,000 ÷ 12 = \$10,000. For bonds issued at a premium or discount, the auditor recalculates the amortization under the effective interest method and confirms the carrying amount at year-end. Cutoff testing makes sure borrowings and repayments near year-end, and interest through the balance sheet date, are recorded in the right period.

<MultipleChoice id="MCQ-AUD-00745">

On August 1, Year 1, Panda Industries borrowed \$3,000,000 on a five-year, 8% note with interest payable quarterly. It made the first payment on October 31. What amount of accrued interest payable should the auditor's recalculation produce at December 31, Year 1?

- \$20,000
  > This is one month of interest, \$3,000,000 × 8% ÷ 12. Interest has been accruing since the last payment on October 31, so both November and December are unpaid.
- [o] \$40,000
  > Two months of interest, for November and December, have accrued since the October 31 payment: \$3,000,000 × 8% × 2/12 = \$40,000.
- \$60,000
  > This is the full quarterly payment due in January, Year 2. One month of that payment, for January, is interest for Year 2.
- \$100,000
  > This is interest expense for Year 1, five months from August 1 through December 31. The October 31 payment already settled \$60,000 of it.

Annual interest on the note is \$3,000,000 × 8% = \$240,000, or \$20,000 a month. The October 31 payment covered August through October, so at December 31 two months of interest are unpaid, \$40,000. Interest expense for Year 1 is five months, \$100,000, of which \$60,000 was paid and \$40,000 is accrued.

```drawing
id: FIG-AUD-01235
# The October payment leaves two months unpaid
text: A timeline. August 1: Borrows $3,000,000. October 31: First payment. December 31. A period: 3 months: $60,000, paid. A period: 2 months: $40,000, owed.
timeline 0..5 pad=40
- 0 w=300 August 1 ;; Borrows $3,000,000
- 3 w=300 October 31 ;; First payment
- 5 w=300 December 31
- span gray 0..3 3 months: $60,000, paid
- span green 3..5 2 months: __$40,000__, owed
```

</MultipleChoice>

### Covenants and Classification {/* #covenants-and-classification */}

<Picture name="call-loan" />

A covenant violation can change the balance sheet. When a borrower violates a covenant and the lender can demand repayment, long-term debt generally must be reclassified as **current** unless the lender has waived its right to demand repayment for more than a year from the balance sheet date, or the agreement allows a grace period and it is probable the violation will be cured within it. A violation can also signal liquidity problems that bear on the going concern evaluation (see [Going Concern](../completing-the-audit-and-reporting/going-concern.md)). The auditor recalculates each covenant ratio from the audited figures rather than relying on management's computation.

```drawing
id: FIG-AUD-00292
# After a covenant violation, is long-term debt current?
text: Three questions after a covenant violation. Can the lender demand repayment? If not, the debt stays noncurrent. Has the lender waived that right for more than a year from the balance sheet date? If so, the debt stays noncurrent. Will the violation probably be cured within a grace period? If so, the debt stays noncurrent. Otherwise, the debt is current.
fork
- Can the lender demand repayment? | No > Noncurrent
- Has it waived that right for more than a year from the balance sheet date? | Yes > Noncurrent
- Will the violation probably be cured within a grace period? | Yes > Noncurrent
- (end) Current
```

The length of a waiver decides more than the waiver itself. Say that a borrower violates a covenant at December 31, Year 1. A waiver through September 30, Year 2, leaves the debt current, because the lender can demand repayment within the year. A waiver through February of Year 3 lasts more than a year, so the debt stays noncurrent.

```drawing
id: FIG-AUD-00293
# Only the longer waiver keeps the debt noncurrent
text: A timeline from the balance sheet date, December 31, Year 1, with a mark one year later. A waiver to September 30, Year 2, ends before the mark, so the debt is current. A waiver to the end of February, Year 3, ends after it, so the debt is noncurrent.
slide: aud/11.2/waiver/2
timeline -2.5..15.4 pad=0
- year gray -2.5..0 Year 1
- year gray 0..12 Year 2
- year gray 12..15.4 Year 3
- -0.1 w=400 December 31, Year 1 ;; Balance sheet date
- 11.9 w=400 December 31, Year 2 ;; One year later
- span gray 0..9 To September 30: current
- span green row=2 0..14 To the end of February: noncurrent
```

<RealExample logos="tupperware" title="A covenant that was about to get tighter">

<Picture name="food-tubs" />

A covenant can matter before it is broken. At the end of 2022, Tupperware Brands was still inside its loan agreement's limit on how much debt it could have next to its earnings. But the limit was about to get tighter, and the company could see that it was not going to meet it. In its [Form 10-K for 2022](https://www.sec.gov/Archives/edgar/data/1008654/000100865423000079/tup-20221231.htm), about \$710 million of its debt, nearly all of it, was current. A year earlier, about \$9 million had been.

</RealExample>

**Example.** Grizzly Industries has \$5,000,000 of 5% bonds issued at a discount, with \$500,000 maturing within the next 12 months. The auditor confirms the balance with the bond trustee, recalculates interest and discount amortization, and verifies that the \$500,000 is classified as current. The indenture requires a current ratio of at least 1.5 to 1; the auditor recalculates the ratio from the audited balance sheet as 1.7 to 1, so the covenant is met. The board minutes also show approval of a new \$1,000,000 line of credit, which the auditor traces to the bank confirmation and the debt note.

<MultipleChoice id="MCQ-AUD-00746">

At December 31, Year 1, a covenant violation lets the lender demand repayment of Grizzly Industries' note, due December 31, Year 5, with no grace period. Which of the following, obtained before the financial statements are issued, would allow Grizzly to classify the note as noncurrent?

- A waiver of the lender's right to demand repayment until June 30, Year 2
  > This waiver lasts only six months from the balance sheet date. Because the lender regains the right to demand repayment within a year, the note is current.
- Management's plan to cure the violation by issuing stock in March, Year 2
  > A probable cure keeps debt noncurrent only when the agreement provides a grace period for it. This agreement has none, so the lender can demand repayment now.
- Disclosure of the violation and its terms in the notes to the statements
  > The violation should be disclosed, but disclosure does not change the classification. A note the lender can call within a year is a current liability.
- [o] A waiver of the lender's right to demand repayment until March 31, Year 3
  > This waiver runs 15 months from the balance sheet date, more than a year, so the lender cannot demand repayment within the next 12 months and the note stays noncurrent.

When a covenant violation lets the lender demand repayment, long-term debt is generally reclassified as current unless the lender has waived its right to demand repayment for more than a year from the balance sheet date, or the agreement provides a grace period and it is probable the violation will be cured within it. Only the waiver through March 31, Year 3, extends beyond December 31, Year 2. The auditor also considers whether the violation bears on the going concern evaluation.

</MultipleChoice>

### Short-Term Debt Expected to Be Refinanced {/* #short-term-debt-expected-to-be-refinanced */}

<Picture name="note-swap" />

A note due within a year is normally a current liability, but GAAP makes an exception for one the entity will replace with long-term financing. A short-term obligation is excluded from current liabilities when the entity intends to refinance it on a long-term basis and demonstrates its ability to do so before the financial statements are issued (or available to be issued), in one of two ways. It may actually refinance the obligation, by issuing long-term debt or equity securities after the balance sheet date. Or it may enter into a **financing agreement** that clearly permits long-term refinancing, does not expire within one year of the balance sheet date, cannot be canceled by the lender during that year, is not in violation, and is with a lender that is financially capable of honoring it. Either way, the amount excluded cannot exceed the proceeds of the new securities or the amount available under the agreement.

Intent is easy to assert, so the auditor's work goes into ability. It reads the new debt instrument or the financing agreement, confirms the terms with the lender or trustee, evaluates whether the lender can honor the agreement, and checks the dates to make sure the refinancing happened before the statements were issued. If the entity repaid the note from its own cash before it raised the long-term financing, the exception does not apply, and the note stays current.

**Example.** Panda Industries has a \$1,000,000 note payable due March 1, Year 2. On January 20, Year 2, before its statements are issued, Panda signs a noncancelable five-year agreement with a financially capable bank to borrow up to \$800,000 to refinance the note. Panda reports \$800,000 of the note as noncurrent and \$200,000 as current.

<MultipleChoice id="MCQ-AUD-00747">

Kodiak Corp. has a \$2,000,000 note due April 30, Year 2. In February, Year 2, before its Year 1 statements are issued, it repays the note with \$1,500,000 from new 10-year bonds and \$500,000 of cash. How much of the note is noncurrent at December 31, Year 1?

- \$0
  > A note due within a year can be excluded from current liabilities when it is refinanced on a long-term basis before the statements are issued. Kodiak did that with \$1,500,000 of it.
- \$500,000
  > This is the part of the note repaid with cash on hand, which stays current. The part replaced by the bonds is the noncurrent part.
- [o] \$1,500,000
  > The bonds, issued after year-end but before the statements were issued, replaced \$1,500,000 of the note, so that amount is excluded from current liabilities.
- \$2,000,000
  > The amount excluded from current liabilities cannot exceed the proceeds of the long-term financing. Kodiak repaid \$500,000 of the note with cash on hand, so that part is current.

A short-term obligation is excluded from current liabilities when the entity intends to refinance it on a long-term basis and shows its ability to do so, for example by issuing long-term debt after the balance sheet date and before the statements are issued. The amount excluded is limited to the proceeds of the new debt. Kodiak issued \$1,500,000 of bonds before repaying the note, so \$1,500,000 is noncurrent and \$500,000 is current at December 31, Year 1.

```drawing
id: FIG-AUD-01236
# Only the part that the bonds replaced is long-term
text: A bar. The $2,000,000 note, by what repaid it: $1,500,000 (new 10-year bonds: noncurrent) and $500,000 (cash: current).
stack max=2000000 The $2,000,000 note, by what repaid it
- green 1500000 $1,500,000 ;; New 10-year bonds: noncurrent
- gray 500000 $500,000 ;; Cash: current
```

</MultipleChoice>

### The Debt Note {/* #the-debt-note */}

<Picture name="contract" />

The note on debt tells a reader what the balance sheet cannot: what the debt costs, what secures it, what the borrower promised, and when it has to be paid back. The auditor puts the draft note beside each loan agreement and the lender's reply and compares them line by line: the amount, the interest rate, the due dates, the collateral, and any covenant that limits dividends or other borrowing. Reading from the agreement to the note, rather than only from the note to the agreement, shows what the note leaves out.

GAAP also calls for the amounts of long-term debt that mature in each of the five years after the balance sheet date. The auditor works the table out again from the agreements and agrees its total to the debt on the balance sheet.

**Example.** Kodiak Corp. owes \$1,200,000 at December 31, Year 1. Its draft note shows payments of \$150,000 in each of the next five years, a total of \$750,000, and says nothing of the other \$450,000. The loan agreement asks for \$150,000 a year for four years and then \$600,000 in Year 6. The corrected table adds up to \$1,200,000, and it shows a reader the one year in which Kodiak will need a large amount of cash. The \$150,000 due in Year 2 is the current portion.

```drawing
id: FIG-AUD-01733
# The draft left out $450,000 of the last payment
text: The payments in the loan agreement: $150,000 in each of Years 2 to 5, and $600,000 in Year 6, which add up to the $1,200,000 that Kodiak owes. The draft note showed $150,000 in Year 6.
columns h=360 $
- gray Year 2 | 150000
- gray Year 3 | 150000
- gray Year 4 | 150000
- gray Year 5 | 150000
- green Year 6 | ((600000))
[phone]
table | Draft | Agreement
- Years 2 to 5, each | $150,000 | $150,000
- Year 6 | 150,000 | __600,000__
- (total) Total | $750,000 | $1,200,000
```

### Analytical Procedures on Interest Expense {/* #analytical-procedures-on-interest-expense */}

<Picture name="loan" />

Recalculation tests the interest on debt the auditor already knows about. An analytical procedure can also point to debt the auditor does not know about. The auditor builds an expectation of interest expense from the debt outstanding during the year, weighted for the months each borrowing was outstanding, and the interest rates, then compares it with the recorded expense. Recorded interest well above the expectation may mean the entity is paying interest on a borrowing that is missing from its records, or that the debt schedule is wrong. Recorded interest well below it may mean accrued interest was left out. Either way, the auditor investigates a difference it cannot explain.

**Example.** Polar Inc.'s debt schedule shows notes payable of \$3,000,000 outstanding all year and a further \$2,000,000 borrowed on July 1, all at 6%. Expected interest expense is \$3,000,000 × 6% + \$2,000,000 × 6% × 6/12 = \$240,000. Polar recorded \$300,000. The \$60,000 difference is about what \$1,000,000 of additional 6% debt would cost for a year, so the auditor asks management about it, reviews the cash disbursements for interest payments, and reads the bank confirmations and board minutes for a borrowing missing from the schedule.

```drawing
id: FIG-AUD-00294
# Polar recorded interest that its known debt does not explain
text: A bar of the $300,000 of interest expense that Polar recorded. The $3,000,000 of notes outstanding all year explain $180,000, and the $2,000,000 borrowed on July 1 explains $60,000. The debt schedule does not explain the other $60,000, which is about a year's interest on $1,000,000.
slide: aud/11.2/interest/2
stack max=300000 Interest that Polar recorded: $300,000
- gray 180000 $180,000 ;; On $3,000,000, all year
- gray 60000 $60,000 ;; On $2,000,000, // from July 1
- green 60000 $60,000 ;; On $1,000,000 not // on the schedule?
```

<MultipleChoice id="MCQ-AUD-00748">

Grizzly Industries had \$4,000,000 of 8% notes payable outstanding throughout Year 1 and borrowed another \$2,000,000 at 8% on April 1. It recorded interest expense of \$470,000 for the year. What is the difference between recorded interest expense and the auditor's expectation?

- [o] \$30,000
  > The expectation is \$4,000,000 × 8% + \$2,000,000 × 8% × 9/12 = \$440,000, which is \$30,000 less than the \$470,000 recorded.
- \$70,000
  > This bases the expectation on the simple average of the beginning and ending balances, \$5,000,000. The new note was outstanding for nine months, not half the year.
- \$110,000
  > This counts the new note for three months instead of nine. It was outstanding from April 1 through December 31.
- \$150,000
  > This leaves the April borrowing out of the expectation, \$4,000,000 × 8% = \$320,000. Interest on the new note is expected for the nine months it was outstanding.

Interest on the original notes is \$4,000,000 × 8% = \$320,000 for the year, and interest on the April 1 note is \$2,000,000 × 8% × 9/12 = \$120,000, so the expectation is \$440,000. Recorded interest of \$470,000 exceeds it by \$30,000, which the auditor investigates as a possible sign of a borrowing missing from Grizzly's records or of an error in the debt schedule.

```drawing
id: FIG-AUD-01237
# The new note costs nine months of interest, not twelve
text: A timeline. January 1. April 1: Borrows $2,000,000. December 31. A period: $4,000,000 for 12 months: $320,000. A period: $2,000,000 for 9 months: $120,000. Expected: $440,000. Recorded: $470,000.
timeline 0..12 pad=40
- 0 w=300 January 1
- 3 w=300 April 1 ;; Borrows $2,000,000
- 12 w=300 December 31
- span gray 0..12 $4,000,000 for 12 months: $320,000
- span green row=2 3..12 $2,000,000 for 9 months: $120,000
small Expected: $440,000. Recorded: $470,000.
```

</MultipleChoice>

---

## Equity {/* #equity */}

### Authorization and Documents {/* #authorization-and-documents */}

<Picture name="board" />

Equity changes only a few times in most years, but each change is large, so auditors usually test every entry rather than a sample. They ask whether each one was approved, how many shares are really out there, and whether something sits in equity that belongs somewhere else.

Equity transactions require approval by the board or the shareholders, so **board minutes** are a primary source of evidence. They should show the authorization of stock issuances and repurchases, the declaration of dividends, and stock splits. The **articles of incorporation** show the classes of stock, the number of shares authorized, par or stated value, and the rights of each class. A company cannot issue more shares than the articles allow until its shareholders vote to change them, so the auditor compares the shares issued with that limit.

The auditor vouches stock issuances and treasury stock purchases to the board authorization and the cash receipt or payment. If the company uses an independent **transfer agent and registrar**, the auditor confirms the shares authorized, issued, and outstanding (and dividends paid) directly with the agent. That confirmation is strong evidence from an independent party, and it largely replaces detailed testing of the company's own stock records. The two roles differ: the transfer agent keeps the list of shareholders and records each transfer, while the registrar checks that the company does not issue more shares than it may. One bank often does both.

A smaller company may keep its own records in a **stock certificate book**. Then the auditor inspects the book: every prenumbered certificate should be accounted for, the stubs should agree with the list of shareholders, and the certificates that came back should be marked as canceled, so that nobody can use them again. These are the company's own records, so they are weaker evidence than an agent's reply.

Each of these papers answers one question, and a good paper does not answer another one's:

| Question | Where to look |
|---|---|
| Was it approved? | Board minutes |
| Is it within the number of shares authorized? | Articles of incorporation |
| Did the cash come in or go out? | Bank statement |
| How many shares are issued and outstanding? | The transfer agent's confirmation, or the stock certificate book |

<MultipleChoice id="MCQ-AUD-00749">

Kodiak Corp. uses an independent registrar and transfer agent to maintain its shareholder records. During the year, Kodiak issued common stock for cash and repurchased some of its shares as treasury stock. Which of the following procedures would provide the most persuasive evidence of the number of shares issued and outstanding at December 31, Year 1?

- [o] Confirming the shares issued and outstanding with the transfer agent
  > The transfer agent keeps the shareholder records independently of Kodiak and replies directly to the auditor, so its confirmation is strong external evidence of the shares issued and outstanding.
- Inspecting Kodiak's stock certificate book for issued and canceled certificates
  > A stock certificate book is the evidence to inspect when a company keeps its own stock records. Kodiak's records are kept by the transfer agent, and internal records are less persuasive than an independent confirmation.
- Reading the board minutes for authorizations of the issuance and repurchase
  > The minutes show that the transactions were authorized, not how many shares were actually issued and outstanding at year-end.
- Tracing the cash received for the new shares to the bank statement
  > Tracing the proceeds supports the amount recorded for the issuance. It does not establish the total number of shares outstanding, which also reflects the repurchase.

When a company uses an independent registrar and transfer agent, the auditor confirms the shares authorized, issued, and outstanding (and dividends paid) directly with the agent. Evidence from a knowledgeable independent party, received directly by the auditor, is more persuasive than the company's own records. The auditor still vouches the year's issuances and repurchases to board authorizations and to the cash received or paid.

</MultipleChoice>

### Treasury Stock {/* #treasury-stock */}

<Picture name="company-buys-its-shares" />

When a company buys back its own shares, a paid check shows that cash left, but not that anybody was allowed to spend it. The auditor reads the board minutes for the approval, the number of shares, and the price, agrees the payment to the bank statement, and confirms the shares held in treasury with the transfer agent. If the company holds the certificates itself, the auditor inspects them.

Then comes the accounting. Under the cost method, which most companies use, the whole cost goes to treasury stock, a contra-equity account. It is not an asset, since a company cannot own a part of itself, and buying the shares does not touch retained earnings.

**Example.** Bear Co. has issued 250,000 shares. In June it buys back 10,000 of them at \$30 each, and in October it sells 4,000 of those again at \$36. The purchase is a debit of \$300,000 to treasury stock. The sale brings in 4,000 × \$36 = \$144,000 for shares that cost 4,000 × \$30 = \$120,000, and the other \$24,000 is a credit to additional paid-in capital:

```journal
Dr. Cash[a] 144,000
Cr. Treasury Stock[ce] 120,000
Cr. Additional Paid-in Capital[e] 24,000
```

A client that records the \$24,000 as a gain overstates net income, because a company does not earn a profit by dealing with its own owners. Had Bear sold the shares for less than they cost, the difference would have reduced additional paid-in capital from earlier sales of treasury stock, and retained earnings only after that.

```drawing
id: FIG-AUD-01734
# Issued is one number, and outstanding is another
text: Bear Co. has issued 250,000 shares. At year-end, 244,000 are outstanding, which means that other people own them, and 6,000 are in treasury.
stack max=250000 The 250,000 shares that Bear Co. issued
- green 244000 244,000 ;; Outstanding: other people own them
- gray 6000 6,000 ;; In treasury
```

### Retained Earnings and Restrictions {/* #retained-earnings-and-restrictions */}

The auditor analyzes the change in retained earnings: net income or loss, dividends declared, prior period adjustments, and any other direct entries (such as the cumulative effect of adopting a new accounting standard). Any entry other than net income and dividends deserves a close look, because it bypasses the income statement. A correction of an error in an earlier year's statements, or a change in accounting principle applied to earlier years, may go straight into retained earnings, and the auditor examines its support. A gain or a loss of the current year may not. If a client credits the gain on a sold machine directly to retained earnings, its ending balance comes out right, but net income is understated, and the auditor proposes an entry that moves the gain to the income statement.

The auditor also looks for restrictions on retained earnings, such as a loan covenant that limits dividends, and makes sure they are disclosed.

**Example.** Cub Entertainment issued 50,000 shares of \$1 par common stock at \$25 per share. The auditor vouches the issuance to the board resolution, traces the \$1,250,000 to the bank statement, confirms the new shares outstanding with the transfer agent, and checks the articles of incorporation to confirm that enough authorized shares were available. The entry agrees:

```journal
Dr. Cash[a] 1,250,000
Cr. Common Stock[e] 50,000
Cr. Additional Paid-in Capital[e] 1,200,000
```

The auditor also reads Cub's loan agreement, which prohibits dividends if retained earnings fall below \$2,000,000, and confirms that the restriction is disclosed. If a dividend had taken retained earnings below that amount, the lender might be able to demand its money, and the loan might have to be classified as current (see [Covenants and Classification](#covenants-and-classification)).

<MultipleChoice id="MCQ-AUD-00750">

Polar Inc.'s retained earnings were \$4,000,000 at January 1, Year 1, and \$4,770,000 at December 31, Year 1. Audited net income was \$900,000, dividends declared were \$250,000, and treasury stock bought for \$60,000 was recorded under the cost method. What amount of other direct entries to retained earnings should the auditor investigate?

- [o] \$120,000
  > The expected ending balance is \$4,000,000 + \$900,000 - \$250,000 = \$4,650,000. The ledger shows \$4,770,000, so \$120,000 of credits came from other entries, which bypass the income statement.
- \$130,000
  > This leaves out the dividends. Without them the expected balance is \$4,000,000 + \$900,000 = \$4,900,000, and the ledger's \$4,770,000 falls \$130,000 short of it. Dividends declared reduce retained earnings, so they are part of the expected change.
- \$180,000
  > This also charges the treasury stock purchase to retained earnings. Under the cost method, treasury stock goes to its own contra-equity account, so it explains none of the change in retained earnings.
- \$770,000
  > This is the total change in retained earnings. Most of it is explained by net income and dividends, which the auditor has already agreed to the audited income statement and the board's declaration.

The auditor analyzes the change in retained earnings by starting with the beginning balance, adding net income, and subtracting dividends declared, whether or not they have been paid: \$4,000,000 + \$900,000 - \$250,000 = \$4,650,000. The ledger balance of \$4,770,000 leaves \$120,000 of other credits, such as a prior period adjustment or the cumulative effect of adopting a new standard. Because such entries bypass the income statement, the auditor examines their support closely.

```drawing
id: FIG-AUD-01238
# Income and dividends leave $120,000 unexplained
text: A running total: January 1, $4,000,000; net income, plus $900,000; dividends declared, minus $250,000; expected, $4,650,000; not explained, plus $120,000; ledger, $4,770,000. Treasury stock has an account of its own.
bridge h=360 min=3600000 $
- (start) January 1 | 4000000
- Net income | +900000
- Dividends // declared | -250000
- (total) Expected | 4650000
- Not // explained | +120000
- (total) Ledger | 4770000
small The columns start at $3,600,000. Treasury stock has an account of its own.
[phone]
table | Amount
- January 1 | $4,000,000
- Net income | 900,000
- Dividends declared | (250,000)
- (total) Expected | $4,650,000
- Not explained | 120,000
- (total) Ledger | $4,770,000
small Treasury stock has an account of its own.
```

</MultipleChoice>

### Testing Dividends {/* #testing-dividends */}

<Picture name="shareholders" />

Dividends are tested by tracing and recalculation. For each declaration, the auditor reads the board minutes for the rate per share, the record date, and the payment date, and recalculates the total as the rate times the shares outstanding on the record date. Treasury shares are issued but not outstanding, so they receive no dividends, and shares issued after the record date do not share in that dividend. Where a transfer agent pays the dividends, the auditor agrees the total to the agent's report of dividends paid and traces the payment to the bank statement.

Timing matters for the liability. A cash dividend becomes a legal obligation when the board declares it, so a dividend declared before year-end and paid after it is a liability at year-end. A dividend declared after year-end is not, though it may need to be disclosed as a subsequent event. The auditor also checks each declaration against any restriction on dividends, such as the loan covenant in Cub Entertainment's example above.

```drawing
id: FIG-AUD-01735
# Is the dividend a liability at year-end?
text: Two questions in order. If the dividend was not declared by year-end, it is not a liability, though the notes may have to mention it. If it was declared and also paid by year-end, nothing is left to owe. A dividend declared by year-end and not yet paid is a liability.
fork
- Was it declared by year-end? | No > No liability, but maybe a note
- Was it paid by year-end? | Yes > Nothing left to owe
- (end) __A liability__ at year-end
```

**Example.** On December 10, Polar Inc.'s board declared a cash dividend of \$0.40 per share, payable January 15 to shareholders of record on December 31. On the record date Polar had 600,000 shares issued, of which 50,000 were held in treasury. The auditor expects dividends payable of 550,000 × \$0.40 = \$220,000 at December 31 and agrees the shares outstanding to the transfer agent's records.

```drawing
id: FIG-AUD-00295
# Polar owes the dividend at year-end
text: A timeline across year-end. Polar's board declares the dividend on December 10, Year 1. December 31 is the record date and the balance sheet date. The dividend is paid on January 15, Year 2. From December 10 to January 15, Polar owes $220,000.
slide: aud/11.2/equity/3
timeline 0..50 pad=0
- year gray 0..30 Year 1
- year gray 30..50 Year 2
- 8 w=420 December 10 ;; The board declares it
- 29.4 w=420 December 31 ;; Record date
- 44 w=420 January 15 ;; It is paid
- span green 8..44 A liability of $220,000
```

<MultipleChoice id="MCQ-AUD-00751">

On November 20, Year 1, Grizzly Industries declared a \$0.50 per share dividend payable January 10, Year 2, to shareholders of record on December 15, when it had 480,000 shares issued and 30,000 in treasury. It issued 20,000 more shares on December 20. What dividends payable should it report at December 31, Year 1?

- \$0
  > A cash dividend is a liability from the date the board declares it. Payment in January does not delay the liability until Year 2.
- [o] \$225,000
  > The dividend is paid on the 450,000 shares outstanding on the record date, 480,000 issued less 30,000 in treasury: 450,000 × \$0.50.
- \$235,000
  > This uses the 470,000 shares outstanding at year-end. The 20,000 shares issued on December 20 came after the record date, so they do not receive this dividend.
- \$240,000
  > This pays the dividend on all 480,000 issued shares. Treasury shares are not outstanding and receive no dividends.

The auditor recalculates a dividend as the rate per share times the shares outstanding on the record date. On December 15, Grizzly had 480,000 shares issued and 30,000 in treasury, so 450,000 shares receive \$0.50 each, \$225,000. The dividend was declared in November, so it is a liability at December 31 even though it is paid in January. Shares issued after the record date do not enter the calculation.

```drawing
id: FIG-AUD-01239
# The record date sets how many shares get the dividend
text: A timeline. November 20: Declared. December 15: Record date: 450,000 shares. December 20: 20,000 more issued, too late. January 10: Paid. A period: Dividends payable: $225,000.
timeline -6..56 pad=0
- year gray -6..41 Year 1
- year gray 41..56 Year 2
- 3 w=300 November 20 ;; Declared
- 28 w=300 December 15 ;; Record date: // __450,000 shares__
- 33 ^ w=360 December 20 ;; 20,000 more issued, too late
- 51 w=260 January 10 ;; Paid
- span green 3..51 Dividends payable: $225,000
```

</MultipleChoice>

---

## The Payroll Cycle {/* #the-payroll-cycle */}

Payroll is a recurring, high-volume cash disbursement, so it depends on segregation of duties more than on transaction-by-transaction review.

| Function | Responsibility |
|---|---|
| **Human resources** (authorization) | Approves hiring, terminations, pay rates, and deductions |
| **Timekeeping and payroll** (recording) | Collects approved time records, computes gross pay, deductions, and net pay, and maintains the payroll register |
| **Treasurer** (custody) | Funds the payroll account and releases direct deposits or distributes checks |

<Picture name="ghost-employee-payroll" />

The classic payroll fraud is the **ghost employee**: a fictitious name (or a former employee) left on the payroll so that someone can collect the pay. Keeping authorization in human resources, separate from the people who prepare and distribute payroll, is the main defense, because no ghost can be paid without an HR record.

The auditor's procedures follow from that risk:

- **Trace employees on the payroll register to HR files** (hire authorization, approved pay rate), to confirm that everyone who was paid is a real, authorized employee. The direction matters. Going from HR records to the register tests completeness, that every employee was paid, and it never finds a ghost, because a ghost has no HR record to start from.
- **Recalculate gross pay, withholdings, and net pay** for a sample of employees, and test that payroll taxes were withheld and remitted on time. This tests accuracy alone: a ghost's pay can be computed correctly too.
- **Use data analytics** over the whole payroll file to find employees who share a bank account or address, employees with no tax withholdings, and payments to people after their termination dates.
- **Apply analytical procedures**, comparing payroll by department and month to headcount, prior periods, and budgets. If everyone had a 3% raise and no department grew, a department whose payroll rose 30% needs an explanation that the auditor can check, such as overtime on approved time records. A comparison of totals finds large differences, not one ghost in a large payroll.
- **Observe a payroll distribution** on a surprise basis where employees are still paid by check, requiring each to show identification. With direct deposit now the norm, the data analytics above do much of this work.

```drawing
id: FIG-AUD-01736
# To find a ghost, start from the payroll
text: Two directions between the payroll register and the HR files. Going from the register to HR asks if each person who was paid was hired, which tests occurrence and finds a ghost employee. Going from HR to the register asks if every employee was paid, which tests completeness and never finds a ghost.
svg h=390
<arrow x="330" y="40" width="1020" class="green" text="Was everybody on it hired? ;; Occurrence: finds a ghost" />
<picture name="pay-stubs" x="140" y="262" width="260" height="260" /><text x="140" y="324" text-anchor="middle" font-weight="500">Payroll register</text><text x="140" y="374" text-anchor="middle" class="ax">Who was paid</text>
<picture name="filing-cabinet" x="1540" y="262" width="260" height="260" /><text x="1540" y="324" text-anchor="middle" font-weight="500">HR files</text><text x="1540" y="374" text-anchor="middle" class="ax">Who was hired</text>
<arrow x="330" y="160" width="1020" way="back" class="gray" text="Was every employee paid? ;; Completeness: never finds one" />
[phone]
table | Start from the payroll | Start from HR
- It asks | Was this person hired? | Was this person paid?
- It tests | Occurrence | Completeness
- Finds a ghost? | [g:Yes] | No
```

**Example.** The auditor of Polar Inc. selects 25 employees from the December payroll register, traces each to an HR hire authorization and approved pay rate, and recalculates gross pay, withholdings, and net pay. A data analytic run over the full year's payroll file finds two employees paid into the same bank account; one turns out to be a former employee whose termination was never processed. The auditor communicates the matter to an appropriate level of management, at least one level above the people who seem to be involved, and evaluates its implications as possible fraud for the rest of the audit. If the weak control that allowed it is a significant deficiency or a material weakness, the auditor also reports it in writing to management and those charged with governance.

<MultipleChoice id="MCQ-AUD-00752">

Polar Inc. pays all of its employees by direct deposit. The auditor is concerned that the payroll clerk, who can add employees to the payroll system, has added fictitious employees and is collecting their pay. Which of the following procedures would most likely detect this?

- Recalculating gross pay, withholdings, and net pay for a sample of employees
  > Recalculation tests whether pay was computed correctly. A fictitious employee's pay can be computed perfectly, so this does not test whether the employee exists.
- Tracing a sample of employees in the HR files to the payroll register
  > Starting from HR records tests whether authorized employees are paid, a completeness test. A fictitious employee has no HR file, so this direction cannot find one.
- [o] Tracing a sample of employees on the payroll register to the HR files
  > Starting from people who were paid and looking for an HR hire authorization and approved pay rate tests whether each payee is a real, authorized employee. A ghost employee has no HR record.
- Observing a surprise distribution of paychecks to employees
  > Observing a distribution can expose employees who do not exist, but only where employees are paid by check. Polar pays everyone by direct deposit, so there is nothing to distribute.

A ghost employee appears on the payroll register but not in the human resources records, because HR never authorized the hire. The auditor therefore starts from the payroll register and traces employees to HR authorizations and approved pay rates, a test of existence and occurrence. Data analytics over the full payroll file, such as searching for employees who share a bank account or have no withholdings, can complement this test.

</MultipleChoice>

### Accrued Payroll {/* #accrued-payroll */}

<Picture name="calendar" />

Pay periods rarely end on the balance sheet date, so most entities owe wages at year-end for days their employees have worked but have not yet been paid for. Because the liability is easy to overlook and recurs every year, the auditor recalculates it from the first payroll after year-end: the gross pay for that pay period, times the fraction of the period's working days that fell on or before the balance sheet date. The auditor agrees the gross pay to the payroll register, checks the working days against the calendar, and compares the accrual with the prior year's. The related payroll taxes, and any amounts withheld from employees but not yet remitted, are liabilities too, and the auditor tests them the same way.

**Example.** Bear Co. pays its employees every two weeks, on the Friday that ends each pay period. The first payroll of Year 2 covers 10 working days, 6 of which fell in Year 1, and totals \$200,000 of gross pay. The accrued wages at December 31, Year 1, are \$200,000 × 6/10 = \$120,000. If Bear had recorded no accrual, wages expense and accrued liabilities would both be understated by \$120,000.

Bear also owes its own share of payroll taxes on those wages, because the work that they are for was done in Year 1. At 8%, that is \$120,000 × 8% = \$9,600, and the whole adjustment is \$129,600:

```journal
Dec 31, Year 1
Dr. Wages Expense[x] 120,000
Dr. Payroll Tax Expense[x] 9,600
Cr. Accrued Wages Payable[l] 120,000
Cr. Accrued Payroll Taxes Payable[l] 9,600
```

Two mistakes are common in a client's computation. One is to accrue the whole first payroll, \$200,000, although part of it pays for work in Year 2. The other is to accrue the days after year-end, \$200,000 × 4/10 = \$80,000, rather than the days before it.

```drawing
id: FIG-AUD-00296
# Six of the ten working days belong to Year 1
text: A timeline of the ten working days in the first payroll of Year 2, with $200,000 of gross pay. Six days fall in Year 1, so $120,000 is accrued at December 31. The other four days fall in Year 2, for $80,000. The payday is at the end of the tenth day.
timeline 0..10 pad=0
- year gray 0..6 Year 1
- year gray 6..10 Year 2
- 5.95 w=420 December 31 ;; Year 1 ends
- 9.95 w=300 Payday ;; $200,000
- span green 0..6 6 days: accrue $120,000
- span gray 6..10 4 days: $80,000
```

<MultipleChoice id="MCQ-AUD-00753">

Polar Inc.'s first payroll of Year 2 totals \$150,000 and covers 10 working days, 4 of them in Year 1. Polar recorded no accrued wages at December 31, Year 1. What amount of accrued wages should the auditor's recalculation produce at that date?

- \$0
  > This records wages when they are paid. Employees earned four days of the January payroll in Year 1, and Polar owed those wages at December 31.
- [o] \$60,000
  > Four of the pay period's 10 working days fell in Year 1, so \$150,000 × 4/10 of the first Year 2 payroll was earned and unpaid at year-end.
- \$90,000
  > This uses the 6 working days that fell in Year 2. Those wages were earned after year-end and are expenses of Year 2.
- \$150,000
  > This accrues the entire January payroll. Only the part earned on or before December 31 is a Year 1 liability.

The auditor recalculates accrued wages from the first payroll after year-end: \$150,000 × 4/10 = \$60,000 for the working days that fell in Year 1. Polar recorded no accrual, so the auditor proposes an entry to record \$60,000 of wages expense and accrued wages.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00754">

At December 31, Year 1, Polar Inc. has current assets of \$2,700,000 and current liabilities of \$1,800,000, before accruing \$200,000 of December consulting services. Its \$3,000,000 note, due in Year 5, requires a current ratio of 1.5 to 1, but the lender has waived its right to demand repayment until June 30, Year 2. What are the adjusted current ratio and the note's classification, respectively?

- [o] 1.35 to 1; current
  > Recording the \$200,000 liability gives \$2,700,000 ÷ \$2,000,000 = 1.35 to 1, below the covenant. The waiver ends within a year of the balance sheet date, so the note is current.
- 1.35 to 1; noncurrent
  > The ratio is right, but a waiver keeps the note noncurrent only if it runs for more than a year from the balance sheet date. This one ends June 30, Year 2.
- 1.45 to 1; current
  > This adds the \$200,000 to current assets as well as to current liabilities. Unrecorded consulting services are an expense, so only the liabilities change.
- 1.50 to 1; noncurrent
  > This is the ratio from Polar's unadjusted balance sheet. The auditor recalculates covenant ratios from the audited figures, which include the unrecorded liability.

The auditor recalculates each covenant ratio from the audited figures rather than relying on management's computation. Recording the \$200,000 of unrecorded consulting services raises current liabilities to \$2,000,000, and \$2,700,000 ÷ \$2,000,000 = 1.35 to 1, below the required 1.5 to 1. Because the lender can demand repayment, the note is current unless the lender has waived that right for more than a year from the balance sheet date, and this waiver runs only six months. The auditor would also consider whether the violation bears on the going concern evaluation.

```drawing
id: FIG-AUD-01240
# One missing bill breaks the covenant
text: Bars to compare. Before the $200,000: $2,700,000 ÷ $1,800,000: 1.50 to 1. After it: $2,700,000 ÷ $2,000,000: 1.35 to 1 and Short. The lender's waiver ends June 30, Year 2, which is too soon, so the note is current.
stack max=1.5 Before the $200,000: $2,700,000 ÷ $1,800,000
- gray 1.5 1.50 to 1
stack max=1.5 After it: $2,700,000 ÷ $2,000,000
- green 1.35 __1.35 to 1__
- (hatch) 0.15 Short
small The lender's waiver ends June 30, Year 2, which is too soon, so the note is current.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00755">

During Year 1, Bear Co. repurchased 20,000 of its own shares from a shareholder for \$600,000 and holds them as treasury stock. An independent transfer agent keeps Bear's stock records. Which of the following provides the best evidence that the repurchase was authorized?

- The transfer agent's confirmation of the shares outstanding at year-end
  > The confirmation shows how many shares are issued and outstanding after the repurchase. It does not show who approved the transaction.
- The canceled check paying the shareholder \$600,000 for the shares
  > The canceled check supports the payment and its amount. A check can be issued for a purchase no one authorized.
- [o] The board minutes approving the repurchase and its terms
  > Equity transactions require approval by the board, so the minutes are the primary evidence that the repurchase was authorized.
- Management's written representation that the board approved it
  > A representation from management supports other evidence but does not replace the board's own record of its approval.

Board minutes are a primary source of evidence for equity transactions, because issuances, repurchases, dividends, and splits all require approval by the board or the shareholders. The auditor vouches the repurchase to the board's authorization and to the cash payment, and confirms the resulting shares outstanding with the transfer agent. Each of those other procedures supports a different assertion.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00756">

Grizzly Industries' loan agreement lets the lender demand repayment if dividends reduce retained earnings below \$2,000,000. Retained earnings of \$2,400,000 at January 1, Year 1, increased by \$300,000 of income and decreased by \$800,000 of dividends declared and paid. What should the auditor do?

- Accept the dividend, because the board properly declared it
  > Board approval shows the dividend was authorized, but it does not make the dividend comply with the loan agreement. Retained earnings fell to \$1,900,000.
- Require only that the notes disclose the dividend restriction
  > The restriction must be disclosed, but the dividend also violated it: \$2,400,000 + \$300,000 - \$800,000 leaves retained earnings of \$1,900,000, below the \$2,000,000 floor.
- Propose reversing the part of the dividend above the limit
  > The dividend was properly declared and paid, so the accounting for it is correct. The problem is the covenant violation, which gives the lender the right to demand repayment.
- [o] Evaluate how the violation affects the debt's classification
  > The dividend left retained earnings below the floor, which violates the loan agreement. A violation that lets the lender demand repayment can require the note to be classified as current.

The auditor looks for restrictions on retained earnings and compares the year's activity with them. Retained earnings end the year at \$2,400,000 + \$300,000 - \$800,000 = \$1,900,000, below the \$2,000,000 the loan agreement requires, so the dividend violated a covenant. The lender can therefore demand repayment, and the note must be classified as current unless the lender waives that right for more than a year from the balance sheet date. The auditor also checks that the restriction and the violation are disclosed and considers the effect on the going concern evaluation.

```drawing
id: FIG-AUD-01241
# The dividend went $100,000 past the lender's floor
text: A running total: January 1, $2,400,000; income, plus $300,000; dividends, minus $800,000; december 31, $1,900,000. The loan agreement asks for at least $2,000,000.
bridge h=360 min=1500000 $
- (start) January 1 | 2400000
- Income | +300000
- Dividends | -800000
- (total) December 31 | 1900000
small The columns start at $1,500,000. The loan agreement asks for at least $2,000,000.
[phone]
table | Amount
- January 1 | $2,400,000
- Income | 300,000
- Dividends | (800,000)
- (total) December 31 | $1,900,000
small The loan agreement asks for at least $2,000,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00757">

At Kodiak Corp., the payroll clerk enters new hires and pay rates in the payroll system, computes each period's payroll, and sends the direct deposit file to the bank after the treasurer approves the payroll total. Which of the following changes would most effectively prevent the clerk from adding a ghost employee to the payroll?

- Having the treasurer review each period's payroll total
  > A ghost employee's pay is a small part of the total, so a review of the total is unlikely to reveal it, and it would not stop the clerk from adding the employee.
- Having a second clerk recalculate gross pay for each employee
  > Recalculation tests whether pay was computed correctly. A ghost employee's pay can be computed perfectly.
- Paying all employees by check instead of by direct deposit
  > Changing how employees are paid does not stop the clerk from adding a name to the payroll, so it does not prevent the scheme.
- [o] Having human resources alone add employees and set pay rates
  > Keeping authorization in human resources, separate from the people who prepare payroll, is the main defense: without an HR record, no ghost can be added or paid.

The ghost employee scheme depends on someone who prepares payroll also being able to add people to it. Segregating duties so that human resources authorizes hiring, terminations, and pay rates, while payroll only computes pay for authorized employees, is the main defense. Reviewing totals and recalculating pay are useful controls over accuracy, but neither tests whether each employee is real and authorized.

```drawing
id: FIG-AUD-01242
# After the change, no one can both add a name and pay it
text: Human resources: Adds employees; Sets pay rates. Payroll clerk: Computes the pay; Sends the bank file. Treasurer: Approves the total.
buckets
- Human resources
  - __Adds employees__
  - Sets pay rates
- Payroll clerk
  - Computes the pay
  - Sends the bank file
- Treasurer
  - Approves the total
```

</MultipleChoice>
