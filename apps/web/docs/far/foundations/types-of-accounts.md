---
uid: far-types-of-accounts
description: "The ten types of accounts, from assets to contra-equity, with their normal balances and the statement each is on. Free FAR chapter with practice questions."
---

# Types of Accounts

<Picture name="ledger" />

Every transaction a business makes, from selling a product to paying a utility bill, is recorded in accounts. To keep that data organized, accountants classify every account into one of ten types: asset, contra-asset, liability, contra-liability, equity, contra-equity, revenue, expense, gain, and loss. For the Financial Accounting and Reporting (FAR) section of the CPA Exam, you need to know which type each line of a journal entry belongs to, because the type tells you the account's normal balance and which financial statement it appears on. This chapter walks through the balance sheet types first, then the income statement types, and ends with a table of normal balances.

---

## Balance Sheet Accounts {/* #balance-sheet-accounts */}

### Assets {/* #assets */}

**Assets** are resources a company controls that will bring it future economic benefits. (The conceptual framework's formal definition is "a present right of an entity to an economic benefit.") Common examples are **Cash**, **Accounts Receivable** (amounts customers owe the company), **Inventory** (goods held for sale), and **Equipment** (machinery, computers, and vehicles).

A cash sale increases an asset (Cash) and a revenue account:

```journal
Dr. Cash[a] 1,000
    Cr. Sales Revenue[r] 1,000
```

<Picture name="coffeetruck" />

The words mean only left and right. A **debit** (Dr.) is an amount on the left side of an account, and a **credit** (Cr.) is an amount on the right side. An asset goes up on the left. Suppose Grizzly Inc. opens a coffee truck. Its owners pay \$10,000 for stock, a bank lends it \$6,000, and it pays \$8,000 for the truck. Drawn as a T, its Cash account has the money that came in on the left and the money that went out on the right:

```drawing
id: FIG-FAR-00009
# Grizzly Inc. has $8,000 of cash left
text: Grizzly Inc.'s Cash account, drawn as a T. The debits, on the left, are $10,000 from the stock and $6,000 from the loan. The credit, on the right, is the $8,000 paid for the truck. The balance is $8,000, on the left.
slide: far/1.1/entries/3
tacct Cash
- left **Debits** |
- left Stock | 10,000
- left Loan | 6,000
- right **Credits** |
- right Truck | 8,000
- left (total) Balance | 8,000
```

### Contra-Assets {/* #contra-assets */}

A **contra-asset** account has a credit balance, the opposite of an asset, and reduces the carrying amount of a related asset. **Accumulated Depreciation** holds the total depreciation recorded to date on an asset such as Equipment. The **Allowance for Credit Losses** (often called the allowance for doubtful accounts) holds the estimated amount of Accounts Receivable that the company does not expect to collect. Keeping these amounts in separate accounts lets the balance sheet show both the original amount and the reduction.

<RealExample logos="wells-fargo" title="A bank's loans, less its allowance">

Wells Fargo's balance sheet does this on a large scale. At the end of 2025, its loans came to about \$986 billion. On the next line the bank subtracts an allowance for loan losses of about \$14 billion, the part it does not expect to collect, and it reports net loans of about \$972 billion ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/72971/000007297126000133/R5.htm)).

</RealExample>

### Liabilities {/* #liabilities */}

**Liabilities** are a company's obligations to transfer resources to others. Examples include **Accounts Payable** (amounts owed to suppliers), **Notes Payable** (a formal written promise to pay, such as a bank loan), and **Wages Payable** (pay owed to employees for work they have already performed).

### Contra-Liabilities {/* #contra-liabilities */}

A **contra-liability** account is less common. It has a debit balance and reduces the carrying amount of a related liability. The usual example is **Discount on Bonds Payable**, which arises when a company issues bonds for less than their face value. A discount on a note payable works the same way. A **Premium on Bonds Payable**, which arises when bonds are issued for more than their face value, is not a contra account: it has a credit balance and adds to the liability, so it is sometimes called an adjunct account.

<MultipleChoice id="MCQ-FAR-00880">

Bear Co.'s adjusted trial balance at December 31, Year 2, includes the following accounts, each with its normal balance:

| Account | Balance |
|---|---:|
| Accounts payable | \$45,000 |
| Unearned revenue | 9,000 |
| Bonds payable | 200,000 |
| Premium on bonds payable | 6,000 |
| Note payable | 50,000 |
| Discount on note payable | 4,000 |
| Allowance for credit losses | 3,000 |
| Treasury stock | 15,000 |

What amount should Bear report as total liabilities in its December 31, Year 2, balance sheet?

- \$294,000
  > This subtracts the premium as if it were a contra account. A premium has a credit balance and adds to the bonds' carrying amount, so the bonds are carried at \$206,000.
- \$297,000
  > This leaves out unearned revenue, perhaps because of its name. Cash received before it is earned is an obligation to the customer, so it is a liability until Bear performs.
- [o] \$306,000
  > Accounts payable (\$45,000), unearned revenue (\$9,000), the bonds at \$206,000 including the premium, and the note at \$46,000 net of its discount.
- \$314,000
  > This adds the discount on the note payable as if it were a liability. The discount is a contra-liability with a debit balance, so it reduces the note to \$46,000.

Liabilities and adjunct accounts have credit balances; contra-liabilities have debit balances and reduce them: \$45,000 + \$9,000 + (\$200,000 + \$6,000) + (\$50,000 - \$4,000) = \$306,000. The allowance for credit losses also has a credit balance, but it is a contra-asset that reduces receivables, and treasury stock is a contra-equity account.

```drawing
id: FIG-FAR-00990
# A credit balance alone does not make a liability
text: A table. Premium on bonds, Balance: Credit; Total liabilities: Up $6,000. Discount on note, Balance: Debit; Total liabilities: Down $4,000. Allowance for credit losses, Balance: Credit; Total liabilities: No change: reduces assets. Treasury stock, Balance: Debit; Total liabilities: No change: reduces equity.
table Account | Balance | Total liabilities
- Premium on bonds | Credit | Up $6,000
- Discount on note | Debit | __Down $4,000__
- Allowance for credit losses | Credit | No change: reduces assets
- Treasury stock | Debit | No change: reduces equity
[phone]
table Account | Balance | Liabilities
- Premium | Credit | +$6,000
- Discount | Debit | __-$4,000__
- Allowance | Credit | No change
- Treasury stock | Debit | No change
```

</MultipleChoice>

### Equity {/* #equity */}

**Equity** is the owners' residual claim on the company's assets after deducting its liabilities, often called the company's book value. In a corporation, **Common Stock** records the par (or stated) value of shares issued, **Additional Paid-in Capital** records amounts received above par, and **Retained Earnings** holds the cumulative net income kept in the business rather than paid out as dividends.

### Contra-Equity {/* #contra-equity */}

A **contra-equity** account has a debit balance and reduces total equity. **Treasury Stock** (the company's own shares that it has reacquired and not retired) is the corporate example. In a sole proprietorship or partnership, **Owner's Withdrawals** (or Drawings) record cash or other assets an owner takes out for personal use.

<MultipleChoice id="MCQ-FAR-00881">

During Year 2, Bear Co. paid \$30,000 to reacquire 1,000 shares of its own common stock. It holds the shares in the treasury and plans to reissue them to employees in Year 3. How should Bear report the \$30,000 in its Year 2 financial statements?

- As a current asset, because Bear will reissue the shares
  > A company cannot hold a claim on itself: buying back its shares returns capital to its owners. Treasury stock is never an asset, whatever Bear plans to do with the shares.
- As an expense of Year 2, the year Bear paid the cash
  > Treasury stock has a debit balance, like an expense, but buying back shares is a transaction with owners. Transactions with owners do not pass through the income statement.
- As a long-term investment in equity securities
  > Equity investments are holdings in other entities. Bear's own shares are a claim on Bear itself, so reacquiring them reduces its equity.
- [o] As a deduction from total stockholders' equity
  > Treasury stock is a contra-equity account with a normal debit balance. It appears in the equity section as a reduction of total equity.

Treasury stock is the company's own stock, reacquired and not retired. Like owner's withdrawals in a proprietorship, it is a contra-equity account: it has a debit balance and reduces total equity, rather than appearing among the assets or in the income statement.

```drawing
id: FIG-FAR-00991
# Cash goes down, and equity goes down with it
text: A table. Assets: cash: -$30,000. Liabilities: None. Equity: treasury stock: -$30,000.
table | Change
- Assets: cash | -$30,000
- Liabilities | None
- (total) Equity: treasury stock | __-$30,000__
```

</MultipleChoice>

### The Accounting Equation {/* #the-accounting-equation */}

The balance sheet types fit together in the **accounting equation**:

$$
\text{Assets} = \text{Liabilities} + \text{Equity}
$$

<Picture name="scale" />

Each total is measured net of its contra accounts: assets after accumulated depreciation and the allowance for credit losses, liabilities after any discount, and equity after treasury stock. Every transaction keeps the equation in balance, because every journal entry has equal debits and credits. Borrowing \$10,000 from a bank raises assets and liabilities by \$10,000; paying a supplier lowers both; buying equipment for cash swaps one asset for another and changes no total.

Go back to Grizzly Inc.'s coffee truck. Its cash and its truck are \$16,000 of assets, and the other side of the equation says where they came from:

```drawing
id: FIG-FAR-00010
# What Grizzly Inc. has equals where it came from
text: Two bars of the same length, $16,000. The first is Grizzly Inc.'s assets: $8,000 of cash and the $8,000 truck. The second is where they came from: $6,000 from the bank, a liability, and $10,000 from the owners, which is equity.
slide: far/1.1/money/2
stack max=16000 Assets: what it has
- gray 8000 $8,000 ;; Cash
- gray 8000 $8,000 ;; The truck
stack max=16000 Liabilities and equity: where it came from
- gray 6000 $6,000 ;; Liability: the bank's loan
- green 10000 $10,000 ;; Equity: the owners' stock
```

Because equity is what is left after liabilities, it changes for only two kinds of reasons: transactions with owners and the company's income. Issuing stock or receiving an owner's contribution increases equity; dividends, withdrawals, and purchases of treasury stock decrease it. Everything else that changes equity is income: net income, plus other comprehensive income for the companies that have it. So for a company with no other comprehensive income, the change in equity reveals net income:

$$
\text{Net income} = \text{Change in equity} - \text{Owner contributions} + \text{Distributions to owners}
$$

During the year, Kodiak Partners' assets rose \$90,000 and its liabilities rose \$30,000, so its equity rose \$60,000. The partners contributed \$20,000 and withdrew \$35,000. Net income was \$60,000 - \$20,000 + \$35,000 = \$75,000: the income had to cover the withdrawals as well as the growth in equity that the contributions did not supply.

```drawing
id: FIG-FAR-00011
# Net income is the piece that fills the gap
text: The change in Kodiak Partners' equity, a step at a time. Contributions add $20,000, net income adds $75,000, and withdrawals take out $35,000, which leaves equity up by $60,000.
slide: far/1.1/back/3
bridge h=360 $
- gray Owners // put in | +20000
- Net // income | +75000
- Owners // took out | -35000
- (total) Rise in // equity | 60000
```

<MultipleChoice id="MCQ-FAR-00882">

During Year 2, Polar Co.'s total assets increased by \$150,000 and its total liabilities increased by \$40,000. During the year, Polar issued common stock for \$50,000, bought treasury stock for \$15,000, and declared and paid cash dividends of \$25,000. Polar has no other comprehensive income. What was Polar's net income for Year 2?

- [o] \$100,000
  > Equity rose \$110,000 (\$150,000 - \$40,000). Taking out the \$50,000 of new stock and adding back the \$15,000 of treasury stock and the \$25,000 of dividends leaves \$100,000 of net income.
- \$110,000
  > This is the change in equity, which includes transactions with owners. The stock issued raised equity, and the treasury stock and dividends lowered it, without any income.
- \$140,000
  > This uses the \$150,000 increase in assets and ignores the \$40,000 increase in liabilities. Only the growth in assets not matched by liabilities raised equity.
- \$200,000
  > This adds the stock issuance instead of subtracting it. The \$50,000 Polar received for new shares raised equity without being income, so it comes out.

By the accounting equation, equity rose by the increase in assets less the increase in liabilities: \$150,000 - \$40,000 = \$110,000. Equity changes through transactions with owners and through income, so net income is \$110,000 - \$50,000 of stock issued + \$15,000 of treasury stock bought + \$25,000 of dividends = \$100,000.

```drawing
id: FIG-FAR-00992
# Net income is what the owners' dealings do not explain
text: A running total: Stock issued, $50,000; treasury stock, minus $15,000; dividends, minus $25,000; net income, plus $100,000; change in equity, $110,000.
bridge h=360 $
- (start) Stock // issued | 50000
- Treasury // stock | -15000
- Dividends | -25000
- __Net // income__ | +100000
- (total) Change // in equity | 110000
[phone]
table | Amount
- Stock issued | $50,000
- Treasury stock | (15,000)
- Dividends | (25,000)
- __Net income__ | 100,000
- (total) Change in equity | $110,000
```

</MultipleChoice>

---

## Income Statement Accounts {/* #income-statement-accounts */}

### Revenues {/* #revenues */}

**Revenue** comes from a company's normal, central operations, such as selling goods or performing services. Examples include **Sales Revenue** and **Service Revenue** (consulting or repair fees, for example). **Interest Income** is revenue for a bank; most other companies report it as other income, outside operations.

#### Contra-Revenue Accounts {/* #contra-revenue-accounts */}

<Picture name="coffee-line" />

Revenue can have contra accounts as well. A **contra-revenue** account has a debit balance and reduces a revenue account, so the records keep both the gross amount billed and the reductions from it. The usual examples are **Sales Returns and Allowances**, for goods customers send back and price reductions they accept for damaged or wrong goods, and **Sales Discounts**, for reductions customers earn by paying early. The income statement reports **net sales**: gross sales less returns, allowances, and discounts.

When a customer agrees to keep a damaged \$2,000 shipment in exchange for a \$300 price reduction, Bear Co. issues a credit memo and records:

```journal
Dr. Sales Returns and Allowances[cr] 300
    Cr. Accounts Receivable[a] 300
```

If Bear's gross sales for the year are \$500,000, with \$12,000 of returns and allowances and \$6,000 of sales discounts, it reports net sales of \$482,000. Not every cost of making a sale is a contra-revenue account, though. Freight to deliver goods to customers (freight-out) and sales commissions are expenses; they do not reduce the price the customer pays.

<MultipleChoice id="MCQ-FAR-00883">

Polar Co.'s ledger for Year 2 shows the following balances:

| Account | Balance |
|---|---:|
| Sales revenue | \$640,000 |
| Sales returns and allowances | 22,000 |
| Sales discounts | 8,000 |
| Freight-out | 15,000 |
| Cost of goods sold | 390,000 |
| Gain on sale of equipment | 5,000 |

What amount should Polar report as net sales for Year 2?

- \$595,000
  > This also subtracts freight-out. Delivering goods to customers is a selling expense, not a reduction of the price customers agreed to pay.
- [o] \$610,000
  > Gross sales of \$640,000 less \$22,000 of returns and allowances and \$8,000 of discounts, the two contra-revenue accounts.
- \$615,000
  > This adds the gain on the sale of equipment. Selling equipment is peripheral to Polar's business, so the gain is reported apart from sales.
- \$618,000
  > This subtracts returns and allowances but not sales discounts. A discount for early payment also reduces what Polar receives for its goods, so it is a contra-revenue account too.

Contra-revenue accounts have debit balances and reduce gross sales to net sales: \$640,000 - \$22,000 - \$8,000 = \$610,000. Freight-out is a selling expense, cost of goods sold is an expense, and the gain is reported outside sales.

```drawing
id: FIG-FAR-00993
# Only cuts in the price come off gross sales
text: A running total: Sales, $640,000; returns and allowances, minus $22,000; sales discounts, minus $8,000; net sales, $610,000.
bridge h=340 min=580000 $
- (start) Sales | 640000
- Returns and // allowances | -22000
- Sales // discounts | -8000
- (total) Net sales | 610000
small The columns start at $580,000.
[phone]
table | Amount
- Sales | $640,000
- Returns and allowances | (22,000)
- Sales discounts | (8,000)
- (total) Net sales | $610,000
```

</MultipleChoice>

### Expenses {/* #expenses */}

An **expense** is a cost of carrying out those central operations. Examples include **Salaries Expense**, **Rent Expense**, **Utilities Expense**, and **Cost of Goods Sold** (the cost of the inventory that was sold).

### Gains and Losses {/* #gains-and-losses */}

<Picture name="old-coffeetruck" />

**Gains** and **losses** are increases and decreases in equity from peripheral or incidental transactions, events outside the company's primary business. The classic example is selling a used asset. If a company sells a delivery van with a book value of \$6,000 for \$8,000, it records a \$2,000 gain. If it sells the same van for \$5,000, it records a \$1,000 loss. Other examples include amounts received or paid to settle a lawsuit and impairment losses (write-downs of assets whose carrying amounts are no longer recoverable).

<MultipleChoice id="MCQ-FAR-00884">

Grizzly Inc. buys, sells, and repairs used trucks. Which of the following should Grizzly report as a gain rather than as revenue?

- [o] Selling its own tow truck for more than its book value
  > Grizzly used the tow truck to move vehicles around its lot; it was equipment, not inventory. Selling it is peripheral to Grizzly's business, so the excess over book value is a gain, reported net.
- Selling a truck from its sales lot for more than its cost
  > Selling trucks is Grizzly's central business. The sale is revenue at the full selling price, and the truck's cost goes to cost of goods sold.
- Charging customers for repairs to their trucks
  > Repairs are one of Grizzly's ongoing major operations, so the fees are service revenue.
- Charging customers to deliver purchased trucks to them
  > Delivering the trucks it sells is part of Grizzly's central operations, so the charges are revenue.

The same kind of item can produce revenue or a gain. What decides it is whether the transaction is part of the entity's ongoing major or central operations (revenue, reported gross, with the related cost shown separately) or peripheral to them (a gain or loss, reported net). A truck on the sales lot is inventory; the tow truck is equipment.

```drawing
id: FIG-FAR-00994
# One truck is inventory, and the other is equipment
text: A table. Grizzly's main business?, Trucks on the lot: Yes; Its own tow truck: No. On the balance sheet, Trucks on the lot: Inventory; Its own tow truck: Equipment. A sale brings in, Trucks on the lot: Revenue, shown gross; Its own tow truck: A gain, shown net.
table | Trucks on the lot | Its own tow truck
- Grizzly's main business? | Yes | No
- On the balance sheet | Inventory | Equipment
- (total) A sale brings in | Revenue, shown gross | __A gain, shown net__
[phone]
table | On the lot | Tow truck
- Main business? | Yes | No
- It is | Inventory | Equipment
- (total) A sale is | Revenue, gross | __A gain, net__
```

</MultipleChoice>

### Other Comprehensive Income {/* #other-comprehensive-income */}

A few gains and losses bypass net income. GAAP reports them in **other comprehensive income** (OCI), which is added to net income to give comprehensive income, and accumulates them in an equity account, **accumulated other comprehensive income** (AOCI), rather than in retained earnings. Most are changes in value that have not been realized and may reverse. The ones a FAR candidate meets most often are:

- unrealized holding gains and losses on available-for-sale debt securities;
- foreign currency translation adjustments from consolidating a foreign subsidiary;
- pension and other postretirement benefit gains and losses, and prior service cost, not yet recognized in benefit cost; and
- gains and losses on derivatives designated as cash flow hedges, until the hedged transaction affects earnings.

Other unrealized gains and losses go straight to net income. In particular, changes in the fair value of equity securities with readily determinable fair values, and of debt securities held for trading, are reported in net income, not OCI.

During the year, Bear Co.'s available-for-sale debt securities rise in fair value by \$4,000, and the listed shares it holds in another company rise by \$3,000. Bear reports the \$3,000 in net income and the \$4,000 in OCI:

```journal
Dr. Available-for-Sale Debt Securities[a] 4,000
    Cr. Unrealized Holding Gain, OCI[oci] 4,000
```

Both gains end up in equity, but they get there by two routes:

```drawing
id: FIG-FAR-00012
# Two unrealized gains, two routes into equity
text: Two routes into equity. The $3,000 gain on listed shares goes to net income, and then to retained earnings. The $4,000 gain on available-for-sale debt securities goes to other comprehensive income, and then to accumulated other comprehensive income.
buckets h=180
- ![share-price] Listed shares: $3,000
  - In __net income__
  - Then in retained earnings
- ![bond] Available-for-sale debt: $4,000
  - In __OCI__
  - Then in AOCI
```

When Bear sells the debt securities, the gain accumulated in AOCI is moved into net income as a **reclassification adjustment**, so it is reported in net income once and never counted twice in comprehensive income.

<MultipleChoice id="MCQ-FAR-00885">

Grizzly Inc.'s records for Year 2 include the following items:

| Item | Amount |
|---|---:|
| Unrealized holding gain on available-for-sale debt securities | \$4,000 |
| Unrealized holding loss on listed equity securities (a 2% stake) | 1,500 |
| Gain on the sale of a tow truck | 2,000 |
| Foreign currency translation gain on a foreign subsidiary | 3,000 |

What amount should Grizzly report as other comprehensive income for Year 2?

- \$4,000
  > This leaves out the translation adjustment. Translation gains and losses from consolidating a foreign subsidiary are reported in OCI until the subsidiary is sold or liquidated.
- \$5,500
  > This subtracts the loss on the equity securities. Changes in the fair value of equity securities with readily determinable fair values are reported in net income, not OCI.
- [o] \$7,000
  > The unrealized gain on the available-for-sale debt securities (\$4,000) and the translation gain (\$3,000) are OCI items.
- \$9,000
  > This adds the gain on the tow truck. A realized gain on selling equipment is reported in net income.

Only a short list of items goes to OCI: here, the \$4,000 unrealized gain on available-for-sale debt securities and the \$3,000 translation gain, for \$7,000. The \$1,500 loss on the listed equity securities and the \$2,000 gain on the truck are reported in net income.

```drawing
id: FIG-FAR-00995
# Two of the four items go to OCI, and two to net income
text: A table. Available-for-sale debt securities, OCI: $4,000. Translation of a subsidiary, OCI: 3,000. Listed equity securities, Net income: ($1,500). Sale of the tow truck, Net income: 2,000. Total, Net income: $500; OCI: $7,000.
table | Net income | OCI
- Available-for-sale debt securities | | $4,000
- Translation of a subsidiary | | 3,000
- Listed equity securities | ($1,500) |
- Sale of the tow truck | 2,000 |
- (total) Total | $500 | __$7,000__
```

</MultipleChoice>

### Closing Entries {/* #closing-entries */}

<Picture name="wipe-board" />

Revenue, expense, gain, and loss accounts measure one year's performance, so each starts the year at zero. They are **temporary** (or nominal) accounts. At year-end, **closing entries** move their balances into retained earnings: each revenue and gain account is debited for its balance, each expense and loss account (and each contra-revenue account) is credited for its balance, and the difference, the year's net income, lands in retained earnings. Many companies route these entries through a clearing account, **Income Summary**, whose balance after closing equals net income, and then close it to retained earnings. Dividends (or, in a partnership or proprietorship, drawings) are temporary too, but they are closed directly to retained earnings or the owners' capital accounts, never through income summary, because they are distributions to owners, not part of income.

Balance sheet accounts, including contra accounts such as accumulated depreciation and treasury stock, are **permanent** (or real) accounts. Their balances carry into the next year.

Polar Co. ends the year with revenues of \$300,000, expenses of \$240,000, a \$10,000 loss, and dividends of \$25,000. Closing moves \$50,000 of net income into retained earnings and \$25,000 of dividends out of it, so retained earnings that began the year at \$120,000 end it at \$145,000.

```drawing
id: FIG-FAR-00013
# Income goes in on the right, and dividends come out on the left
text: Polar Co.'s Retained Earnings account, drawn as a T. The credits, on the right, are the $120,000 beginning balance and $50,000 of net income. The debit, on the left, is $25,000 of dividends. The ending balance is $145,000, on the right.
slide: far/1.1/close/3
tacct Polar Co.'s retained earnings
- left Dividends | 25,000
- right Beginning | 120,000
- right Net income | 50,000
- right (total) Ending | 145,000
```

<MultipleChoice id="MCQ-FAR-00886">

Panda Industries' adjusted trial balance at December 31, Year 2, shows retained earnings of \$210,000, unchanged since January 1, Year 2. It also shows sales revenue of \$500,000, sales returns and allowances of \$10,000, cost of goods sold of \$300,000, operating expenses of \$120,000, a gain on the sale of land of \$15,000, dividends of \$30,000, and treasury stock of \$20,000. What amount should Panda report as retained earnings in its post-closing trial balance?

- \$245,000
  > This also closes treasury stock to retained earnings. Treasury stock is a balance sheet account, permanent like the others, so it stays open.
- [o] \$265,000
  > Net income is \$85,000 (\$500,000 - \$10,000 - \$300,000 - \$120,000 + \$15,000), so retained earnings are \$210,000 + \$85,000 - \$30,000.
- \$275,000
  > This leaves out sales returns and allowances. It is a temporary contra-revenue account, closed with sales revenue, so it reduces net income.
- \$295,000
  > This closes the income statement accounts but not dividends. Dividends are temporary too and are closed directly to retained earnings.

Closing moves every temporary account into retained earnings. The revenue, contra-revenue, expense, and gain accounts net to \$85,000 of income, and dividends take \$30,000 out: \$210,000 + \$85,000 - \$30,000 = \$265,000. Treasury stock is permanent, so it carries into Year 3 as a reduction of total equity, not of retained earnings.

```drawing
id: FIG-FAR-00996
# Closing moves the year into retained earnings
text: A T account of Retained earnings: credit side, Before closing, $210,000; credit side, Net income, $85,000; debit side, Dividends, $30,000; credit side, After closing, $265,000.
tacct Retained earnings
- right Before closing | 210,000
- right Net income | 85,000
- left Dividends | 30,000
- right (total) After closing | 265,000
```

</MultipleChoice>

---

## Normal Balances at a Glance {/* #normal-balances-at-a-glance */}

Each account type has a **normal balance**: the side (debit or credit) that increases it.

| Account type | Normal balance | Financial statement |
| --- | --- | --- |
| Asset | Debit | Balance sheet |
| Contra-asset | Credit | Balance sheet (reduces assets) |
| Liability | Credit | Balance sheet |
| Contra-liability | Debit | Balance sheet (reduces liabilities) |
| Equity | Credit | Balance sheet |
| Contra-equity | Debit | Balance sheet (reduces equity) |
| Revenue | Credit | Income statement |
| Expense | Debit | Income statement |
| Gain | Credit | Income statement |
| Loss | Debit | Income statement |

<Picture name="teacher" />

You do not have to memorize the table, because the accounting equation explains it. Assets are on the left of the equals sign, so they go up on the left, with a debit. Liabilities and equity are on the right of it, so they go up on the right, with a credit. Revenues and gains make equity larger, so they go up on the same side as equity. Expenses and losses make it smaller, so they go up on the other side. And a contra account goes up on the opposite side from the account it reduces.

```drawing
id: FIG-FAR-00014
# Which side makes each account go up
text: Five accounts drawn as T's, laid out as the accounting equation. Assets go up with a debit and down with a credit. Liabilities and equity go up with a credit and down with a debit. Under equity, revenues and gains go up with a credit, and expenses and losses go up with a debit.
slide: far/1.1/income/2
svg h=430
<g><text x="200" y="36" text-anchor="middle" font-weight="500">Assets</text><line x1="0" y1="62" x2="400" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="200" y1="62" x2="200" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="96" y="108" text-anchor="middle">Debit</text><text x="96" y="164" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text><text class="ax" x="304" y="108" text-anchor="middle">Credit</text><text x="304" y="164" text-anchor="middle">Down</text></g>
<g><text x="840" y="36" text-anchor="middle" font-weight="500">Liabilities</text><line x1="640" y1="62" x2="1040" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="840" y1="62" x2="840" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="736" y="108" text-anchor="middle">Debit</text><text x="736" y="164" text-anchor="middle">Down</text><text class="ax" x="944" y="108" text-anchor="middle">Credit</text><text x="944" y="164" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text></g>
<g><text x="1480" y="36" text-anchor="middle" font-weight="500">Equity</text><line x1="1280" y1="62" x2="1680" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="1480" y1="62" x2="1480" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="1376" y="108" text-anchor="middle">Debit</text><text x="1376" y="164" text-anchor="middle">Down</text><text class="ax" x="1584" y="108" text-anchor="middle">Credit</text><text x="1584" y="164" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text></g>
<text x="520" y="40" text-anchor="middle" style="font-size:1.3em">=</text><text x="1160" y="40" text-anchor="middle" style="font-size:1.3em">+</text>
<path d="M1584 190V236M1376 190V212H960V236" style="stroke:var(--quiet);stroke-width:3;fill:none" />
<g><text x="960" y="272" text-anchor="middle" font-weight="500">Expenses, losses</text><line x1="760" y1="298" x2="1160" y2="298" style="stroke:var(--text);stroke-width:4" /><line x1="960" y1="298" x2="960" y2="426" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="856" y="344" text-anchor="middle">Debit</text><text x="856" y="400" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text><text class="ax" x="1064" y="344" text-anchor="middle">Credit</text><text x="1064" y="400" text-anchor="middle">Down</text></g>
<g><text x="1480" y="272" text-anchor="middle" font-weight="500">Revenues, gains</text><line x1="1280" y1="298" x2="1680" y2="298" style="stroke:var(--text);stroke-width:4" /><line x1="1480" y1="298" x2="1480" y2="426" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="1376" y="344" text-anchor="middle">Debit</text><text x="1376" y="400" text-anchor="middle">Down</text><text class="ax" x="1584" y="344" text-anchor="middle">Credit</text><text x="1584" y="400" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text></g>
[phone]
svg w=760 h=690
<g><text x="170" y="36" text-anchor="middle" font-weight="500">Assets</text><line x1="0" y1="62" x2="340" y2="62" style="stroke:var(--text);stroke-width:4" /><line x1="170" y1="62" x2="170" y2="190" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="81" y="108" text-anchor="middle">Debit</text><text x="81" y="164" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text><text class="ax" x="259" y="108" text-anchor="middle">Credit</text><text x="259" y="164" text-anchor="middle">Down</text></g>
<text x="380" y="40" text-anchor="middle" style="font-size:1.3em">=</text>
<g><text x="170" y="286" text-anchor="middle" font-weight="500">Liabilities</text><line x1="0" y1="312" x2="340" y2="312" style="stroke:var(--text);stroke-width:4" /><line x1="170" y1="312" x2="170" y2="440" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="81" y="358" text-anchor="middle">Debit</text><text x="81" y="414" text-anchor="middle">Down</text><text class="ax" x="259" y="358" text-anchor="middle">Credit</text><text x="259" y="414" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text></g>
<g><text x="590" y="286" text-anchor="middle" font-weight="500">Equity</text><line x1="420" y1="312" x2="760" y2="312" style="stroke:var(--text);stroke-width:4" /><line x1="590" y1="312" x2="590" y2="440" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="501" y="358" text-anchor="middle">Debit</text><text x="501" y="414" text-anchor="middle">Down</text><text class="ax" x="679" y="358" text-anchor="middle">Credit</text><text x="679" y="414" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text></g>
<text x="380" y="290" text-anchor="middle" style="font-size:1.3em">+</text>
<path d="M679 440V490M501 440V466H170V490" style="stroke:var(--quiet);stroke-width:3;fill:none" />
<g><text x="170" y="526" text-anchor="middle" font-weight="500">Expenses, losses</text><line x1="0" y1="552" x2="340" y2="552" style="stroke:var(--text);stroke-width:4" /><line x1="170" y1="552" x2="170" y2="680" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="81" y="598" text-anchor="middle">Debit</text><text x="81" y="654" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text><text class="ax" x="259" y="598" text-anchor="middle">Credit</text><text x="259" y="654" text-anchor="middle">Down</text></g>
<g><text x="590" y="526" text-anchor="middle" font-weight="500">Revenues, gains</text><line x1="420" y1="552" x2="760" y2="552" style="stroke:var(--text);stroke-width:4" /><line x1="590" y1="552" x2="590" y2="680" style="stroke:var(--text);stroke-width:4" /><text class="ax" x="501" y="598" text-anchor="middle">Debit</text><text x="501" y="654" text-anchor="middle">Down</text><text class="ax" x="679" y="598" text-anchor="middle">Credit</text><text x="679" y="654" text-anchor="middle" style="fill:var(--green-text);font-weight:500">Up</text></g>
```

:::tip[Remember DEALER]

**D**ividends (and drawings), **E**xpenses, and **A**ssets normally have debit balances. **L**iabilities, **E**quity, and **R**evenues normally have credit balances. Losses behave like expenses, and gains behave like revenues.

:::

The sides also explain your own bank statement. When you deposit \$100, the cash in your account goes up, so your books debit it. Yet the bank says that it *credited* your account. Both are right, because the statement comes from the bank's books, where your \$100 is money that it owes you:

```drawing
id: FIG-FAR-00015
# The same $100, on two sets of books
text: Two sets of books for one deposit of $100. In yours, it is cash you have, an asset, which goes up with a debit. In the bank's, it is money it owes you, a liability, which goes up with a credit.
slide: far/1.1/bank
buckets h=190
- ![wallet] In your books
  - Cash you have: an asset
  - It goes up with __a debit__
- ![bank] In the bank's books
  - Money it owes you: a liability
  - It goes up with __a credit__
```

<RealExample logos="wells-fargo" title="What a bank owes its depositors">

Deposits are the largest thing Wells Fargo owes. They were about \$1.43 trillion of its \$1.97 trillion of liabilities at the end of 2025 ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/72971/000007297126000133/R5.htm)).

