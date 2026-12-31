---
uid: bar-derivatives-and-hedge-accounting
description: "Derivatives, embedded derivatives, and fair value, cash flow, and net investment hedges. Free BAR chapter with practice questions."
---

# Derivatives and Hedge Accounting

<Picture name="forecast-hedge-shield" />

A **derivative** is a contract whose value comes from something else: an interest rate, a commodity price, an exchange rate, or a share price. Companies use derivatives mainly to manage risk, such as locking in the interest rate on a loan or the price of fuel. **ASC 815** requires every derivative to be recognized on the balance sheet at **fair value**, and it offers optional **hedge accounting** so that a derivative's gains and losses can be matched with the risk it is hedging. The 2027 BAR blueprint (Area II, Group H) asks you to identify freestanding and embedded derivatives, identify the criteria for hedge accounting, recall where gains and losses on swaps, options, and forwards are presented, and prepare the entries for an interest rate swap designated as a fair value hedge or a cash flow hedge. This chapter builds up in that order, from the definition to the two swap hedges.

---

## What Is a Derivative? {/* #what-is-a-derivative */}

A contract is a derivative under ASC 815 only if it has **all three** of these characteristics:

| Characteristic | What it means |
| --- | --- |
| **Underlying and notional amount** (or a payment provision) | The settlement depends on an underlying variable (an interest rate, price, or index) applied to a notional amount, such as a number of units or a dollar principal |
| **No or little initial net investment** | It costs nothing, or much less than buying the underlying asset itself would cost |
| **Net settlement** | It can be settled net in cash, through a market mechanism, or by delivering an asset that is readily convertible to cash |

<Picture name="currency-option-floor" />

If any one is missing, the contract is not a derivative. A plain purchase of 1,000 shares, for example, requires a full initial investment, so it is not a derivative even though its value moves with the share price.

Some contracts meet the definition but are **excluded** from ASC 815. The most commonly tested exclusion is **normal purchases and normal sales**: a contract to buy or sell something the entity will take or make delivery of in the normal course of business, such as a manufacturer's fixed-price contract to buy raw materials it will use. Others include certain insurance contracts and contracts indexed to the entity's own stock and classified in equity.

:::note[2027 update: ASU 2025-07 scope exception]

ASU 2025-07 (eligible for testing starting January 1, 2027) adds a scope exception for contracts that are not exchange-traded and whose underlying is based on **operations or activities specific to one of the parties**. Examples are payments tied to a party's EBITDA or net income, or to an event such as obtaining regulatory approval, reaching a product development milestone, or meeting a greenhouse gas emissions target. The exception does **not** cover underlyings based on a market rate, price, or index; on the price or performance of a party's financial asset or liability; contracts on the entity's own equity; or call and put options on debt.

:::

<MultipleChoice id="MCQ-BAR-00703">

Grizzly Inc., a bakery, contracts to buy 50,000 bushels of wheat in four months at a fixed price, with no initial payment. The wheat is readily convertible to cash. Grizzly expects to take delivery for use in its bread and has documented the contract as a normal purchase. How should it account for the contract before delivery?

- At fair value as a derivative, with changes in earnings
  > The contract meets the definition of a derivative, but a contract to buy goods the entity will take delivery of and use in its business can be excluded as a normal purchase.
- At fair value as a derivative, with changes in OCI
  > Changes in fair value go to OCI only for a designated cash flow or net investment hedge. This contract is excluded from ASC 815 altogether.
- [o] Not at fair value, because it is a normal purchase
  > The normal purchases and normal sales exception excludes the contract from ASC 815, so it is not recognized at fair value. Grizzly records the wheat when it is delivered.
- As inventory, recorded at the contract price when signed
  > Grizzly does not own the wheat until it is delivered. Signing a contract to buy inventory does not create inventory.

The contract has an underlying (the price of wheat) and a notional amount (50,000 bushels), required no initial net investment, and can be settled by delivering an asset readily convertible to cash, so it meets the definition of a derivative. But it is a contract to buy something Grizzly will take delivery of and use in the normal course of business, and Grizzly has documented it as such, so the normal purchases and normal sales exception keeps it out of ASC 815.

</MultipleChoice>

### Common Derivatives {/* #common-derivatives */}

| Instrument | What it is | Typical use |
| --- | --- | --- |
| **Forward** | A privately negotiated agreement to buy or sell an asset at a set price on a future date | Hedging a foreign currency payment or a commodity purchase |
| **Futures** | A standardized, exchange-traded forward, settled daily through margin | Hedging commodity or interest rate exposure |
| **Option** | The **right, but not the obligation**, to buy (call) or sell (put) at a strike price, for a premium | Protecting against an adverse move while keeping the upside |
| **Interest rate swap** | An agreement to exchange fixed-rate and variable-rate interest payments on a notional principal | Converting variable-rate debt to fixed, or fixed to variable |

<MultipleChoice id="MCQ-BAR-00704">

Which of the following must Bear Co. account for as a derivative, measured at fair value?

- [o] A 90-day forward contract to sell euros at a fixed exchange rate
  > A currency forward has an underlying (the exchange rate) and a notional amount, costs nothing at inception, and can be settled net or by delivering a currency that is readily convertible to cash. It has all three characteristics of a derivative.
- A note receivable whose interest resets each quarter to SOFR
  > Lending the principal is a full initial investment, so the note is not a derivative. Its variable interest rate is clearly and closely related to the debt host, so no embedded derivative is separated from it either.
- A purchase of 10,000 shares of Polar Co. common stock for cash
  > Buying shares outright means paying their full price, which fails the test of no or little initial net investment, even though the shares' value moves with a price.
- A contract to buy an office building at a fixed price in six months
  > The contract cannot be settled net, and a building is not readily convertible to cash, so it fails the net settlement test.

A contract is a derivative only if it has an underlying and a notional amount (or a payment provision), requires no or little initial net investment, and can be settled net. The forward has all three. The note and the shares require a full initial investment, and the building contract cannot be settled net. Unless Bear designates the forward as a hedge, every change in its fair value goes to earnings.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00705">

Panda Industries grows corn and will sell its harvest in six months. It wants protection if corn prices fall before then, but it wants to keep the benefit if prices rise, and it is willing to pay an amount up front for that. Which of the following instruments meets Panda's goal?

- A forward contract to sell corn at a fixed price
  > A forward locks in the selling price, so it protects against a fall in prices but gives up the gain if prices rise. It is an obligation, not a right.
- [o] A purchased put option on corn at a set strike price
  > A put gives Panda the right, but not the obligation, to sell at the strike price. Panda uses it if prices fall and lets it lapse if they rise, at the cost of the premium.
- A purchased call option on corn at a set strike price
  > A call is the right to buy. It protects a buyer against rising prices, not a seller against falling ones.
- A futures contract to buy corn at a fixed price
  > A futures contract to buy gains when prices rise and loses when they fall, which adds to Panda's exposure instead of offsetting it.

An option is the right, but not the obligation, to buy (a call) or sell (a put) at a strike price, in exchange for a premium. Panda will sell corn, so it is hurt by falling prices. A purchased put limits that loss while leaving the upside open. A forward or futures contract to sell would also protect against a fall, but as an obligation it would give up the benefit of a rise.

</MultipleChoice>

---

## Freestanding and Embedded Derivatives {/* #freestanding-and-embedded-derivatives */}

<Picture name="scale" />

A **freestanding derivative** is a separate contract, such as a purchased option, a commodity forward, or a swap. It is recognized at fair value.

An **embedded derivative** is a feature inside a larger **host contract** that makes some of the hybrid instrument's cash flows behave like a derivative. Examples are a bond whose interest payments are tied to the S&P 500 or to the price of gold. The question is whether to **bifurcate** it, that is, separate it from the host and account for it as a freestanding derivative at fair value. Bifurcation is required only if **all three** of these are true:

1. The embedded feature's economic characteristics are **not clearly and closely related** to the host's. (Equity- or commodity-indexed interest on a debt host is not clearly and closely related; an ordinary interest rate feature usually is.)
2. The hybrid instrument is **not** already remeasured at fair value through earnings.
3. A separate instrument with the same terms **would be a derivative**.

```mermaid
graph TD
    A["Embedded feature<br/>in a host contract"] --> B{"Clearly and closely<br/>related to the host?"}
    B -->|Yes| NB["Do not bifurcate"]
    B -->|No| C{"Is the hybrid measured<br/>at fair value through<br/>earnings?"}
    C -->|Yes| NB
    C -->|No| D{"Would the feature be<br/>a derivative if it<br/>stood alone?"}
    D -->|No| NB
    D -->|Yes| BIF["Bifurcate and carry<br/>at fair value"]
    style BIF fill:#fef925,stroke:#333
    style NB fill:#b4efbf,stroke:#333
```

The second condition is a common trap. If the whole hybrid is already carried at fair value through earnings, its derivative-like changes are already captured, so there is nothing to separate. An entity can also elect fair value for the entire hybrid instead of bifurcating.

The third condition brings in the scope exceptions. If a contract with the feature's terms would fall within one of them, it would not be a derivative on its own, so nothing is separated. Interest that rises and falls with the issuer's own sales is an example: a contract based on one party's sales volume is excluded from ASC 815, as are the other operations-specific underlyings described in the note above.

<MultipleChoice id="MCQ-BAR-00706">

Which of the following contains an embedded derivative that Bear Co. must bifurcate, that is, separate from the host contract and account for at fair value?

- A note payable whose interest rises and falls with Bear's own annual sales
  > A separate contract based on one party's own sales would fall within a scope exception from ASC 815, so it would not be a derivative. The third condition fails, and nothing is bifurcated.
- A note payable whose interest resets each quarter to SOFR plus 2%
  > A variable interest rate on a debt host is clearly and closely related to the host, so the first condition fails.
- A bond investment indexed to the S&P 500, carried under the fair value option
  > The equity-indexed interest is not clearly and closely related to the debt host, but the whole hybrid is already remeasured at fair value through earnings, so the second condition fails.
- [o] A note payable at amortized cost whose interest is indexed to gold prices
  > Commodity-indexed interest is not clearly and closely related to a debt host, the note is not carried at fair value through earnings, and a gold-indexed contract would be a derivative on its own. All three conditions are met.

