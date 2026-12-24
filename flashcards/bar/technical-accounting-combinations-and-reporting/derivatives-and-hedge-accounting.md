---
chapter: bar-derivatives-and-hedge-accounting
---

## derivative-characteristics
title: Characteristics of a derivative
section: what-is-a-derivative

Derivative: three characteristics

???

1. An **underlying** and a **notional amount** (or a payment provision).
2. **No or little initial net investment.**
3. **Net settlement:** in cash, through a market mechanism, or by delivering an asset readily convertible to cash.

If any one is missing, the contract is not a derivative.

## normal-purchases-exclusion
title: Contract to buy raw materials
section: what-is-a-derivative

Fixed-price contract for steel to use in production: derivative?

???

**No.** It falls under the exclusion for **normal purchases and normal sales**: contracts to buy or sell something the entity will take or make delivery of in the normal course of business.

## operations-specific-underlying
title: Scope exception new for 2027
section: what-is-a-derivative

2027 derivative exception: pays on a party's own EBITDA or a market index?

???

**The one based on EBITDA.** The exception covers underlyings based on **operations or activities specific to one of the parties**, such as net income, regulatory approval, or a development milestone. It does not cover a market rate, price, or index.

## option-vs-forward
title: Option vs. forward
section: common-derivatives

Purchased option vs. forward contract

???

A purchased option gives the **right, but not the obligation**, to buy (call) or sell (put) at a strike price, and its buyer pays a premium. It protects against an adverse move while keeping the upside.

A forward is a privately negotiated agreement that commits both sides to a set price on a future date.

## bifurcation-criteria
title: When to separate an embedded derivative
section: freestanding-and-embedded-derivatives

Separating an embedded derivative: three conditions

???

1. Its economic characteristics are **not clearly and closely related** to the host's.
2. The hybrid instrument is **not already remeasured at fair value through earnings**.
3. A separate instrument with the same terms **would be a derivative**.

## hybrid-at-fair-value
title: Hybrid carried at fair value
section: freestanding-and-embedded-derivatives

Index-linked bond at fair value through earnings: separate the feature?

???

**No.** The feature is not clearly and closely related to the debt host, but its changes in value are already in earnings, so there is nothing to separate.

## bifurcated-note-entry
title: Issuing a note with a bifurcated feature
section: measuring-a-bifurcated-embedded-derivative

\$3,000,000 note issued at par with a gold-price feature to bifurcate, a liability worth \$120,000.

Issuance entry?

???

The derivative is measured first, at fair value, and the host takes the rest:

```journal
Dr. Cash[a] 3,000,000
Cr. Note Payable[l] 2,880,000
Cr. Embedded Derivative Liability[l] 120,000
```

The \$120,000 discount is amortized to interest expense, and later changes in the derivative's fair value go to earnings.

## undesignated-derivative
title: Derivative with no hedge designation
section: derivatives-without-hedge-accounting

Derivative not designated as a hedge: accounting

???

At **fair value** on the balance sheet, with every change in **earnings** in the period it occurs. This is true of swaps, options, and forwards alike.

## hedge-accounting-requirements
title: Requirements for hedge accounting
section: qualifying-for-hedge-accounting

Hedge accounting: four requirements

???

1. **Formal designation and documentation** at inception.
2. An **eligible hedged item**.
3. An **eligible hedging instrument**, generally a derivative.
4. A hedge expected to be **highly effective**, at inception and on an ongoing basis (in practice, offsetting about 80% to 125%).

## eligible-hedged-item
title: Eligible forecasted transaction
section: qualifying-for-hedge-accounting

Forecasted transaction as hedged item: which hedge?

???

In a **cash flow hedge**, and it must be **probable** and specifically identified. Like any hedged item, it must be exposed to a risk that could affect earnings.

A fair value hedge covers a recognized asset or liability, or a firm commitment.

## hedge-documentation-timing
title: Late hedge documentation
section: qualifying-for-hedge-accounting

Public company swap on January 1, hedge documented in March: accounting until then?

???

**No hedge accounting.** A public business entity must document the relationship at inception; until then, every change in the swap's fair value goes to earnings.

Private companies that are not financial institutions get some relief on timing, such as for a swap under the simplified hedge accounting approach.

## shortcut-method
title: Shortcut method
section: assessing-effectiveness-and-the-shortcut-method

Shortcut method: what it assumes about a swap hedge

???

That the hedge is **perfectly effective**, so no effectiveness testing is needed. The notional amount must match the **principal** of the hedged item, and the swap's fair value must be **zero**.

It still needs formal designation and documentation at inception.

## three-hedge-types
title: Three kinds of hedges
section: three-kinds-of-hedges

Where derivative gains go: fair value, cash flow, net investment hedges

???

- **Fair value hedge:** earnings.
- **Cash flow hedge:** OCI, then reclassified to earnings when the hedged transaction affects earnings.
- **Net investment hedge:** OCI, as part of the cumulative translation adjustment, until the foreign operation is sold or liquidated.

## hedged-item-adjustment
title: Hedged item's carrying amount
section: fair-value-hedges

Hedged item's carrying amount: adjusted in which hedge?

???

**Only a fair value hedge.** The hedged item is adjusted, through earnings, for the change in its fair value caused by the **hedged risk**. The adjustment and the derivative's change go in the same income statement line.

