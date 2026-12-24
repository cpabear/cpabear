---
chapter: tcp-how-to-review-asset-disposition-schedules
---

## review-pass-order
title: Order of the review passes
section: how-to-review-an-asset-disposition-schedule

Reviewing a disposition schedule: three passes

???

1. **Completeness:** every disposition is on the schedule.
2. **Accuracy:** the amount realized and the adjusted basis are right.
3. **Character:** ordinary, §1231, or capital.

There is no point characterizing a gain whose amount is wrong, or checking amounts on a list that is missing a sale.

## completeness-direction
title: Testing a schedule for completeness
section: completeness-find-every-disposition

Completeness test of a disposition schedule: starting point

???

**With the source documents**, finding each one's disposition on the schedule: the tax depreciation schedule, closing statements, Forms 1099, insurance settlements, and purchase invoices.

The schedule is usually built from the book disposal report, and assets leave a business in ways that never reach that report.

## equipment-trade-in
title: Trade-in of a business truck
section: completeness-find-every-disposition

Business truck trade-in: tax reporting

???

**As a sale of the old truck.** Since 2018, like-kind exchange treatment covers only real property, so trading in a vehicle or machine is taxable.

The purchase invoice for the new truck shows the trade-in allowance.

## foreclosure-recourse-vs-nonrecourse
title: Foreclosure on business land
section: foreclosures-and-repossessions

Land (basis \$200,000, FMV \$240,000) foreclosed on a \$310,000 mortgage, nothing more owed.

Result: nonrecourse vs. recourse?

???

**Nonrecourse:** a \$110,000 gain. The amount realized is the whole debt, and there is no cancellation of debt income.

**Recourse:** a \$40,000 gain on a sale at FMV, plus \$70,000 of ordinary cancellation of debt income, unless an exclusion such as insolvency applies.

## closing-statement-sales-price
title: Sales price on a closing statement
section: accuracy-amount-realized-and-adjusted-basis

Closing statement: price \$500,000, commissions \$30,000, mortgage payoff \$180,000, cash to seller \$290,000.

Gross sales price on Form 4797?

???

**\$500,000**, the amount Form 1099-S reports.

The \$30,000 of commissions is added to basis in a separate column. The payoff is the seller's own debt being repaid with sale proceeds, so it does not reduce the amount realized.

## allowed-or-allowable
title: Depreciation the client never claimed
section: accuracy-amount-realized-and-adjusted-basis

Machine cost \$80,000. Depreciation: \$48,000 could have been claimed, \$36,000 was.

Adjusted basis at sale?

???

**\$32,000.** Basis is reduced by depreciation allowed **or allowable**, so it drops by the full \$48,000 the client was entitled to.

Leaving out a deduction does not help the client: the gain is the same as if it had been claimed.

## half-year-convention-sale-year
title: Half-year convention in the sale year
section: depreciation-in-the-year-of-sale

Half-year convention: equipment three years old, \$10,000 full-year depreciation, sold in February.

Depreciation this year?

???

**\$5,000**, half of a full year's amount, whatever the month of sale. It reduces basis before the gain is computed.

Property placed in service and disposed of in the same year gets no depreciation at all.

## mid-quarter-convention-sale-year
title: Mid-quarter convention in the sale year
section: depreciation-in-the-year-of-sale

Mid-quarter convention: sale-year depreciation by quarter

???

**12.5%, 37.5%, 62.5%, and 87.5%.**

Depreciation runs to the middle of the quarter of disposition: 1½, 4½, 7½, or 10½ months out of 12.

## mid-month-convention-sale-year
title: Mid-month convention in the sale year
section: depreciation-in-the-year-of-sale

Building in service for years, \$24,000 of annual depreciation, sold in September.

Depreciation in the year of sale?

???

**\$17,000.** The mid-month convention gives the 8 months before the month of sale plus half of September: 8.5 months × \$2,000.

## inherited-asset-on-schedule
title: Inherited equipment on the schedule
section: inherited-and-gifted-property

Inherited equipment, quick sale: basis, depreciation, holding period

???

- **Basis:** FMV at the date of death, or at the alternate valuation date if the estate elected it.
- **Depreciation:** only what was claimed after the death.
- **Holding period:** more than one year, however soon the heir sells.

## mixed-use-asset-sale
title: Sale of a mixed-use asset
section: mixed-use-and-converted-property

Pickup, 75% business use: cost \$40,000, \$24,000 of business depreciation, sold for \$20,000.

Gain or loss reported?

???

**A \$9,000 gain on the business part, and no deduction for the \$5,000 loss on the personal part.**

- Business 75%: \$15,000 - (\$30,000 - \$24,000) = \$9,000 gain
- Personal 25%: \$5,000 - \$10,000 = \$5,000 loss, never deductible

Reporting one line would wrongly net the two to \$4,000.

## converted-home-dual-basis
title: Loss on a home converted to rental
section: mixed-use-and-converted-property

Home (basis \$300,000, FMV \$260,000) converted to a rental, then \$20,000 of depreciation. Sold for \$230,000.

Loss?

???

**\$10,000.** For a loss, the starting basis is the **lesser** of FMV or adjusted basis at conversion: \$260,000 - \$20,000 = \$240,000.

For a gain, it is the ordinary adjusted basis: \$300,000 - \$20,000 = \$280,000. A price between \$240,000 and \$280,000 gives neither gain nor loss.

## residual-method-allocation
title: Allocating the price of a business
section: selling-a-whole-business