An embedded derivative is bifurcated only if it is not clearly and closely related to the host, the hybrid is not remeasured at fair value through earnings, and a separate instrument with the same terms would be a derivative. Only the gold-indexed note meets all three. The SOFR note fails the first condition, the S&P 500 bond fails the second, and the sales-based note fails the third.

</MultipleChoice>

### Measuring a Bifurcated Embedded Derivative {/* #measuring-a-bifurcated-embedded-derivative */}

<Picture name="self-appraisal" />

When an embedded derivative must be bifurcated, the amount paid or received for the hybrid instrument is split between its two parts. The embedded derivative is measured first, at fair value, and the host contract takes the rest: its initial carrying amount is the hybrid's basis (usually the proceeds or the price paid) minus the embedded derivative's fair value. An embedded option can have a fair value at inception. An embedded feature that is not an option is given terms that make its fair value zero at inception, so in that case the whole basis goes to the host.

After that, each part follows its own rules. The embedded derivative is remeasured at fair value at each reporting date, with changes in earnings, like any derivative that is not designated as a hedge. The host is accounted for as if it stood alone: a debt host is carried at amortized cost, and any discount created by the split is amortized to interest expense.

For example, Kodiak Corp. issues a \$5,000,000 note at par. Besides fixed interest, the note pays holders an extra amount at maturity based on any rise in the price of gold, a feature Kodiak must bifurcate. Kodiak has in effect written a call option on gold, so the feature is a liability, with a fair value of \$200,000 at issuance:

```journal
Jan 1, Year 1
Dr. Cash[a] 5,000,000
Cr. Note Payable[l] 4,800,000
Cr. Embedded Derivative Liability[l] 200,000
```

The \$200,000 difference between the host's \$4,800,000 carrying amount and its \$5,000,000 face amount is a discount that Kodiak amortizes to interest expense over the note's term. If the gold feature's fair value rises to \$260,000 by year-end, Kodiak records a \$60,000 loss in earnings and carries the liability at \$260,000.

<MultipleChoice id="MCQ-BAR-00707">

On January 1, Year 1, Grizzly Inc. issues a five-year, 2% note at its \$3,000,000 face amount. The note, carried at amortized cost, also pays holders an amount at maturity based on any increase in the S&P 500 index, a feature that Grizzly must bifurcate. The feature's fair value is \$240,000, and a similar note without it would have a fair value of \$2,700,000. What amount should Grizzly report as the initial carrying amount of the host note?

- \$2,700,000
  > This measures the host at its own fair value. The host is not measured on its own: it takes whatever is left of the proceeds after the embedded derivative is measured at fair value.
- [o] \$2,760,000
  > The \$3,000,000 of proceeds less the \$240,000 fair value of the embedded derivative, which is measured first.
- \$3,000,000
  > This leaves all the proceeds with the host, as if the feature were not bifurcated. A bifurcated feature is recognized separately, as a derivative at fair value.
- \$3,240,000
  > This adds the embedded derivative's fair value to the proceeds instead of subtracting it. The derivative takes its share of the proceeds, so the host gets less than \$3,000,000.

When an embedded derivative is bifurcated, it is measured at fair value, and the host contract's initial carrying amount is the hybrid's basis minus that fair value: \$3,000,000 - \$240,000 = \$2,760,000. Grizzly records the embedded derivative as a \$240,000 liability, because it will pay holders more if the index rises. The \$240,000 difference between the host's carrying amount and its face amount is a discount, amortized to interest expense over the five years. The fair value of a similar note without the feature is not used.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00708">

On January 1, Year 1, Panda Industries issued a \$2,000,000 note at par and bifurcated a feature that pays holders more if the price of copper rises. It recorded the host note, carried at amortized cost, at \$1,880,000 and the embedded derivative as a \$120,000 liability. Year 1 amortization of the host's discount is \$25,000, and the derivative's year-end fair value is a liability of \$150,000. What amounts should Panda report for the two in its December 31, Year 1, balance sheet, respectively?

- \$1,880,000; \$150,000
  > This remeasures the derivative but leaves the host at its initial amount. The host is carried at amortized cost, so the discount amortized during Year 1 increases it.
- \$1,905,000; \$120,000
  > This amortizes the host's discount but leaves the derivative at its initial fair value. A bifurcated embedded derivative is remeasured at fair value at each reporting date.
- [o] \$1,905,000; \$150,000
  > The host's \$1,880,000 initial amount plus \$25,000 of discount amortization, and the derivative at its year-end fair value.
- \$2,000,000; \$150,000
  > This carries the host at its face amount, ignoring the \$120,000 discount created when part of the proceeds went to the derivative. The discount is amortized over the note's term, \$25,000 of it in Year 1.

After bifurcation, each part follows its own rules. The host is carried at amortized cost: \$1,880,000 + \$25,000 = \$1,905,000. The embedded derivative is remeasured at fair value, \$150,000, and because it is not designated as a hedge, its \$30,000 increase is a loss in Year 1 earnings.

</MultipleChoice>

---

## Derivatives Without Hedge Accounting {/* #derivatives-without-hedge-accounting */}

<Picture name="tilted-scale" />

The default is simple. A derivative that is not designated as a hedge is carried at fair value, and **every change in fair value goes to earnings** in the period it occurs. An increase is recorded as a debit to the derivative asset and a credit to a gain; a decrease is a debit to a loss and a credit to the derivative (or a derivative liability).

The problem with the default is mismatched timing. Suppose a company uses a swap to fix the interest on a variable-rate loan. The swap's fair value changes hit earnings now, while the higher or lower interest on the loan hits earnings in later years. Earnings swing even though the company has reduced its economic risk. Hedge accounting exists to fix that mismatch.

<MultipleChoice id="MCQ-BAR-00709">

On January 1, Year 1, Grizzly Inc. takes out a 3-year, \$1,000,000 loan at SOFR and enters a matching swap, not designated as a hedge, under which it pays 5% fixed and receives SOFR. Both settle each December 31. SOFR is 5% for Year 1 and 4% for Year 2, and the swap's fair value at December 31, Year 1, is a liability of \$19,000. What total amount of interest expense and swap loss should Grizzly recognize in its Year 1 income statement?

- \$31,000
  > This treats the swap's change in value as a gain. Grizzly pays fixed and receives SOFR, so when SOFR falls below 5%, it expects to pay more than it receives, and the swap becomes a liability.
- \$50,000
  > This leaves out the swap's \$19,000 loss, as if the swap were a designated cash flow hedge with its change in fair value in OCI. Without a hedge designation, every change in fair value goes to earnings.
- [o] \$69,000
  > Interest of \$50,000 on the loan at 5%, plus the \$19,000 loss from the swap's change in fair value, which goes to earnings because the swap is not designated as a hedge.
- \$70,000
  > This measures the swap at the \$20,000 of net payments Grizzly expects to make in Years 2 and 3 (1% × \$1,000,000 each year), without discounting. The swap is carried at fair value, the present value of those payments.

A derivative that is not designated as a hedge is carried at fair value, and every change in its fair value goes to earnings when it occurs. Year 1 interest on the loan is \$1,000,000 × 5% = \$50,000, and the swap's two legs cancel, so there is no Year 1 settlement. The swap's fair value falls from zero to a \$19,000 liability, a \$19,000 loss, so Year 1 earnings bear \$69,000. The lower interest on the loan that offsets the swap's loss comes only in Years 2 and 3, which is the mismatch hedge accounting fixes.

</MultipleChoice>

---

## Qualifying for Hedge Accounting {/* #qualifying-for-hedge-accounting */}

Hedge accounting is **elective**, and it must be earned. The entity must meet all of these requirements:

| Requirement | What it involves |
| --- | --- |
| **Formal designation and documentation at inception** | Identify the hedging instrument, the hedged item, the nature of the risk being hedged, the risk management objective and strategy, and how effectiveness will be assessed |
| **Eligible hedged item** | A recognized asset or liability, a firm commitment, or (for cash flow hedges) a forecasted transaction that is **probable** and specifically identified, exposed to a risk that could affect earnings |
| **Eligible hedging instrument** | Generally a derivative; a few foreign currency hedges may use nonderivative instruments |
| **Highly effective** | Expected to be highly effective, at inception and on an ongoing basis, in offsetting changes in fair value or cash flows from the hedged risk (in practice, offsetting about 80% to 125%) |

<Picture name="coin-swap" />

If the documentation is missing at inception, hedge accounting is not available, and the derivative gets the default treatment. If a hedge later stops being highly effective, hedge accounting is discontinued prospectively.

Private companies that are not financial institutions get more time. One that uses the simplified hedge accounting approach for a pay-fixed, receive-variable interest rate swap that hedges a variable-rate borrowing may complete its hedge documentation as late as the date its financial statements are available to be issued. For their other hedges, such companies may document the method of assessing effectiveness, and perform the first assessment, by that date too. A public business entity gets neither form of relief: it documents the hedging relationship at inception.

ASU 2025-09 (effective for public business entities for annual periods beginning after December 15, 2026, and for other entities a year later, and eligible for testing starting January 1, 2027) makes targeted improvements. For example, a group of forecasted transactions may now be hedged together if they share a **similar** risk exposure rather than the same one, and there are new rules for hedges of choose-your-rate debt and nonfinancial forecasted transactions. The basic fair value and cash flow hedge mechanics in this chapter do not change.

<MultipleChoice id="MCQ-BAR-00710">

On March 1, Year 1, Kodiak Corp., a public business entity, enters into a pay-fixed, receive-variable interest rate swap to hedge the interest payments on its variable-rate bank loan, intending to apply cash flow hedge accounting. Which of the following, by itself, would prevent Kodiak from applying hedge accounting to the swap from March 1?

- [o] Kodiak documented the hedging relationship four months after inception
  > Formal designation and documentation must exist at the inception of the hedge. Kodiak can apply hedge accounting only from the date it designates and documents the hedge; until then, the swap's fair value changes go to earnings.
- Kodiak expects the swap to offset about 90% of the hedged cash flow changes
  > An offset of about 90% is within the 80% to 125% range commonly used to judge whether a hedge is highly effective, so it does not disqualify the hedge.
- The hedged interest payments are forecasted transactions, not recognized items
  > A cash flow hedge may hedge forecasted transactions, as long as they are probable and specifically identified. Future interest payments on existing variable-rate debt qualify.
