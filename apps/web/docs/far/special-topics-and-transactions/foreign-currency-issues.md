---
uid: far-foreign-currency-issues
description: "Foreign currency transactions: receivables and payables, spot rates, and gains and losses, with entries. Free FAR chapter with practice questions."
---

# Foreign Currency Issues

<Picture name="same-bill" />

When a U.S. company sells to a customer in London and agrees to be paid in pounds, the dollar value of its receivable changes every time the exchange rate moves. Accounting Standards Codification (ASC) 830, _Foreign Currency Matters_, says how to record those changes. FAR tests **foreign currency transactions**: recording them at the spot rate, adjusting receivables and payables at the balance sheet date, and computing the transaction gain or loss reported in net income. Two related topics, converting a foreign subsidiary's financial statements into dollars and hedging with forward contracts, are tested in BAR. This chapter covers transactions in full and closes with a short preview of the BAR material.

## What Counts as a Foreign Currency Transaction {/* #what-counts-as-a-foreign-currency-transaction */}

Every entity has a **functional currency**, the currency of the primary economic environment in which it operates. For a U.S. company, that is usually the U.S. dollar (USD). A **foreign currency transaction** is a transaction **denominated** (to be settled) in a currency other than the functional currency, such as a sale invoiced in pounds or a purchase payable in yen. What matters is the currency of settlement, not where the customer is: a sale to a British customer invoiced in dollars is not a foreign currency transaction for a U.S. company, because its receivable is fixed in dollars and the customer bears the exchange risk. The same test applies to borrowing and lending: a loan that must be repaid in euros is a foreign currency transaction for a U.S. company, even if the lender is a U.S. bank.

```drawing
id: FIG-FAR-00298
# Is it a foreign currency transaction? Look at the money
text: Three pictures. A sale to a customer in London who pays in pounds is a foreign currency transaction for a U.S. company. A sale to a customer in London who pays in dollars is not. A loan from a U.S. bank that is repaid in euros is one.
slide: far/14.5/counts/2
cards h=210
- ![london-sweets] A London customer // pays in pounds ;; Yes
- ![cash] A London customer // pays in dollars ;; __=yellow No__
- ![banker] A U.S. bank // is repaid in euros ;; Yes
```

The accounting follows three dates:

1. **Transaction date:** record the transaction at the **spot rate**, the exchange rate on that date.
2. **Balance sheet date:** adjust **monetary items** (cash, receivables, and payables denominated in the foreign currency) to the current spot rate. The change is a **transaction gain or loss** in net income.
3. **Settlement date:** record the cash at the spot rate on that date. Any further change since the last balance sheet date is another transaction gain or loss.

Nonmonetary items, such as inventory, equipment, **prepaid expenses**, and **unearned revenue (customer advances)**, stay at the historical dollar amount recorded at the transaction-date spot rate and are **not remeasured** at subsequent balance-sheet dates. Only monetary items (cash, receivables, and payables to be settled in a fixed number of foreign currency units) are exposed to rate changes. For example, if Bear Co. pays €10,000 in advance for a foreign insurance policy or collects a €10,000 nonrefundable customer advance when the spot rate is \$1.10/€, the resulting \$11,000 prepaid expense or unearned revenue liability stays anchored to the \$1.10 historical rate as it is amortized into expense or recognized as revenue, with no foreign currency gain or loss at year-end.

<MultipleChoice id="MCQ-FAR-00659">

Bear Co.'s functional currency is the U.S. dollar. Which of the following is a foreign currency transaction for Bear?

- A sale to a customer in London, invoiced and collected in U.S. dollars
  > The currency of settlement decides, not the customer's location. A receivable fixed in dollars exposes Bear to no exchange rate changes.
- A purchase from a supplier in Japan, priced and paid in U.S. dollars
  > Bear owes a fixed number of dollars, so the purchase is not denominated in a foreign currency; the supplier bears the exchange risk.
- [o] A loan from a bank in Chicago that Bear must repay in euros
  > The loan is denominated in euros, a currency other than Bear's functional currency, so it is a foreign currency transaction even though the lender is a U.S. bank.
- Translating its Canadian subsidiary's statements into U.S. dollars
  > Restating a foreign subsidiary's statements in dollars for consolidation is translation, a separate topic tested in BAR. It is not a transaction of Bear's.

A foreign currency transaction is one that will be settled in a currency other than the entity's functional currency. The location of the other party does not matter: sales and purchases with foreign companies settled in dollars carry no exchange risk for Bear, while a euro loan from a U.S. bank does. Bear remeasures the loan at each balance sheet date at the current spot rate and reports the change as a transaction gain or loss in net income.

</MultipleChoice>

### Direct and Indirect Quotes {/* #direct-and-indirect-quotes */}

An exchange rate can be quoted two ways. A **direct quote** gives the number of dollars per unit of foreign currency, such as \$1.30/£; this chapter uses direct quotes. An **indirect quote** gives the number of foreign currency units per dollar, such as ¥150/\$. Each is the reciprocal of the other: 150 yen per dollar is the same rate as \$1 ÷ 150 = \$0.006667 per yen.

<Picture name="far/14.5/seesaw" />

The accounting is the same with either quote, but the arithmetic differs. To convert a foreign currency amount to dollars, multiply by a direct quote or divide by an indirect quote. A change in the rate also reads differently. A rising direct quote means the foreign currency has strengthened, because each unit is worth more dollars. A rising indirect quote means it has weakened, because a dollar now buys more of it.

Bear Co. owes a supplier ¥3,000,000, recorded when the rate was 150 yen per dollar, at ¥3,000,000 ÷ 150 = \$20,000. At year-end the rate is 160 yen per dollar. The yen has weakened, so the payable falls to ¥3,000,000 ÷ 160 = \$18,750, and Bear reports a \$1,250 transaction gain.