Whole business sold: how the price is allocated

???

By the **residual method**: the price goes to seven classes of assets in order, each up to the FMV of its assets, and what is left is **goodwill**.

The sale is treated as a sale of each asset, with its own character, not of one capital asset. Buyer and seller each attach Form 8594.

## covenant-and-goodwill-character
title: Covenant vs. goodwill
section: selling-a-whole-business

Seller's gain character: covenant not to compete, goodwill

???

- **Covenant not to compete:** ordinary income.
- **Self-created goodwill:** capital gain, long-term if the business is more than a year old.
- **Purchased goodwill:** §1231 property, with the amortization recaptured as ordinary income under §1245.

## validation-check-vs-diagnostic
title: Validation check vs. diagnostic
section: validation-checks-and-diagnostics

Tax software: validation check vs. diagnostic

???

**Validation check:** whether forms agree with each other and with information returns, such as Form 4797's gross proceeds against the Forms 1099-S on file.

**Diagnostic:** an input that looks wrong, such as a depreciated building reported in Part I of Form 4797.

## resolving-a-software-message
title: Resolving a software message
section: validation-checks-and-diagnostics

Software message on a disposition: how to resolve

???

1. Trace it to the source document.
2. Apply the rule.
3. Correct the input and recompute.

If the item is right as reported, leave it and write a workpaper note explaining why. **Never override a computed amount** to clear a message.

## later-year-gross-profit-percentage
title: Installment sales in later years
section: installment-sales-after-the-year-of-sale

Later-year installments: which gross profit percentage?

???

**The percentage fixed in the year of sale**, applied to the **principal** received this year.

Two traps: recomputing the percentage from the gain before recapture taxes the recapture twice, and interest on the note is separate income, not a payment of the price.

## installments-25-percent-gain-first
title: Rate layers across installments
section: unrecaptured-1250-gain-comes-out-first

\$120,000 Section 1231 gain, \$70,000 of it unrecaptured Section 1250 gain, reported \$40,000 a year.

Taxed at up to 25% each year?

???

**\$40,000, then \$30,000, then \$0.**

The unrecaptured §1250 gain is taken into account first, not pro rata. Only after all \$70,000 has been reported is the gain taxed at 0%, 15%, or 20%.

## installment-note-sale-gain
title: Gain on selling an installment note
section: selling-or-giving-away-the-note

Installment note: \$100,000 unpaid balance, 60% gross profit percentage, sold to a bank for \$92,000.

Gain recognized?

???

**\$52,000.** The note's basis is its unpaid balance less the gain not yet reported on it: \$100,000 × 40% = \$40,000. The gain is \$92,000 - \$40,000.

It has the same character as the gain on the property originally sold.

## personal-property-in-real-estate-exchange
title: Furniture in a real estate exchange
section: personal-property-in-a-real-estate-exchange

\$400,000 land (\$150,000 realized gain) swapped for a \$375,000 building and its \$25,000 of furniture.

Gain, and furniture's basis?

???

**\$25,000 for both.** Only real property is like-kind, so the furniture is boot. It triggers gain up to its FMV and goes on the depreciation schedule as a new asset at that FMV.

A Form 8824 prepared from the deed alone would miss it.

## business-casualty-loss
title: Casualty loss on business property
section: casualties-and-thefts-on-form-4684

Storm damages Bear Co.'s building (basis \$90,000): value falls from \$200,000 to \$140,000, insurance pays \$45,000.

Casualty loss?

???

**\$15,000.** For damaged property, start with the lesser of the decline in value (\$60,000) or the adjusted basis (\$90,000), then subtract insurance.

Business property that is stolen or completely destroyed starts instead at its adjusted basis, less any salvage value, even if its value was lower.

## condemnation-vs-casualty-netting
title: Condemnation vs. casualty netting
section: condemnations-are-not-casualties

Held over one year: business land condemned at a \$30,000 gain, equipment burned at a \$20,000 loss.

Netted as casualties?

???

**No.** Only casualties and thefts go through Form 4684 and are netted among themselves. The \$20,000 net casualty loss is ordinary and stays out of §1231.

The condemnation gain goes directly on Form 4797, into the main §1231 netting.

## condemned-investment-land
title: Condemned investment land
section: condemnations-are-not-casualties

Investment land held 5 years, condemned at a loss: character?

???

**A §1231 loss, not a capital loss.** The condemnation of a capital asset held more than one year in connection with a business or an investment is a §1231 transaction.

If the year's §1231 netting ends in a net loss, it is ordinary and free of the \$3,000 capital loss limit.

## partnership-interest-vs-s-stock
title: Partnership interest vs. S corporation stock
section: selling-a-partnership-interest-or-s-corporation-stock

Partnership interest vs. S corp stock: recapture on sale

???

**Partnership interest:** ordinary income for the seller's share of hot assets (inventory and unrealized receivables, which include that §1245 recapture). The rest is capital gain.

**S corporation stock:** all capital gain. There is no look-through to the corporation's assets.

## form-4797-parts
title: Parts of Form 4797
section: reference-where-each-disposition-goes

Form 4797: what goes in Parts I, II, and III

???

| Disposition | Part |
|---|---|
| Land, over 1 year | I |
| Equipment, gain | III |
| Equipment, loss | I |
| Held 1 year or less | II |

Part III computes recapture, so it takes depreciable property sold at a gain. Part II collects ordinary gains and losses.