- Kodiak hedged with an interest rate swap rather than with a forward contract
  > A derivative of any common type, including a swap, can serve as a hedging instrument. A pay-fixed swap is the standard instrument for hedging variable interest payments.

Hedge accounting is elective, and it must be earned. The entity must formally designate and document the hedging relationship at inception (the hedging instrument, the hedged item, the risk, the strategy, and how effectiveness will be assessed), hedge an eligible item, and expect the hedge to be highly effective. Late documentation is the one fact here that disqualifies the hedge from March 1.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00711">

Bear Co., an airline and a public business entity, documents each of its hedges at inception. Unless stated otherwise, the hedging instrument is a fuel swap expected to be highly effective. Under current U.S. GAAP, which of the following relationships qualifies for cash flow hedge accounting?

- A forecasted fuel purchase that is reasonably possible but not probable
  > A forecasted transaction can be hedged only if it is probable. A reasonably possible purchase is not an eligible hedged item.
- [o] A group of probable fuel purchases that share a similar risk exposure
  > A group of forecasted transactions may now be hedged together if they share a similar risk exposure, rather than the same one, as long as each is probable and specifically identified.
- A probable fuel purchase hedged with a swap expected to offset about 60%
  > An expected offset of about 60% is well below the 80% to 125% range commonly used to judge whether a hedge is highly effective, so the hedge does not qualify.
- A probable fuel purchase hedged with a fixed-rate note payable
  > The hedging instrument must generally be a derivative. Only a few foreign currency hedges may use nonderivative instruments, and a note cannot hedge fuel price risk.

Hedge accounting requires formal documentation at inception, an eligible hedged item, an eligible hedging instrument, and an expectation that the hedge will be highly effective. A forecasted transaction must be probable, the instrument must generally be a derivative, and the expected offset should fall within about 80% to 125%. The recent amendment to the hedging guidance allows a group of forecasted transactions to be hedged together when they share a similar, rather than identical, risk exposure, so only the group of fuel purchases qualifies.

</MultipleChoice>

### Assessing Effectiveness and the Shortcut Method {/* #assessing-effectiveness-and-the-shortcut-method */}

<Picture name="note-swap" />

The highly effective requirement is not a one-time check. The entity assesses effectiveness when the hedge begins and again whenever it reports financial statements or earnings, at least every three months. The first assessment is usually quantitative, such as a regression analysis or a comparison of the dollar changes in the derivative and the hedged item. After that, if the facts support an expectation that the hedge will stay highly effective, the entity may elect to assess it qualitatively, by confirming that nothing important has changed.

For an interest rate swap that hedges a recognized interest-bearing asset or liability, the **shortcut method** skips the testing altogether: if the swap's terms mirror the hedged item, the entity may assume the hedge is perfectly effective. The conditions include these:

- The swap's notional amount matches the principal of the hedged asset or liability.
- The swap's fair value is zero at the inception of the hedge.
- Every net settlement is computed with the same formula: the same fixed rate, and a variable rate based on the same index.
- The hedged asset or liability generally cannot be prepaid.
- In a fair value hedge, the swap expires when the hedged item matures.

<Picture name="calculator-tape" />

The typical shortcut hedge is a swap entered into on the same day as the debt it hedges, with the same notional amount and term. A swap entered into months before it is designated usually fails, because by then its fair value is no longer zero. Like any hedge, a shortcut hedge still needs formal designation and documentation at inception.

<MultipleChoice id="MCQ-BAR-00712">

Kodiak Corp. designates and documents a receive-fixed, pay-SOFR swap as a fair value hedge of the benchmark interest rate risk of a \$4,000,000, five-year, fixed-rate note payable that cannot be prepaid. Which of the following, by itself, would prevent Kodiak from using the shortcut method?

- [o] The swap was worth \$15,000 when Kodiak designated the hedge
  > The swap's fair value must be zero at the inception of the hedge. A swap that already has a value, usually because it was entered into before it was designated, does not qualify.
- The swap's variable leg resets to SOFR at the start of each quarter
  > A variable rate that resets every few months keeps the variable leg at a market rate, which the shortcut method allows. Every settlement still uses the same formula.
- The swap's notional amount equals the principal of the note
  > This is one of the conditions. The notional amount must match the principal of the hedged liability.
- The swap expires on the date the note matures
  > This is one of the conditions for a fair value hedge. The swap's expiration date must match the hedged item's maturity date.

The shortcut method lets an entity assume that a hedge of a recognized interest-bearing asset or liability with an interest rate swap is perfectly effective when the swap's terms mirror the hedged item. Among the conditions, the notional amount must match the principal, the swap's fair value must be zero at the inception of the hedge, every net settlement must use the same formula, and, in a fair value hedge, the swap must expire when the hedged item matures. Only the \$15,000 fair value at designation breaks a condition, so Kodiak must assess effectiveness without the shortcut.

</MultipleChoice>

---

## Three Kinds of Hedges {/* #three-kinds-of-hedges */}

| Hedge | What is hedged | Change in the derivative's fair value | Hedged item |
| --- | --- | --- | --- |
| **Fair value hedge** | Changes in the **fair value** of a recognized asset or liability, or a firm commitment | Earnings | Carrying amount adjusted for the hedged risk, through earnings |
| **Cash flow hedge** | Variability in **future cash flows** of a recognized asset or liability, or a forecasted transaction | OCI, then reclassified to earnings when the hedged transaction affects earnings | No adjustment |
| **Net investment hedge** | Foreign currency exposure of a **net investment in a foreign operation** | OCI, as part of the cumulative translation adjustment | No adjustment |

The rest of the chapter works through the two interest rate swap hedges the blueprint names. In both examples, each year's variable rate is set at the start of the year, and the swap settles at the end of the year.

<MultipleChoice id="MCQ-BAR-00713">

Grizzly Inc. designates three hedges. The first is a receive-fixed, pay-variable swap for its fixed-rate bonds payable; the second, a forward contract for a probable forecasted purchase of jet fuel; and the third, a euro forward contract for its net investment in a German subsidiary. Which kind of hedge is each of the three, respectively?

- [o] Fair value; cash flow; net investment
  > The swap offsets changes in the bonds' fair value, the forward hedges the variable cash outflow for a transaction that has not yet happened, and the euro forward hedges the exposure of a net investment in a foreign operation.
- Cash flow; cash flow; net investment
  > The bonds pay fixed interest, so their cash flows do not vary with market rates. What changes is their fair value, so a swap that converts them to variable rate is a fair value hedge.
- Fair value; fair value; net investment
  > A forecasted purchase is not a recognized asset, liability, or firm commitment, so it has no fair value to hedge. Hedging its uncertain cost is a cash flow hedge.
- Fair value; cash flow; cash flow
  > A hedge of the foreign currency exposure of a net investment in a foreign operation is a kind of its own. Its gains and losses go to the cumulative translation adjustment.

A fair value hedge covers changes in the fair value of a recognized asset or liability or a firm commitment, such as fixed-rate debt. A cash flow hedge covers variability in future cash flows, such as those of a forecasted purchase. A net investment hedge covers the foreign currency exposure of a net investment in a foreign operation. The swap, the fuel forward, and the euro forward fit those three, in that order.

</MultipleChoice>

---

## Fair Value Hedges {/* #fair-value-hedges */}

<Picture name="shield" />

A fixed-rate borrower has a fair value exposure: if market rates fall, its fixed-rate debt becomes more expensive relative to the market, and the debt's fair value rises. A **receive-fixed, pay-variable** swap converts the debt to variable rate, so the borrower's interest cost floats with the market, and changes in the debt's fair value are offset by opposite changes in the swap's fair value.

In a fair value hedge:

1. The **swap** is carried at fair value, with changes in **earnings**.
2. The **hedged item's** carrying amount is adjusted for the change in its fair value caused by the hedged risk, also through **earnings**.
3. The two changes largely **offset**, and both are presented in the same income statement line as the hedged item's earnings effect (here, interest expense).

### Example: Bear Co. Hedges Fixed-Rate Debt {/* #example-bear-co-hedges-fixed-rate-debt */}

On January 1, Year 1, Bear Co. issues a \$1,000,000, 3-year note payable at 5% fixed, with interest paid each December 31. It also enters a 3-year interest rate swap with a notional amount of \$1,000,000: Bear Co. **receives 5% fixed and pays SOFR**. SOFR is 5% on January 1, Year 1. Bear Co. designates the swap as a fair value hedge of the note's benchmark interest rate risk.

**At inception**, both legs of the swap are at 5%, so its fair value is zero and no entry is needed.

**At December 31, Year 1**, Bear Co. pays the year's interest. Because SOFR for Year 1 was set at 5%, the swap's two legs cancel and there is no net settlement this year.

```journal
Dec 31, Year 1
Dr. Interest Expense[x] 50,000
Cr. Cash[a] 50,000
```

<Picture name="contract" />

On the same date, SOFR resets to **6%** for Year 2. Bear Co. now expects to pay 1% more on the swap than it receives for each of the two remaining years, so the swap has become a **liability**. Valuations show a swap fair value of \$18,000 (a liability, roughly the present value at 6% of the two \$10,000 net payments), and a decrease of \$18,000 in the note's fair value due to the rise in the benchmark rate. The swap loss and the note gain offset, and both are presented in interest expense, the line where the note's interest appears:

```journal
Dec 31, Year 1
Dr. Loss on Interest Rate Swap[lo] 18,000
Cr. Interest Rate Swap[l] 18,000
```

```journal
Dec 31, Year 1
Dr. Note Payable[l] 18,000
Cr. Gain on Hedged Note Payable[g] 18,000
```

The note's carrying amount is now \$982,000. In Year 2, Bear Co. will pay \$50,000 of interest on the note plus a net swap settlement of (6% - 5%) × \$1,000,000 = \$10,000, for a total interest cost of \$60,000, or 6%. That is the point of the hedge: Bear Co.'s fixed-rate debt now behaves like variable-rate debt.

The giveaway for a fair value hedge on the exam is that the **carrying amount of the hedged item is adjusted**, and both sides go to earnings in the same period.

