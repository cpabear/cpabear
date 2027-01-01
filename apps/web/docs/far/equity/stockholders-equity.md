---
uid: far-stockholders-equity
description: "Common and preferred stock, treasury stock, dividends, splits, retained earnings, and book value per share. Free FAR chapter with practice questions."
---

# Stockholders' Equity

<Picture name="shareholders" />

**Stockholders' equity** is the residual interest in a corporation's assets after deducting its liabilities: the owners' claim on the company's net assets. Unlike assets and liabilities, equity is not measured directly. Its balance is the cumulative result of transactions with owners (issuing stock, buying it back, paying dividends) and of the company's earnings. FAR tests those owner transactions in journal entry form, especially stock issuances, treasury stock, stock dividends, and stock splits. This chapter starts with the components of equity, then works through common and preferred stock, treasury stock, distributions to shareholders, retained earnings, and book value per share, and closes with a short note on noncontrolling interest.

## Components of Equity {/* #components-of-equity */}

The balance sheet reports equity in five major components:

$$\text{Stockholders' equity} = \text{Capital stock} + \text{APIC} + \text{Retained earnings} + \text{AOCI} - \text{Treasury stock}$$

| Component | Description |
|---|---|
| **Capital stock** | Par or stated value of issued shares (common and preferred) |
| **Additional paid-in capital (APIC)** | Amounts paid in by owners above par value, from stock issuances and from certain treasury stock and other equity transactions |
| **Retained earnings** | Cumulative net income less cumulative dividends and other adjustments |
| **Accumulated other comprehensive income (AOCI)** | Cumulative other comprehensive income (OCI) items, such as unrealized gains and losses on available-for-sale (AFS) debt securities, foreign currency translation adjustments, pension adjustments, and cash flow hedges |
| **Treasury stock** | Cost (or par value) of the company's own shares that have been reacquired and not retired; a deduction |

The first two components together are **contributed capital** (or paid-in capital): what owners have invested. Retained earnings is **earned capital**. Equity is also called shareholders' equity or, in general, net assets. Partnerships use partners' capital accounts instead, covered in [Partnership Accounting](./partnerships.md).

<MultipleChoice id="MCQ-FAR-00449">

Kodiak Corp.'s adjusted trial balance at December 31, Year 2, includes the following balances:

| Account | Amount |
|---|---:|
| Common stock, \$1 par | \$100,000 |
| Additional paid-in capital | 900,000 |
| Retained earnings | 600,000 |
| Accumulated other comprehensive income (debit balance) | 40,000 |
| Treasury stock, at cost | 150,000 |
| Dividends payable | 50,000 |

What amount should Kodiak report as total stockholders' equity in its December 31, Year 2, balance sheet?

- [o] \$1,410,000
  > Common stock, APIC, and retained earnings total \$1,600,000, less the \$40,000 debit balance in AOCI and the \$150,000 of treasury stock.
- \$1,490,000
  > This adds the \$40,000 AOCI balance instead of subtracting it: \$1,600,000 + \$40,000 - \$150,000 = \$1,490,000. Its debit balance is an accumulated other comprehensive loss, which reduces equity.
- \$1,560,000
  > This leaves out treasury stock, as if it were an asset: \$1,600,000 - \$40,000 = \$1,560,000. Treasury stock is the cost of reacquired shares and is deducted from equity.
- \$1,710,000
  > This adds treasury stock as if it were a component of capital: \$1,600,000 - \$40,000 + \$150,000 = \$1,710,000. A company cannot own itself, so the cost of its reacquired shares is a deduction.

Stockholders' equity is capital stock plus APIC, retained earnings, and AOCI, less treasury stock: \$100,000 + \$900,000 + \$600,000 - \$40,000 - \$150,000 = \$1,410,000. Dividends payable are a liability, created when the dividend was declared, and the declaration already reduced retained earnings.

```drawing
id: FIG-FAR-00812
# Two balances come off, and the dividends payable stay out
text: A running total: Common stock, $100,000; APIC, plus $900,000; retained earnings, plus $600,000; AOCI, a debit, minus $40,000; treasury stock, minus $150,000; equity, $1,410,000. The $50,000 of dividends payable is a liability.
bridge h=380 $
- (start) Common // stock | 100000
- APIC | +900000
- Retained // earnings | +600000
- AOCI, // a debit | -40000
- Treasury // stock | -150000
- (total) Equity | 1410000
small The $50,000 of dividends payable is a liability.
[phone]
table | Amount
- Common stock | $100,000
- APIC | 900,000
- Retained earnings | 600,000
- AOCI, a debit | (40,000)
- Treasury stock | (150,000)
- (total) Equity | $1,410,000
small The $50,000 of dividends payable is a liability.
```

</MultipleChoice>

---

## Common Stock {/* #common-stock */}

Common stock is the basic ownership interest in a corporation. Common stockholders typically have the right to vote (electing the board of directors and approving major corporate actions), to share in dividends when the board declares them, and to receive a proportionate share of the assets left in liquidation after all other claims are paid. Some corporations also grant **preemptive rights**, which let existing stockholders maintain their percentage ownership when new shares are issued.

### Issuing Common Stock {/* #issuing-common-stock */}

When a corporation issues common stock for cash, it credits **Common Stock** for the par value of the shares and **APIC** for the excess. Par value is a legal amount with no connection to market value, so the split between the two accounts matters for presentation, not for total equity. Bear Co. issues 10,000 shares of \$2 par value common stock at \$25 per share:

```journal
Dr. Cash[a]                     250,000
    Cr. Common Stock[e]             20,000
    Cr. Additional Paid-in Capital[e] 230,000
```

```drawing
id: FIG-FAR-00198
# Par is a small part of what the buyers pay
text: A bar of the $25 that buyers pay for each of Bear's shares. The $2 of par goes to Common Stock, $20,000 for all 10,000 shares. The $23 above par goes to APIC, $230,000 for all of them.
slide: far/9.1/split/2
stack max=25 Each share sells for $25
- green 2 $2 ;; Par
- gray 23 $23 ;; Everything above par: APIC
```

Direct costs of issuing stock, such as underwriting and legal fees, reduce the proceeds, so they are debited to APIC rather than expensed.

<RealExample logos="airbnb" title="Almost all of the money went to APIC">

<Picture name="guest-cottage" />

Airbnb went public in December 2020 by selling [55 million shares at \$68 each](https://www.sec.gov/Archives/edgar/data/1559720/000155972021000010/airbnb-10k.htm), and after the underwriters' fees and other costs it had about \$3.65 billion. Its par value is \$0.0001 a share, so its [statement of stockholders' equity](https://www.sec.gov/Archives/edgar/data/1559720/000155972022000006/R7.htm) shows only \$6 thousand of that money in common stock. All the rest is APIC.

</RealExample>

Some states allow **no-par stock**. If no-par stock has a **stated value**, the stated value is treated like par value. If there is no stated value, the entire proceeds are credited to Common Stock. When Grizzly Inc. issues 1,000 shares of no-par stock with no stated value at \$40 per share, it credits Common Stock for the full \$40,000.

A corporation sometimes issues two classes of stock together for a single price. The proceeds are then allocated between the classes in proportion to their fair values, the **proportional method**. If only one class has a known fair value, that class is credited with its fair value and the other class receives the remainder, the **incremental method**. Bear Co. issues 1,000 shares of \$50 par preferred stock and 4,000 shares of \$2 par common stock together for \$180,000, when the preferred trades at \$60 a share and the common at \$35. The fair values total \$200,000 (\$60,000 + \$140,000), so the preferred receives 30% of the proceeds (\$54,000) and the common 70% (\$126,000):

```journal
Dr. Cash[a]                          180,000
    Cr. Preferred Stock[e]               50,000
    Cr. APIC (Preferred)[e]               4,000
    Cr. Common Stock[e]                   8,000
    Cr. APIC (Common)[e]                118,000
```

If the common stock had no market price, the preferred would be credited with its \$60,000 fair value and the common with the remaining \$120,000.

<MultipleChoice id="MCQ-FAR-00450">

Grizzly Inc. issued 2,000 shares of its \$100 par preferred stock and 12,000 shares of its \$5 par common stock together for a single price of \$540,000. On that date, the preferred stock traded at \$120 per share and the common stock at \$30 per share. What amount should Grizzly credit to additional paid-in capital on common stock?

- \$240,000
  > This uses the incremental method, crediting the preferred stock with its full \$240,000 fair value and the common stock with the other \$300,000, of which \$300,000 - \$60,000 par = \$240,000 is APIC. That method applies only when one class has no known fair value, and here both do.
- [o] \$264,000
  > The common stock receives \$324,000, its 60% share of the \$540,000 price based on relative fair values, and \$60,000 of that is par.
- \$300,000
  > This credits the common stock with its full \$360,000 fair value, less the \$60,000 of par: \$360,000 - \$60,000 = \$300,000. The two classes were issued for less than their combined fair value, so each receives its proportionate share of the \$540,000.
- \$324,000
  > This is the total amount allocated to the common stock. The \$60,000 par value (12,000 × \$5) is credited to common stock, and only the excess goes to APIC.

The fair values total \$600,000: \$240,000 for the preferred (2,000 × \$120) and \$360,000 for the common (12,000 × \$30). The common receives \$360,000 ÷ \$600,000 × \$540,000 = \$324,000, and the preferred \$216,000:

```journal
Dr. Cash[a] 540,000
    Cr. Preferred Stock[e] 200,000
    Cr. APIC (Preferred)[e] 16,000
    Cr. Common Stock[e] 60,000
    Cr. APIC (Common)[e] 264,000
```

```drawing
id: FIG-FAR-00813
# The price splits the way the fair values do
text: Bars to compare. Fair values: $600,000: $240,000 (preferred, 40%) and $360,000 (common, 60%). The price paid: $540,000: $216,000 (preferred) and $324,000 (common). Common's $324,000, less $60,000 of par, is $264,000.
stack max=600000 Fair values: $600,000
- gray 240000 $240,000 ;; Preferred, 40%
- green 360000 $360,000 ;; Common, 60%
stack max=600000 The price paid: $540,000
- gray 216000 $216,000 ;; Preferred
- green 324000 $324,000 ;; Common
small Common's $324,000, less $60,000 of par, is $264,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00451">

On March 1, Year 2, Grizzly Inc. issued 20,000 shares of its no-par common stock, which has a stated value of \$5 per share, for \$30 per share in cash. Grizzly paid \$18,000 of underwriting and legal fees directly related to the issuance. In the same month, it paid its auditors \$7,000 for the annual audit of its Year 1 financial statements. What amount should Grizzly credit to additional paid-in capital for the issuance?

- \$0
  > This credits the whole proceeds to common stock, the rule for no-par stock without a stated value. A stated value is treated like par value, so only \$100,000 goes to common stock.
- \$475,000
  > This also deducts the \$7,000 audit fee: \$482,000 - \$7,000 = \$475,000. The annual audit is an operating expense, not a direct cost of issuing the shares.
- [o] \$482,000
  > Proceeds of \$600,000 less the \$100,000 stated value and the \$18,000 of direct issuance costs.
- \$500,000
  > This expenses the underwriting and legal fees: \$600,000 - \$100,000 = \$500,000. Direct costs of issuing stock reduce the proceeds, so they are debited to APIC.

The stated value is treated like par: common stock is credited for \$100,000 (20,000 × \$5), and the rest of the net proceeds goes to APIC:

```journal
Mar 1, Year 2
Dr. Cash[a] 582,000
    Cr. Common Stock[e] 100,000
    Cr. Additional Paid-in Capital[e] 482,000
```

The cash debit is the \$600,000 of proceeds less the \$18,000 of issuance costs paid. The \$7,000 audit fee is an expense of the period.

```drawing
id: FIG-FAR-00814
# The costs of selling the shares come out of APIC
text: A bar. 20,000 shares at $30: $600,000: $100,000 (stated value), $482,000 (APIC) and $18,000 (fees). The $7,000 audit fee is an ordinary expense.
stack max=600000 20,000 shares at $30: $600,000
- gray 100000 $100,000 ;; Stated value
- green 482000 $482,000 ;; APIC
- (hatch) 18000 $18,000 ;; Fees
small The $7,000 audit fee is an ordinary expense.
```

</MultipleChoice>

### Issuing Stock for Noncash Consideration {/* #issuing-stock-for-noncash-consideration */}

<Picture name="brick-shop" />

Stock issued for **property** (outside the scope of share-based payment guidance) is recorded at the **fair value of the property received** or the **fair value of the stock issued**, whichever is more readily determinable. Polar Co. issues 5,000 shares of \$1 par common stock, which trades at \$30 per share, in exchange for a building with an appraised value of \$140,000. A quoted market price is more reliable than an appraisal, so Polar uses the stock's fair value of \$150,000 (5,000 × \$30):

```journal
Dr. Building[a]                 150,000
    Cr. Common Stock[e]             5,000
    Cr. Additional Paid-in Capital[e] 145,000
```

```drawing
id: FIG-FAR-00199
# Only one value goes on the books
text: What is Polar's building worth? An appraiser says $140,000, which is one person's opinion. The 5,000 shares that Polar gives for it are worth $30 each in the market, or $150,000, and that is the amount Polar records.
slide: far/9.1/swap
[left 38]
image shares-for-building 1:1 w=480
[right]
table What is the building worth? |
- An appraiser says ;; One person's opinion | $140,000
- 5,000 shares at $30 ;; What buyers pay | __$150,000__
```

By contrast, stock issued to **nonemployees** for goods or services is a share-based payment under share-based compensation rules and is measured at the **grant-date fair value of the equity instruments issued**, rather than choosing whichever fair value is more readily determinable. If Sloth Security issues 500 shares of \$1 par common stock (market price \$40 per share) to an attorney for legal services billed at \$19,000, it records legal expense of \$20,000 (500 × \$40), Common Stock of \$500, and APIC of \$19,500. Share-based payments in general, including employee stock options, are a BAR topic, covered in the BAR [Stock Compensation](../../bar/technical-accounting-assets-and-revenue/stock-compensation.md) chapter.

<MultipleChoice id="MCQ-FAR-00452">

Grizzly Inc. issues 8,000 shares of its \$10 par common stock to acquire a parcel of land. On that date, Grizzly's stock trades actively at \$45 per share. An independent appraiser values the land at \$340,000, and the seller had bought it for \$300,000. At what amount should Grizzly record the land?

- \$80,000
  > This is the par value of the shares issued. Par is a legal amount that sets the credit to common stock, not the value of what was received.
- \$300,000
  > This is the seller's cost. Grizzly records the land at fair value, and what the seller paid years earlier says nothing about the land's value today.
- \$340,000
  > This uses the appraisal. A quoted price in an active market is more reliable than an appraisal, so the stock's fair value is the more readily determinable measure.
- [o] \$360,000
  > The 8,000 shares have a quoted market value of \$360,000 (8,000 × \$45), the more readily determinable fair value.

Stock issued for property is recorded at the fair value of the consideration received or of the stock issued, whichever is more readily determinable. Grizzly's actively traded stock has a quoted price, so the land is recorded at \$360,000. Common stock is credited for par (8,000 × \$10 = \$80,000), and the rest goes to APIC:

```journal
Dr. Land[a] 360,000
    Cr. Common Stock[e] 80,000
    Cr. Additional Paid-in Capital[e] 280,000
```

```drawing
id: FIG-FAR-00815
# An active market beats one appraiser
text: Columns. Seller's old cost: $300,000. One appraisal: $340,000. 8,000 shares at $45: $360,000.
columns h=360 min=250000 $
- gray Seller's // old cost | 300000
- gray One // appraisal | 340000
- green 8,000 shares // at $45 | 360000
small The columns start at $250,000.
[phone]
table Evidence of value | Amount
- Seller's old cost | $300,000
- One appraisal | 340,000
- 8,000 shares at $45 | __360,000__
```

</MultipleChoice>

### Stock Rights and Subscriptions {/* #stock-rights-and-subscriptions */}

<Picture name="first-ticket" />

**Stock rights** give existing shareholders the right to buy additional shares at a specified price. Issuing pro-rata stock rights to existing shareholders for no consideration requires only a memo entry. If they are exercised, the corporation records an ordinary stock issuance at the exercise price; if they expire, nothing is recorded. By contrast, **stock warrants** issued for cash, for goods or services, or together with debt (such as bonds with detachable warrants) are not memo-only: their fair value (or allocated proceeds) is recognized in APIC when issued.

A **stock subscription** is a contract in which an investor agrees to buy shares now and pay for them later, often in installments. The shares are issued only when they are fully paid. Panda Industries receives subscriptions for 2,000 shares of \$5 par common stock at \$22 per share and collects a 50% down payment:

```journal
Dr. Stock Subscriptions Receivable[ce]    44,000
    Cr. Common Stock Subscribed[e]       10,000
    Cr. APIC (Common)[e]                 34,000
```

```journal
Dr. Cash[a]                           22,000
    Cr. Stock Subscriptions Receivable[ce]    22,000
```

When the subscriber pays the remaining \$22,000, Panda records the cash, then issues the shares by debiting Common Stock Subscribed and crediting Common Stock for \$10,000. Until then, Stock Subscriptions Receivable is generally reported as a **deduction from stockholders' equity**, not as an asset. It may be shown as an asset only when there is substantial evidence that the subscriber will pay within a reasonably short period, and Securities and Exchange Commission (SEC) registrants generally must report it as contra-equity.

<MultipleChoice id="MCQ-FAR-00453">

On November 1, Year 2, Panda Industries received subscriptions for 5,000 shares of its \$10 par common stock at \$32 per share and collected 40% of the subscription price. The rest is due on June 30, Year 4, with no evidence of earlier payment, and the shares will be issued when fully paid. By what amount, if any, did the subscriptions increase Panda's total stockholders' equity at December 31, Year 2?

- \$0
  > This waits for the shares to be issued. A subscription is recorded when it is received, with credits to common stock subscribed and APIC, even though the shares are issued only when fully paid.
- \$50,000
  > This counts only the par value credited to common stock subscribed. APIC is also credited for the excess of the subscription price over par, and only the unpaid balance is deducted.
- [o] \$64,000
  > Contributed capital rises by the \$160,000 subscription price, but the \$96,000 still receivable is deducted from equity, so equity grows by the cash collected.
- \$160,000
  > This reports the unpaid \$96,000 as an asset. With payment not due for well over a year, the subscription receivable is a deduction from stockholders' equity.

Panda records the subscriptions and the down payment:

```journal
Dr. Stock Subscriptions Receivable[ce] 160,000
    Cr. Common Stock Subscribed[e] 50,000
    Cr. APIC (Common)[e] 110,000
```

```journal
Dr. Cash[a] 64,000
    Cr. Stock Subscriptions Receivable[ce] 64,000
```

Equity increases by \$50,000 + \$110,000 - \$96,000 = \$64,000. Each later collection increases equity by the cash received.

```drawing
id: FIG-FAR-00816
# Equity grows only by the cash that came in
text: A bar. Subscriptions: $160,000: $64,000 (collected: adds to equity) and $96,000 (still owed: taken off equity).
stack max=160000 Subscriptions: $160,000
- green 64000 $64,000 ;; Collected: adds to equity
- (hatch) 96000 $96,000 ;; Still owed: taken off equity
```

</MultipleChoice>

### Authorized, Issued, and Outstanding Shares {/* #authorized-issued-and-outstanding-shares */}

A corporation's charter sets the number of **authorized** shares, the most it may issue without amending the charter. Shares are **issued** once the corporation has sold or otherwise distributed them, and they stay issued until they are retired. **Outstanding** shares are the issued shares held by stockholders, so shares in treasury are issued but not outstanding:

$$\text{Shares outstanding} = \text{Shares issued} - \text{Treasury shares}$$

<Picture name="shares-in-safe" />

The three counts drive different amounts. The Common Stock account carries the par value of every issued share, including those in treasury, because neither treasury stock method changes it when shares are bought back. Dividends, voting rights, and book value per share use the shares outstanding. A stock dividend adds shares to both counts, and a stock split multiplies both. Retiring treasury shares reduces the shares issued but leaves the shares outstanding unchanged, because those shares left the outstanding count when they were reacquired. The balance sheet or the notes report the number of shares authorized, issued, and outstanding for each class of stock.

Bear Co. is authorized to issue 500,000 shares, has issued 120,000, and holds 15,000 in treasury, so 105,000 shares are outstanding. A 10% stock dividend distributes 10,500 shares, computed on the shares outstanding, which leaves 130,500 shares issued and 115,500 outstanding. If Bear then retires its 15,000 treasury shares, 115,500 shares are both issued and outstanding.

```drawing
id: FIG-FAR-00200
# Three counts of one company's shares
text: Before the stock dividend, the charter authorizes 500,000 shares, and Bear has issued 120,000 of them. Stockholders hold 105,000, the shares outstanding, and the other 15,000 are in treasury.
slide: far/9.1/counts
svg h=452
<text x="0" y="40" font-weight="500">Authorized: 500,000</text><text class="ax" x="520" y="40">The most that the charter allows</text><bar x="0" y="64" width="1580" class="hatch" />
<text x="0" y="195" font-weight="500">Issued: 120,000</text><text class="ax" x="520" y="195">Sold at some time, and not retired</text><bar x="0" y="219" width="379" class="gray" />
<text x="0" y="350" font-weight="500">Outstanding: 105,000</text><text class="ax" x="520" y="350">Issued, less the 15,000 in treasury</text><bar x="0" y="374" width="332" class="green" />
[phone]
stack max=500000 Authorized: 500,000
- (hatch) 500000 The most that the charter allows
stack max=500000 Issued: 120,000
- gray 120000 Sold at some time, and not retired
stack max=500000 Outstanding: 105,000
- green 105000 Issued, less the 15,000 in treasury
```

<MultipleChoice id="MCQ-FAR-00454">

On January 1, Year 2, Polar Co.'s charter authorized 1,000,000 shares of \$10 par common stock, of which 200,000 shares were issued and outstanding. During Year 2, Polar had the following transactions:

| Date | Transaction |
|---|---|
| February 1 | Issued 30,000 shares for cash at \$25 per share |
| May 1 | Reacquired 12,000 shares at \$28 per share, to be held in treasury |
| August 1 | Reissued 4,000 of the treasury shares at \$31 per share |
| October 1 | Declared and distributed a 2-for-1 stock split, reducing par value to \$5 per share |

How many shares of common stock should Polar report as outstanding at December 31, Year 2?

- 222,000
  > This ignores the split. A 2-for-1 split doubles the shares outstanding, just as it doubles the shares issued.
- 436,000
  > This leaves out the reissuance: (230,000 - 12,000) × 2 = 436,000. The 4,000 treasury shares reissued in August are outstanding again, so only 8,000 shares were in treasury when the split took effect.
- [o] 444,000
  > Before the split, 222,000 shares were outstanding (230,000 issued less 8,000 in treasury), and the split doubles them.
- 460,000
  > This doubles all 230,000 shares issued (230,000 × 2), including the 8,000 held in treasury. Treasury shares are issued but not outstanding.

The February issuance raised the shares issued to 230,000. The May reacquisition put 12,000 shares in treasury, and the August reissuance brought 4,000 of them back out, leaving 8,000 in treasury and 222,000 outstanding before the split. The 2-for-1 split doubles that count to 444,000 shares outstanding. The 1,000,000 authorized shares are only the ceiling on issuance, and the prices paid and received do not affect the count.

```drawing
id: FIG-FAR-00817
# The split doubles what is outstanding that day
text: A running total: January 1, 200,000; issued, plus 30,000; bought back, minus 12,000; reissued, plus 4,000; before the split, 222,000; 2-for-1 split, plus 222,000; year-end, 444,000.
bridge h=400
- (start) January 1 | 200000
- Issued | +30000
- Bought // back | -12000
- Reissued | +4000
- (total) Before // the split | 222000
- 2-for-1 // split | +222000
- (total) Year-end | 444000
[phone]
table | Amount
- January 1 | 200,000
- Issued | 30,000
- Bought back | (12,000)
- Reissued | 4,000
- (total) Before the split | 222,000
- 2-for-1 split | 222,000
- (total) Year-end | 444,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00455">

At December 31, Year 2, Grizzly Inc.'s charter authorizes 400,000 shares of \$5 par common stock. Grizzly has issued 150,000 shares, all at \$12 per share, and holds 10,000 of them in treasury. It reacquired those shares at \$30 per share and accounts for them by the cost method. What amount should Grizzly report as common stock in its December 31, Year 2, balance sheet?

- \$700,000
  > This uses the 140,000 shares outstanding. Buying back shares does not change the Common Stock account under either treasury stock method; the cost of the treasury shares is a separate deduction from equity.
- [o] \$750,000
  > The par value of the 150,000 shares issued, including the 10,000 held in treasury.
- \$1,800,000
  > This is everything received for the shares issued (150,000 × \$12). Only par value goes to common stock; the \$7 per share above par is additional paid-in capital.
- \$2,000,000
  > This uses the 400,000 shares authorized. Authorized shares set the ceiling on issuance, and only issued shares are recorded.

The Common Stock account carries the par value of the shares issued: 150,000 × \$5 = \$750,000. The treasury shares are still issued, so their par stays in common stock, and their \$300,000 cost (10,000 × \$30) is deducted separately, at the end of the equity section. Grizzly also reports that 400,000 shares are authorized, 150,000 issued, and 140,000 outstanding.

```drawing
id: FIG-FAR-00818
# Treasury shares are still issued shares
text: A bar. Issued: 150,000 shares at $5 par, or $750,000: 140,000 (outstanding) and 10,000 (in treasury). The $300,000 paid for the 10,000 shares comes off at the end of equity.
stack max=150000 Issued: 150,000 shares at $5 par, or $750,000
- gray 140000 140,000 ;; Outstanding
- green 10000 10,000 ;; In treasury
small The $300,000 paid for the 10,000 shares comes off at the end of equity.
```

</MultipleChoice>

---

## Preferred Stock {/* #preferred-stock */}

Preferred stock carries **preferential rights** over common stock, usually to dividends and to assets in liquidation, and usually gives up voting rights in exchange. Its features vary:

| Type                       | Feature                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Cumulative**             | Unpaid dividends accumulate as **dividends in arrears** and must be paid before any common dividends         |
| **Noncumulative**          | Unpaid dividends do not accumulate; skipped dividends are lost permanently                                   |
| **Participating**          | After receiving its stated dividend, preferred stock shares in additional dividends with common stock        |
| **Convertible**            | Can be exchanged for common stock at a predetermined conversion ratio                                        |
| **Callable**               | The corporation can redeem the stock at a specified call price                                               |
| **Mandatorily redeemable** | Must be redeemed on a specified date or upon an event certain to occur |

One feature changes the classification entirely. Under U.S. GAAP, **mandatorily redeemable** preferred stock is a **liability**, not equity, because the issuer has an unconditional obligation to pay it off. Dividends on it are reported as **interest expense**. Callable and convertible preferred stock remain equity, because redemption or conversion is not certain.

Panda Industries issues 2,000 shares of \$100 par, 6% cumulative preferred stock at \$108 per share:

```journal
Dr. Cash[a]                     216,000
    Cr. Preferred Stock[e]          200,000
    Cr. Additional Paid-in Capital (Preferred)[e]  16,000
```

<MultipleChoice id="MCQ-FAR-00456">

Which of the following should Panda Industries report as a liability in its December 31, Year 2, balance sheet?

- [o] Preferred stock that Panda must redeem for cash on June 30, Year 6
  > Mandatorily redeemable preferred stock is an unconditional obligation to pay cash on a fixed date, so it is a liability, and its dividends are reported as interest expense.
- Preferred stock that Panda may call at its option at \$105 a share
  > A call option lets Panda redeem the shares but does not require it to. Because redemption is not certain, the stock stays in equity.
- Preferred stock that holders may convert into common stock at any time
  > Conversion would settle the stock in Panda's own shares, not in cash, and may never happen, so the stock stays in equity.
- Two years of undeclared dividends on its cumulative preferred stock
  > Dividends in arrears are not a liability until the board declares them. Panda discloses them in the notes.

Stock is a liability when the issuer is unconditionally obligated to redeem it by transferring assets on a specified or determinable date, or on an event certain to occur. Only the stock Panda must redeem on a fixed date meets that test. Callable and convertible preferred stock remain equity, and undeclared dividends in arrears are disclosed, not accrued.

```drawing
id: FIG-FAR-00819
# Only one of them has to be paid in cash
text: A table. Redeemable on June 30, Year 6: Yes, on a fixed date. Callable at $105: Only if Panda chooses to. Convertible: No, it gives its own shares. Dividends not declared: Only once the board declares.
table What Panda has issued | Must it pay cash?
- Redeemable on June 30, Year 6 | __Yes, on a fixed date__
- Callable at $105 | Only if Panda chooses to
- Convertible | No, it gives its own shares
- Dividends not declared | Only once the board declares
[phone]
table Panda's stock | Must it pay cash?
- Redeemable | __Yes, in Year 6__
- Callable | If it chooses to
- Convertible | No, it gives shares
- Dividends | Once declared
```

</MultipleChoice>

### Converting Preferred to Common {/* #converting-preferred-to-common */}

Conversions of convertible preferred stock use the **book value method**: the carrying amount of the preferred stock moves to common stock, and no gain or loss is recognized. Panda Industries converts 1,000 shares of \$50 par preferred stock, originally issued at \$55 per share, into 4,000 shares of \$5 par common stock:

```journal
Dr. Preferred Stock[e]          50,000
Dr. APIC (Preferred)[e]          5,000
    Cr. Common Stock[e]             20,000
    Cr. APIC (Common)[e]            35,000
```

<MultipleChoice id="MCQ-FAR-00457">

Panda Industries has 2,000 shares of \$100 par convertible preferred stock outstanding, originally issued at \$110 per share. Each preferred share converts into five shares of Panda's \$10 par common stock. On a day when the common stock traded at \$30 per share, holders converted all 2,000 preferred shares. What amount should Panda credit to additional paid-in capital on common stock for the conversion?

- \$20,000
  > This carries the preferred stock's APIC over to common APIC and credits common stock for the \$200,000 par of the preferred. Common stock is credited only for the par of the 10,000 common shares issued, so the rest of the carrying amount goes to APIC.
- \$100,000
  > This moves only the \$200,000 par of the preferred stock and leaves its \$20,000 of APIC behind: \$200,000 - \$100,000 = \$100,000. The conversion transfers the preferred stock's whole carrying amount.
- [o] \$120,000
  > The preferred stock's \$220,000 carrying amount moves to the common stock: \$100,000 of par for the 10,000 common shares, and the remaining \$120,000 to APIC.
- \$200,000
  > This records the common shares at their \$300,000 market value (10,000 × \$30) and credits APIC for \$300,000 - \$100,000 = \$200,000. Conversions use the book value method, so market value is not used and no gain or loss is recognized.

Under the book value method, the carrying amount of the preferred stock, \$220,000 (2,000 × \$110), becomes the amount recorded for the common stock issued:

```journal
Dr. Preferred Stock[e] 200,000
Dr. APIC (Preferred)[e] 20,000
    Cr. Common Stock[e] 100,000
    Cr. APIC (Common)[e] 120,000
```

```drawing
id: FIG-FAR-00820
# The common takes over the preferred's book value
text: Bars to compare. Book value of the preferred: $220,000: $100,000 (par of 10,000 common shares) and $120,000 (APIC on common). The common at its market price: not used: $300,000.
stack max=300000 Book value of the preferred: $220,000
- gray 100000 $100,000 ;; Par of 10,000 common shares
- green 120000 $120,000 ;; APIC on common
stack max=300000 The common at its market price: not used
- (hatch) 300000 $300,000
```

</MultipleChoice>

### Allocating Dividends Between Preferred and Common {/* #allocating-dividends-between-preferred-and-common */}

<Picture name="first-slice" />

When both classes are outstanding, dividends go to preferred stockholders first, including any arrears on cumulative preferred stock. Dividends in arrears are **not a liability** until the board declares them, but they must be **disclosed** in the notes.

Polar Co. has 10,000 shares of \$100 par, 6% cumulative preferred stock and 200,000 shares of \$1 par common stock. Preferred dividends are two years in arrears, and the board declares total dividends of \$200,000 in Year 3. The annual preferred dividend is \$60,000 (10,000 × \$100 × 6%):

| Allocation | Preferred | Common |
|---|--:|--:|
| Arrears (2 years × \$60,000) | \$120,000 | \$0 |
| Current year preference | \$60,000 | \$0 |
| Remainder (\$200,000 - \$180,000) | \$0 | \$20,000 |
| **Total** | **\$180,000** | **\$20,000** |

The dividend works like water that fills one bucket before it reaches the next. Common stockholders get only what is left after both of the preferred stock's:

```drawing
id: FIG-FAR-00201
# $200,000 fills three buckets in order
text: The $200,000 dividend fills three buckets in order. The first is $120,000 of arrears for Years 1 and 2, and the second is $60,000 for preferred stock in Year 3. The last $20,000 reaches common stock.
slide: far/9.2/skip/2
svg h=590
<text x="230" y="30" text-anchor="middle" font-weight="500">$200,000</text>
<path d="M230 46V96" fill="none" style="stroke:var(--line);stroke-width:18" />
<path d="M230 330V96" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M60 90V332H400V90" fill="none" style="stroke:var(--text);stroke-width:4" />
<text x="230" y="392" text-anchor="middle" font-weight="500">$120,000</text><text class="ax" x="230" y="450" text-anchor="middle">Arrears, Years 1 and 2</text>
<path d="M402 100C560 100 740 120 740 246" fill="none" style="stroke:var(--line);stroke-width:18" />
<path d="M790 366V246" fill="none" style="stroke:var(--line);stroke-width:336" />
<path d="M620 240V368H960V240" fill="none" style="stroke:var(--text);stroke-width:4" />
<text x="790" y="428" text-anchor="middle" font-weight="500">$60,000</text><text class="ax" x="790" y="486" text-anchor="middle">Preferred, Year 3</text>
<path d="M962 250C1120 250 1300 270 1300 422" fill="none" style="stroke:var(--line);stroke-width:18" />
<path d="M1350 462V420" fill="none" style="stroke:var(--tint);stroke-width:336" />
<path d="M1180 330V464H1520V330" fill="none" style="stroke:var(--text);stroke-width:4" />
<text x="1350" y="524" text-anchor="middle" font-weight="500">$20,000</text><text class="ax" x="1350" y="582" text-anchor="middle">Common, whatever is left</text>
[phone]
stack max=200000 The dividend: $200,000
- gray 120000 $120,000 ;; 1. Arrears, Years 1 and 2
- dark 60000 $60,000 ;; 2. Preferred, Year 3
- green 20000 $20,000 ;; 3. Common, whatever is left
```

Some preferred stock pays **paid-in-kind (PIK) dividends**: additional preferred shares instead of cash. Under U.S. GAAP, a PIK dividend on equity-classified preferred stock is initially measured using the PIK rate in the preferred stock agreement, for example the PIK rate times the liquidation value of the preferred shares outstanding. If Polar's 10,000 shares of \$100 par preferred stock instead paid a 6% PIK dividend on a \$1,000,000 liquidation value (600 additional \$100 par preferred shares), the dividend would be measured at \$60,000. Issuing the shares reclassifies \$60,000 within stockholders' equity (with any excess of the measured amount over par credited to APIC (Preferred)):

```journal
Dr. Retained Earnings[e]        60,000
    Cr. Preferred Stock[e]          60,000
```

This updated GAAP guidance on PIK dividends is eligible for testing starting January 1, 2027; before that, GAAP had no specific guidance and practice varied.

<MultipleChoice id="MCQ-FAR-00458">

Polar Co. has outstanding 5,000 shares of \$100 par, 6% cumulative preferred stock, 10,000 shares of \$50 par, 5% noncumulative preferred stock, and 200,000 shares of \$1 par common stock. Polar declared no dividends in Year 1 or Year 2. In Year 3, its board declared dividends totaling \$200,000. What amount of the Year 3 dividends should the common stockholders receive?

- \$35,000
  > This also pays two years of arrears on the noncumulative preferred stock: \$200,000 - \$90,000 - \$75,000 (3 × \$25,000) = \$35,000. Dividends skipped on noncumulative stock are lost; only the current year's \$25,000 is owed.
- [o] \$85,000
  > The cumulative preferred receives \$90,000 (three years of \$30,000), and the noncumulative preferred receives \$25,000 for the current year, leaving \$85,000.
- \$110,000
  > This gives the noncumulative preferred nothing because its earlier dividends were skipped: \$200,000 - \$90,000 = \$110,000. It loses only the skipped years and keeps its preference for the current year's dividend.
- \$145,000
  > This treats the cumulative preferred like noncumulative stock, paying it only for Year 3: \$200,000 - \$30,000 - \$25,000 = \$145,000. Its \$60,000 of dividends in arrears must be paid before the common stockholders receive anything.

Preferred dividends come first, including arrears on the cumulative class:

| Class | Arrears | Current year | Total |
|---|---:|---:|---:|
| 6% cumulative preferred (5,000 × \$100 × 6% = \$30,000 a year) | \$60,000 | \$30,000 | \$90,000 |
| 5% noncumulative preferred (10,000 × \$50 × 5% = \$25,000 a year) | 0 | 25,000 | 25,000 |
| Common stock (remainder) | | | 85,000 |
| **Total declared** | | | **\$200,000** |

```drawing
id: FIG-FAR-00821
# Only the cumulative stock gets its missed years
text: A bar. The Year 3 dividend: $200,000: $60,000 (6% stock: Years 1 and 2), $30,000 (6% stock: Year 3), $25,000 (5% stock: Year 3) and $85,000 (common).
stack max=200000 The Year 3 dividend: $200,000
- gray 60000 $60,000 ;; 6% stock: // Years 1 and 2
- gray 30000 $30,000 ;; 6% stock: // Year 3
- dark 25000 $25,000 ;; 5% stock: // Year 3
- green 85000 $85,000 ;; Common
```

</MultipleChoice>

#### Participating Preferred Stock {/* #participating-preferred-stock */}

<Picture name="second-helping" />

**Participating** preferred stock, listed in the table at the start of this section, shares in dividends beyond its stated rate. **Fully participating** preferred stock first receives its stated dividend, including any arrears if it is cumulative. Common stock then receives the same rate on its own par value, and whatever is left is shared between the two classes in proportion to their total par values. (A partially participating issue shares the same way, but only up to a stated maximum rate.) Nonparticipating preferred stock, the usual kind, never receives more than its stated dividend.

Kodiak Corp. has 10,000 shares of \$100 par, 5% noncumulative, fully participating preferred stock (\$1,000,000 of par) and 300,000 shares of \$10 par common stock (\$3,000,000 of par). Its board declares dividends of \$400,000:

| Allocation | Preferred | Common |
|---|---:|---:|
| Preferred's current dividend (5% × \$1,000,000) | \$50,000 | \$0 |
| Matching 5% on common par (5% × \$3,000,000) | 0 | 150,000 |
| Remaining \$200,000, in proportion to par (25% and 75%) | 50,000 | 150,000 |
| **Total** | **\$100,000** | **\$300,000** |

Each class ends up with 10% of its par value. If the preferred stock were nonparticipating, it would receive only its \$50,000, and the common stockholders would receive \$350,000.

The two classes divide the remaining \$200,000 the way they divide the total par value, not the way they divide the number of shares:

```drawing
id: FIG-FAR-00202
# What is left follows the par
text: Two bars. Of the $4,000,000 of total par value, 25%, or $1,000,000, is preferred and 75%, or $3,000,000, is common. The remaining $200,000 splits the same way: $50,000 to preferred and $150,000 to common.
slide: far/9.2/share/2
stack max=4000000 Total par value: $4,000,000
- green 1000000 25% ;; Preferred: $1,000,000
- gray 3000000 75% ;; Common: $3,000,000
stack max=200000 What is left to share: $200,000
- green 50000 $50,000 ;; Preferred
- gray 150000 $150,000 ;; Common
```

<MultipleChoice id="MCQ-FAR-00459">

Polar Co. has outstanding 20,000 shares of \$50 par, 6% cumulative, fully participating preferred stock and 300,000 shares of \$10 par common stock. Polar declared no dividends in Year 1. In Year 2, when its common stock traded at \$18 per share, its board declared dividends totaling \$600,000. What amount of the Year 2 dividends should the preferred stockholders receive?

- \$120,000
  > This pays only the arrears and the current year's dividend, the result for nonparticipating stock. Fully participating stock also shares in what is left after the common stock receives a matching 6%.
- \$138,750
  > This shares the \$300,000 remainder by number of shares (20,000 and 300,000): \$120,000 + \$300,000 × 20,000/320,000 = \$138,750. Participation is in proportion to the par value of each class, and the preferred stock's \$1,000,000 of par is 25% of the total.
- \$150,000
  > This leaves out the Year 1 dividend in arrears, so \$360,000 is left after the matching dividend: \$60,000 + 25% × \$360,000 = \$150,000. Cumulative stock receives its \$60,000 of arrears before anything else is allocated.
- [o] \$195,000
  > The \$60,000 in arrears and the current \$60,000, plus 25% of the \$300,000 left after the common stock receives its matching \$180,000.

The preferred stock's par is \$1,000,000 (20,000 × \$50) and the common stock's \$3,000,000, so the preferred receives 25% of whatever remains after the stated and matching dividends:

| Allocation | Preferred | Common |
|---|---:|---:|
| Year 1 dividend in arrears (6% × \$1,000,000) | \$60,000 | \$0 |
| Year 2 dividend at 6% | 60,000 | 0 |
| Matching 6% on common par (6% × \$3,000,000) | 0 | 180,000 |
| Remaining \$300,000, in proportion to par (25% and 75%) | 75,000 | 225,000 |
| **Total** | **\$195,000** | **\$405,000** |

The market price of the common stock plays no part in the allocation.

```drawing
id: FIG-FAR-00822
# Preferred is paid first, and then shares in the rest
text: A bar. The Year 2 dividend: $600,000: $120,000 (preferred: 6% for two years), $180,000 (common: 6% for one year), $75,000 (preferred: 25%) and $225,000 (common: 75% of the rest).
stack max=600000 The Year 2 dividend: $600,000
- green 120000 $120,000 ;; Preferred: 6% // for two years
- gray 180000 $180,000 ;; Common: 6% // for one year
- green 75000 $75,000 ;; Preferred: // 25%
- gray 225000 $225,000 ;; Common: 75% // of the rest
```

</MultipleChoice>

### Preferred Stock Redeemable at the Holder's Option {/* #preferred-stock-redeemable-at-the-holders-option */}

<Picture name="buy-back-date" />

Mandatorily redeemable preferred stock is a liability because the issuer cannot avoid paying it off. Preferred stock that the **holder** can require the issuer to redeem for cash (often called puttable preferred stock), or that becomes redeemable on an event outside the issuer's control, such as a change in control, falls short of that test: redemption is possible but not certain, so U.S. GAAP does not make it a liability. A company that is not a Securities and Exchange Commission (SEC) registrant reports it in stockholders' equity and discloses its redemption terms.

SEC registrants follow an added rule. Because the issuer cannot prevent the redemption, SEC guidance requires the stock to be presented outside permanent equity, as **temporary equity** (also called mezzanine equity), in a separate caption between liabilities and stockholders' equity. It is still equity, not a liability, so its dividends reduce retained earnings rather than being reported as interest expense. If redemption later becomes certain, for example because a holder exercises the right to redeem, those shares are reclassified as a liability.

| Redemption feature | Not an SEC registrant | SEC registrant |
|---|---|---|
| Required on a fixed date | Liability | Liability |
| At the holder's option, or on an event outside the issuer's control | Stockholders' equity | Temporary equity |
| At the issuer's option (callable) | Stockholders' equity | Stockholders' equity |

Polar Co., an SEC registrant, issues \$500,000 of preferred stock that holders may require Polar to redeem at par after five years. Polar reports the \$500,000 in a caption between its liabilities and its stockholders' equity, and it charges the dividends on the stock to retained earnings.

<MultipleChoice id="MCQ-FAR-00460">

Grizzly Inc., an SEC registrant, has outstanding 7% cumulative preferred stock with no fixed redemption date. Beginning in Year 6, each holder may require Grizzly to redeem the holder's shares for cash. How should Grizzly present the stock in its December 31, Year 2, balance sheet and report the dividends on it, respectively?

- [o] Temporary equity; reduction of retained earnings
  > Redemption depends on the holders, not on Grizzly, so an SEC registrant presents the stock between liabilities and stockholders' equity. It is still equity, so its dividends are distributions charged to retained earnings.
- Temporary equity; interest expense
  > This places the stock correctly but treats it as debt for its dividends. Stock in temporary equity is not a liability, so its dividends are not interest expense.
- Liability; interest expense
  > This is the treatment for mandatorily redeemable stock. Grizzly has no unconditional obligation to redeem, because the holders may never use their right.
- Stockholders' equity; reduction of retained earnings
  > This is the presentation for a company that is not an SEC registrant, or for stock that only Grizzly can call. Because the holders can force redemption, SEC guidance moves the stock out of permanent equity.

Preferred stock is a liability under U.S. GAAP only when the issuer is unconditionally obligated to redeem it. Grizzly's stock is redeemable at the holders' option, so it is not a liability, but because redemption is outside Grizzly's control, an SEC registrant presents it as temporary equity, between liabilities and stockholders' equity. Its dividends are still dividends, charged to retained earnings. If a holder exercises the right to redeem, Grizzly will reclassify those shares as a liability.

```drawing
id: FIG-FAR-00823
# If the holders decide, it sits between debt and equity
text: A table. A fixed date: A liability. The holders, from Year 6 on: Temporary equity. Only the company: Stockholders' equity.
table Redemption depends on | An SEC registrant shows
- A fixed date | A liability
- The holders, from Year 6 on | __Temporary equity__
- Only the company | Stockholders' equity
[phone]
table Who decides? | It is shown as
- A fixed date | A liability
- The holders | __Temporary equity__
- The company | Regular equity
```

</MultipleChoice>

---

## Treasury Stock {/* #treasury-stock */}

<Picture name="own-mirror" />

**Treasury stock** is a corporation's own stock that has been **issued and later reacquired** but not retired. Companies buy back shares to return cash to shareholders, to offset shares issued to employees, or to support the stock price. Treasury stock is not an asset, because a company cannot own itself. It is reported as a **deduction from total stockholders' equity**. Treasury shares are issued but not outstanding: they have no voting or dividend rights and are excluded from the share count in [earnings per share (EPS)](../specialized-reporting/public-company-reporting.md#earnings-per-share-eps). No gain or loss is ever recognized on treasury stock transactions, because they are transactions with owners.

<RealExample logos="mcdonalds" title="Buybacks larger than retained earnings">

Large buybacks can take a profitable company's equity below zero. At December 31, 2025, McDonald's had about \$70.3 billion of retained earnings, and it had spent about \$79.3 billion on the shares in its treasury, so its [balance sheet](https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/R7.htm) shows total equity of about -\$1.8 billion. The rest of its equity, retained earnings included, adds up to about \$77.5 billion, so it is the treasury stock that takes the total below zero.

</RealExample>

GAAP allows two methods. The **cost method** is far more common.

### Cost Method {/* #cost-method */}

Under the cost method, treasury stock is recorded at its **reacquisition cost**. Polar Co. reacquires 1,000 shares of its own \$5 par common stock at \$35 per share:

```journal
Dr. Treasury Stock[ce]          35,000
    Cr. Cash[a]                     35,000
```

Polar later reissues 400 of the treasury shares at \$40 per share. The \$5 per share excess over cost (\$2,000) is credited to APIC (Treasury Stock):

```journal
Dr. Cash[a]                     16,000
    Cr. Treasury Stock[ce]          14,000
    Cr. APIC (Treasury Stock)[e]    2,000
```

Polar then reissues the remaining 600 shares at \$30 per share, a shortfall of \$3,000 (\$5 × 600) below cost. The shortfall is charged first against the \$2,000 balance in APIC (Treasury Stock), and the remaining \$1,000 goes to retained earnings. APIC (Treasury Stock) is never debited below zero.

```journal
Dr. Cash[a]                     18,000
Dr. APIC (Treasury Stock)[e]     2,000
Dr. Retained Earnings[e]         1,000
    Cr. Treasury Stock[ce]          21,000
```

```drawing
id: FIG-FAR-00203
# What the first sale adds to APIC, the second one uses up
text: Two bars. The first 400 shares sell for $2,000 more than their cost, which goes into APIC (Treasury Stock). The other 600 sell for $3,000 less than theirs, so $2,000 comes out of APIC (Treasury Stock), which is then empty, and $1,000 out of retained earnings.
slide: far/9.3/below/2
stack max=3000 400 shares, sold for $2,000 over cost
- green 2000 $2,000 ;; Into APIC (Treasury Stock)
stack max=3000 600 shares, sold for $3,000 under cost
- green 2000 $2,000 ;; Out of APIC (Treasury Stock)
- dark 1000 $1,000 ;; Out of retained earnings
```

Suppose instead that, before any reissuance, Polar **retires** 200 of its treasury shares. The shares were originally issued at \$25 (\$5 par plus \$20 APIC per share) and reacquired at \$35. Retirement removes the par and original APIC for those shares, and the \$2,000 excess of cost over the original issue price is charged to retained earnings:

```journal
Dr. Common Stock[e]              1,000
Dr. APIC (Common)[e]             4,000
Dr. Retained Earnings[e]         2,000
    Cr. Treasury Stock[ce]           7,000
```

This entry allocates the excess between APIC and retained earnings. GAAP also lets an entity charge the entire excess over par to retained earnings, and updated GAAP guidance (eligible for testing starting January 1, 2027) restores a third option: charging it entirely to APIC, as long as APIC does not become negative. Unless a question says otherwise, use the allocation shown above.

If a shareholder **donates** shares back to the corporation, only a memo entry is made, because the corporation gives up nothing. When the shares are later resold, the proceeds are credited to APIC (Donated Capital).

<MultipleChoice id="MCQ-FAR-00461">

Bear Co. originally issued its \$10 par common stock at \$25 per share. During Year 2, Bear reacquired 3,000 of its shares at \$40 per share, reissued 1,000 of them at \$46 per share, and later reissued the other 2,000 at \$35 per share. Bear uses the cost method and had no additional paid-in capital from treasury stock transactions before Year 2. What amount, if any, should Bear charge to retained earnings as a result of these transactions?

- \$0
  > This charges the whole shortfall to the APIC from the original issuance. A shortfall on reissued treasury stock can be charged to APIC only to the extent of earlier net gains on treasury stock transactions.
- [o] \$4,000
  > The \$10,000 shortfall on the second reissuance (2,000 × \$5) is charged first against the \$6,000 of APIC from the first reissuance, and the remaining \$4,000 goes to retained earnings.
- \$10,000
  > This charges the whole shortfall to retained earnings. The \$6,000 of APIC (Treasury Stock) created by the first reissuance absorbs the shortfall first.
- \$45,000
  > This applies the par value method, which charges the excess of the \$40 cost over the \$25 original issue price to retained earnings at purchase: 3,000 × \$15 = \$45,000. Bear uses the cost method.

Under the cost method, treasury stock is recorded at its \$120,000 cost (3,000 × \$40). Reissuing 1,000 shares at \$46 credits APIC (Treasury Stock) for the \$6,000 excess over cost. Reissuing 2,000 shares at \$35 falls \$10,000 short of their \$80,000 cost; the shortfall is charged against the \$6,000 of APIC (Treasury Stock), which cannot go below zero, and the remaining \$4,000 to retained earnings:

```journal
Dr. Cash[a] 70,000
Dr. APIC (Treasury Stock)[e] 6,000
Dr. Retained Earnings[e] 4,000
    Cr. Treasury Stock[ce] 80,000
```

No gain or loss is reported in income on treasury stock transactions, because they are transactions with owners.

```drawing
id: FIG-FAR-00824
# APIC stops at zero, and retained earnings takes the rest
text: A running total: 1,000 sold at $6 over cost, $6,000; 2,000 sold at $5 under cost, minus $10,000; below zero: to retained earnings, $4,000.
bridge h=360 $
- (start) 1,000 sold at $6 // over cost | 6000
- 2,000 sold at $5 // under cost | -10000
- (total) Below zero: to // retained earnings | -4000
```

</MultipleChoice>

#### Retirement Below the Original Issue Price {/* #retirement-below-the-original-issue-price */}

<Picture name="buy-back" />

The retirement above involved shares bought back for more than they were originally issued for. When the reacquisition cost is **less** than the original issue price, retirement still removes the par value and the original APIC on the shares, and the difference is credited to APIC, often in an account called APIC (Retirement of Stock). It never goes to retained earnings or to income, because a company cannot profit from dealing in its own shares.

Grizzly Inc. originally issued its \$10 par common stock at \$30 per share. It reacquires 2,000 shares at \$24 per share under the cost method and later retires them. Retirement removes \$20,000 of par and \$40,000 of original APIC, and the \$12,000 by which the original issue price exceeds the cost (\$6 × 2,000) is credited to APIC:

```journal
Dr. Common Stock[e]                  20,000
Dr. APIC (Common)[e]                 40,000
    Cr. Treasury Stock[ce]               48,000
    Cr. APIC (Retirement of Stock)[e]    12,000
```

Shares bought back and retired at once, without passing through treasury, take the same entry with a credit to Cash in place of Treasury Stock. Retirement leaves total stockholders' equity unchanged, because equity already fell by the \$48,000 cost when the shares were reacquired.

<MultipleChoice id="MCQ-FAR-00462">

At January 1, Year 2, Panda Industries had 20,000 shares of \$5 par common stock outstanding, all originally issued at \$22 per share, and additional paid-in capital of \$340,000. During Year 2, Panda reacquired 4,000 shares at \$18 per share under the cost method and later retired them. What amount should Panda report as additional paid-in capital in its December 31, Year 2, balance sheet?

- \$256,000
  > This debits APIC for the \$16,000 difference, as if the shares had cost more than their original issue price: \$340,000 - \$68,000 - \$16,000 = \$256,000. They cost less, so the difference is credited to APIC.
- \$272,000
  > This removes the original APIC on the retired shares (\$340,000 - \$68,000) but leaves out the \$16,000 credit for the excess of their original issue price over their cost, as if it went to retained earnings or income.
- [o] \$288,000
  > Retirement removes the \$68,000 of original APIC on the 4,000 shares (\$17 each) and credits APIC for the \$16,000 by which their \$88,000 original issue price exceeded their \$72,000 cost.
- \$340,000
  > This treats the shares as still held in treasury. The cost method leaves APIC alone when shares are reacquired, but retirement removes their par and original APIC.

Panda retires 4,000 shares that cost \$72,000 (4,000 × \$18) and were originally issued for \$88,000 (4,000 × \$22):

```journal
Dr. Common Stock[e] 20,000
Dr. APIC (Common)[e] 68,000
    Cr. Treasury Stock[ce] 72,000
    Cr. APIC (Retirement of Stock)[e] 16,000
```

APIC is \$340,000 - \$68,000 + \$16,000 = \$288,000. Neither net income nor retained earnings is affected by the retirement.

```drawing
id: FIG-FAR-00825
# Retiring cheap shares leaves some of their APIC behind
text: A running total: January 1, $340,000; APIC on 4,000 shares, minus $68,000; bought back for $4 less, plus $16,000; December 31, $288,000. The shares were sold at $22 and bought back at $18.
bridge h=360 min=200000 $
- (start) January 1 | 340000
- APIC on // 4,000 shares | -68000
- Bought back // for $4 less | +16000
- (total) December 31 | 288000
small The columns start at $200,000. The shares were sold at $22 and bought back at $18.
[phone]
table | Amount
- January 1 | $340,000
- APIC on 4,000 shares | (68,000)
- Bought back for $4 less | 16,000
- (total) December 31 | $288,000
small The shares were sold at $22 and bought back at $18.
```

</MultipleChoice>

### Par Value Method {/* #par-value-method */}

<Picture name="far/9.3/shred-shares" />

The par value method treats a repurchase as if the shares were retired. Treasury stock is recorded at **par value**, and the original APIC on those shares is removed. If the purchase price is **below** the original issue price, the difference is credited to **APIC (Treasury Stock)**. If the purchase price **exceeds** the original issue price, the excess is charged **first to any existing credit balance in APIC (Treasury Stock)** (from earlier treasury stock transactions of the same class of stock), and only any remaining excess is debited to **Retained Earnings**.

Grizzly Inc. reacquires 500 shares of its own \$10 par common stock, originally issued at \$28 per share, at \$32 per share, when it has an existing \$500 credit balance in APIC (Treasury Stock). The purchase price exceeds the original issue price by \$2,000 (500 × \$4), so Grizzly uses up the \$500 of APIC (Treasury Stock) first and debits the remaining \$1,500 to Retained Earnings:

```journal
Dr. Treasury Stock[ce]           5,000
Dr. APIC (Common)[e]             9,000
Dr. APIC (Treasury Stock)[e]       500
Dr. Retained Earnings[e]         1,500
    Cr. Cash[a]                     16,000
```

If Grizzly had no existing balance in APIC (Treasury Stock), the full \$2,000 excess would be debited to Retained Earnings.

Reissuance is then treated like a **new issuance**: credit Treasury Stock for par and APIC for the excess. Grizzly reissues 300 of the treasury shares at \$36 per share:

```journal
Dr. Cash[a]                     10,800
    Cr. Treasury Stock[ce]           3,000
    Cr. APIC (Common)[e]             7,800
```

| Feature                    | Cost Method               | Par Value Method               |
| -------------------------- | ------------------------- | ------------------------------ |
| Treasury stock recorded at | Reacquisition cost        | Par value                      |
| APIC affected at purchase? | No                        | Yes, original APIC removed     |
| Total equity after purchase | Reduced by the cost paid | Reduced by the cost paid       |
| Presentation               | Single deduction at the end of equity | Deduction from capital stock, with APIC already adjusted |

<MultipleChoice id="MCQ-FAR-00463">

Bear Co. originally issued its \$5 par common stock at \$18 per share. During Year 2, Bear reacquired 2,000 of its shares at \$25 per share and later reissued 1,000 of them at \$30 per share. Bear uses the par value method for treasury stock. What amount should Bear charge to retained earnings as a result of these transactions?

- \$0
  > This applies the cost method, under which retained earnings is charged only when treasury shares are reissued below cost and the APIC from treasury stock is used up. Under the par value method, the excess of cost over the original issue price is charged at reacquisition.
- \$7,000
  > This charges retained earnings only for the 1,000 shares still in treasury at year-end (1,000 × \$7). The charge is made when the shares are reacquired, for all 2,000 of them, and the later reissuance does not reverse it.
- \$9,000
  > This treats the \$5,000 by which the reissue price exceeds the \$25 cost as a credit to retained earnings: \$14,000 - \$5,000 = \$9,000. Under the par value method, a reissuance is recorded like a new issuance, and the excess over par goes to APIC.
- [o] \$14,000
  > At reacquisition, the \$7 by which the \$25 cost exceeds the \$18 original issue price is charged to retained earnings for each of the 2,000 shares.

Under the par value method, treasury stock is recorded at par, the original APIC on the shares is removed, and the excess of cost over the original issue price is charged to retained earnings:

```journal
Dr. Treasury Stock[ce] 10,000
Dr. APIC (Common)[e] 26,000
Dr. Retained Earnings[e] 14,000
    Cr. Cash[a] 50,000
```

The reissuance is recorded like a new issuance and does not affect retained earnings:

```journal
Dr. Cash[a] 30,000
    Cr. Treasury Stock[ce] 5,000
    Cr. APIC (Common)[e] 25,000
```

```drawing
id: FIG-FAR-00826
# The price above $18 a share goes to retained earnings
text: A bar. Paid for 2,000 shares: $50,000, or $25 a share: $10,000 (par, $5), $26,000 (the APIC on them, $13) and $14,000 (the rest, $7).
stack max=50000 Paid for 2,000 shares: $50,000, or $25 a share
- gray 10000 $10,000 ;; Par, $5
- dark 26000 $26,000 ;; The APIC on them, $13
- green 14000 $14,000 ;; The rest, $7
```

</MultipleChoice>

---

## Distributions to Shareholders {/* #distributions-to-shareholders */}

### Cash Dividends {/* #cash-dividends */}

Three dates matter for a cash dividend:

| Date | Event | Journal Entry? |
|---|---|---|
| **Declaration date** | Board declares the dividend; a liability is created | Yes |
| **Record date** | Determines which shareholders receive the dividend | No |
| **Payment date** | Cash is distributed to shareholders | Yes |

On March 1, Bear Co. declares a \$2.00 per share cash dividend on 50,000 shares outstanding, payable April 15 to shareholders of record on March 20:

```journal
Mar 1
Dr. Retained Earnings (or Dividends Declared)[Retained Earnings=e, Dividends Declared=ce]  100,000
    Cr. Dividends Payable[l]                       100,000
```

```journal
Apr 15
Dr. Dividends Payable[l]        100,000
    Cr. Cash[a]                     100,000
```

Nothing is recorded on March 20. That date only settles who will be paid: someone who buys shares after it does not receive this dividend, although the cash has not left yet.

```drawing
id: FIG-FAR-00204
# Bear owes the dividend from the declaration date
text: A timeline from March 1, when the board declares the dividend and the entry records a $100,000 liability, to March 20, the record date, which has no entry, to April 15, when the cash is paid. Bear owes $100,000 for the whole time between the first date and the last.
slide: far/9.4/dates/2
timeline 0..45 pad=170
- 0 w=340 March 1: declared ;; Entry
- 19 w=360 March 20: record date ;; No entry
- 45 w=340 April 15: paid ;; Entry
- span green 0..45 Dividends payable: $100,000
```

<MultipleChoice id="MCQ-FAR-00464">

On December 15, Year 2, Bear Co. declared a cash dividend of \$1.50 per share on its \$1 par common stock, payable on January 20, Year 3, to stockholders of record on January 5, Year 3, and a 10% stock dividend, distributable on February 10, Year 3. Bear has issued 90,000 shares, of which 10,000 are in treasury. What amount should Bear report as dividends payable in its December 31, Year 2, balance sheet?

- \$0
  > This waits for the record date or the payment date. The liability arises on the declaration date, December 15, Year 2; the record date only identifies who will be paid.
- [o] \$120,000
  > The 80,000 shares outstanding (90,000 issued less 10,000 in treasury) times \$1.50, a liability from the declaration date.
- \$128,000
  > This adds the \$8,000 par value of the 8,000 shares in the stock dividend: \$120,000 + \$8,000 = \$128,000. Common stock dividend distributable is reported in equity, because the stock dividend will never be settled with assets.
- \$135,000
  > This pays the dividend on all 90,000 shares issued (90,000 × \$1.50). Treasury shares are not outstanding and receive no dividends.

A cash dividend becomes a liability when the board declares it. At December 31, Year 2, Bear owes \$1.50 on each of its 80,000 outstanding shares, \$120,000:

```journal
Dec 15, Year 2
Dr. Retained Earnings[e] 120,000
    Cr. Dividends Payable[l] 120,000
```

The stock dividend of 8,000 shares (10% of 80,000) is recorded within equity, so it adds nothing to liabilities.

```drawing
id: FIG-FAR-00827
# Bear owes cash only on shares that others hold
text: A bar. Issued: 90,000 shares: 80,000 (outstanding: $1.50 each, or $120,000) and 10,000 (treasury: none). The stock dividend is paid in shares, so it is not a liability.
stack max=90000 Issued: 90,000 shares
- green 80000 80,000 ;; Outstanding: $1.50 each, or $120,000
- (hatch) 10000 10,000 ;; Treasury: none
small The stock dividend is paid in shares, so it is not a liability.
```

</MultipleChoice>

#### Liquidating Dividends {/* #liquidating-dividends */}

<Picture name="oil-pump" />

Most dividends distribute earnings, so they are charged to retained earnings. A **liquidating dividend** instead returns part of the stockholders' investment, and it is charged to paid-in capital, usually APIC. A dividend is liquidating to the extent that it exceeds retained earnings, or when the board declares it as a return of capital. Mining and oil companies sometimes pay dividends equal to net income plus depletion; the part based on depletion is liquidating. Because stockholders could otherwise mistake a return of their capital for a share of profits, the company tells them how much of each dividend is liquidating.

Kodiak Corp. has retained earnings of \$300,000 and APIC of \$900,000 when it declares a cash dividend of \$400,000. The first \$300,000 distributes earnings, and the other \$100,000 is a liquidating dividend:

```journal
Dr. Retained Earnings[e]               300,000
Dr. Additional Paid-in Capital[e]      100,000
    Cr. Dividends Payable[l]               400,000
```

Either way, total stockholders' equity falls by the full \$400,000, and a liability arises on the declaration date. The liquidating part changes only which component of equity absorbs the dividend.

<MultipleChoice id="MCQ-FAR-00465">

On December 20, Year 2, before declaring any dividends for the year, Kodiak Corp. had 330,000 shares of common stock issued, of which 30,000 were held in treasury. Its retained earnings were \$250,000, and its additional paid-in capital was \$800,000. That day, Kodiak's board declared a cash dividend of \$1.20 per share, payable on January 15, Year 3. What amount should Kodiak debit to additional paid-in capital for the dividend?

- \$0
  > This charges the whole dividend to retained earnings, leaving a deficit. Only \$250,000 of retained earnings is available; the rest of the dividend returns paid-in capital.
- [o] \$110,000
  > The \$360,000 dividend on 300,000 outstanding shares exceeds retained earnings by \$110,000, and that excess is a liquidating dividend charged to APIC.
- \$146,000
  > This pays the dividend on all 330,000 issued shares, \$396,000 (330,000 × \$1.20), and charges the \$146,000 above retained earnings to APIC. Treasury shares are not outstanding and receive no dividends, so the dividend is \$360,000.
- \$360,000
  > This charges the whole dividend to APIC. A dividend is liquidating only to the extent that it exceeds retained earnings, so the first \$250,000 distributes earnings.

The dividend is \$1.20 × 300,000 outstanding shares (330,000 issued less 30,000 in treasury) = \$360,000. Retained earnings absorbs \$250,000, and APIC the remaining \$110,000:

```journal
Dec 20, Year 2
Dr. Retained Earnings[e] 250,000
Dr. Additional Paid-in Capital[e] 110,000
    Cr. Dividends Payable[l] 360,000
```

The \$360,000 of dividends payable is a current liability at December 31, Year 2.

```drawing
id: FIG-FAR-00828
# When retained earnings runs out, APIC pays the rest
text: A bar. 300,000 shares at $1.20: $360,000: $250,000 (all of retained earnings) and $110,000 (APIC).
stack max=360000 300,000 shares at $1.20: $360,000
- gray 250000 $250,000 ;; All of retained earnings
- green 110000 $110,000 ;; APIC
```

</MultipleChoice>

### Property Dividends {/* #property-dividends */}

A **property dividend** distributes noncash assets. The asset is first **remeasured to fair value** on the declaration date, with the gain or loss recognized in income, and the dividend is then recorded at that fair value. Cub Entertainment declares a dividend of investments with a carrying amount of \$60,000 and a fair value of \$75,000:

```journal
Dr. Investments[a]              15,000
    Cr. Gain on Appreciation of Investments[g]  15,000
```

```journal
Dr. Retained Earnings[e]        75,000
    Cr. Property Dividends Payable[l] 75,000
```

On the payment date, Cub debits Property Dividends Payable and credits Investments for \$75,000.

<MultipleChoice id="MCQ-FAR-00466">

On November 1, Year 2, Kodiak Corp.'s board declared a property dividend of land that Kodiak held as an investment, to be distributed on January 15, Year 3. On November 1, the land had a carrying amount of \$140,000 and a fair value of \$200,000. What amount should Kodiak report as a gain in its Year 2 income statement, and what amount should it debit to retained earnings for the dividend, respectively?

- \$0; \$140,000
  > This records the dividend at the land's carrying amount. A property dividend is measured at the fair value of the asset distributed, so the land is first remeasured to fair value.
- \$0; \$200,000
  > This records the dividend at fair value but leaves the \$60,000 increase out of income, as if it were part of a transaction with owners. The remeasurement gain on the land is reported in income.
- \$60,000; \$140,000
  > This recognizes the gain but records the dividend at the old carrying amount. Once the land is remeasured, the dividend is recorded at its \$200,000 fair value.
- [o] \$60,000; \$200,000
  > The land is remeasured to its \$200,000 fair value on the declaration date, with a \$60,000 gain in income, and the dividend is recorded at that fair value.

On the declaration date, Kodiak remeasures the land and records the dividend at fair value:

```journal
Nov 1, Year 2
Dr. Land[a] 60,000
    Cr. Gain on Appreciation of Land[g] 60,000
```

```journal
Nov 1, Year 2
Dr. Retained Earnings[e] 200,000
    Cr. Property Dividends Payable[l] 200,000
```

Retained earnings fall by a net \$140,000, the land's original carrying amount, but the gain and the dividend are reported separately. On January 15, Year 3, Kodiak debits Property Dividends Payable and credits Land for \$200,000.

```drawing
id: FIG-FAR-00829
# The land leaves at $200,000, after a $60,000 gain
text: A bar. The dividend, at fair value: $200,000: $140,000 (what the books said) and $60,000 (gain, in net income).
stack max=200000 The dividend, at fair value: $200,000
- gray 140000 $140,000 ;; What the books said
- green 60000 $60,000 ;; Gain, in net income
```

</MultipleChoice>

### Stock Dividends {/* #stock-dividends */}

<Picture name="far/9.4/extra-share" />

A **stock dividend** distributes additional shares to existing shareholders. No assets leave the corporation, and each shareholder's percentage ownership is unchanged; the dividend simply moves an amount from retained earnings to contributed capital. How much it moves depends on the size of the dividend.

A **small stock dividend** (less than 20% to 25% of the shares outstanding) is recorded at the **fair value** of the shares distributed, on the theory that it is small enough not to affect the market price. Cub Entertainment has 100,000 shares outstanding (\$1 par, market price \$30) and declares a 10% stock dividend of 10,000 shares:

```journal
Dr. Retained Earnings[e]        300,000
    Cr. Common Stock Dividend Distributable[e]  10,000
    Cr. APIC (Common)[e]                     290,000
```

When the shares are distributed, Cub debits Common Stock Dividend Distributable and credits Common Stock for \$10,000. Between declaration and distribution, Common Stock Dividend Distributable is reported in **equity**, not as a liability, because the company will never pay out assets to settle it.

<RealExample logos="tootsie-roll" title="A 3% stock dividend every year">

Tootsie Roll, the candy maker, pays a small stock dividend every year: 3 new shares for every 100. In 2025, that was about 2.1 million shares, and it moved [\$66.4 million out of retained earnings](https://www.sec.gov/Archives/edgar/data/98677/000110465926021621/R3.htm) and into [common stock and paid-in capital](https://www.sec.gov/Archives/edgar/data/98677/000110465926021621/R12.htm). That is more than twice the \$26.0 million of cash dividends for the year. The cash dividends lowered total equity, and the stock dividend did not.

</RealExample>

A **large stock dividend** (more than 20% to 25%) is likely to reduce the market price per share, much like a split, so it is recorded at **par value** only. If Cub instead declares a 50% stock dividend of 50,000 shares, it debits Retained Earnings and credits Common Stock Dividend Distributable for \$50,000 (50,000 × \$1).

```drawing
id: FIG-FAR-00205
# Five times the shares for a sixth of the amount
text: What each of Cub's two dividends takes out of retained earnings. The 10% dividend, 10,000 shares at their $30 fair value, takes $300,000. The 50% dividend, 50,000 shares at their $1 par value, takes $50,000.
slide: far/9.4/large/3
stack max=300000 Small, 10%: 10,000 shares at their $30 __fair value__
- gray 300000 $300,000
stack max=300000 Large, 50%: 50,000 shares at their $1 __par value__
- green 50000 $50,000
```

<MultipleChoice id="MCQ-FAR-00467">

Cub Entertainment has 200,000 shares of \$2 par common stock outstanding, originally issued at \$10 per share. On the declaration date, when the stock's market price is \$18 per share, Cub declares a 15% stock dividend. After the shares are distributed, the market price settles at \$16 per share. What amount, if any, should Cub debit to retained earnings for the stock dividend?

- \$0
  > This treats the stock dividend like a stock split, which needs only a memo entry. A stock dividend moves an amount from retained earnings to paid-in capital.
- \$60,000
  > This is the par value of the 30,000 new shares, the measure for a large stock dividend. A 15% dividend is small, so it is recorded at fair value.
- \$480,000
  > This is only the excess of fair value over par, the credit to APIC. The debit to retained earnings is the full fair value of the shares distributed.
- [o] \$540,000
  > A 15% dividend is a small stock dividend, recorded at the fair value of the 30,000 new shares on the declaration date: 30,000 × \$18.

A stock dividend of less than 20% to 25% of the shares outstanding is small and is recorded at the fair value of the shares on the declaration date. Cub distributes 200,000 × 15% = 30,000 shares, so it debits retained earnings for \$540,000 and credits common stock dividend distributable for par (\$60,000) and APIC for the rest (\$480,000). The \$10 original issue price and the \$16 price after distribution are not used.

```journal
Dr. Retained Earnings[e] 540,000
    Cr. Common Stock Dividend Distributable[e] 60,000
    Cr. APIC (Common)[e] 480,000
```

```drawing
id: FIG-FAR-00830
# The price on the declaration date is the one that counts
text: A timeline of the stock's price. It is $10 when the shares are issued, $18 when the stock dividend is declared, and $16 after the new shares are distributed. The $18 counts: 30,000 shares at $18 is $540,000.
timeline 0..10
- 0 w=300 Issued ;; $10
- 6 w=300 Declared ;; __$18__
- 9 w=300 Distributed ;; $16
small 15% is a small stock dividend: 30,000 shares at $18 is $540,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00468">

Cub Entertainment has 300,000 shares of \$2 par common stock outstanding, originally issued at \$12 per share. When the market price is \$40 per share, Cub declares a 30% stock dividend. What amount, if any, should Cub credit to additional paid-in capital for the stock dividend?

- [o] \$0
  > A 30% dividend is a large stock dividend, recorded at the par value of the new shares. Retained earnings is debited and common stock dividend distributable is credited for \$180,000, and APIC is not affected.
- \$180,000
  > This is the par value of the 90,000 new shares. It is the right measure for a large stock dividend, but it is credited to common stock dividend distributable, not to APIC.
- \$900,000
  > This uses the \$12 original issue price, crediting APIC for \$10 a share above par (90,000 × \$10). A stock dividend brings in no new capital, and the original issue price is not used.
- \$3,420,000
  > This records the dividend at its \$3,600,000 fair value (90,000 × \$40) and credits APIC for the excess over par (\$3,600,000 - \$180,000), the treatment for a small stock dividend. A 30% dividend is large, so it is recorded at par.

A stock dividend of more than 20% to 25% of the shares outstanding is likely to reduce the market price per share, much like a split, so it is recorded at par value only. Cub distributes 300,000 × 30% = 90,000 shares:

```journal
Dr. Retained Earnings[e] 180,000
    Cr. Common Stock Dividend Distributable[e] 180,000
```

When the shares are distributed, Cub debits common stock dividend distributable and credits common stock for \$180,000.

```drawing
id: FIG-FAR-00831
# At 30%, only the par moves out of retained earnings
text: A table. Recorded at, Small: under 20% to 25%: Fair value, $40; Large: 30% here: Par, $2. Credited to APIC, Small: under 20% to 25%: Everything above par; Large: 30% here: Nothing.
table The new shares are | Small: under 20% to 25% | Large: 30% here
- Recorded at | Fair value, $40 | Par, $2
- Credited to APIC | Everything above par | __Nothing__
[phone]
table | Small | Large
- Recorded | Fair value | Par
- APIC | The rest | __Nothing__
```

</MultipleChoice>

### Stock Splits {/* #stock-splits */}

A **stock split** increases the number of shares outstanding and reduces the par value per share in proportion, so total par value does not change. **No journal entry is required**; only a memo entry is made. Grizzly Inc. has 100,000 shares of \$10 par common stock outstanding and declares a 2-for-1 split:

| | Before Split | After Split |
|---|--:|--:|
| Shares outstanding | 100,000 | 200,000 |
| Par value per share | \$10 | \$5 |
| Total par value | \$1,000,000 | \$1,000,000 |

<RealExample logos="sherwin-williams" title="Three times the shares at a third of the par">

<Picture name="paint-cans" />

In March 2021, the paint maker Sherwin-Williams split its stock 3 for 1 and [cut the par value](https://www.sec.gov/Archives/edgar/data/89800/000119312521067572/d133201d8k.htm) of each share from \$1.00 to 33 1/3 cents. Three times the shares at a third of the par is the same total, so common stock on its [balance sheet](https://www.sec.gov/Archives/edgar/data/89800/000008980021000016/R5.htm) was about \$90 million both before and after the split.

</RealExample>

If the par value is **not** changed, the transaction is a stock split effected in the form of a dividend: the par value of the new shares is transferred to Common Stock, from Retained Earnings, as for a large stock dividend, or from Additional Paid-in Capital. Total stockholders' equity does not change either way.

<RealExample logos="walmart" title="A 3-for-1 split that kept the par value">

Walmart used the paid-in capital when it [split its stock 3 for 1](https://www.sec.gov/Archives/edgar/data/104169/000010416924000056/R9.htm) in February 2024 and kept the par value at \$0.10 a share.

</RealExample>

| Type                                 | Assets Leave? | Retained Earnings Impact           | Shares Change? | Par Value Change? |
| ------------------------------------ | ------------- | ---------------------------------- | -------------- | ----------------- |
| Cash dividend                        | Yes           | Decrease (amount declared)         | No             | No                |
| Property dividend                    | Yes           | Decrease (fair value of property)  | No             | No                |
| Small stock dividend (under 20%-25%) | No            | Decrease (fair value of new shares) | Increase      | No                |
| Large stock dividend (over 20%-25%)  | No            | Decrease (par value of new shares) | Increase       | No                |
| Stock split                          | No            | No change                          | Increase       | Decrease          |

:::tip[Stock dividend or stock split?]

A small stock dividend transfers fair value from retained earnings to paid-in capital. A large stock dividend transfers par value. A stock split changes the number of shares and the par value but transfers nothing. In all three cases, total stockholders' equity is unchanged. For EPS, the new shares from any of them are treated as outstanding from the beginning of the earliest period presented (see [Stock Dividends and Stock Splits](../specialized-reporting/public-company-reporting.md#stock-dividends-and-stock-splits) in the EPS chapter).

:::

<MultipleChoice id="MCQ-FAR-00469">

Grizzly Inc. has 100,000 shares of \$10 par common stock outstanding, and the stock trades well above par. Grizzly also holds treasury shares that it bought under the cost method. Which of the following transactions would decrease Grizzly's total stockholders' equity?

- [o] Declaring a cash dividend payable next month
  > Declaration creates a liability and reduces retained earnings, so equity falls on the declaration date, not when the cash is paid.
- Declaring a 15% stock dividend on common stock
  > A stock dividend moves an amount from retained earnings to paid-in capital. No assets leave and no liability arises, so total equity is unchanged.
- Declaring a 2-for-1 split that halves par value
  > A split changes the number of shares and the par value per share but transfers nothing between accounts, so total equity is unchanged.
- Reissuing treasury stock at a price below its cost
  > Reissuing treasury stock brings in cash and removes part of the deduction for treasury stock, so equity rises by the proceeds. The shortfall below cost only shifts amounts within equity.

Total stockholders' equity falls only when the corporation gives up assets or takes on a liability to its owners, or reports a loss. Declaring a cash dividend creates a liability (Dividends Payable) and reduces retained earnings. Stock dividends and splits rearrange equity without changing the total, and reissuing treasury shares increases equity by the cash received, whatever the price.

```drawing
id: FIG-FAR-00832
# Only the cash dividend leaves Grizzly owing something
text: A table. Cash dividend declared: Falls. 15% stock dividend: The same. 2-for-1 split: The same. Treasury shares sold below cost: Rises by the cash.
table Transaction | Total equity
- Cash dividend declared | __Falls__
- 15% stock dividend | The same
- 2-for-1 split | The same
- Treasury shares sold below cost | Rises by the cash
[phone]
table Transaction | Equity
- Cash dividend declared | __Falls__
- 15% stock dividend | The same
- 2-for-1 split | The same
- Treasury shares sold | Rises
```

</MultipleChoice>

---

## Retained Earnings {/* #retained-earnings */}

Retained earnings is the corporation's cumulative net income since inception, less cumulative dividends declared, plus or minus prior period adjustments:

$$\text{Ending RE} = \text{Beginning RE} + \text{Net income} - \text{Dividends declared} \pm \text{Prior period adjustments}$$

As the treasury stock entries showed, retained earnings also absorbs certain charges from equity transactions once the related APIC is used up.

### Prior Period Adjustments {/* #prior-period-adjustments */}

**Prior period adjustments** correct errors in previously issued financial statements. The correction is reported, net of tax, as an adjustment to the **beginning balance** of retained earnings for the earliest period presented, and any prior periods presented are restated.

Bear Co. discovers in Year 3 that it failed to record \$30,000 of depreciation expense in Year 1. Its tax return correctly deducted the depreciation, and the tax rate is 25%. Because book income was overstated, Bear recorded \$7,500 too much deferred tax expense and a deferred tax liability it should not have. The correction is:

```journal
Dr. Retained Earnings[e]        22,500
Dr. Deferred Tax Liability[l]    7,500
    Cr. Accumulated Depreciation[ca] 30,000
```

The retained earnings adjustment is the error net of tax: \$30,000 × (1 - 0.25) = \$22,500. If the depreciation had also been omitted from the tax return, the \$7,500 debit would go to Income Tax Refund Receivable instead. Error corrections are covered fully in [Accounting Changes and Error Corrections](../special-topics-and-transactions/accounting-changes-and-error-corrections.md).

<MultipleChoice id="MCQ-FAR-00470">

Bear Co. presents comparative financial statements for Year 2 and Year 3. While preparing its Year 3 statements, Bear discovers that it failed to record \$40,000 of depreciation expense in Year 1, a material error. Its Year 1 income tax return correctly deducted the depreciation, and its income tax rate is 25%. How should Bear report the correction in its Year 3 comparative financial statements?

- [o] \$30,000 decrease in retained earnings at January 1, Year 2
  > The error is corrected, net of tax, in the opening retained earnings of the earliest period presented, which is Year 2.
- \$30,000 decrease in retained earnings at January 1, Year 3
  > This adjusts only the current year's opening balance. When comparative statements are presented, the adjustment is made to the opening balance of the earliest period presented, and Year 2 is restated.
- \$40,000 decrease in retained earnings at January 1, Year 2
  > This ignores the tax effect. Because the tax return correctly deducted the depreciation, Bear recorded \$10,000 too much deferred tax, so retained earnings falls by only \$30,000.
- \$40,000 of additional depreciation expense in Year 3
  > This runs the correction through the current year's income. An error in previously issued statements is corrected as a prior period adjustment to retained earnings, not in current net income.

A prior period adjustment is reported, net of tax, as an adjustment to the beginning balance of retained earnings for the earliest period presented, and any prior periods presented are restated. The omitted depreciation overstated Year 1 income by \$40,000 before tax and by \$30,000 after the \$10,000 tax effect (\$40,000 × 25%), so Bear reduces retained earnings at January 1, Year 2, by \$30,000:

```journal
Dr. Retained Earnings[e] 30,000
Dr. Deferred Tax Liability[l] 10,000
    Cr. Accumulated Depreciation[ca] 40,000
```

```drawing
id: FIG-FAR-00833
# The fix goes in just before the first year shown
text: A timeline of Years 1 to 3. The $40,000 error, or $30,000 after tax, was made in Year 1, which the statements do not show. Retained earnings is reduced by $30,000 at January 1, Year 2, where the years shown begin.
timeline 1..4
- 1.4 ^ w=420 The error ;; $40,000, or $30,000 after tax
- 2 w=480 January 1, Year 2 ;; Retained earnings -$30,000
- span gray 1..2 Year 1: not shown
- span green 2..4 Years 2 and 3: shown
```

</MultipleChoice>

### Appropriations {/* #appropriations */}

<Picture name="ski-build" />

The board of directors may **appropriate** (restrict) part of retained earnings for a specific purpose, such as plant expansion or to signal a loan covenant restriction. Appropriated retained earnings are still part of total retained earnings, and the appropriation sets aside no cash or other asset. It is simply a reclassification within equity that tells readers those earnings are not available for dividends.

<MultipleChoice id="MCQ-FAR-00471">

Kodiak Corp. reported retained earnings of \$500,000 at December 31, Year 2. In Year 3, it discovered that it had recorded \$20,000 of Year 2 depreciation twice, an error also made on its tax return. The tax rate is 25%. Correct Year 3 net income was \$120,000, cash dividends declared were \$30,000, and \$50,000 of retained earnings was appropriated for a plant expansion. What amount should Kodiak report as total retained earnings at December 31, Year 3?

- \$555,000
  > This subtracts the \$50,000 appropriation: \$605,000 - \$50,000 = \$555,000. An appropriation restricts part of retained earnings but leaves the total unchanged.
- \$590,000
  > This omits the prior period adjustment: \$500,000 + \$120,000 - \$30,000 = \$590,000. Correcting the overstated Year 2 depreciation increases beginning retained earnings, net of the extra tax owed.
- [o] \$605,000
  > The \$500,000 opening balance, plus the \$15,000 correction (\$20,000 less 25% tax), plus \$120,000 of net income, less \$30,000 of dividends.
- \$610,000
  > This adds the correction before tax: \$500,000 + \$20,000 + \$120,000 - \$30,000 = \$610,000. Correcting the same error on the tax return creates \$5,000 of additional Year 2 tax, so retained earnings increase by \$15,000.

| Kodiak Corp. retained earnings, Year 3 | Amount |
|---|---:|
| Balance, January 1, as originally reported | \$500,000 |
| Correction of Year 2 depreciation error, net of \$5,000 tax | 15,000 |
| Balance, January 1, as adjusted | 515,000 |
| Net income | 120,000 |
| Cash dividends declared | (30,000) |
| **Balance, December 31** | **\$605,000** |

Of the \$605,000, \$50,000 is appropriated for the plant expansion and \$555,000 is unappropriated.

```drawing
id: FIG-FAR-00834
# Setting earnings aside does not lower the total
text: A bar. Retained earnings, December 31: $605,000: $555,000 (free to use) and $50,000 (for the plant). $515,000 + $120,000 - $30,000 = $605,000.
stack max=605000 Retained earnings, December 31: $605,000
- green 555000 $555,000 ;; Free to use
- gray 50000 $50,000 ;; For the plant
small $515,000 + $120,000 - $30,000 = $605,000.
```

</MultipleChoice>

### Changes in Accounting Principle {/* #changes-in-accounting-principle */}

Prior period adjustments are not the only items that change the beginning balance of retained earnings. A **change in accounting principle**, such as a switch from the weighted-average inventory method to FIFO, does too. It is applied **retrospectively**: the statements for every period presented are restated as if the new principle had always been used, and the cumulative effect on all earlier periods, net of tax, adjusts the beginning retained earnings of the earliest period presented. The cumulative effect never passes through the current year's net income.

A **change in accounting estimate**, such as a new useful life or a new warranty cost rate, works the other way. It is applied prospectively, in the current and future periods, and beginning retained earnings is never adjusted for it. A change in depreciation method is treated the same way, as a change in estimate effected by a change in principle.

Panda Industries presents single-year statements and switches from weighted-average to FIFO at the start of Year 3. Its inventory at December 31, Year 2, would have been \$40,000 higher under FIFO, and its tax rate is 25%:

| Panda Industries retained earnings, Year 3 | Amount |
|---|---:|
| Balance, January 1, as previously reported | \$800,000 |
| Cumulative effect of the change to FIFO, net of \$10,000 of tax | 30,000 |
| Balance, January 1, as adjusted | 830,000 |

Net income, dividends, and any charges from treasury stock transactions then follow the adjusted balance.

<MultipleChoice id="MCQ-FAR-00472">

Kodiak Corp., which presents single-year financial statements, reported retained earnings of \$600,000 at January 1, Year 3. That day, it changed from weighted-average to FIFO, under which December 31, Year 2, inventory would have been \$24,000 higher. It also lengthened the useful life of its equipment, which would have lowered prior years' depreciation by \$16,000. The tax rate is 25%. What amount should Kodiak report as adjusted beginning retained earnings for Year 3?

- [o] \$618,000
  > The change to FIFO is applied retrospectively, so its \$24,000 cumulative effect, net of \$6,000 of tax, adjusts the beginning balance. The change in useful life is applied prospectively.
- \$624,000
  > This adds the cumulative effect before tax: \$600,000 + \$24,000 = \$624,000. The adjustment to retained earnings is net of the \$6,000 tax effect.
- \$630,000
  > This also adjusts for the change in useful life, net of tax: \$600,000 + \$18,000 + \$12,000 (\$16,000 × 75%) = \$630,000. A change in estimate is applied prospectively, so depreciation for earlier years is never recomputed.
- \$640,000
  > This adds both effects before tax: \$600,000 + \$24,000 + \$16,000 = \$640,000. Only the change in principle adjusts beginning retained earnings, and it does so net of tax.

The change from weighted-average to FIFO is a change in accounting principle, applied retrospectively. Beginning retained earnings of the earliest period presented, here the only one, absorbs the cumulative effect on prior years: \$24,000 × (1 - 0.25) = \$18,000, so adjusted beginning retained earnings is \$600,000 + \$18,000 = \$618,000. The longer useful life is a change in estimate: Kodiak depreciates the equipment's remaining book value over its new remaining life from Year 3 on. Year 3 net income is added after the adjusted beginning balance.

```drawing
id: FIG-FAR-00835
# One change looks back, and the other looks ahead
text: A timeline split at January 1, Year 3, where retained earnings rises by $18,000. The change to FIFO applies to the years before, as if it was always used. The longer useful life applies from then on.
timeline 0..10
- 5 w=560 January 1, Year 3 ;; Retained earnings +$18,000
- span green 0..5 FIFO: as if it was always used
- span gray 5..10 Longer life: from now on
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00473">

Which of the following changes, all made during Year 3, should Bear Co. report as an adjustment to its beginning retained earnings?

- A change in the estimated useful lives of its delivery trucks
  > A change in useful life is a change in estimate. The remaining book value is depreciated over the new remaining life, and earlier years are not adjusted.
- A change from double-declining-balance to straight-line depreciation
  > A change in depreciation method is a change in estimate effected by a change in principle, so it is applied prospectively, like any change in estimate.
- A change in its estimate of warranty costs, from 2% to 3% of sales
  > A new warranty cost rate is a change in estimate. It affects warranty expense for Year 3 and later, not retained earnings for earlier years.
- [o] A change in its inventory method from FIFO to weighted-average
  > A change in inventory method is a change in accounting principle. It is applied retrospectively, and its cumulative effect on earlier years, net of tax, adjusts beginning retained earnings.

Changes in accounting principle are applied retrospectively, so their cumulative effect on earlier periods adjusts the beginning retained earnings of the earliest period presented. Changes in estimate, including a change in depreciation method, are applied prospectively, in the current and future periods, and never adjust retained earnings.

```drawing
id: FIG-FAR-00836
# A new estimate never reaches back into earlier years
text: A table. Useful lives of trucks, Kind of change: Estimate; Beginning balance: The same. Depreciation method, Kind of change: Estimate; Beginning balance: The same. Warranty rate, Kind of change: Estimate; Beginning balance: The same. Inventory method, Kind of change: Principle; Beginning balance: Adjusted.
table What Bear changed | Kind of change | Beginning balance
- Useful lives of trucks | Estimate | The same
- Depreciation method | Estimate | The same
- Warranty rate | Estimate | The same
- Inventory method | Principle | __Adjusted__
[phone]
table What changed | Kind of change
- Useful lives | Estimate
- Depreciation | Estimate
- Warranty rate | Estimate
- Inventory method | __Principle__
small Only a new principle adjusts the beginning balance.
```

</MultipleChoice>

---

## Book Value Per Share {/* #book-value-per-share */}

**Book value per share** measures the net assets attributable to each share of common stock:

$$\text{Book value per share} = \frac{\text{Total stockholders' equity} - \text{Preferred stock equity}}{\text{Common shares outstanding}}$$

**Preferred stock equity** is the amount preferred stockholders would receive: the call price or liquidation value of the preferred stock (par value if neither applies), plus any dividends in arrears on cumulative preferred stock.

Cub Entertainment reports total stockholders' equity of \$1,200,000 and 50,000 common shares outstanding. It also has 1,000 shares of \$100 par, 8% cumulative preferred stock, callable at \$105, with two years of dividends in arrears (\$16,000):

$$\text{Preferred stock equity} = (1{,}000 \times \$105) + \$16{,}000 = \$121{,}000$$

$$\text{Book value per share} = \frac{\$1{,}200{,}000 - \$121{,}000}{50{,}000} = \$21.58$$

<MultipleChoice id="MCQ-FAR-00474">

At December 31, Year 2, Bear Co. reports total stockholders' equity of \$2,400,000. Its equity includes 5,000 shares of \$100 par, 6% cumulative preferred stock with a liquidation value of \$104 per share, on which one year of dividends is in arrears. Bear has issued 120,000 shares of common stock, of which 20,000 are held in treasury. What is Bear's book value per common share at December 31, Year 2?

- \$15.42
  > This divides by the 120,000 shares issued: \$1,850,000 ÷ 120,000 = \$15.42. Treasury shares are not outstanding, so the denominator is 100,000 shares.
- [o] \$18.50
  > Preferred stock equity is \$550,000 (5,000 × \$104 liquidation value, plus \$30,000 of dividends in arrears), which leaves \$1,850,000 for 100,000 common shares outstanding.
- \$18.70
  > This measures the preferred stock at its \$500,000 par, so preferred stock equity is \$530,000 and (\$2,400,000 - \$530,000) ÷ 100,000 = \$18.70. Preferred stock equity is what the preferred stockholders would receive, here the \$104 liquidation value per share.
- \$18.80
  > This leaves out the dividends in arrears: (\$2,400,000 - \$520,000) ÷ 100,000 = \$18.80. Cumulative preferred stockholders must receive their arrears before common stockholders receive anything, so the arrears belong to preferred stock equity.

Preferred stock equity is \$520,000 (5,000 × \$104) plus one year of arrears, \$30,000 (5,000 × \$100 × 6%), or \$550,000. Book value per common share is (\$2,400,000 - \$550,000) ÷ 100,000 = \$18.50.

```drawing
id: FIG-FAR-00837
# The preferred's share comes out first
text: A bar. Total equity: $2,400,000: $1,850,000 (100,000 common shares: $18.50 each) and $550,000 (preferred). The preferred has $520,000 at $104 a share and $30,000 of arrears.
stack max=2400000 Total equity: $2,400,000
- green 1850000 $1,850,000 ;; 100,000 common shares: $18.50 each
- gray 550000 $550,000 ;; Preferred
small The preferred has $520,000 at $104 a share and $30,000 of arrears.
```

</MultipleChoice>

---

## Noncontrolling Interest {/* #noncontrolling-interest */}

<Picture name="stake" />

When a parent consolidates a subsidiary that it does not wholly own, the portion of the subsidiary's equity that belongs to outside shareholders is reported as **noncontrolling interest (NCI)**. NCI is presented **within equity** in the consolidated balance sheet, separately from the parent's equity, and it increases for the noncontrolling shareholders' share of the subsidiary's net income and decreases for their share of its dividends. [Consolidated Financial Statements](../special-topics-and-transactions/consolidated-financial-statements.md) covers the computations.

---

## Summary {/* #summary */}

| Topic                                  | Key Rule                                                |
| -------------------------------------- | ------------------------------------------------------- |
| Common stock issuance                  | Credit par to Common Stock, excess to APIC; issue costs reduce APIC |
| Noncash issuance                       | Property exchanges: fair value of stock or property, whichever is more readily determinable; nonemployee goods or services (share-based payments): grant-date fair value of equity issued |
| Mandatorily redeemable preferred stock | Classify as a **liability**; dividends are interest expense |
| Cumulative preferred arrears           | Disclose in notes; not a liability until declared       |
| Treasury stock (cost method)           | Record at reacquisition cost; shortfalls on reissue hit APIC (Treasury Stock), then retained earnings |
| Treasury stock (par value method)      | Record at par; remove original APIC at purchase; excess over original issue price reduces APIC (Treasury Stock) first, then retained earnings |
| Small stock dividend                   | Record at **fair value**; debit Retained Earnings       |
| Large stock dividend                   | Record at **par value**; debit Retained Earnings        |
| Stock split                            | Memo entry only; par value decreases, shares increase   |
| Property dividend                      | Remeasure to **fair value**; recognize gain or loss     |
| Prior period adjustment                | Adjust beginning retained earnings, net of tax          |
| Noncontrolling interest                | Report in equity, separate from parent's equity         |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00475">

Bear Co. was incorporated on January 1, Year 1. During Year 1, it had the following equity transactions:

| Date | Transaction |
|---|---|
| February 1 | Issued 50,000 shares of \$1 par common stock for \$20 per share in cash and paid \$15,000 of direct issuance costs |
| May 1 | Issued 2,000 shares of common stock to an attorney for legal services billed at \$40,000, when the stock traded at \$22 per share |
| August 1 | Reacquired 5,000 shares at \$25 per share, accounted for by the cost method |
| November 1 | Reissued 2,000 of the treasury shares at \$28 per share |

Bear's Year 1 net income was \$120,000. What amount should Bear report as additional paid-in capital in its December 31, Year 1, balance sheet?

- \$977,000
  > This leaves out the \$6,000 from reissuing treasury shares above cost, as if it were a gain in income: \$935,000 + \$42,000 = \$977,000. The excess over cost is credited to APIC (Treasury Stock), because no gain is recognized on transactions in a company's own shares.
- \$979,000
  > This records the legal services at the \$40,000 billed, so their APIC is \$38,000 (\$40,000 - \$2,000 par) and the total \$935,000 + \$38,000 + \$6,000 = \$979,000. Stock issued to a nonemployee for services is measured at the fair value of the shares issued, \$44,000.
- [o] \$983,000
  > APIC from the cash issuance, net of issuance costs (\$935,000), from the shares issued for legal services (\$42,000), and from the treasury shares reissued above cost (\$6,000).
- \$998,000
  > This ignores the \$15,000 of issuance costs: \$983,000 + \$15,000 = \$998,000. Direct costs of issuing stock reduce the proceeds, so they are debited to APIC.

| Source of APIC | Amount |
|---|---:|
| Cash issuance: 50,000 × (\$20 - \$1), less \$15,000 of issuance costs | \$935,000 |
| Legal services: 2,000 × (\$22 - \$1) | 42,000 |
| Treasury shares reissued: 2,000 × (\$28 - \$25) | 6,000 |
| **Additional paid-in capital** | **\$983,000** |

The reacquisition itself does not affect APIC under the cost method; the 3,000 shares still in treasury are deducted from equity at their \$75,000 cost. Net income goes to retained earnings.

```drawing
id: FIG-FAR-00838
# New shares are measured from par, and old ones from cost
text: A table. Sold for cash, Price: $20; Measured from: Par, $1; APIC on each: $19. Given for legal work, Price: $22; Measured from: Par, $1; APIC on each: $21. Reissued from treasury, Price: $28; Measured from: Cost, $25; APIC on each: $3. Then the $15,000 of issuance costs comes off.
table Shares | Price | Measured from | APIC on each
- Sold for cash | $20 | Par, $1 | $19
- Given for legal work | $22 | Par, $1 | $21
- Reissued from treasury | $28 | Cost, $25 | $3
small Then the $15,000 of issuance costs comes off.
[phone]
table Shares | Price | Base | APIC
- Sold for cash | $20 | $1 | $19
- For legal work | 22 | 1 | 21
- Reissued | 28 | 25 | 3
small Then the $15,000 of issuance costs comes off.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00476">

On March 1, Year 2, Bear Co., which had 400,000 shares of \$1 par common stock outstanding, issued its stockholders one stock right per share. Ten rights entitle the holder to buy one share for \$24. The stock traded at \$30 that day. Holders exercised 300,000 rights, and the rest expired on June 30, Year 2. What amount should Bear credit to additional paid-in capital as a result of the rights?

- [o] \$690,000
  > The 300,000 rights exercised bought 30,000 shares at \$24. Their \$30,000 of par goes to common stock, and the remaining \$690,000 is APIC.
- \$720,000
  > This credits the whole proceeds to APIC (30,000 × \$24). The \$1 par of each new share is credited to common stock.
- \$870,000
  > This records the new shares at their \$30 market price: 30,000 × (\$30 - \$1) = \$870,000. When rights are exercised, the issuance is recorded at the exercise price, the cash actually received.
- \$920,000
  > This assumes that all 400,000 rights were exercised, for 40,000 shares: 40,000 × (\$24 - \$1) = \$920,000. The 100,000 rights that expired produce no entry, so only 30,000 shares were issued.

Issuing rights to existing stockholders requires only a memo entry. When 300,000 rights were exercised, Bear issued 300,000 ÷ 10 = 30,000 shares for \$24 each:

```journal
Dr. Cash[a] 720,000
    Cr. Common Stock[e] 30,000
    Cr. Additional Paid-in Capital[e] 690,000
```

The rights that expired require no entry.

```drawing
id: FIG-FAR-00839
# Ten rights buy one share, and only if they are used
text: A bar. Rights issued: 400,000: 300,000 (used: 30,000 shares at $24) and 100,000 (expired: no entry). The $720,000 is $30,000 of par and $690,000 of APIC.
stack max=400000 Rights issued: 400,000
- green 300000 300,000 ;; Used: 30,000 shares at $24
- (hatch) 100000 100,000 ;; Expired: no entry
small The $720,000 is $30,000 of par and $690,000 of APIC.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00477">

Polar Co. has 10,000 shares of \$50 par, 6% cumulative preferred stock outstanding, and it had no dividends in arrears at January 1, Year 1. In Year 1, Polar's board declared and paid preferred dividends of \$10,000, and in Year 2 it declared no dividends. Polar's Year 2 net income was \$80,000. What amount of preferred dividends in arrears should Polar disclose at December 31, Year 2?

- \$0
  > This treats the stock as noncumulative. Undeclared dividends on cumulative preferred stock carry forward as dividends in arrears, which are disclosed even though they are not a liability.
- \$20,000
  > This counts only the Year 1 shortfall. Polar declared nothing for Year 2 either, so the full \$30,000 for Year 2 is also in arrears at December 31, Year 2.
- \$30,000
  > This counts only Year 2. Polar paid just \$10,000 of the \$30,000 due for Year 1, and the unpaid \$20,000 carries forward.
- [o] \$50,000
  > The \$20,000 left unpaid for Year 1 plus the full \$30,000 for Year 2.

The annual preferred dividend is 10,000 × \$50 × 6% = \$30,000. Polar paid \$10,000 for Year 1, leaving \$20,000 in arrears, and paid nothing for Year 2, adding \$30,000. The \$50,000 is disclosed in the notes; it becomes a liability only when the board declares it. Net income does not affect the arrears.

```drawing
id: FIG-FAR-00840
# Year 1's missing $20,000 does not go away
text: A bar. Two years at $30,000 a year: $60,000: $10,000 (paid), $20,000 (Year 1, in arrears) and $30,000 (Year 2, in arrears).
stack max=60000 Two years at $30,000 a year: $60,000
- gray 10000 $10,000 ;; Paid
- green 20000 $20,000 ;; Year 1, in arrears
- green 30000 $30,000 ;; Year 2, in arrears
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00478">

In Year 2, a stockholder donated 1,000 shares of Grizzly Inc.'s \$10 par common stock back to Grizzly, when the stock traded at \$40 per share. Grizzly had originally issued the shares at \$15 per share. Later in Year 2, Grizzly sold the shares for \$45 per share. How should Grizzly report the \$45,000 received from the sale?

- [o] As additional paid-in capital
  > Donated shares cost Grizzly nothing, so receiving them requires only a memo entry, and the proceeds of the resale are credited to APIC (Donated Capital).
- As a gain in net income
  > No gain or loss is recognized on transactions in a company's own shares, because they are transactions with owners.
- As an increase in retained earnings
  > Retained earnings comes from earnings, and treasury stock transactions can only charge it, never credit it. The proceeds are contributed capital.
- As common stock and additional paid-in capital
  > This records the sale like a new issuance. The donated shares were issued long ago, and their par is still in common stock, so none of the proceeds goes there.

When a stockholder donates shares, the corporation gives up nothing, so it makes only a memo entry. When it resells them, the whole \$45,000 is credited to APIC (Donated Capital), and total equity rises by the cash received. The \$40,000 market value on the donation date and the \$15 original issue price are not used.

```drawing
id: FIG-FAR-00841
# The shares cost Grizzly nothing, so all $45 is APIC
text: A timeline of the shares. They are issued at $15, donated back when they are worth $40, which takes only a memo entry, and sold at $45, all of which goes to APIC.
timeline 0..10
- 0 w=300 Issued ;; $15 a share
- 5 w=420 Donated ;; Worth $40: a memo entry
- 9 w=420 Sold ;; $45, all to APIC
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00479">

At January 1, Year 2, Grizzly Inc. had 100,000 shares of \$10 par common stock outstanding. On March 1, when the stock traded at \$50 per share, it declared and distributed a 10% stock dividend. On September 1, it carried out a 2-for-1 stock split that reduced the par value to \$5 per share. What amount should Grizzly report as common stock in its December 31, Year 2, balance sheet?

- \$1,000,000
  > This treats the stock dividend like the split, with no transfer to common stock. A stock dividend issues new shares, and their par value is credited to common stock.
- [o] \$1,100,000
  > The stock dividend added 10,000 shares at \$10 par, or \$100,000, and the split changed the number of shares and their par value without changing the total.
- \$1,500,000
  > This credits common stock with the full \$500,000 fair value of the dividend shares. For a small stock dividend, only par goes to common stock, and the excess goes to APIC.
- \$2,200,000
  > This doubles the balance for the split. A split doubles the shares and halves the par value, so total par value does not change.

The 10% stock dividend is small, so Grizzly debits retained earnings for the \$500,000 fair value of the 10,000 new shares (10,000 × \$50) and credits common stock for their \$100,000 par and APIC for \$400,000. The split then turns 110,000 shares of \$10 par into 220,000 shares of \$5 par, still \$1,100,000 in total, and needs only a memo entry.

```drawing
id: FIG-FAR-00842
# The split changes the count and the par, not the total
text: A table. January 1, Shares: 100,000; Par: $10; Common stock: $1,000,000. After the 10% dividend, Shares: 110,000; Par: $10; Common stock: $1,100,000. After the split, Shares: 220,000; Par: $5; Common stock: $1,100,000.
table | Shares | Par | Common stock
- January 1 | 100,000 | $10 | $1,000,000
- After the 10% dividend | 110,000 | $10 | $1,100,000
- After the split | 220,000 | $5 | __$1,100,000__
[phone]
table Shares and par | Common stock
- 100,000 at $10 | $1,000,000
- 110,000 at $10 | 1,100,000
- 220,000 at $5 | __1,100,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00480">

Panda Industries had retained earnings of \$900,000 at January 1, Year 2. During Year 2, it declared a property dividend of land with a carrying amount of \$70,000 and a fair value of \$100,000, declared cash dividends of \$60,000, and appropriated \$100,000 of retained earnings. It also reissued for \$42,000 treasury shares that cost \$50,000, when APIC from treasury stock was \$3,000. Net income, including the gain on remeasuring the land, was \$250,000. What amount should Panda report as total retained earnings at December 31, Year 2?

- \$982,000
  > This charges the whole \$8,000 shortfall on the treasury shares (\$50,000 - \$42,000) to retained earnings, \$3,000 more than the correct charge. The \$3,000 of APIC from treasury stock transactions absorbs it first.
- [o] \$985,000
  > The beginning balance plus net income, less the property dividend at its \$100,000 fair value, the \$60,000 of cash dividends, and the \$5,000 of the treasury stock shortfall left after APIC is used up.
- \$990,000
  > This leaves out the shortfall on the treasury shares. The \$5,000 left after APIC (Treasury Stock) is used up is charged to retained earnings.
- \$1,015,000
  > This records the property dividend at the land's \$70,000 carrying amount, \$30,000 less than its fair value. The land is remeasured to fair value, and the dividend is recorded at \$100,000.

| Panda Industries retained earnings, Year 2 | Amount |
|---|---:|
| Balance, January 1 | \$900,000 |
| Net income | 250,000 |
| Property dividend, at fair value | (100,000) |
| Cash dividends | (60,000) |
| Shortfall on reissued treasury stock, after \$3,000 of APIC | (5,000) |
| **Balance, December 31** | **\$985,000** |

The appropriation leaves the total unchanged: \$100,000 of the balance is appropriated and \$885,000 is unappropriated.

```drawing
id: FIG-FAR-00843
# APIC takes the first $3,000 of the shortfall
text: A bar. The treasury shares sold for $8,000 under cost: $3,000 (APIC, down to zero) and $5,000 (retained earnings). The $100,000 set aside does not change the total.
stack max=8000 The treasury shares sold for $8,000 under cost
- gray 3000 $3,000 ;; APIC, down to zero
- green 5000 $5,000 ;; Retained earnings
small The $100,000 set aside does not change the total.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00481">

At December 31, Year 2, Kodiak Corp. reports total stockholders' equity of \$3,100,000. Its liabilities include \$400,000 of mandatorily redeemable preferred stock. Its equity includes 10,000 shares of \$50 par, 8% noncumulative preferred stock, callable at \$55 per share, on which Kodiak declared no dividends in Year 2. Kodiak has issued 180,000 shares of common stock, of which 10,000 are held in treasury. What is Kodiak's book value per common share at December 31, Year 2?

- \$12.65
  > This also deducts the mandatorily redeemable preferred stock: (\$3,100,000 - \$550,000 - \$400,000) ÷ 170,000 = \$12.65. That stock is a liability, already excluded from the \$3,100,000 of stockholders' equity, so deducting it again counts it twice.
- \$14.76
  > This deducts a year of dividends in arrears, \$40,000 (\$500,000 × 8%): (\$3,100,000 - \$590,000) ÷ 170,000 = \$14.76. The stock is noncumulative, so the undeclared Year 2 dividend is lost and does not belong to preferred stock equity.
- [o] \$15.00
  > Preferred stock equity is the \$550,000 call price (10,000 × \$55), which leaves \$2,550,000 for the 170,000 common shares outstanding.
- \$15.29
  > This measures the preferred stock at its \$500,000 par: (\$3,100,000 - \$500,000) ÷ 170,000 = \$15.29. Preferred stock equity is what the preferred stockholders would receive, here the \$55 call price.

Preferred stock equity is the call price of the noncumulative preferred stock, 10,000 × \$55 = \$550,000, with no arrears. Book value per common share is (\$3,100,000 - \$550,000) ÷ 170,000 shares outstanding (180,000 issued less 10,000 in treasury) = \$15.00. The mandatorily redeemable preferred stock is reported as a liability, so it is not part of stockholders' equity to begin with.

```drawing
id: FIG-FAR-00844
# The redeemable stock was never in the $3,100,000
text: Bars to compare. Total equity: $3,100,000: $2,550,000 (170,000 common shares: $15 each) and $550,000 (preferred, at $55). The stock that Kodiak must redeem: $400,000 (already a liability).
stack max=3100000 Total equity: $3,100,000
- green 2550000 $2,550,000 ;; 170,000 common shares: $15 each
- gray 550000 $550,000 ;; Preferred, // at $55
stack max=3100000 The stock that Kodiak must redeem
- (hatch) 400000 $400,000 ;; Already a liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00482">

Grizzly Inc. owns 75% of the voting stock of Kodiak Corp. and consolidates it. How should Grizzly report the 25% of Kodiak's equity owned by outside stockholders in its consolidated balance sheet?

- As a liability, because it is owed to outside stockholders
  > The noncontrolling stockholders are owners of the consolidated group, not its creditors, and Grizzly owes them no repayment.
- As temporary equity, between liabilities and equity
  > Temporary equity is for stock that its holders can force the issuer to redeem. Nothing here lets the outside stockholders do so.
- Only in the notes to the consolidated statements
  > The noncontrolling interest is part of the equity of the consolidated group, so it appears on the face of the balance sheet, not only in the notes.
- [o] Within equity, separately from Grizzly's own equity
  > The noncontrolling interest is reported in equity in the consolidated balance sheet, apart from the equity attributable to the parent.

Noncontrolling interest is the part of a consolidated subsidiary's equity that the parent does not own. It is presented within equity in the consolidated balance sheet, separately from the parent's equity, because the outside stockholders are owners of the group. It increases for their share of Kodiak's net income and decreases for their share of Kodiak's dividends.

```drawing
id: FIG-FAR-00845
# All of it is equity, but not all of it is Grizzly's
text: A bar. Kodiak's equity, in the consolidated balance sheet: 75% (Grizzly's own) and 25% (noncontrolling interest).
stack max=100 Kodiak's equity, in the consolidated balance sheet
- gray 75 75% ;; Grizzly's own
- green 25 25% ;; Noncontrolling interest
```

</MultipleChoice>
