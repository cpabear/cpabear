---
chapter: bar-derivatives-and-hedge-accounting
---

## derivative-characteristics
title: Characteristics of a derivative
section: what-is-a-derivative

What three characteristics must a contract have to be a derivative?

???

1. An **underlying** and a **notional amount** (or a payment provision).
2. **No or little initial net investment.**
3. **Net settlement:** in cash, through a market mechanism, or by delivering an asset readily convertible to cash.

If any one is missing, the contract is not a derivative.

## normal-purchases-exclusion
title: Contract to buy raw materials
section: what-is-a-derivative

A manufacturer signs a fixed-price contract to buy steel that it will take delivery of and use in production. Is the contract accounted for as a derivative?

???

**No.** It falls under the exclusion for **normal purchases and normal sales**: contracts to buy or sell something the entity will take or make delivery of in the normal course of business.

## operations-specific-underlying
title: Scope exception new for 2027
section: what-is-a-derivative

Under the scope exception new for 2027, which contract that is not exchange-traded is excluded from derivative accounting: one that pays based on a party's own EBITDA, or one that pays based on a market index?

???

**The one based on EBITDA.** The exception covers underlyings based on **operations or activities specific to one of the parties**, such as net income, regulatory approval, or a development milestone. It does not cover a market rate, price, or index.

## option-vs-forward
title: Option vs. forward
section: common-derivatives

How does a purchased option differ from a forward contract?

???

A purchased option gives the **right, but not the obligation**, to buy (call) or sell (put) at a strike price, and its buyer pays a premium. It protects against an adverse move while keeping the upside.

A forward is a privately negotiated agreement that commits both sides to a set price on a future date.

## bifurcation-criteria
title: When to separate an embedded derivative
section: freestanding-and-embedded-derivatives

What three conditions must all be met before an embedded derivative is separated from its host contract?

???

1. Its economic characteristics are **not clearly and closely related** to the host's.
2. The hybrid instrument is **not already remeasured at fair value through earnings**.
3. A separate instrument with the same terms **would be a derivative**.

## hybrid-at-fair-value
title: Hybrid carried at fair value
section: freestanding-and-embedded-derivatives

A bond pays interest tied to a share price index. Its holder already measures the whole bond at fair value through earnings. Must the index feature be separated?

???

**No.** The feature is not clearly and closely related to the debt host, but its changes in value are already in earnings, so there is nothing to separate.

## bifurcated-note-entry
title: Issuing a note with a bifurcated feature
section: measuring-a-bifurcated-embedded-derivative

Polar Co. issues a \$3,000,000 note at par with a gold-price feature it must bifurcate. The feature is a liability with a fair value of \$120,000. Record the issuance.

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

How is a derivative that is not designated as a hedge measured, and where do its gains and losses go?

???

At **fair value** on the balance sheet, with every change in **earnings** in the period it occurs. This is true of swaps, options, and forwards alike.

## hedge-accounting-requirements
title: Requirements for hedge accounting
section: qualifying-for-hedge-accounting

Hedge accounting is elective. What four requirements must an entity meet to use it?

???

1. **Formal designation and documentation** at inception.
2. An **eligible hedged item**.
3. An **eligible hedging instrument**, generally a derivative.
4. A hedge expected to be **highly effective**, at inception and on an ongoing basis (in practice, offsetting about 80% to 125%).

## eligible-hedged-item
title: Eligible forecasted transaction
section: qualifying-for-hedge-accounting

A forecasted transaction can be the hedged item only in which kind of hedge, and how likely must it be?

???

In a **cash flow hedge**, and it must be **probable** and specifically identified. Like any hedged item, it must be exposed to a risk that could affect earnings.

A fair value hedge covers a recognized asset or liability, or a firm commitment.

## hedge-documentation-timing
title: Late hedge documentation
section: qualifying-for-hedge-accounting

A public company enters a swap on January 1 but does not document the hedge until March. What is the result for the period before March?

???

**No hedge accounting.** A public business entity must document the relationship at inception; until then, every change in the swap's fair value goes to earnings.

Private companies that are not financial institutions get some relief on timing, such as for a swap under the simplified hedge accounting approach.

## shortcut-method
title: Shortcut method
section: assessing-effectiveness-and-the-shortcut-method

What does the shortcut method let an entity assume about an interest rate swap hedge, and what must the swap's notional amount and fair value be at inception?

???

That the hedge is **perfectly effective**, so no effectiveness testing is needed. The notional amount must match the **principal** of the hedged item, and the swap's fair value must be **zero**.

It still needs formal designation and documentation at inception.

## three-hedge-types
title: Three kinds of hedges
section: three-kinds-of-hedges

Where does the change in the derivative's fair value go in a fair value hedge, a cash flow hedge, and a net investment hedge?

???

- **Fair value hedge:** earnings.
- **Cash flow hedge:** OCI, then reclassified to earnings when the hedged transaction affects earnings.
- **Net investment hedge:** OCI, as part of the cumulative translation adjustment, until the foreign operation is sold or liquidated.

## hedged-item-adjustment
title: Hedged item's carrying amount
section: fair-value-hedges

In which kind of hedge, fair value or cash flow, is the carrying amount of the hedged item adjusted, and for what?

???

**Only a fair value hedge.** The hedged item is adjusted, through earnings, for the change in its fair value caused by the **hedged risk**. The adjustment and the derivative's change go in the same income statement line.

## fair-value-hedge-entries
title: Swap entry in fair value hedge
section: fair-value-hedges

Kodiak Co. designates a receive-fixed, pay-variable swap as a fair value hedge of its fixed-rate note. Market rates fall, and the swap's fair value rises from zero to \$12,000. Record the change.