```drawing
# Fair value hedge: swap loss and note gain offset in earnings
text: Bear Co.'s fair value hedge of its $1,000,000, 5% fixed-rate note with a receive-5%-fixed, pay-SOFR swap. At Dec 31, Year 1, SOFR resets to 6%: the swap drops $18,000 to a liability (recorded as an $18,000 loss in interest expense), while the hedged note's carrying amount drops $18,000 to $982,000 (recorded as an $18,000 gain in interest expense), leaving $0 net earnings swing. In Year 2, Bear pays $50,000 fixed interest on the note plus $10,000 net swap settlement (6% minus 5% on $1,000,000), for $60,000 total interest (6% floating).
[left 52]
cap Dec 31, Year 1: Earnings offset (SOFR rises 5% to 6%)
table Item | Balance sheet | Year 1 earnings
- Swap fair value | $18,000 liability | -$18,000 loss
- Hedged note basis ;; ($1,000k to $982k) | -$18,000 carrying | +$18,000 gain
- (total) Net impact ;; (in interest expense) | | $0
[right]
cap Year 2 cash interest: fixed note acts like 6% SOFR
stack max=60000 Total Year 2 interest cost: $60,000 (6%)
- dark 50000 $50k ;; Fixed 5% on note
- green 10000
small Net swap settlement paid: (6% - 5%) x $1,000,000 = $10,000
eq $50k note | + $10k swap | = **$60k (6% SOFR)**
[phone]
cap Dec 31, Yr 1: Offset in interest expense
table Item | Yr 1 NI
- Swap loss ($18k liability) | -$18,000
- Note gain (basis $982k) | +$18,000
- (total) Net earnings effect | $0
cap Year 2 cash interest ($60,000 = 6% SOFR)
stack max=60000
- dark 50000 $50k ;; Fixed 5% on note
- green 10000 $10k ;; Net swap paid (6% - 5%)
```

<MultipleChoice id="MCQ-BAR-00714">

On January 1, Year 1, Grizzly Inc. issues a \$2,000,000, 6% note payable at par and designates a receive-fixed, pay-SOFR swap as a fair value hedge of its benchmark interest rate risk. By December 31, Year 1, the swap's fair value is \$25,000 (an asset), and the note's has risen by \$34,000: \$26,000 from a fall in the benchmark rate and \$8,000 from a narrowing of Grizzly's credit spread. What amount should Grizzly report as the note's carrying amount in its December 31, Year 1, balance sheet?

- \$1,974,000
  > This moves the note's carrying amount the wrong way. Falling rates increase the fair value of fixed-rate debt, so the hedge adjustment increases the liability, with a loss in earnings that offsets the swap's gain.
- \$2,000,000
  > This leaves the note at its original carrying amount, as in a cash flow hedge. In a fair value hedge, the hedged item's carrying amount is adjusted for the change in its fair value caused by the hedged risk.
- [o] \$2,026,000
  > The \$2,000,000 carrying amount plus the \$26,000 change in fair value attributable to the hedged risk, the benchmark interest rate.
- \$2,034,000
  > This adjusts the note for its whole change in fair value. Only the change caused by the hedged risk is recorded; the \$8,000 from Grizzly's credit spread is not hedged.

In a fair value hedge, the swap is carried at fair value, and the hedged item's carrying amount is adjusted for the change in its fair value attributable to the hedged risk, both through earnings and in the same income statement line. Grizzly records a \$25,000 gain on the swap and a \$26,000 loss on the note, so interest expense rises by a net \$1,000:

```journal
Dec 31, Year 1
Dr. Interest Rate Swap[a] 25,000
Cr. Gain on Interest Rate Swap[g] 25,000
```

```journal
Dec 31, Year 1
Dr. Loss on Hedged Note Payable[lo] 26,000
Cr. Note Payable[l] 26,000
```

The note's carrying amount is \$2,000,000 + \$26,000 = \$2,026,000.

</MultipleChoice>

### Hedging an Available-for-Sale Debt Security {/* #hedging-an-available-for-sale-debt-security */}

<Picture name="city-bond" />

A fair value hedge can protect an asset as well as a liability. An investor holding fixed-rate bonds loses value when market rates rise, so it can enter a **pay-fixed, receive-variable** swap, which gains when rates rise. If the bonds are classified as available for sale, two rules meet. Under the usual rule, unrealized gains and losses on available-for-sale debt securities go to OCI. Under fair value hedge accounting, the hedged item's change in fair value caused by the hedged risk goes to earnings, where it offsets the swap.

The hedge rule wins for the hedged risk, and the usual rule covers the rest. The part of the bonds' change in fair value caused by the hedged risk (here, the benchmark interest rate) is recognized in earnings, in the same line as the swap's gain or loss. Any other change in fair value, such as one caused by a change in the issuer's credit spread, stays in OCI. On the balance sheet, the bonds are carried at fair value either way.

For example, Polar Inc. holds available-for-sale bonds and hedges their benchmark interest rate risk with a pay-fixed swap. During Year 1, the bonds lose \$130,000 of fair value, \$100,000 of it from a rise in the benchmark rate and \$30,000 from a wider credit spread, and the swap gains \$98,000:

```journal
Dec 31, Year 1
Dr. Interest Rate Swap[a] 98,000
Cr. Gain on Interest Rate Swap[g] 98,000
```

```journal
Dec 31, Year 1
Dr. Loss on Hedged Investment[lo] 100,000
Dr. Other Comprehensive Income[oci] 30,000
Cr. Available-for-Sale Debt Securities[a] 130,000
```

The swap's gain and the hedged loss net to a \$2,000 reduction of earnings, presented with the interest income on the bonds, and the \$30,000 credit-related loss is in OCI.

<MultipleChoice id="MCQ-BAR-00715">

Bear Co. designates a swap as a fair value hedge of the benchmark interest rate risk of its available-for-sale fixed-rate bonds. During Year 2, the bonds' fair value falls by \$80,000: \$60,000 from a rise in the benchmark rate and \$20,000 from a widening of the issuer's credit spread. The swap's fair value rises by \$58,000. Ignoring income taxes, what amount should Bear report in other comprehensive income for Year 2 from the bonds and the swap?

- [o] \$20,000 loss
  > Only the decline in the bonds' fair value from the unhedged credit spread stays in OCI. The \$60,000 caused by the hedged risk goes to earnings, along with the swap's \$58,000 gain.
- \$22,000 loss
  > This treats the swap as a cash flow hedge and leaves the bonds' whole decline in OCI: \$80,000 - \$58,000. In a fair value hedge, the swap's gain and the hedged part of the bonds' loss both go to earnings.
- \$60,000 loss
  > This reverses the two parts. The change caused by the hedged risk goes to earnings, and only the rest stays in OCI under the usual available-for-sale rule.
- \$80,000 loss
  > This applies the usual available-for-sale rule to the whole decline. Because the bonds are the hedged item in a fair value hedge, the part caused by the hedged risk goes to earnings instead.

When an available-for-sale debt security is the hedged item in a fair value hedge, the change in its fair value caused by the hedged risk is recognized in earnings, where it offsets the swap's change in fair value, and the rest of its change in fair value stays in OCI. Bear reports the \$60,000 hedged loss and the \$58,000 swap gain in earnings, a net loss of \$2,000, and the \$20,000 credit-related loss in OCI. The bonds are carried at their fair value either way.

</MultipleChoice>

---

## Cash Flow Hedges {/* #cash-flow-hedges */}

<Picture name="bond" />

A variable-rate borrower has the opposite exposure: its interest payments rise if rates rise. A **pay-fixed, receive-variable** swap locks in the interest cost.

In a cash flow hedge:

1. The **swap** is carried at fair value on the balance sheet.
2. The change in its fair value goes to **other comprehensive income (OCI)** and accumulates in AOCI.
3. Amounts in AOCI are **reclassified** into earnings when the hedged transaction (here, each interest payment) affects earnings, and they are presented in the same line as the hedged item.

Under **ASC 815**, there is no separate measurement or earnings entry for an "ineffective portion" of a cash flow hedge: the entire change in the fair value of the hedging instrument (other than any components excluded from the effectiveness assessment) goes to OCI.

<MultipleChoice id="MCQ-BAR-00716">

Panda Industries designates an interest rate swap as a cash flow hedge of the interest on its variable-rate loan, with no component excluded from the assessment of effectiveness. During Year 1, the swap's fair value rises by \$40,000, and the present value of the change in expected interest payments is \$36,000. The hedge is highly effective, and nothing is reclassified from AOCI. What amounts from the swap should Panda report in other comprehensive income and in earnings for Year 1, respectively?

- \$0; \$4,000
  > This accounts for the hedge as a fair value hedge, with the swap's \$40,000 gain and a \$36,000 loss on the hedged item both in earnings. In a cash flow hedge, the hedged item is not adjusted, and the swap's change in fair value goes to OCI.
- \$0; \$40,000
  > This puts the swap's whole change in fair value in earnings, as for a derivative that is not designated as a hedge. A designated cash flow hedge reports the change in OCI.
- \$36,000; \$4,000
  > This splits off a \$4,000 ineffective portion and records it in earnings, as the older hedging rules required. The ineffective portion of a cash flow hedge is no longer measured separately.
- [o] \$40,000; \$0
  > The entire change in the swap's fair value goes to OCI. It is reclassified into earnings later, when the hedged interest payments affect earnings.

Under the current rules, the entire change in the fair value of a cash flow hedging instrument, other than any excluded components, goes to OCI, even when it does not exactly match the change in the hedged cash flows. Panda reports the \$40,000 gain in OCI and nothing in Year 1 earnings. The amount in AOCI is reclassified into interest expense as the hedged interest payments affect earnings.

</MultipleChoice>

### Example: Polar Inc. Hedges Variable-Rate Debt {/* #example-polar-inc-hedges-variable-rate-debt */}

On January 1, Year 1, Polar Inc. borrows \$2,000,000 for 2 years at a variable rate equal to SOFR, set at the start of each year, with interest paid each December 31. SOFR is 4% on January 1, Year 1. Polar Inc. enters a 2-year swap with a notional amount of \$2,000,000: it **pays 4% fixed and receives SOFR**. It designates the swap as a cash flow hedge of its variable interest payments.

**Year 1.** Interest is \$2,000,000 × 4% = \$80,000, and the swap's legs cancel, so there is no settlement.