</RealExample>

This classification is the foundation for the rest of FAR. Once you know the type of every account in an entry, you know how each one increases and decreases and where it appears in the financial statements. That lets you reason through journal entries instead of memorizing them.

<MultipleChoice id="MCQ-FAR-00887">

Which of the following accounts in Bear Co.'s trial balance is a contra account with a normal debit balance?

- Accumulated depreciation
  > Accumulated depreciation is a contra-asset. It reduces equipment and other assets, which have debit balances, so its own normal balance is a credit.
- [o] Discount on bonds payable
  > The discount is a contra-liability. It reduces bonds payable, which has a credit balance, so its own normal balance is a debit.
- Allowance for credit losses
  > The allowance is a contra-asset. It reduces accounts receivable, which has a debit balance, so its own normal balance is a credit.
- Premium on bonds payable
  > A premium adds to bonds payable rather than reducing it. It is an adjunct account with a credit balance, like the liability it belongs to.

A contra account carries the opposite balance of the account it reduces. Contra-assets, such as accumulated depreciation and the allowance for credit losses, have credit balances. Contra-liabilities, such as a discount on bonds payable, and contra-equity accounts, such as treasury stock, have debit balances.

```drawing
id: FIG-FAR-00997
# A contra account sits on the opposite side
text: A table. An asset, Normal balance: Debit; Its contra account: Credit: accumulated depreciation. A liability, Normal balance: Credit; Its contra account: Debit: discount on bonds payable. Equity, Normal balance: Credit; Its contra account: Debit: treasury stock.
table What it reduces | Normal balance | Its contra account
- An asset | Debit | Credit: accumulated depreciation
- A liability | Credit | __Debit: discount on bonds payable__
- Equity | Credit | Debit: treasury stock
[phone]
table Reduces | Its side | Contra side
- An asset | Debit | Credit
- A liability | Credit | __Debit__
- Equity | Credit | Debit
```

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00888">