```drawing
id: FIG-FAR-00299
# The quote goes up, and Bear owes fewer dollars
text: Two bars for the same debt of ¥3,000,000. At 150 yen for a dollar, it is $20,000. At 160 yen for a dollar, it is $18,750, so $1,250 is a gain.
slide: far/14.5/quote/2
stack max=20000 ¥3,000,000 at ¥150 for a dollar
- gray 20000 $20,000
stack max=20000 ¥3,000,000 at ¥160 for a dollar
- gray 18750 $18,750
- (hatch) 1250 $1,250 ;; Gain
```

<MultipleChoice id="MCQ-FAR-00660">

On December 1, Year 1, Kodiak Corp., whose functional currency is the U.S. dollar, bought supplies from a supplier in Mexico for 600,000 pesos, payable in pesos on January 31, Year 2. Kodiak had used half of the supplies by December 31. Kodiak's bank quotes exchange rates in pesos per dollar:

| Date | Pesos per dollar |
|---|---:|
| December 1, Year 1 | 20.0 |
| December 31, Year 1 | 16.0 |
| January 31, Year 2 | 18.0 |

What amount should Kodiak report as the accounts payable to the supplier in its December 31, Year 1, balance sheet?

- \$24,000
  > This moves the payable the wrong way, cutting it by the 20% fall in the quote as if fewer pesos per dollar meant a weaker peso. Fewer pesos per dollar means each peso is worth more dollars.
- \$30,000
  > This leaves the payable at the December 1 rate, 600,000 ÷ 20.0. A payable in pesos is a monetary item, remeasured at each balance sheet date.
- \$33,333
  > This uses the rate on the date Kodiak pays. The payable is measured at the spot rate on the balance sheet date, and later changes belong to Year 2.
- [o] \$37,500
  > With an indirect quote, divide the pesos by the year-end rate: 600,000 ÷ 16.0. The peso has strengthened, so Kodiak needs more dollars to pay.

The rates are indirect quotes, pesos per dollar, so Kodiak divides to convert. It recorded the payable at 600,000 ÷ 20.0 = \$30,000. At December 31, a dollar buys only 16 pesos, so the peso has strengthened, and the payable is remeasured to 600,000 ÷ 16.0 = \$37,500, a \$7,500 transaction loss in Year 1. How much of the supplies Kodiak has used does not affect the payable.

```drawing
id: FIG-FAR-01507
# Fewer pesos to a dollar make the debt cost more dollars
text: Bars to compare. 600,000 pesos at 20 to a dollar: $30,000. 600,000 pesos at 16 to a dollar: $30,000 and $7,500 (loss).
stack max=37500 600,000 pesos at 20 to a dollar
- gray 30000 $30,000
stack max=37500 600,000 pesos at 16 to a dollar
- gray 30000 $30,000
- green 7500 $7,500 ;; Loss
```

</MultipleChoice>

### When the Transaction Is Recorded {/* #when-the-transaction-is-recorded */}

The transaction date is the date on which the transaction is recorded under GAAP, which is not always the date the deal is struck. Placing an order or signing a purchase contract creates only an unrecognized firm commitment. Nothing is recorded, and a change in the rate before the transaction date simply changes the dollar amount eventually recorded (locking that amount in with a forward contract is hedging, covered in BAR). A purchase of goods is recorded when title and control pass to the buyer: for goods shipped FOB shipping point, usually when they are shipped, and for goods shipped FOB destination, when they arrive. The asset and the payable are both measured at the spot rate on that date. From then on, the payable is remeasured and the asset stays at that dollar cost.

<Picture name="bill-balloon" />

Bear Co. orders a machine from a manufacturer in Germany on November 1 for €100,000, when the spot rate is \$1.08/€. The machine is shipped FOB destination and arrives on December 1, when the rate is \$1.10/€, and Bear pays on January 15. Bear records nothing on November 1. On December 1 it records the machine and the payable at €100,000 × \$1.10 = \$110,000. The machine stays at \$110,000 however the euro moves before Bear pays; only the payable changes.

```drawing
id: FIG-FAR-00300
# The order is not recorded, and the arrival is
text: A timeline. On November 1, Bear orders the machine at a rate of $1.08 and records nothing. On December 1, the machine arrives at a rate of $1.10, and Bear records $110,000. On January 15, Bear pays. From December 1 on, the payable moves with the rate.
slide: far/14.5/record
timeline 0..87 pad=20
- 6 w=440 November 1, at $1.08 ;; Orders it: // records nothing
- 36 w=440 December 1, at $1.10 ;; The machine arrives: // records $110,000
- 81 w=260 January 15 ;; Pays
- span green 36..81 Only the payable moves
```

<MultipleChoice id="MCQ-FAR-00661">

On November 10, Year 1, Panda Industries, whose functional currency is the U.S. dollar, ordered inventory for ¥20,000,000, payable in yen on January 14, Year 2. The goods were shipped FOB shipping point on December 5 and arrived on December 15. All of them were on hand at year-end, and their net realizable value exceeded cost. Spot rates were:

| Date | Dollars per yen |
|---|---:|
| November 10, Year 1 | \$0.0068 |
| December 5, Year 1 | 0.0070 |
| December 15, Year 1 | 0.0071 |
| December 31, Year 1 | 0.0073 |
| January 14, Year 2 | 0.0067 |

What amount should Panda report as inventory for these goods at December 31, Year 1?

- \$134,000
  > This uses the rate on the payment date. Payment settles the payable; the inventory's cost was fixed on the transaction date.
- \$136,000
  > This uses the rate on the order date. An order is an unrecognized firm commitment, so nothing is recorded until title and control of the goods pass to Panda.
- [o] \$140,000
  > The goods were shipped FOB shipping point, so Panda records the purchase when they are shipped: ¥20,000,000 × \$0.0070.
- \$142,000
  > This uses the rate on the day the goods arrived, which would be the transaction date for goods shipped FOB destination. Under FOB shipping point, the purchase is recorded at shipment.