## fair-value-hedge-entries
title: Swap entry in fair value hedge
section: fair-value-hedges

Fair value hedge of a fixed-rate note: the receive-fixed swap rises from zero to \$12,000.

Entry for the swap?

???

```journal
Dr. Interest Rate Swap[a] 12,000
Cr. Gain on Interest Rate Swap[g] 12,000
```

The swap is now an asset, and its gain goes to **earnings**.

## hedged-note-entry
title: Hedged note in fair value hedge
section: fair-value-hedges

Fair value hedge: a fall in market rates raises the hedged fixed-rate note's fair value by \$12,000.

Entry for the note?

???

```journal
Dr. Loss on Hedged Note Payable[lo] 12,000
Cr. Note Payable[l] 12,000
```

The note is a larger liability. Its loss goes to **earnings**, where it offsets the swap's gain.

## fair-value-hedge-interest-cost
title: Interest cost with a fair value hedge
section: fair-value-hedges

\$2,000,000 note at 6% fixed. Matching swap receives 6%, pays SOFR. SOFR for the year is 4.5%.

Total interest cost?

???

**\$90,000:** \$120,000 of interest on the note less a net swap receipt of \$30,000 (1.5% × \$2,000,000).

The cost equals SOFR × \$2,000,000. The fixed-rate debt now behaves like variable-rate debt.

## hedged-afs-bonds
title: Hedged available-for-sale bonds
section: hedging-an-available-for-sale-debt-security

AFS bonds, benchmark rate risk in a fair value hedge. Losses: \$50,000 from the benchmark rate, \$20,000 from credit spread.

Where does each go?

???

- **\$50,000 (hedged risk):** earnings, in the same line as the swap's gain.
- **\$20,000 (other changes):** OCI, under the usual available-for-sale rule.

The bonds are carried at fair value either way.

## cash-flow-hedge-entry
title: Cash flow hedge entry when rates fall
section: cash-flow-hedges

Cash flow hedge of a variable-rate loan: the pay-fixed swap goes from zero to a \$15,000 liability.

Entry?

???

```journal
Dr. Other Comprehensive Income[oci] 15,000
Cr. Interest Rate Swap[l] 15,000
```

The **entire** change goes to OCI, other than any components excluded from the effectiveness assessment. An ineffective portion is no longer measured and recorded separately.

## cash-flow-hedge-interest-cost
title: Interest cost with a cash flow hedge
section: cash-flow-hedges

\$1,000,000 loan at SOFR, cash flow hedge swap pays 5% and receives SOFR. SOFR for the year is 7%.

Net interest expense?

???

**\$50,000.** Interest on the loan is \$70,000. The \$20,000 net swap receipt (2% × \$1,000,000) is reclassified from AOCI and reduces interest expense.

The cost is locked in at 5%.

## swap-for-each-debt
title: Matching the swap to the debt
section: comparing-the-two-interest-rate-swap-hedges

Swap and hedge type: fixed-rate vs. variable-rate debt

???

- **Fixed-rate debt:** receive fixed, pay variable. **Fair value hedge.**
- **Variable-rate debt:** pay fixed, receive variable. **Cash flow hedge.**

The swap receives what the borrower owes on the debt.

## forecasted-purchase-reclassification
title: Hedge of a forecasted purchase
section: hedging-a-forecasted-purchase

Cash flow hedge of a copper purchase: \$80,000 gain in AOCI. Products using 25% of the copper are sold.

Reclassified amount, and where?

???

**\$20,000, as a reduction of cost of goods sold.** The other \$60,000 stays in AOCI until the rest of the products are sold.

Under U.S. GAAP, the gain does not adjust the inventory's cost, which stays at the price paid.

## intrinsic-vs-time-value
title: Intrinsic value and time value
section: options-intrinsic-value-and-time-value

Call option on 1,000 units: strike \$50, underlying \$53, option fair value \$4,200.

Intrinsic value? Time value?

???

**Intrinsic value \$3,000; time value \$1,200.** Intrinsic value is what the option would be worth if exercised now: (\$53 - \$50) × 1,000. Time value is the rest, and it shrinks to zero by expiration.

## excluded-time-value
title: Excluded time value of an option
section: options-intrinsic-value-and-time-value

Option's excluded time value: two ways it reaches earnings

???

- **By default:** the initial time value is amortized on a systematic and rational basis over the option's life. Any difference from the actual change in time value goes to OCI.
- **By election:** each change in time value goes to earnings as it occurs.

## ending-fair-value-hedge
title: Discontinued fair value hedge
section: discontinuing-hedge-accounting

Fair value hedge of debt ends: past basis adjustments

???

They **stay in the carrying amount** and are amortized to earnings over the debt's remaining life. No further adjustments are made, and prior periods are not changed.

## ending-cash-flow-hedge
title: Discontinued cash flow hedge
section: discontinuing-hedge-accounting

Cash flow hedge discontinued: amount in AOCI

???

It generally **stays in AOCI** until the forecasted transaction affects earnings.

**Exception:** if it becomes **probable that the transaction will not occur** by the end of the originally specified period or within two months after, the amount is reclassified to earnings immediately. A shorter delay does not trigger this.