Grizzly Inc.'s adjusted trial balance at December 31, Year 2, includes the following accounts, each with its normal balance:

| Account | Balance |
|---|---:|
| Cash | \$25,000 |
| Accounts receivable | 80,000 |
| Allowance for credit losses | 4,000 |
| Inventory | 45,000 |
| Equipment | 150,000 |
| Accumulated depreciation | 60,000 |
| Discount on bonds payable | 7,000 |
| Treasury stock | 12,000 |

What amount should Grizzly report as total assets in its December 31, Year 2, balance sheet?

- [o] \$236,000
  > Cash (\$25,000), receivables net of the allowance (\$76,000), inventory (\$45,000), and equipment net of accumulated depreciation (\$90,000).
- \$243,000
  > This adds the discount on bonds payable because it has a debit balance. The discount is a contra-liability that reduces bonds payable; it is not a resource Grizzly controls.
- \$248,000
  > This adds treasury stock because it has a debit balance. Grizzly's own reacquired shares are a contra-equity account, a reduction of equity, not an asset.
- \$300,000
  > This reports receivables and equipment at their gross amounts. The allowance and accumulated depreciation are contra-assets with credit balances, and they reduce the assets they relate to.

Assets are reported net of their contra-assets: \$25,000 + (\$80,000 - \$4,000) + \$45,000 + (\$150,000 - \$60,000) = \$236,000. A debit balance does not make an account an asset: the discount on bonds payable reduces liabilities, and treasury stock reduces equity.

