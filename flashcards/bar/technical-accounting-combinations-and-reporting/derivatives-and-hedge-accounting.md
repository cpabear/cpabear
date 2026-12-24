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

## underlying-vs-notional
title: Two parts of a derivative's settlement
section: what-is-a-derivative

Underlying vs. notional amount

???

- **Underlying:** the variable that drives settlement, such as an interest rate, price, or index.
- **Notional amount:** the quantity it applies to, such as a number of units or a dollar principal.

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

## forward-vs-futures
title: Forward vs. futures contract
section: common-derivatives

Forward vs. futures contract

???

- **Forward:** privately negotiated between two parties.
- **Futures:** standardized and **exchange-traded**, settled **daily** through margin.

Both lock in today the price of a future purchase or sale.

## freestanding-vs-embedded
title: Freestanding vs. embedded derivative
section: freestanding-and-embedded-derivatives

Freestanding vs. embedded derivative

???

- **Freestanding:** a separate contract, such as a swap, a forward, or a purchased option.
- **Embedded:** a feature inside a **host contract** that makes some of its cash flows behave like a derivative, such as a bond whose interest is tied to a stock index.

## bifurcation-criteria
title: When to separate an embedded derivative
section: freestanding-and-embedded-derivatives

Separating an embedded derivative: three conditions

???

1. Its economic characteristics are **not clearly and closely related** to the host's.
2. The hybrid instrument is **not already remeasured at fair value through earnings**.
3. A separate instrument with the same terms **would be a derivative**.

## clearly-and-closely-related
title: Features of a debt host
section: freestanding-and-embedded-derivatives

Bond interest tied to a stock index or gold: clearly and closely related to the debt?

???

**No.** Equity-indexed and commodity-indexed features are not clearly and closely related to a debt host, so they usually must be separated from it. An ordinary **interest rate** feature usually is closely related.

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

## undesignated-option-entry
title: Entry for an undesignated option
section: derivatives-without-hedge-accounting

Call option bought for \$3,000, not designated as a hedge, worth \$7,500 at year-end.

Year-end entry?

???

```journal
Dr. Call Option[a] 4,500
Cr. Gain on Call Option[g] 4,500
```

The whole change, time value included, goes to earnings.

## hedge-accounting-requirements
title: Requirements for hedge accounting
section: qualifying-for-hedge-accounting

Hedge accounting: four requirements

???

1. **Formal designation and documentation** at inception.
2. An **eligible hedged item**.
3. An **eligible hedging instrument**, generally a derivative.
4. A hedge expected to be **highly effective**, at inception and on an ongoing basis (in practice, offsetting about 80% to 125%).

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

## effectiveness-timing
title: How often effectiveness is assessed
section: assessing-effectiveness-and-the-shortcut-method

Hedge effectiveness: when assessed

???

At **inception**, and whenever financial statements or earnings are reported, **at least every three months**.

The first assessment is usually quantitative. Later ones may be qualitative if the facts support an expectation of high effectiveness.

## three-hedge-types
title: Three kinds of hedges
section: three-kinds-of-hedges

Where derivative gains go: fair value, cash flow, net investment hedges

???

- **Fair value hedge:** earnings.
- **Cash flow hedge:** OCI, then reclassified to earnings when the hedged transaction affects earnings.
- **Net investment hedge:** OCI, as part of the cumulative translation adjustment, until the foreign operation is sold or liquidated.

## fair-value-vs-cash-flow-hedge
title: Exposure each hedge covers
section: three-kinds-of-hedges

Fair value vs. cash flow hedge: what is hedged

???

- **Fair value hedge:** changes in the fair value of a recognized asset or liability, or a **firm commitment**.
- **Cash flow hedge:** variability in the future cash flows of a recognized asset or liability, or a **probable forecasted transaction**.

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

## swap-value-direction
title: Swap values when rates move
section: fair-value-hedges

Market rates rise: value of a pay-fixed vs. receive-fixed swap

???

- **Pay fixed, receive variable: rises.** It receives more and pays the same.
- **Receive fixed, pay variable: falls.** It pays more and receives the same.

When rates fall, the reverse.

## fair-value-hedge-rates-rise
title: Fair value hedge when rates rise
section: example-bear-co-hedges-fixed-rate-debt

Fair value hedge of a \$1,000,000 fixed-rate note. Rates rise, and the swap becomes a \$20,000 liability.

Swap and note entries?

???

```journal
Dr. Loss on Interest Rate Swap[lo] 20,000
Cr. Interest Rate Swap[l] 20,000
```

```journal
Dr. Note Payable[l] 20,000
Cr. Gain on Hedged Note Payable[g] 20,000
```

The note is now carried at \$980,000, and the two offset in earnings.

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

## swap-net-settlement
title: Net settlement of a swap
section: example-polar-inc-hedges-variable-rate-debt

\$5,000,000 notional swap: pay 4% fixed, receive SOFR, which is 5.2% for the year.

Net settlement?

???

**Receive \$60,000:** (5.2% - 4%) × \$5,000,000. Only the net interest changes hands, never the notional amount.

## cash-flow-hedge-settlement
title: Settling a cash flow hedge swap
section: example-polar-inc-hedges-variable-rate-debt

Cash flow hedge swap settles for \$20,000, its carrying amount, as the loan interest it hedges is paid.

Two entries?

???

Collect the swap, then reclassify the gain from AOCI:

```journal
Dr. Cash[a] 20,000
Cr. Interest Rate Swap[a] 20,000
```

```journal
Dr. Other Comprehensive Income[oci] 20,000
Cr. Interest Expense[x] 20,000
```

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

## hedge-income-statement-line
title: Income statement line for a hedge
section: where-gains-and-losses-go

Hedge gains and losses in earnings: which line?

???

The **same line as the hedged item's** earnings effect: interest expense for a swap on debt, cost of goods sold for a hedge of an inventory purchase.

## intrinsic-vs-time-value
title: Intrinsic value and time value
section: options-intrinsic-value-and-time-value

Call option on 1,000 units: strike \$50, underlying \$53, option fair value \$4,200.

Intrinsic value? Time value?

???

**Intrinsic value \$3,000; time value \$1,200.** Intrinsic value is what the option would be worth if exercised now: (\$53 - \$50) × 1,000. Time value is the rest, and it shrinks to zero by expiration.

## put-intrinsic-value
title: Intrinsic value of a put
section: options-intrinsic-value-and-time-value

Put option: strike \$40, underlying \$43, fair value \$1,500.

Intrinsic value?

???

**Zero.** A put has intrinsic value only when the strike price is **above** the underlying's price, and intrinsic value is never negative. The whole \$1,500 is time value.

## excluded-time-value
title: Excluded time value of an option
section: options-intrinsic-value-and-time-value

Option's excluded time value: two ways it reaches earnings

???

- **By default:** the initial time value is amortized on a systematic and rational basis over the option's life. Any difference from the actual change in time value goes to OCI.
- **By election:** each change in time value goes to earnings as it occurs.

## why-hedge-accounting-stops
title: Causes of discontinued hedge accounting
section: discontinuing-hedge-accounting

Hedge accounting stops: three causes

???

1. The derivative **expires** or is sold or terminated.
2. The hedge is **no longer highly effective**.
3. The entity **removes the designation**.

In each case it stops **prospectively**.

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
