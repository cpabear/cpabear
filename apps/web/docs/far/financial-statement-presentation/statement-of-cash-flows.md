---
uid: far-statement-of-cash-flows
description: "The statement of cash flows: operating, investing, and financing, by the indirect and direct methods. Free FAR chapter with practice questions."
---

# Statement of Cash Flows

<Picture name="three-buckets" />

The **statement of cash flows** (**ASC 230**) reports the cash that came into and went out of an entity during a period, sorted into **operating**, **investing**, and **financing** activities. It reconciles the beginning and ending cash balances and answers one question: where did cash come from, and where did it go? The question matters because accrual accounting and cash can tell different stories. A company can report strong net income and still run out of cash, or report a net loss while generating cash. FAR tests this statement heavily, mostly through the indirect method: preparing the operating section from net income, classifying individual transactions, and spotting errors. This chapter covers what counts as cash, the three sections, both methods for the operating section, a complete statement, how to work out a cash flow that a question leaves out, and the required supplemental disclosures.

---

## What the Statement Explains {/* #what-the-statement-explains */}

The statement explains the change in **cash, cash equivalents, and restricted cash** together. Cash equivalents are short-term, highly liquid investments with an **original maturity of three months or less** from the date the entity buys them, such as Treasury bills, commercial paper, and money market funds (see the [cash and receivables](../assets/cash-and-receivables.md) chapter for the details of the three-month rule). Restricted cash may be reported in a separate line on the balance sheet, but it is included in the beginning and ending totals of the statement of cash flows, so moving cash into or out of a restricted account is not a cash flow. When restricted cash is shown separately on the balance sheet, the entity reconciles the balance sheet lines to the statement's totals.

Because cash equivalents are already part of "cash," buying a 60-day Treasury bill with cash is not reported as an investing outflow. Buying a six-month certificate of deposit is.

Restricted cash works the same way. If Kodiak Corp. has \$100,000 of cash and moves \$20,000 of it to an account that its bank restricts, the total that the statement explains is still \$100,000.

<MultipleChoice id="MCQ-FAR-00108">

At December 31, Year 2, Polar Co. held the following:

| Item | Amount |
|---|---:|
| Checking account balance | \$95,000 |
| Treasury bill bought December 1, Year 2, maturing February 15, Year 3 | 30,000 |
| Six-month certificate of deposit bought November 1, Year 2 | 40,000 |
| Cash held in escrow under a loan agreement, reported as restricted cash | 50,000 |
| Equity securities of another company held for trading | 20,000 |

What amount should Polar report as cash, cash equivalents, and restricted cash at the end of Year 2 in its statement of cash flows?

- \$125,000
  > This leaves out the \$50,000 of restricted cash: \$95,000 + \$30,000. Restricted cash may be shown on its own line in the balance sheet, but the statement of cash flows includes it in its beginning and ending totals.
- [o] \$175,000
  > The checking account (\$95,000), the Treasury bill (\$30,000), whose original maturity of two and a half months makes it a cash equivalent, and the restricted cash (\$50,000).
- \$195,000
  > This adds the trading securities: \$175,000 + \$20,000. Shares of another company's stock have no maturity date, so they are not cash equivalents, and buying and selling them for trading are operating cash flows.
- \$215,000
  > This adds the certificate of deposit: \$175,000 + \$40,000. Its original maturity is six months, more than three, so it is an investment, and buying it was an investing outflow.

The statement explains the change in cash, cash equivalents, and restricted cash together, so its ending total is \$95,000 + \$30,000 + \$50,000 = \$175,000. A cash equivalent must have an original maturity of three months or less when the entity buys it, which the Treasury bill meets and the six-month certificate does not. Polar's balance sheet would show \$125,000 of cash and cash equivalents and \$50,000 of restricted cash, and Polar reconciles those two lines to the \$175,000 in the statement, on its face or in the notes.

```drawing
id: FIG-FAR-01055
# Restricted cash counts, and a six-month deposit does not
text: Bars to compare. In the ending total: $175,000: $95,000 (checking), $30,000 (Treasury bill) and $50,000 (in escrow). Left out: $60,000: $40,000 (six-month deposit) and $20,000 (trading shares).
stack max=175000 In the ending total: $175,000
- gray 95000 $95,000 ;; Checking
- green 30000 $30,000 ;; Treasury bill
- green 50000 $50,000 ;; In escrow
stack max=175000 Left out: $60,000
- (hatch) 40000 $40,000 ;; Six-month // deposit
- (hatch) 20000 $20,000 ;; Trading // shares
```

</MultipleChoice>

### Reconciling Restricted Cash to the Balance Sheet {/* #reconciling-restricted-cash-to-the-balance-sheet */}