```drawing
id: FIG-FAR-00998
# Each asset goes in less its own contra account
text: A table. Cash, Balance: $25,000; Net: $25,000. Receivables, Balance: 80,000; Contra: (4,000); Net: 76,000. Inventory, Balance: 45,000; Net: 45,000. Equipment, Balance: 150,000; Contra: (60,000); Net: 90,000. Total assets, Net: $236,000.
table | Balance | Contra | Net
- Cash | $25,000 | | $25,000
- Receivables | 80,000 | (4,000) | 76,000
- Inventory | 45,000 | | 45,000
- Equipment | 150,000 | (60,000) | 90,000
- (total) Total assets | | | $236,000
[phone]
table | Contra | Net
- Cash | | $25,000
- Receivables | (4,000) | 76,000
- Inventory | | 45,000
- Equipment | (60,000) | 90,000
- (total) Total assets | | $236,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00889">

Polar Co.'s adjusted trial balance at December 31, Year 2, includes the following accounts, each with its normal balance:

| Account | Balance |
|---|---:|
| Common stock | \$100,000 |
| Additional paid-in capital | 40,000 |
| Retained earnings | 85,000 |
| Accumulated other comprehensive income | 6,000 |
| Treasury stock | 15,000 |
| Dividends payable | 10,000 |

What amount should Polar report as total stockholders' equity in its December 31, Year 2, balance sheet?

- \$206,000
  > This subtracts dividends payable from equity. The dividends reduced retained earnings when Polar declared them; the \$10,000 still owed is a liability, not a further reduction of equity.
- \$210,000
  > This leaves out accumulated other comprehensive income. AOCI is the equity account where OCI items accumulate, so it is part of equity alongside retained earnings.
- [o] \$216,000
  > \$100,000 + \$40,000 + \$85,000 + \$6,000 of AOCI - \$15,000 of treasury stock.
- \$246,000
  > This adds treasury stock to equity. Treasury stock is a contra-equity account with a debit balance, so it reduces equity.

Equity is the credit-balance equity accounts less the contra-equity accounts: common stock, additional paid-in capital, retained earnings, and accumulated other comprehensive income, less treasury stock, for \$216,000. Dividends payable is an obligation to the stockholders, so it is a current liability.

```drawing
id: FIG-FAR-00999
# Treasury stock comes off, and dividends payable stays out
text: A running total: Common stock, $100,000; paid-in capital, plus $40,000; retained earnings, plus $85,000; AOCI, plus $6,000; treasury stock, minus $15,000; total equity, $216,000.
bridge h=360 $
- (start) Common // stock | 100000
- Paid-in // capital | +40000
- Retained // earnings | +85000
- AOCI | +6000
- Treasury // stock | -15000
- (total) Total // equity | 216000
[phone]
table | Amount
- Common stock | $100,000
- Paid-in capital | 40,000
- Retained earnings | 85,000
- AOCI | 6,000
- Treasury stock | (15,000)
- (total) Total equity | $216,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00890">