The transaction date is the date the purchase is recorded, which for goods shipped FOB shipping point is the shipment date, December 5. Panda records the inventory and the payable at ¥20,000,000 × \$0.0070 = \$140,000. The inventory is nonmonetary, so it stays at \$140,000. Only the payable is remeasured at December 31, to ¥20,000,000 × \$0.0073 = \$146,000, a \$6,000 transaction loss in Year 1.

```drawing
id: FIG-FAR-01508
# Panda's goods from the day they are shipped
text: A timeline. November 10: Orders: records nothing. December 5, at $0.0070: Shipped: records $140,000. December 15: Arrives: no change. December 31: Inventory: $140,000, payable: $146,000.
timeline 0..51 pad=90
- 0 w=340 November 10 ;; Orders: // records nothing
- 25 w=380 December 5, at $0.0070 ;; Shipped: // records $140,000
- 35 ^ w=360 December 15 ;; Arrives: no change
- 51 w=380 December 31 ;; Inventory: $140,000, // payable: $146,000
```

</MultipleChoice>

---

## A Foreign Currency Receivable {/* #a-foreign-currency-receivable */}

### Transaction Date {/* #transaction-date */}

On November 1, Bear Co. sells merchandise to a customer in the United Kingdom for £100,000 when the spot rate is \$1.30/£:

$$
\text{Receivable} = £100{,}000 \times \$1.30 = \$130{,}000
$$

```journal
Nov 1
Dr. Accounts receivable[a]    130,000
    Cr. Sales revenue[r]              130,000
```

The sale is recorded once, at \$130,000. Later rate changes affect the receivable, never the revenue.

<MultipleChoice id="MCQ-FAR-00662">

On October 15, Year 1, Polar Co., whose functional currency is the U.S. dollar, sold goods to a customer in Mexico for 2,000,000 pesos, payable in pesos on January 15, Year 2. Exchange rates were:

| Rate | Dollars per peso |
|---|---:|
| Spot rate, October 15, Year 1 | \$0.050 |
| Forward rate on October 15, Year 1, for delivery on January 15, Year 2 | 0.051 |
| Spot rate, December 31, Year 1 | 0.055 |
| Spot rate, January 15, Year 2 | 0.052 |

What amount should Polar report as sales revenue from this sale in its Year 1 income statement?

- [o] \$100,000
  > The sale is recorded at the spot rate on the transaction date, 2,000,000 × \$0.050, and later rate changes never change it.
- \$102,000
  > This uses the forward rate. A foreign currency sale is recorded at the spot rate on the transaction date; the forward rate matters only for a forward contract, which Polar does not have.
- \$104,000
  > This uses the rate on the date Polar collects. Revenue is measured when the sale is made; the change from then to settlement is a transaction gain or loss.
- \$110,000
  > This uses the year-end spot rate. At December 31, Polar adjusts the receivable, not the revenue, and the \$10,000 increase is a transaction gain.

Polar records the sale and the receivable at the spot rate on October 15: 2,000,000 × \$0.050 = \$100,000. At December 31, the receivable is remeasured to 2,000,000 × \$0.055 = \$110,000, and the \$10,000 increase is a foreign currency transaction gain in Year 1 net income, separate from revenue. Sales revenue stays at \$100,000.

```drawing
id: FIG-FAR-01509
# The rate after the sale never reaches revenue
text: A bar. The receivable on December 31: $110,000: $100,000 (sales revenue, at the October 15 rate) and $10,000 (gain).
stack max=110000 The receivable on December 31: $110,000
- green 100000 $100,000 ;; Sales revenue, at the October 15 rate
- gray 10000 $10,000 ;; Gain
```

</MultipleChoice>

### Balance Sheet Date {/* #balance-sheet-date */}

On December 31, the spot rate is \$1.35/£. The pound has **strengthened**, so the receivable is worth more dollars:

$$
\text{Foreign currency gain} = £100{,}000 \times (\$1.35 - \$1.30) = \$5{,}000
$$

```journal
Dec 31
Dr. Accounts receivable[a]      5,000
    Cr. Foreign currency gain[g]        5,000
```

<MultipleChoice id="MCQ-FAR-00663">

On November 20, Year 1, Kodiak Corp., whose functional currency is the U.S. dollar, sold equipment parts to a customer in Switzerland for 400,000 Swiss francs, to be collected in francs on February 15, Year 2. Kodiak issues its Year 1 financial statements on March 10, Year 2. Exchange rates were:

| Rate | Dollars per franc |
|---|---:|
| Spot rate, November 20, Year 1 | \$1.10 |
| Spot rate, December 31, Year 1 | 1.15 |
| Forward rate on December 31, Year 1, for delivery on February 15, Year 2 | 1.16 |
| Spot rate, February 15, Year 2 | 1.12 |

What amount should Kodiak report as the accounts receivable from this sale in its December 31, Year 1, balance sheet?

- \$440,000
  > This leaves the receivable at the rate on the date of the sale. A receivable denominated in a foreign currency is a monetary item, remeasured at each balance sheet date.
- \$448,000
  > This uses the rate on the date Kodiak collected, which was known before the statements were issued. The receivable is measured at the spot rate on the balance sheet date, and later changes belong to Year 2.
- [o] \$460,000
  > The receivable is remeasured to the December 31 spot rate: 400,000 × \$1.15, a \$20,000 transaction gain for Year 1.
- \$464,000
  > This uses the forward rate. Monetary items are remeasured at the current spot rate, not at a rate for future delivery.

Kodiak recorded the sale and receivable at 400,000 × \$1.10 = \$440,000. At December 31, Year 1, it remeasures the receivable at the spot rate, 400,000 × \$1.15 = \$460,000, and reports a \$20,000 foreign currency transaction gain in Year 1. The franc's later fall to \$1.12 is a \$12,000 loss in Year 2, when it occurred, even though Kodiak knew of it before issuing its statements.