```journal
Dec 31, Year 1
Dr. Interest Expense[x] 80,000
Cr. Cash[a] 80,000
```

At year-end, SOFR resets to **5%** for Year 2. Polar Inc. will now receive 1% more than it pays on the swap, so the swap is an **asset**. Its fair value is \$19,000, the present value of the \$20,000 net receipt expected at the end of Year 2. The gain goes to OCI:

```journal
Dec 31, Year 1
Dr. Interest Rate Swap[a] 19,000
Cr. Other Comprehensive Income[oci] 19,000
```

**Year 2.** Interest on the loan is \$2,000,000 × 5% = \$100,000:

```journal
Dec 31, Year 2
Dr. Interest Expense[x] 100,000
Cr. Cash[a] 100,000
```

Just before settlement, the swap is worth the full \$20,000 Polar Inc. is about to receive, so it rises \$1,000 in value, again through OCI:

```journal
Dec 31, Year 2
Dr. Interest Rate Swap[a] 1,000
Cr. Other Comprehensive Income[oci] 1,000
```

The counterparty pays the net settlement of (5% - 4%) × \$2,000,000 = \$20,000, which settles the swap asset:

```journal
Dec 31, Year 2
Dr. Cash[a] 20,000
Cr. Interest Rate Swap[a] 20,000
```

Finally, because the hedged interest payment has now affected earnings, the \$20,000 in AOCI is reclassified to interest expense:

```journal
Dec 31, Year 2
Dr. Other Comprehensive Income[oci] 20,000
Cr. Interest Expense[x] 20,000
```

| | Year 1 | Year 2 |
| --- | --: | --: |
| Interest on the loan | \$80,000 | \$100,000 |
| Reclassified from AOCI | | (\$20,000) |
| **Net interest expense** | **\$80,000** | **\$80,000** |
| Swap fair value at year-end | \$19,000 asset | \$0 |
| AOCI at year-end | \$19,000 credit | \$0 |

Polar Inc.'s interest cost is \$80,000, or 4%, in both years: it has locked in the fixed rate. Many textbooks shorten Year 2 by crediting the \$20,000 cash receipt directly to interest expense; the result is the same.

```drawing
# Cash flow hedge: swap gains wait in OCI until Year 2 interest hits
text: Timeline for Polar Inc.'s $2,000,000 variable-rate loan hedged with a pay-4%-fixed, receive-SOFR swap. On Jan 1, Year 1 (SOFR 4%), the swap fair value is $0. On Dec 31, Year 1, Polar pays $80,000 loan interest, and SOFR resets to 5%, raising the swap to a $19,000 asset parked in AOCI with $0 effect on Year 1 earnings. On Dec 31, Year 2, the swap rises another $1,000 in OCI and settles for $20,000 cash; Polar pays $100,000 loan interest at 5% and reclassifies the $20,000 gain out of AOCI to interest expense, locking net interest expense at $80,000 (4%) in both years.
timeline 0..24
- span green 12..24 $19k gain waits in AOCI
- 0 Jan 1, Year 1 ;; $2M loan at SOFR (4%) // Swap FV = $0
- 12 Dec 31, Year 1 ;; Pay $80k interest (4%) // SOFR resets to 5%: +$19k to OCI
- 24 Dec 31, Year 2 ;; +$1k OCI; settle $20k cash // Reclassify -$20k AOCI to interest
eq $100,000 Year 2 loan interest (5%) | - $20,000 AOCI release | = **$80,000 net (4% locked)**
small Entire change in swap fair value goes to OCI (no separate ineffectiveness entry); Year 1 net interest was also $80,000
[phone]
timeline upright 0..24
- 0 Jan 1, Yr 1 ;; Loan $2M at SOFR (4%); swap FV = $0
- 12 Dec 31, Yr 1 ;; Pay $80k interest; SOFR resets to 5% (+$19k parked in AOCI)
- span green 12..24 Gain waits in AOCI
- 24 Dec 31, Yr 2 ;; +$1k OCI, settle $20k cash; release $20k from AOCI against $100k loan interest
cap Year 2 net interest expense
bridge h=300 $
- (start) 5% loan | 100000
- green AOCI out | -20000
- (total) dark Net (4%) | 80000
```

<MultipleChoice id="MCQ-BAR-00717">

On January 1, Year 1, Kodiak Corp. takes out a two-year, \$3,000,000 loan at SOFR and enters a matching swap, designated as a cash flow hedge, under which it pays 6% fixed and receives SOFR. Both settle each December 31. SOFR is 6% for Year 1 and 5% for Year 2, and the swap's fair value at December 31, Year 1, is a liability of \$28,571. What amount should Kodiak report as interest expense for Year 2?

- \$120,000
  > This subtracts the \$30,000 swap payment from the loan interest. Kodiak pays the net settlement because SOFR fell below the 6% fixed rate, so the amount reclassified from AOCI adds to interest expense.
- \$150,000
  > This is only the interest on the loan at 5%. The \$30,000 net swap payment is reclassified from AOCI into interest expense when the hedged interest payment affects earnings.
- \$151,429
  > This is the result without hedge accounting: the loan interest plus the swap's \$1,429 fair value loss for Year 2 (its Year 1 loss would have hit Year 1 earnings). As a designated cash flow hedge, the swap's fair value changes go to OCI instead.
- [o] \$180,000
  > Interest on the loan of \$3,000,000 × 5% = \$150,000, plus the \$30,000 net swap payment reclassified from AOCI, which locks in the 6% fixed rate.

The swap's fair value changes go to OCI: a \$28,571 loss in Year 1 and a further \$1,429 loss in Year 2, as the swap's value moves to the full \$30,000 that Kodiak is about to pay. Kodiak pays the net settlement of (6% - 5%) × \$3,000,000 = \$30,000, which settles the swap liability. Because the hedged interest payment now affects earnings, the \$30,000 in AOCI is reclassified to interest expense:

```journal
Dec 31, Year 2
Dr. Interest Expense[x] 30,000
Cr. Other Comprehensive Income[oci] 30,000
```

Interest expense is \$150,000 + \$30,000 = \$180,000, the 6% fixed rate Kodiak locked in.

</MultipleChoice>

### Comparing the Two Interest Rate Swap Hedges {/* #comparing-the-two-interest-rate-swap-hedges */}

| Feature | Fair value hedge | Cash flow hedge |
| --- | --- | --- |
| Risk hedged | Change in fair value of an existing item | Variability of future cash flows |
| Typical setting | Fixed-rate debt | Variable-rate debt |
| Swap | Receive fixed, pay variable | Pay fixed, receive variable |
| Swap's change in fair value | Earnings | OCI, reclassified later |
| Hedged item | Carrying amount adjusted through earnings | Not adjusted |
| Result | Debt behaves like variable-rate debt | Interest cost is fixed |

### Hedging a Forecasted Purchase {/* #hedging-a-forecasted-purchase */}

<Picture name="globe" />

Many cash flow hedges protect the price of something the entity has not bought yet, such as fuel, copper, or a machine priced in a foreign currency. The derivative's gains and losses wait in AOCI, as in any cash flow hedge, but buying the asset does not itself affect earnings. The asset affects earnings later, so that is when the amount in AOCI is reclassified: into cost of goods sold as the inventory made with the materials is sold, or into depreciation expense as a machine is depreciated. Under U.S. GAAP, the amount in AOCI does not adjust the asset's cost. The asset is recorded at the price actually paid.

For example, Panda Industries expects to buy 500,000 pounds of copper in March, Year 2, and designates a forward contract to buy copper at \$4.00 a pound as a cash flow hedge. By the purchase date, copper costs \$4.20, so the forward has a \$100,000 gain in AOCI, which Panda receives in cash when it settles the forward. Panda records the copper at the \$2,100,000 it pays:

```journal
Mar 15, Year 2
Dr. Inventory[a] 2,100,000
Cr. Cash[a] 2,100,000
```

By December 31, Year 2, Panda has sold the products that used 60% of the copper, so it reclassifies 60% of the gain, \$60,000, to reduce cost of goods sold:

```journal
Dec 31, Year 2
Dr. Other Comprehensive Income[oci] 60,000
Cr. Cost of Goods Sold[x] 60,000
```

The copper in cost of goods sold, \$1,260,000 less the \$60,000 reclassified, comes to \$1,200,000, or \$4.00 a pound: the price Panda locked in. The other \$40,000 stays in AOCI until the rest of the products are sold.

```drawing
# Reclassifying AOCI brings Panda Industries' COGS back to the $4.00/lb hedged price
text: A waterfall bridge showing Panda Industries' Q2 cost of goods sold on 300,000 pounds of copper starting at $1,260,000 ($4.20 spot price), reduced by the $60,000 cash flow hedge gain reclassified from AOCI (60% of $100,000), leaving $1,200,000 net cost of goods sold ($4.00 per pound).
slide: bar/11.10/copper/3
bridge h=440 $k
- (start) COGS at $4.20 spot (300k lbs) | 1,260
- green Release 60% of AOCI gain | -60
- (total) Net COGS ($4.00/lb locked) | 1,200
[phone]
svg h=320
<text x="0" y="34" font-weight="500">COGS at $4.20 spot (300k lbs)</text><text x="816" y="34" text-anchor="end" font-weight="500">$1,260k</text>
<bar x="0" y="48" width="630" class="dark" height="34" />
<text x="0" y="138">Release 60% of AOCI gain</text><text x="816" y="138" text-anchor="end">-$60k</text>
<bar x="600" y="152" width="30" class="green" height="34" />
<text x="0" y="242" font-weight="500">Net COGS ($4.00/lb locked)</text><text x="816" y="242" text-anchor="end" font-weight="500">$1,200k</text>
<bar x="0" y="256" width="600" class="dark" height="34" />
```

<MultipleChoice id="MCQ-BAR-00718">

Grizzly Inc. designates a forward contract to buy €1,000,000 at \$1.00 per euro as a cash flow hedge of a forecasted machine purchase. On January 2, Year 2, when the spot rate is \$1.04, it settles the forward for a \$40,000 gain, which is in AOCI, and pays \$1,040,000 for the machine. Depreciation is straight-line over 10 years with no salvage value, with a full year in Year 2. What amounts should Grizzly report for the machine and for AOCI from the hedge in its December 31, Year 2, balance sheet, respectively?