Panda Industries manufactures furniture and carries no flood insurance. Which of the following should Panda report as a loss rather than as an expense in its Year 2 income statement?

- Wages earned by its sales staff
  > Paying the sales staff is a cost of Panda's central operations, making and selling furniture, so it is an expense.
- Depreciation on its delivery trucks
  > Panda uses the trucks to deliver the furniture it sells, an ongoing part of its operations, so their depreciation is an expense.
- Cost of the furniture sold to customers
  > Selling furniture is Panda's central business, so the cost of what it sells is an expense, cost of goods sold.
- [o] Inventory destroyed by a flood
  > A flood is incidental to Panda's operations, and the destroyed goods bring in no revenue. The decrease in equity is a loss.

Expenses are the costs of carrying out an entity's central operations; losses are decreases in equity from peripheral or incidental events. Panda did not give up the furniture to earn revenue, so the cost of the inventory the flood destroyed is a loss. The other three are costs of making and selling furniture.

```drawing
id: FIG-FAR-01000
# The flood earned nothing for Panda
text: A table. Given up to earn revenue?, Furniture sold: Yes; Furniture flooded: No. Part of the main business?, Furniture sold: Yes; Furniture flooded: No. Its cost is, Furniture sold: An expense; Furniture flooded: A loss.
table | Furniture sold | Furniture flooded
- Given up to earn revenue? | Yes | No
- Part of the main business? | Yes | No
- (total) Its cost is | An expense | __A loss__
[phone]
table Furniture | Sold | Flooded
- Given up for revenue? | Yes | No
- Main business? | Yes | No
- (total) Its cost is | Expense | __Loss__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00891">

Bear Co.'s unadjusted trial balance at December 31, Year 2, lists the following accounts, each with its normal balance:

| Account | Balance |
|---|---:|
| Cash | \$20,000 |
| Accounts receivable | 50,000 |
| Allowance for credit losses | 2,000 |
| Equipment | 100,000 |
| Accumulated depreciation | 30,000 |
| Accounts payable | 25,000 |
| Common stock | 60,000 |
| Retained earnings | 30,000 |
| Treasury stock | 8,000 |
| Dividends | 4,000 |
| Sales revenue | 200,000 |
| Sales returns and allowances | 6,000 |
| Cost of goods sold | 120,000 |
| Wages expense | 39,000 |

What is the total of the debit column of Bear's trial balance?

- \$339,000
  > This puts treasury stock in the credit column with the other equity accounts. Treasury stock is contra-equity, so its normal balance is a debit.
- \$341,000
  > This puts sales returns and allowances in the credit column with sales revenue. It is a contra-revenue account, so its normal balance is a debit.
- \$343,000
  > This puts dividends in the credit column, perhaps as part of equity. Dividends reduce retained earnings, so they normally have a debit balance.
- [o] \$347,000
  > Cash, accounts receivable, equipment, treasury stock, dividends, sales returns and allowances, cost of goods sold, and wages expense: the accounts with normal debit balances.

The debit column holds assets, expenses, dividends, and the contra accounts that reduce credit-balance accounts: \$20,000 + \$50,000 + \$100,000 + \$8,000 + \$4,000 + \$6,000 + \$120,000 + \$39,000 = \$347,000. The credit column holds the allowance and accumulated depreciation (contra-assets), accounts payable, common stock, retained earnings, and sales revenue, which also total \$347,000.

```drawing
id: FIG-FAR-01001
# Contra accounts sit opposite to what they reduce
text: A T account of Trial balance: debit side, Assets, $170,000; debit side, Expenses, $159,000; debit side, Dividends, $4,000; debit side, Treasury stock, $8,000; debit side, Sales returns, $6,000; credit side, Contra-assets, $32,000; credit side, Accounts payable, $25,000; credit side, Stock and earnings, $90,000; credit side, Sales, $200,000; debit side, Debits, $347,000; credit side, Credits, $347,000.
tacct Trial balance
- left Assets | 170,000
- left Expenses | 159,000
- left Dividends | 4,000
- left __Treasury stock__ | 8,000
- left __Sales returns__ | 6,000
- right __Contra-assets__ | 32,000
- right Accounts payable | 25,000
- right Stock and earnings | 90,000
- right Sales | 200,000
- left (total) Debits | 347,000
- right (total) Credits | 347,000
[phone]
table | Debit | Credit
- Assets | $170,000 |
- __Contra-assets__ | | $32,000
- Liabilities, equity | | 115,000
- __Treasury stock__ | 8,000 |
- Dividends | 4,000 |
- Sales | | 200,000
- __Sales returns__ | 6,000 |
- Expenses | 159,000 |
- (total) Total | $347,000 | $347,000
```

</MultipleChoice>