```drawing
id: FIG-FAR-01510
# February's loss is known in time, but it is not Year 1's
text: A timeline. November 20: $440,000. December 31: $460,000. February 15: Collects $448,000. March 10: Statements issued. A period: Year 1: $20,000 gain. A period: Year 2: $12,000 loss.
timeline 0..110 pad=90
- 0 w=300 November 20 ;; $440,000
- 41 w=300 December 31 ;; __$460,000__
- 87 w=300 February 15 ;; Collects $448,000
- 110 ^ w=340 March 10 ;; Statements issued
- span green 0..41 Year 1: $20,000 gain
- span gray 41..87 Year 2: $12,000 loss
```

</MultipleChoice>

### Settlement Date {/* #settlement-date */}

On February 1, Bear Co. collects the £100,000 when the spot rate is \$1.28/£. The receivable was carried at \$135,000, and the cash received is only \$128,000:

$$
\text{Foreign currency loss} = £100{,}000 \times (\$1.35 - \$1.28) = \$7{,}000
$$

```journal
Feb 1
Dr. Cash[a]                   128,000
Dr. Foreign currency loss[lo]   7,000
    Cr. Accounts receivable[a]        135,000
```

Over the life of the transaction, Bear Co. recognized a \$5,000 gain in the first year and a \$7,000 loss in the second, a net loss of \$2,000. That equals the difference between the \$130,000 recorded at the sale and the \$128,000 actually collected.

```drawing
id: FIG-FAR-00301
# Each year has its own part of the change
text: A line chart of the £100,000 receivable in dollars. It is $130,000 on November 1, at $1.30 for a pound. It rises to $135,000 on December 31, at $1.35, a gain of $5,000 for the first year. It falls to $128,000 on February 1, at $1.28, a loss of $7,000 for the second year.
slide: far/14.5/settle/2
chart h=600 x=0..100 y=120000..140000:5000 $ xt="5 November 1, 60 December 31, 92 February 1"
- line green 5,130000 60,135000 at=18,137500 ;; Year 1: $5,000 gain
- line dark 60,135000 92,128000 at=78,137500 ;; Year 2: $7,000 loss
- dot dark 5,130000 at=5,128100 ;; At $1.30: $130,000
- dot dark 60,135000 at=46,131300 ;; At $1.35: $135,000
- dot dark 92,128000 at=76,126300 ;; At $1.28: $128,000
[phone]
chart h=560 x=0..100 y=120000..140000:5000 $ xt="5 Nov 1, 58 Dec 31, 92 Feb 1"
- line green 5,130000 60,135000 at=3,138500 ;; $5,000 gain
- line dark 60,135000 92,128000 at=58,138500 ;; $7,000 loss
- dot dark 5,130000 at=5,127600 ;; $130,000
- dot dark 60,135000 at=36,131500 ;; $135,000
- dot dark 92,128000 at=65,126200 ;; $128,000
```

<MultipleChoice id="MCQ-FAR-00664">

On November 1, Year 1, Bear Co., whose functional currency is the U.S. dollar, sold goods for £200,000, payable in pounds. Bear collected £80,000 on December 1, Year 1, and the rest on February 1, Year 2. Spot rates for the pound were:

| Date | Dollars per pound |
|---|---:|
| November 1, Year 1 | \$1.25 |
| December 1, Year 1 | 1.28 |
| December 31, Year 1 | 1.31 |

At December 31, Year 1, the forward rate for February 1, Year 2, was \$1.34. What amount should Bear report as a foreign currency transaction gain for Year 1?

- \$7,200
  > This remeasures only the £120,000 still owed at year-end and leaves out the \$2,400 gain on the £80,000 collected December 1, when the pound had risen to \$1.28.
- [o] \$9,600
  > The £80,000 collected December 1 brought a \$2,400 gain (£80,000 × \$0.03), and remeasuring the £120,000 still owed at \$1.31 adds \$7,200 (£120,000 × \$0.06).
- \$12,000
  > This remeasures the whole £200,000 at the year-end rate, as if nothing had been collected. The £80,000 collected December 1 was settled at \$1.28.
- \$13,200
  > This remeasures the year-end balance at the forward rate: £120,000 × (\$1.34 - \$1.25) = \$10,800, plus the \$2,400 on the December 1 collection. A foreign currency receivable is adjusted to the spot rate at the balance sheet date.

The sale is recorded once, at £200,000 × \$1.25 = \$250,000, and later rate changes affect only the receivable. The December 1 collection realized a gain of £80,000 × (\$1.28 - \$1.25) = \$2,400. At December 31, the £120,000 still owed is remeasured to the spot rate, a gain of £120,000 × (\$1.31 - \$1.25) = \$7,200. Bear reports \$9,600 of transaction gains in Year 1 net income; any change between December 31 and February 1 belongs to Year 2.

```drawing
id: FIG-FAR-01511
# Each part of the sale gains until its own last day
text: A table. Collected December 1, Pounds: £80,000; Gain on each: $0.03; Gain: $2,400. Still owed December 31, Pounds: 120,000; Gain on each: 0.06; Gain: 7,200. Total, Pounds: £200,000; Gain: $9,600.
table Part of the sale | Pounds | Gain on each | Gain
- Collected December 1 | £80,000 | $0.03 | $2,400
- Still owed December 31 | 120,000 | 0.06 | 7,200
- (total) Total | £200,000 | | $9,600
[phone]
table | Pounds | Each | Gain
- Collected | £80,000 | $0.03 | $2,400
- Still owed | 120,000 | 0.06 | 7,200
- (total) Total | £200,000 | | $9,600
```

</MultipleChoice>

---

## A Foreign Currency Payable {/* #a-foreign-currency-payable */}

A payable works the same way, but the direction of the gain or loss reverses. On December 1, Bear Co. buys inventory from a supplier in Japan for ¥10,000,000, payable in 60 days, when the spot rate is \$0.0070/¥:

```journal
Dec 1
Dr. Inventory[a] 70,000
    Cr. Accounts payable[l] 70,000
```

On December 31, the spot rate is \$0.0072/¥. The yen has strengthened, so Bear Co. now needs more dollars to pay the same yen debt. The payable rises to \$72,000, a \$2,000 loss:

```journal
Dec 31
Dr. Foreign currency loss[lo] 2,000
    Cr. Accounts payable[l] 2,000
```

On January 30, Bear Co. pays when the spot rate is \$0.0069/¥. The payment costs \$69,000, so Bear Co. recognizes a \$3,000 gain:

```journal
Jan 30
Dr. Accounts payable[l] 72,000
    Cr. Cash[a] 69,000
    Cr. Foreign currency gain[g] 3,000
```

The inventory stays at its original \$70,000 cost throughout.

```drawing
id: FIG-FAR-00302
# The payable moves, and the inventory does not
text: A line chart. The payable of ¥10,000,000 is $70,000 on December 1, $72,000 on December 31, a loss of $2,000, and $69,000 on January 30, a gain of $3,000. The inventory stays at $70,000 the whole time.
slide: far/14.5/yearend
chart h=600 x=0..66 y=67000..74000:1000 $ xt="4 December 1, 34 December 31, 62 January 30"
- line gray 4,70000 62,70000 at=12,68600 ;; Inventory: $70,000
- line dark 4,70000 34,72000 at=11,72800 ;; Payable: $2,000 loss
- line green 34,72000 62,69000 at=48,72800 ;; Payable: $3,000 gain
[phone]
chart h=560 x=0..66 y=67000..75000:2000 $ xt="4 Dec 1, 34 Dec 31, 62 Jan 30"
- line gray 4,70000 62,70000 at=2,68600 ;; Inventory
- line dark 4,70000 34,72000 at=2,73600 ;; $2,000 loss
- line green 34,72000 62,69000 at=38,73600 ;; $3,000 gain
```

<MultipleChoice id="MCQ-FAR-00665">

On December 10, Year 1, Panda Industries, whose functional currency is the U.S. dollar, bought inventory for £300,000, payable in pounds in February, Year 2. The spot rate per pound was \$1.25 on December 10 and \$1.29 on December 31, when Panda still held all of the inventory, whose net realizable value exceeded cost. What amounts should Panda report for the inventory and for the accounts payable, respectively, at December 31, Year 1?

- \$375,000; \$375,000
  > The inventory is right, but the payable is a monetary item denominated in pounds, so it is remeasured to the year-end spot rate.
- [o] \$375,000; \$387,000
  > The inventory stays at its historical cost of £300,000 × \$1.25, and the payable is remeasured to £300,000 × \$1.29.
- \$387,000; \$375,000
  > This remeasures the wrong item. The inventory is nonmonetary and stays at its historical dollar cost; the payable is the item exposed to the exchange rate.
- \$387,000; \$387,000
  > The payable is right, but the inventory is a nonmonetary item. It stays at the dollar cost recorded on the date of purchase.

Panda recorded the inventory and the payable at £300,000 × \$1.25 = \$375,000. At December 31, only the payable is remeasured: the pound has strengthened, so Panda needs £300,000 × \$1.29 = \$387,000 to settle it, and it recognizes a \$12,000 loss:

```journal
Dec 31, Year 1
Dr. Foreign currency loss[lo] 12,000
    Cr. Accounts payable[l] 12,000
```

The inventory stays at \$375,000, its historical cost, which is below its net realizable value.

</MultipleChoice>

### Foreign Currency Loans {/* #foreign-currency-loans */}

<Picture name="coins" />

Borrowing in a foreign currency works like a purchase on account, with interest added. The loan principal is a monetary item, so it is remeasured at the spot rate at each balance sheet date, and the change is a transaction gain or loss. Interest expense is measured at the exchange rates in effect as the interest accrues; in practice, an average rate for the period is used as an approximation. Interest that has accrued but not been paid is a payable in the foreign currency, so it too is remeasured at the year-end spot rate, and the difference between that amount and the expense recorded is a further transaction gain or loss. A lender holding a loan receivable in a foreign currency follows the same steps, with interest income in place of interest expense.

On October 1, Bear Co. borrows €1,000,000 at 6% from a bank in Frankfurt, with principal and interest due in one year. The spot rate is \$1.10/€ on October 1 and \$1.16/€ on December 31, and the average rate for the quarter is \$1.12/€. Interest for three months is €1,000,000 × 6% × 3/12 = €15,000. Bear records it at the average rate and remeasures the interest payable to the year-end rate:

```journal
Dec 31
Dr. Interest expense[x] 16,800
Dr. Foreign currency loss[lo] 600
    Cr. Interest payable[l] 17,400
```

The principal is remeasured from \$1,100,000 to \$1,160,000:

```journal
Dec 31
Dr. Foreign currency loss[lo] 60,000
    Cr. Notes payable[l] 60,000
```

Bear reports interest expense of \$16,800 and a transaction loss of \$60,600 for the year.

```drawing
id: FIG-FAR-00303
# Three rates in one loan
text: A timeline from October 1 to December 31. On October 1, a euro is $1.10, and Bear owes $1,100,000. Interest expense builds up over the three months at the average rate of $1.12. On December 31, a euro is $1.16, and Bear owes $1,160,000 and $17,400 of interest.
slide: far/14.5/loan/3
timeline 0..60 pad=60
- 6 w=440 October 1, at $1.10 ;; Owes $1,100,000
- span green 6..52 Interest expense: the average rate, $1.12
- 52 w=440 December 31, at $1.16 ;; Owes $1,160,000 // and $17,400 of interest
```

<RealExample logos="netflix" title="Euro notes whose dollar amount moves">

<Picture name="movie-night" />