- \$900,000; \$0
  > This records the machine at the hedged price of \$1,000,000 by moving the gain out of AOCI and into the machine's cost. Under U.S. GAAP, a cash flow hedge does not adjust the asset's cost; the gain stays in AOCI and is reclassified as the machine is depreciated.
- \$936,000; \$0
  > This reclassifies the whole \$40,000 gain into earnings when the machine is bought. The purchase does not affect earnings; the machine does, through depreciation over 10 years.
- [o] \$936,000; \$36,000
  > The machine is recorded at the \$1,040,000 paid, less \$104,000 of depreciation, and one tenth of the \$40,000 gain is reclassified as the machine is depreciated.
- \$936,000; \$40,000
  > This leaves the whole gain in AOCI until the machine is sold. The gain is reclassified as the machine affects earnings, which it does through depreciation each year.

Under U.S. GAAP, the machine is recorded at the \$1,040,000 Grizzly paid, and the \$40,000 hedge gain stays in AOCI, to be reclassified into earnings as the machine affects earnings. Year 2 depreciation is \$1,040,000 ÷ 10 = \$104,000, so the carrying amount is \$936,000. Grizzly reclassifies \$40,000 ÷ 10 = \$4,000 of the gain against depreciation expense, leaving \$36,000 in AOCI. Depreciation in earnings, net of the reclassification, is \$100,000, the depreciation on a \$1,000,000 machine: the price Grizzly locked in.

</MultipleChoice>

---

## Where Gains and Losses Go {/* #where-gains-and-losses-go */}

| Situation | Presentation of the derivative's gains and losses |
| --- | --- |
| No hedge designation (swaps, options, forwards alike) | Earnings, as they occur |
| Fair value hedge | Earnings, in the same line as the offsetting change in the hedged item |
| Cash flow hedge | OCI, accumulated in AOCI, then reclassified to earnings (same line as the hedged item) when the hedged transaction affects earnings |
| Net investment hedge | OCI, as part of the cumulative translation adjustment, until the foreign operation is sold or liquidated |
| Components excluded from the effectiveness assessment, such as an option's time value | Earnings, generally through a systematic and rational amortization |

```drawing
# Where derivative gains and losses flow under ASC 815
text: Routing diagram of all four derivative treatments. Undesignated derivatives send every fair value change directly to earnings. Fair value hedges send both the derivative's gain or loss and the hedged item's basis adjustment directly to earnings on the same line to offset. Cash flow hedges park the derivative's fair value change in AOCI and reclassify it to earnings when the hedged transaction affects earnings. Net investment hedges park the derivative's fair value change in AOCI as part of the cumulative translation adjustment (CTA), offsetting translation gains or losses until the foreign operation is sold or liquidated.
svg h=490
<rect x="20" y="20" width="440" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="240" y="76" text-anchor="middle" font-weight="600">No hedge designation</text>
<rect x="20" y="138" width="440" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="240" y="194" text-anchor="middle" font-weight="600">Fair value hedge</text>
<rect x="20" y="256" width="440" height="92" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="240" y="312" text-anchor="middle" font-weight="600">Cash flow hedge</text>
<rect x="20" y="374" width="440" height="92" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="240" y="430" text-anchor="middle" font-weight="600">Net investment hedge</text>
<path d="M460 66H1125" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M1107 54L1127 66L1107 78" stroke="var(--text)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<path d="M460 184H1125" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M1107 172L1127 184L1107 196" stroke="var(--text)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<path d="M460 302H565" stroke="var(--green)" stroke-width="3.5" fill="none" />
<path d="M547 290L567 302L547 314" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<path d="M460 420H565" stroke="var(--green)" stroke-width="3.5" fill="none" />
<path d="M547 408L567 420L547 432" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="580" y="256" width="440" height="92" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="800" y="298" text-anchor="middle" class="g sm">Park in OCI (AOCI)</text>
<text x="800" y="334" text-anchor="middle" class="ax sm">Hedged item unchanged</text>
<rect x="580" y="374" width="440" height="92" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="800" y="416" text-anchor="middle" class="g sm">Park in OCI (CTA)</text>
<text x="800" y="452" text-anchor="middle" class="ax sm">Offsets FX translation</text>
<path d="M1020 302H1125" stroke="var(--green)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M1107 290L1127 302L1107 314" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1020 420H1125" stroke="var(--green)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M1107 408L1127 420L1107 432" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1140" y="20" width="520" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="1400" y="62" text-anchor="middle" font-weight="600" class="sm">Earnings immediately</text>
<text x="1400" y="96" text-anchor="middle" class="ax sm">No offset on hedged item</text>
<rect x="1140" y="138" width="520" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="1400" y="180" text-anchor="middle" font-weight="600" class="sm">Earnings (same line)</text>
<text x="1400" y="214" text-anchor="middle" class="ax sm">Hedged item basis adjusted</text>
<rect x="1140" y="256" width="520" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="1400" y="298" text-anchor="middle" font-weight="600" class="sm">Reclassify to earnings</text>
<text x="1400" y="332" text-anchor="middle" class="ax sm">When hedged item hits NI</text>
<rect x="1140" y="374" width="520" height="92" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="1400" y="416" text-anchor="middle" font-weight="600" class="sm">Release CTA to earnings</text>
<text x="1400" y="450" text-anchor="middle" class="ax sm">Only on sale or liquidation</text>
[phone]
table Designation | Initial FV change | Later release
- None | Earnings | Immediate
- Fair value | Earnings (with basis adj.) | Offset same line
- Cash flow | OCI (AOCI) | When hedged item hits NI
- Net investment | OCI (CTA) | On sale or liquidation
```

<MultipleChoice id="MCQ-BAR-00719">

At December 31, Year 1, Bear Co. holds four derivatives. None has components excluded from the assessment of effectiveness, and no amounts were reclassified during Year 1. Ignore income taxes.

| Derivative | Year 1 change in fair value |
|---|---:|
| Foreign currency forward, not designated as a hedge | \$8,000 gain |
| Pay-fixed swap designated as a cash flow hedge of variable-rate debt | 15,000 gain |
| Forward designated as a hedge of Bear's net investment in its euro subsidiary | 10,000 gain |
| Receive-fixed swap designated as a fair value hedge of fixed-rate debt | 20,000 gain |

In the fair value hedge, Bear also increased the carrying amount of the hedged debt by \$20,000 for the hedged risk. What amount should Bear report in other comprehensive income for Year 1 from these derivatives?

- \$15,000
  > This includes only the cash flow hedge. Gains on a hedge of a net investment in a foreign operation also go to OCI, as part of the cumulative translation adjustment.
- [o] \$25,000
  > The \$15,000 gain on the cash flow hedge and the \$10,000 gain on the net investment hedge, both reported in OCI.
- \$33,000
  > This also includes the \$8,000 gain on the undesignated forward. A derivative that is not designated as a hedge reports its fair value changes in earnings.
- \$45,000
  > This also includes the \$20,000 gain on the fair value hedge swap. In a fair value hedge, the swap's gain goes to earnings, where it offsets the \$20,000 loss on the hedged debt.

Where a derivative's gains and losses go depends on its designation. Cash flow hedges and net investment hedges report the change in fair value in OCI: \$15,000 + \$10,000 = \$25,000. The undesignated forward's \$8,000 gain and the fair value hedge swap's \$20,000 gain go to earnings, where the swap's gain is offset by the \$20,000 loss on the hedged debt, so the four derivatives add \$8,000 to Year 1 net income.

</MultipleChoice>

### Options: Intrinsic Value and Time Value {/* #options-intrinsic-value-and-time-value */}

<Picture name="calendar" />

A purchased option is recorded at the premium paid, its fair value on that date, and that fair value has two parts. **Intrinsic value** is what the option would be worth if exercised now: for a call, the amount by which the underlying's price exceeds the strike price, and for a put, the amount by which the strike price exceeds the underlying's price, but never less than zero. **Time value** is the rest. It reflects the chance that the option will gain intrinsic value before it expires, and it shrinks to zero by expiration. An option that is not designated as a hedge is carried at fair value with every change in earnings, including the change in time value.

When an option is designated as a hedge, the entity often excludes its time value from the assessment of effectiveness, because the hedged item has nothing that behaves like time value. The change in intrinsic value is then treated like any other hedging gain or loss: in a cash flow hedge, it goes to OCI. The excluded time value reaches earnings in one of two ways. By default, the option's initial time value is amortized into earnings on a systematic and rational basis over the option's life, and any difference between that amortization and the actual change in time value goes to OCI. Alternatively, the entity may elect to recognize each change in time value in earnings as it occurs.

For example, on October 1, Year 1, Grizzly Inc. pays \$9,000 for a call option to buy 100,000 bushels of wheat at \$6.00 a bushel in March, Year 2, when wheat sells for \$6.00. With no intrinsic value yet, the whole \$9,000 is time value. At December 31, wheat sells for \$6.10, and the option is worth \$14,000: \$10,000 of intrinsic value (\$0.10 × 100,000) and \$4,000 of time value. If the option is not a hedge, Grizzly reports the \$5,000 increase as a gain in earnings.

```drawing
# Option fair value splits into intrinsic value and time value
text: Intrinsic value versus time value for Grizzly Inc.'s call option on 100,000 bushels of wheat at a $6.00 strike price. On Oct 1 (spot $6.00), the $9,000 fair value is 100% time value and $0 intrinsic value. On Dec 31 (spot $6.10), the $14,000 fair value comprises $10,000 intrinsic value ($0.10 times 100,000 bushels) and $4,000 remaining time value. The net +$5,000 fair value change equals +$10,000 intrinsic gain minus $5,000 time value decay.
[left 52]
stack max=14000 Oct 1 (wheat $6.00): $9,000 total FV
- gray 9000 $9,000 ;; Time value (100%)
stack max=14000 Dec 31 (wheat $6.10): $14,000 total FV
- green 10000 $10,000 ;; Intrinsic ($0.10 x 100k)
- gray 4000 $4,000 ;; Time value
small Undesignated: +$5,000 net gain in NI; CF hedge (time excluded): +$10k to OCI
[right]
cap Fair value bridge: Oct 1 to Dec 31
bridge h=360 $
- (start) Oct 1 // premium | 9000
- green Intrinsic // gain | +10000
- Time value // decay | -5000
- (total) dark Dec 31 // fair value | 14000
small Time value decays to $0 by expiration
[phone]
stack max=14000 Oct 1 (spot $6.00): $9,000 FV
- gray 9000 $9,000 ;; Time value ($0 intrinsic)
stack max=14000 Dec 31 (spot $6.10): $14,000 FV
- green 10000 $10,000 ;; Intrinsic ($0.10 x 100k)
- gray 4000 $4,000 ;; Remaining time value
bridge h=310 $
- (start) Oct 1 | 9000
- green Intrinsic | +10000
- Time // decay | -5000
- (total) dark Dec 31 | 14000
```