When cash, cash equivalents, and restricted cash appear on more than one line of the balance sheet, GAAP requires a reconciliation tying those balance sheet lines to the beginning and ending totals on the statement of cash flows, either on the face of the statement or in the notes. For example, suppose Kodiak Corp. reports unrestricted cash and cash equivalents, current restricted cash (held in an escrow account for next year's debt service), and noncurrent restricted cash (held as collateral for a multi-year lease) on three separate lines of its balance sheet:

```statement
Kodiak Corp.
Reconciliation of Cash, Cash Equivalents, and Restricted Cash
December 31, Year 2 and Year 1

| Year 2 | Year 1
Cash and cash equivalents | $118,000 | $92,000
Restricted cash, current | 12,000 | 15,000
Restricted cash, noncurrent (included in other assets) | 45,000 | 38,000
---
Total cash, cash equivalents, and restricted cash per statement of cash flows | $175,000 | $145,000
===
```

The statement of cash flows explains the \$30,000 net increase from \$145,000 to \$175,000. Any transfer between Kodiak's unrestricted checking account and either restricted account stays inside those totals and is not reported as a cash inflow or outflow.

---

## The Three Sections {/* #the-three-sections */}

### Operating Activities {/* #operating-activities */}

<Picture name="register" />

**Cash flows from operating activities** come from the entity's principal revenue-producing activities. They generally involve the items that make up net income and the changes in current assets and current liabilities. Inflows include cash received from customers and interest and dividends received. Outflows include cash paid to suppliers and employees, interest, income taxes, and other operating expenses.

Operating is also the default category: a cash flow that is not an investing or financing activity is operating. So ask about the other two sections first:

```drawing
id: FIG-FAR-00069
# Two questions, and the rest is operating
text: Two questions, in order. Is the cash for a long-term asset, a loan to someone else, or an investment that is not held for trading? If so, it is investing. Is it for the company's own stock, its dividends, or its own debt? If so, it is financing. If both answers are no, it is operating. Interest, paid or received, and dividends received are operating too.
slide: far/2.9/buckets/2
fork
- Is it for long-term assets, loans to others, or investments not for trading? | Yes > Investing
- Is it for the company's own stock, its dividends, or its own debt? | Yes > Financing
- (end) Operating
small Interest, paid or received, and dividends received are operating
```

<MultipleChoice id="MCQ-FAR-00109">

Under U.S. GAAP, which of the following cash flows should Bear Co. report as an operating activity?

- Cash paid for the principal portion of finance lease payments
  > Repaying the principal of a finance lease liability is a financing outflow. Only the interest portion of the payment is operating, like other interest paid.
- Cash paid to a lender as a penalty for prepaying a bank loan
  > Debt prepayment and extinguishment costs are financing outflows, because they are part of the cost of retiring the debt.
- Cash received from insurance for a delivery truck destroyed in a crash
  > Insurance proceeds are classified by the nature of the loss. A truck is property, plant, and equipment, so the proceeds are an investing inflow.
- [o] Cash received from selling debt securities held in a trading account
  > Securities bought specifically for resale and carried in a trading account are treated much like inventory, so the cash from buying and selling them is operating.

Operating activities are the entity's principal revenue-producing activities, and operating is also the default for cash flows that are not investing or financing. Trading securities are bought to be sold in the near term, so their purchases and sales are operating. The finance lease principal and the prepayment penalty relate to borrowing, so they are financing, and insurance on destroyed equipment follows the equipment into investing.

```drawing
id: FIG-FAR-01056
# Each cash flow follows what it is for
text: A table. Trading securities sold, What it is for: Resale, like inventory; Section: Operating. Finance lease principal, What it is for: Borrowing; Section: Financing. Prepayment penalty, What it is for: Borrowing; Section: Financing. Insurance on a wrecked truck, What it is for: Equipment; Section: Investing.
table Cash flow | What it is for | Section
- Trading securities sold | Resale, like inventory | __Operating__
- Finance lease principal | Borrowing | Financing
- Prepayment penalty | Borrowing | Financing
- Insurance on a wrecked truck | Equipment | Investing
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01527">

Polar Co. sells kitchen cabinets. During Year 2, it made the following cash payments, among others:

| Payment | Amount |
|---|---:|
| Settlement of a lawsuit brought by a customer | \$60,000 |
| Refunds to customers for returned cabinets | 15,000 |
| Donation to a local food bank | 10,000 |
| Loan to an officer, due in Year 4 | 20,000 |
| Purchase of a patent | 45,000 |

What total amount of these payments should Polar report as operating outflows in its Year 2 statement of cash flows?

- \$75,000
  > This leaves out the \$10,000 donation, as if giving money away were a financing activity. Financing covers a company's dealings with its own owners and creditors, and a food bank is neither.
- [o] \$85,000
  > The settlement (\$60,000), the refunds (\$15,000), and the donation (\$10,000) are neither investing nor financing activities, so all three are operating.
- \$105,000
  > This adds the \$20,000 loan to the officer: \$85,000 + \$20,000. A loan that Polar makes to someone else is an investment, so it is an investing outflow.
- \$130,000
  > This adds the \$45,000 paid for the patent: \$85,000 + \$45,000. A patent is a long-term asset, and buying one is an investing outflow.

Operating is the default category, so test each payment against the other two first. The loan to the officer and the patent are investing outflows, \$65,000 in all. The settlement, the refunds, and the donation buy no long-term asset, make no investment, and pay nothing to Polar's owners or lenders. That leaves operating activities: \$60,000 + \$15,000 + \$10,000 = \$85,000.

```drawing
id: FIG-FAR-01057
# Operating takes what the other two do not
text: Bars to compare. Operating, by default: $85,000: $60,000 (lawsuit), $15,000 (refunds) and $10,000 (gift). Investing: $65,000: $45,000 (patent) and $20,000 (loan to officer).
stack max=85000 Operating, by default: $85,000
- green 60000 $60,000 ;; Lawsuit
- green 15000 $15,000 ;; Refunds
- green 10000 $10,000 ;; Gift
stack max=85000 Investing: $65,000
- gray 45000 $45,000 ;; Patent
- gray 20000 $20,000 ;; Loan to officer
```

</MultipleChoice>

### Investing Activities {/* #investing-activities */}

**Cash flows from investing activities** come from acquiring and disposing of long-term assets and of investments that are not cash equivalents. Inflows include proceeds from selling property, plant, and equipment (PP&E), selling debt and equity securities of other entities, collecting the principal of loans made to others, and selling a business. Outflows are the reverse: buying PP&E, buying investments, making loans, and acquiring a business.

### Financing Activities {/* #financing-activities */}

**Cash flows from financing activities** come from obtaining resources from **owners** and **creditors**, returning resources to owners, and repaying amounts borrowed. Inflows include proceeds from issuing stock, bonds, and notes, and from bank borrowings. Outflows include repurchasing stock (treasury stock), paying dividends, repaying debt principal, and paying the principal portion of finance lease payments. Two details trip people up. Dividends are reported when **paid**, so dividends declared are adjusted for the change in dividends payable. And a finance lease payment is split: the principal portion is financing, while the interest portion is operating, like other interest paid.

<RealExample logos="dynegy" title="A loan reported as operating cash flow">

<Picture name="power-plant" />

The section matters because readers take operating cash flow as money that the business earned. In 2001, the energy company Dynegy reported \$300 million from a deal that it called Project Alpha as operating cash flow, which raised that year's figure by 37%. The SEC found that the \$300 million was really a loan, and money that a company borrows is financing. The change in total cash was the same either way, but a loan has to be paid back. In September 2002, Dynegy settled the SEC's case and paid \$3 million, without admitting or denying the findings ([SEC Litigation Release No. 17744](https://www.sec.gov/enforcement-litigation/litigation-releases/lr-17744)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00110">

Kodiak Corp. had the following transactions related to its debt and equity during Year 2:

| Transaction | Amount |
|---|---:|
| Face amount of bonds issued at 98 | \$500,000 |
| Cash dividends declared | 80,000 |
| Purchase of treasury stock | 40,000 |
| Finance lease payments, including \$9,000 of interest | 60,000 |
| Interest paid on the bonds | 20,000 |
| 10% stock dividend distributed, at fair value | 90,000 |

Dividends payable was \$15,000 at January 1, Year 2, and \$25,000 at December 31, Year 2. What amount should Kodiak report as net cash provided by financing activities for Year 2?

- \$309,000
  > This also subtracts the \$20,000 of interest paid on the bonds: \$329,000 - \$20,000. Under U.S. GAAP, interest paid is an operating cash flow, even though the bonds themselves are financing.
- \$319,000
  > This subtracts the \$80,000 of dividends declared: \$490,000 - \$80,000 - \$40,000 - \$51,000. Only the \$70,000 actually paid is a cash outflow; the \$10,000 increase in dividends payable was declared but not yet paid.
- [o] \$329,000
  > Bond proceeds of \$490,000, less dividends paid of \$70,000, treasury stock of \$40,000, and finance lease principal of \$51,000.
- \$339,000
  > This uses the bonds' \$500,000 face amount: \$500,000 - \$70,000 - \$40,000 - \$51,000. Bonds issued at 98 bring in \$490,000, and the financing inflow is the cash received.

| Kodiak Corp.: Financing Activities | Amount |
|---|---:|
| Proceeds from issuing bonds (\$500,000 × 98%) | \$490,000 |
| Dividends paid (\$80,000 declared - \$10,000 increase in dividends payable) | (70,000) |
| Purchase of treasury stock | (40,000) |
| Principal payments on finance lease (\$60,000 - \$9,000) | (51,000) |
| **Net cash provided by financing activities** | **\$329,000** |

The \$20,000 of bond interest and the \$9,000 of lease interest are operating outflows. The stock dividend moves amounts within equity and uses no cash, so it is not reported at all.

```drawing
id: FIG-FAR-01058
# Only the cash that moved, and only the principal
text: A running total: Bonds, at 98, $490,000; dividends paid, minus $70,000; treasury stock, minus $40,000; lease principal, minus $51,000; financing cash, $329,000.
bridge h=360 $
- (start) Bonds, // at 98 | 490000
- Dividends // paid | -70000
- Treasury // stock | -40000
- Lease // principal | -51000
- (total) Financing // cash | 329000
[phone]
table | Amount
- Bonds, at 98 | $490,000
- Dividends paid | (70,000)
- Treasury stock | (40,000)
- Lease principal | (51,000)
- (total) Financing cash | $329,000
```

</MultipleChoice>

### Classifications That Are Easy to Get Wrong {/* #classifications-that-are-easy-to-get-wrong */}

A few classifications run against intuition, and they are tested constantly:

| Transaction | Section | Why |
|---|---|---|
| **Interest paid** | **Operating** | U.S. GAAP treats interest as a cost of operations, even though the debt is financing |
| Interest and dividends received | Operating | They are returns on investments that enter net income |
| **Dividends paid** | **Financing** | They are distributions to owners, not expenses |
| Income taxes paid | Operating | U.S. GAAP does not allocate taxes to investing or financing |
| Principal portion of finance lease payments | Financing | Repayment of a liability |
| Operating lease payments | Operating | Single lease cost in net income |
| Purchases and sales of trading securities | Generally operating | Classified by nature and purpose; securities bought for trading are operating |
| Distributions from an equity method investee | Operating (return on investment) or investing (return of investment) | Depends on whether the distribution represents earnings |
| Debt prepayment or extinguishment costs | Financing | Part of retiring the debt |
| Debt issue costs paid, such as the lawyers' fees for a bond issue | Financing | Part of raising the debt |
| Paying off a zero-coupon bond at maturity | Financing for the amount borrowed, operating for the rest | The rest is the interest that built up since the bond was issued |
| Principal paid on a note to a supplier of inventory, short-term or long-term | Operating | It pays for goods bought to sell |
| Insurance proceeds | Based on the nature of the loss | Operating for an inventory loss; investing for destroyed PP&E |
| Settling a lawsuit, giving to charity, or refunding customers | Operating | Neither an investing nor a financing activity |
| Crypto assets received from customers as payment and sold nearly immediately | Operating | The sale proceeds are in substance collections from customers |
| Bank overdrafts (not offset against an unrestricted balance at the same bank) | Financing | In substance a short-term bank borrowing |
| Cash paid to tax authorities for shares withheld to cover employees' taxes on share-based awards | Financing | Treated like a share repurchase under GAAP |

The cash side of a journal entry gives the amount, and the other account usually gives the classification. When Kodiak Corp. debits Equipment and credits Cash for \$80,000, the \$80,000 is an investing outflow. When it debits Cash and credits Bonds Payable, the inflow is financing. When it collects \$25,000 of principal on a note receivable from another company, the inflow is investing; the interest it collects on the same note is operating.

<Picture name="far/2.10/wrong-tray" />

The rule covers interest that is capitalized, too. When Kodiak pays \$3,000 of interest while a shop is being built, and the \$3,000 becomes part of the shop's cost, the entry debits Building rather than Interest Expense, and the payment is an investing outflow. The rule fails when two different things share one account. A customer's note and a loan made to a supplier are both notes receivable, so the entry for a collection looks the same for either one, and the section depends on where the note came from.

Not-for-profit entities use the same three sections, with one notable difference: cash contributions that donors restrict for long-term purposes, such as buying a building or adding to an endowment, are financing inflows. The [not-for-profit accounting](../specialized-reporting/not-for-profit-financial-statements.md) chapter covers their statement of cash flows.

<MultipleChoice id="MCQ-FAR-00111">

Polar Co. had the following cash transactions during Year 2:

| Transaction | Amount |
|---|---:|
| Purchase of equipment | \$150,000 |
| Proceeds from sale of land with a carrying amount of \$40,000 | 55,000 |
| Loan made to a supplier | 30,000 |
| Collection of principal on a note receivable from another company | 20,000 |
| Interest collected on that note | 3,000 |
| Purchase of a Treasury bill maturing in 60 days | 25,000 |
| Cash dividends paid to Polar's stockholders | 18,000 |

What amount should Polar report as net cash used in investing activities for Year 2?

- \$102,000
  > This counts the \$3,000 of interest collected as an investing inflow: \$105,000 - \$3,000. Under U.S. GAAP, interest received is an operating cash flow, even though collecting the note's principal is investing.
- [o] \$105,000
  > The equipment purchase (\$150,000) and the loan to the supplier (\$30,000) are outflows; the land sale proceeds (\$55,000) and the principal collected (\$20,000) are inflows.
- \$120,000
  > This reports only the land's \$40,000 carrying amount in investing: \$180,000 - \$40,000 - \$20,000. The full \$55,000 of proceeds is the investing inflow; the indirect method removes the \$15,000 gain from net income so it is not counted twice.
- \$130,000
  > This treats the Treasury bill as an investment: \$105,000 + \$25,000. A bill bought with 60 days to maturity is a cash equivalent, so buying it moves cash within cash and cash equivalents and is not a cash flow.

Investing outflows of \$180,000 (\$150,000 + \$30,000) less investing inflows of \$75,000 (\$55,000 + \$20,000) leave net cash used in investing activities of \$105,000. The interest collected is an operating inflow, the dividends paid are a financing outflow, and the Treasury bill purchase is not reported at all, because the statement explains the change in cash and cash equivalents together.

```drawing
id: FIG-FAR-01059
# Cash put into investments, less the cash that came back
text: A running total: Equipment bought, $150,000; loan to supplier, plus $30,000; land sold, minus $55,000; note collected, minus $20,000; net cash used, $105,000.
bridge h=360 $
- (start) Equipment // bought | 150000
- Loan to // supplier | +30000
- Land // sold | -55000
- Note // collected | -20000
- (total) Net cash // used | 105000
[phone]
table | Amount
- Equipment bought | $150,000
- Loan to supplier | 30,000
- Land sold | (55,000)
- Note collected | (20,000)
- (total) Net cash used | $105,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00112">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, received the following cash contributions during Year 2:

| Contribution | Amount |
|---|---:|
| Gifts with no donor restrictions | \$400,000 |
| Gift the donor restricted to building a new community center | 250,000 |
| Gift the donor requires to be held as a permanent endowment | 500,000 |
| Gift the donor restricted to the current year's literacy program | 60,000 |

What amount should Bruin report as financing inflows from these contributions in its Year 2 statement of cash flows?

- \$500,000
  > This counts only the endowment gift. A gift restricted to acquiring a long-lived asset, such as the community center, is also restricted for a long-term purpose and is a financing inflow.
- [o] \$750,000
  > The building gift (\$250,000) and the endowment gift (\$500,000) are restricted by their donors for long-term purposes, so both are financing inflows.
- \$810,000
  > This adds the literacy program gift: \$750,000 + \$60,000. Its restriction is for a current operating purpose, not a long-term one, so the cash is an operating inflow.
- \$1,210,000
  > This treats every contribution as financing: \$400,000 + \$250,000 + \$500,000 + \$60,000. Gifts without donor restrictions, like gifts for current programs, are operating inflows.

Not-for-profit entities use the same three sections as businesses, with one notable difference: cash contributions that donors restrict for long-term purposes, such as acquiring a building or adding to an endowment, are financing inflows. Bruin reports \$250,000 + \$500,000 = \$750,000 in financing. The \$400,000 of unrestricted gifts and the \$60,000 for the current year's program are operating inflows.

```drawing
id: FIG-FAR-01060
# Only gifts for the long term are financing
text: Questions in order. Did the donor restrict the gift? If no: Operating: $400,000. Is it for a long-term purpose, such as a building or an endowment? If no: Operating: $60,000. At the end: Financing: $750,000.
fork
- Did the donor restrict the gift? | No > Operating: $400,000
- Is it for a long-term purpose, such as a building or an endowment? | No > Operating: $60,000
- (end) Financing: $750,000
```

</MultipleChoice>

#### Receivables From Customers Versus Loans {/* #receivables-from-customers-versus-loans */}

Cash collected on a receivable is classified by where the receivable came from. An account or note receivable that arose from selling goods or services to a customer belongs to operating activities, whatever its term: collecting a two-year note that a customer signed for inventory is a collection from a customer, just like collecting an account receivable. A loan the entity made to someone else, such as a supplier, an officer, or another company, is an investment, so making it is an investing outflow and collecting its principal is an investing inflow. The interest on either kind of receivable is operating.

<Picture name="bank" />

The same logic covers receivables turned into cash before they are due. When an entity sells trade receivables to a factor in a transfer accounted for as a sale, the cash it receives is treated like a collection from customers, an operating inflow. When it instead borrows from a bank and pledges its receivables as collateral, the receivables stay on its books, and the cash is a financing inflow, the proceeds of a loan.

A note that the entity signs to pay for its own inventory is the mirror image of a customer's note. The principal it pays to a supplier of goods for resale, or of materials to make them, is an operating outflow, whether the note is short-term or long-term, because it is a payment for goods. If the entity borrows the money from a bank instead, the loan is an ordinary borrowing: financing when it comes in, financing when it is repaid, and operating when the cash goes to the supplier.

During Year 2, Bear Co. collects \$45,000 of principal on a two-year note that a dealer signed for equipment Bear manufactures and sells: operating. It also collects \$20,000 of principal on a loan it made to a supplier: investing. And it sells \$50,000 of trade receivables to a factor without recourse for \$48,000, in a transfer accounted for as a sale: \$48,000 operating.

<RealExample logos="caterpillar" title="What dealers owe moves to operating">

<Picture name="excavator" />

Caterpillar sells its machines to dealers, and its own finance company carries what the dealers owe. It used to report those receivables in investing activities. In 2004, after the SEC's staff raised concerns about how companies with finance subsidiaries reported such cash flows, Caterpillar moved them, for the earlier years too: "The reclassification properly classifies cash receipts from the sale of inventory as operating activities." The effect on 2003 was large. Net cash from operating activities went from \$2.1 billion provided to \$5.6 billion used, and investing activities went from \$2.8 billion used to \$4.9 billion provided. The change in cash, an increase of \$33 million, stayed as it was. (Operating activities ended up that low because Caterpillar sold part of its receivables to investors, and what it collected on the part that it kept still counted as investing.) ([annual report for 2004, Note 2](https://www.sec.gov/Archives/edgar/data/18230/000001823005000218/ex13.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00113">

Panda Industries had the following cash inflows during Year 2:

| Inflow | Amount |
|---|---:|
| Principal collected on a two-year note received from a customer for a sale of inventory | \$60,000 |
| Principal collected on a loan Panda made to a supplier | 40,000 |
| Cash received from a factor for trade receivables with a face amount of \$100,000, sold without recourse in a transfer accounted for as a sale | 95,000 |
| Bank loan secured by a pledge of trade receivables | 70,000 |

What total amount of these inflows should Panda report in operating activities for Year 2?

- \$95,000
  > This treats the customer's two-year note as investing because of its term, counting only the \$95,000 from the factor. A note received from a customer in a sale arises from operations, so collecting it is operating whatever its term.
- [o] \$155,000
  > The \$60,000 collected on the customer's note and the \$95,000 received from the factor are both collections from customers, which are operating inflows.
- \$195,000
  > This adds the \$40,000 collected on the supplier loan: \$155,000 + \$40,000. Making and collecting loans to others are investing activities.
- \$225,000
  > This adds the \$70,000 bank loan, as if pledging receivables were a sale: \$155,000 + \$70,000. The receivables stay on Panda's books, and the cash is borrowed, a financing inflow.

Operating inflows are the \$60,000 collected on the note from the customer and the \$95,000 of cash received from the factor, \$155,000 in total. The \$5,000 by which the receivables' face amount exceeded the cash is a loss on the sale, not a cash flow. The \$40,000 collected on the supplier loan is an investing inflow, and the \$70,000 borrowed against pledged receivables is a financing inflow.

```drawing
id: FIG-FAR-01061
# Cash from customers is operating, even through a factor
text: Bars to compare. Operating: $155,000: $60,000 (customer's note) and $95,000 (from the factor). Investing: $40,000 (supplier loan). Financing: $70,000 (bank loan).
stack max=155000 Operating: $155,000
- green 60000 $60,000 ;; Customer's note
- green 95000 $95,000 ;; From the factor
stack max=155000 Investing
- gray 40000 $40,000 ;; Supplier loan
stack max=155000 Financing
- gray 70000 $70,000 ;; Bank loan
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01528">

In Year 1, Grizzly Inc. signed a two-year note to a supplier for inventory. It also borrowed cash from a bank on a two-year note and used the cash to buy other inventory. How should Grizzly classify the principal that it pays on the supplier's note and on the bank's note, respectively, in its Year 3 statement of cash flows?

- [o] Operating; financing
  > The supplier is being paid for goods bought to sell, which is operating whatever the note's term. The bank is being repaid money that Grizzly borrowed, which is financing.
- Financing; financing
  > This treats the supplier's note as borrowing because it has a two-year term. The term does not matter: principal paid to a supplier of goods for resale is a payment for the goods.
- Operating; operating
  > This looks at what the bank's money bought. The payment for that inventory was an operating outflow in Year 1. Repaying the bank is a separate cash flow, the repayment of a loan.
- Investing; financing
  > This treats the inventory like equipment or another long-term asset. Grizzly bought it to sell, so paying the supplier for it is operating, however long the supplier waits for the money.

A note to a supplier of inventory pays for goods, so its principal is an operating outflow, whether the note is short-term or long-term. A bank loan is an ordinary borrowing, even when the cash goes to buy inventory: a financing inflow in Year 1, an operating outflow when Grizzly paid for the goods, and a financing outflow when it repaid the bank in Year 3. The interest on both notes is operating.

```drawing
id: FIG-FAR-01062
# A debt to the supplier is not a debt to the bank
text: A table. Year 1: signs the note, Supplier's note: No cash; Bank's note: Financing inflow. Year 1: gets the goods, Supplier's note: No cash; Bank's note: Operating outflow. Year 3: pays the principal, Supplier's note: Operating outflow; Bank's note: Financing outflow.
table | Supplier's note | Bank's note
- Year 1: signs the note | No cash | Financing inflow
- Year 1: gets the goods | No cash | Operating outflow
- (total) Year 3: pays the principal | __Operating__ outflow | __Financing__ outflow
```

</MultipleChoice>

#### Distributions From Equity Method Investees {/* #distributions-from-equity-method-investees */}

An investor that uses the equity method includes its share of the investee's earnings in net income, but no cash arrives until the investee pays a distribution. Under the indirect method, the investor therefore **subtracts** its equity in the investee's earnings and **adds** the distributions it received that are returns on its investment. If Bear Co. reports \$60,000 of equity in the earnings of Polar Co. and receives \$25,000 of dividends from Polar, the net adjustment to net income is a \$35,000 subtraction.

<Picture name="shareholders" />

A distribution is either a return **on** the investment, an operating inflow, or a return **of** the investment, an investing inflow. The investor elects one of two approaches as an accounting policy. Under the **cumulative earnings approach**, distributions are operating unless the investor's cumulative distributions received, less distributions classified as returns of investment in earlier periods, exceed its cumulative equity in earnings. When they do, the current distribution, up to that excess, is a return of investment and is investing. Under the **nature of the distribution approach**, the investor classifies each distribution by the nature of the investee activity that generated it, when it has the information to do so, and otherwise uses the cumulative earnings approach for that investee.

Suppose Bear's equity in Polar's earnings was \$40,000 in Year 1 and \$20,000 in Year 2, and Bear received distributions of \$30,000 in Year 1 and \$45,000 in Year 2. Under the cumulative earnings approach, the Year 1 distribution is operating. In Year 2, cumulative distributions of \$75,000 exceed cumulative earnings of \$60,000 by \$15,000, so \$15,000 of the Year 2 distribution is investing and the other \$30,000 is operating.

```drawing
id: FIG-FAR-00070
# The distributions go past the earnings
text: Two bars with the same scale. Bear's share of Polar's earnings is $40,000 in Year 1 and $20,000 in Year 2, or $60,000. Its distributions are $30,000 in Year 1 and $45,000 in Year 2, or $75,000. Of the Year 2 distribution, $30,000 falls within the $60,000 and is operating, and the $15,000 past it is investing.
slide: far/2.9/loans/4
stack max=75000 Bear's share of the earnings so far: $60,000
- gray 40000 $40,000 ;; Year 1
- gray 20000 $20,000 ;; Year 2
stack max=75000 Its distributions so far: $75,000
- gray 30000 $30,000 ;; Year 1: // operating
- green 30000 $30,000 ;; Year 2: // operating
- dark 15000 $15,000 ;; __Year 2: // investing__
```

<MultipleChoice id="MCQ-FAR-00114">

Grizzly Inc. accounts for its 30% interest in Polar Co. by the equity method. For Year 2, Polar reported net income of \$400,000 and paid dividends of \$100,000. Grizzly's cumulative equity in Polar's earnings exceeds the distributions it has received. Under the indirect method, what net adjustment to net income should Grizzly make in operating activities for its investment in Polar? (Amounts in parentheses are subtracted.)

- (\$300,000)
  > This uses all of Polar's net income and dividends: -\$400,000 + \$100,000. Grizzly's net income includes only its 30% share of Polar's earnings, and it received only 30% of the dividends.
- (\$150,000)
  > This subtracts the \$30,000 of dividends received as well as the equity in earnings: -\$120,000 - \$30,000. The dividends are cash received, so they are added back.
- (\$120,000)
  > This removes the \$120,000 equity in earnings (30% × \$400,000) but leaves the dividends out of operating activities. Distributions that are returns on the investment are operating inflows.
- [o] (\$90,000)
  > The \$120,000 equity in Polar's earnings is subtracted because it brought in no cash, and the \$30,000 of dividends received, a return on the investment, is added.

Grizzly's equity in Polar's earnings is \$120,000 (\$400,000 × 30%), and the dividends it received are \$30,000 (\$100,000 × 30%). Because cumulative earnings exceed cumulative distributions, the whole \$30,000 is a return on the investment and an operating inflow. The net adjustment is -\$120,000 + \$30,000 = -\$90,000, which is the amount by which Grizzly's share of Polar's earnings exceeded the cash it received.

```drawing
id: FIG-FAR-01063
# Most of Grizzly's share of earnings brought in no cash
text: A bar. Grizzly's 30% of Polar's earnings: $120,000: $30,000 (received as dividends) and $90,000 (not received, so taken out of net income).
stack max=120000 Grizzly's 30% of Polar's earnings: $120,000
- gray 30000 $30,000 ;; Received // as dividends
- green 90000 $90,000 ;; Not received, // so taken out of net income
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00115">

Since January 1, Year 1, Kodiak Corp. has held 40% of Cub Entertainment, an equity method investment. Its equity in Cub's earnings was \$50,000 for Year 1 and \$10,000 for Year 2, and it received distributions of \$35,000 in Year 1 and \$40,000 in Year 2. Under the cumulative earnings approach, what amounts of the Year 2 distribution should Kodiak report in operating and in investing activities, respectively?

- \$0; \$40,000
  > This treats the whole Year 2 distribution as a return of investment because it exceeds Year 2 earnings. Under the cumulative earnings approach, only the excess of cumulative distributions over cumulative earnings is investing.
- \$10,000; \$30,000
  > This compares the distribution with Year 2 earnings alone. The cumulative earnings approach compares cumulative distributions with cumulative earnings since the investment was acquired.
- [o] \$25,000; \$15,000
  > Cumulative distributions of \$75,000 exceed cumulative earnings of \$60,000 by \$15,000, so that much of the Year 2 distribution is investing and the other \$25,000 is operating.
- \$40,000; \$0
  > This treats the whole distribution as a return on the investment. By the end of Year 2, Kodiak has received \$15,000 more than its cumulative share of Cub's earnings, and that excess is a return of investment.

Cumulative equity in earnings is \$60,000 (\$50,000 + \$10,000), and cumulative distributions are \$75,000 (\$35,000 + \$40,000); none was classified as a return of investment before Year 2. The \$15,000 excess is a return of investment, reported in investing, and the other \$25,000 of the Year 2 distribution is operating. The whole Year 1 distribution was operating, because \$35,000 did not exceed \$50,000 of earnings.

```drawing
id: FIG-FAR-01064
# The Year 2 cash runs $15,000 past the earnings
text: Bars to compare. Kodiak's share of the earnings so far: $60,000: $50,000 (Year 1) and $10,000 (Year 2). Distributions so far: $75,000: $35,000 (Year 1), $25,000 (Year 2: operating) and $15,000 (Year 2: investing).
stack max=75000 Kodiak's share of the earnings so far: $60,000
- gray 50000 $50,000 ;; Year 1
- gray 10000 $10,000 ;; Year 2
stack max=75000 Distributions so far: $75,000
- gray 35000 $35,000 ;; Year 1
- green 25000 $25,000 ;; Year 2: // operating
- dark 15000 $15,000 ;; Year 2: // investing
```

</MultipleChoice>

#### One Year, Item by Item {/* #one-year-item-by-item */}

<Picture name="sled-shop" />

Kodiak Corp. sells snowmobiles. Its cash, including restricted cash, was \$45,000 at January 1, Year 2, and \$100,000 at December 31. Its everyday business (what customers paid at the counter, less what went to suppliers, employees, and the tax authorities) brought in \$90,000. The rest of the year is a list of items that are easy to misplace, and none of them is part of the \$90,000. Two of the rules behind it come later in this chapter: an asset that is paid for after it arrives (see [Payables for Equipment](#payables-for-equipment)) and a purchase without cash (see [Supplemental Disclosures](#supplemental-disclosures)).

| What happened in Year 2 | Operating | Investing | Financing |
|---|---:|---:|---:|
| Everyday business | \$90,000 | | |
| Interest paid on its loans | (12,000) | | |
| Interest received, \$2,000, and dividends received, \$5,000 | 7,000 | | |
| Dividends paid to its own shareholders | | | (\$10,000) |
| Principal collected on a two-year note from a ski lodge that bought snowmobiles | 20,000 | | |
| Principal paid on a two-year note to the maker of the snowmobiles | (15,000) | | |
| Loan made to a repair shop | | (\$30,000) | |
| Snow groomer bought in November for \$40,000: \$25,000 paid in December, \$15,000 due in January | | (25,000) | |
| Shop bought for \$200,000: \$40,000 in cash and a \$160,000 mortgage note to the seller | | (40,000) | |
| Principal paid on the mortgage | | | (8,000) |
| Warehouse worth \$90,000 acquired by issuing common stock | | | |
| Shares bought to sell within days, held for trading | (10,000) | | |
| Bank loan of \$60,000, less \$2,000 paid to lawyers to arrange it | | | 58,000 |
| \$20,000 moved to a restricted account that the bank requires | | | |
| Distribution of \$30,000 from a ski school that it owns 30% of (equity method), \$20,000 of it within cumulative earnings | 20,000 | 10,000 | |
| **Total** | **\$100,000** | **(\$85,000)** | **\$40,000** |

The three totals add up to \$55,000, the change in cash. In the statement itself, the loan and its issue costs are two lines, \$60,000 in and \$2,000 out, because cash flows are reported gross. Two items have no amount at all. The warehouse moved no cash, and the restricted account is part of the cash that the statement explains. In the supplemental disclosures, Kodiak reports \$265,000 of noncash investing and financing activities: the \$160,000 mortgage, the \$90,000 of stock, and the \$15,000 that it still owes for the groomer.

What would a mistake have done? Each of these is common:

| The mistake | Operating | Investing | Financing | Change in cash |
|---|---:|---:|---:|---:|
| None | \$100,000 | (\$85,000) | \$40,000 | \$55,000 |
| Interest paid shown in financing | 112,000 | (85,000) | 28,000 | 55,000 |
| The lodge's note shown in investing | 80,000 | (65,000) | 40,000 | 55,000 |
| The supplier's note shown in financing | 115,000 | (85,000) | 25,000 | 55,000 |
| Trading shares shown in investing | 110,000 | (95,000) | 40,000 | 55,000 |
| The whole distribution shown in operating | 110,000 | (95,000) | 40,000 | 55,000 |
| Debt issue costs shown in operating | 98,000 | (85,000) | 42,000 | 55,000 |
| The mortgage shown as cash in and cash out | 100,000 | (245,000) | 200,000 | 55,000 |
| The stock shown as cash in and cash out | 100,000 | (175,000) | 130,000 | 55,000 |
| All eight at once | 125,000 | (335,000) | 265,000 | 55,000 |

<Picture name="coin-move" />

Every line has the same last column. A statement whose total agrees with the change in cash can still have every section wrong, so the total is no test of the classification. An error in the last column means something else, such as an amount that was left out or counted twice, an adjustment with the wrong sign, or a line for a transfer between two of the entity's own cash accounts. Had Kodiak shown the \$20,000 that it moved to the restricted account as an investing outflow, its statement would have explained only \$35,000.

It happens to real companies too. In November 2026, CONX Corp., a small public company in Colorado, reported that its statement of cash flows for 2024 "should be restated and should no longer be relied upon." It kept its money in investments that counted as cash equivalents. It had taken the interest that it earned on them out of operating activities, and shown the same amount in investing activities as sales of marketable securities. That broke two rules at once: interest received is operating, and money that moves between cash and cash equivalents is not a cash flow. By the company's estimate, about \$5.9 million was in the wrong section. Moving it would take operating activities from about \$4.9 million used to about \$1.0 million provided. Net income, total assets, and the change in cash were the same as before ([Form 8-K, November 13, 2026](https://www.sec.gov/Archives/edgar/data/0001823000/000110465926127076/tm2629424d1_8k.htm)).

<MultipleChoice id="MCQ-FAR-01529">

Bear Co. had the following cash receipts and payments related to its debt during Year 2:

| Item | Amount |
|---|---:|
| Proceeds of a five-year bank loan | \$300,000 |
| Lawyers' fees to arrange the bank loan | 6,000 |
| Interest paid on the bank loan | 9,000 |
| Payment at maturity of zero-coupon bonds that Bear had issued for \$150,000 | 200,000 |

What amount should Bear report as net cash provided by financing activities for Year 2?

- \$94,000
  > This puts the whole \$200,000 paid on the zero-coupon bonds in financing: \$300,000 - \$6,000 - \$200,000. Bear borrowed only \$150,000. The other \$50,000 is interest that built up over the bonds' life, an operating outflow.
- \$135,000
  > This also subtracts the \$9,000 of interest paid on the bank loan: \$144,000 - \$9,000. Interest paid is operating, even though the loan itself is financing.
- [o] \$144,000
  > The loan brought in \$300,000. The \$6,000 of fees to arrange it and the \$150,000 that Bear had borrowed on the zero-coupon bonds are financing outflows.
- \$150,000
  > This leaves the \$6,000 of lawyers' fees out of financing: \$300,000 - \$150,000. Debt issue costs are part of raising the debt, so paying them is a financing outflow.

| Bear Co.: Financing Activities | Amount |
|---|---:|
| Proceeds of bank loan | \$300,000 |
| Payment of debt issue costs | (6,000) |
| Repayment of zero-coupon bonds, amount borrowed | (150,000) |
| **Net cash provided by financing activities** | **\$144,000** |

A zero-coupon bond pays all of its interest at maturity, so the payment is split: the \$150,000 borrowed is financing, and the \$50,000 of interest is operating. The \$9,000 of interest on the bank loan is operating too.

```drawing
id: FIG-FAR-01065
# A zero-coupon bond pays all of its interest at the end
text: A bar. What Bear paid when the bonds matured: $200,000: $150,000 (the amount borrowed: financing) and $50,000 (interest: operating).
stack max=200000 What Bear paid when the bonds matured: $200,000
- green 150000 $150,000 ;; The amount borrowed: financing
- gray 50000 $50,000 ;; Interest: // operating
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01530">

Panda Industries checks a draft of its Year 2 statement of cash flows by comparing the net change in cash, cash equivalents, and restricted cash that the draft shows with the change in the balances themselves. Which of the following errors, by itself, would cause the two amounts to differ?

- Reporting interest paid on a bank loan as a financing outflow
  > This moves an outflow from operating to financing. Both sections are wrong, but every dollar is still in the statement once, so the total does not change.
- Reporting the costs of issuing bonds as an operating outflow
  > Debt issue costs are financing outflows, so two sections are wrong by the same amount in opposite directions. The total is the same.
- Reporting a building bought with a note to the seller as cash borrowed and cash spent
  > No cash moved, so neither line belongs in the statement. But the false inflow and the false outflow are equal, so they cancel in the total.
- [o] Reporting a transfer of cash to a restricted account as an investing outflow
  > Restricted cash is part of the total that the statement explains, so the transfer did not change it. A line for the transfer makes the draft show an outflow that never happened.

An amount in the wrong section leaves the total alone, and so does an inflow and an equal outflow that should not be there. That is why a statement that agrees with the change in cash can still be misclassified. The total goes wrong when the statement has a single line for something that did not change cash, such as a transfer between the entity's own cash accounts, or when it leaves out an amount, counts one twice, or gives one the wrong sign.

```drawing
id: FIG-FAR-01066
# A wrong section does not change the total
text: A table. Bond issue costs in operating: None: still counted once. False inflow and equal outflow: None: they cancel. Transfer shown as an outflow: Too low by the transfer.
table Error | Effect on the total
- Bond issue costs in operating | None: still counted once
- False inflow and equal outflow | None: they cancel
- Transfer shown as an outflow | __Too low by the transfer__
```

</MultipleChoice>

---

## The Indirect Method {/* #the-indirect-method */}

<Picture name="report" />

The **indirect method** starts with **net income** and adjusts it to cash from operations. It is the method used by almost all companies in practice and the one most often tested. The adjustments fall into three groups:

1. **Add back noncash expenses**, such as depreciation, amortization, and depletion. They reduced net income but used no cash.
2. **Remove gains and losses on investing and financing transactions.** Subtract gains and add back losses, because the **total** cash from the transaction, such as the proceeds from selling equipment, is reported in investing or financing.
3. **Adjust for changes in operating assets and liabilities**, including deferred taxes and unearned revenue:

| Change in Operating Asset or Liability                                    | Effect on Cash from Operations |
| ------------------------------------------------------------------------- | ------------------------------ |
| Operating asset **increases** (for example, accounts receivable goes up)    | **Subtract**                   |
| Operating asset **decreases** (for example, inventory goes down)            | **Add**                        |
| Operating liability **increases** (for example, accounts payable goes up)   | **Add**                        |
| Operating liability **decreases** (for example, wages payable goes down)    | **Subtract**                   |

The logic is that a growing operating asset means cash was tied up (sales were made but not collected), while a growing operating liability means cash was conserved (expenses were recognized but not yet paid).

Not every current account is an operating account, and not every operating account is current:

- **Excluded non-operating current items:** Changes in short-term bank debt, current maturities of long-term debt, dividends payable, payables to equipment vendors, and non-trading investments (such as available-for-sale or held-to-maturity securities) are **excluded** from the operating section because they relate to financing or investing activities.
- **Included noncurrent operating items:** Changes in deferred tax assets and liabilities, operating lease right-of-use assets and lease liabilities, long-term operating receivables, and long-term deferred revenue are **included** in the operating section because they relate to operating activities even though they sit outside current assets and current liabilities.

:::tip[Remember CLAD]

**C**urrent (and noncurrent) **operating** asset and liability changes; **L**osses added back and gains subtracted; **A**mortization, depreciation, and depletion added back; **D**eferred items, such as deferred taxes and unearned revenue, adjusted for their change.

:::

Bear Co. reports net income of \$180,000 for the year, along with the following:

```statement
Bear Co.
Statement of Cash Flows (Partial)
Year Ended December 31

| Amount
Cash flows from operating activities:
  Net income | $180,000
  Adjustments to reconcile net income to net cash provided by operating activities:
    Depreciation expense | 45,000
    Amortization of patent | 5,000
    Gain on sale of equipment | (12,000)
    Loss on sale of investment | 8,000
    Increase in accounts receivable | (25,000)
    Decrease in inventory | 15,000
    Increase in accounts payable | 10,000
    Decrease in wages payable | (3,000)
    Increase in deferred tax liability | 7,000
---
      Net cash provided by operating activities | $230,000
```

Depreciation is not a source of cash. It is added back only because it was subtracted to arrive at net income without using any cash.

The gain surprises more people. Suppose that Bear's equipment had a carrying amount of \$30,000 and sold for \$42,000. All \$42,000 is an investing inflow, and the \$12,000 gain is part of it. Net income holds the same \$12,000, so Bear subtracts it in operating activities. Otherwise, the statement would count that cash twice.

```drawing
id: FIG-FAR-00071
# The $12,000 gain is already in investing
text: A bar of the $42,000 that Bear Co. received for its equipment, all of it in investing. The first $30,000 is the equipment's carrying amount. The other $12,000 is the gain, which is also in net income and so comes out of operating.
slide: far/2.11/gains/3
stack max=42000 $42,000 from the sale, all in investing
- gray 30000 $30,000 ;; Carrying amount
- green 12000 $12,000 ;; The gain, also // in net income
```

<RealExample logos="netflix" title="A profit, and cash flowing out">

<Picture name="film-crew" />

The adjustments can turn a profit into a cash outflow. In 2019, Netflix had net income of about \$1.9 billion, yet its operating activities used about \$2.9 billion of cash ([Form 10-K for 2019](https://www.sec.gov/Archives/edgar/data/1065280/000106528020000040/R5.htm)). The cost of its shows reaches the income statement a piece at a time, as amortization, which was \$9.2 billion that year. But it paid \$14.6 billion for shows in the same year, and Netflix reports those payments in operating activities:

```drawing
id: FIG-FAR-00072
# Netflix paid for its shows before it expensed them
text: Netflix's 2019 net income of $1.9 billion, plus $9.2 billion of amortization of its shows, less $14.6 billion paid for shows, plus $0.6 billion for everything else, comes to negative $2.9 billion of cash from operating activities.
slide: far/2.11/real/2
bridge h=380 max=12 min=-4 $
- (start) Net income | 1.9
- Shows, // amortized | +9.2
- Shows, // paid for | -14.6
- Everything // else | +0.6
- (total) Operating // cash | -2.9
small In billions of dollars, rounded. "Everything else" is our sum.
[phone]
table Netflix | 2019
- Net income | $1.9
- Shows, amortized | +9.2
- Shows, paid for | -14.6
- Everything else | +0.6
- (total) Operating cash | -$2.9
small In billions of dollars, rounded. "Everything else" is our sum.
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00116">

Grizzly Inc. reported net income of \$400,000 for Year 2. The following information also relates to Year 2:

| Item | Amount |
|---|---:|
| Depreciation expense | \$70,000 |
| Gain on sale of equipment | 25,000 |
| Increase in accounts receivable | 40,000 |
| Decrease in inventory | 30,000 |
| Decrease in accounts payable | 15,000 |
| Increase in income taxes payable | 10,000 |
| Cash dividends paid | 50,000 |

What amount should Grizzly report as net cash provided by operating activities for Year 2 under the indirect method?

- \$370,000
  > This subtracts the \$30,000 decrease in inventory: \$430,000 - \$60,000. A decrease in a current asset means less cash was tied up in inventory, so it is added to net income.
- \$380,000
  > This subtracts the \$50,000 of dividends paid: \$430,000 - \$50,000. Dividends paid are a financing outflow and do not belong in the operating section.
- [o] \$430,000
  > Net income of \$400,000, plus depreciation of \$70,000, less the \$25,000 gain, less the \$40,000 increase in receivables, plus the \$30,000 decrease in inventory, less the \$15,000 decrease in payables, plus the \$10,000 increase in taxes payable.
- \$480,000
  > This adds the \$25,000 gain instead of subtracting it: \$430,000 + \$50,000. The gain is part of the sale proceeds, which are reported in investing activities, so it is removed from net income.

| Grizzly Inc.: Operating Activities | Amount |
|---|---:|
| Net income | \$400,000 |
| Depreciation expense | 70,000 |
| Gain on sale of equipment | (25,000) |
| Increase in accounts receivable | (40,000) |
| Decrease in inventory | 30,000 |
| Decrease in accounts payable | (15,000) |
| Increase in income taxes payable | 10,000 |
| **Net cash provided by operating activities** | **\$430,000** |

The dividends paid appear in the financing section, not here.

```drawing
id: FIG-FAR-01067
# Assets and liabilities pull cash in opposite ways
text: A table. An asset, Went up: Receivables: -$40,000; Went down: Inventory: +$30,000. A liability, Went up: Taxes payable: +$10,000; Went down: Accounts payable: -$15,000.
table | Went up | Went down
- An asset | Receivables: __-$40,000__ | Inventory: +$30,000
- A liability | Taxes payable: +$10,000 | Accounts payable: __-$15,000__
```

</MultipleChoice>

### Other Operating Adjustments {/* #other-operating-adjustments */}

Three noncash items show up frequently in indirect-method questions and catch candidates who rely on a short list:

- **Credit loss expense and gross vs. net accounts receivable.** Credit loss expense reduces net income without using cash. If the operating section uses the change in **gross** accounts receivable, credit loss expense is added back as a noncash expense, and gross accounts receivable must also be adjusted for actual write-offs (which lowered gross receivables without bringing in cash). Most statements instead use the change in **net** accounts receivable (gross accounts receivable minus the allowance for credit losses). Because credit loss expense already reduced net accounts receivable, using the change in net accounts receivable automatically captures both credit loss expense and write-offs, so credit loss expense is **not** added back separately (adding it back while using net receivables would double-count it).
- **Bond discount and premium amortization.** For a borrower, amortizing a bond discount (or debt issue costs) increases interest expense without using cash, so it is **added back** to net income. Amortizing a bond premium decreases interest expense without bringing in cash, so it is **subtracted** from net income. For an investor holding bonds, the signs reverse: discount amortization raised interest income without cash (subtract), and premium amortization reduced interest income without cash (add back).
- **Stock-based compensation.** Stock-based compensation expense reduces net income without using cash, so it is **added back** to net income in operating activities. If the employer later withholds shares on vesting and pays cash to tax authorities to cover employees' income tax withholding, that cash payment is reported as a **financing outflow**, like a share repurchase.

### Payables for Equipment {/* #payables-for-equipment */}

The working capital adjustments cover operating assets and liabilities only. When an entity buys equipment on credit, the amount it owes the equipment vendor is not an operating liability, so the change in that payable does not belong in the operating section, even when the entity records it in accounts payable. No cash moves at the purchase, and an unpaid purchase at year-end is a noncash investing activity, disclosed if significant. When the entity pays the vendor at the purchase or soon after it, the payment is an investing outflow, the purchase of equipment. When the seller instead finances the purchase over a longer term, the later principal payments are financing outflows, repayments of debt, just as they are on a mortgage note given to the seller of a building.

<Picture name="machine-crate" />

Panda Industries reports net income of \$300,000, depreciation of \$50,000, and a \$70,000 increase in accounts payable for the year. Of the year-end payables, \$40,000 is owed for a machine bought in December and paid for in January. Only the \$30,000 increase in amounts owed to suppliers of inventory and services is an operating adjustment, so net cash provided by operating activities is \$380,000, not \$420,000. The machine produces no investing outflow this year; the \$40,000 paid in January is an investing outflow of the next year.

<RealExample logos="tesla" title="Equipment bought but not paid for yet">

Tesla shows what that looks like in practice. At the foot of its [2025 statement of cash flows](https://ir.tesla.com/_flysystem/s3/sec/000162828026003952/tsla-20251231-gen.pdf), it discloses about \$1.9 billion of property and equipment that was still in its liabilities, because it had not paid for it yet. The \$8.5 billion of purchases in its investing section leaves that amount out.

</RealExample>

<MultipleChoice id="MCQ-FAR-00117">

Kodiak Corp. reported net income of \$250,000 for Year 2, after depreciation of \$40,000. Inventory decreased by \$10,000. Accounts payable increased from \$80,000 at January 1, none of it for equipment, to \$135,000 at December 31, including \$35,000 for a truck bought on December 20 and paid for on January 12, Year 3. What amount should Kodiak report as net cash provided by operating activities for Year 2 under the indirect method?

- \$285,000
  > This also subtracts the \$35,000 cost of the truck, as if it were paid in Year 2 from operations: \$320,000 - \$35,000. The truck was not paid for in Year 2, and when it is paid, the payment is an investing outflow.
- \$300,000
  > This leaves out the change in accounts payable altogether: \$250,000 + \$40,000 + \$10,000. The \$20,000 increase in amounts owed to operating suppliers is an adjustment; only the \$35,000 owed for the truck is excluded.
- [o] \$320,000
  > Net income of \$250,000, plus \$40,000 of depreciation, the \$20,000 increase in operating payables (\$55,000 - \$35,000), and the \$10,000 decrease in inventory.
- \$355,000
  > This adds the whole \$55,000 increase in accounts payable: \$250,000 + \$40,000 + \$55,000 + \$10,000. The \$35,000 owed for the truck relates to an investing activity, not to operations.

| Kodiak Corp.: Operating Activities | Amount |
|---|---:|
| Net income | \$250,000 |
| Depreciation expense | 40,000 |
| Increase in accounts payable to operating suppliers (\$55,000 - \$35,000) | 20,000 |
| Decrease in inventory | 10,000 |
| **Net cash provided by operating activities** | **\$320,000** |

The truck bought on credit is a noncash investing activity in Year 2, disclosed if significant, and the \$35,000 paid in January, Year 3, is an investing outflow in Year 3.

```drawing
id: FIG-FAR-01068
# The truck is in payables, but not in operating activities
text: A bar. Accounts payable rose by $55,000: $20,000 (owed to suppliers: added in operating) and $35,000 (owed for the truck: investing, once paid in Year 3).
stack max=55000 Accounts payable rose by $55,000
- green 20000 $20,000 ;; Owed to suppliers: // added in operating
- (hatch) 35000 $35,000 ;; Owed for the truck: // investing, once paid in Year 3
```

</MultipleChoice>

---

## The Direct Method {/* #the-direct-method */}

The **direct method** reports the actual cash receipts and payments from operating activities. It is more informative but rarely used in practice:

```statement
Panda Industries
Statement of Cash Flows (Partial)
Year Ended December 31

| Amount
Cash flows from operating activities:
  Cash received from customers | $975,000
  Cash paid to suppliers | (580,000)
  Cash paid to employees | (210,000)
  Cash paid for interest | (25,000)
  Cash paid for income taxes | (55,000)
---
    Net cash provided by operating activities | $105,000
```

Each line is computed by converting an income statement amount to cash using the related balance sheet changes. In each formula below, Δ is the increase in the balance during the period (a decrease enters as a negative number):

$$
\text{Cash from customers} = \text{Revenue} - \Delta\text{Gross AR} - \text{Net write-offs} + \Delta\text{Unearned revenue}
$$

$$
\text{Cash paid to suppliers} = \text{Cost of goods sold} + \Delta\text{Inventory} - \Delta\text{Accounts payable}
$$

$$
\text{Cash paid for operating expenses} = \text{Operating expenses (excluding noncash items)} + \Delta\text{Prepaids} - \Delta\text{Accrued liabilities}
$$

In the first formula, write-offs (net of recoveries) lowered gross accounts receivable without bringing in cash, so subtracting them prevents noncash write-offs from inflating cash collected. If you use **net** accounts receivable instead of gross accounts receivable, subtract credit loss expense in place of net write-offs ($\text{Revenue} - \Delta\text{Net AR} - \text{Credit loss expense} + \Delta\text{Unearned revenue}$); both formulas give the same cash figure.

<Picture name="packages" />

The supplier formula is two steps in one: cost of goods sold and inventory give what the entity bought, and then accounts payable gives how much of that it paid for. Suppose that Panda's cost of goods sold was \$565,000, its inventory rose from \$60,000 to \$90,000, and its accounts payable rose from \$40,000 to \$55,000. It bought \$595,000 of goods and paid \$580,000, the amount in the table above:

```drawing
id: FIG-FAR-00073
# What Panda bought, and then what it paid
text: Two T accounts. Inventory starts at $60,000 and ends at $90,000 after $565,000 of goods were sold, so Panda bought $595,000. Accounts payable starts at $40,000, goes up by the same $595,000, and ends at $55,000, so Panda paid $580,000.
slide: far/2.14/supp/3
[left 50]
tacct Inventory
- left Start | 60,000
- left __Bought__ | 595,000
- right Sold | 565,000
- left (total) End | 90,000
[right]
tacct Accounts payable
- right Start | 40,000
- right Bought | 595,000
- left __Paid__ | 580,000
- right (total) End | 55,000
```

Net cash from operations is the same under both methods. An entity that uses the direct method must also present a **reconciliation** of net income to cash from operations, which is essentially the indirect method, in a separate schedule.

<RealExample logos="cvs-health" title="A cash flow statement by the direct method">

CVS Health is one of the few companies that use the direct method. The operating section of its [statement of cash flows for 2025](https://www.sec.gov/Archives/edgar/data/64803/000006480326000010/R7.htm) starts with about \$389 billion of cash receipts from customers, not with net income. Then it lists what the company paid for inventory and prescriptions, for insurance benefits, to other suppliers and employees, for interest, and for income taxes, and ends with about \$10.6 billion from operations. Right below, it reconciles net income to the same \$10.6 billion.

</RealExample>

<MultipleChoice id="MCQ-FAR-00118">

Panda Industries reported the following for Year 2:

| Item | Amount |
|---|---:|
| Sales | \$1,500,000 |
| Cost of goods sold | 900,000 |
| Increase in accounts receivable | 25,000 |
| Increase in inventory | 40,000 |
| Decrease in accounts payable to suppliers | 15,000 |

What amount should Panda report as cash paid to suppliers for Year 2 under the direct method?

- \$875,000
  > This subtracts the increase in inventory: \$900,000 - \$40,000 + \$15,000. Buying more inventory than was sold takes more cash, so the \$40,000 increase is added to cost of goods sold.
- \$925,000
  > This subtracts the decrease in accounts payable: \$900,000 + \$40,000 - \$15,000. Paying suppliers more than the year's purchases reduces payables, so the \$15,000 decrease is added.
- \$940,000
  > This stops at purchases (\$900,000 + \$40,000) and leaves out the change in accounts payable. Cash paid also includes the \$15,000 by which Panda paid down its payables.
- [o] \$955,000
  > Cost of goods sold of \$900,000, plus the \$40,000 increase in inventory, gives purchases of \$940,000; adding the \$15,000 decrease in payables gives cash paid.

Cash paid to suppliers = cost of goods sold + increase in inventory - increase in accounts payable = \$900,000 + \$40,000 - (-\$15,000) = \$955,000. Work it in two steps if that is easier: cost of goods sold adjusted for inventory gives purchases, and purchases adjusted for payables gives cash paid. The increase in accounts receivable belongs in cash received from customers, not here.

```drawing
id: FIG-FAR-01069
# Two reasons to pay more than the goods sold cost
text: A running total: Cost of goods sold, $900,000; more inventory, plus $40,000; payables paid down, plus $15,000; paid to suppliers, $955,000.
bridge h=360 min=850000 $
- (start) Cost of // goods sold | 900000
- More // inventory | +40000
- Payables // paid down | +15000
- (total) Paid to // suppliers | 955000
small The columns start at $850,000.
[phone]
table | Amount
- Cost of goods sold | $900,000
- More inventory | 40,000
- Payables paid down | 15,000
- (total) Paid to suppliers | $955,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00119">

Kodiak Corp. reported the following for Year 2:

| Item | Amount |
|---|---:|
| Sales revenue | \$800,000 |
| Increase in accounts receivable | 30,000 |
| Decrease in unearned revenue | 12,000 |
| Increase in inventory | 20,000 |

What amount should Kodiak report as cash received from customers for Year 2 under the direct method?

- [o] \$758,000
  > Sales of \$800,000, less the \$30,000 increase in receivables (sales not yet collected) and the \$12,000 decrease in unearned revenue (revenue earned from cash collected in an earlier year).
- \$770,000
  > This leaves out the change in unearned revenue: \$800,000 - \$30,000. Part of Year 2 revenue was earned from advances collected in earlier years, so less cash came in than the revenue shows.
- \$782,000
  > This adds the \$12,000 decrease in unearned revenue: \$800,000 - \$30,000 + \$12,000. A decrease means some revenue was earned from cash collected earlier, so it is subtracted.
- \$818,000
  > This adds the \$30,000 increase in receivables: \$800,000 + \$30,000 - \$12,000. Sales that customers have not yet paid for brought in no cash, so the increase is subtracted.

Cash received from customers = revenue - increase in accounts receivable + increase in unearned revenue. Unearned revenue decreased, so its change enters as a negative number: \$800,000 - \$30,000 + (-\$12,000) = \$758,000. The increase in inventory belongs in cash paid to suppliers, not here.

```drawing
id: FIG-FAR-01070
# Some of the year's sales brought in no cash this year
text: A running total: Sales, $800,000; not collected yet, minus $30,000; collected in an earlier year, minus $12,000; cash from customers, $758,000.
bridge h=360 min=700000 $
- (start) Sales | 800000
- Not collected // yet | -30000
- Collected in an // earlier year | -12000
- (total) Cash from // customers | 758000
small The columns start at $700,000.
[phone]
table | Amount
- Sales | $800,000
- Not collected yet | (30,000)
- Collected in an earlier year | (12,000)
- (total) Cash from customers | $758,000
```

</MultipleChoice>

---

## A Complete Statement {/* #a-complete-statement */}

```statement
Polar Co.
Statement of Cash Flows
Year Ended December 31

| Amount
Cash flows from operating activities:
  Net income | $250,000
  Depreciation expense | 60,000
  Loss on sale of equipment | 5,000
  Increase in accounts receivable | (30,000)
  Decrease in prepaid expenses | 4,000
  Increase in accounts payable | 18,000
  Decrease in income tax payable | (6,000)
---
    Net cash provided by operating activities | 301,000

Cash flows from investing activities:
  Purchase of equipment | (120,000)
  Proceeds from sale of equipment | 15,000
  Purchase of available-for-sale (AFS) debt securities | (50,000)
---
    Net cash used in investing activities | (155,000)

Cash flows from financing activities:
  Proceeds from issuance of common stock | 75,000
  Repayment of long-term note payable | (40,000)
  Payment of cash dividends | (60,000)
  Purchase of treasury stock | (25,000)
---
    Net cash used in financing activities | (50,000)
---
Net increase in cash and cash equivalents | 96,000
Cash and cash equivalents, beginning of year | 84,000
---
Cash and cash equivalents, end of year | $180,000
===
```

Notice that the \$5,000 loss on the equipment is added back in operating activities while the \$15,000 of proceeds appears in investing. Cash flows are generally reported **gross**: the purchase and the sale of equipment are separate lines, not netted. When an entity holds cash denominated in foreign currencies, the **effect of exchange rate changes on cash, cash equivalents, and restricted cash** is reported as a separate line between the three sections and the net change in cash, so beginning and ending balances reconcile cleanly. For a complete statement with two years side by side and its supplemental disclosures, see Bear Co.'s [statements of cash flows](./sample-financial-statements.md#statements-of-cash-flows) in the Sample Financial Statements chapter.

However many lines it has, the statement comes down to three totals, which explain the whole change in cash:

```drawing
id: FIG-FAR-00074
# Three totals take Polar's cash from $84,000 to $180,000
text: Polar Co.'s cash of $84,000 at the beginning of the year, plus $301,000 from operating activities, less $155,000 used in investing and $50,000 used in financing, comes to $180,000 at the end of the year.
slide: far/2.9/whole/2
bridge h=400 $
- (start) Beginning // of year | 84000
- Operating | +301000
- Investing | -155000
- Financing | -50000
- (total) End // of year | 180000
[phone]
stack max=385000 What Polar had, and what came in
- gray 84000 $84,000 ;; Beginning of year
- green 301000 $301,000 ;; Operating
stack max=385000 What went out, and what is left
- gray 155000 $155,000 ;; Investing
- dark 50000 $50,000 ;; Financing
- (hatch) 180000 $180,000 ;; End of year
```

<MultipleChoice id="MCQ-FAR-00120">

During Year 2, Kodiak Corp. bought new delivery trucks for \$90,000 in cash. It also sold old trucks with a carrying amount of \$22,000 for \$16,000 in cash and reported the \$6,000 loss on the sale in net income. Kodiak uses the indirect method. For the sale of the old trucks, what amounts should Kodiak report as an adjustment to net income in operating activities and as an investing inflow, respectively?

- (\$6,000); \$16,000
  > This deducts the loss as if it were a gain. The loss reduced net income without using any cash, so it is added back.
- \$0; \$16,000
  > This leaves the loss in net income. The full \$16,000 of proceeds is reported in investing, so without the add-back, operating cash flows would be understated by \$6,000.
- [o] \$6,000; \$16,000
  > The \$6,000 loss is added back in operating activities, and the \$16,000 of cash received is the investing inflow.
- \$6,000; \$22,000
  > This reports the trucks' carrying amount as the inflow. The investing inflow is the cash actually received for them.

Under the indirect method, the \$6,000 loss is added back to net income because it reduced income without using cash, and the \$16,000 of proceeds is an investing inflow. Cash flows are reported gross, so Kodiak's investing section shows the \$90,000 purchase of trucks and the \$16,000 of proceeds on separate lines, not a net outflow of \$74,000.

```drawing
id: FIG-FAR-01071
# The loss is the part of the trucks that brought in no cash
text: A bar. Carrying amount of the old trucks: $22,000: $16,000 (cash received: an investing inflow) and $6,000 (loss: added back).
stack max=22000 Carrying amount of the old trucks: $22,000
- green 16000 $16,000 ;; Cash received: // an investing inflow
- (hatch) 6000 $6,000 ;; Loss: // added back
```

</MultipleChoice>

### When Cash Flows May Be Reported Net {/* #when-cash-flows-may-be-reported-net */}

<Picture name="calendar" />

Gross reporting is the rule, but GAAP allows two exceptions, for items whose gross flows would tell readers little. First, receipts and payments for investments (other than cash equivalents), loans receivable, and debt may be reported net when their turnover is quick, their amounts are large, and their maturities are short, which means an **original maturity of three months or less**. Amounts due on demand count as having a maturity of three months or less. Second, an entity may report net the cash flows of items for which it is substantively holding or disbursing cash on behalf of its customers, such as a bank's demand deposits or a broker's customer accounts.

The three-month cutoff is the same one that defines cash equivalents. Equipment, longer-term investments, and longer-term debt never qualify, however large their volume.

Polar Co. borrows from its bank in 60-day notes, drawing \$900,000 and repaying \$850,000 during the year. It may report a single financing line, "Net borrowings under 60-day notes, \$50,000." If the same borrowings were six-month notes, Polar would report \$900,000 of proceeds and \$850,000 of repayments on separate lines. Net cash from financing activities is the same either way; only the detail differs.

<MultipleChoice id="MCQ-FAR-00121">

Which of the following groups of cash receipts and payments may Grizzly Inc. report net, as a single line, in its Year 2 statement of cash flows?

- [o] Borrowings and repayments under 60-day notes payable
  > Debt with an original maturity of three months or less turns over quickly, so its borrowings and repayments may be reported as one net amount.
- Borrowings and repayments of two-year bank term loans
  > These loans have original maturities of more than three months, so the proceeds and the repayments are reported gross, on separate financing lines.
- Purchases and sales of six-month certificates of deposit
  > Investments may be reported net only if their original maturity is three months or less. Six-month certificates are reported gross in investing activities.
- Purchases and sales of delivery trucks and other equipment
  > Property, plant, and equipment never qualifies for net reporting. Purchases and sale proceeds appear on separate investing lines.

Cash flows are generally reported gross. The exception for quick turnover, large amounts, and short maturities covers investments other than cash equivalents, loans receivable, and debt with an original maturity of three months or less, so only the 60-day notes qualify. Net reporting does not change net cash from financing activities; it only replaces two lines with one.

```drawing
id: FIG-FAR-01072
# Only short debt may be shown as one net line
text: Questions in order. Is it an investment, a loan, or debt? If no: Equipment: gross. Was its original maturity three months or less? If no: Term loans, six-month deposits: gross. At the end: 60-day notes: may be net.
fork
- Is it an investment, a loan, or debt? | No > Equipment: gross
- Was its original maturity three months or less? | No > Term loans, six-month deposits: gross
- (end) 60-day notes: may be net
```

</MultipleChoice>

### Finding a Missing Cash Flow {/* #finding-a-missing-cash-flow */}

<Picture name="jam-gap" />

Exam questions often leave out the amount that the statement needs, such as the cash paid for equipment, and give the balances around it instead. The amount can always be worked out, in the same four steps:

1. **Draw the account.** Put in its balance at the start of the year and its balance at the end.
2. **Fill in what you know.** Add everything that the facts say went into the account or came out of it.
3. **Solve for the gap.** The balance at the start, plus what went in, less what came out, has to give the balance at the end. The one amount that is missing is whatever makes that true.
4. **Ask what was paid.** The answer is what was bought, declared, or owed, which is not always what was paid. If part of it is unpaid, repeat the steps for the payable.

Grizzly Inc. makes jam. Its balance sheets and the facts for Year 2 give everything but the cash:

| Balance sheet | January 1 | December 31 |
|---|---:|---:|
| Equipment, net of accumulated depreciation | \$500,000 | \$620,000 |
| Payable to the seller of the equipment | 15,000 | 45,000 |
| Income taxes payable | 10,000 | 15,000 |
| Deferred tax liability | 40,000 | 60,000 |
| Dividends payable | 20,000 | 5,000 |
| Bank loan, current portion | 50,000 | 60,000 |
| Bank loan, long-term portion | 150,000 | 240,000 |
| Retained earnings | 400,000 | 590,000 |

Net income was \$270,000, after \$80,000 of depreciation and \$90,000 of income tax expense. Grizzly sold an old jar filler for \$36,000, at a gain of \$6,000. It borrowed \$150,000 from the bank, and it distributed a stock dividend of \$20,000.

#### Cash Paid for Equipment {/* #cash-paid-for-equipment */}

<Picture name="jar-filler" />

Start with the sale. The account loses what the books carried the jar filler at, not what the buyer paid. A gain is the cash less the carrying amount, so the carrying amount was \$36,000 - \$6,000 = \$30,000. (With a loss, add it: a machine sold for \$36,000 at a \$6,000 loss was carried at \$42,000.)

- **What was bought.** Net equipment starts at \$500,000 and loses \$80,000 to depreciation and \$30,000 to the sale. That leaves \$390,000. It ends at \$620,000, so Grizzly bought \$230,000 of equipment.
- **What was paid.** Grizzly owed the seller \$15,000 at the start and bought \$230,000 more. It still owed \$45,000 at the end, so it paid \$15,000 + \$230,000 - \$45,000 = **\$200,000**.

```drawing
id: FIG-FAR-00075
# First what was bought, then what was paid
text: Two T accounts for Grizzly Inc. Equipment, net, starts at $500,000. Depreciation takes out $80,000 and the sale $30,000. It ends at $620,000, so $230,000 was bought. The amount owed for equipment starts at $15,000, rises by the $230,000 bought, and ends at $45,000, so $200,000 was paid.
slide: far/2.13/equip/4
[left 50]
tacct Equipment, net
- left Start | 500,000
- right Depreciation | 80,000
- right Sold | 30,000
- left __Bought__ | 230,000
- left (total) End | 620,000
[right]
tacct Owed for equipment
- right Start | 15,000
- right Bought | 230,000
- left __Paid__ | 200,000
- right (total) End | 45,000
```

Investing activities show the \$200,000 paid and the \$36,000 received, on separate lines. The commonest mistake is to put the \$36,000 of proceeds in the T account in place of the \$30,000, which makes the purchases \$6,000 too high, by exactly the gain.

When the balance sheet gives the cost and the accumulated depreciation separately, use two T accounts. The cost account loses the full cost of what was sold, and accumulated depreciation loses the depreciation on it. Depreciation expense then goes only into the second account.

<MultipleChoice id="MCQ-FAR-01531">

Kodiak Corp.'s equipment, net of accumulated depreciation, was \$640,000 at January 1, Year 2, and \$705,000 at December 31, Year 2. Depreciation expense for Year 2 was \$95,000. Kodiak sold a machine for \$28,000 in cash, at a loss of \$7,000. Its payable to equipment vendors decreased from \$40,000 to \$22,000 during the year. What amount should Kodiak report as cash paid for equipment in its Year 2 statement of cash flows?

- \$177,000
  > This subtracts the \$18,000 decrease in the payable: \$195,000 - \$18,000. A smaller payable means that Kodiak paid for everything it bought and for some earlier purchases too, so the decrease is added.
- \$195,000
  > This is what Kodiak bought in Year 2, not what it paid. It also paid \$18,000 of what it owed equipment vendors for earlier purchases.
- \$206,000
  > This takes the \$28,000 of proceeds out of the equipment account, so purchases come to \$188,000. The account loses the machine's carrying amount, which was \$35,000 because it sold at a \$7,000 loss.
- [o] \$213,000
  > Kodiak bought \$195,000 of equipment (\$705,000 - \$640,000 + \$95,000 + \$35,000) and paid down its payable to equipment vendors by \$18,000.

| Kodiak Corp. | Amount |
|---|---:|
| Net equipment, January 1, Year 2 | \$640,000 |
| Depreciation expense | (95,000) |
| Carrying amount of the machine sold (\$28,000 + \$7,000) | (35,000) |
| Balance before purchases | 510,000 |
| Net equipment, December 31, Year 2 | 705,000 |
| Equipment bought (\$705,000 - \$510,000) | 195,000 |
| Decrease in payable to equipment vendors (\$40,000 - \$22,000) | 18,000 |
| **Cash paid for equipment** | **\$213,000** |

The \$28,000 received for the machine is a separate investing inflow, and the \$7,000 loss is added back to net income in operating activities.

```drawing
id: FIG-FAR-01073
# Paying down the vendors takes cash too
text: A T account of Equipment, net: debit side, Start, $640,000; credit side, Depreciation, $95,000; credit side, Sold, $35,000; debit side, Bought, $195,000; debit side, End, $705,000. A T account of Payable to vendors: credit side, Start, $40,000; credit side, Bought, $195,000; debit side, Paid, $213,000; credit side, End, $22,000.
[left 50]
tacct Equipment, net
- left Start | 640,000
- right Depreciation | 95,000
- right Sold | 35,000
- left __Bought__ | 195,000
- left (total) End | 705,000
[right]
tacct Payable to vendors
- right Start | 40,000
- right Bought | 195,000
- left __Paid__ | 213,000
- right (total) End | 22,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01532">

Polar Co. reported the following balances for Year 2:

| Account | January 1 | December 31 |
|---|---:|---:|
| Equipment, at cost | \$840,000 | \$905,000 |
| Accumulated depreciation | 310,000 | 345,000 |

During Year 2, Polar bought equipment for \$155,000 in cash, recorded \$88,000 of depreciation expense, and sold equipment at a gain of \$8,000. What amount should Polar report as proceeds from the sale of equipment in investing activities for Year 2?

- \$29,000
  > This subtracts the gain from the carrying amount: \$37,000 - \$8,000. A gain means that the buyer paid more than the carrying amount, so it is added.
- \$37,000
  > This is the carrying amount of the equipment sold, \$90,000 - \$53,000. Polar sold it at a gain, so it received \$8,000 more than that.
- [o] \$45,000
  > The equipment sold had cost \$90,000 and had \$53,000 of accumulated depreciation, so its carrying amount was \$37,000. The \$8,000 gain brings the proceeds to \$45,000.
- \$98,000
  > This adds the gain to the original cost: \$90,000 + \$8,000. A gain is measured from the carrying amount, so the \$53,000 of accumulated depreciation comes off the cost first.

Each account has one amount missing, the part that the sale took out:

| Equipment Polar Co. sold | Amount |
|---|---:|
| Cost (\$840,000 + \$155,000 - \$905,000) | \$90,000 |
| Accumulated depreciation (\$310,000 + \$88,000 - \$345,000) | (53,000) |
| Carrying amount | 37,000 |
| Gain on sale | 8,000 |
| **Proceeds** | **\$45,000** |

Investing activities show the \$155,000 paid and the \$45,000 received on separate lines, and the \$8,000 gain is subtracted from net income in operating activities.

```drawing
id: FIG-FAR-01074
# A gain means cash beyond the carrying amount
text: Bars to compare. What the equipment cost: $90,000: $37,000 (carrying amount) and $53,000 (depreciated). What the sale brought in: $45,000: $37,000 (carrying amount) and $8,000 (gain).
stack max=90000 What the equipment cost: $90,000
- gray 37000 $37,000 ;; Carrying amount
- (hatch) 53000 $53,000 ;; Depreciated
stack max=90000 What the sale brought in: $45,000
- gray 37000 $37,000 ;; Carrying amount
- green 8000 $8,000 ;; Gain
```

</MultipleChoice>

#### Dividends and Debt {/* #dividends-and-debt */}

Dividends take two accounts, because retained earnings shows what was declared and dividends payable shows what is still owed:

- **What was declared.** Retained earnings starts at \$400,000 and gains \$270,000 of net income. The stock dividend takes out \$20,000, which leaves \$650,000. It ends at \$590,000, so Grizzly declared \$60,000 of cash dividends.
- **What was paid.** Grizzly owed its shareholders \$20,000 at the start, declared \$60,000, and still owed \$5,000 at the end. It paid **\$75,000**, a financing outflow.

<Picture name="paper-dividend" />

A stock dividend belongs in the T account because it reduces retained earnings, but it never becomes a cash flow. Left out, it would have made the cash dividends \$20,000 too high.

Debt often sits on two lines of the balance sheet, the current portion and the rest. Add them together before drawing the account. Grizzly's loan starts at \$200,000 (\$50,000 + \$150,000), gains the \$150,000 borrowed, and ends at \$300,000 (\$60,000 + \$240,000), so Grizzly repaid **\$50,000**. Financing shows the \$150,000 and the \$50,000 separately. The long-term line alone would have given \$150,000 + \$150,000 - \$240,000 = \$60,000. That is not a payment. It is the part of the loan that comes due next year and has moved up to the current line, and no cash moves with it.

Income taxes work the same way, with taxes payable and deferred taxes in one account; see [Computing Income Taxes Paid](#computing-income-taxes-paid).

<MultipleChoice id="MCQ-FAR-01533">

Bear Co. reported the following balances of its bank loan for Year 2:

| Bank loan | January 1 | December 31 |
|---|---:|---:|
| Current portion | \$40,000 | \$55,000 |
| Long-term portion | 210,000 | 265,000 |

During Year 2, Bear borrowed another \$120,000 in cash from the bank under the same loan. The loan has no discount, premium, or issue costs, and its interest is paid monthly. What amount should Bear report as principal repaid on the loan in financing activities for Year 2?

- \$40,000
  > This assumes that Bear repaid only the current portion at January 1. The balances show that it paid more: the loan would have ended at \$330,000 if only \$40,000 had been repaid, and it ended at \$320,000.
- [o] \$50,000
  > The whole loan was \$250,000 at January 1 and \$320,000 at December 31. After the \$120,000 borrowed, it would have been \$370,000, so Bear repaid \$50,000.
- \$65,000
  > This uses the long-term portion alone: \$210,000 + \$120,000 - \$265,000. That is what moved to the current portion as it came to be due within a year, and no cash moved with it.
- \$70,000
  > This is the net increase in the loan, \$320,000 - \$250,000. The \$120,000 borrowed and the principal repaid are reported gross, on separate lines.

Add the two portions together before looking for the payment, because moving debt from long-term to current is not a cash flow. The loan went from \$40,000 + \$210,000 = \$250,000 to \$55,000 + \$265,000 = \$320,000. Principal repaid = \$250,000 + \$120,000 - \$320,000 = \$50,000. Financing activities show the \$120,000 inflow and the \$50,000 outflow separately, and the interest paid is operating.

```drawing
id: FIG-FAR-01075
# What is no longer owed must have been repaid
text: Bars to compare. Owed on January 1, and borrowed since: $370,000: $250,000 (January 1, both portions) and $120,000 (borrowed). Where it went: $320,000 (still owed on December 31) and $50,000 (repaid).
stack max=370000 Owed on January 1, and borrowed since: $370,000
- gray 250000 $250,000 ;; January 1, both portions
- dark 120000 $120,000 ;; Borrowed
stack max=370000 Where it went
- gray 320000 $320,000 ;; Still owed on December 31
- green 50000 $50,000 ;; Repaid
```

</MultipleChoice>

#### When Another Amount Is Missing {/* #when-another-amount-is-missing */}

The method finds any amount in the account, not only the payment. Suppose that the facts give the \$230,000 of purchases, the \$80,000 of depreciation, and the \$36,000 received for the jar filler, and ask for the gain. The account needs \$30,000 on the right to reach \$620,000, so \$30,000 was the carrying amount of the machine, and the gain is \$36,000 - \$30,000 = \$6,000.

What makes these questions hard is an item that went through the account without any cash. Look for these before you solve:

| Account | Other items that change it |
|---|---|
| Property, plant, and equipment | Assets acquired with a note to the seller, a finance lease, or stock; impairment losses; assets that come with a business the company buys |
| Retained earnings | Stock dividends, property dividends, corrections of errors in earlier years |
| Notes and bonds payable | Discount or premium amortization, debt converted into stock, debt owed to the seller of an asset |

Suppose that \$25,000 of Grizzly's \$230,000 had been an oven acquired by signing a long-term note to its seller. Only the other \$205,000 would go on to the payable, so the cash paid would be \$15,000 + \$205,000 - \$45,000 = \$175,000, and the \$25,000 would be disclosed as a noncash activity.

<MultipleChoice id="MCQ-FAR-01534">

Panda Industries' retained earnings were \$520,000 at December 31, Year 1, as first reported, and \$590,000 at December 31, Year 2. During Year 2, Panda reduced opening retained earnings by \$30,000, net of tax, to correct a Year 1 error. It paid \$60,000 of cash dividends, and its dividends payable increased from \$15,000 to \$25,000. It also bought treasury stock for \$25,000, recorded at cost. What was Panda's net income for Year 2?

- \$140,000
  > This leaves out the error correction: \$590,000 + \$70,000 - \$520,000. The \$30,000 reduced retained earnings without going through Year 2 net income, so net income had to be \$30,000 higher to reach the ending balance.
- \$160,000
  > This takes the \$60,000 of dividends paid out of retained earnings. Retained earnings falls when dividends are declared, and Panda declared \$70,000: the \$60,000 paid plus the \$10,000 increase in dividends payable.
- [o] \$170,000
  > Retained earnings lost \$30,000 to the error correction and \$70,000 to dividends declared, which leaves \$420,000. It ended at \$590,000, so net income was \$170,000.
- \$195,000
  > This also takes out the \$25,000 paid for treasury stock: \$170,000 + \$25,000. Treasury stock recorded at cost has an account of its own in equity, so buying it does not change retained earnings.

| Panda Industries: Retained Earnings | Amount |
|---|---:|
| Balance, December 31, Year 1, as first reported | \$520,000 |
| Correction of Year 1 error, net of tax | (30,000) |
| Dividends declared (\$60,000 + \$10,000) | (70,000) |
| Balance before net income | 420,000 |
| **Net income (\$590,000 - \$420,000)** | **170,000** |
| Balance, December 31, Year 2 | \$590,000 |

In the statement of cash flows, only the \$60,000 of dividends paid and the \$25,000 paid for treasury stock appear in financing activities. The error correction used no cash in Year 2.

```drawing
id: FIG-FAR-01076
# Net income is the missing line of retained earnings
text: A T account of Retained earnings: credit side, Start, $520,000; debit side, Year 1 error, $30,000; debit side, Dividends declared, $70,000; credit side, Net income, $170,000; credit side, End, $590,000.
tacct Retained earnings
- right Start | 520,000
- left Year 1 error | 30,000
- left Dividends declared | 70,000
- right __Net income__ | 170,000
- right (total) End | 590,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01535">

Grizzly Inc.'s bonds payable, net of unamortized discount, were \$470,000 at January 1, Year 2, and \$378,000 at December 31, Year 2. During Year 2, Grizzly issued no bonds, amortized \$8,000 of the discount, and converted bonds with a carrying amount of \$60,000 into common stock. It retired other bonds for cash equal to their carrying amount. What amount should Grizzly report as cash paid to retire bonds in financing activities for Year 2?

- \$32,000
  > This leaves out the discount amortization: \$470,000 - \$60,000 - \$378,000. Amortizing the discount raised the carrying amount by \$8,000 with no cash, so it took \$8,000 more in payments to reach the ending balance.
- [o] \$40,000
  > The account would have been \$418,000 after the \$8,000 of amortization and the \$60,000 conversion. It ended at \$378,000, so Grizzly paid \$40,000.
- \$92,000
  > This treats the whole decrease in bonds payable, \$470,000 - \$378,000, as a payment. The conversion and the amortization changed the account without any cash.
- \$100,000
  > This leaves out the conversion: \$470,000 + \$8,000 - \$378,000. Bonds converted into common stock leave the account, but Grizzly paid no cash for them.

| Grizzly Inc.: Bonds Payable, Net | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$470,000 |
| Amortization of discount | 8,000 |
| Bonds converted into common stock | (60,000) |
| Balance before payments | 418,000 |
| Balance, December 31, Year 2 | 378,000 |
| **Cash paid to retire bonds** | **\$40,000** |

The \$60,000 conversion is disclosed as a noncash financing activity. The \$8,000 of amortization is part of interest expense, and the indirect method adds it back to net income.

```drawing
id: FIG-FAR-01077
# Cash explains only the last part of the drop
text: A running total: January 1, $470,000; discount amortized, plus $8,000; converted to stock, minus $60,000; paid in cash, minus $40,000; December 31, $378,000.
bridge h=360 min=340000 $
- (start) January 1 | 470000
- Discount // amortized | +8000
- Converted // to stock | -60000
- Paid // in cash | -40000
- (total) December 31 | 378000
small The columns start at $340,000.
[phone]
table | Amount
- January 1 | $470,000
- Discount amortized | 8,000
- Converted to stock | (60,000)
- Paid in cash | (40,000)
- (total) December 31 | $378,000
```

</MultipleChoice>

#### Two Real Companies {/* #two-real-companies */}

The method works on real balance sheets, and there the cash flow statement tells you whether you got it right.

<RealExample logos="ulta-beauty" title="What Ulta paid for its stores, to the thousand">

<Picture name="beauty-shop" />

Ulta Beauty's property and equipment, net, went from \$1,182,335 thousand to \$1,239,295 thousand in fiscal 2024, a rise of only \$57 million. Depreciation of \$266,736 thousand came out of the account (depreciation and amortization of \$267,042 thousand, less the \$306 thousand that was for intangible assets), and so did \$11,566 thousand of losses on stores and equipment that it scrapped. (The statement shows no cash from selling equipment, so the loss stands for the whole carrying amount of what went out.) To end where it did, the account needed \$335,262 thousand of additions. What it had bought and not yet paid for fell from \$61,757 thousand to \$22,561 thousand, so it paid \$39,196 thousand more than it bought. That makes \$374,458 thousand of cash paid, and its cash flow statement reports capital expenditures of \$374,458 thousand ([balance sheets](https://www.sec.gov/Archives/edgar/data/1403568/000155837025003810/R2.htm) and [statements of cash flows](https://www.sec.gov/Archives/edgar/data/1403568/000155837025003810/R5.htm), Form 10-K for fiscal 2024).

```drawing
id: FIG-FAR-00076
# What Ulta bought, and what it paid, in thousands
text: Two T accounts, in thousands of dollars. Ulta Beauty's property and equipment, net, starts at 1,182,335. Depreciation takes out 266,736 and scrapped assets 11,566. It ends at 1,239,295, so 335,262 was bought. What was bought and not yet paid for starts at 61,757, rises by the 335,262 bought, and ends at 22,561, so 374,458 was paid.
slide: far/2.13/ulta/2
[left 50]
tacct Property and equipment, net
- left Start | 1,182,335
- right Depreciation | 266,736
- right Scrapped | 11,566
- left __Bought__ | 335,262
- left (total) End | 1,239,295
[right]
tacct Bought, not paid for yet
- right Start | 61,757
- right Bought | 335,262
- left __Paid__ | 374,458
- right (total) End | 22,561
```

</RealExample>

<RealExample logos="coca-cola" title="Coca-Cola's dividends, from three numbers">

Coca-Cola's retained earnings, which it calls reinvested earnings, went from \$76,054 million to \$80,382 million in 2025. Net income attributable to its shareowners was \$13,107 million. So \$76,054 + \$13,107 - \$80,382 = \$8,779 million went out, and the cash flow statement reports dividends of \$8,779 million. The method works for 2024, too: \$73,782 + \$10,631 - \$76,054 = \$8,359 million, the dividends that the statement reports for that year. No second step is needed, because the dividends declared in the year were also paid in it. Use the net income that belongs to the company's own shareholders: the consolidated figure, \$13,137 million, includes the part that belongs to the other owners of its subsidiaries ([balance sheets](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/R5.htm) and [statements of cash flows](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/R7.htm), Form 10-K for 2025).

</RealExample>

---

## Supplemental Disclosures {/* #supplemental-disclosures */}

<Picture name="bond" />

Even under the indirect method, the entity must disclose **cash paid for interest** (net of amounts capitalized) and **cash paid for income taxes**, because the indirect method buries them inside net income. To find cash paid for interest, start with interest expense, remove the noncash part (subtract amortization of a bond discount, add amortization of a premium), and adjust for the change in interest payable (subtract an increase, add a decrease). Interest that was capitalized into the cost of an asset is left out of the disclosure, because the cash paid for it is part of the asset's cost, an investing outflow. Under FASB's income tax disclosure update, the income tax note also breaks income taxes paid down by federal, state, and foreign jurisdictions; see the [notes to financial statements](./notes-to-financial-statements.md) chapter. The entity also discloses its policy for deciding which investments are cash equivalents and, when restricted cash is reported separately, the nature of the restrictions.

<Picture name="stock-for-warehouse" />

**Significant noncash investing and financing activities** are **excluded** from the statement itself because no cash changed hands, but they must be disclosed in a supplemental schedule or in the notes. Common examples are converting bonds or preferred stock into common stock, acquiring an asset with a finance lease, obtaining right-of-use (ROU) assets in exchange for new operating lease liabilities (required as supplemental noncash lease information), issuing stock for land or other assets, and exchanging one noncash asset for another.

Grizzly Inc. acquires land valued at \$200,000 by issuing 10,000 shares of \$1 par common stock:

```journal
Dr. Land[a]                 200,000
    Cr. Common stock[e]          10,000
    Cr. Additional paid-in capital[e] 190,000
```

No cash moved, so nothing appears in investing or financing. Instead, Grizzly discloses: "Supplemental schedule of noncash investing and financing activities: The Company acquired land valued at \$200,000 by issuing 10,000 shares of common stock."

Some purchases are part cash and part noncash. Only the cash goes on the statement, and the rest is disclosed. Kodiak Corp. buys a shop for \$200,000. It pays \$40,000 in cash and signs a \$160,000 mortgage note to the seller:

```journal
Dr. Building[a]             200,000
    Cr. Cash[a]                  40,000
    Cr. Mortgage note payable[l] 160,000
```

The \$40,000 is an investing outflow, and the \$160,000 is disclosed. As Kodiak pays off the note, the principal is a financing outflow and the interest is operating, even in the year of the purchase. If a bank had lent Kodiak the \$160,000 in cash instead, Kodiak would own the same shop and owe the same amount, but its statement would be different:

| On the day of the purchase | The seller lends | A bank lends |
|---|---:|---:|
| Investing: purchase of the shop | (\$40,000) | (\$200,000) |
| Financing: proceeds of the mortgage | 0 | 160,000 |
| **Change in cash** | **(\$40,000)** | **(\$40,000)** |
| Disclosed as a noncash activity | \$160,000 | \$0 |

:::warning[Common exam traps]

Dividends paid are financing, and interest paid is operating. Gains on sales of assets must be removed from operating activities, because the cash is reported in investing. Noncash transactions belong in the supplemental disclosures, not in the statement. And an increase in a current asset is subtracted, while an increase in a current liability is added.

:::

<MultipleChoice id="MCQ-FAR-00122">

Grizzly Inc. reported interest expense of \$50,000 for Year 2, including \$4,000 of bond discount amortization and after capitalizing \$5,000 of interest that it paid on a warehouse under construction. Interest payable was \$6,000 at January 1, Year 2, and \$9,000 at December 31, Year 2. What amount should Grizzly disclose as cash paid for interest, net of amounts capitalized, for Year 2?

- [o] \$43,000
  > Interest expense of \$50,000, less the \$4,000 of discount amortization that used no cash, less the \$3,000 increase in interest payable, which is expense not yet paid.
- \$46,000
  > This ignores the \$3,000 increase in interest payable: \$50,000 - \$4,000. Part of the year's interest expense was still owed at year-end, so less cash was paid than was expensed.
- \$47,000
  > This ignores the discount amortization: \$50,000 - \$3,000. Amortizing a bond discount increases interest expense without any payment, so the \$4,000 is removed.
- \$48,000
  > This includes the \$5,000 of capitalized interest: \$43,000 + \$5,000. The disclosure is net of amounts capitalized; cash paid for capitalized interest is part of the warehouse's cost, an investing outflow.

Cash paid for interest, net of amounts capitalized, is \$50,000 - \$4,000 - (\$9,000 - \$6,000) = \$43,000. Under the indirect method, interest paid is buried in net income, so it is disclosed separately, along with income taxes paid. Start from interest expense, take out noncash amortization, and adjust for the change in interest payable.

```drawing
id: FIG-FAR-01078
# Not all of the interest expense was paid in cash
text: A running total: Interest expense, $50,000; discount amortized, minus $4,000; owed, not paid, minus $3,000; interest paid, $43,000.
bridge h=340 min=40000 $
- (start) Interest // expense | 50000
- Discount // amortized | -4000
- Owed, // not paid | -3000
- (total) Interest // paid | 43000
small The columns start at $40,000.
[phone]
table | Amount
- Interest expense | $50,000
- Discount amortized | (4,000)
- Owed, not paid | (3,000)
- (total) Interest paid | $43,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00123">

Grizzly Inc. had the following transactions during Year 2:

| Transaction | Amount |
|---|---:|
| Bonds payable converted into common stock, at carrying amount | \$300,000 |
| Equipment acquired under a finance lease | 80,000 |
| Building bought for \$100,000 in cash and a \$400,000 mortgage note to the seller | 500,000 |
| 10% stock dividend distributed, at fair value | 50,000 |
| Land bought for cash | 70,000 |

What total amount should Grizzly disclose as significant noncash investing and financing activities for Year 2?

- \$380,000
  > This leaves out the building's \$400,000 mortgage note: \$300,000 + \$80,000. The part of a purchase that the seller finances moves no cash and is disclosed; only the \$100,000 paid is an investing outflow.
- \$480,000
  > This leaves out the bond conversion: \$80,000 + \$400,000. Converting debt into stock is a significant noncash financing activity, disclosed even though no cash changed hands.
- \$700,000
  > This leaves out the finance lease: \$300,000 + \$400,000. Acquiring equipment by taking on a lease liability is a noncash investing and financing activity.
- [o] \$780,000
  > The bond conversion (\$300,000), the equipment acquired under the finance lease (\$80,000), and the part of the building financed by the mortgage note (\$400,000).

Significant noncash investing and financing activities are left out of the statement itself and disclosed in a supplemental schedule or in the notes: \$300,000 + \$80,000 + \$400,000 = \$780,000. The \$100,000 paid for the building and the \$70,000 paid for the land are investing outflows in the statement. The stock dividend only moves amounts within equity, so it is not reported at all.

```drawing
id: FIG-FAR-01079
# The building is part cash and part noncash
text: Bars to compare. Disclosed as noncash: $780,000: $300,000 (bonds converted), $80,000 (lease) and $400,000 (building: the mortgage note). Investing outflows: $170,000: $100,000 (building) and $70,000 (land).
stack max=780000 Disclosed as noncash: $780,000
- gray 300000 $300,000 ;; Bonds // converted
- dark 80000 $80,000 ;; Lease
- green 400000 $400,000 ;; Building: // the mortgage note
stack max=780000 Investing outflows: $170,000
- green 100000 $100,000 ;; Building
- gray 70000 $70,000 ;; Land
```

</MultipleChoice>

### Computing Income Taxes Paid {/* #computing-income-taxes-paid */}

<Picture name="tax-return" />

Income taxes paid must be disclosed under the indirect method and are a line of their own under the direct method. They are found the way interest paid is: start with income tax expense, remove the part that used no cash, and adjust for the change in what is owed. Deferred tax expense uses no cash, so an increase in a deferred tax liability is subtracted, and an increase in a deferred tax asset, which reduced tax expense without bringing in cash, is added. Tax expense not yet paid stays in income taxes payable, so an increase in income taxes payable is subtracted and a decrease is added. Prepaid income taxes work the other way: an increase means more cash went out than the expense shows, so it is added. Using Δ for the increase in each balance, as in the direct method formulas:

$$
\text{Income taxes paid} = \text{Income tax expense} - \Delta\text{Taxes payable} - \Delta\text{DTL} + \Delta\text{DTA} + \Delta\text{Prepaid taxes}
$$

Grizzly Inc. reports income tax expense of \$90,000, made up of \$70,000 of current expense and \$20,000 of deferred expense from a \$20,000 increase in its deferred tax liability. Its income taxes payable rose by \$5,000. Income taxes paid are \$90,000 - \$5,000 - \$20,000 = \$65,000: the \$70,000 of current expense less the \$5,000 still owed at year-end.

A T account gives the same answer, with both tax liabilities in it. Say that Grizzly's income taxes payable went from \$10,000 to \$15,000 and its deferred tax liability from \$40,000 to \$60,000. Together they start at \$50,000, gain the \$90,000 of expense, and end at \$75,000, so \$65,000 was paid. A deferred tax asset or prepaid taxes would go on the left side of the same account, as a balance to subtract. The entry for the whole year shows where the expense went:

```journal
Dr. Income tax expense[x]    90,000
    Cr. Cash[a]                  65,000
    Cr. Income taxes payable[l]  5,000
    Cr. Deferred tax liability[l] 20,000
```

<RealExample logos="ross-stores" title="Within $1 million of the tax that Ross paid">

Ross Stores reported \$697.1 million of income tax expense for fiscal 2025. Its deferred tax liability rose by \$74.4 million and its income taxes payable by \$18.1 million, \$92.5 million together, so the method gives \$604.6 million of taxes paid. The company reports \$605.6 million, net of refunds. On a real balance sheet, the answer often lands close rather than exactly on the reported number, because small tax balances can sit in other lines ([statements of earnings](https://www.sec.gov/Archives/edgar/data/745732/000074573226000006/R3.htm), [balance sheets](https://www.sec.gov/Archives/edgar/data/745732/000074573226000006/R5.htm), and [statements of cash flows](https://www.sec.gov/Archives/edgar/data/745732/000074573226000006/R9.htm), Form 10-K for fiscal 2025).

</RealExample>

<RealExample logos="cvs-health" title="$408 million of tax expense, $2,166 million paid">

Expense and cash paid can sit far apart on a real filing. In 2025, CVS Health reported income tax expense of \$408 million while paying \$2,166 million of income taxes, and reported interest expense of \$3,119 million while paying \$2,991 million of interest ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/64803/000006480326000010/R7.htm)). Deferred taxes and changes in balances owed can separate accrual expense from cash outflows by billions, which is why GAAP requires both cash paid for interest and cash paid for income taxes to be disclosed separately.

</RealExample>

<MultipleChoice id="MCQ-FAR-00124">

Polar Co. reported income tax expense of \$150,000 for Year 2, made up of current tax expense of \$125,000 and deferred tax expense of \$25,000; its deferred tax liability increased by \$25,000 during the year. Income taxes payable decreased from \$30,000 at January 1, Year 2, to \$18,000 at December 31, Year 2. Polar paid \$60,000 of interest, net of amounts capitalized. What amount should Polar disclose as income taxes paid for Year 2?

- [o] \$137,000
  > Income tax expense of \$150,000, less the \$25,000 of deferred expense that used no cash, plus the \$12,000 decrease in income taxes payable, which Polar paid down.
- \$150,000
  > This reports total income tax expense, \$150,000, as the amount paid. Part of the expense was deferred and used no cash, and Polar also paid down part of the taxes it owed at the start of the year.
- \$162,000
  > This leaves the deferred tax expense in: \$150,000 + \$12,000. The \$25,000 increase in the deferred tax liability is expense that Polar has not paid and will not pay until the temporary differences reverse.
- \$187,000
  > This adds the increase in the deferred tax liability instead of subtracting it: \$150,000 + \$12,000 + \$25,000. A growing deferred tax liability means expense exceeded the taxes currently due.

Income taxes paid = \$150,000 - (-\$12,000) - \$25,000 = \$137,000. Put another way, Polar paid its \$125,000 of current tax expense for Year 2 and also reduced its income taxes payable by \$12,000. The \$60,000 of interest paid is a separate disclosure and does not enter the calculation.

```drawing
id: FIG-FAR-01080
# Deferred tax is not paid yet, but old taxes owed were
text: A running total: Income tax expense, $150,000; deferred to later, minus $25,000; taxes payable paid down, plus $12,000; income taxes paid, $137,000.
bridge h=360 min=100000 $
- (start) Income tax // expense | 150000
- Deferred // to later | -25000
- Taxes payable // paid down | +12000
- (total) Income // taxes paid | 137000
small The columns start at $100,000.
[phone]
table | Amount
- Income tax expense | $150,000
- Deferred to later | (25,000)
- Taxes payable paid down | 12,000
- (total) Income taxes paid | $137,000
```

</MultipleChoice>

---

## Reviewing and Correcting a Draft Statement of Cash Flows {/* #reviewing-and-correcting-a-draft-statement-of-cash-flows */}

A task-based simulation often gives you a staff accountant's draft statement of cash flows alongside supporting schedules and asks you to correct each section. Never rely on the bottom line alone: classification errors and grossed-up noncash transactions leave the net change in cash untouched while distorting operating, investing, and financing subtotals.

<RealExample logos="spirit-airlines" title="$142 million moved between two sections">

In March 2020, Spirit Airlines reported that its 2019 statement of cash flows had a \$142.1 million classification error, moving that amount from other liabilities in operating activities to purchase of property and equipment in investing activities. Net cash provided by operating activities rose from \$409.2 million to \$551.3 million, and net cash used in investing activities increased from \$314.8 million to \$456.9 million. Financing cash flows (\$120.2 million used) and the net decrease in cash (\$25.8 million) did not change. As the company noted, "The error did not stem from a misapplication of GAAP, but rather from a classification error in the preparation of the statements of cash flows" ([Form 10-K/A for 2019](https://s204.q4cdn.com/112592003/files/doc_financials/2019/ar/2019-Form-10-KA.pdf), Note 22).

</RealExample>

**Worked review.** Bear Co.'s unrestricted cash rose from \$65,000 to \$114,000 in Year 2 (a \$49,000 increase), and its restricted cash rose from \$15,000 to \$20,000 (a \$5,000 increase), so combined cash, cash equivalents, and restricted cash rose by \$54,000 (from \$80,000 to \$134,000). A staff accountant prepared a draft that ties to unrestricted cash alone:

```statement
Bear Co.
Condensed Statement of Cash Flows
Year Ended December 31, Year 2

| Draft | Adjustments | Corrected
Net cash provided by operating activities | $194,000 | $4,000 | $198,000
Net cash used in investing activities | (155,000) | 90,000 | (65,000)
Net cash provided by (used in) financing activities | 10,000 | (89,000) | (79,000)
---
Net increase in cash, cash equivalents, and restricted cash | 49,000 | 5,000 | 54,000
Beginning cash, cash equivalents, and restricted cash | 65,000 | 15,000 | 80,000
---
Ending cash, cash equivalents, and restricted cash | $114,000 | $20,000 | $134,000
===
```

Comparing the draft against the supporting documents uncovers four errors:

1. **Dividends paid in operating.** Bear paid \$29,000 of cash dividends, which the draft deducted in operating activities. Dividends paid are a financing outflow: add \$29,000 to operating and subtract \$29,000 from financing (net change in cash: \$0).
2. **Unpaid equipment payable.** Accounts payable rose by \$45,000, including \$25,000 owed for a machine delivered December 20, Year 2 (with \$0 equipment payable at January 1). The draft added the full \$45,000 increase in operating and included the \$25,000 in investing equipment purchases. Only the \$20,000 increase in operating payables belongs in operating, and no cash was paid for the machine yet: subtract \$25,000 from operating, add \$25,000 back to investing (reducing the investing outflow), and disclose \$25,000 as a noncash investing activity (net change in cash: \$0).
3. **Equipment financed by a seller note.** Bear acquired \$60,000 of equipment by signing a long-term note directly to the seller. The draft reported a \$60,000 investing outflow and a \$60,000 financing inflow. Because no cash moved, remove both lines (add \$60,000 to investing and subtract \$60,000 from financing) and disclose \$60,000 as a noncash investing and financing activity (net change in cash: \$0).
4. **Restricted cash omitted.** The draft excluded restricted cash from beginning and ending cash and reported the \$5,000 transfer from Bear's checking account to its restricted account as an investing outflow. Transfers between unrestricted and restricted cash are not cash flows: remove the \$5,000 investing outflow (add \$5,000 to investing), raise the net increase by \$5,000 to \$54,000, and include restricted cash in beginning (\$80,000) and ending (\$134,000) totals.

Summing each section's adjustments confirms the corrected subtotals: operating rises by \$4,000 (+\$29,000 - \$25,000 = +\$4,000, to \$198,000), investing improves by \$90,000 (+\$25,000 + \$60,000 + \$5,000, from (\$155,000) to (\$65,000)), and financing falls by \$89,000 (-\$29,000 - \$60,000, from \$10,000 to (\$79,000)). Bear also discloses \$85,000 of noncash investing and financing activities (\$60,000 seller note plus \$25,000 unpaid equipment).

---

## Practice Problem {/* #practice-problem */}

<Picture name="theater" />

Cub Entertainment provides the following data for the year:

- Net income: \$320,000
- Depreciation: \$75,000
- Gain on sale of building: \$40,000
- Proceeds from sale of building: \$190,000
- Purchase of equipment: \$250,000
- Issuance of common stock: \$100,000
- Repayment of bonds payable: \$150,000
- Dividends paid: \$80,000
- Increase in accounts receivable: \$35,000
- Decrease in accounts payable: \$20,000
- Conversion of preferred stock to common stock: \$50,000

**Required:** Prepare the statement of cash flows using the indirect method.

<Solution>

```statement
Cub Entertainment
Statement of Cash Flows
Year Ended December 31

| Amount
Cash flows from operating activities:
  Net income | $320,000
  Depreciation | 75,000
  Gain on sale of building | (40,000)
  Increase in accounts receivable | (35,000)
  Decrease in accounts payable | (20,000)
---
    Net cash provided by operating activities | 300,000

Cash flows from investing activities:
  Proceeds from sale of building | 190,000
  Purchase of equipment | (250,000)
---
    Net cash used in investing activities | (60,000)

Cash flows from financing activities:
  Issuance of common stock | 100,000
  Repayment of bonds payable | (150,000)
  Dividends paid | (80,000)
---
    Net cash used in financing activities | (130,000)
---
Net increase in cash | $110,000
===
```

**Noncash disclosure:** Conversion of \$50,000 of preferred stock to common stock.

</Solution>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00125">

During Year 2, Bear Co. moved \$200,000 from its operating checking account into an account that its construction loan agreement restricts to paying for a new warehouse. Later in Year 2, Bear paid \$150,000 from the restricted account to the contractor building the warehouse. Bear reports restricted cash on a separate line of its balance sheet. What amount should Bear report as an investing outflow for these transactions in its Year 2 statement of cash flows?

- \$0
  > This treats payments from restricted cash as outside the statement. Restricted cash is part of the statement's totals, so paying the contractor from it is a cash outflow like any other.
- [o] \$150,000
  > The payment to the contractor is spent on a long-term asset, an investing outflow. The transfer into the restricted account is not a cash flow.
- \$200,000
  > This reports the transfer into the restricted account as the outflow. Moving cash between unrestricted and restricted accounts does not change the statement's total, so it is not reported.
- \$350,000
  > This counts both the transfer and the payment. Only the payment to the contractor leaves cash, cash equivalents, and restricted cash.

The statement explains the change in cash, cash equivalents, and restricted cash together, so the \$200,000 transfer is not reported in any section. The \$150,000 paid to the contractor left that combined total and was spent to acquire a building, so it is an investing outflow. Because Bear shows restricted cash on its own line, it also reconciles its balance sheet lines to the statement's totals and discloses the nature of the restriction.

```drawing
id: FIG-FAR-01081
# Moving cash between two accounts does not spend it
text: A table. Checking account, The transfer: -$200,000. Restricted account, The transfer: +$200,000; The payment: -$150,000. Both together, The transfer: No change; The payment: -$150,000.
table Change in | The transfer | The payment
- Checking account | -$200,000 |
- Restricted account | +$200,000 | -$150,000
- (total) Both together | No change | __-$150,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00126">

Polar Co. uses the direct method. Its Year 2 cash receipts and payments included the following:

| Item | Amount |
|---|---:|
| Cash received from customers | \$900,000 |
| Cash from selling crypto assets received from customers as payment and sold nearly immediately | 50,000 |
| Operating lease payments | 60,000 |
| Finance lease payments, including \$8,000 of interest | 40,000 |
| Income taxes paid | 70,000 |
| Dividends paid to Polar's stockholders | 30,000 |
| Dividends received on an investment in equity securities | 10,000 |

What amount should Polar report as net cash provided by operating activities for Year 2?

- \$772,000
  > This leaves out the \$50,000 from the crypto assets: \$822,000 - \$50,000. Crypto received from customers as payment and sold nearly immediately is in substance a collection from customers, so the proceeds are operating.
- \$790,000
  > This subtracts the whole \$40,000 finance lease payment: \$822,000 - \$32,000. Only the \$8,000 of interest is operating; the \$32,000 of principal is a financing outflow.
- \$792,000
  > This subtracts the \$30,000 of dividends paid: \$822,000 - \$30,000. Dividends paid are distributions to owners, a financing outflow.
- [o] \$822,000
  > Receipts of \$960,000 (\$900,000 + \$50,000 + \$10,000), less operating lease payments of \$60,000, finance lease interest of \$8,000, and income taxes of \$70,000.

| Polar Co.: Operating Activities (Direct Method) | Amount |
|---|---:|
| Cash received from customers | \$900,000 |
| Proceeds from crypto assets received from customers | 50,000 |
| Dividends received | 10,000 |
| Operating lease payments | (60,000) |
| Interest paid on finance lease | (8,000) |
| Income taxes paid | (70,000) |
| **Net cash provided by operating activities** | **\$822,000** |

The \$32,000 of finance lease principal and the \$30,000 of dividends paid are financing outflows.

```drawing
id: FIG-FAR-01082
# Of the finance lease payment, only the interest is operating
text: Bars to compare. Operating lease payments: $60,000: $60,000 (all operating). Finance lease payments: $40,000: $8,000 (interest: operating) and $32,000 (principal: financing).
stack max=60000 Operating lease payments: $60,000
- green 60000 $60,000 ;; All operating
stack max=60000 Finance lease payments: $40,000
- green 8000 $8,000 ;; Interest: // operating
- gray 32000 $32,000 ;; Principal: // financing
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00127">

Kodiak Corp. reported net income of \$150,000 for Year 2, after depreciation expense of \$30,000. During Year 2, unearned revenue decreased by \$12,000, the deferred tax liability increased by \$8,000, and prepaid insurance increased by \$4,000. In December, Year 2, Kodiak declared a \$20,000 cash dividend, payable in January, Year 3. What amount should Kodiak report as net cash provided by operating activities for Year 2 under the indirect method?

- \$152,000
  > This subtracts the \$20,000 dividend: \$172,000 - \$20,000. Dividends are a financing activity, and this one was not even paid in Year 2.
- \$156,000
  > This subtracts the increase in the deferred tax liability: \$150,000 + \$30,000 - \$12,000 - \$8,000 - \$4,000. Deferred tax expense reduced net income without using cash, so the increase is added back.
- [o] \$172,000
  > Net income of \$150,000, plus \$30,000 of depreciation and the \$8,000 increase in the deferred tax liability, less the \$12,000 decrease in unearned revenue and the \$4,000 increase in prepaid insurance.
- \$196,000
  > This adds the decrease in unearned revenue: \$150,000 + \$30,000 + \$12,000 + \$8,000 - \$4,000. A decrease means revenue was earned from cash collected in an earlier year, so it is subtracted.

| Kodiak Corp.: Operating Activities | Amount |
|---|---:|
| Net income | \$150,000 |
| Depreciation expense | 30,000 |
| Decrease in unearned revenue | (12,000) |
| Increase in deferred tax liability | 8,000 |
| Increase in prepaid insurance | (4,000) |
| **Net cash provided by operating activities** | **\$172,000** |

The deferred items follow the same logic as current assets and liabilities: a growing liability conserved cash, and a shrinking one used it.

```drawing
id: FIG-FAR-01083
# A shrinking liability uses cash, and a growing one saves it
text: A running total: Net income, $150,000; depreciation, plus $30,000; unearned revenue fell, minus $12,000; deferred tax rose, plus $8,000; prepaid rose, minus $4,000; operating cash, $172,000.
bridge h=360 min=130000 $
- (start) Net // income | 150000
- Depreciation | +30000
- Unearned // revenue fell | -12000
- Deferred // tax rose | +8000
- Prepaid // rose | -4000
- (total) Operating // cash | 172000
small The columns start at $130,000.
[phone]
table | Amount
- Net income | $150,000
- Depreciation | 30,000
- Unearned revenue fell | (12,000)
- Deferred tax rose | 8,000
- Prepaid rose | (4,000)
- (total) Operating cash | $172,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00128">

Panda Industries reported operating expenses of \$400,000 for Year 2, including \$60,000 of depreciation. During Year 2, prepaid insurance increased by \$5,000, and accrued wages payable decreased by \$8,000. Panda uses the direct method. What amount should Panda report as cash paid for operating expenses for Year 2?

- \$343,000
  > This subtracts the increase in prepaid insurance: \$340,000 - \$5,000 + \$8,000. Paying for insurance in advance takes more cash than the year's expense, so the increase is added.
- [o] \$353,000
  > Operating expenses of \$340,000 excluding depreciation, plus the \$5,000 increase in prepaids and the \$8,000 decrease in accrued wages.
- \$400,000
  > This reports operating expenses as if all were paid in cash. Depreciation used no cash, and the changes in prepaids and accrued wages also separate the expense from the cash paid.
- \$413,000
  > This leaves depreciation in: \$400,000 + \$5,000 + \$8,000. Depreciation is a noncash expense, so it is removed before adjusting for prepaids and accrued liabilities.

Cash paid for operating expenses = operating expenses excluding noncash items + increase in prepaids - increase in accrued liabilities = (\$400,000 - \$60,000) + \$5,000 - (-\$8,000) = \$353,000. Paying down accrued wages took \$8,000 more cash than the year's wage expense, and building up prepaid insurance took \$5,000 more.

```drawing
id: FIG-FAR-01084
# Take out depreciation, then add the extra cash paid
text: A running total: Operating expenses, $400,000; depreciation, minus $60,000; insurance paid ahead, plus $5,000; old wages paid, plus $8,000; cash paid, $353,000.
bridge h=360 min=300000 $
- (start) Operating // expenses | 400000
- Depreciation | -60000
- Insurance // paid ahead | +5000
- Old wages // paid | +8000
- (total) Cash // paid | 353000
small The columns start at $300,000.
[phone]
table | Amount
- Operating expenses | $400,000
- Depreciation | (60,000)
- Insurance paid ahead | 5,000
- Old wages paid | 8,000
- (total) Cash paid | $353,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00129">

Grizzly Inc. had cash and cash equivalents of \$70,000 at January 1, Year 2. The following relates to Year 2:

| Item | Amount |
|---|---:|
| Net income | \$200,000 |
| Depreciation expense | 40,000 |
| Gain on sale of land | 15,000 |
| Proceeds from sale of land | 65,000 |
| Increase in accounts receivable | 25,000 |
| Purchase of equipment for cash | 120,000 |
| Common stock issued to acquire a building | 300,000 |
| Repayment of notes payable | 50,000 |
| Cash dividends paid | 30,000 |

What amount should Grizzly report as cash and cash equivalents at December 31, Year 2?

- [o] \$135,000
  > The \$70,000 beginning balance plus a \$65,000 net increase: operating \$200,000, investing (\$55,000), and financing (\$80,000).
- \$150,000
  > This leaves the \$15,000 gain in operating activities, so operating cash flows are \$215,000 and the ending balance \$150,000. The full \$65,000 of proceeds is reported in investing, so the gain is subtracted from net income to avoid counting it twice.
- \$165,000
  > This adds the \$15,000 gain to net income instead of subtracting it, overstating operating cash flows by \$30,000: \$135,000 + \$30,000. The gain is part of the land sale proceeds, which are already in investing, so it is subtracted.
- \$185,000
  > This adds the increase in accounts receivable, overstating operating cash flows by \$50,000: \$135,000 + \$50,000. Sales that customers have not yet paid for brought in no cash, so the increase is subtracted.

| Grizzly Inc. | Amount |
|---|---:|
| Operating: \$200,000 + \$40,000 - \$15,000 - \$25,000 | \$200,000 |
| Investing: \$65,000 - \$120,000 | (55,000) |
| Financing: -\$50,000 - \$30,000 | (80,000) |
| **Net increase in cash and cash equivalents** | **65,000** |
| Cash and cash equivalents, January 1, Year 2 | 70,000 |
| **Cash and cash equivalents, December 31, Year 2** | **\$135,000** |

The building acquired for common stock moved no cash, so it is left out of the statement and disclosed as a noncash investing and financing activity.

```drawing
id: FIG-FAR-01085
# Three totals turn $70,000 of cash into $135,000
text: A running total: January 1, $70,000; operating, plus $200,000; investing, minus $55,000; financing, minus $80,000; December 31, $135,000.
bridge h=360 $
- (start) January 1 | 70000
- Operating | +200000
- Investing | -55000
- Financing | -80000
- (total) December 31 | 135000
[phone]
table | Amount
- January 1 | $70,000
- Operating | 200,000
- Investing | (55,000)
- Financing | (80,000)
- (total) December 31 | $135,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00130">

Bear Co. uses the indirect method to report its operating activities. Which of the following must Bear disclose separately, because its statement of cash flows does not otherwise show it?

- [o] Cash paid for interest and for income taxes
  > The indirect method starts from net income, which buries the interest and income taxes paid, so both amounts are disclosed separately.
- Cash received from customers and paid to suppliers
  > These are lines of the direct method. An entity that uses the indirect method does not have to report them.
- Depreciation expense and gains on sales of equipment
  > These already appear as adjustments to net income in the operating section under the indirect method.
- Purchases of equipment and proceeds from selling it
  > These are investing activities, reported on separate lines on the face of the statement.

An entity that uses the indirect method must disclose interest paid, net of amounts capitalized, and income taxes paid, in the statement or in the notes, because its operating section shows only adjustments to net income. It must also disclose significant noncash investing and financing activities and its policy for deciding which items are cash equivalents. Direct method lines are not required, and the other items already appear in the statement.

```drawing
id: FIG-FAR-01086
# Net income hides what was paid for interest and taxes
text: A table. Operating section starts with, Direct method: Cash from customers; Indirect method: Net income. Interest and taxes paid, Direct method: Lines of their own; Indirect method: Hidden in net income. Separate disclosure, Direct method: Not needed; Indirect method: Required.
table | Direct method | Indirect method
- Operating section starts with | Cash from customers | Net income
- Interest and taxes paid | Lines of their own | __Hidden in net income__
- (total) Separate disclosure | Not needed | Required
[phone]
table | Direct | Indirect
- First line | Cash from customers | Net income
- Interest and taxes paid | On their own lines | __Hidden__
- (total) Separate disclosure | Not needed | Required
```

</MultipleChoice>