Netflix borrowed like this too: €1.3 billion of notes due in May 2027. The euros never change, but the same notes were about \$1.39 billion at the end of 2022 and \$1.43 billion at the end of 2023. On all of its euro notes together, Netflix had a remeasurement [gain of \$353 million in 2022](https://www.sec.gov/Archives/edgar/data/1065280/000106528023000035/R14.htm), when the euro weakened, and a [loss of \$176 million in 2023](https://www.sec.gov/Archives/edgar/data/1065280/000106528024000030/R15.htm), when it strengthened. Both went to net income years before the 2027 notes were due.

</RealExample>

<MultipleChoice id="MCQ-FAR-00666">

On October 1, Year 1, Grizzly Inc., whose functional currency is the U.S. dollar, borrowed 2,000,000 Swiss francs from a Swiss bank at 4% interest. Principal and interest are due on September 30, Year 2. Grizzly's borrowing rate on dollar loans is 6%. Exchange rates were:

| Rate | Dollars per franc |
|---|---:|
| Spot rate, October 1, Year 1 | \$1.10 |
| Average rate, October 1 to December 31, Year 1 | 1.12 |
| Spot rate, December 31, Year 1 | 1.14 |

What total foreign currency transaction loss should Grizzly report on the loan and its accrued interest in its Year 1 income statement?

- \$40,000
  > This remeasures the loan and the accrued interest at the average rate. The average rate measures interest expense; the loan and the interest payable are remeasured at the year-end spot rate.
- \$80,000
  > This remeasures the principal but not the accrued interest. The interest payable is also denominated in francs, so it is remeasured at the year-end rate.
- [o] \$80,400
  > The principal rises by 2,000,000 × (\$1.14 - \$1.10) = \$80,000, and the 20,000 francs of accrued interest, recorded at \$1.12, rise by \$400 at \$1.14.
- \$80,800
  > This records interest expense at the October 1 rate. Interest expense is measured at the rates in effect as it accrues, approximated by the average rate, so only the change from \$1.12 to \$1.14 is a loss on the interest.

The principal is remeasured from \$2,200,000 to \$2,280,000, an \$80,000 loss. Interest for three months is 2,000,000 × 4% × 3/12 = 20,000 francs, recorded as interest expense at the average rate, 20,000 × \$1.12 = \$22,400. At year-end the interest payable is remeasured to 20,000 × \$1.14 = \$22,800, a \$400 loss. The total transaction loss is \$80,400. Grizzly's borrowing rate on dollar loans plays no part.

```drawing
id: FIG-FAR-01512
# Both the loan and its interest cost more by year-end
text: A table. Recorded at, Loan: $2,200,000; Interest: $22,400. On December 31, at $1.14, Loan: 2,280,000; Interest: 22,800. Loss, Loan: $80,000; Interest: $400. The loan is recorded at the October 1 rate, and the interest at the average rate.
table | Loan | Interest
- Recorded at | $2,200,000 | $22,400
- On December 31, at $1.14 | 2,280,000 | 22,800
- (total) Loss | $80,000 | $400
small The loan is recorded at the October 1 rate, and the interest at the average rate.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00667">

On July 1, Year 1, Panda Industries, whose functional currency is the U.S. dollar, borrowed 500,000,000 yen from a Japanese bank. The loan bears interest at 2% a year, payable each June 30, and the principal is due in five years. Exchange rates were:

| Rate | Dollars per yen |
|---|---:|
| Spot rate, July 1, Year 1 | \$0.0066 |
| Average rate, July 1 to December 31, Year 1 | 0.0068 |
| Spot rate, December 31, Year 1 | 0.0070 |

What amount should Panda report as interest expense on the loan in its Year 1 income statement?

- \$33,000
  > This uses the rate on the date Panda borrowed. Interest expense is measured at the rates in effect as it accrues over the six months, approximated by the average rate.
- [o] \$34,000
  > Six months of interest, 500,000,000 × 2% × 6/12 = 5,000,000 yen, measured at the average rate for the period: 5,000,000 × \$0.0068.
- \$35,000
  > This uses the year-end spot rate. That rate remeasures the accrued interest payable to \$35,000, but the \$1,000 difference is a transaction loss, not interest expense.
- \$68,000
  > This accrues a full year's interest. Panda borrowed on July 1, so only six months of interest belong to Year 1.

Panda accrues six months of interest, 5,000,000 yen, and measures the expense at the average rate for the period: 5,000,000 × \$0.0068 = \$34,000. At December 31, the interest payable is remeasured to 5,000,000 × \$0.0070 = \$35,000, and the \$1,000 increase is a transaction loss. The principal is remeasured too, from \$3,300,000 to \$3,500,000, a \$200,000 transaction loss, but none of that is interest expense.

</MultipleChoice>

---

## Summary of Exchange Rate Effects {/* #summary-of-exchange-rate-effects */}

| Situation | Foreign Currency Strengthens | Foreign Currency Weakens |
| --------- | ---------------------------- | ------------------------ |
| **Receivable in foreign currency** | Gain | Loss |
| **Payable in foreign currency** | Loss | Gain |

The logic is simple once you ask how many dollars the company will receive or pay. A stronger foreign currency means more dollars: good news for the holder of a receivable, bad news for the debtor on a payable.

:::tip[Exam Tip]

Foreign currency **transaction** gains and losses are reported in **net income**, typically in other income and expense. They are not part of other comprehensive income. Exam questions often ask for the gain or loss in one particular year, so measure it from the rate at the **later** of the transaction date and the last balance sheet date.

:::

<MultipleChoice id="MCQ-FAR-00668">

On November 15, Year 1, Bear Co., whose functional currency is the U.S. dollar, bought equipment from a supplier in Germany for €200,000, payable on February 15, Year 2. Bear depreciates the equipment straight-line over 10 years. The spot rates for the euro were:

| Date | Dollars per euro |
|---|---:|
| November 15, Year 1 | \$1.10 |
| December 31, Year 1 | 1.14 |
| February 15, Year 2 | 1.08 |

Bear paid the supplier on February 15, Year 2. What amount should Bear report as a foreign currency transaction gain or loss in its Year 2 income statement?

- \$4,000 gain
  > This compares the payment with the \$220,000 recorded on November 15, which is the net effect over the payable's whole life. Bear already remeasured the payable to \$228,000 at December 31, Year 1, so the Year 2 effect is measured from that amount.
- \$8,000 loss
  > This is the Year 1 effect: the euro strengthened from \$1.10 to \$1.14 by year-end, so the payable rose by \$8,000 and Bear reported a loss in Year 1. The question asks about Year 2.
- \$12,000 loss
  > This gets the direction backward. The euro weakened during Year 2, so Bear needed fewer dollars to settle its euro debt. A weaker foreign currency means a gain on a payable and a loss only on a receivable.
- [o] \$12,000 gain
  > Bear carried the payable at \$228,000 (€200,000 × \$1.14) at December 31, Year 1, and settled it for \$216,000 (€200,000 × \$1.08), a \$12,000 gain.

The equipment is a nonmonetary item: it is recorded once, at \$220,000 (€200,000 × \$1.10), and stays at that cost, and its depreciation does not affect the answer. Only the payable is exposed to rate changes. At December 31, Year 1, Bear remeasures it to \$228,000 and reports an \$8,000 loss in Year 1. In Year 2, the gain runs from the last balance sheet rate to the settlement rate: €200,000 × (\$1.14 - \$1.08) = \$12,000, reported in net income.

```journal
Feb 15, Year 2
Dr. Accounts payable[l] 228,000
    Cr. Cash[a] 216,000
    Cr. Foreign currency gain[g] 12,000
```

</MultipleChoice>

---

## Looking Ahead to BAR: Hedging and Translation {/* #looking-ahead-to-bar-hedging-and-translation */}

**Forward contracts.** A company can lock in a future exchange rate with a **forward contract** to buy or sell foreign currency. The contract is a derivative, recorded on the balance sheet at fair value, and its gains and losses largely offset the transaction gains and losses on the hedged receivable or payable. Hedge accounting is covered in the BAR [Derivatives and Hedge Accounting](../../bar/technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting.md) chapter.

**Foreign subsidiaries.** A U.S. parent with a foreign subsidiary must restate the subsidiary's financial statements in dollars before consolidating them. The method depends on the subsidiary's functional currency:

| Subsidiary's Functional Currency | Method | Where the Adjustment Goes |
|---|---|---|
| Its local (foreign) currency | **Translation** (current rate method) | Other comprehensive income, as the cumulative translation adjustment (CTA) |
| The U.S. dollar | **Remeasurement** (temporal method) | Net income |

A subsidiary in a highly inflationary economy (cumulative inflation of about 100% or more over three years) is remeasured as if its functional currency were the dollar. Both methods are worked through in the BAR chapters [Foreign Currency Translation](../../bar/technical-accounting-combinations-and-reporting/foreign-currency-translation.md) and [Foreign Currency Remeasurement and Consolidation](../../bar/technical-accounting-combinations-and-reporting/foreign-currency-remeasurement-and-consolidation.md).

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00669">

At December 31, Year 2, Bear Co., whose functional currency is the U.S. dollar, has the following balances from transactions on December 1, Year 2:

| Item | Amount | Spot rate, December 1, Year 2 | Spot rate, December 31, Year 2 |
|---|---:|---:|---:|
| Receivable from a customer in London, in pounds | £100,000 | \$1.30 | \$1.27 |
| Payable to a U.S. distributor of Japanese goods, in yen | ¥8,000,000 | 0.0070 | 0.0075 |

Bear also owes \$50,000 to a supplier in Paris for goods bought on December 1, invoiced and payable in U.S. dollars; the euro strengthened against the dollar during December. What net foreign currency transaction gain or loss should Bear report on these items in its Year 2 income statement?

- \$1,000 gain
  > This treats the rise in the yen as a gain on the payable. A stronger foreign currency means Bear needs more dollars to pay, so the payable brings a \$4,000 loss.
- \$1,000 loss
  > This treats the fall in the pound as a gain on the receivable. A weaker foreign currency means the receivable will bring in fewer dollars, a \$3,000 loss.
- \$3,000 loss
  > This leaves out the yen payable because the distributor is in the United States. The currency of settlement decides, not the other party's location, so the yen payable is a foreign currency item.
- [o] \$7,000 loss
  > The receivable falls by £100,000 × \$0.03 = \$3,000, and the yen payable rises by ¥8,000,000 × \$0.0005 = \$4,000, both losses.

A foreign currency transaction is one settled in a currency other than the functional currency, wherever the other party is. The pound receivable and the yen payable qualify; the Paris payable is fixed in dollars, so the euro's rise does not affect it. The pound weakened, so the receivable lost £100,000 × (\$1.30 - \$1.27) = \$3,000. The yen strengthened, so the payable rose by ¥8,000,000 × (\$0.0075 - \$0.0070) = \$4,000, also a loss. The net is a \$7,000 loss in Year 2 net income.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00670">

On December 1, Year 2, when the euro was worth \$1.08, Polar Co., whose functional currency is the U.S. dollar, recorded the following euro items. It still had all of them at December 31, Year 2:

| Item | Euros |
|---|---:|
| Cash in a euro bank account | €200,000 |
| Inventory bought and paid for in euros | 50,000 |
| Accounts payable to a supplier in Germany, due February 1, Year 3 | 150,000 |

On December 31, Year 2, the euro was worth \$1.12, and the inventory's net realizable value was well above its cost. What net foreign currency transaction gain or loss should Polar report on these items in its Year 2 income statement?

- [o] \$2,000 gain
  > The euro cash gains €200,000 × \$0.04 = \$8,000, and the payable rises by €150,000 × \$0.04 = \$6,000, a loss, for a net gain of \$2,000.
- \$4,000 gain
  > This also remeasures the inventory, adding a \$2,000 gain. Inventory is a nonmonetary item and stays at its historical dollar cost.
- \$6,000 loss
  > This leaves the euro cash at its December 1 amount. Cash held in a foreign currency is a monetary item, remeasured at the balance sheet date like a receivable.
- \$14,000 gain
  > This treats the payable's increase as a gain. The euro strengthened, so Polar needs more dollars to pay its euro debt, a loss.

Monetary items, which are cash, receivables, and payables denominated in a foreign currency, are remeasured at the year-end spot rate; nonmonetary items such as inventory are not. The euro rose \$0.04, so the euro cash brings an \$8,000 gain and the euro payable a \$6,000 loss, a net transaction gain of \$2,000 in Year 2 net income. The inventory stays at €50,000 × \$1.08 = \$54,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00671">

On April 1, Year 2, Grizzly Inc., whose functional currency is the U.S. dollar, bought equipment for €400,000, which it paid on May 1, Year 2. Grizzly depreciates the equipment straight-line over 10 years from April 1 with no salvage value. Spot rates for the euro were:

| Date | Dollars per euro |
|---|---:|
| April 1, Year 2 | \$1.10 |
| May 1, Year 2 | 1.12 |
| December 31, Year 2 | 1.15 |

What amount should Grizzly report as the carrying amount of the equipment in its December 31, Year 2, balance sheet?

- \$396,000
  > This takes a full year of depreciation. The equipment was bought on April 1, so Year 2 has nine months: \$44,000 × 9/12 = \$33,000.
- [o] \$407,000
  > The equipment costs €400,000 × \$1.10 = \$440,000, and nine months of depreciation is \$440,000 ÷ 10 × 9/12 = \$33,000.
- \$414,400
  > This records the equipment at the rate on the payment date, \$448,000. The equipment is recorded at the rate on the transaction date; the extra \$8,000 paid is a transaction loss.
- \$425,500
  > This remeasures the equipment to the year-end rate, \$460,000. Equipment is a nonmonetary item and stays at its historical dollar cost.

Grizzly records the equipment and the payable at the transaction date rate: €400,000 × \$1.10 = \$440,000. When it pays on May 1, the payable has risen to \$448,000, and the \$8,000 difference is a transaction loss in net income, not part of the equipment's cost. The equipment is nonmonetary, so depreciation is based on \$440,000: \$44,000 a year, or \$33,000 for nine months. The carrying amount is \$440,000 - \$33,000 = \$407,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00672">

Throughout Year 2, Bear Co., whose functional currency is the U.S. dollar, had a receivable from a customer and a payable to a supplier, both denominated in euros. The euro weakened against the dollar during the year. What effect did the change in the exchange rate have on the receivable and on the payable, respectively?

- [o] Loss; gain
  > A weaker euro means the receivable will bring in fewer dollars, a loss, and Bear needs fewer dollars to pay the payable, a gain.
- Loss; loss
  > The receivable is right, but a weaker euro means Bear needs fewer dollars to settle its euro payable, which is a gain.
- Gain; gain
  > The payable is right, but a weaker euro means the euro receivable will be worth fewer dollars when collected, which is a loss.
- Gain; loss
  > This reverses both effects. These are the results when the foreign currency strengthens.

Ask how many dollars Bear will receive or pay. When the euro weakens, each euro is worth fewer dollars: the receivable will bring in fewer dollars (a loss), and the payable will take fewer dollars to settle (a gain). Both are transaction gains and losses reported in net income.

```drawing
id: FIG-FAR-01513
# The same move helps one balance and hurts the other
text: A table. Receivable in euros, Weakens: Loss; Strengthens: Gain. Payable in euros, Weakens: Gain; Strengthens: Loss.
table The euro | Weakens | Strengthens
- Receivable in euros | __Loss__ | Gain
- Payable in euros | __Gain__ | Loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00673">

During Year 2, Bear Co., whose functional currency is the U.S. dollar, recognized a \$40,000 increase in the dollar amount of a receivable denominated in pounds. Bear's Canadian subsidiary, whose functional currency is the Canadian dollar, produced a \$25,000 negative adjustment when its financial statements were translated into U.S. dollars for consolidation. What net amount, if any, of foreign currency gain or loss should Bear report in its Year 2 consolidated net income from these two items?

- \$0
  > This reports both items in other comprehensive income. Only the translation adjustment goes there; a transaction gain on a receivable is reported in net income.
- \$15,000 gain
  > This nets the translation adjustment against the transaction gain in net income. The translation adjustment goes to other comprehensive income, as part of the cumulative translation adjustment.
- \$25,000 loss
  > This swaps the two items, reporting the translation adjustment in net income and the transaction gain in other comprehensive income.
- [o] \$40,000 gain
  > The gain on the pound receivable is a foreign currency transaction gain, reported in net income; the translation adjustment stays out of net income.

Foreign currency transaction gains and losses, such as the \$40,000 gain on the pound receivable, are reported in net income. Translating a subsidiary whose functional currency is its local currency produces a translation adjustment, which goes to other comprehensive income as part of the cumulative translation adjustment. Consolidated net income therefore includes only the \$40,000 gain; the \$25,000 translation adjustment is reported in other comprehensive income.

```drawing
id: FIG-FAR-01514
# One balance in net income, one subsidiary outside it
text: A table. What changes, Pound receivable: One balance; Canadian subsidiary: A whole set of statements. Year 2, Pound receivable: $40,000 gain; Canadian subsidiary: ($25,000). Reported in, Pound receivable: Net income; Canadian subsidiary: Other comprehensive income.
table | Pound receivable | Canadian subsidiary
- What changes | One balance | A whole set of statements
- Year 2 | $40,000 gain | ($25,000)
- (total) Reported in | __Net income__ | Other comprehensive income
```

</MultipleChoice>