<MultipleChoice id="MCQ-BAR-00720">

On October 1, Year 1, Panda Industries pays \$12,000 for a put option to sell 100,000 bushels of corn at \$4.50 a bushel on March 31, Year 2, when corn sells for \$4.50 a bushel. Panda does not designate the option as a hedge. At December 31, Year 1, corn sells for \$4.30 a bushel, and the option's fair value is \$26,000. What amount should Panda report as a gain on the option in its Year 1 income statement?

- \$8,000
  > This writes off the whole \$12,000 premium and counts only the \$20,000 of intrinsic value. The premium is the option's fair value when bought, and the option is carried at fair value, so the gain is the change from \$12,000 to \$26,000.
- [o] \$14,000
  > The option's fair value rose from the \$12,000 premium to \$26,000, and all of the change goes to earnings because the option is not a hedge.
- \$20,000
  > This is the change in intrinsic value alone. Without a hedge designation, the decline in time value, from \$12,000 to \$6,000, also goes to earnings.
- \$26,000
  > This treats the option's whole year-end fair value as a gain, ignoring the \$12,000 premium Panda paid. The option was recorded at that premium when bought.

The option was at the money when bought, so the \$12,000 premium was all time value. At year-end, its intrinsic value is (\$4.50 - \$4.30) × 100,000 = \$20,000, and its time value is \$26,000 - \$20,000 = \$6,000. An option that is not designated as a hedge is carried at fair value, with every change in earnings: \$20,000 of intrinsic value gained less \$6,000 of time value lost, a \$14,000 gain.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00721">

On November 1, Year 1, Bear Co. pays \$8,000 for a call option to buy €500,000 on March 1, Year 2, at \$1.10 per euro, the current spot rate. In its cash flow hedge of a probable purchase, Bear excludes the option's time value from the assessment of effectiveness and amortizes the initial time value straight-line. At December 31, Year 1, the spot rate is \$1.13, and the option's fair value is \$19,000, including \$4,000 of time value. Ignoring income taxes, what amounts from the option should Bear report in other comprehensive income and in earnings for Year 1, respectively?

- \$0; \$11,000 gain
  > This reports the whole change in fair value in earnings, as if the option were not a hedge. In a cash flow hedge, the change in intrinsic value goes to OCI.
- \$11,000 gain; \$0
  > This puts the whole change in fair value in OCI. Because the time value is excluded from the assessment of effectiveness, its initial amount is amortized into earnings over the option's life.
- \$15,000 gain; \$0
  > This reports the change in intrinsic value correctly but leaves out the time value. The excluded component reaches earnings through the amortization of the \$8,000 initial time value, \$4,000 of it in Year 1.
- [o] \$15,000 gain; \$4,000 loss
  > The \$15,000 change in intrinsic value goes to OCI, and two months of the \$8,000 initial time value, \$4,000, are amortized into earnings. The actual decline in time value is also \$4,000, so nothing more goes to OCI.

Intrinsic value rose from \$0 to (\$1.13 - \$1.10) × €500,000 = \$15,000, which goes to OCI in a cash flow hedge. The excluded time value fell from \$8,000 to \$4,000. Under the amortization approach, Bear recognizes \$8,000 × 2/4 = \$4,000 in earnings for November and December, and because that equals the actual decline in time value, no difference goes to OCI. Together, OCI and earnings account for the option's \$11,000 increase in fair value: \$15,000 - \$4,000.

</MultipleChoice>

---

## Discontinuing Hedge Accounting {/* #discontinuing-hedge-accounting */}

<Picture name="ledger" />

Hedge accounting stops **prospectively** when the derivative expires or is sold or terminated, when the hedge is no longer highly effective, or when the entity removes the designation. What happens to amounts already recorded depends on the type of hedge:

- **Fair value hedge.** No further adjustments are made to the hedged item. The adjustments already made stay in its carrying amount and are amortized to earnings over the item's remaining life, like any other part of its carrying amount.
- **Cash flow hedge.** The amount in AOCI generally **stays there** and is reclassified when the forecasted transaction affects earnings. The exception: if it becomes **probable that the forecasted transaction will not occur** (by the end of the originally specified period or within two months after), the AOCI amount is reclassified to earnings **immediately**.

A delay alone does not trigger that exception. If a forecasted purchase slips a month past the documented period but is still expected within the two months that follow, the gain or loss stays in AOCI until the purchase affects earnings. Removing the designation works the same way: hedge accounting stops, but the amount already in AOCI waits for the hedged transaction.

<MultipleChoice id="MCQ-BAR-00722">

During Year 2, Panda Industries has three cash flow hedges of forecasted transactions, each with a gain deferred in AOCI:

| Hedged transaction | What happened in Year 2 | Gain in AOCI |
|---|---|---:|
| Purchase of natural gas | The purchase is now expected one month after the period documented at inception | \$12,000 |
| Purchase of copper | Panda removed the hedge designation; the purchase is still probable | 18,000 |
| Sale of equipment to a customer | The customer canceled the order, and it is probable the sale will not occur | 30,000 |

None of the forecasted transactions has affected earnings yet. What amount should Panda reclassify from AOCI into its Year 2 earnings?

- [o] \$30,000
  > Only the canceled sale is probable not to occur, so only its \$30,000 gain is reclassified into earnings at once.
- \$42,000
  > This also reclassifies the natural gas hedge. A delay does not release the AOCI amount as long as the transaction is still expected within two months after the originally documented period.
- \$48,000
  > This also reclassifies the copper hedge. Removing the designation stops hedge accounting prospectively, but the gain stays in AOCI until the purchase affects earnings.
- \$60,000
  > This reclassifies every hedge whose accounting has stopped. Ending hedge accounting leaves the AOCI amount in place; only a forecasted transaction that is probable not to occur releases it immediately.

When a cash flow hedge is discontinued, the amount in AOCI generally stays there and is reclassified when the hedged transaction affects earnings. The exception is a forecasted transaction that is probable not to occur by the end of the originally specified period or within two months after it: its AOCI amount is reclassified into earnings immediately. Only the canceled equipment sale fits. The \$12,000 and \$18,000 stay in AOCI until the gas and copper purchases affect earnings, for example when the inventory made with them is sold.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00723">

At December 31, Year 2, Grizzly Inc. terminates the swap in a fair value hedge of its \$2,000,000 fixed-rate note payable, which is due in three years. Hedge adjustments have increased the note's carrying amount to \$2,030,000. How should Grizzly account for the \$30,000 adjustment?

- Recognize it in earnings at once, as a gain or loss
  > Ending hedge accounting stops further adjustments to the note; it does not release the adjustments already made. They remain part of the note's carrying amount.
- Move it to AOCI and reclassify it when the note is repaid
  > AOCI holds the gains and losses of cash flow and net investment hedges. A fair value hedge adjustment is part of the hedged item's carrying amount, not of AOCI.
- Keep it in the carrying amount until the note is repaid
  > The adjustment does stay in the carrying amount, but it is not left there unchanged. Like the rest of the carrying amount, it is amortized to earnings over the note's remaining life.
- [o] Amortize it to earnings over the note's remaining life
  > The adjustment stays in the note's carrying amount and, like any other part of it, is amortized to earnings over the three years until maturity.

Hedge accounting stops prospectively when the derivative is terminated. For a fair value hedge, no further adjustments are made to the hedged item, and the adjustments already made stay in its carrying amount, where they are amortized to earnings over the item's remaining life. Grizzly therefore amortizes the \$30,000 over the three years until the note matures, which reduces its interest expense, and the note's carrying amount returns to \$2,000,000 by maturity.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic (ASC 815) | Key rule | Where gains and losses go |
|---|---|---|
| **Derivative definition** | Underlying + notional amount (or payment provision), little or no initial net investment, and net settlement | Measured at **fair value** on the balance sheet; undesignated derivatives go straight to **net income** |
| **Fair value hedge** | Hedges exposure to changes in the fair value of a recognized asset/liability or firm commitment (for example, fixed-rate debt swapped to floating) | Both the derivative gain/loss and the offsetting hedged-item basis adjustment go to **net income** in the same line |
| **Cash flow hedge** | Hedges exposure to variable cash flows of a recognized asset/liability or probable forecasted transaction (for example, floating-rate debt swapped to fixed, or forecasted purchase) | Entire derivative gain/loss goes to **OCI (AOCI)** and reclassifies to **net income** when the hedged transaction affects earnings |
| **Net investment hedge** | Hedges foreign currency exposure of a net investment in a foreign operation | Effective portion goes to **OCI (cumulative translation adjustment)** until the foreign entity is sold or liquidated |
| **Discontinuing hedge accounting** | Stops prospectively on termination or loss of effectiveness | Fair value basis adjustment amortizes over remaining life; cash flow AOCI stays in AOCI unless the forecasted transaction is **probable not to occur** (reclassify immediately to earnings) |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00724">

Polar Inc. enters into four contracts, none of them traded on an exchange. Each has an underlying and a notional amount or payment provision, requires no initial net investment, and can be settled net in cash. Which of the following contracts is excluded from derivative accounting by the scope exception for underlyings specific to one of the parties?

- Payment tied to SOFR rising above 5%
  > SOFR is a market interest rate. The scope exception does not cover underlyings based on a market rate, price, or index, so this contract is a derivative.
- Payment tied to the price of copper on a set date
  > The price of copper is a market price. The exception covers underlyings based on one party's own operations or activities, not market prices.
- Payment tied to the price of a bond Polar holds
  > The exception does not cover underlyings based on the price or performance of a financial asset or liability of one of the parties.