???

```journal
Dr. Interest Rate Swap[a] 12,000
Cr. Gain on Interest Rate Swap[g] 12,000
```

The swap is now an asset, and its gain goes to **earnings**.

## hedged-note-entry
title: Hedged note in fair value hedge
section: fair-value-hedges

Kodiak Co.'s fixed-rate note is the hedged item in a fair value hedge. A fall in market rates, the hedged risk, raises the note's fair value by \$12,000. Record the change.

???

```journal
Dr. Loss on Hedged Note Payable[lo] 12,000
Cr. Note Payable[l] 12,000
```

The note is a larger liability. Its loss goes to **earnings**, where it offsets the swap's gain.

## fair-value-hedge-interest-cost
title: Interest cost with a fair value hedge
section: fair-value-hedges

Grizzly Inc. has a \$2,000,000 note at 6% fixed and a swap for the same notional amount that receives 6% and pays SOFR. SOFR for the year is 4.5%. What is the total interest cost for the year?

???

**\$90,000:** \$120,000 of interest on the note less a net swap receipt of \$30,000 (1.5% × \$2,000,000).

The cost equals SOFR × \$2,000,000. The fixed-rate debt now behaves like variable-rate debt.

## hedged-afs-bonds
title: Hedged available-for-sale bonds
section: hedging-an-available-for-sale-debt-security

A company hedges the benchmark rate risk of its available-for-sale bonds in a fair value hedge. The bonds lose \$50,000 from a rise in the benchmark rate and \$20,000 from a wider credit spread. Where does each loss go?

???

- **\$50,000 (hedged risk):** earnings, in the same line as the swap's gain.
- **\$20,000 (other changes):** OCI, under the usual available-for-sale rule.

The bonds are carried at fair value either way.

## cash-flow-hedge-entry
title: Cash flow hedge entry when rates fall
section: cash-flow-hedges

Panda Industries has a pay-fixed, receive-variable swap designated as a cash flow hedge of its variable-rate loan. Rates fall, and the swap goes from a fair value of zero to a \$15,000 liability. Record the change.

???

```journal
Dr. Other Comprehensive Income[oci] 15,000
Cr. Interest Rate Swap[l] 15,000
```

The **entire** change goes to OCI, other than any components excluded from the effectiveness assessment. An ineffective portion is no longer measured and recorded separately.

## cash-flow-hedge-interest-cost
title: Interest cost with a cash flow hedge
section: cash-flow-hedges

Bear Co. has a \$1,000,000 loan at SOFR and a swap for the same notional amount that pays 5% fixed and receives SOFR, designated as a cash flow hedge. SOFR for the year is 7%. What is net interest expense for the year?

???

**\$50,000.** Interest on the loan is \$70,000. The \$20,000 net swap receipt (2% × \$1,000,000) is reclassified from AOCI and reduces interest expense.

The cost is locked in at 5%.

## swap-for-each-debt
title: Matching the swap to the debt
section: comparing-the-two-interest-rate-swap-hedges

A borrower hedges its own debt with an interest rate swap. Which swap, and which kind of hedge, goes with fixed-rate debt, and which with variable-rate debt?

???

- **Fixed-rate debt:** receive fixed, pay variable. **Fair value hedge.**
- **Variable-rate debt:** pay fixed, receive variable. **Cash flow hedge.**

The swap receives what the borrower owes on the debt.

## forecasted-purchase-reclassification
title: Hedge of a forecasted purchase
section: hedging-a-forecasted-purchase

A forward designated as a cash flow hedge of a copper purchase produced an \$80,000 gain in AOCI. By year-end, the company has sold products that used 25% of the copper. What is reclassified, and where?

???

**\$20,000, as a reduction of cost of goods sold.** The other \$60,000 stays in AOCI until the rest of the products are sold.

Under U.S. GAAP, the gain does not adjust the inventory's cost, which stays at the price paid.

## intrinsic-vs-time-value
title: Intrinsic value and time value
section: options-intrinsic-value-and-time-value

A call option covers 1,000 units at a strike price of \$50. The underlying sells for \$53, and the option's fair value is \$4,200. How much is intrinsic value and how much is time value?

???

**Intrinsic value \$3,000; time value \$1,200.** Intrinsic value is what the option would be worth if exercised now: (\$53 - \$50) × 1,000. Time value is the rest, and it shrinks to zero by expiration.

## excluded-time-value
title: Excluded time value of an option
section: options-intrinsic-value-and-time-value

An option's time value is excluded from the assessment of hedge effectiveness. What are the two ways it can reach earnings?

???

- **By default:** the initial time value is amortized on a systematic and rational basis over the option's life. Any difference from the actual change in time value goes to OCI.
- **By election:** each change in time value goes to earnings as it occurs.

## ending-fair-value-hedge
title: Discontinued fair value hedge
section: discontinuing-hedge-accounting

A company removes the designation of a fair value hedge of its debt. What happens to the adjustments already made to the debt's carrying amount?

???

They **stay in the carrying amount** and are amortized to earnings over the debt's remaining life. No further adjustments are made, and prior periods are not changed.

## ending-cash-flow-hedge
title: Discontinued cash flow hedge
section: discontinuing-hedge-accounting

When a cash flow hedge is discontinued, what happens to the amount in AOCI, and what is the exception?

???

It generally **stays in AOCI** until the forecasted transaction affects earnings.

**Exception:** if it becomes **probable that the transaction will not occur** by the end of the originally specified period or within two months after, the amount is reclassified to earnings immediately. A shorter delay does not trigger this.
