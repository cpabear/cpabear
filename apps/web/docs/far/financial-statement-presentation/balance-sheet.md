---
uid: far-balance-sheet
description: "The classified balance sheet: current and noncurrent items, equity, working capital, and required disclosures. Free FAR chapter with practice questions."
---

# Balance Sheet / Statement of Financial Position

<Picture name="bookkeeper" />

The **balance sheet** (also called the **statement of financial position**) reports an entity's **assets**, **liabilities**, and **stockholders' equity** at a specific **point in time**. It is the only primary financial statement that shows a snapshot rather than activity over a period, and it answers a simple question: what does the company own, what does it owe, and what is left for the owners right now?

$$
\text{Assets} = \text{Liabilities} + \text{Stockholders' Equity}
$$

Lenders and investors read the balance sheet mainly to judge liquidity and solvency, so the most important skill it tests is **classification**: is an item current or noncurrent, and where in the statement does it belong? FAR simulations often give you a trial balance and ask you to prepare a classified balance sheet or to find the errors in one. This chapter walks through the sections of a classified balance sheet in order (current assets, noncurrent assets, current and noncurrent liabilities, and equity), then covers working capital, formats, and disclosures, and ends with a practice problem.

---

## Classified and Unclassified Balance Sheets {/* #classified-and-unclassified-balance-sheets */}

<Picture name="bank" />

A **classified** balance sheet separates assets and liabilities into **current** and **noncurrent** groups. Most commercial and industrial companies use it, and it is the format the exam tests almost exclusively. An **unclassified** balance sheet lists assets and liabilities without that split, usually in order of liquidity. Banks and other financial institutions often use it, because for them the current/noncurrent line is less meaningful. The Sample Financial Statements chapter shows [both kinds](./sample-financial-statements.md#how-industries-differ): Bear Co., Apple, Costco, and Con Edison classify their balance sheets, and JPMorgan Chase does not.

The dividing line is **one year from the balance sheet date or the operating cycle, whichever is longer**. The **operating cycle** is the time it takes to turn cash into inventory, inventory into receivables, and receivables back into cash. For most companies it is shorter than a year, so the one-year test applies. A company with a long cycle, such as a winery aging its product, uses the longer cycle.

If the winery's cycle is three years, all the wine that it expects to sell within those three years is current:

```drawing
id: FIG-FAR-00031
# The line falls after one year, or after one cycle if that is longer
text: Two bars, each of the next five years. For most companies, whose cycle is shorter than a year, only the first year is current, and the other four are noncurrent. For a winery with a cycle of three years, the first three years are current, and the last two are noncurrent.
slide: far/2.1/line/4
stack max=5 Most companies: a cycle shorter than a year
- green 1 Current ;; One year
- gray 4 Noncurrent
stack max=5 A winery: a cycle of three years
- green 3 Current ;; One cycle
- gray 2 Noncurrent
```

<RealExample logos="brown-forman" title="Whiskey that ages for years as a current asset">

<Picture name="whiskey-barrels" />

Whiskey works the same way. Brown-Forman, the maker of Jack Daniel's, ages most of its whiskey in barrels for three years or more. At April 30, 2026, it had about \$1.6 billion of whiskey in barrels and reported all of it as a current asset. Its [Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/14693/000001469326000024/R10.htm) gives industry practice as the reason, and the operating cycle rule leads to the same answer.

</RealExample>

<MultipleChoice id="MCQ-FAR-00086">

Kodiak Corp. distills whiskey and ages it in barrels for four years before selling it, so its operating cycle is about four and a half years. At December 31, Year 2, Kodiak holds whiskey inventory that it expects to sell over the next four years. How should Kodiak classify this inventory in its December 31, Year 2, balance sheet?

- As a noncurrent asset, because it will not be sold within one year
  > The one-year test applies only when the operating cycle is shorter than a year. Kodiak's cycle is longer, so the cycle is the dividing line.
- As current only for the part expected to be sold within one year
  > This splits the inventory by the one-year test. Inventory that will be sold within the operating cycle is current in full when the cycle is longer than a year.
- As a long-term investment, because its value rises as it ages
  > Kodiak holds the whiskey for sale in the ordinary course of business. Aging is part of producing it, not an investment.
- [o] As a current asset, because it is sold within the operating cycle
  > Current assets are expected to be converted to cash, sold, or consumed within one year or the operating cycle, whichever is longer, and Kodiak's cycle is about four and a half years.

The dividing line between current and noncurrent is one year from the balance sheet date or the operating cycle, whichever is longer. Kodiak's cycle runs about four and a half years, so all of the whiskey it expects to sell within that cycle is a current asset, even the barrels that will not be sold for several years.

```drawing
id: FIG-FAR-00625
# The line moves out to the end of Kodiak's cycle
text: A timeline. December 31, Year 2: Balance sheet date. One year later: The line for most companies. One cycle later: Kodiak's line. A period: All the whiskey is sold: current.
timeline 0..4.5 pad=150
- 0 w=340 December 31, Year 2 ;; Balance sheet date
- 1 ^ w=420 One year later ;; The line for most companies
- 4.5 w=300 One cycle later ;; __Kodiak's line__
- span green 0..4 All the whiskey is sold: current
```

</MultipleChoice>

---

## Assets {/* #assets */}

Under the FASB Conceptual Framework, an asset is "a present right of an entity to an economic benefit."

### Current Assets {/* #current-assets */}

Current assets are expected to be **converted to cash, sold, or consumed within one year** (or the operating cycle, if longer). They are presented in order of **liquidity**:

| Category | Examples |
|---|---|
| **Cash and cash equivalents** | Bank balances, money market funds, Treasury bills with an original maturity of three months or less |
| **Short-term investments** | Trading securities, available-for-sale (AFS) debt securities expected to be sold within one year |
| **Accounts receivable** | Trade receivables, net of the allowance for credit losses |
| **Inventories** | Raw materials, work in process, finished goods |
| **Prepaid expenses** | Prepaid insurance, prepaid rent |
| **Other current assets** | Current portion of notes receivable, income tax receivable |

Bear Co.'s current assets section looks like this:

```statement
Bear Co.
Balance Sheet (Partial)
December 31

| Amount
Current assets:
  Cash and cash equivalents | $85,000
  Short-term investments | 40,000
  Accounts receivable, net of $12,000 allowance | 188,000
  Inventories | 220,000
  Prepaid expenses | 15,000
---
    Total current assets | $548,000
```

Cash that is restricted for a long-term purpose is **not** a current asset. A **sinking fund** set aside to retire bonds in five years is a noncurrent investment, even though it holds cash.

<MultipleChoice id="MCQ-FAR-00087">

At December 31, Year 2, Bear Co. held the following:

| Item | Amount |
|---|---:|
| Checking account balance | \$60,000 |
| Money market fund | 25,000 |
| Three-month Treasury bill bought on December 1, Year 2 | 40,000 |
| Six-month Treasury bill bought on September 1, Year 2, maturing February 28, Year 3 | 30,000 |
| Cash in a sinking fund to retire bonds due in Year 7 | 50,000 |

What amount should Bear report as cash and cash equivalents in its December 31, Year 2, balance sheet?

- \$85,000
  > This leaves out the three-month Treasury bill: \$60,000 + \$25,000. A Treasury bill with an original maturity of three months or less is a cash equivalent.
- \$100,000
  > This leaves out the money market fund: \$60,000 + \$40,000. Money market funds are highly liquid and are commonly treated as cash equivalents.
- [o] \$125,000
  > The checking account, the money market fund, and the Treasury bill bought with three months to maturity.
- \$155,000
  > This adds the six-month Treasury bill because it matures within three months of year-end: \$125,000 + \$30,000. A cash equivalent must have an original maturity of three months or less when the holder buys it, and this bill had six months, so it is a short-term investment.

Cash and cash equivalents are \$60,000 + \$25,000 + \$40,000 = \$125,000. The six-month Treasury bill is a short-term investment, a current asset reported separately, and the sinking fund is restricted for a long-term purpose, so it is a noncurrent investment.

```drawing
id: FIG-FAR-00626
# What counts is how long a bill had left when Bear bought it
text: A timeline from September 1 to February 28, when both Treasury bills are due. The bill bought on September 1 had six months left, so it is a short-term investment. The bill bought on December 1 had three months left, so it is a cash equivalent. With the checking account and the money market fund, cash and cash equivalents are $125,000.
timeline 0..6 pad=130
- 0 September 1 ;; Buys one bill
- 3 December 1 ;; Buys the other
- 6 February 28 ;; Both are due
- span gray 0..6 Six months: an investment
- span row=2 green 3..6 Three months: cash equivalent
small $60,000 + $25,000 + $40,000 = $125,000
```

</MultipleChoice>

#### Installment Receivables and Long-Term Prepayments {/* #installment-receivables-and-long-term-prepayments */}

<Picture name="invoice" />

The one-year (or operating cycle) test has a few refinements for receivables and prepayments. **Installment receivables** from customers are current in full, even when some payments are due more than a year away, as long as the terms match the company's normal trade practice, because they are part of its ordinary business. A receivable from an **unusual transaction**, such as a loan to an officer, an employee, or an affiliate, or the sale of a building or equipment, is different: it is current only for the part expected to be collected within 12 months.

**Prepaid expenses** are current assets even though they will never turn into cash, because paying in advance spares current assets that would otherwise be used during the coming year. A prepayment that covers several years, though, is current only for the part that will be used up in the coming year (or operating cycle); the rest is a noncurrent asset.

On December 31, Year 2, Bear Co. pays \$36,000 for a three-year insurance policy that starts on January 1, Year 3, and lends \$50,000 to its chief financial officer, repayable in Year 5. Bear also sells furniture on 24-month installment terms, its normal practice, and holds \$80,000 of such receivables, \$35,000 of which are due after Year 3. Bear reports \$12,000 of prepaid insurance and all \$80,000 of the installment receivables as current assets, and the other \$24,000 of prepaid insurance and the \$50,000 loan to the officer as noncurrent assets.

```drawing
id: FIG-FAR-00032
# Who owes the money, and why, decides where it goes
text: Two receivables of Bear Co. Its customers owe $80,000 on Bear's normal terms, so all of it is current. An officer owes $50,000, due in Year 5, so it is noncurrent.
slide: far/2.1/assets/2
cards h=230
- ![living-room] Customers owe $80,000 // on Bear's normal terms ;; __All of it is current__
- ![boss] An officer owes $50,000, // due in Year 5 ;; Noncurrent
```

The insurance is a single payment that becomes two assets, because only the first 12 months of the policy fall within the coming year:

```drawing
id: FIG-FAR-00033
# One payment for insurance, two assets
text: Thirty-six blocks, one for each month of the policy, from January, Year 3, to December, Year 5. The first 12 are the $12,000 of prepaid insurance that is current. The other 24 are the $24,000 that is noncurrent.
slide: far/2.1/assets/4
cap $36,000 for 36 months
blocks 36 ;; January, Year 3 | December, Year 5
- green 12
eq **$12,000** current | [q:**$24,000** noncurrent]
```

<MultipleChoice id="MCQ-FAR-00088">

Grizzly Inc., whose operating cycle is shorter than one year, reports the following assets at December 31, Year 2:

| Asset | Amount |
|---|---:|
| Cash | \$90,000 |
| Trade installment receivables on Grizzly's normal 30-month terms, of which \$70,000 is due after Year 3 | 210,000 |
| Inventory | 160,000 |
| Note receivable from the sale of a warehouse, due in Year 5 | 120,000 |
| Advance to an officer, repayable in Year 3 | 15,000 |

What amount should Grizzly report as total current assets in its December 31, Year 2, balance sheet?

- \$405,000
  > This leaves out the \$70,000 of installment receivables due after Year 3: \$475,000 - \$70,000. Installment receivables that follow the company's normal trade terms are current in full.
- \$460,000
  > This leaves out the advance to the officer: \$475,000 - \$15,000. A receivable from an officer is noncurrent only if it will not be collected within 12 months, and this one is due in Year 3.
- [o] \$475,000
  > Cash, all of the trade installment receivables, inventory, and the officer's advance, which will be repaid within 12 months.
- \$595,000
  > This adds the note from the warehouse sale: \$475,000 + \$120,000. A receivable from an unusual transaction, such as the sale of a building, is current only for the part to be collected within 12 months, and this note is due in Year 5.

Current assets are \$90,000 + \$210,000 + \$160,000 + \$15,000 = \$475,000. The installment receivables are current in full because they follow Grizzly's normal trade terms. The note from the warehouse sale arose from an unusual transaction and will not be collected within 12 months, so it is a noncurrent asset.

```drawing
id: FIG-FAR-00627
# Normal trade terms make even the late payments current
text: Bars to compare. Customers' installments, on normal terms: $210,000: $140,000 (due in Year 3) and $70,000 (due later: still current). Note from the sale of a warehouse: $120,000: $120,000 (due in Year 5: noncurrent). Current assets: $90,000 + $210,000 + $160,000 + $15,000 = $475,000.
stack max=210000 Customers' installments, on normal terms: $210,000
- green 140000 $140,000 ;; Due in Year 3
- green 70000 $70,000 ;; Due later: __still current__
stack max=210000 Note from the sale of a warehouse: $120,000
- gray 120000 $120,000 ;; Due in Year 5: noncurrent
small Current assets: $90,000 + $210,000 + $160,000 + $15,000 = $475,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00089">

On January 1, Year 2, Panda Industries paid \$90,000 in advance for three years' rent on a warehouse, covering Year 2 through Year 4. On October 1, Year 2, it paid \$24,000 for a one-year insurance policy that runs through September 30, Year 3. Panda's operating cycle is shorter than one year. What amount, if any, should Panda report as prepaid expenses within current assets in its December 31, Year 2, balance sheet?

- \$0
  > This excludes prepaid expenses because they will never be converted into cash. They are current assets because paying in advance spares current assets that would otherwise be used in the coming year.
- [o] \$48,000
  > The \$30,000 of rent for Year 3 and the \$18,000 of insurance for the nine months of Year 3 that the policy still covers.
- \$54,000
  > This leaves the whole \$24,000 premium in prepaid insurance: \$30,000 + \$24,000. Three months of coverage expired in Year 2, so \$6,000 is Year 2 insurance expense and \$18,000 remains.
- \$78,000
  > This classifies all \$60,000 of unexpired rent as current: \$60,000 + \$18,000. Only the \$30,000 for Year 3 will be used up in the coming year; the \$30,000 for Year 4 is a noncurrent asset.

Of the \$90,000 rent prepayment, \$30,000 expired in Year 2, \$30,000 covers Year 3 and is current, and \$30,000 covers Year 4 and is noncurrent. Of the \$24,000 insurance premium, \$6,000 (3/12) expired in Year 2 and \$18,000 (9/12) covers Year 3. Prepaid expenses within current assets are \$30,000 + \$18,000 = \$48,000, and the other \$30,000 of prepaid rent is reported with other noncurrent assets.

```drawing
id: FIG-FAR-00628
# Only what covers Year 3 is a current asset
text: A timeline of three years. Of the $90,000 of rent, $30,000 covers Year 2 and is used up, $30,000 covers Year 3 and is current, and $30,000 covers Year 4 and is noncurrent. Of the $24,000 of insurance, $6,000 is used up in Year 2, and $18,000 covers the first nine months of Year 3 and is current.
timeline 0..36
- year gray 0..12 Year 2
- year gray 12..24 Year 3
- year gray 24..36 Year 4
- span gray 0..12 Rent: $30,000 used up
- span green 12..24 Rent: $30,000 current
- span gray 24..36 Rent: $30,000 noncurrent
- span row=2 green 12..21 Insurance: $18,000
[phone]
table | Rent | Insurance
- Year 2, used up | $30,000 | $6,000
- Year 3, current | __30,000__ | __18,000__
- Year 4, noncurrent | 30,000 | 0
- (total) Paid | $90,000 | $24,000
```

</MultipleChoice>

### Noncurrent Assets {/* #noncurrent-assets */}

<Picture name="coins" />

**Investments and funds** include equity method investments, held-to-maturity debt securities, AFS debt securities not expected to be sold within one year, sinking funds, and the cash surrender value of life insurance. Whether an AFS debt security is current depends on when management expects to turn it into cash, by selling it or collecting it at maturity, not on its original term. A 10-year bond that management plans to sell next quarter is current.

**Property, plant, and equipment (PP&E)** is reported at cost less accumulated depreciation. Land is not depreciated. Companies usually present PP&E by major class, with the accumulated depreciation shown on the face of the statement or in the notes:

```statement
Property, plant, and equipment

| Cost | Accumulated depreciation | Net
Land | $200,000 | - | $200,000
Buildings | 800,000 | $(240,000) | 560,000
Equipment | 350,000 | (105,000) | 245,000
---
Total | $1,350,000 | $(345,000) | $1,005,000
===
```

**Intangible assets** lack physical substance but provide future benefits. Finite-lived intangibles, such as patents, copyrights, and customer lists, are amortized and reported net of accumulated amortization. Indefinite-lived intangibles, such as a trademark the company expects to keep renewing, are not amortized but are tested for impairment at least annually. **Goodwill** is reported separately. Public business entities do not amortize it; private companies and not-for-profit entities may elect to amortize it over 10 years or less.

**Other noncurrent assets** include deferred tax assets (which are always classified as noncurrent), long-term prepayments, and operating lease right-of-use assets.

<MultipleChoice id="MCQ-FAR-00090">

Panda Industries' records show the following balances at December 31, Year 2:

| Account | Amount |
|---|---:|
| Cash in checking accounts | \$70,000 |
| Accounts receivable, net of the allowance for credit losses | 134,000 |
| Inventory | 180,000 |
| Prepaid insurance for Year 3 | 9,000 |
| AFS debt securities (bonds maturing in Year 9), which management plans to sell in March, Year 3 | 40,000 |
| Cash in a sinking fund to retire bonds payable due in Year 6 | 50,000 |
| Deferred tax asset | 15,000 |
| Cash surrender value of officers' life insurance | 12,000 |

Panda's operating cycle is shorter than one year. What amount should Panda report as total current assets in its December 31, Year 2, balance sheet?

- \$393,000
  > This leaves out the AFS debt securities: \$433,000 - \$40,000. Their classification depends on when management expects to turn them into cash, not on the bonds' maturity, and Panda plans to sell them within the year.
- [o] \$433,000
  > Cash (\$70,000), net receivables (\$134,000), inventory (\$180,000), prepaid insurance (\$9,000), and the AFS securities Panda plans to sell in March, Year 3 (\$40,000).
- \$448,000
  > This adds the deferred tax asset: \$433,000 + \$15,000. Deferred tax assets are always classified as noncurrent.
- \$483,000
  > This adds the sinking fund: \$433,000 + \$50,000. Cash set aside to retire long-term debt is restricted for a noncurrent purpose and is reported with investments and funds, even though it is cash.

Current assets are those expected to be converted to cash, sold, or consumed within one year (or the operating cycle, if longer): \$70,000 + \$134,000 + \$180,000 + \$9,000 + \$40,000 = \$433,000. The sinking fund (\$50,000) and the cash surrender value of life insurance (\$12,000) are noncurrent investments and funds, and the deferred tax asset (\$15,000) is noncurrent by rule.

```drawing
id: FIG-FAR-00629
# The plan to sell counts, not when the bonds mature
text: A table. Cash, Current: $70,000. Receivables, net, Current: 134,000. Inventory, Current: 180,000. Prepaid insurance, Current: 9,000. Bonds to be sold in March, Current: 40,000. Sinking fund, Noncurrent: $50,000. Deferred tax asset, Noncurrent: 15,000. Life insurance, Noncurrent: 12,000. Total, Current: $433,000; Noncurrent: $77,000.
table | Current | Noncurrent
- Cash | $70,000 |
- Receivables, net | 134,000 |
- Inventory | 180,000 |
- Prepaid insurance | 9,000 |
- Bonds to be sold in March | __40,000__ |
- Sinking fund | | $50,000
- Deferred tax asset | | 15,000
- Life insurance | | 12,000
- (total) Total | $433,000 | $77,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00091">

Bear Co., a public business entity, owns each of the following assets at December 31, Year 2. Which of them should Bear report net of accumulated amortization in its balance sheet?

- [o] A patent with eight years of remaining legal life
  > A patent is a finite-lived intangible asset, so it is amortized and reported net of accumulated amortization.
- A trademark Bear expects to keep renewing indefinitely
  > A trademark the company expects to renew indefinitely is an indefinite-lived intangible. It is not amortized but is tested for impairment at least annually.
- Goodwill from Bear's acquisition of Polar Co.
  > A public business entity does not amortize goodwill. It reports goodwill separately and tests it for impairment.
- Land on which Bear's headquarters building stands
  > Land is property, plant, and equipment with an unlimited useful life, so it is neither depreciated nor amortized.

Finite-lived intangible assets, such as patents, copyrights, and customer lists, are amortized and reported net of accumulated amortization. Indefinite-lived intangibles, such as a trademark the company expects to keep renewing, are not amortized, and neither is the goodwill of a public business entity; private companies and not-for-profit entities may elect to amortize goodwill over 10 years or less. Land is not depreciated.

```drawing
id: FIG-FAR-00630
# Only a life that ends is spread over the years
text: A table. Patent, eight years left, Does its life end?: Yes; Amortized?: Yes. Trademark, to be renewed, Does its life end?: No; Amortized?: No. Goodwill, public company, Does its life end?: No; Amortized?: No. Land, Does its life end?: No; Amortized?: No.
table Asset | Does its life end? | Amortized?
- Patent, eight years left | Yes | __Yes__
- Trademark, to be renewed | No | No
- Goodwill, public company | No | No
- Land | No | No
```

</MultipleChoice>

---

## Liabilities {/* #liabilities */}

Under the FASB Conceptual Framework, a liability is "a present obligation of an entity to transfer an economic benefit."

### Current Liabilities {/* #current-liabilities */}

Current liabilities are obligations expected to be settled within **one year** (or the operating cycle, if longer), usually with current assets:

| Category | Examples |
|---|---|
| **Accounts payable** | Trade payables to suppliers |
| **Accrued liabilities** | Wages payable, interest payable, taxes payable |
| **Unearned revenue** | Customer deposits, gift card liabilities |
| **Short-term notes payable** | Bank lines of credit, commercial paper |
| **Current portion of long-term debt** | Principal payments due within one year |
| **Dividends payable** | Declared but unpaid cash dividends |

A declared but unpaid cash dividend is a current liability, because the declaration creates the obligation. (A declared stock dividend is not a liability; it stays in equity.)

Two classification rules for debt come up often.

<Picture name="note-swap" />

**Short-term debt expected to be refinanced.** A short-term obligation is classified as **current** unless the entity intends to refinance it on a long-term basis **and** demonstrates the ability to do so before the financial statements are issued (or available to be issued). Under GAAP, it demonstrates that ability either by actually refinancing the obligation on a long-term basis after the balance sheet date, or by entering into a qualifying financing agreement that clearly permits long-term refinancing.

Panda Industries, for example, owes \$100,000 on a note due February 15, Year 3. On February 1, it issues \$75,000 of five-year notes, and on February 15 it uses that money and \$25,000 of its own cash to pay the old note. It issues its Year 2 statements on March 10. In its December 31, Year 2, balance sheet, \$75,000 of the old note is noncurrent, and only the \$25,000 that it paid from its own cash is current:

```drawing
id: FIG-FAR-00034
# The new notes came before the statements were issued
text: A timeline. December 31 is year-end. On February 1, Panda issues new five-year notes of $75,000. On February 15, it pays the old note. On March 10, it issues its statements. Under it, a bar of the $100,000 note at December 31: $75,000 is noncurrent, and $25,000 is current.
slide: far/2.1/refi/2
timeline pad=0 0..75
- 0 December 31 ;; Year-end
- 32 ^ February 1 ;; New five-year notes, $75,000
- 46 February 15 ;; The old note is paid
- 69 ^ March 10 ;; Statements are issued
stack max=100 The $100,000 note at December 31
- gray 75 $75,000 ;; Noncurrent
- green 25 $25,000 ;; Current
```

The order matters. If Panda had paid the whole note with cash and issued the new notes afterward, all \$100,000 would be current at December 31, because paying the note used up current assets that the new notes only replaced.

<RealExample logos="marriott" title="Short-term paper reported as long-term debt">

<Picture name="mountain-hotel" />

An agreement can show the ability too. At the end of 2025, Marriott owed about \$1.2 billion of commercial paper, which generally comes due in 45 days or less, and it reported all of that paper as long-term debt. According to its [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1048286/000104828626000007/R18.htm), it intends to refinance the paper on a long-term basis, and a \$4.5 billion bank facility that runs to December 2027 gives it the ability to.

</RealExample>

**Debt covenant violations.** Long-term debt becomes **current** if the borrower has violated a covenant at the balance sheet date and the violation makes the debt callable by the lender. It stays noncurrent only if the lender waives the right to demand repayment for more than one year from the balance sheet date, or if the agreement gives a grace period and it is probable that the violation will be cured within it.

Suppose that Bear Co. has violated a covenant on a bank loan due in Year 7, so the bank could call the loan at December 31, Year 2. If the bank waives that right until July 1, Year 3, the loan is still current, because the waiver covers only six months. If the waiver runs until February 1, Year 4, the loan stays noncurrent:

```drawing
id: FIG-FAR-00035
# A waiver has to run past the one-year line
text: A timeline from the balance sheet date, December 31, Year 2, into Year 4, with a line one year later. A waiver until July 1, Year 3, ends before that line, so the loan is current. A waiver until February 1, Year 4, runs past it, so the loan is noncurrent.
slide: far/2.1/covenant/4
timeline pad=0 0..18
- year gray 0..12 Year 3
- year gray 12..18 Year 4
- 0 December 31, Year 2 ;; The balance sheet date
- 12 One year later
- span green 0..6 Until July 1: current
- span row=2 gray 0..13 Until February 1: noncurrent
[phone]
timeline upright 0..18
- 0 December 31, Year 2 ;; The balance sheet date
- 6 Waived until July 1, Year 3 ;; Too short: current
- 12 December 31, Year 3 ;; One year later
- 13 Waived until February 1, Year 4 ;; Long enough: noncurrent
```

<RealExample logos="benihana" title="A waiver that covered only year-end">

<Picture name="restaurant" />

Benihana, the restaurant company, had to change a balance sheet that it had already published. In its annual report for the year ended March 28, 2004, \$18.5 million of its bank debt was in long-term liabilities. It had not met a covenant that quarter, and its bank had waived the violation, but only as of year-end rather than for the year that followed. So Benihana filed the report again, "to restate the classification of bank debt included in the consolidated balance sheet at March 28, 2004" ([Form 10-K/A](https://www.sec.gov/Archives/edgar/data/0000935226/000093522604000068/form10k-a_32804.txt)). Its current liabilities went from about \$24 million to \$42.5 million, while its total liabilities, equity, and net income stayed as they were.

</RealExample>

<MultipleChoice id="MCQ-FAR-00092">

At December 31, Year 2, Polar Co. was in violation of a covenant, which made its note due in Year 6 callable. The agreement has no grace period. Before Polar issued its financial statements, the lender waived its right to demand repayment until April 1, Year 4. How should Polar classify the note at year-end with this waiver and with one only until October 1, Year 3, respectively?

- [o] Noncurrent; current
  > The actual waiver runs 15 months past the balance sheet date, so the note stays noncurrent. A waiver of only 9 months leaves the lender able to demand repayment within one year, so the note would be current.
- Current; current
  > This treats any covenant violation at the balance sheet date as making the debt current. A waiver obtained before the statements are issued keeps the debt noncurrent if it covers more than one year from the balance sheet date.
- Noncurrent; noncurrent
  > This accepts any waiver, or looks only at the note's Year 6 due date. The waiver must cover more than one year from the balance sheet date, and October 1, Year 3, is only 9 months away.
- Current; noncurrent
  > This reverses the test. The longer waiver is the one that removes the lender's right to demand repayment within the next year.

Debt that is callable at the balance sheet date because of a covenant violation is a current liability, unless the lender has waived (or lost) its right to demand repayment for more than one year from the balance sheet date, or a grace period makes a cure probable. A waiver obtained after year-end but before the statements are issued counts. Polar's waiver to April 1, Year 4, keeps the note noncurrent; a waiver to October 1, Year 3, would not.

```drawing
id: FIG-FAR-00631
# The waiver has to run for more than a year
text: Bars to compare. Waiver until April 1, Year 4: 15 months: noncurrent and One year. Waiver until October 1, Year 3: Nine months: current and One year.
stack max=15 Waiver until April 1, Year 4
- green 15 15 months: noncurrent
- (mark) 12 One year
stack max=15 Waiver until October 1, Year 3
- gray 9 Nine months: current
- (mark) 12 One year
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00093">

At December 31, Year 2, Grizzly Inc.'s records include the following liabilities:

| Liability | Amount |
|---|---:|
| Accounts payable | \$90,000 |
| Accrued interest payable | 12,000 |
| Gift cards sold but not yet redeemed, all expected to be redeemed in Year 3 | 18,000 |
| Cash dividends declared on December 20, Year 2, payable January 15, Year 3 | 30,000 |
| Note payable in five equal annual installments, the first due June 30, Year 3 | 500,000 |
| Bonds payable due in Year 8 | 300,000 |

What amount should Grizzly report as total current liabilities in its December 31, Year 2, balance sheet?

- \$150,000
  > This leaves the whole note in noncurrent liabilities: \$250,000 - \$100,000. The \$100,000 installment due on June 30, Year 3, is the current portion of long-term debt.
- \$232,000
  > This leaves out the gift cards: \$250,000 - \$18,000. Cash received for gift cards is unearned revenue, a liability until the cards are redeemed.
- [o] \$250,000
  > Accounts payable, accrued interest, the gift card liability, the dividends payable, and the \$100,000 installment due within one year (\$500,000 ÷ 5).
- \$650,000
  > This classifies the whole note as current: \$250,000 + \$400,000. Only the installment due within one year of the balance sheet date is current; the other \$400,000 remains noncurrent.

Current liabilities are \$90,000 + \$12,000 + \$18,000 + \$30,000 + \$100,000 = \$250,000. The declared cash dividend is a current liability because the declaration created the obligation. The bonds and the last four installments of the note (\$400,000) are noncurrent.

```drawing
id: FIG-FAR-00632
# Only the next installment of the note is current
text: A bar. The $500,000 note, in five installments: $100,000 (Year 3: current) and $400,000 (later: noncurrent). Current liabilities: $90,000 + $12,000 + $18,000 + $30,000 + $100,000 = $250,000.
stack max=500000 The $500,000 note, in five installments
- green 100000 $100,000 ;; Year 3: current
- gray 400000 $400,000 ;; Later: noncurrent
small Current liabilities: $90,000 + $12,000 + $18,000 + $30,000 + $100,000 = $250,000
```

</MultipleChoice>

#### Demand Notes and Acceleration Clauses {/* #demand-notes-and-acceleration-clauses */}

Classification turns on the lender's rights, not on what the borrower expects. An obligation that is **due on demand**, or that will become due on demand within one year (or the operating cycle, if longer), is a current liability even if the lender has never called a loan and the borrower expects to repay it over several years. If Kodiak Corp. owes its bank \$400,000 on a note payable on demand, the whole \$400,000 is current, however patient the bank has been.

Some long-term debt agreements contain a **subjective acceleration clause**, which lets the lender demand repayment if, in its own judgment, the borrower's financial condition deteriorates. Unlike a covenant, it sets no measurable test, such as a minimum ratio. The clause alone does not make the debt current. The classification depends on the circumstances:

| Circumstances | Treatment |
|---|---|
| Recurring losses or liquidity problems make acceleration likely | Current liability |
| Acceleration is remote: the borrower is strong, and the lender has not accelerated loans with similar clauses | Noncurrent liability, with no disclosure needed |
| Anything in between | Noncurrent liability, with the clause disclosed |

A covenant violation, covered above, is different: there an objective breach has already given the lender the right to demand repayment.

<MultipleChoice id="MCQ-FAR-00094">

Kodiak Corp. owes First Bank \$400,000 on a demand note that it expects to repay in Year 5. It also owes Second Bank \$900,000 on a note due in Year 8, which the bank may call if it judges that Kodiak's financial condition has deteriorated. Kodiak is consistently profitable with ample cash, and Second Bank has never accelerated a similar loan. How should Kodiak classify the two notes at December 31, Year 2, respectively?

- Current; current
  > This treats the subjective acceleration clause as making the Second Bank note callable. Such a clause makes debt current only when circumstances, such as recurring losses or liquidity problems, make acceleration likely.
- Noncurrent; current
  > This reverses both rules. The bank's right to demand payment at any time makes the First Bank note current, and the remote chance of acceleration leaves the Second Bank note noncurrent.
- Noncurrent; noncurrent
  > This classifies the demand note by when Kodiak expects to pay it. A note payable on demand is current, because the bank can require payment at any time.
- [o] Current; noncurrent
  > A note due on demand is current whatever the borrower expects, and a subjective acceleration clause leaves debt noncurrent when, as here, acceleration is remote.

Obligations that are due on demand are current liabilities even if the lender is not expected to demand payment, so the First Bank note is current. Debt with a subjective acceleration clause stays noncurrent unless circumstances make acceleration likely. For a strong borrower whose lender has never used similar clauses, acceleration is remote, so the Second Bank note is noncurrent and the clause need not even be disclosed.

```drawing
id: FIG-FAR-00633
# A right to call at any time outweighs the plan to pay later
text: A table. It can call the note, First Bank: At any time; Second Bank: If it judges Kodiak weaker. Will it call?, First Bank: Does not matter; Second Bank: Remote. The note is, First Bank: Current; Second Bank: Noncurrent.
table | First Bank | Second Bank
- It can call the note | At any time | If it judges Kodiak weaker
- Will it call? | Does not matter | Remote
- (total) The note is | __Current__ | Noncurrent
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00095">

At December 31, Year 2, Grizzly Inc. has accounts payable of \$200,000, accrued interest of \$15,000, \$500,000 of bonds due in Year 9, and a \$300,000 note due in annual installments of \$100,000 from December 31, Year 3. The note, unlike the bonds, may be called if the lender judges that Grizzly's financial condition has deteriorated. Grizzly has had large losses for three years and is struggling to pay suppliers. What amount should Grizzly report as total current liabilities?

- \$215,000
  > This classifies the whole note by its final installment, counting only \$200,000 + \$15,000. Even apart from the acceleration clause, the \$100,000 installment due on December 31, Year 3, is current.
- \$315,000
  > This treats only the first installment as current: \$215,000 + \$100,000. Grizzly's recurring losses and liquidity problems make acceleration likely, so the whole note is current.
- [o] \$515,000
  > Accounts payable, accrued interest, and the entire \$300,000 note, which the bank is likely to accelerate given Grizzly's losses and liquidity problems.
- \$1,015,000
  > This also moves the bonds to current liabilities: \$515,000 + \$500,000. Financial difficulty makes debt current only when the lender has a right to demand repayment, and the bond indenture gives none.

When recurring losses or liquidity problems make acceleration likely, debt subject to a subjective acceleration clause is a current liability. Current liabilities are \$200,000 + \$15,000 + \$300,000 = \$515,000. The bonds have no acceleration clause and are not due until Year 9, so they stay noncurrent.

```drawing
id: FIG-FAR-00634
# Trouble at Grizzly makes the whole note current
text: Bars to compare. The note, by its installments: $100,000 (due in Year 3) and $200,000 (due later). The note, now that a call is likely: $300,000 (all of it is current). Current liabilities: $200,000 + $15,000 + $300,000 = $515,000.
stack max=300000 The note, by its installments
- gray 100000 $100,000 ;; Due in Year 3
- (hatch) 200000 $200,000 ;; Due later
stack max=300000 The note, now that a call is likely
- green 300000 $300,000 ;; All of it is current
small Current liabilities: $200,000 + $15,000 + $300,000 = $515,000
```

</MultipleChoice>

### Noncurrent Liabilities {/* #noncurrent-liabilities */}

Noncurrent liabilities are obligations not due within the next year (or operating cycle, if longer):

| Category | Examples |
|---|---|
| **Long-term notes and bonds payable** | Bonds payable (net of discount or premium and debt issuance costs), mortgage notes |
| **Lease liabilities** | Noncurrent portion of finance and operating lease liabilities |
| **Deferred tax liabilities** | Temporary differences that create future taxable amounts (always noncurrent) |
| **Pension and postretirement obligations** | Net defined benefit liability |

The portion of long-term debt or a lease liability that is due within the next year is reclassified to current liabilities.

<MultipleChoice id="MCQ-FAR-00096">

At December 31, Year 2, Bear Co.'s records include the following liabilities:

| Liability | Amount |
|---|---:|
| Bonds payable due in Year 9, at face amount | \$1,000,000 |
| Unamortized discount on the bonds | 40,000 |
| Lease liability, of which \$50,000 is due in Year 3 | 300,000 |
| Deferred tax liability | 70,000 |
| Note payable due June 30, Year 3 | 200,000 |
| Accounts payable | 120,000 |

On February 1, Year 3, before issuing its Year 2 financial statements, Bear issued \$300,000 of 10-year bonds, intending to use the proceeds to repay the note when it comes due. What amount should Bear report as total noncurrent liabilities in its December 31, Year 2, balance sheet?

- \$1,280,000
  > This classifies the note as current: \$1,480,000 - \$200,000. A short-term obligation is excluded from current liabilities when the entity intends to refinance it on a long-term basis and does so before the statements are issued.
- [o] \$1,480,000
  > The bonds net of the discount (\$960,000), the noncurrent part of the lease liability (\$250,000), the deferred tax liability (\$70,000), and the note refinanced on a long-term basis (\$200,000).
- \$1,520,000
  > This reports the bonds at face: \$1,000,000 + \$250,000 + \$70,000 + \$200,000. Bonds payable are presented net of their unamortized discount, at \$960,000.
- \$1,530,000
  > This leaves the whole lease liability in noncurrent liabilities: \$960,000 + \$300,000 + \$70,000 + \$200,000. The \$50,000 due in Year 3 is the current portion and is reported as a current liability.

Noncurrent liabilities are \$960,000 + \$250,000 + \$70,000 + \$200,000 = \$1,480,000. The note is due within a year, but Bear intended to refinance it and showed it could by issuing long-term bonds after the balance sheet date and before the statements were issued, and the \$300,000 of proceeds covers the whole note. Deferred tax liabilities are always noncurrent. The accounts payable and the \$50,000 current portion of the lease liability are current.

```drawing
id: FIG-FAR-00635
# A note that new bonds will replace is noncurrent
text: A running total: Bonds, less the discount, $960,000; lease, due after Year 3, plus $250,000; deferred tax liability, plus $70,000; note to be refinanced, plus $200,000; noncurrent liabilities, $1,480,000.
bridge h=360 min=800000 $
- (start) Bonds, less // the discount | 960000
- Lease, due // after Year 3 | +250000
- Deferred tax // liability | +70000
- Note to be // refinanced | +200000
- (total) Noncurrent // liabilities | 1480000
small The columns start at $800,000.
[phone]
table | Amount
- Bonds, less the discount | $960,000
- Lease, due after Year 3 | 250,000
- Deferred tax liability | 70,000
- Note to be refinanced | 200,000
- (total) Noncurrent liabilities | $1,480,000
```

</MultipleChoice>

#### Debt to Be Paid from a Sinking Fund {/* #debt-to-be-paid-from-a-sinking-fund */}

<Picture name="locked-fund" />

The current portion of long-term debt is current because it will be paid with current assets. The same reasoning runs the other way: debt due within the next year that will be paid from assets **not** classified as current, such as a bond sinking fund, stays a **noncurrent** liability. Paying it will not use up working capital, so reporting it as current would make the company look less liquid than it is. The fund appears with investments and funds, and the debt it will retire stays with long-term liabilities.

Kodiak Corp. has \$600,000 of bonds payable due on June 30, Year 3. At December 31, Year 2, its bond sinking fund, reported with investments and funds, holds \$600,000 set aside to retire them, so Kodiak reports the bonds as a noncurrent liability. If the fund held only \$450,000 and Kodiak planned to pay the other \$150,000 from its general cash, the \$150,000 would be a current liability and the \$450,000 would stay noncurrent.

```drawing
id: FIG-FAR-00036
# Only the part that Kodiak pays with cash is current
text: A bar of the $600,000 of bonds due June 30, Year 3, when the sinking fund holds $450,000. The fund will pay $450,000, which is noncurrent. Cash will pay the other $150,000, which is current.
slide: far/2.1/liabs/3
stack max=600000 The bonds: $600,000, due June 30, Year 3
- gray 450000 $450,000 ;; The sinking fund pays it: // noncurrent
- green 150000 $150,000 ;; Cash pays it: // current
```

<MultipleChoice id="MCQ-FAR-00097">

At December 31, Year 2, Panda Industries' records include the following liabilities:

| Liability | Amount |
|---|---:|
| Accounts payable | \$150,000 |
| Accrued interest payable | 30,000 |
| Bonds payable due March 31, Year 3 | 500,000 |
| Bonds payable due in Year 10 | 800,000 |

A bond sinking fund, reported with investments and funds, holds \$380,000 set aside to retire the bonds due March 31, Year 3, and Panda will pay the rest of those bonds from its operating cash. What amount should Panda report as total current liabilities in its December 31, Year 2, balance sheet?

- \$180,000
  > This keeps all of the Year 3 bonds noncurrent because a sinking fund exists, counting only \$150,000 + \$30,000. Only the \$380,000 that the fund will pay is excluded; the \$120,000 to be paid from operating cash is current.
- [o] \$300,000
  > Accounts payable, accrued interest, and the \$120,000 of the Year 3 bonds (\$500,000 - \$380,000) that will be paid with current assets.
- \$560,000
  > This reverses the split, treating the \$380,000 to be paid from the sinking fund as current and the \$120,000 to be paid from operating cash as noncurrent: \$180,000 + \$380,000.
- \$680,000
  > This classifies all of the Year 3 bonds as current: \$180,000 + \$500,000. The \$380,000 to be paid from a sinking fund that is not a current asset will not use working capital, so it stays noncurrent.

Debt due within a year is current to the extent that it will be paid with current assets. Of the \$500,000 of bonds due March 31, Year 3, \$380,000 will come from the sinking fund, a noncurrent asset, so it stays noncurrent, and the other \$120,000 is current. Current liabilities are \$150,000 + \$30,000 + \$120,000 = \$300,000. The bonds due in Year 10 are noncurrent.

```drawing
id: FIG-FAR-00636
# Bonds are current only as far as cash will pay them
text: A running total: Accounts payable, $150,000; accrued interest, plus $30,000; bonds due March 31, plus $500,000; paid by the sinking fund, minus $380,000; current liabilities, $300,000.
bridge h=360 $
- (start) Accounts // payable | 150000
- Accrued // interest | +30000
- Bonds due // March 31 | +500000
- Paid by the // sinking fund | -380000
- (total) Current // liabilities | 300000
[phone]
table | Amount
- Accounts payable | $150,000
- Accrued interest | 30,000
- Bonds due March 31 | 500,000
- Paid by the sinking fund | (380,000)
- (total) Current liabilities | $300,000
```

</MultipleChoice>

---

## Stockholders' Equity {/* #stockholders-equity */}

Stockholders' equity is the residual interest in assets after deducting liabilities. The equity section typically includes:

| Component | Description |
|---|---|
| **Preferred stock** | Par value of preferred shares issued |
| **Common stock** | Par value of shares issued |
| **Additional paid-in capital (APIC)** | Amounts received above par value on stock issuances |
| **Retained earnings** | Cumulative net income less cumulative dividends |
| **Accumulated other comprehensive income (AOCI)** | Cumulative other comprehensive income (OCI) items: pension adjustments, unrealized gains and losses on AFS debt securities and cash flow hedges, foreign currency translation, and instrument-specific credit risk |
| **Treasury stock** | Cost of shares reacquired by the entity, deducted from equity |
| **Noncontrolling interest** | Equity in consolidated subsidiaries not owned by the parent, shown separately from the parent's equity |

```statement
Grizzly Inc.
Balance Sheet (Partial)
December 31

| Amount
Stockholders' equity:
  Preferred stock, $100 par, 1,000 shares issued | $100,000
  Common stock, $1 par, 50,000 shares issued | 50,000
  Additional paid-in capital | 600,000
  Retained earnings | 425,000
  Accumulated other comprehensive income | 18,000
  Less: Treasury stock (2,000 shares at cost) | (30,000)
---
    Total stockholders' equity | $1,163,000
```

Treasury stock is subtracted, not added, and the number of shares authorized, issued, and outstanding is disclosed for each class of stock.

<MultipleChoice id="MCQ-FAR-00098">

Grizzly Inc.'s consolidated trial balance at December 31, Year 2, includes the following balances:

| Account | Amount |
|---|---:|
| Common stock, \$1 par | \$100,000 |
| Additional paid-in capital | 400,000 |
| Retained earnings | 350,000 |
| Accumulated other comprehensive income (credit balance) | 20,000 |
| Treasury stock, at cost | 60,000 |
| Common stock dividend distributable | 10,000 |
| Cash dividends payable | 25,000 |
| Noncontrolling interest | 90,000 |

What amount should Grizzly report as total equity in its December 31, Year 2, consolidated balance sheet?

- \$820,000
  > This leaves out the noncontrolling interest: \$910,000 - \$90,000. NCI is reported within equity in the consolidated balance sheet, separately from the parent's equity.
- \$890,000
  > This leaves out accumulated other comprehensive income: \$910,000 - \$20,000. AOCI is a separate component of equity, even though the gains in it are unrealized.
- \$900,000
  > This treats the stock dividend distributable as a liability: \$910,000 - \$10,000. A declared stock dividend will be settled in shares, not assets, so it stays in equity until the shares are issued.
- [o] \$910,000
  > Common stock, APIC, retained earnings, AOCI, and the stock dividend distributable, less treasury stock, plus the noncontrolling interest.

Equity attributable to Grizzly is \$100,000 + \$400,000 + \$350,000 + \$20,000 + \$10,000 - \$60,000 = \$820,000. Adding the \$90,000 noncontrolling interest gives total equity of \$910,000. The cash dividends payable are a current liability: declaring a cash dividend creates an obligation to transfer assets.

```drawing
id: FIG-FAR-00637
# Total equity includes the share that others own
text: A running total: Stock and paid-in capital, $510,000; retained earnings, plus $350,000; AOCI, plus $20,000; treasury stock, minus $60,000; Grizzly's equity, $820,000; the others' share, plus $90,000; total equity, $910,000. The $510,000 includes the stock dividend, but not the cash dividends.
bridge h=360 min=400000 $
- (start) Stock and // paid-in capital | 510000
- Retained // earnings | +350000
- AOCI | +20000
- Treasury // stock | -60000
- (total) Grizzly's // equity | 820000
- The others' // share | +90000
- (total) Total // equity | 910000
small The columns start at $400,000. The $510,000 includes the stock dividend, but not the cash dividends.
[phone]
table | Amount
- Stock and paid-in capital | $510,000
- Retained earnings | 350,000
- AOCI | 20,000
- Treasury stock | (60,000)
- (total) Grizzly's equity | $820,000
- The others' share | 90,000
- (total) Total equity | $910,000
small The $510,000 includes the stock dividend, but not the cash dividends.
```

</MultipleChoice>

---

## Working Capital and the Current Ratio {/* #working-capital-and-the-current-ratio */}

**Working capital** is current assets minus current liabilities, and the **current ratio** expresses the same relationship as a ratio. Both measure short-term liquidity, which is why classification errors on the balance sheet matter: moving a liability from noncurrent to current lowers both measures and can push a borrower out of compliance with a loan covenant.

$$
\text{Working capital} = \text{Current assets} - \text{Current liabilities}
$$

$$
\text{Current ratio} = \frac{\text{Current assets}}{\text{Current liabilities}}
$$

Bear Co. has current assets of \$548,000 and current liabilities of \$310,000. Its working capital is \$238,000 (\$548,000 - \$310,000), and its current ratio is about 1.77 (\$548,000 ÷ \$310,000). A current ratio above 1.0 means current assets exceed current liabilities. The financial ratio analysis chapter covers the other liquidity ratios.

<Picture name="call-loan" />

Now suppose that Bear left a \$150,000 bank loan in noncurrent liabilities, although it had violated a covenant and the bank could call the loan at year-end. Its current liabilities are really \$460,000, so its working capital is \$88,000, not \$238,000, and its current ratio is about 1.19, not 1.77. Total liabilities and net income are the same either way, so neither one would reveal the mistake.

```drawing
id: FIG-FAR-00037
# One misplaced loan makes Bear look safer than it is
text: Three bars. Current assets are $548,000. With the loan left out, current liabilities are $310,000, and working capital is $238,000. With the loan of $150,000, current liabilities are $460,000, and working capital is $88,000.
slide: far/2.1/matters/2
stack max=548000 Current assets
- gray 548000 $548,000
stack max=548000 Current liabilities, with the loan left out
- gray 310000 $310,000
- (hatch) 238000 $238,000 ;; Working capital
stack max=548000 Current liabilities, with the loan
- gray 310000 $310,000
- green 150000 $150,000 ;; The loan
- (hatch) 88000 $88,000 ;; Working // capital
```

<MultipleChoice id="MCQ-FAR-00099">

At December 31, Year 2, before its year-end transactions, Polar Co. had current assets of \$240,000 and current liabilities of \$300,000. On December 31, Polar paid \$60,000 of its accounts payable in cash. What was the effect of the payment on Polar's working capital and on its current ratio, respectively?

- [o] No effect; decrease
  > Current assets and current liabilities both fall by \$60,000, so working capital stays a \$60,000 deficit. The current ratio falls from 0.80 to 0.75 because it started below 1.0.
- No effect; increase
  > This is the result for a company whose current ratio is above 1.0. Polar's ratio starts below 1.0, so an equal decrease in both terms lowers it.
- No effect; no effect
  > This assumes that an equal change in both terms leaves the ratio alone. It leaves the difference unchanged, but the ratio stays the same only if it is exactly 1.0.
- Decrease; decrease
  > This counts only the cash paid. The payment also removes a \$60,000 current liability, so working capital does not change.

Working capital is \$240,000 - \$300,000 = -\$60,000 before the payment and \$180,000 - \$240,000 = -\$60,000 after it. The current ratio moves from 0.80 (\$240,000 ÷ \$300,000) to 0.75 (\$180,000 ÷ \$240,000). Paying a current liability with a current asset raises a current ratio that is above 1.0 and lowers one that is below 1.0.

```drawing
id: FIG-FAR-00638
# The same gap weighs more once both sides are smaller
text: Columns. Before: a ratio of 0.80: $240,000 (Current assets), $300,000 (Current liabilities). After: a ratio of 0.75: $180,000 (Current assets), $240,000 (Current liabilities). Working capital is -$60,000 both times.
columns h=360 $
- (legend) gray Current assets
- (legend) green Current liabilities
- Before: a ratio of 0.80 | 240000 | 300000
- After: a ratio of 0.75 | 180000 | 240000
small Working capital is -$60,000 both times.
[phone]
table | Before | After
- Current assets | $240,000 | $180,000
- Current liabilities | 300,000 | 240,000
- Working capital | (60,000) | (60,000)
- (total) Current ratio | 0.80 | __0.75__
```

</MultipleChoice>

---

## Format and Disclosures {/* #format-and-disclosures */}

In the **account format**, assets appear on the left and liabilities and equity on the right, mirroring the accounting equation. In the **report format**, the most common in practice, assets come first, followed by liabilities and then equity, from top to bottom.

Some details are shown **parenthetically** on the face of the balance sheet, such as the allowance for credit losses, accumulated depreciation, the par value of stock, and the number of shares authorized, issued, and outstanding. Much more appears in the notes: accounting policies (for inventory, depreciation, and revenue), contingencies and guarantees, debt and lease maturities, fair value information, related party transactions, and subsequent events. The notes chapter covers these. Bear Co.'s [balance sheets](./sample-financial-statements.md#balance-sheets) in the Sample Financial Statements chapter show several of these in their captions.

:::tip[Errors to look for]

When a simulation asks you to agree a balance sheet to a trial balance and supporting documents, the errors are usually in classification, not arithmetic. Check that the current portion of long-term debt has been moved to current liabilities, that each contra account (the allowance, accumulated depreciation, a bond discount) reduces the right account, that a bank overdraft is reported as a current liability rather than as negative cash (unless it can be offset against another account at the same bank), that dividends declared but unpaid are a liability, and that treasury stock is subtracted from equity.

:::

<MultipleChoice id="MCQ-FAR-00100">

At December 31, Year 2, Polar Co. had the following bank balances. Polar has a legal right to offset accounts held at the same bank.

| Account | Balance |
|---|---:|
| First Bank, general checking | \$50,000 |
| First Bank, payroll account (overdrawn) | (8,000) |
| Second Bank, checking (overdrawn) | (5,000) |

What amounts should Polar report as cash and as a current liability for bank overdrafts in its December 31, Year 2, balance sheet, respectively?

- \$37,000; \$0
  > This nets every overdraft against cash: \$50,000 - \$8,000 - \$5,000. An overdraft can be offset only against another account at the same bank, and the Second Bank overdraft is money Polar owes that bank.
- [o] \$42,000; \$5,000
  > The First Bank overdraft is offset against the First Bank checking balance, and the Second Bank overdraft, with nothing at that bank to offset it, is a current liability.
- \$45,000; \$8,000
  > This offsets the Second Bank overdraft against the First Bank checking balance (\$50,000 - \$5,000) and reports the First Bank overdraft as a liability. The offset is allowed only between accounts at the same bank, so it is the First Bank overdraft that is netted.
- \$50,000; \$13,000
  > This reports both overdrafts as liabilities. An overdraft may be offset against another account at the same bank, so the First Bank overdraft reduces the First Bank balance.

Polar nets the two First Bank accounts, \$50,000 - \$8,000 = \$42,000, and reports that as cash. The \$5,000 Second Bank overdraft is in effect a short-term loan from that bank, so it is reported as a current liability rather than as negative cash.

```drawing
id: FIG-FAR-00639
# An overdraft is offset only at its own bank
text: Bars to compare. First Bank: $50,000, less an overdraft of $8,000: $42,000 (cash) and $8,000. Second Bank: nothing to offset: $5,000 (current liability).
stack max=50000 First Bank: $50,000, less an overdraft of $8,000
- green 42000 $42,000 ;; Cash
- (hatch) 8000 $8,000
stack max=50000 Second Bank: nothing to offset
- dark 5000 $5,000 ;; Current liability
```

</MultipleChoice>

### Offsetting Assets and Liabilities {/* #offsetting-assets-and-liabilities */}

<Picture name="two-debts" />

Assets and liabilities are normally reported gross. Netting them would hide both the company's resources and its obligations, so a receivable from one party is never subtracted from a payable to another, and even amounts owed to and by the same party stay gross unless a **right of setoff** exists. Under GAAP, a right of setoff exists only when all four of these conditions are met:

1. Each of the two parties owes the other determinable amounts.
2. The reporting entity has the right to set off the amount it owes against the amount owed to it.
3. The reporting entity intends to set off.
4. The right of setoff is enforceable at law.

The bank overdraft rule above applies this test: accounts at the same bank may be netted because a legal right of offset exists, but an overdraft at one bank cannot be netted against a balance at another.

Panda Industries sells goods to Polar Co. and also buys services from it. At year-end, Polar owes Panda \$70,000 and Panda owes Polar \$30,000. Their contract gives each the legally enforceable right to settle the two balances net, and Panda intends to do so, so Panda may report a single net receivable of \$40,000. Without the contract right, or if Panda planned to collect and pay separately, it would report a \$70,000 receivable and a \$30,000 payable.

<RealExample logos="apple" title="What suppliers owe Apple has its own line">

Apple shows both sides. It sells components to some of the manufacturers that build its products, so they owe it money while it owes its suppliers for what they deliver. Its balance sheet at September 26, 2026, reports \$39.9 billion of vendor non-trade receivables in current assets and \$82.3 billion of accounts payable in current liabilities ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)). The filing does not say how much of the payables is owed to those same manufacturers, but a reader can see what Apple is to collect and what it has to pay.

</RealExample>

<MultipleChoice id="MCQ-FAR-00101">

At December 31, Year 2, Grizzly Inc. has the following balances with other companies, all due within 60 days:

| Balance | Amount |
|---|---:|
| Receivable from Kodiak Corp. | \$80,000 |
| Payable to Kodiak Corp. | 30,000 |
| Receivable from Cub Entertainment | 25,000 |
| Payable to Cub Entertainment | 40,000 |
| Receivable from Polar Co. | 50,000 |
| Payable to Panda Industries | 45,000 |

Grizzly offsets balances whenever GAAP permits. It has a legally enforceable right to settle net with both Kodiak and Cub, but it intends to do so only with Kodiak. What amount should Grizzly report as total receivables in its December 31, Year 2, balance sheet?

- \$40,000
  > This nets all of the receivables against all of the payables: \$155,000 - \$115,000. Amounts owed to and by different parties are never offset, because no right of setoff exists between them.
- \$100,000
  > This also offsets the Cub balances, which leaves a \$15,000 net payable to Cub and receivables of \$50,000 + \$50,000. A right of setoff requires the intent to set off, and Grizzly plans to settle with Cub separately.
- [o] \$125,000
  > The \$50,000 net receivable from Kodiak, where all four conditions are met, plus the Cub and Polar receivables at their full amounts.
- \$155,000
  > This reports every receivable gross: \$80,000 + \$25,000 + \$50,000. Grizzly has an enforceable right to settle with Kodiak net and intends to do so, so those balances may be offset, and Grizzly's policy is to offset them.

A right of setoff requires that each party owe the other determinable amounts, that Grizzly have the right to set off, that it intend to, and that the right be enforceable at law. Only the Kodiak balances meet all four conditions, so they are netted to a \$50,000 receivable. The Cub balances fail the intent condition and stay gross, and the Polar receivable and the Panda payable involve different parties. Total receivables are \$50,000 + \$25,000 + \$50,000 = \$125,000, and total payables are \$40,000 + \$45,000 = \$85,000.

```drawing
id: FIG-FAR-00640
# Only the Kodiak balances may be netted
text: A table. Kodiak, Owes Grizzly: $80,000; Is owed: $30,000; Receivable: $50,000. Cub, Owes Grizzly: 25,000; Is owed: 40,000; Receivable: 25,000. Polar, Owes Grizzly: 50,000; Receivable: 50,000. Panda, Is owed: 45,000; Receivable: 0. Total, Receivable: $125,000.
table Company | Owes Grizzly | Is owed | Receivable
- Kodiak | $80,000 | $30,000 | __$50,000__
- Cub | 25,000 | 40,000 | 25,000
- Polar | 50,000 | | 50,000
- Panda | | 45,000 | 0
- (total) Total | | | $125,000
[phone]
table Company | Owes Grizzly | Receivable
- Kodiak | $80,000 | __$50,000__
- Cub | 25,000 | 25,000
- Polar | 50,000 | 50,000
- (total) Total | | $125,000
small Kodiak's receivable is net of the $30,000 that Grizzly owes it.
```

</MultipleChoice>

### Checking a Draft against Its Support {/* #checking-a-draft-against-its-support */}

<Picture name="letter" />

A simulation may hand you a draft balance sheet and a stack of papers: a bank letter, an aging, a vendor's statement, a loan agreement. You **agree** each line to the paper behind it, and where the paper disagrees with the amount, or shows that the line is in the wrong place, you correct the draft. Ask three questions about each line:

1. Is the amount the one that the paper shows?
2. Is it shown gross, with nothing netted out of sight?
3. Is it in the right section, and on the right side of the one-year line?

That a draft balances proves little. Each mistake below leaves assets equal to liabilities plus equity, and none of them changes net income.

Cub Co., which makes lamps, has a new bookkeeper, who prepared this draft from the ledger:

```statement
Cub Co.
Balance Sheet (Draft)
December 31, Year 2

| Draft
# Assets
Current assets:
  Cash | $120,000
  Accounts receivable, net | 150,000
  Inventories | 180,000
---
    Total current assets | 450,000
Property, plant, and equipment, net | 400,000
Investment in own shares | 40,000
---
Total assets | $890,000
===

# Liabilities and Stockholders' Equity
Current liabilities:
  Accounts payable | $130,000
  Accrued liabilities | 40,000
---
    Total current liabilities | 170,000
Bank loan | 150,000
---
    Total liabilities | 320,000
Stockholders' equity:
  Common stock and additional paid-in capital | 200,000
  Retained earnings | 370,000
---
    Total stockholders' equity | 570,000
---
Total liabilities and stockholders' equity | $890,000
===
```

The loan agreement requires a current ratio of at least 2.0 at each December 31. In the draft, the ratio is about 2.65 (\$450,000 ÷ \$170,000), so Cub seems to be safe. These are the papers behind the lines:

| Line | Paper | What it shows |
|---|---|---|
| Cash | Bank letter | \$70,000 in checking, and \$50,000 in an account that the bank releases only to pay for a paint machine on order |
| Accounts receivable | Aging | Customers owe \$168,000. Two customers who paid twice have credit balances of \$10,000. The allowance is \$8,000 |
| Inventories | Count sheet | \$130,000 of finished lamps and \$50,000 of parts |
| Property | Purchase file | \$90,000 is an empty lot that Cub bought to sell once its price goes up. It is not looking for a buyer yet |
| Own shares | Broker's statement | The shares are Cub's own, bought back for \$40,000 |
| Accounts payable | Vendor's statement | Cub owes Kodiak Corp. \$55,000 for lampshades. The draft has \$35,000, after subtracting \$20,000 that Kodiak owes Cub for lamps |
| Bank loan | Loan agreement | \$30,000 is due each June 30. If the current ratio is below 2.0 at December 31, the bank may call the whole loan, with no grace period |

The count sheet agrees with the draft, so inventories stay as they are. The other six lines need work.

<MultipleChoice id="MCQ-FAR-01557">

Polar Co.'s accountant prepares a draft balance sheet from an adjusted trial balance whose debits equal its credits. Which of the following errors, if it were the only one, would leave the draft's total assets different from its total liabilities and stockholders' equity?

- Leaving a loan's next installment in noncurrent liabilities
  > This makes current liabilities too low and noncurrent liabilities too high by the same amount. Total liabilities do not change, so the draft still balances.
- [o] Adding accumulated depreciation to the cost of equipment
  > Accumulated depreciation has a credit balance, so it is subtracted from the asset. Adding it makes total assets too high by twice its balance, and nothing on the other side changes.
- Subtracting a customer's credit balance from other receivables
  > This makes assets and liabilities too low by the same amount, so the two totals still agree, although a liability is hidden.
- Reporting the company's own repurchased shares as an investment
  > This makes assets and equity too high by the same amount, the cost of the shares, so the two totals still agree.

A draft stays in balance when an item sits in the wrong section, or when it is netted on one side instead of being shown on the other, because both totals change by the same amount or not at all. Only an error that changes one side alone, such as a wrong sign, leaves the two totals different. So a draft that balances has not been checked: each line still has to be agreed to the document behind it.

```drawing
id: FIG-FAR-00641
# Most mistakes leave both sides equal
text: A table. Loan installment in the wrong group, Assets: Correct; Liabilities and equity: Correct. Customer's credit netted, Assets: Too low; Liabilities and equity: Too low. Own shares as an investment, Assets: Too high; Liabilities and equity: Too high. Depreciation added to cost, Assets: Too high; Liabilities and equity: Correct.
table Mistake | Assets | Liabilities and equity
- Loan installment in the wrong group | Correct | Correct
- Customer's credit netted | Too low | Too low
- Own shares as an investment | Too high | Too high
- Depreciation added to cost | __Too high__ | __Correct__
```

</MultipleChoice>

#### Cash That Is Set Aside {/* #cash-that-is-set-aside */}

Cash in current assets is cash that the company can spend on its operations. The \$50,000 can only buy a machine, a noncurrent asset, so it is noncurrent too, even though Cub will pay for the machine in March, Year 3 (see [Restricted Cash and Overdrafts](../assets/cash-and-receivables.md#restricted-cash-and-overdrafts)):

```journal
Dr. Restricted cash[a] 50,000
Cr. Cash[a] 50,000
```

Current assets fall to \$400,000, and the current ratio to 2.35 (\$400,000 ÷ \$170,000).

<MultipleChoice id="MCQ-FAR-01558">

At December 31, Year 2, Grizzly Inc. has \$200,000 in a bank account. Under its loan agreement, the bank will release the money only to pay for a warehouse addition to be finished in May, Year 3. How should Grizzly report the \$200,000 in its December 31, Year 2, classified balance sheet?

- As cash and cash equivalents, because it is on deposit at a bank
  > Cash in current assets is cash that the company can spend on its operations. Grizzly can spend this money on one thing alone, so it is reported apart from unrestricted cash.
- As a restricted current asset, because it will be spent within a year
  > The date of the spending does not decide this. The money will turn into a building rather than pay for operations or current liabilities, so it is not a current asset.
- As property, plant, and equipment, because it will pay for a building
  > Money that has not been spent is still cash, however firm the plan for it. Property, plant, and equipment increases as the addition is built.
- [o] As a restricted noncurrent asset, because it will pay for a building
  > Cash that can only buy or build a noncurrent asset is noncurrent, even when it will be spent within a year.

Cash that is restricted to buying or building a noncurrent asset is left out of current assets, whenever it will be spent. Grizzly cannot use the \$200,000 to pay suppliers, wages, or other current liabilities, so counting it as current would make Grizzly look more liquid than it is. The amount goes on a separate line for restricted cash among the noncurrent assets.

```drawing
id: FIG-FAR-00642
# The cash goes where the building will go
text: A table. Spent in Year 3?, Ordinary cash: Yes; The $200,000: Yes. Can it pay suppliers?, Ordinary cash: Yes; The $200,000: No. What it turns into, Ordinary cash: Anything; The $200,000: A building. Reported as, Ordinary cash: Current; The $200,000: Noncurrent.
table | Ordinary cash | The $200,000
- Spent in Year 3? | Yes | Yes
- Can it pay suppliers? | Yes | __No__
- What it turns into | Anything | A building
- (total) Reported as | Current | Noncurrent
```

</MultipleChoice>

#### Receivables and Payables Shown Net {/* #receivables-and-payables-shown-net */}

The aging agrees with the draft in total: \$168,000 - \$10,000 - \$8,000 = \$150,000. But the total hides a liability. Cub owes the two customers who paid twice \$10,000, and that has nothing to do with what the others owe Cub, so a [credit balance](../assets/cash-and-receivables.md#credit-balances-and-nontrade-receivables) goes to current liabilities:

```journal
Dr. Accounts receivable[a] 10,000
Cr. Customer credit balances[l] 10,000
```

The vendor's statement shows a second netting. Cub owes Kodiak \$55,000, and Kodiak owes Cub \$20,000. Nothing in their contracts gives Cub a right of setoff, so each amount goes on its own side:

```journal
Dr. Accounts receivable[a] 20,000
Cr. Accounts payable[l] 20,000
```

<Picture name="paid-twice" />

Each entry adds the same amount to current assets and current liabilities, so working capital does not change. The current ratio does. Because it is above 1.0, adding the same amount to both sides lowers it, from 2.35 to 2.28 (\$410,000 ÷ \$180,000), and then to 2.15 (\$430,000 ÷ \$200,000).

The mistake also happens the other way around. When a company has overpaid a vendor, that vendor's account in the payables ledger has a [debit balance](../liabilities/current-liabilities.md#goods-in-transit-and-vendor-debit-balances), which is a receivable and is not netted against what the company owes to its other vendors.

<MultipleChoice id="MCQ-FAR-01559">

Panda Industries' draft balance sheet at December 31, Year 2, shows current assets of \$520,000 and current liabilities of \$220,000. Its receivables are net of \$50,000 that Panda owes to customers who paid twice. Its payables are net of \$30,000 that a supplier owes Panda for goods, although Panda has no right of setoff. What is Panda's current ratio after both items are corrected?

- [o] 2.00
  > Both corrections add the same amount to each side: (\$520,000 + \$50,000 + \$30,000) ÷ (\$220,000 + \$50,000 + \$30,000) = \$600,000 ÷ \$300,000.
- 2.11
  > This corrects only the customers' balances: \$570,000 ÷ \$270,000. With no right of setoff, the \$30,000 that the supplier owes Panda is a receivable, and the payable to that supplier is shown in full.
- 2.20
  > This corrects only the supplier's balance: \$550,000 ÷ \$250,000. The \$50,000 owed to customers is a current liability, which one customer's debt to Panda cannot reduce for another.
- 2.36
  > This is the draft's own ratio: \$520,000 ÷ \$220,000. Both items hide a liability, so the draft makes Panda look more liquid than it is.

Amounts that Panda owes and amounts that it is owed are shown separately unless a right of setoff exists. Undoing the two nettings raises current assets to \$600,000 and current liabilities to \$300,000. Working capital stays at \$300,000, because each correction adds the same amount to both, but a current ratio above 1.0 falls when that happens, here from about 2.36 to 2.00.

```drawing
id: FIG-FAR-00643
# Undoing the netting adds the same amount to both sides
text: A table. Draft, Current assets: $520,000; Current liabilities: $220,000. Owed to customers, Current assets: +50,000; Current liabilities: +50,000. Owed by the supplier, Current assets: +30,000; Current liabilities: +30,000. Corrected, Current assets: $600,000; Current liabilities: $300,000. The ratio falls from 2.36 to 2.00.
table | Current assets | Current liabilities
- Draft | $520,000 | $220,000
- Owed to customers | +50,000 | +50,000
- Owed by the supplier | +30,000 | +30,000
- (total) Corrected | $600,000 | $300,000
small The ratio falls from 2.36 to 2.00.
```

</MultipleChoice>

#### Land That Is Not in Use {/* #land-that-is-not-in-use */}

Property, plant, and equipment is property that a company uses in its operations. Where a piece of land goes depends on what the company is doing with it, not on what it is:

```drawing
id: FIG-FAR-00038
# One piece of land could go to three places
text: Land that a company works on is property, plant, and equipment. Land that it holds in the hope of a better price is an investment. Land that it is selling, and that meets all six held-for-sale criteria, has a line of its own.
slide: far/2.7/lot/3
cards h=250
- ![lamp-shop] Cub Co. works there ;; Property, plant, // and equipment
- ![empty-lot] Waiting for a better price ;; __Investments__
- ![land-deal] Meets all six // held-for-sale criteria ;; A line of its own
```

Cub's lot is an investment, a noncurrent asset. Cub is not looking for a buyer yet, so the lot does not meet the [held-for-sale criteria](../assets/property-plant-and-equipment.md#assets-held-for-sale), and it is not measured at the lower of its carrying amount or its fair value less costs to sell:

```journal
Dr. Investment in land[a] 90,000
Cr. Land[a] 90,000
```

Both lines are noncurrent, so the current ratio stays at 2.15. Had the lot met the held-for-sale criteria, it would have to be shown on a line of its own. GAAP does not say whether that line is current. In practice, it generally is when the sale is probable and the proceeds will be collected within one year, unless they will soon be used to pay off long-term debt, since cash set aside for that is not a current asset either.

<MultipleChoice id="MCQ-FAR-01560">

Bear Co.'s records show the following at December 31, Year 2:

| Item | Carrying amount |
|---|---:|
| Headquarters building, net of accumulated depreciation | \$400,000 |
| Land under the headquarters building | 300,000 |
| Lot where Bear parks its delivery trucks | 120,000 |
| Vacant lot that Bear bought to sell once its price rises, for which it is not yet seeking a buyer | 200,000 |
| Former warehouse that meets all of the criteria to be classified as held for sale | 150,000 |

What amount should Bear report as property, plant, and equipment in its December 31, Year 2, balance sheet?

- \$700,000
  > This leaves out the parking lot: \$400,000 + \$300,000. Bear uses the lot in its operations every day, so it belongs with property, plant, and equipment, even though no building stands on it.
- [o] \$820,000
  > The building, the land under it, and the parking lot, which are the three items that Bear uses in its operations.
- \$970,000
  > This adds the former warehouse: \$820,000 + \$150,000. An asset that meets the held-for-sale criteria is presented separately from the property that the company uses.
- \$1,020,000
  > This adds the vacant lot: \$820,000 + \$200,000. Land held in the hope of a higher price is not used in operations, so it is not property, plant, and equipment.

Property, plant, and equipment is property that a company uses in its operations: \$400,000 + \$300,000 + \$120,000 = \$820,000. What Bear is doing with each piece of land decides where it goes. The vacant lot is held for a gain, and the former warehouse is held for sale, so each is reported outside property, plant, and equipment.

```drawing
id: FIG-FAR-00644
# What Bear does with a property decides where it goes
text: A table. Headquarters and its land, What it is for: Used; PP&E: $700,000. Truck lot, What it is for: Used; PP&E: 120,000. Vacant lot, What it is for: Held for a gain. Former warehouse, What it is for: Held for sale. Total, PP&E: $820,000.
table Property | What it is for | PP&E
- Headquarters and its land | Used | $700,000
- Truck lot | Used | 120,000
- Vacant lot | __Held for a gain__ |
- Former warehouse | __Held for sale__ |
- (total) Total | | $820,000
```

</MultipleChoice>

#### Treasury Stock and Reserves {/* #treasury-stock-and-reserves */}

A company cannot own itself, so shares that it has bought back are not an investment. They are treasury stock, which is subtracted from equity:

```journal
Dr. Treasury stock[ce] 40,000
Cr. Investment in own shares[a] 40,000
```

<Picture name="buy-back" />

Total assets and total equity both fall by \$40,000. Nothing goes to income, because a company has no gain or loss on its own shares.

A **reserve** is another equity item that ends up in the wrong place. Suppose that Cub's board had voted to set aside \$25,000 of retained earnings for slow years, and the bookkeeper had listed a "Reserve for slow years" among the liabilities. Cub owes that money to nobody, so it is not a liability. It is an [appropriation](../equity/stockholders-equity.md#appropriations) of retained earnings, which stays in equity. If the bookkeeper had charged the \$25,000 to expense instead, the entry would be reversed, because a [general business risk](../liabilities/contingencies.md#what-the-notes-disclose) is not a loss that has happened.

<MultipleChoice id="MCQ-FAR-01561">

Kodiak Corp.'s draft balance sheet at December 31, Year 2, reports total assets of \$900,000 and total liabilities of \$340,000. Its assets include \$50,000 of Kodiak's own common shares, bought back at that cost. Its liabilities include a \$30,000 "reserve for general contingencies" that the board set aside from retained earnings, although Kodiak owes it to no one. What amount should Kodiak report as total stockholders' equity?

- \$480,000
  > This subtracts the reserve as well as the shares: \$560,000 - \$50,000 - \$30,000. Setting aside retained earnings does not reduce equity, so taking the reserve out of liabilities adds to equity.
- \$510,000
  > This corrects the shares but leaves the reserve among the liabilities: \$560,000 - \$50,000. Kodiak owes the \$30,000 to no one, so it is not a liability.
- [o] \$540,000
  > The draft's equity of \$560,000, less the \$50,000 of treasury stock, plus the \$30,000 of appropriated retained earnings.
- \$590,000
  > This corrects the reserve but leaves the shares among the assets: \$560,000 + \$30,000. A company cannot own itself, so its own shares are treasury stock, which is subtracted from equity.

The draft's equity is \$900,000 - \$340,000 = \$560,000. Repurchased shares are treasury stock, a deduction from equity rather than an asset, so equity falls by \$50,000. A reserve that the board sets aside from retained earnings is an appropriation, which stays in equity, so equity rises by \$30,000. Equity is \$540,000, which agrees with corrected assets of \$850,000 less corrected liabilities of \$310,000.

```drawing
id: FIG-FAR-00645
# One error puts equity too high, and the other too low
text: A table. Draft, Assets: $900,000; Liabilities: $340,000; Equity: $560,000. Own shares, Assets: (50,000); Equity: (50,000). Board's reserve, Liabilities: (30,000); Equity: 30,000. Corrected, Assets: $850,000; Liabilities: $310,000; Equity: $540,000.
table | Assets | Liabilities | Equity
- Draft | $900,000 | $340,000 | $560,000
- Own shares | (50,000) | | (50,000)
- Board's reserve | | (30,000) | 30,000
- (total) Corrected | $850,000 | $310,000 | $540,000
[phone]
table | Draft | Corrected
- Assets, less own shares | $900,000 | $850,000
- Liabilities, less the reserve | 340,000 | 310,000
- (total) Equity | $560,000 | $540,000
```

</MultipleChoice>

#### The Loan, Last {/* #the-loan-last */}

Leave a covenant that depends on a ratio until the other lines are right, because each of them can change the answer:

1. **The next installment.** The \$30,000 due on June 30, Year 3, is current. Current liabilities become \$230,000.
2. **The covenant.** The current ratio is about 1.87 (\$430,000 ÷ \$230,000), below the 2.0 that the agreement requires. Cub has broken the covenant, and the draft's 2.65 had hidden it.
3. **The bank's rights.** The bank may now call the loan. The agreement gives no grace period, and the bank has waived nothing. So the other \$120,000 is current too, although its last installment is due in Year 7.

```drawing
id: FIG-FAR-00039
# The broken covenant moves the rest of the loan
text: The $150,000 loan, twice. With only the next installment moved, $30,000 is current and $120,000 is noncurrent, and the current ratio is 1.87. That breaks the covenant, so all $150,000 becomes current, and the ratio is 1.23.
slide: far/2.7/loan/2
stack max=150000 After the next installment: a ratio of 1.87
- green 30000 $30,000 ;; Current
- gray 120000 $120,000 ;; Noncurrent
stack max=150000 After the broken covenant: a ratio of 1.23
- green 150000 $150,000 ;; All of it is current
```

The whole \$150,000 moves to current liabilities. Total liabilities stay the same, and the current ratio ends at about 1.23 (\$430,000 ÷ \$350,000). If the bank waived its right to call the loan until some time after December 31, Year 3, the \$120,000 would stay noncurrent, and the ratio would be 1.87.

<MultipleChoice id="MCQ-FAR-01562">

At December 31, Year 2, Polar Co. has current assets of \$420,000 and current liabilities of \$250,000, not counting any part of a \$200,000 bank loan. The loan is payable in installments of \$40,000 each September 30. The bank may call it, with no grace period, if Polar's current ratio is below 1.5 at year-end, and it has waived nothing. What amount should Polar report as total current liabilities?

- \$250,000
  > This leaves the whole loan in noncurrent liabilities. The \$40,000 due on September 30, Year 3, is current whether or not the covenant is met.
- \$290,000
  > This stops after moving the next installment: \$250,000 + \$40,000. That move takes the current ratio to about 1.45, below the 1.5 that the bank requires, so the bank may call the rest of the loan too.
- \$410,000
  > This moves the part that the bank may call but leaves out the installment due in Year 3: \$250,000 + \$160,000. Both parts of the loan are current.
- [o] \$450,000
  > The \$250,000 of other current liabilities and the whole \$200,000 loan, which the bank may call at year-end.

A covenant that depends on the current ratio is tested after the other lines are right, and that includes the loan's own next installment. With it, current liabilities are \$290,000 and the ratio is \$420,000 ÷ \$290,000, or about 1.45. Polar has broken the covenant, there is no grace period or waiver, and the bank may call the loan, so the other \$160,000 is current as well: \$290,000 + \$160,000 = \$450,000. Tested without the installment, the ratio would have been 1.68, and the violation would have gone unseen.

```drawing
id: FIG-FAR-00646
# The next installment itself breaks the covenant
text: A bar of the current liabilities, $450,000: $250,000 before the loan, $40,000 for the next installment, and $160,000 for the rest of the loan, which the bank may now call. A line at $280,000 marks the most that keeps the current ratio at 1.5. The installment crosses it.
stack max=450000 Current liabilities
- gray 250000 $250,000 ;; Before the loan
- green 40000 $40,000 ;; Due in // Year 3
- dark 160000 $160,000 ;; The rest of the loan, // now callable
- (mark) 280000 Ratio of 1.5
[phone]
table Current liabilities | Amount | Ratio
- Before the loan | $250,000 | 1.68
- With the next installment | 290,000 | __1.45__
- (total) With all of the loan | $450,000 |
small Below 1.5, the bank may call the loan.
```

</MultipleChoice>

#### The Corrected Balance Sheet {/* #the-corrected-balance-sheet */}

| After correcting | Current assets | Current liabilities | Current ratio |
|---|---:|---:|---:|
| The draft | \$450,000 | \$170,000 | 2.65 |
| Restricted cash | 400,000 | 170,000 | 2.35 |
| Customers' credit balances | 410,000 | 180,000 | 2.28 |
| The supplier's balance | 430,000 | 200,000 | 2.15 |
| The lot | 430,000 | 200,000 | 2.15 |
| Treasury stock | 430,000 | 200,000 | 2.15 |
| **The bank loan** | **\$430,000** | **\$350,000** | **1.23** |

```statement
Cub Co.
Balance Sheet
December 31, Year 2

| Year 2
# Assets
Current assets:
  Cash | $70,000
  Accounts receivable, net of allowance of $8,000 | 180,000
  Inventories | 180,000
---
    Total current assets | 430,000
Restricted cash | 50,000
Investment in land | 90,000
Property, plant, and equipment, net | 310,000
---
Total assets | $880,000
===

# Liabilities and Stockholders' Equity
Current liabilities:
  Accounts payable | $150,000
  Customer credit balances | 10,000
  Accrued liabilities | 40,000
  Bank loan, callable because of a covenant violation | 150,000
---
    Total current liabilities | 350,000
Stockholders' equity:
  Common stock and additional paid-in capital | 200,000
  Retained earnings | 370,000
  Treasury stock, at cost | (40,000)
---
    Total stockholders' equity | 530,000
---
Total liabilities and stockholders' equity | $880,000
===
```

```drawing
id: FIG-FAR-00040
# The current ratio, one correction at a time
text: A line chart. The current ratio starts at 2.65 in the draft and falls to 2.35 with the cash corrected, 2.28 with the customers, and 2.15 with the supplier. The lot and the treasury stock leave it at 2.15. The loan takes it down to 1.23, below the 2.0 that the bank wants.
slide: far/2.7/finish/2
chart h=520 x=0..6.6 y=0..3:1 xt="0 Draft, 1 Cash, 2 Customers, 3 Supplier, 4 Lot, 5 Shares, 6 Loan"
- hline gray 2 at=1.1,1.72 ;; What the bank wants: 2.0
- line green 0,2.65 1,2.35 2,2.28 3,2.15 4,2.15 5,2.15 6,1.23
- dot green 0,2.65
- dot green 6,1.23
- note 0.5,2.66 ;; 2.65
- note 6.35,1.23 ;; 1.23
[phone]
chart h=460 x=0..6.8 y=0..3:1 xt="0 Draft, 2 Customers, 4 Lot, 6 Loan"
- hline gray 2 at=0.6,1.7 ;; What the bank wants: 2.0
- line green 0,2.65 1,2.35 2,2.28 3,2.15 4,2.15 5,2.15 6,1.23
- dot green 0,2.65
- dot green 6,1.23
- note 1.3,2.53 ;; 2.65
- note 4.9,1.15 ;; 1.23
```

Total assets moved by only \$10,000, from \$890,000 to \$880,000, and net income did not move at all. What changed is the answer to the question that a banker asks: working capital is \$80,000, not \$280,000.

<MultipleChoice id="MCQ-FAR-01563">

Bear Co.'s draft balance sheet shows working capital of \$300,000 and a current ratio of 2.0. A review finds four errors in it, each for \$40,000. Considered by itself, which of the following corrections would lower both Bear's working capital and its current ratio?

- Moving Bear's own shares from noncurrent investments to a deduction from equity
  > This lowers total assets and total equity. Neither line is current, so both measures stay the same.
- Moving customers' credit balances from receivables to current liabilities
  > This raises current assets and current liabilities by \$40,000 each. The ratio falls to about 1.88, but working capital does not change.
- [o] Moving cash that can only buy equipment from current to noncurrent assets
  > Current assets fall by \$40,000 and current liabilities stay the same, so working capital falls to \$260,000 and the ratio to about 1.87.
- Moving an appropriation of retained earnings from noncurrent liabilities to equity
  > This lowers total liabilities and raises equity. Neither line is current, so both measures stay the same.

Working capital of \$300,000 and a ratio of 2.0 mean current assets of \$600,000 and current liabilities of \$300,000. Working capital changes only when a correction changes one of the two by itself, or by a different amount than the other. Taking restricted cash out of current assets does: \$560,000 - \$300,000 = \$260,000, and \$560,000 ÷ \$300,000 is about 1.87. An amount added to both leaves the difference alone and moves only the ratio.

```drawing
id: FIG-FAR-00647
# Only one correction changes current assets alone
text: A table. None yet, Working capital: $300,000; Ratio: 2.00. Own shares to equity, Working capital: 300,000; Ratio: 2.00. Customers' credits shown, Working capital: 300,000; Ratio: 1.88. Equipment cash moved, Working capital: $260,000; Ratio: 1.87. Appropriation to equity, Working capital: 300,000; Ratio: 2.00.
table Correction | Working capital | Ratio
- None yet | $300,000 | 2.00
- Own shares to equity | 300,000 | 2.00
- Customers' credits shown | 300,000 | 1.88
- Equipment cash moved | __$260,000__ | __1.87__
- Appropriation to equity | 300,000 | 2.00
```

</MultipleChoice>

---

## Practice Problem {/* #practice-problem */}

Sloth Security reports the following balances at December 31:

| Account | Amount |
|---|---:|
| Cash | \$60,000 |
| Accounts receivable | 150,000 |
| Allowance for credit losses | (8,000) |
| Inventory | 200,000 |
| Prepaid insurance | 12,000 |
| Land | 180,000 |
| Building | 500,000 |
| Accumulated depreciation (building) | (100,000) |
| Equipment | 220,000 |
| Accumulated depreciation (equipment) | (55,000) |
| Goodwill | 90,000 |
| Accounts payable | 85,000 |
| Wages payable | 22,000 |
| Bonds payable (due in 5 years) | 400,000 |
| Common stock (\$1 par) | 40,000 |
| APIC | 360,000 |
| Retained earnings | 380,000 |
| AOCI | 12,000 |
| Treasury stock | (50,000) |

**Required:** (a) Calculate total current assets. (b) Calculate working capital. (c) Calculate total stockholders' equity.

<Solution>

**(a) Total current assets:**

\$60,000 + \$150,000 - \$8,000 + \$200,000 + \$12,000 = **\$414,000**

**(b) Working capital:**

Current liabilities = \$85,000 + \$22,000 = \$107,000

Working capital = \$414,000 - \$107,000 = **\$307,000**

**(c) Total stockholders' equity:**

\$40,000 + \$360,000 + \$380,000 + \$12,000 - \$50,000 = **\$742,000**

**Check that the balance sheet balances:**

- Total assets = \$414,000 current assets + \$180,000 land + \$400,000 building (net) + \$165,000 equipment (net) + \$90,000 goodwill = **\$1,249,000**
- Total liabilities and equity = \$107,000 current liabilities + \$400,000 bonds payable + \$742,000 equity = **\$1,249,000**

If the bonds were instead due in eight months, they would move to current liabilities, and working capital would become a deficit of \$93,000 (\$414,000 - \$507,000).

</Solution>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00102">

Which of the following entities is most likely to present an unclassified balance sheet, listing its assets and liabilities in order of liquidity?

- [o] A commercial bank
  > For a bank, most assets and liabilities are financial and turn over continuously, so the split between current and noncurrent tells readers little, and banks commonly list items in order of liquidity instead.
- A grocery chain
  > A retailer has a short operating cycle and uses the classified format that most commercial companies use.
- A furniture manufacturer
  > A manufacturer separates current and noncurrent items, which lenders and investors use to judge its liquidity.
- A winery that ages its wine for years
  > A long operating cycle changes where the line between current and noncurrent falls, not whether the balance sheet is classified. The winery uses its operating cycle as the dividing line.

Most commercial and industrial companies present a classified balance sheet, separating current from noncurrent items at one year or the operating cycle, whichever is longer. Banks and other financial institutions often present an unclassified balance sheet, in order of liquidity, because the current and noncurrent split is less meaningful for them.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00103">

At December 31, Year 2, Bear Co.'s records include the following assets:

| Asset | Amount |
|---|---:|
| Investment in Polar Co., accounted for by the equity method | \$300,000 |
| Held-to-maturity bonds maturing in Year 6 | 200,000 |
| Available-for-sale debt securities that Bear plans to sell in February, Year 3 | 50,000 |
| Trading securities | 40,000 |
| Bond sinking fund | 80,000 |
| Cash surrender value of officers' life insurance | 15,000 |
| Deferred tax asset | 25,000 |

What amount should Bear report as investments and funds in its December 31, Year 2, balance sheet?

- [o] \$595,000
  > The equity method investment, the held-to-maturity bonds, the sinking fund, and the cash surrender value of life insurance.
- \$620,000
  > This adds the deferred tax asset: \$595,000 + \$25,000. Deferred tax assets are noncurrent, but they are reported with other noncurrent assets, not with investments.
- \$635,000
  > This adds the trading securities: \$595,000 + \$40,000. Trading securities are held for short-term profit, so they are current assets.
- \$645,000
  > This adds the available-for-sale securities that Bear plans to sell next February: \$595,000 + \$50,000. An AFS debt security is current when management expects to turn it into cash within the year, whatever its maturity.

Investments and funds are \$300,000 + \$200,000 + \$80,000 + \$15,000 = \$595,000. The AFS securities to be sold within the year and the trading securities are current assets, and the deferred tax asset is reported with other noncurrent assets.

```drawing
id: FIG-FAR-00648
# Held for the long term, or to be sold soon?
text: Current assets: $50,000 of AFS securities, to be sold; $40,000 of trading securities. Investments and funds: $300,000 stake in Polar; $200,000 of bonds to hold; $80,000 sinking fund; $15,000 of life insurance. Other noncurrent: $25,000 deferred tax asset.
buckets
- Current assets
  - $50,000 of AFS securities, to be sold
  - $40,000 of trading securities
- Investments and funds
  - $300,000 stake in Polar
  - $200,000 of bonds to hold
  - $80,000 sinking fund
  - $15,000 of life insurance
- Other noncurrent
  - $25,000 deferred tax asset
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00104">

At December 31, Year 2, Polar Co.'s records include the following balances:

| Item | Amount |
|---|---:|
| Accounts payable | \$100,000 |
| Overdraft in Polar's only account at Second Bank | 12,000 |
| Note payable to First Bank, due on demand | 80,000 |
| Cash dividends declared December 15, Year 2, payable January 10, Year 3 | 25,000 |
| Common stock dividend distributable, for a stock dividend declared December 15, Year 2 | 30,000 |
| Bonds payable due June 30, Year 3, to be retired from a bond sinking fund that holds enough to pay them | 400,000 |

The sinking fund is reported with investments and funds. What amount should Polar report as total current liabilities in its December 31, Year 2, balance sheet?

- \$137,000
  > This leaves out the demand note: \$217,000 - \$80,000. A note payable on demand is current, because the bank can require payment at any time.
- [o] \$217,000
  > Accounts payable, the Second Bank overdraft, the demand note, and the cash dividends payable.
- \$247,000
  > This adds the stock dividend distributable: \$217,000 + \$30,000. A stock dividend will be settled in shares, not assets, so it is reported in equity.
- \$617,000
  > This adds the bonds due June 30, Year 3: \$217,000 + \$400,000. They will be retired from a sinking fund that is not a current asset, so they stay noncurrent.

Current liabilities are accounts payable (\$100,000), the Second Bank overdraft (\$12,000), which cannot be offset against cash at another bank, the demand note (\$80,000), and the cash dividends payable (\$25,000), a total of \$217,000. The stock dividend distributable is part of equity, and the bonds to be paid from the sinking fund remain noncurrent.

```drawing
id: FIG-FAR-00649
# Two of the six are not current liabilities
text: A table. Accounts payable, Current: $100,000. Second Bank overdraft, Current: 12,000. Demand note, Current: 80,000. Cash dividends, Current: 25,000. Stock dividend, Reported elsewhere: In equity. Bonds the fund will pay, Reported elsewhere: As noncurrent. Total, Current: $217,000.
table | Current | Reported elsewhere
- Accounts payable | $100,000 |
- Second Bank overdraft | 12,000 |
- Demand note | 80,000 |
- Cash dividends | 25,000 |
- Stock dividend | | In equity
- Bonds the fund will pay | | As noncurrent
- (total) Total | $217,000 |
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00105">

On December 20, Year 2, Grizzly Inc.'s board declared a \$50,000 cash dividend, payable January 15, Year 3, and a 5% stock dividend, distributable January 20, Year 3. What effect did declaring the cash dividend and the stock dividend have on Grizzly's working capital at December 31, Year 2, respectively?

- No effect; no effect
  > This waits for the payment date. Declaring a cash dividend creates a current liability, dividends payable, so working capital falls on the declaration date.
- No effect; decrease
  > This reverses the two declarations. The cash dividend creates a current liability, and the stock dividend does not.
- Decrease; decrease
  > This treats the stock dividend distributable as a liability. It will be settled in shares, not assets, so it stays in equity and does not affect working capital.
- [o] Decrease; no effect
  > The cash dividend adds \$50,000 to current liabilities when it is declared, while the stock dividend only moves an amount within equity.

Working capital is current assets minus current liabilities. Declaring the cash dividend creates \$50,000 of dividends payable, a current liability, so working capital falls by \$50,000 on December 20, Year 2, even though no cash leaves until January. Declaring the stock dividend moves an amount from retained earnings to common stock dividend distributable, both within equity, so working capital is unaffected.

```drawing
id: FIG-FAR-00650
# A promise of cash is a debt, and a promise of stock is not
text: A table. Retained earnings, Cash dividend: Go down; Stock dividend: Go down. What goes up, Cash dividend: A current liability; Stock dividend: Equity. Working capital, Cash dividend: Down $50,000; Stock dividend: No effect.
table | Cash dividend | Stock dividend
- Retained earnings | Go down | Go down
- What goes up | A current liability | Equity
- (total) Working capital | __Down $50,000__ | No effect
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00106">

Kodiak Corp., whose operating cycle is shorter than one year, reports the following at December 31, Year 2:

| Item | Amount |
|---|---:|
| Cash | \$50,000 |
| Trade installment receivables on Kodiak's normal terms, of which \$60,000 is due after Year 3 | 200,000 |
| Inventory | 150,000 |
| Prepaid rent covering Year 3 and Year 4 | 24,000 |
| Accounts payable | 90,000 |
| Note payable to a bank, due on demand, which Kodiak expects to repay in Year 4 | 100,000 |
| Customer deposits for goods to be delivered in Year 3 | 30,000 |
| Deferred tax liability | 30,000 |

What amount should Kodiak report as working capital at December 31, Year 2?

- [o] \$192,000
  > Current assets of \$412,000, including all of the installment receivables and the Year 3 rent, less current liabilities of \$220,000, including the demand note and the customer deposits.
- \$204,000
  > This counts all \$24,000 of prepaid rent as current: (\$412,000 + \$12,000) - \$220,000. Only the \$12,000 for Year 3 will be used up within the year; the rent for Year 4 is a noncurrent asset.
- \$222,000
  > This leaves out the customer deposits: \$412,000 - \$190,000. Cash received before goods are delivered is unearned revenue, a current liability.
- \$292,000
  > This classifies the demand note by when Kodiak expects to pay it: \$412,000 - \$120,000. A note payable on demand is current, because the bank can require payment at any time.

Current assets are \$50,000 + \$200,000 + \$150,000 + \$12,000 = \$412,000; installment receivables on normal trade terms are current in full. Current liabilities are \$90,000 + \$100,000 + \$30,000 = \$220,000; the deferred tax liability is always noncurrent. Working capital is \$412,000 - \$220,000 = \$192,000.

```drawing
id: FIG-FAR-00651
# Working capital is what current assets leave over
text: Bars to compare. Current assets: $412,000. Current liabilities, and what is left: $220,000 (current liabilities) and $192,000 (working capital). Current assets have $12,000 of the rent, and current liabilities all of the demand note.
stack max=412000 Current assets
- gray 412000 $412,000
stack max=412000 Current liabilities, and what is left
- dark 220000 $220,000 ;; Current liabilities
- green 192000 $192,000 ;; Working capital
small Current assets have $12,000 of the rent, and current liabilities all of the demand note.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00107">

Bear Co. presents a classified balance sheet in report format. Which of the following is Bear most likely to show parenthetically on the face of the balance sheet rather than only in the notes?

- The terms of its guarantee of an affiliate's bank loan
  > Guarantees, like other contingencies and commitments, are described in the notes.
- Principal payments due on its debt in each of the next five years
  > Debt maturities are a note disclosure; the balance sheet shows only the split between the current and noncurrent portions of the debt.
- A warehouse fire after year-end, before the statements were issued
  > A fire after the balance sheet date is a nonrecognized subsequent event, disclosed in the notes.
- [o] The number of common shares authorized, issued, and outstanding
  > Share counts, like the par value of stock and the allowance for credit losses, are commonly shown in parentheses beside the related line.

Short details that explain a line item, such as the allowance for credit losses, accumulated depreciation, par value, and the number of shares authorized, issued, and outstanding, are often shown parenthetically on the face of the balance sheet. Longer explanations, such as guarantees, debt maturities, and subsequent events, go in the notes. The report format, with assets above liabilities and equity, does not change this.

</MultipleChoice>