- [o] Payment tied to Polar's EBITDA for Year 2
  > Polar's EBITDA comes from its own operations, so the contract falls within the scope exception for non-exchange-traded contracts with underlyings specific to one of the parties.

A contract that meets the definition of a derivative can still be excluded from ASC 815. The scope exception for underlyings specific to one of the parties covers contracts that are not exchange-traded and whose underlying is based on the operations or activities of one of the parties, such as its EBITDA or net income, or an event such as reaching a product milestone. It does not cover underlyings based on a market rate, price, or index (SOFR, copper), or on the price or performance of a party's financial asset or liability (the bond), so those three contracts are derivatives measured at fair value.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00725">

On January 1, Year 1, Kodiak Corp. issues a \$4,000,000, 6% note payable at par and enters a matching swap to receive 6% fixed and pay SOFR, which is 6% for Year 1. Its treasurer intends the swap as a hedge, but Kodiak prepares no hedge documentation. By December 31, Year 1, the swap's fair value is an asset of \$70,000, and a fall in the benchmark rate has raised the note's by \$72,000. What amounts should Kodiak report as the note's carrying amount and as the swap's effect on Year 1 earnings, respectively?

- \$4,000,000; \$0
  > This leaves the swap's gain out of earnings, as if it were deferred in OCI or not recognized at all. Every derivative is carried at fair value, and without a hedge designation every change goes to earnings.
- [o] \$4,000,000; \$70,000 gain
  > Without documentation at inception, hedge accounting is not available. The swap is carried at fair value with its \$70,000 gain in earnings, and the note stays at amortized cost.
- \$4,070,000; \$0
  > This adjusts the note by the swap's change in fair value, as the shortcut method would. No hedge accounting method applies without formal documentation at inception.
- \$4,072,000; \$2,000 loss
  > This is fair value hedge accounting: the note is adjusted for the change caused by the benchmark rate, offsetting the swap's gain. It requires formal designation and documentation at inception, which Kodiak lacks.

Hedge accounting is elective and must be earned, starting with formal designation and documentation at inception. Without it, the swap gets the default treatment: it is carried at fair value, and its \$70,000 gain goes to earnings. The note is not a hedged item, so it stays at its \$4,000,000 amortized cost, and its \$72,000 increase in fair value is not recorded. Kodiak's earnings rise by the swap's gain even though its economic position barely changed, which is the mismatch hedge accounting would have fixed.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00726">

Grizzly Inc. holds a \$3,000,000 note receivable at SOFR and designates, as a highly effective hedge, a matching swap under which it receives 5% fixed and pays SOFR. Which kind of hedge is this, and where does Grizzly report the changes in the swap's fair value until the hedged interest affects earnings, respectively?

- Fair value hedge; earnings
  > Receive-fixed swaps hedge the fair value of fixed-rate items, such as fixed-rate debt. Grizzly's note pays a variable rate, so the risk being hedged is the variability of its cash flows.
- Fair value hedge; OCI
  > Grizzly is hedging variable cash flows, not a fair value. A fair value hedge would also report the swap's changes in earnings, not OCI.
- Cash flow hedge; earnings
  > The kind of hedge is right, but a cash flow hedge reports the swap's changes in OCI and reclassifies them into earnings as the hedged interest income affects earnings.
- [o] Cash flow hedge; OCI
  > The swap fixes the interest Grizzly will receive on a variable-rate asset, a hedge of future cash flows. Its fair value changes go to OCI until the hedged interest is earned.

Whether a swap hedges fair value or cash flows depends on the hedged item, not on which leg is fixed. A variable-rate asset has variable cash flows, and a receive-fixed swap turns them into fixed interest income, so this is a cash flow hedge. The swap's changes in fair value go to OCI and are reclassified into interest income as the hedged interest affects earnings. A receive-fixed swap is a fair value hedge when it protects fixed-rate debt, whose fair value is what changes.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00727">

Polar Inc. designates a \$2,000,000 swap, under which it receives 7% fixed and pays SOFR, as a fair value hedge of the benchmark interest rate risk of its \$2,000,000, 7% note payable. Both settle each December 31, and SOFR is 5.5% for Year 2. The Year 2 changes in the fair values of the swap and of the note from the benchmark rate offset exactly. What amount should Polar report as interest expense for Year 2?

- [o] \$110,000
  > The note's \$140,000 of fixed interest less the \$30,000 net settlement Polar receives on the swap, which is presented in interest expense. Polar pays the equivalent of SOFR, 5.5%.
- \$140,000
  > This is only the note's fixed interest. The net swap settlement, which Polar receives because 7% exceeds SOFR, also belongs in interest expense, the hedged item's line.
- \$170,000
  > This adds the net settlement instead of subtracting it. Polar receives 7% and pays 5.5% on the swap, so it receives the difference.
- \$250,000
  > This adds Polar's SOFR payment on the swap, \$110,000, to the fixed interest and ignores the 7% Polar receives. The swap settles net: Polar receives only the \$30,000 difference.

In a fair value hedge, the swap's net settlements and changes in fair value are presented in the same income statement line as the hedged item's interest. Polar receives (7% - 5.5%) × \$2,000,000 = \$30,000 from the swap. Because the swap's change in fair value and the note's hedge adjustment offset exactly, interest expense is the \$140,000 of fixed interest less the \$30,000, or \$110,000. The swap has turned Polar's fixed-rate debt into debt at SOFR: 5.5% of \$2,000,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00728">

On January 1, Year 1, Grizzly Inc. takes out a three-year, \$4,000,000 loan at SOFR and enters a matching swap, designated as a cash flow hedge, under which it pays 5% fixed and receives SOFR. Both settle each December 31. SOFR is 5% for Year 1 and 6% for Year 2 and Year 3. After settlement, the swap's fair value is an asset of \$73,000 at the end of Year 1 and \$38,000 at the end of Year 2. Ignoring income taxes, what amount should Grizzly report as accumulated other comprehensive income from the swap at December 31, Year 2?

- \$33,000
  > This reclassifies the \$40,000 settlement but leaves out the swap's \$5,000 increase in fair value during Year 2. Before it paid the \$40,000, the swap was worth \$78,000, up from \$73,000.
- [o] \$38,000
  > The \$73,000 opening balance, plus the swap's \$5,000 increase in fair value during Year 2, less the \$40,000 reclassified into interest expense when the Year 2 interest affected earnings.
- \$40,000
  > This is the net settlement Grizzly expects for Year 3, without discounting. The swap is carried at fair value, the present value of that receipt, and here AOCI tracks the swap's fair value.
- \$78,000
  > This records the swap's change in fair value in OCI but never reclassifies the \$40,000 settlement. When the hedged Year 2 interest affects earnings, that amount moves from AOCI to interest expense.

The swap's fair value changes go to OCI. In Year 2, the swap rose from \$73,000 to \$78,000 (the \$38,000 left after settlement plus the \$40,000 received), so OCI increases by \$5,000. The net settlement of (6% - 5%) × \$4,000,000 = \$40,000 is reclassified from AOCI into interest expense as the hedged interest payment affects earnings. AOCI is \$73,000 + \$5,000 - \$40,000 = \$38,000, equal to the swap's fair value, because every change in the swap's value has gone through OCI and only settled amounts have left it.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00729">

Bear Co. has \$45,000 of net gains in accumulated other comprehensive income from euro forward contracts, since settled, that hedged its net investment in Sun Bear GmbH, its German subsidiary. In Year 4, Bear sells all of its shares in Sun Bear. How should Bear account for the \$45,000?

- Keep it in AOCI, since the hedge ended when the forwards settled
  > Settling the forwards ended the hedge, but the gains stay in AOCI only until the foreign operation is sold or liquidated. The sale releases them.
- Move it directly to retained earnings, bypassing net income
  > Gains on a net investment hedge are reclassified through earnings, not transferred directly to retained earnings.
- [o] Report it in earnings as part of the gain or loss on sale
  > Gains on a net investment hedge stay in the cumulative translation adjustment until the foreign operation is sold or liquidated, and then they are reclassified into earnings with the gain or loss on the sale.
- Amortize it into earnings over the original terms of the forwards
  > Amortization over a remaining life applies to fair value hedge adjustments to a hedged item. Net investment hedge gains wait in AOCI for the sale or liquidation of the foreign operation.

A hedge of a net investment in a foreign operation reports the hedging instrument's gains and losses in OCI, as part of the cumulative translation adjustment, where they offset the translation losses and gains on the investment. They remain there until the foreign operation is sold or liquidated. When Bear sells Sun Bear, the \$45,000, together with the rest of Sun Bear's cumulative translation adjustment, is reclassified into earnings as part of the gain or loss on the sale.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00730">

On June 30, Year 2, Panda Industries discontinues hedge accounting for a forward contract that is no longer a highly effective cash flow hedge of a natural gas purchase in March, Year 3. The purchase is still probable. At that date, AOCI holds a \$40,000 gain on the forward, \$10,000 of it from Year 2. From July 1 to December 31, Year 2, the forward's fair value rises by \$6,000. Ignoring income taxes, what amounts from the forward should Panda report in AOCI at December 31, Year 2, and in Year 2 earnings, respectively?

- \$0; \$46,000
  > This releases the AOCI balance into earnings when hedge accounting stops. Only a forecasted transaction that is probable not to occur does that, and Panda's purchase is still probable.
- \$30,000; \$16,000
  > This moves all of Year 2's change in fair value to earnings, including the \$10,000 that arose while the hedge was still highly effective. Discontinuance is prospective, so that gain stays in AOCI.
- [o] \$40,000; \$6,000
  > The \$40,000 deferred while hedge accounting applied stays in AOCI until the gas purchase affects earnings, and the \$6,000 increase after June 30 goes to earnings.
- \$46,000; \$0
  > This keeps recording the forward's changes in OCI after hedge accounting ends. From July 1, the forward is an ordinary derivative, and its changes in fair value go to earnings.

Once hedge accounting is discontinued, the forward is a derivative without a hedge designation, so its later changes in fair value go to earnings: \$6,000 for July through December. The \$40,000 already in AOCI generally stays there and is reclassified when the hedged purchase affects earnings, as long as the purchase is still probable. Only if it became probable that the purchase would not occur would the \$40,000 be reclassified into earnings at once.

</MultipleChoice>
