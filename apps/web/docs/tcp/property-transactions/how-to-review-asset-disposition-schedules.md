---
uid: tcp-how-to-review-asset-disposition-schedules
description: "How to review a schedule of asset sales step by step, and where each disposition goes. Free TCP chapter with practice questions."
---

# How to Review Asset Disposition Schedules

<Picture name="scrapped-sold-traded" />

A schedule of asset dispositions lists everything a business sold, traded, scrapped, or lost during the year, with the gain or loss on each. Tax software turns it into Form 4797, Form 6252, Form 4684, and Schedule D, and it computes recapture and netting without arithmetic errors, but only for the dispositions it is told about, at the amounts and asset types it is given. The errors that survive are input errors, and finding them is a skill the TCP blueprint tests at the Analysis level, both in the schedule itself and in the messages the software raises about it.

This page sets out how to work that review. It starts with three passes, in order (completeness, accuracy, and character), and with how to resolve the validation checks and diagnostics software raises. Then it turns to four kinds of disposition that need a closer look: installment sales in later years, like-kind exchanges, casualties and thefts, and gains passed through from partnerships and S corporations. A short reference then shows where each kind of disposition goes on Form 4797 and Schedule D. The rules are taught in [Gains and Losses on Asset Disposition](./gains-and-losses-on-asset-disposition.md), [Related Party Transactions](./related-party-transactions.md), and [Nontaxable Disposition of Assets](./nontaxable-disposition-of-assets.md); this page shows how a reviewer checks that a return applied them. The next page, [Review Exercise: Asset Disposition Schedules](./reviewing-asset-disposition-schedules.md), puts the method to work on two draft schedules for tax year 2026.

---

## The Review, Step by Step {/* #how-to-review-an-asset-disposition-schedule */}

Work the schedule in three passes, in this order. There is no point characterizing a gain whose amount is wrong, or checking amounts on a list that is missing a sale.

```drawing
id: FIG-TCP-00139
# Three passes, and the order matters
text: Three passes over the schedule, in order. First, completeness: is every sale on the list? Second, accuracy: is each amount right? Third, character: is each gain the right kind?
svg h=400
<picture name="blank-box-on-form" x="280" y="180" width="180" height="180" /><picture name="sum-of-employee-cards" x="840" y="180" width="180" height="180" /><picture name="price-tag" x="1400" y="180" width="180" height="180" />
<trail y="240" stops="280, 840, 1400" />
<text x="280" y="328" text-anchor="middle" font-weight="500">Completeness</text><text x="840" y="328" text-anchor="middle" font-weight="500">Accuracy</text><text x="1400" y="328" text-anchor="middle" font-weight="500">Character</text>
<text x="280" y="374" text-anchor="middle" class="ax">Is every sale on the list?</text><text x="840" y="374" text-anchor="middle" class="ax">Is each amount right?</text><text x="1400" y="374" text-anchor="middle" class="ax">Is each gain the right kind?</text>
[phone]
cards h=190
- ![blank-box-on-form] Completeness ;; Is every sale on the list?
- ![sum-of-employee-cards] Accuracy ;; Is each amount right?
- ![price-tag] Character ;; Is each gain the right kind?
```

### Completeness: Find Every Disposition {/* #completeness-find-every-disposition */}

<Picture name="missing-machine-on-floor" />

A disposition schedule is usually built from the book fixed-asset system's disposal report, and assets leave a business in ways that never reach that report. So test completeness from the other side: start with every document that could show a disposition and find each one on the schedule.

- **The tax depreciation schedule.** Every asset removed from it during the year, for any reason, belongs on the disposition schedule. Beginning cost plus additions minus disposals should equal ending cost, so the three totals say what the disposals must have cost, and a shortfall on the schedule is a missing asset (see the example below).
- **Closing statements and Forms 1099-S, 1099-B, and 1099-DA.** Each one must tie to a line. A Form 1099 with no matching line is a missing sale, even if its gain turns out to be deferred or excluded. Form 1099-DA may report proceeds with no basis; the client must supply basis for that wallet or account from its own records.
- **Insurance settlements and condemnation awards.** A casualty, theft, or condemnation is a disposition. Proceeds above basis are a gain unless the client elects [§1033 deferral](./nontaxable-disposition-of-assets.md#involuntary-conversions-irc-1033) and reinvests.
- **Forms 1099-A and 1099-C.** They come from a lender that took property back, canceled a debt, or both. Property that a lender takes back is a sale to the lender, covered under [Foreclosures and Repossessions](#foreclosures-and-repossessions) below.
- **Trade-ins.** Since 2018, [§1031](./nontaxable-disposition-of-assets.md#like-kind-exchanges-irc-1031) covers only real property, so trading in a truck or a machine is a sale. Purchase invoices show the trade-in allowance.
- **Abandonments and scrapping.** Equipment junked during the year produces an ordinary loss of its remaining basis.
- **Related-party transfers.** Read minutes, leases, and purchase agreements for sales to owners, family members, and commonly controlled entities. These rarely come with a Form 1099 and often carry the largest adjustments.

> **Example:** Grizzly Inc.'s tax depreciation schedule shows a beginning cost of \$640,000, additions of \$85,000, and an ending cost of \$560,000. The draft disposition schedule lists a van that cost \$45,000 and a press that cost \$70,000.
>
> - Cost that left during the year = \$640,000 + \$85,000 - \$560,000 = **\$165,000**
> - Cost on the draft = \$45,000 + \$70,000 = **\$115,000**
> - Cost of something missing = **\$50,000**
>
> The reviewer looks for an asset that cost \$50,000 and finds it on the invoice for one of the additions, a new forklift: the dealer took the old forklift in trade. The draft needs a line for the old one, sold for its trade-in allowance. The reviewer also checks that the new forklift went into the additions at its full price, not at the cash paid after the allowance.

```drawing
id: FIG-TCP-01192
# The totals say that $50,000 is missing
text: The $165,000 of cost that left Grizzly Inc.'s depreciation schedule during the year: a van of $45,000 and a press of $70,000 are on the draft disposition schedule, and $50,000 is missing from it.
stack max=165000 Cost that left during the year: $165,000
- gray 45000 $45,000 ;; The van
- gray 70000 $70,000 ;; The press
- green 50000 __$50,000__ ;; Not on the draft
```

<MultipleChoice id="MCQ-TCP-00726">

In March 2026, Bear Co. traded in a delivery van for a new van priced at \$62,000, paying \$41,000 in cash after a \$21,000 trade-in allowance. The old van cost \$50,000, and its tax depreciation totals \$44,000. The draft omits the trade-in and records the new van at \$47,000. What gain should Bear report on the trade-in, and what is its basis in the new van, respectively?

- \$0; \$47,000
  > This is the draft's like-kind treatment. Since 2018, §1031 covers only real property, so trading in a van is a sale.
- \$15,000; \$47,000
  > This recognizes the gain but keeps the draft's carryover basis. Once the trade-in is treated as a sale, the new van is a purchase at its full \$62,000 price.
- [o] \$15,000; \$62,000
  > The old van is sold for the \$21,000 allowance against its \$6,000 adjusted basis, and the new van's basis is its cost: \$41,000 of cash plus the \$21,000 allowance.
- \$21,000; \$62,000
  > This treats the whole trade-in allowance as gain. The gain is the allowance less the old van's \$6,000 adjusted basis.

The trade-in is a disposition that belongs on the schedule. Bear sells the old van to the dealer for the \$21,000 allowance, and the van's adjusted basis is \$50,000 - \$44,000 = \$6,000, so the gain is \$15,000. The gain is less than the \$44,000 of depreciation, so all of it is §1245 ordinary income. The new van's basis is its full \$62,000 cost, which Bear depreciates as a new purchase. The two corrections go together: fixing the missing sale also fixes the new van's basis.

```drawing
id: FIG-TCP-01048
# The allowance sells one van and helps buy the other
text: Bars to compare. The new van: $62,000: $41,000 (cash) and $21,000 (trade-in allowance). The old van, sold for $21,000: $6,000 (basis) and $15,000 (gain that the draft missed).
stack max=62000 The new van: $62,000
- gray 41000 $41,000 ;; Cash
- dark 21000 $21,000 ;; Trade-in allowance
stack max=62000 The old van, sold for $21,000
- gray 6000 $6,000 ;; Basis
- green 15000 $15,000 ;; Gain that the draft missed
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00727">

Polar Inc.'s 2026 tax fixed-asset roll-forward shows beginning cost of \$2,400,000, additions of \$350,000, and ending cost of \$2,520,000. The draft disposition schedule lists two sales of assets with a total cost of \$180,000. The reviewer traces the difference to a packaging machine that Polar scrapped in August 2026 for no proceeds, after claiming \$42,000 of tax depreciation on it. What loss should be added to the schedule for the machine?

- \$0
  > This treats scrapping as a nonevent because nothing was sold. Abandoning business property is a disposition, and the remaining basis is deductible.
- [o] \$8,000
  > The roll-forward shows \$230,000 of disposals, \$50,000 more than the schedule lists. The machine's \$50,000 cost less its \$42,000 of depreciation is an \$8,000 ordinary loss.
- \$50,000
  > This deducts the machine's cost. Basis is cost less the depreciation already claimed, so only \$8,000 remains to deduct.
- \$188,000
  > This treats all of the year's disposals as the machine's cost. The two listed sales account for \$180,000 of the \$230,000, leaving \$50,000 for the machine.

Beginning cost plus additions less ending cost shows \$2,400,000 + \$350,000 - \$2,520,000 = \$230,000 of assets removed during the year. The schedule accounts for \$180,000, so a \$50,000 asset is missing: the scrapped machine. Its adjusted basis is \$50,000 - \$42,000 = \$8,000, and with no proceeds, abandoning it produces an \$8,000 ordinary loss, reported in Part II of Form 4797.

```drawing
id: FIG-TCP-01049
# The roll-forward shows what the schedule left out
text: A running total: Beginning cost, $2,400,000; additions, plus $350,000; two sales on the schedule, minus $180,000; missing machine, minus $50,000; ending cost, $2,520,000.
bridge h=360 min=2000000 $
- (start) Beginning // cost | 2400000
- Additions | +350000
- Two sales on // the schedule | -180000
- Missing // machine | -50000
- (total) Ending // cost | 2520000
small The columns start at $2,000,000.
[phone]
table | Amount
- Beginning cost | $2,400,000
- Additions | 350,000
- Two sales on the schedule | (180,000)
- Missing machine | (50,000)
- (total) Ending cost | $2,520,000
```

</MultipleChoice>

#### Foreclosures and Repossessions {/* #foreclosures-and-repossessions */}

<Picture name="keys-back-to-bank" />

A foreclosure is a sale. When a lender forecloses on business property, accepts a deed in lieu of foreclosure, or repossesses equipment, the client has disposed of the property to the lender, even though no buyer paid anything and the client may think of it as simply losing the asset. The fixed-asset system may never record it, and the lender's Form 1099-A (or Form 1099-C, if the lender also cancels debt) is often the only document that shows it.

Most foreclosed property is worth less than the debt it secures, and then the kind of debt decides the result. If the debt is **nonrecourse**, so the lender can look only to the property, the amount realized is the whole debt the property secured, even though the property is worth less, and there is no cancellation of debt income. If the debt is **recourse**, so the client is personally liable, the transaction splits in two: a sale of the property for its FMV, and cancellation of debt income for any debt the lender forgives above that value. The gain or loss on the sale goes on Form 4797 with the character of the property. The cancellation of debt income is ordinary income reported apart from Form 4797, unless an exclusion such as insolvency applies, and debt the client still owes is not income until the lender forgives it.

For example, Kodiak Corp.'s parking lot has an adjusted basis of \$300,000 and an FMV of \$350,000 and secures a \$420,000 mortgage. If the lender forecloses on a nonrecourse mortgage, Kodiak's amount realized is \$420,000, for a \$120,000 §1231 gain. If the mortgage is recourse and the lender forgives the \$70,000 left after the foreclosure, Kodiak has a \$50,000 §1231 gain and \$70,000 of ordinary cancellation of debt income. The total is the same, but the character is not.

```drawing
id: FIG-TCP-00140
# The kind of debt splits Kodiak's $120,000
text: Kodiak Corp. loses its parking lot in a foreclosure and reports $120,000 either way. If the mortgage is nonrecourse, all $120,000 is Section 1231 gain. If it is recourse and the lender forgives the rest, $50,000 is Section 1231 gain and $70,000 is ordinary income from canceled debt.
stack max=120000 Nonrecourse mortgage
- green 120000 $120,000 ;; Section 1231 gain
stack max=120000 Recourse mortgage
- green 50000 $50,000 ;; Section 1231 gain
- dark 70000 $70,000 ;; Ordinary income, canceled debt
```

<MultipleChoice id="MCQ-TCP-00728">

In 2026, a lender foreclosed on land that Polar Inc. had used in its business for twelve years. The land's adjusted basis was \$500,000 and its FMV was \$380,000, and it secured a \$560,000 nonrecourse mortgage. The lender's Form 1099-A reports the \$560,000 balance and the \$380,000 value. The draft schedule reports a \$120,000 Section 1231 loss and no other income from the foreclosure. What gain or loss and what cancellation of debt income should Polar report, respectively?

- (\$120,000); \$0
  > This is the draft's result, which treats the land as sold for its FMV and ignores the debt. On a nonrecourse loan, the whole debt is the amount realized.
- (\$120,000); \$180,000
  > This applies the rule for recourse debt, a sale at FMV plus forgiven debt. A nonrecourse loan produces no cancellation of debt income, because the whole debt is the amount realized.
- \$0; \$0
  > This treats the foreclosure as a nonevent because Polar received no cash. A foreclosure is a disposition of the property to the lender.
- [o] \$60,000; \$0
  > The amount realized on nonrecourse debt is the full \$560,000 balance, so the gain is \$560,000 - \$500,000 = \$60,000, with no cancellation of debt income.

A foreclosure is a sale of the land to the lender, so it belongs on the schedule. Because the mortgage was nonrecourse, Polar's amount realized is the full \$560,000 of debt it is relieved of, even though the land was worth only \$380,000, and none of the debt is cancellation of debt income. The gain is \$560,000 - \$500,000 = \$60,000, a §1231 gain on land used in the business for more than a year, reported in Form 4797, Part I. The draft's \$120,000 loss used the land's value in place of the debt.

```drawing
id: FIG-TCP-01050
# The price is the debt, not the land's value
text: A timeline. $380,000: Land's value. $500,000: Basis. $560,000: Nonrecourse debt. A period: The draft: a $120,000 loss. A period: $60,000 gain.
timeline 360..580
- 380 w=420 $380,000 ;; Land's value
- 500 w=420 $500,000 ;; Basis
- 560 w=420 __$560,000__ ;; Nonrecourse debt
- span gray 380..500 The draft: a $120,000 loss
- span green 500..560 $60,000 gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00729">

In 2026, Grizzly Inc., a solvent C corporation, transferred land it had used in its business for six years to its lender in a deed in lieu of foreclosure. The land's adjusted basis was \$200,000 and its FMV was \$260,000, and it secured a \$300,000 recourse loan. The lender accepted the deed and canceled the rest of the loan. What Section 1231 gain and what cancellation of debt income should Grizzly report, respectively?

- \$60,000; \$0
  > This measures the sale at the land's FMV but leaves out the \$40,000 of debt the lender forgave above that value, which is ordinary income.
- [o] \$60,000; \$40,000
  > On recourse debt, the land is sold for its \$260,000 FMV, a \$60,000 gain, and the \$40,000 of forgiven debt above that value is cancellation of debt income.
- \$100,000; \$0
  > This treats the loan as nonrecourse, with the whole \$300,000 as the amount realized. On recourse debt, the excess over FMV is cancellation of debt income, not gain.
- \$100,000; \$40,000
  > This counts the forgiven \$40,000 twice, once in the amount realized and again as cancellation of debt income.

A deed in lieu of foreclosure is a sale of the land to the lender. Because Grizzly was personally liable on the loan, the transaction splits in two. The land is treated as sold for its \$260,000 FMV, a \$60,000 §1231 gain in Form 4797, Part I. The lender's cancellation of the other \$300,000 - \$260,000 = \$40,000 is cancellation of debt income, ordinary income that a solvent C corporation has no exclusion for. The total, \$100,000, is what nonrecourse debt would produce, but \$40,000 of it is ordinary income rather than §1231 gain.

</MultipleChoice>

### Accuracy: Amount Realized and Adjusted Basis {/* #accuracy-amount-realized-and-adjusted-basis */}

<Picture name="closing-day" />

Gain is [amount realized minus adjusted basis](../../reg/property-transactions/gains-and-losses.md#computing-gain-or-loss), and each side has a classic error.

The **amount realized** is cash, the FMV of property received, and any liability the buyer assumes or takes the property subject to, minus selling expenses. A closing statement shows several totals, and the wrong one is easy to copy. "Cash to seller" is the price after commissions and after any mortgage paid off from the proceeds. A mortgage paid off at closing is the seller's own debt being repaid with sale proceeds, so it does not reduce the amount realized any more than an assumed mortgage does. Form 4797 wants the gross sales price, which is what Form 1099-S reports, with selling expenses added to basis in a separate column.

The **adjusted basis** must come from the tax fixed-asset records, not the books. Book depreciation is usually straight-line over a useful life; tax depreciation includes [bonus depreciation](../../reg/property-transactions/cost-recovery-depreciation-and-amortization.md#bonus-depreciation), §179 expensing, and MACRS. With 100% bonus depreciation for property acquired after January 19, 2025, and for most property placed in service from late 2017 through 2022, tax basis is often zero while book value is most of the cost.

Basis is reduced by depreciation **allowed or allowable**, which is why Form 4797 asks for "depreciation allowed or allowable." If the client failed to claim depreciation it was entitled to, basis still drops by the amount it could have claimed. Missed depreciation can often be recovered: when it was missed on two or more consecutive returns, the client can generally claim it with an automatic accounting method change on Form 3115 filed for the year of sale. Finally, real property sold with its land must be split between building and land, using the contract allocation or an appraisal, because they go in different parts of Form 4797.

> **Example:** Cub Outfitters Inc., a C corporation, placed a storage building in service in January 2021 at a cost of \$546,000, excluding land, and sold it to an unrelated buyer for \$580,000 in January 2026. Nobody ever entered the building in the tax depreciation schedule, so the draft reports a gain of \$580,000 - \$546,000 = \$34,000.
>
> - **Depreciation allowable.** \$546,000 ÷ 39 = \$14,000 a year, for 60 months under the mid-month convention: **\$70,000**
> - **Adjusted basis.** \$546,000 - \$70,000 = **\$476,000**
> - **Gain.** \$580,000 - \$476,000 = **\$104,000**
> - **Character.** §291 makes 20% × \$70,000 = **\$14,000** ordinary, and the other **\$90,000** is §1231 gain
>
> The missed \$70,000 is not lost. The 2026 return deducts January's part in the usual way and the earlier years' part with Form 3115. So taxable income ends up the same as in the draft, but its makeup is different: the deductions are ordinary, and most of the added gain is §1231 gain.

<MultipleChoice id="MCQ-TCP-00730">

In 2026, Kodiak Corp. sold land it had used as a parking lot for ten years (adjusted basis \$140,000) to an unrelated buyer. The closing statement shows a contract price of \$400,000, commissions and closing costs of \$24,000, payoff of Kodiak's \$180,000 mortgage from the proceeds, and \$196,000 of cash to seller. Form 1099-S reports gross proceeds of \$400,000. The draft schedule reports a sales price of \$196,000. What gain should Kodiak report on the sale?

- \$56,000
  > This is the draft's figure, based on cash to seller. Paying off Kodiak's own mortgage from the proceeds does not reduce the amount realized.
- \$80,000
  > This subtracts the mortgage payoff from the price and leaves out the selling costs. The payoff does not reduce the amount realized, and the costs do reduce the gain.
- \$212,000
  > This subtracts the \$24,000 of selling costs twice, once from the price and again as part of basis. They count once.
- [o] \$236,000
  > The gross price of \$400,000, less \$24,000 of selling costs and the \$140,000 basis, gives a \$236,000 gain.

The amount realized starts from the gross contract price, which is what Form 1099-S reports. The mortgage payoff is Kodiak's own debt repaid from the proceeds, so it does not reduce what Kodiak realized. Commissions and closing costs are expenses of sale, added to basis on Form 4797. The gain is \$400,000 - (\$140,000 + \$24,000) = \$236,000, a §1231 gain on land used in the business.

```drawing
id: FIG-TCP-01051
# The cash that Kodiak took home is not the price
text: Bars to compare. Where the $400,000 price went: $196,000 (cash to seller), $180,000 (Kodiak's own mortgage) and $24,000 (costs). How much of it is gain: $236,000 (gain), $140,000 (basis) and $24,000 (costs).
stack max=400000 Where the $400,000 price went
- gray 196000 $196,000 ;; Cash to seller
- dark 180000 $180,000 ;; Kodiak's own mortgage
- gray 24000 $24,000 ;; Costs
stack max=400000 How much of it is gain
- green 236000 $236,000 ;; Gain
- gray 140000 $140,000 ;; Basis
- gray 24000 $24,000 ;; Costs
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00731">

In 2026, Grizzly Inc. sold a machine to an unrelated buyer for \$90,000. Grizzly bought the machine in 2023 for \$120,000. For its books, Grizzly depreciated it straight-line, \$36,000 through the sale; its tax fixed-asset ledger shows \$96,000 of depreciation, including Section 179 expensing. The draft schedule reports a gain of \$6,000. What amount of Section 1245 ordinary income should Grizzly report on the sale?

- \$6,000
  > This is the draft's gain, computed from book basis. The gain for tax purposes uses tax basis, which reflects the tax depreciation.
- \$36,000
  > This limits recapture to the book depreciation. Recapture is measured by the depreciation taken for tax purposes, §179 included.
- [o] \$66,000
  > The tax basis is \$120,000 - \$96,000 = \$24,000, so the gain is \$66,000, and all of it is recapture because it is less than the \$96,000 of tax depreciation.
- \$96,000
  > This recaptures all of the tax depreciation. Recapture cannot exceed the gain on the sale.

Adjusted basis must come from the tax ledger: \$120,000 - \$96,000 = \$24,000. The gain is \$90,000 - \$24,000 = \$66,000, not the \$6,000 that the \$84,000 book basis gives. Section 1245 recaptures all depreciation, including §179 and bonus, up to the gain, so all \$66,000 is ordinary income, computed in Part III of Form 4797.

```drawing
id: FIG-TCP-01052
# Book depreciation hid $60,000 of the gain
text: Columns. Depreciation: $36,000 (Books), $96,000 (Tax). Basis: $84,000 (Books), $24,000 (Tax). Gain: $6,000 (Books), $66,000 (Tax).
columns h=360 $
- (legend) gray Books
- (legend) green Tax
- Depreciation | 36000 | 96000
- Basis | 84000 | 24000
- Gain | 6000 | 66000
[phone]
table | Books | Tax
- Cost | $120,000 | $120,000
- Depreciation | (36,000) | (96,000)
- Basis | 84,000 | 24,000
- (total) Gain at $90,000 | $6,000 | __$66,000__
```

</MultipleChoice>

#### Depreciation in the Year of Sale {/* #depreciation-in-the-year-of-sale */}

<Picture name="truck-sale" />

An asset sold during the year still gets depreciation for the part of the year the client held it, and that depreciation reduces its basis before the gain is computed. Software figures the amount from the disposal date, so the errors come from the inputs: an asset retired without a date keeps a full year's depreciation, and a sale entered in the wrong year skips or adds a partial year. Leaving the deduction out does not help the client, because basis falls by the depreciation allowable whether or not it is claimed.

The convention that applied when the asset was placed in service also sets the amount for the year of sale. Under the half-year convention, an asset gets half of a full year's depreciation in the year of disposition, whatever the month. Under the mid-quarter convention, it gets depreciation to the middle of the quarter of disposition: 12.5%, 37.5%, 62.5%, or 87.5% of a full year for a sale in the first, second, third, or fourth quarter. Buildings use the mid-month convention: the months before the month of sale, plus half of that month. These rules apply to property placed in service in an earlier year; property placed in service and disposed of in the same year gets no depreciation at all.

For example, a machine under the half-year convention whose full-year depreciation for 2026 would be \$8,000 gets \$4,000 for 2026, whether it is sold in February or November. Under the mid-quarter convention, the month matters: the same machine gets \$1,000 if it is sold in February and \$7,000 if it is sold in November. A building with \$12,000 of annual depreciation sold in May gets 4.5 months, or \$4,500, and Logan's building in [Review Exercise: Asset Disposition Schedules](./reviewing-asset-disposition-schedules.md#exercise-1-logan), sold in July at \$15,000 a year, gets 6.5 months, or \$8,125.

<MultipleChoice id="MCQ-TCP-00732">

Kodiak Corp. placed a warehouse in service in 2016. The building cost \$936,000 and is depreciated straight-line over 39 years, \$24,000 a year; the land is recorded separately. Kodiak sold the warehouse and its land to an unrelated buyer on September 18, 2026. The disposal date was never entered in the tax fixed-asset ledger, so the draft claims \$24,000 of depreciation on the building for 2026. What depreciation should Kodiak claim on the building for 2026?

- \$0
  > This applies the rule for property placed in service and disposed of in the same year. The warehouse was placed in service in 2016, so it gets depreciation for the part of 2026 that Kodiak held it.
- \$12,000
  > This applies the half-year convention, which buildings do not use. Residential rental and nonresidential real property use the mid-month convention in the year of sale.
- [o] \$17,000
  > Under the mid-month convention, a building sold in September gets eight full months plus half of September: 8.5 months of the \$24,000 annual amount.
- \$24,000
  > This is the draft's full year, which the ledger computed because it had no disposal date. Depreciation stops at the middle of the month of sale.

A building uses the mid-month convention in the year it is sold as well as in the year it is placed in service, so it is treated as disposed of in the middle of the month of sale. Kodiak held the warehouse from January 1 to mid-September, 8.5 months, so its 2026 depreciation is \$24,000 × 8.5/12 = \$17,000. Correcting the draft lowers the depreciation deduction by \$7,000 and raises the building's adjusted basis by the same amount, so the gain on the sale falls by \$7,000 too.

```drawing
id: FIG-TCP-01053
# The building's year stops in the middle of September
text: A timeline. January 1. Mid-September: Treated as sold. December 31. A period: 8.5 months: $17,000 of depreciation. A period: $7,000: not allowed.
timeline 0..12
- 0 w=420 January 1
- 8.5 w=420 __Mid-September__ ;; Treated as sold
- 12 w=420 December 31
- span green 0..8.5 8.5 months: $17,000 of depreciation
- span gray 8.5..12 $7,000: not allowed
```

</MultipleChoice>

#### Inherited and Gifted Property {/* #inherited-and-gifted-property */}

<Picture name="old-receipt-in-the-attic" />

Property that the client inherited or received as a gift arrives on the schedule with someone else's history, and the draft often keeps the wrong part of it.

[Inherited property](../../reg/property-transactions/determination-of-basis.md#inherited-property) takes a basis equal to its FMV at the date of death (or the alternate valuation date, if the estate elected it), whatever the decedent paid and however much depreciation the decedent claimed. The decedent's depreciation goes away with the old basis: a transfer at death triggers no recapture, and when the heir sells, §1245 recaptures only the depreciation claimed after the death. An heir is also treated as having held inherited property for more than one year, even if the heir sells it a week after the death. So the decedent's cost on the schedule, or a short-term holding period on an inherited asset, is an error. The value comes from the estate tax return or an appraisal as of the date of death.

A [gift](../../reg/property-transactions/determination-of-basis.md#gifted-property) works the other way. The donee takes the donor's adjusted basis and holding period, and with them the donor's depreciation: the gift itself triggers no recapture, but when the donee sells, recapture counts the depreciation that both of them claimed. (If the property was worth less than the donor's basis at the time of the gift, a loss is measured from that lower value under the [dual basis rule](../../reg/property-transactions/determination-of-basis.md#when-fmv-is-below-the-donors-basis-the-dual-basis-rule).) Ask for the donor's depreciation records, because the donee's own records start at the gift.

<MultipleChoice id="MCQ-TCP-00733">

Ellis's mother died on March 1, 2026, owning investment land worth \$600,000 that she had held since 1998, with a basis of \$150,000. The estate, which did not elect the alternate valuation date, distributed the land to Ellis in June. On October 1, 2026, he sold it to an unrelated buyer for \$640,000, paying \$20,000 of commissions. The draft Form 8949 uses his mother's basis and a holding period that starts in June. What gain should Ellis report, and what is its holding period, respectively?

- [o] \$20,000; long-term
  > Ellis's basis is the \$600,000 value at his mother's death, and an heir is treated as having held inherited property for more than one year.
- \$20,000; short-term
  > This uses the right basis but counts the holding period from the death or the distribution. Inherited property is long-term however briefly the heir holds it.
- \$470,000; long-term
  > This carries over the mother's \$150,000 basis, as for a gift. Inherited property takes its value at death as its basis.
- \$470,000; short-term
  > This is the draft's result, with the mother's basis and a holding period that starts in June. Both are wrong for inherited property.

Property acquired from a decedent takes a basis equal to its FMV at the date of death, \$600,000 here, so the \$450,000 of appreciation during the mother's life is never taxed. Ellis's gain is \$640,000 - \$20,000 - \$600,000 = \$20,000. Because his basis is the value at death, he is treated as having held the land for more than one year, so the gain is a long-term capital gain on Form 8949, although he owned the land for only four months.

```drawing
id: FIG-TCP-01054
# The draft taxed the mother's gain too
text: A table. Price, less commissions, The draft: $620,000; Correct: $620,000. Basis, The draft: (150,000); Correct: (600,000). Gain, The draft: $470,000; Correct: $20,000. Holding period, The draft: Short-term; Correct: Long-term.
table | The draft | Correct
- Price, less commissions | $620,000 | $620,000
- Basis | (150,000) | __(600,000)__
- (total) Gain | $470,000 | $20,000
- Holding period | Short-term | Long-term
[phone]
table | Draft | Correct
- Net price | $620,000 | $620,000
- Basis | (150,000) | __(600,000)__
- (total) Gain | $470,000 | $20,000
- Term | Short | Long
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00734">

In 2024, Jamie's father gave her a skid steer loader, worth \$30,000, that he had bought for \$60,000 and on which he had claimed \$48,000 of business depreciation. Jamie claimed \$7,000 more in her own business before selling it to an unrelated buyer in 2026 for \$25,000. The draft reports \$7,000 of Section 1245 recapture and \$13,000 of Section 1231 gain. What amount of Section 1245 ordinary income should Jamie report?

- \$0
  > This treats the gift like a transfer at death, which wipes out the earlier depreciation. A donee takes over the donor's basis and the recapture that comes with it.
- \$7,000
  > This is the draft's figure, which recaptures only Jamie's own depreciation. Her basis reflects her father's depreciation too, so recapture counts it.
- [o] \$20,000
  > Jamie's basis is her father's \$12,000 less her own \$7,000 of depreciation, so her gain is \$20,000, all of it recapture because it is less than the \$55,000 of depreciation she and her father claimed.
- \$55,000
  > This recaptures all of the depreciation that Jamie and her father claimed. Recapture cannot exceed the gain on the sale.

A gift triggers no recapture, but the donee takes the donor's adjusted basis, \$60,000 - \$48,000 = \$12,000, because the skid steer was worth more than that at the time of the gift. Jamie's depreciation reduces it to \$5,000, so the sale for \$25,000 produces a \$20,000 gain. Section 1245 recaptures the depreciation reflected in that basis, \$48,000 claimed by her father and \$7,000 by Jamie, up to the gain, so all \$20,000 is ordinary income, computed in Form 4797, Part III. The draft started the skid steer's history at the gift.

```drawing
id: FIG-TCP-01055
# The father's depreciation can be recaptured from Jamie
text: Bars to compare. Depreciation that can be recaptured: $55,000: $48,000 (the father's) and $7,000 (Jamie's). Jamie's gain: $20,000: $20,000 (all of it ordinary income).
stack max=55000 Depreciation that can be recaptured: $55,000
- dark 48000 $48,000 ;; The father's
- gray 7000 $7,000 ;; Jamie's
stack max=55000 Jamie's gain: $20,000
- green 20000 $20,000 ;; All of it ordinary income
```

</MultipleChoice>

#### Mixed-Use and Converted Property {/* #mixed-use-and-converted-property */}

<Picture name="farmtruck" />

An asset used partly for business and partly for personal purposes is treated as two assets. A pickup used 80% in the business is 80% business property, with its own basis, depreciation, and recapture, and 20% personal-use property, a capital asset whose loss is never deductible and whose gain is capital gain. Split both the price and the original cost by the business-use percentage, and take the depreciation only from the business part. A draft that reports the sale on one line either nets a nondeductible personal loss against a taxable business gain or deducts the personal part's loss outright.

Property converted from personal use to business or rental use, such as a former home that the client now rents out, has two bases. For depreciation, and for figuring a loss on a sale, the starting basis is the lesser of the property's FMV or its adjusted basis on the date of conversion. For figuring a gain, the starting basis is the ordinary adjusted basis. Depreciation claimed since the conversion comes off both, and a price between the two results produces neither gain nor loss. The rule keeps a decline in value while the owner used the property personally, a nondeductible personal loss, from turning into a deductible business loss, so a draft that measures a loss from the original cost overstates it. The reviewer needs the value at conversion, usually from an appraisal in the client's file.

<MultipleChoice id="MCQ-TCP-00735">

Harper bought a pickup in 2022 for \$50,000 and has used it 80% in her consulting business and 20% for personal purposes ever since. Depreciation on the business part totals \$30,000. In 2026, she sold it to an unrelated buyer for \$20,000. The draft reports one sale, with an adjusted basis of \$20,000 and no gain or loss. What gain should Harper report on the business part, and what loss may she deduct on the personal part, respectively?

- \$0; \$0
  > This is the draft's single line, which nets the two parts. The business part's gain is taxable, and the personal part's loss cannot offset it.
- [o] \$6,000; \$0
  > The business part's \$16,000 share of the price less its \$10,000 adjusted basis is a \$6,000 gain, and a loss on personal-use property is not deductible.
- \$6,000; \$6,000
  > This computes both parts correctly but deducts the personal part's loss. A loss on property held for personal use is never deductible.
- \$10,000; \$0
  > This assigns the whole \$20,000 price to the business part. The price is split by the 80% business use, just as the cost is.

A mixed-use asset is two assets. The business part has an amount realized of 80% × \$20,000 = \$16,000 and an adjusted basis of 80% × \$50,000 - \$30,000 = \$10,000, so its gain is \$6,000, all §1245 recapture because it is less than the \$30,000 of depreciation. The personal part has an amount realized of \$4,000 and a basis of \$10,000, a \$6,000 loss that is not deductible. The draft's one line hid a \$6,000 ordinary gain.

```drawing
id: FIG-TCP-01056
# One pickup, two sales
text: A table. Price, Business, 80%: $16,000; Personal, 20%: $4,000. Basis, Business, 80%: (10,000); Personal, 20%: (10,000). Gain (loss), Business, 80%: 6,000; Personal, 20%: (6,000). On the return, Business, 80%: $6,000; Personal, 20%: $0.
table | Business, 80% | Personal, 20%
- Price | $16,000 | $4,000
- Basis | (10,000) | (10,000)
- Gain (loss) | 6,000 | (6,000)
- (total) On the return | $6,000 | $0
[phone]
table | Business | Personal
- Share of use | 80% | 20%
- Price | $16,000 | $4,000
- Basis | (10,000) | (10,000)
- Gain (loss) | 6,000 | (6,000)
- (total) Reported | $6,000 | $0
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00736">

Rowan bought a house in 2015 for \$380,000 and lived in it until January 1, 2023, when he converted it to a rental. The house and its land were worth \$300,000 on that date. He claimed \$26,000 of depreciation on the rental before selling the property to an unrelated buyer in 2026 for \$290,000, with no selling expenses. The draft reports a loss measured from his original cost. What gain or loss should Rowan report on the sale?

- (\$90,000)
  > This measures the loss from Rowan's \$380,000 cost and ignores the depreciation. The basis for a loss starts from the lower value at conversion and is reduced by depreciation.
- (\$64,000)
  > This is the draft's loss, from the original cost less depreciation. For a loss, the starting basis is the \$300,000 value at conversion, because it was lower than the cost.
- [o] \$0
  > The \$290,000 price is below the \$354,000 basis for a gain but above the \$274,000 basis for a loss, so there is neither gain nor loss.
- \$16,000
  > This uses the basis for a loss to compute a gain. A gain is measured from the original cost less depreciation, \$354,000, and the price is below that.

Property converted from personal use has two bases. For a loss, the starting basis is the lesser of FMV or adjusted basis at conversion, \$300,000, less \$26,000 of depreciation, or \$274,000; the \$290,000 price is above that, so there is no loss. For a gain, the starting basis is the \$380,000 cost less the depreciation, \$354,000; the price is below that, so there is no gain. Rowan reports the sale with neither gain nor loss. The \$80,000 decline in value while he lived in the house was a personal loss, and the conversion rule keeps it from becoming deductible.

```drawing
id: FIG-TCP-01057
# Between the two bases, there is no gain and no loss
text: A timeline. $274,000: Basis for a loss. $290,000: The price. $354,000: Basis for a gain. A period: No gain and no loss.
timeline 255..375
- 274 w=420 $274,000 ;; Basis for a loss
- 290 ^ w=420 __$290,000__ ;; The price
- 354 w=420 $354,000 ;; Basis for a gain
- span green 274..354 No gain and no loss
```

</MultipleChoice>

### Character: Apply the Rules in Order {/* #character-apply-the-rules-in-order */}

<Picture name="checklist" />

Character follows the [order of operations](./gains-and-losses-on-asset-disposition.md#putting-it-together-the-order-of-operations) taught in the main chapter, with the related party rules added. Ask these questions asset by asset, then for the year:

1. **Held more than one year?** If not, the gain or loss is ordinary, and steps 3 to 6 do not apply. Step 2 still does, because a loss on a sale to a related party is disallowed however long the property was held.
2. **Is the buyer related?** A loss on a sale to a related party is [disallowed under §267](./related-party-transactions.md#loss-disallowance-irc-267a1). Gain on property that is depreciable in the buyer's hands, sold between a person and a controlled entity in either direction, is [ordinary under §1239](./related-party-transactions.md#gain-recharacterization-capital-to-ordinary-irc-1239), and that sale cannot use the installment method. Assets sold together are computed one by one, so a disallowed loss cannot be netted against a gain.
3. **Recapture.** Check the asset type first, because equipment coded as §1250 property, or a building coded as land, escapes recapture it owes. [§1245](./gains-and-losses-on-asset-disposition.md#section-1245-depreciation-recapture) property recaptures all depreciation, bonus and §179 included. [§1250](./gains-and-losses-on-asset-disposition.md#section-1250-depreciation-recapture-real-property) property recaptures only excess depreciation, usually zero after 1986, but a C corporation adds the [§291 amount](./gains-and-losses-on-asset-disposition.md#corporations-the-291-add-on). Recapture is [recognized in the year of sale](./gains-and-losses-on-asset-disposition.md#depreciation-recapture-is-never-deferred), even on an installment sale.
4. **§1231 netting**, after casualty gains and losses are netted among themselves.
5. **The [lookback](./gains-and-losses-on-asset-disposition.md#the-1231-lookback-rule).** A net §1231 gain is ordinary up to the nonrecaptured net §1231 losses of the prior five years. Read the five prior returns, not just last year's carryover field.
6. **Rate layers for individuals.** [Unrecaptured §1250 gain](./gains-and-losses-on-asset-disposition.md#unrecaptured-section-1250-gain) is taxed at up to 25%. It is limited to the net §1231 gain and reduced first by any lookback recapture.

Stock sales have their own checks. A loss on [§1244 stock](./gains-and-losses-on-asset-disposition.md#section-1244-small-business-stock) is ordinary up to \$50,000 a year (\$100,000 on a joint return) only for an original holder of stock issued for money or property by a corporation capitalized at \$1,000,000 or less. A §1202 exclusion depends on the acquisition date and holding period.

<MultipleChoice id="MCQ-TCP-00737">

In 2026, Avery, who is single, sold two business assets held more than one year to unrelated buyers: an office building, with \$120,000 of straight-line depreciation, at a \$200,000 gain, and land at a \$30,000 loss. Avery had a net Section 1231 loss of \$25,000 in 2023 and no other Section 1231 transactions from 2021 through 2025. What amount of the 2026 gain is unrecaptured Section 1250 gain, taxed at a maximum rate of 25%?

- \$65,000
  > This subtracts both the land loss and the lookback from the \$120,000. The land loss reduces the 25% gain only when the net §1231 gain is smaller than the unrecaptured §1250 gain.
- [o] \$95,000
  > The \$120,000 of depreciation is less than the \$170,000 net §1231 gain, and the \$25,000 lookback comes out of the 25% gain first.
- \$120,000
  > This stops at the depreciation taken. The lookback recapture of the 2023 loss comes out of the unrecaptured §1250 gain first.
- \$145,000
  > This is the whole long-term capital gain after the lookback. The 25% rate applies only to the part that reflects depreciation; the rest is taxed at 0%, 15%, or 20%.

The building has no §1250 recapture, because it was depreciated straight-line, so its \$200,000 gain is §1231 gain, of which \$120,000 (the lesser of the gain or the depreciation) is unrecaptured §1250 gain. Netting with the land's \$30,000 loss leaves a \$170,000 net §1231 gain. The lookback makes \$25,000 of it ordinary income, and that amount comes out of the 25% layer first: \$120,000 - \$25,000 = \$95,000 is taxed at up to 25%, and the other \$50,000 at 0%, 15%, or 20%.

```drawing
id: FIG-TCP-01058
# The 2023 loss comes out of the 25% layer first
text: Bars to compare. Net Section 1231 gain, before the lookback: $170,000: $120,000 (at up to 25%) and $50,000 (at 0%, 15%, or 20%). After the lookback: $25,000 (ordinary), $95,000 (at up to 25%) and $50,000 (at 0%, 15%, or 20%).
stack max=170000 Net Section 1231 gain, before the lookback: $170,000
- gray 120000 $120,000 ;; At up to 25%
- gray 50000 $50,000 ;; At 0%, 15%, or 20%
stack max=170000 After the lookback
- dark 25000 $25,000 ;; Ordinary
- green 95000 $95,000 ;; At up to 25%
- gray 50000 $50,000 ;; At 0%, 15%, or 20%
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00738">

Casey and Robin, who file jointly, owned stock in Sun Bear Bakery Inc., a domestic corporation that ran a bakery and raised \$800,000 in total for its stock. In 2021, it issued Casey 2,000 shares worth \$20,000 for organizing the business, which Casey reported as compensation, and 6,000 shares for \$60,000 in cash. In 2023, Robin bought 1,000 shares from another founder for \$10,000. The stock became worthless in 2026, and the draft reports a \$90,000 ordinary Section 1244 loss. What amount of the loss is ordinary?

- \$50,000
  > This applies the limit for a single filer. On a joint return the limit is \$100,000, which covers all of the qualifying loss.
- [o] \$60,000
  > Only the 6,000 shares issued to Casey for cash qualify, and their \$60,000 loss is within the \$100,000 joint limit.
- \$70,000
  > This includes Robin's shares, bought from another shareholder. Section 1244 applies only to the original holder of stock issued by the corporation.
- \$80,000
  > This includes the shares issued for organizing the business. Section 1244 stock must be issued for money or property, and services are neither.

Worthless stock is treated as sold on the last day of the year, and §1244 applies to that loss as it would to a sale. The stock qualifies only in the hands of the person to whom a small business corporation (one that raised \$1,000,000 or less for its stock) issued it for money or property. Casey's 6,000 cash shares meet every test, so their \$60,000 loss is ordinary, reported in Form 4797, Part II, and within the \$100,000 joint limit. The \$20,000 loss on the shares issued for services, whose basis is the compensation Casey reported, and Robin's \$10,000 loss on purchased shares are long-term capital losses, \$30,000 in all, on Form 8949.

```drawing
id: FIG-TCP-01059
# Only the shares issued for cash give an ordinary loss
text: A bar. The draft's $90,000 loss: $60,000 (issued to Casey for cash), $20,000 (issued for services) and $10,000 (from a founder).
stack max=90000 The draft's $90,000 loss
- green 60000 $60,000 ;; Issued to Casey for cash
- gray 20000 $20,000 ;; Issued // for services
- gray 10000 $10,000 ;; From // a founder
```

</MultipleChoice>

#### Selling a Whole Business {/* #selling-a-whole-business */}

<Picture name="business-in-parts" />

When a sole proprietor sells the business, or any seller transfers a group of assets that make up a trade or business, the tax law sees a sale of each asset, not of one capital asset called "the business." The price must be allocated among the assets, and each asset's gain takes its own character. Section 1060 requires the residual method: the price goes to seven classes in order, each up to the FMV of its assets, and whatever is left is goodwill. The classes are cash (Class I); actively traded securities (II); receivables (III); inventory (IV); equipment, buildings, and land (V); identifiable intangibles such as customer lists, licenses, and a covenant not to compete (VI); and goodwill and going-concern value (VII). Buyer and seller each attach Form 8594 to their returns, and an allocation they agree to in writing generally binds both.

Character then follows the asset. Inventory produces ordinary income, and so do the receivables of a cash-method business, which have no basis. Equipment brings §1245 recapture, and buildings and land are §1231 property. A payment for the seller's covenant not to compete is ordinary income, because it pays the seller to stay out of the business. Goodwill the seller built is a capital asset, so its gain is capital gain, long-term if the business is more than a year old. Goodwill the seller bought and amortized under §197 is §1231 property instead, with the amortization recaptured as ordinary income under §1245. A draft that reports the whole price less the whole basis as one capital gain gets almost every line wrong.

<MultipleChoice id="MCQ-TCP-00739">

In 2026, Sage sells all of the assets of Black Bear Bakery, a sole proprietorship started in 2016, to an unrelated buyer for \$700,000 in cash. The inventory has an FMV of \$40,000 and a basis of \$30,000, the equipment has an FMV of \$160,000 and an adjusted basis of \$20,000 after \$180,000 of depreciation, and the rest is goodwill that Sage built. The draft reports a \$650,000 long-term capital gain. What amount of long-term capital gain should Sage report?

- [o] \$500,000
  > The residual method puts \$500,000 of the price in goodwill, which Sage built and which therefore has no basis. The inventory and equipment gains are ordinary.
- \$510,000
  > This adds the inventory's \$10,000 gain. Inventory is not a capital asset, so its gain is ordinary income.
- \$640,000
  > This treats the equipment's \$140,000 gain as §1231 gain. It is less than the \$180,000 of depreciation, so all of it is §1245 recapture.
- \$650,000
  > This is the draft's figure, which treats the bakery as one capital asset. The sale of a sole proprietorship is a sale of each of its assets.

A sole proprietorship is sold asset by asset, with the price allocated under the residual method. The inventory takes \$40,000 and the equipment \$160,000, their FMVs, and the remaining \$500,000 is goodwill. The inventory's \$10,000 gain is ordinary income. The equipment's \$140,000 gain is less than its \$180,000 of depreciation, so all of it is §1245 recapture. The goodwill Sage built has no basis and is a capital asset held since 2016, so its \$500,000 gain is long-term capital gain. The total gain, \$650,000, matches the draft, but \$150,000 of it is ordinary income.

```drawing
id: FIG-TCP-01060
# The draft had the right total and the wrong kinds
text: A table. Inventory, Price: $40,000; Ordinary: $10,000; Long-term: $0. Equipment, Price: 160,000; Ordinary: 140,000; Long-term: 0. Goodwill, Price: 500,000; Ordinary: 0; Long-term: 500,000. Total, Price: $700,000; Ordinary: $150,000; Long-term: $500,000.
table Asset | Price | Ordinary | Long-term
- Inventory | $40,000 | $10,000 | $0
- Equipment | 160,000 | 140,000 | 0
- Goodwill | 500,000 | 0 | __500,000__
- (total) Total | $700,000 | $150,000 | $500,000
[phone]
table Gain on | Ordinary | Long-term
- Inventory | $10,000 | $0
- Equipment | 140,000 | 0
- Goodwill | 0 | __500,000__
- (total) Total | $150,000 | $500,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00740">

In 2026, Dakota sells a sole proprietorship she has run since 2018 to an unrelated buyer for \$450,000 in cash. The purchase agreement allocates \$20,000 to inventory with a basis of \$15,000; \$90,000 to equipment with an adjusted basis of \$10,000 after \$100,000 of depreciation; \$60,000 to Dakota's five-year covenant not to compete; and \$280,000 to goodwill she built. The draft reports the covenant payment as long-term capital gain. What amount of ordinary income should Dakota report on the sale?

- \$65,000
  > This treats the equipment's gain as §1231 gain. The \$80,000 gain is less than the \$100,000 of depreciation, so all of it is §1245 recapture.
- \$85,000
  > This is the draft's treatment, which counts the covenant payment as capital gain. A payment for agreeing not to compete is ordinary income to the seller.
- \$140,000
  > This leaves out the inventory's \$5,000 gain. Inventory is not a capital asset, so its gain is ordinary.
- [o] \$145,000
  > The inventory's \$5,000 gain, the equipment's \$80,000 of recapture, and the \$60,000 covenant payment are all ordinary income.

Each asset's gain takes its own character. The inventory's \$20,000 - \$15,000 = \$5,000 gain is ordinary. The equipment's \$90,000 - \$10,000 = \$80,000 gain is less than its \$100,000 of depreciation, so all of it is §1245 recapture. The \$60,000 for the covenant pays Dakota not to compete, which is ordinary income even though the covenant is a Class VI asset in the allocation. Only the goodwill she built is a capital asset, and its \$280,000 gain is long-term capital gain. Ordinary income totals \$5,000 + \$80,000 + \$60,000 = \$145,000.

</MultipleChoice>

### Validation Checks and Diagnostics {/* #validation-checks-and-diagnostics */}

<Picture name="marked-return" />

Tax software raises two kinds of messages. **Validation checks** test whether the forms agree with each other and with information returns: Form 4797, line 1a against the Forms 1099-S and 1099-B on file, the depreciation in Part III against the tax fixed-asset ledger, Form 6252's recapture line against Part III, and the lookback line against last year's file. **Diagnostics** flag inputs that look wrong: a building in Part I with depreciation, a corporation's building with no §291 amount, an asset retired in the fixed-asset ledger with no disposition, or depreciation claimed on an asset placed in service and disposed of in the same year, which gets no MACRS or bonus depreciation at all.

Work every message the same way. Trace it to the source document, apply the rule, correct the input (the sales price, asset type, depreciation, or buyer) and recompute. If the item is right as reported, leave it and write a workpaper note explaining why. Never override a computed amount to clear a message. And expect errors that raise no message, because software cannot read a purchase agreement to see who the buyer is, or know about a §1231 loss on a return prepared in another program.

```drawing
id: FIG-TCP-00141
# Some errors raise no message at all
text: Three kinds of errors and what the software says. When two forms disagree, a validation check fails. When an input looks wrong, such as a building in Part I with depreciation, a diagnostic appears. When the buyer is a related party, nothing appears, because software cannot read the purchase agreement.
cards h=220
- ![two-forms] Two forms disagree ;; A validation check fails
- ![clear] An input looks wrong ;; A diagnostic appears
- ![search] The buyer is related ;; __No message appears__
```

An error in character alone is the easiest to miss, because the total gain does not change. Suppose a C corporation sells a building at a \$90,000 gain after \$50,000 of straight-line depreciation. The draft reports the \$10,000 §291 amount as ordinary income and \$80,000 as §1231 gain. But the deed shows that the buyer is a shareholder who owns 75% of the stock, so §1239 makes all \$90,000 ordinary. Both versions add up to \$90,000. The tax can still change: a capital loss carryover of \$80,000 or more would have absorbed the whole \$80,000 of §1231 gain, as long as the lookback does not apply, and it cannot absorb any ordinary income. So compare the draft and the corrected return by kind of income, and not only in total.

<MultipleChoice id="MCQ-TCP-00741">

Tax software raises four messages on the draft 2026 Form 4797 of Polar Inc., a C corporation, and the reviewer traces each one to the source documents. Which of the following messages should the reviewer clear with a workpaper note rather than by changing an input?

- Basis for a machine differs from the tax ledger, which shows 100% bonus depreciation
  > Basis must come from the tax fixed-asset records, not the books. With 100% bonus depreciation, the machine's tax basis is likely zero, so the input must change.
- A building sold at a gain after straight-line depreciation shows no section 291 amount
  > A corporation's building sold at a gain needs a §291 amount: 20% of the lesser of the gain or the depreciation is ordinary income. The input must change.
- A truck retired in the tax ledger as a trade-in has no matching disposition
  > Since 2018, a trade-in of a vehicle is a sale, not a like-kind exchange, so the missing disposition must be added.
- [o] Gross sales price exceeds cash at closing because the buyer assumed Polar's mortgage
  > A mortgage the buyer assumes is part of the amount realized, so a gross price above the cash received is correct. The reviewer cites the closing statement in a note.

Every message leads back to a source document, and the fix is to the input, never an override of a computed amount. Three of these messages reveal input errors: book basis in place of tax basis, a missing §291 computation, and an unreported trade-in. The fourth reflects a correct entry: the buyer's assumption of Polar's mortgage belongs in the gross sales price, so the reviewer leaves the price as reported and documents why.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00742">

Bear Co., a C corporation, bought a delivery truck for \$60,000 in February 2026 and sold it to an unrelated buyer for \$52,000 in November 2026. The draft claims \$60,000 of bonus depreciation and reports a \$52,000 gain, and a software diagnostic warns that the truck was placed in service and disposed of in the same tax year. What gain or loss should Bear report on the truck, and in which part of Form 4797, respectively?

- [o] (\$8,000); Part II
  > No depreciation is allowed on property placed in service and disposed of in the same year, so the basis stays \$60,000, and a loss on business property held one year or less is ordinary.
- (\$8,000); Part I
  > This reports the loss as a §1231 loss. Business property held one year or less is not §1231 property, so its loss is ordinary.
- \$4,000; Part II
  > This replaces the bonus with a year of regular MACRS, 20% of cost under the half-year convention. Property disposed of in the year it is placed in service gets no depreciation of any kind.
- \$52,000; Part II
  > This keeps the draft's bonus depreciation. The diagnostic is right: no bonus depreciation is allowed on an asset disposed of in the year it is placed in service.

The diagnostic reflects a real error. Property placed in service and disposed of in the same tax year gets no MACRS depreciation and no bonus depreciation, so the truck's basis is its full \$60,000 cost, and the sale produces an \$8,000 loss. The truck was held one year or less, so it is not §1231 property, and the loss is an ordinary loss entered directly in Part II. Bear's taxable income happens to be the same either way, because the draft's \$60,000 deduction less its \$52,000 gain also nets to \$8,000, but the corrected return removes depreciation that was never allowed and a gain that never occurred.

```drawing
id: FIG-TCP-01061
# Two wrong amounts give the same income
text: A table. Depreciation deducted, The draft: ($60,000); Correct: $0. Gain (loss) on the sale, The draft: 52,000; Correct: (8,000). Effect on income, The draft: ($8,000); Correct: ($8,000).
table | The draft | Correct
- Depreciation deducted | ($60,000) | $0
- Gain (loss) on the sale | 52,000 | (8,000)
- (total) Effect on income | ($8,000) | ($8,000)
```

</MultipleChoice>

---

## Dispositions That Need a Closer Look {/* #dispositions-that-need-a-closer-look */}

Four kinds of disposition produce more than their share of review findings, because their amounts come from documents the fixed-asset system never sees: a note's payment history, an exchange's closing statements, an insurance file, and a Schedule K-1.

### Installment Sales After the Year of Sale {/* #installment-sales-after-the-year-of-sale */}

<Picture name="seller-note" />

An [installment sale](./gains-and-losses-on-asset-disposition.md#installment-sales-irc-453) stays on the return for every year a payment comes in, and the later years are where errors creep in, often after a software conversion. The gross profit percentage is fixed in the year of sale: the gross profit, after the recapture recognized up front, divided by the contract price. Each later year's Form 6252 applies that same percentage to the principal received that year. Check the principal against the note's amortization schedule, and the percentage against the year-of-sale Form 6252 rather than a fresh computation.

Three errors are common. A percentage recomputed from the gain before recapture taxes the recapture a second time. Interest received on the note is counted as a payment of the price, when it is interest income reported in full on its own. And a later event goes unrecorded: a sale or other disposition of the note itself triggers the deferred gain (§453B), and so does a related buyer's resale of the property within two years (§453(e)).

The installment method is not available at all for a sale of depreciable property to a controlled entity, as [§1239](./related-party-transactions.md#related-persons-under-1239) defines it, unless the seller shows that avoiding tax was not a principal purpose of the sale (§453(g)). All payments are treated as received in the year of sale, so the whole gain is recognized then, and §1239 makes it ordinary income.

<MultipleChoice id="MCQ-TCP-00743">

In 2024, Kodiak Corp. sold equipment to an unrelated buyer for \$300,000: \$60,000 at closing and a \$240,000 note, payable \$80,000 a year from 2025 through 2027 with adequate interest. The equipment cost \$210,000, and Kodiak had claimed \$150,000 of depreciation, all recaptured in 2024. In 2026, Kodiak received \$80,000 of principal and \$9,600 of interest. The draft Form 6252 uses a gross profit percentage of 80%. What installment sale gain should Kodiak report for 2026?

- [o] \$24,000
  > The gross profit is \$300,000 less the \$60,000 adjusted basis and the \$150,000 of recapture, or \$90,000, which is 30% of the contract price. Applied to \$80,000 of principal, that is \$24,000.
- \$26,880
  > This applies the percentage to the interest as well as the principal. The \$9,600 of interest is interest income, reported in full, not a payment of the price.
- \$64,000
  > This uses the draft's 80%, the gain before recapture divided by the contract price. The \$150,000 of recapture was taxed in 2024, so it is added to basis before the percentage is computed.
- \$80,000
  > This treats each principal payment as all gain. Part of each payment is a recovery of basis and of the recapture already reported.

The gain on the sale was \$300,000 - (\$210,000 - \$150,000) = \$240,000, and \$150,000 of it, the recapture, was ordinary income in 2024 whatever the payment schedule. The rest is installment gain: gross profit of \$300,000 - \$60,000 - \$150,000 = \$90,000 over a contract price of \$300,000, a gross profit percentage of 30% that stays fixed for the life of the note. For 2026, Kodiak reports \$80,000 × 30% = \$24,000 of §1231 gain and, separately, \$9,600 of interest income. The draft's 80% would tax the recapture a second time as the payments come in.

```drawing
id: FIG-TCP-01062
# The recapture was all taxed in 2024
text: A bar. The price: $300,000: $60,000 (basis), $150,000 (recapture: taxed in 2024) and $90,000 (30%: taxed as paid). So 30% of the $80,000 received in 2026, or $24,000, is gain.
stack max=300000 The price: $300,000
- gray 60000 $60,000 ;; Basis
- dark 150000 $150,000 ;; Recapture: taxed in 2024
- green 90000 $90,000 ;; 30%: taxed as paid
small So 30% of the $80,000 received in 2026, or $24,000, is gain.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00744">

In 2026, Dana sells equipment used in her sole proprietorship to Honey Security Inc., her wholly owned corporation, which will depreciate it, for \$50,000 at closing and \$50,000 in each of 2027 and 2028, with adequate interest. The equipment cost \$100,000, and Dana had claimed \$70,000 of depreciation. She cannot show that avoiding tax was not a principal purpose of the sale. The draft reports \$70,000 of recapture and the gain on the first payment under the installment method. What gain should Dana report for 2026?

- \$40,000
  > This applies the installment method to the whole gain, with no recapture up front. Recapture is never deferred, and here the installment method is not available at all.
- \$86,667
  > This is the draft's figure: the recapture plus one-third of the \$50,000 gain above it. A sale of depreciable property to a controlled entity cannot use the installment method.
- [o] \$120,000
  > All payments are treated as received in 2026, so the whole gain, the \$150,000 price less the \$30,000 adjusted basis, is recognized, and §1239 makes all of it ordinary.
- \$150,000
  > This reports the whole price as gain. Dana recovers her \$30,000 adjusted basis first.

Dana owns 100% of Honey Security, so it is her controlled entity, and the equipment is depreciable in its hands. Section 453(g) denies the installment method for such a sale unless the seller shows that avoiding tax was not a principal purpose, and Dana cannot. All of the payments are treated as received in the year of sale, so the whole \$120,000 gain is recognized in 2026: \$70,000 of §1245 recapture, and the other \$50,000 made ordinary by §1239. The interest Dana receives in 2027 and 2028 is interest income.

```drawing
id: FIG-TCP-01063
# Why Dana cannot spread the gain over three years
text: Questions in order. Will the buyer depreciate the equipment? If no: Spread over the payments. Does Dana control the buyer? (She owns 100%). If no: Spread over the payments. Can she show that she was not avoiding tax? If yes: Spread over the payments. At the end: All $120,000 is taxed in 2026.
fork
- Will the buyer depreciate the equipment? | No > Spread over the payments
- Does Dana control the buyer? ;; She owns 100% | No > Spread over the payments
- Can she show that she was not avoiding tax? | Yes > Spread over the payments
- (end) All $120,000 is taxed in 2026
```

</MultipleChoice>

#### Unrecaptured §1250 Gain Comes Out First {/* #unrecaptured-1250-gain-comes-out-first */}

<Picture name="layer-cake" />

When an individual sells a building on the installment method, the gain on each payment is not split pro rata between the 25% layer and the lower rates. The regulations (Reg. §1.453-12) take the unrecaptured §1250 gain into account first: each year's installment gain is unrecaptured §1250 gain until the whole amount computed for the sale has been reported, and only then is the gain taxed at 0%, 15%, or 20%. Form 6252 shows the gain but not the layer, so the reviewer carries the remaining 25% gain from year to year in the workpapers, and a software conversion is where that history gets lost.

For example, a building with \$90,000 of straight-line depreciation is sold at a \$150,000 gain, all of it §1231 gain, and the gain is reported \$50,000 a year for three years. The first year's \$50,000 and the first \$40,000 of the second year's are taxed at up to 25%. The other \$10,000 of the second year's gain and all of the third year's are taxed at the lower rates. Each year, the 25% gain is still limited to that year's net §1231 gain and reduced first by any lookback, as in the year of sale.

<MultipleChoice id="MCQ-TCP-00745">

In 2025, Emerson sold an office building on leased land to an unrelated buyer for \$600,000: \$100,000 at closing, \$200,000 in 2026, and \$300,000 in 2027, with adequate interest. The building's adjusted basis was \$300,000, after \$120,000 of straight-line depreciation. Emerson had no other Section 1231 transactions in 2025 or 2026 and no Section 1231 losses in earlier years. What amount of Emerson's 2026 installment gain is unrecaptured Section 1250 gain?

- \$0
  > This reports the lower-rate gain first. The unrecaptured §1250 gain is taken into account first, and \$70,000 of it is left for 2026.
- \$40,000
  > This splits the 2026 gain pro rata, 40% of \$100,000. Installment gain is unrecaptured §1250 gain until the whole \$120,000 has been reported.
- [o] \$70,000
  > The 2025 payment brought \$50,000 of gain, all of it unrecaptured §1250 gain, so the first \$70,000 of the 2026 gain finishes the \$120,000 layer.
- \$100,000
  > This treats all of the 2026 gain as unrecaptured §1250 gain. Only \$70,000 of the \$120,000 layer remains after 2025.

The gain on the sale is \$600,000 - \$300,000 = \$300,000, with no §1250 recapture because the depreciation was straight-line, so the gross profit percentage is \$300,000 ÷ \$600,000 = 50%. The \$120,000 of the gain that reflects depreciation is unrecaptured §1250 gain, and it is reported first. The 2025 payment brought 50% × \$100,000 = \$50,000 of gain, all taxed at up to 25%. The 2026 payment brings 50% × \$200,000 = \$100,000: the remaining \$70,000 of the 25% layer, then \$30,000 taxed at 0%, 15%, or 20%. All of the 2027 gain will be taxed at the lower rates.

```drawing
id: FIG-TCP-01064
# The 25% layer runs out during 2026
text: Bars to compare. 2025: $50,000 of gain: $50,000 (at up to 25%). 2026: $100,000 of gain: $70,000 (at up to 25%) and $30,000 (at 0%, 15%, or 20%). 2027: $150,000 of gain: $150,000 (at 0%, 15%, or 20%).
stack max=150000 2025: $50,000 of gain
- green 50000 $50,000 ;; At up to 25%
stack max=150000 2026: $100,000 of gain
- green 70000 $70,000 ;; At up to 25%
- gray 30000 $30,000 ;; At 0%, 15%, // or 20%
stack max=150000 2027: $150,000 of gain
- gray 150000 $150,000 ;; At 0%, 15%, or 20%
```

</MultipleChoice>

#### Selling or Giving Away the Note {/* #selling-or-giving-away-the-note */}

<Picture name="note-given-to-daughter" />

The installment method defers gain only while the client holds the note. If the client sells the note, gives it away, or cancels it, §453B triggers the deferred gain that year, and the disposition belongs on the schedule even though the property was sold years earlier. The note's basis is its unpaid balance less the gain not yet reported on it: with a 70% gross profit percentage, 30% of the balance. On a sale of the note, the gain or loss is the amount realized less that basis; on a gift or other disposition, it is the note's FMV less that basis, and canceling a note owed by a related person counts its FMV as at least its face. The gain or loss has the character of the property originally sold, so a note from a §1231 sale produces §1231 gain. Transferring the note at death is not a disposition: the heir reports the gain as the payments arrive.

For example, a note with a \$200,000 unpaid balance and a 70% gross profit percentage has a basis of \$200,000 × 30% = \$60,000. Sold to a bank for \$190,000, it produces a \$130,000 gain, \$10,000 less than the \$140,000 the remaining payments would have brought.

<MultipleChoice id="MCQ-TCP-00746">

In 2024, Den Builders Inc. sold land used as a storage yard for nine years (adjusted basis \$200,000) to an unrelated buyer for \$500,000: \$100,000 at closing and a \$400,000 note payable \$100,000 a year from 2025 through 2028, with adequate interest. In January 2026, after collecting the 2025 payment, Den sold the note to a bank for \$285,000. The draft 2026 return reports nothing for the note. What gain or loss should Den report on the sale of the note?

- (\$15,000)
  > This treats the note's face value as its basis, so the discount looks like a loss. The note's basis excludes the \$180,000 of gain not yet reported.
- \$0
  > This is the draft's treatment, which leaves the gain deferred as if Den still held the note. Selling an installment note triggers the gain not yet reported.
- \$105,000
  > This takes the note's basis as 60% of the balance, the gross profit percentage, instead of 40%. The basis is the balance less the 60% that is unreported gain.
- [o] \$165,000
  > The note's basis is the \$300,000 balance less the \$180,000 of gain not yet reported, or \$120,000, and the bank paid \$285,000.

The gross profit percentage on the land sale is (\$500,000 - \$200,000) ÷ \$500,000 = 60%, so Den reported \$60,000 of gain in 2024 and \$60,000 in 2025. Selling the note is a disposition under §453B. The note's basis is its \$300,000 unpaid balance less the \$180,000 (60%) of gain not yet reported, or \$120,000, so the gain is \$285,000 - \$120,000 = \$165,000. It takes the character of the land, a §1231 gain on Form 4797. Over the life of the sale, Den reports \$285,000 of gain, \$15,000 less than the \$300,000 it would have reported by collecting the note, because the bank paid \$15,000 less than face.

```drawing
id: FIG-TCP-01065
# Selling the note brings in the gain that was waiting
text: Bars to compare. Still owed on the note: $300,000: $120,000 (basis) and $180,000 (gain not yet reported). The bank pays $285,000: $120,000 (basis) and $165,000 (gain in 2026).
stack max=300000 Still owed on the note: $300,000
- gray 120000 $120,000 ;; Basis
- (hatch) 180000 $180,000 ;; Gain not yet reported
stack max=300000 The bank pays $285,000
- gray 120000 $120,000 ;; Basis
- green 165000 $165,000 ;; Gain in 2026
```

</MultipleChoice>

### Like-Kind Exchanges on Form 8824 {/* #like-kind-exchanges-on-form-8824 */}

<Picture name="like-kind-bridge" />

Form 8824 is built from the exchange's closing statements, one for the property given up and one for the property received, and in a deferred exchange the qualified intermediary's statement. Tie three things to those documents.

- **The dates.** In a deferred exchange, the replacement property must be identified within 45 days after the transfer and received within 180 days, or by the due date of the return, with extensions, if that is earlier.
- **The boot.** Cash and other property received, and liabilities the other party assumed or paid off at closing, are [netted](./nontaxable-disposition-of-assets.md#boot) against liabilities the client assumed and cash it paid. Exchange expenses, such as commissions and closing costs, reduce the realized gain, and Form 8824 also subtracts them from the net boot received, though not below zero.
- **The basis.** The new property goes on the depreciation schedule at its carryover basis, its FMV less the deferred gain, not at its price.

An exchange with a [related party](./nontaxable-disposition-of-assets.md#related-party-exchanges) stays on the return after the year of the exchange: Form 8824 is filed again for each of the next two years, to report whether either party has disposed of the property it received.

<MultipleChoice id="MCQ-TCP-00747">

In 2026, Bear Co. exchanges a warehouse it used in its business (adjusted basis \$350,000, FMV \$900,000) for an unrelated party's office building (FMV \$780,000), which Bear will also use in its business. The other party takes the warehouse subject to Bear's \$120,000 mortgage, and Bear pays \$30,000 of commissions and closing costs on the exchange. The draft Form 8824 reports a recognized gain of \$120,000. What gain should Bear recognize on the exchange?

- [o] \$90,000
  > The \$120,000 of liability relief is boot received, and the \$30,000 of exchange expenses reduces it. The \$90,000 net boot is less than the realized gain, so it is the gain recognized.
- \$120,000
  > This is the draft's figure, the liability relief alone. Form 8824 subtracts exchange expenses from the net boot received.
- \$150,000
  > This adds the exchange expenses to the boot. Expenses Bear pays reduce the boot it receives; they are not more boot.
- \$520,000
  > This is the whole realized gain, as if the exchange were a sale. Gain is recognized only to the extent of boot.

The amount realized is the building's \$780,000 FMV plus the \$120,000 mortgage relief, less the \$30,000 of expenses, or \$870,000, so the realized gain is \$870,000 - \$350,000 = \$520,000. Boot received is the net liability relief of \$120,000, reduced by the \$30,000 of exchange expenses to \$90,000, and the recognized gain is the lesser of the two, \$90,000. The other \$430,000 is deferred, so the office building's basis is \$780,000 - \$430,000 = \$350,000: the warehouse's \$350,000 basis, plus the \$30,000 of expenses and the \$90,000 of gain, less the \$120,000 of liability relief.

```drawing
id: FIG-TCP-01066
# The exchange expenses come off the boot
text: Bars to compare. Mortgage relief: $120,000: $90,000 (net boot) and $30,000 (expenses). Realized gain: $520,000: $90,000 (recognized) and $430,000 (deferred).
stack max=520000 Mortgage relief: $120,000
- green 90000 $90,000 ;; Net boot
- gray 30000 $30,000 ;; Expenses
stack max=520000 Realized gain: $520,000
- green 90000 $90,000 ;; Recognized
- (hatch) 430000 $430,000 ;; Deferred
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00748">

On November 15, 2026, Grizzly Inc., a calendar-year corporation, transferred a warehouse in a deferred like-kind exchange. On December 20, 2026, it identified in writing a replacement building that it will receive on May 10, 2027. The draft 2026 Form 8824 reports no gain, and Grizzly plans to file on April 15, 2027. If it extends the return instead, what is the last day on which it can receive the building and still defer the gain?

- December 30, 2026
  > This is the 45th day after the transfer, the deadline for identifying the replacement, which Grizzly met on December 20. The deadline for receiving it is later.
- April 15, 2027
  > This is the unextended due date of the 2026 return, the deadline if Grizzly files without an extension. An extension moves it to the 180th day after the transfer.
- [o] May 14, 2027
  > With the return extended to October 15, 2027, the 180th day after the transfer comes first, so it is the deadline.
- October 15, 2027
  > This is the extended due date of the return. The replacement must also be received within 180 days after the transfer, whichever comes first.

In a deferred exchange, the replacement property must be received within 180 days after the transfer or by the due date of the return, with extensions, for the year of the transfer, whichever is earlier. Filed on April 15, 2027, without an extension, the return's due date would end the period before the May 10 closing, and the exchange would fail. If Grizzly extends the return to October 15, 2027, the 180-day limit controls: 180 days after November 15, 2026, is May 14, 2027, so the May 10 closing qualifies.

```drawing
id: FIG-TCP-01067
# Only an extension lets Grizzly use all 180 days
text: A timeline. November 15, 2026: Transfer. April 15, 2027: Return due. May 10: Closing. May 14: Day 180. A period: Time allowed without an extension. A period: Extended.
timeline 0..180
- 0 w=420 November 15, 2026 ;; Transfer
- 151 w=420 April 15, 2027 ;; Return due
- 176 ^ w=420 May 10 ;; Closing
- 180 w=420 __May 14__ ;; Day 180
- span gray 0..151 Time allowed without an extension
- span green 151..180 Extended
```

</MultipleChoice>

#### Personal Property in a Real Estate Exchange {/* #personal-property-in-a-real-estate-exchange */}

<Picture name="building-with-furniture" />

Since 2018, only real property qualifies for §1031, and real estate is rarely exchanged bare. An apartment building comes with appliances and furniture, a hotel with its furnishings, a restaurant with its kitchen equipment. That personal property is not like-kind to anything in the exchange, so it is treated as if bought or sold for cash, whatever the contract calls it. Personal property the client receives is boot: it triggers gain up to its FMV, and it takes its FMV as its basis, as a new asset on the depreciation schedule. Personal property the client gives up is sold, with its own gain or loss and its own recapture. In a deferred exchange, incidental personal property worth no more than 15% of the real property can be disregarded when the replacement is identified, but it is still not like-kind property, and it is still boot.

The personal property usually appears on a bill of sale signed at closing or in the purchase agreement, while a Form 8824 prepared from the deed alone treats the whole exchange as real property. For example, if a client gives up land worth \$500,000 and receives a building worth \$470,000 with \$30,000 of furniture, \$30,000 of its realized gain is recognized, and the furniture goes on the depreciation schedule at \$30,000.

```drawing
id: FIG-TCP-00142
# The furniture in the deal is taxed like cash
text: A client gives up land worth $500,000 and receives a building worth $470,000 with $30,000 of furniture. The building is like-kind property. The furniture is not, so $30,000 of the realized gain is taxed now.
cards h=230
- ![empty-lot] Given up ;; Land worth $500,000
- ![shop-flats] Received ;; A building worth $470,000, // like-kind
- ![living-room] Also received ;; $30,000 of furniture, // __taxed now__
```

<MultipleChoice id="MCQ-TCP-00749">

In 2026, Bear Co. exchanges land held as an investment for ten years (adjusted basis \$300,000, FMV \$900,000) for an unrelated party's apartment building and its land (FMV \$820,000) and the building's furniture and appliances (FMV \$80,000), all of which Bear will rent to tenants. No cash or liabilities change hands. The draft Form 8824 treats the whole exchange as like-kind. What gain should Bear recognize, and what is its basis in the apartment building and land, respectively?

- \$0; \$300,000
  > This is the draft's treatment. Furniture and appliances are personal property, not like-kind to land, so they are boot.
- [o] \$80,000; \$300,000
  > The \$80,000 of personal property is boot, so \$80,000 of gain is recognized, and the real property's basis is the land's \$300,000 basis, less the boot, plus the gain.
- \$80,000; \$380,000
  > This adds the recognized gain to the land's basis but does not subtract the boot. The furniture and appliances take their own \$80,000 basis, so it comes out of the real property's basis.
- \$600,000; \$820,000
  > This treats the whole exchange as taxable because part of what Bear received is personal property. Only the boot triggers gain.

Bear realizes \$900,000 - \$300,000 = \$600,000 of gain. Only real property is like-kind, so the \$80,000 of furniture and appliances is boot, and Bear recognizes \$80,000 of gain, a long-term capital gain on land held as an investment. The furniture and appliances take their \$80,000 FMV as basis and go on the depreciation schedule as personal property. The apartment building and land take \$300,000 - \$80,000 + \$80,000 = \$300,000, their \$820,000 FMV less the \$520,000 deferred gain, split between the building and the land.

</MultipleChoice>

### Casualties and Thefts on Form 4684 {/* #casualties-and-thefts-on-form-4684 */}

<Picture name="burned" />

A casualty or theft of business property is measured from the insurance file: the adjuster's report, the settlement letter, and any appraisal of the property's value before and after. Two rules set the [loss on business property](../../reg/taxation-of-entities/c-corporation.md#business-casualty-losses). Property that is only damaged has a loss equal to the lesser of its decline in FMV or its adjusted basis. Property that is stolen or completely destroyed has a loss equal to its adjusted basis, less any salvage value, even if its value had fallen below basis. Either way, insurance and other reimbursements reduce the loss, including a claim still pending at year-end if recovery is reasonably expected; any difference when the claim settles goes on the return for the year it settles. A business casualty loss has no \$100 floor and no 10%-of-AGI limit.

When the insurance exceeds the basis, the result is a gain. On depreciable property, recapture comes first, through Form 4797, Part III, and only the gain above recapture joins the casualty netting. The client can defer the gain under [§1033](./nontaxable-disposition-of-assets.md#involuntary-conversions-irc-1033) by buying similar property within two years after the end of the year the gain is realized, and if the replacement is also §1245 property, the deferral covers the recapture too. Check that the election and the replacement's reduced basis both reached the return.

> **Example:** Somebody stole a trailer that Bear Co. had used in its business for four years. It cost \$50,000, and Bear had claimed \$38,000 of depreciation, so its adjusted basis is \$12,000. Bear will not replace it. The trailer left the tax depreciation schedule, but the draft has no line for it, because nobody sold anything.
>
> | The insurer pays | Gain | §1245 Ordinary Income | Casualty Gain |
> |---:|---:|---:|---:|
> | \$32,000 | \$20,000 | \$20,000 | \$0 |
> | \$55,000 | \$43,000 | \$38,000 | \$5,000 |
>
> In the usual case, the insurance is less than the cost, so the gain is less than the depreciation and all of it is recapture. Only a payment above cost leaves a gain to net with the year's other casualties and thefts.

```drawing
id: FIG-TCP-01194
# Insurance for a stolen trailer can leave a gain
text: Bear's trailer cost $50,000 and has a $12,000 basis. If the insurer pays $32,000, the first $12,000 recovers the basis, and the other $20,000 is recapture, which is ordinary income. If it pays $55,000, $38,000 is recapture, and $5,000 is a casualty gain.
stack max=55000 The insurer pays $32,000
- gray 12000 $12,000 ;; Basis
- green 20000 $20,000 ;; Ordinary income
stack max=55000 The insurer pays $55,000
- gray 12000 $12,000 ;; Basis
- green 38000 $38,000 ;; Ordinary income
- dark 5000 $5,000 ;; Casualty gain
```

<MultipleChoice id="MCQ-TCP-00750">

In 2026, a flood completely destroyed a machine that Grizzly Inc. used in its business. The machine's adjusted basis was \$25,000, its FMV just before the flood was \$18,000, and it had no salvage value. Grizzly's insurer paid \$10,000. The draft Form 4684 reports a casualty loss of \$8,000. What casualty loss should Grizzly report?

- \$8,000
  > This is the draft's figure, the FMV before the flood less the insurance. When business property is completely destroyed, the loss starts from its adjusted basis, even if its value was lower.
- [o] \$15,000
  > The loss on business property that is completely destroyed is its \$25,000 adjusted basis, less the \$10,000 of insurance.
- \$18,000
  > This is the machine's FMV before the flood, with no reduction for insurance. The loss starts from adjusted basis, and insurance reduces it.
- \$25,000
  > This is the adjusted basis with no reduction for the \$10,000 the insurer paid. Reimbursements reduce a casualty loss.

For business property that is only damaged, the loss is the lesser of the decline in FMV or the adjusted basis. When business property is completely destroyed, though, the loss is its adjusted basis, even if its FMV had fallen below basis. Grizzly's loss is \$25,000 - \$10,000 = \$15,000, an ordinary loss with no \$100 floor or AGI limit, reported on Form 4684, Section B.

```drawing
id: FIG-TCP-01068
# A destroyed machine costs Grizzly its whole basis
text: Bars to compare. The draft starts from the value, $18,000: $10,000 (insurance) and $8,000 (too small). The loss starts from the basis, $25,000: $10,000 (insurance) and $15,000 (casualty loss).
stack max=25000 The draft starts from the value, $18,000
- gray 10000 $10,000 ;; Insurance
- (hatch) 8000 $8,000 ;; Too small
stack max=25000 The loss starts from the basis, $25,000
- gray 10000 $10,000 ;; Insurance
- green 15000 $15,000 ;; Casualty loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00751">

In 2026, a fire destroyed a forklift that Sun Bear Outfitters Inc. bought in 2022 for \$50,000, claiming 100% bonus depreciation, and the insurer paid \$35,000. In October 2026, Sun Bear bought a new forklift for \$55,000 and elected to defer the gain under the involuntary conversion rules. The draft reports \$35,000 of Section 1245 recapture and records the new forklift at \$55,000. What gain should Sun Bear recognize in 2026, and what is its basis in the new forklift, respectively?

- \$0; \$0
  > This carries over the old forklift's zero basis and ignores the \$20,000 of new money Sun Bear invested beyond the insurance proceeds.
- [o] \$0; \$20,000
  > Sun Bear reinvested all \$35,000 of proceeds, so it recognizes nothing, and the new forklift's basis is its \$55,000 cost less the \$35,000 deferred gain.
- \$0; \$55,000
  > This defers the gain but records the new forklift at cost. The deferred gain reduces the replacement's basis.
- \$35,000; \$55,000
  > This is the draft's treatment. Recapture cannot be deferred on an installment sale, but §1033 defers it when the replacement is also §1245 property.

The forklift's basis was zero, so the \$35,000 of insurance is a \$35,000 realized gain, all of it potential §1245 recapture. Under §1033, Sun Bear recognizes gain only to the extent the proceeds exceed the cost of the replacement, and it spent \$20,000 more than it received, so it recognizes nothing. Because the replacement is also §1245 property, the recapture is deferred with the rest of the gain and carries into the new forklift. Its basis is \$55,000 - \$35,000 = \$20,000.

</MultipleChoice>

#### Condemnations Are Not Casualties {/* #condemnations-are-not-casualties */}

<Picture name="highway-through-the-lot" />

A condemnation, or a sale under threat of condemnation, is an involuntary conversion, but it is not a casualty, and a draft that sends it through Form 4684 puts it in the wrong netting. Form 4684 is only for casualties and thefts. A condemnation of business or investment property held more than one year goes directly on Form 4797: Part III if it is depreciable property with a gain, so the recapture is computed, and otherwise Part I. It never enters the casualty netting: a condemnation gain cannot absorb a casualty loss, and a condemnation loss nets with the year's other §1231 gains and losses.

The condemnation rule also reaches further than §1231 usually does. The condemnation of a capital asset held more than one year in connection with a business or an investment is a §1231 transaction, so investment land taken by a county produces §1231 gain or loss, not capital gain or loss. A loss on condemned investment land therefore enters the main §1231 netting, and if the year's netting ends in a net loss, that loss is ordinary and fully deductible rather than a capital loss subject to the \$3,000 limit. A condemnation of personal-use property is not a §1231 transaction, and its loss is not deductible.

Deferral under §1033 works as it does for a casualty, with two differences for condemned real property held for business or investment: the replacement period runs [three years](./nontaxable-disposition-of-assets.md#replacement-property-requirements) after the close of the first tax year in which gain is realized, and any like-kind real property qualifies as the replacement, not only property similar in use.

<MultipleChoice id="MCQ-TCP-00752">

In 2026, the county condemned investment land that Parker, who is single, had owned for eight years, paying \$30,000 less than her basis. She also sold land used in her business for more than one year to an unrelated buyer at a \$20,000 gain. She had no other capital or Section 1231 transactions in 2026. The draft reports the condemnation as a capital loss on Form 8949. What net loss from the two transactions may Parker deduct against her other income in 2026?

- \$0
  > This treats the condemnation loss as a nondeductible personal loss. The land was held as an investment, so its loss is deductible, and the condemnation makes it a §1231 loss.
- \$3,000
  > This is the draft's result: a \$30,000 capital loss, offset by the \$20,000 net §1231 gain, leaves \$10,000, of which \$3,000 is deductible. A condemnation of investment property is a §1231 transaction.
- [o] \$10,000
  > The condemnation loss is a §1231 loss, so it nets with the \$20,000 land gain to a \$10,000 net §1231 loss, which is ordinary and fully deductible.
- \$30,000
  > This treats the condemnation like a casualty, deducting its loss as ordinary outside the main netting and leaving the land gain as capital gain. A condemnation nets with the other §1231 gains and losses.

A condemnation of a capital asset held more than one year in connection with an investment is a §1231 transaction, so the \$30,000 loss goes in Form 4797, Part I, with the \$20,000 gain on the business land. The netting produces a \$10,000 net §1231 loss, which is an ordinary loss, deductible in full against Parker's other income, and nothing is left as a capital loss to carry over. The net loss also becomes a nonrecaptured §1231 loss for the lookback in the next five years.

</MultipleChoice>

### Gains and Losses from Pass-Through Entities {/* #gains-and-losses-from-pass-through-entities */}

<Picture name="partners" />

A partnership or S corporation generally computes the recapture on the assets it sells, and that recapture is ordinary income inside the ordinary business income on the owner's Schedule K-1. (Property on which the owners took the §179 deduction is the exception: the entity reports the sale's details, and each owner computes the gain.) Its net §1231 gain or loss is different: it passes through as a separately stated item, because the entity's result is not final. The owner reports it on the owner's own Form 4797, Part I, nets it with the owner's other §1231 gains and losses, and then applies the [lookback](./gains-and-losses-on-asset-disposition.md#the-1231-lookback-rule) to the owner's own five prior years, not the entity's. A §1231 gain from a K-1 entered directly on Schedule D as a long-term capital gain skips both steps. A §1231 loss from a K-1 enters the netting only to the extent the owner's basis, at-risk, and passive activity limits allow it.

<MultipleChoice id="MCQ-TCP-00753">

In 2026, Taylor had a net Section 1231 gain of \$40,000 on her Schedule K-1 from Kodiak Partners and a \$10,000 loss on land used in her own business for six years, sold to an unrelated buyer. She had a net Section 1231 loss of \$15,000 in 2023 and no other Section 1231 transactions from 2021 through 2025. The draft reports a \$40,000 long-term capital gain and a \$10,000 ordinary loss. What amount of long-term capital gain should Taylor report from these items?

- [o] \$15,000
  > The K-1 gain and the land loss net to a \$30,000 §1231 gain on Taylor's Form 4797, and the lookback makes \$15,000 of it ordinary.
- \$25,000
  > This applies the lookback to the K-1 gain alone and keeps the land loss ordinary. The K-1 gain is netted with Taylor's own §1231 loss first.
- \$30,000
  > This nets the two items but skips the lookback. Taylor's 2023 net §1231 loss of \$15,000 has not been recaptured.
- \$40,000
  > This is the draft's figure. A §1231 gain from a K-1 is netted on the partner's own Form 4797 before any of it becomes capital gain.

A partnership's net §1231 gain passes through as a separately stated item, and Taylor nets it with her own §1231 transactions on Form 4797, Part I. The land was used in her business and held more than one year, so its \$10,000 loss is a §1231 loss, not an ordinary loss outside the netting. The net §1231 gain is \$30,000. The lookback then makes \$15,000 of it ordinary income, recapturing the 2023 loss, and the remaining \$15,000 is long-term capital gain on Schedule D.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00754">

Avery owns 50% of the stock of Sun Bear Outfitters Inc., an S corporation in whose business she materially participates. Her 2026 Schedule K-1 reports only a net Section 1231 loss of \$30,000. Her stock basis before the loss is \$12,000, and she has made no loans to the corporation. In 2026, she also sold land used in her own business for five years at a \$20,000 gain. The draft nets the whole K-1 loss against it for a \$10,000 ordinary loss. What amount of the K-1 loss is suspended and carried forward to 2027?

- \$0
  > This is the draft's treatment, which uses the whole K-1 loss. A loss passes through only to the extent of Avery's \$12,000 stock basis.
- \$10,000
  > This lets the K-1 loss offset Avery's \$20,000 land gain in full and suspends only the excess, as if her other §1231 gains were the limit. The limit is her stock basis.
- \$12,000
  > This is the part of the loss that Avery can use in 2026, not the part that is suspended.
- [o] \$18,000
  > Avery's \$12,000 stock basis allows \$12,000 of the \$30,000 loss, and the other \$18,000 is suspended until she has more basis.

A §1231 loss from a K-1 enters the owner's netting only to the extent the owner's basis, at-risk, and passive activity limits allow it. Avery materially participates, so the passive activity rules do not limit the loss, but her stock basis does: \$12,000 of the loss enters her Form 4797 netting, and the other \$18,000 is suspended. Netting the \$20,000 land gain with the \$12,000 loss gives an \$8,000 net §1231 gain, not a \$10,000 ordinary loss, and that gain is long-term capital gain unless the lookback applies.

```drawing
id: FIG-TCP-01069
# The loss stops where Avery's stock basis ends
text: Bars to compare. Stock basis: $12,000. Avery's share of the loss: $30,000: $12,000 (netted in 2026) and $18,000 (suspended). The $20,000 land gain less $12,000 is an $8,000 net gain.
stack max=30000 Stock basis
- gray 12000 $12,000
stack max=30000 Avery's share of the loss: $30,000
- green 12000 $12,000 ;; Netted in 2026
- (hatch) 18000 $18,000 ;; Suspended
small The $20,000 land gain less $12,000 is an $8,000 net gain.
```

</MultipleChoice>

#### Selling a Partnership Interest or S Corporation Stock {/* #selling-a-partnership-interest-or-s-corporation-stock */}

<Picture name="seat-for-sale" />

An owner who sells the whole interest in a pass-through entity has a disposition of the owner's own, and the two kinds of entity are treated differently. A partnership interest is a capital asset, but §751 carves out the part of the price attributable to the partnership's unrealized receivables and inventory, its hot assets, and makes it ordinary income. Unrealized receivables are more than a cash-method partnership's uncollected bills: they include the §1245 recapture the partnership would have if it sold its depreciable property at FMV. The selling partner's ordinary income is the partner's share of the ordinary income the partnership would recognize on those assets in a sale of everything at FMV, and the rest of the gain is capital gain. The partnership supplies the figures, the ordinary part goes on Form 4797, Part II, and only the capital part goes on Form 8949. The amount realized also includes the seller's share of partnership liabilities.

S corporation stock has no such look-through. It is a capital asset like other stock, so the whole gain on a sale is capital gain, however much recapture or inventory appreciation the corporation holds; that recapture is taxed only when the corporation sells the assets and passes the ordinary income through. A draft that applies §751 to S corporation stock, or misses it on a partnership interest, gets the character wrong.

<MultipleChoice id="MCQ-TCP-00755">

In 2026, Finley, who is single, sells her 25% interest in Kodiak Partners, held for seven years, to an unrelated buyer for \$150,000 in cash. Her outside basis is \$60,000, and Kodiak has no liabilities. If Kodiak sold all of its assets at FMV, her share of its Section 1245 recapture would be \$32,000 and her share of its inventory gain \$8,000. The draft reports a \$90,000 long-term capital gain. What amount of long-term capital gain should Finley report?

- [o] \$50,000
  > Her \$40,000 share of the recapture and the inventory gain is ordinary under §751, leaving \$50,000 of the \$90,000 gain as capital gain.
- \$58,000
  > This makes the recapture ordinary but not the inventory gain. Inventory is a hot asset too, so Finley's share of its gain is ordinary.
- \$82,000
  > This makes the inventory gain ordinary but not the recapture. A partnership's §1245 recapture counts as an unrealized receivable under §751.
- \$90,000
  > This is the draft's figure, which treats the whole gain as capital. Under §751, the part that comes from the partnership's hot assets is ordinary income.

Finley's gain is \$150,000 - \$60,000 = \$90,000. Under §751, the part attributable to Kodiak's hot assets is ordinary income: her \$32,000 share of the §1245 recapture Kodiak would have on a sale of its depreciable property, which counts as an unrealized receivable, and her \$8,000 share of the inventory gain. That \$40,000 goes on Form 4797, Part II, and the remaining \$50,000 is long-term capital gain on Form 8949.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00756">

In 2026, Hayden, who is single, sells all of her stock in Cub Supply Inc., an S corporation, held for six years with a basis of \$120,000, to an unrelated buyer for \$300,000. If Cub Supply sold all of its assets at FMV, her share of its Section 1245 recapture would be \$70,000 and her share of its inventory gain \$10,000. The draft treats \$80,000 of her gain as ordinary income. What amount of long-term capital gain should Hayden report?

- \$100,000
  > This is the draft's treatment, which applies §751 to S corporation stock. The hot asset rule applies to partnership interests, not to stock.
- \$110,000
  > This makes the corporation's recapture ordinary. Recapture on the corporation's assets is taxed only when the corporation sells them, and the stock is a capital asset.
- \$170,000
  > This makes the inventory gain ordinary. The corporation's inventory does not change the character of a gain on its stock.
- [o] \$180,000
  > S corporation stock is a capital asset with no look-through for recapture or inventory, so the whole \$180,000 gain is long-term capital gain.

Hayden's gain is \$300,000 - \$120,000 = \$180,000. Stock is a capital asset, and nothing like §751 applies to S corporation stock for recapture or inventory, so the corporation's potential recapture and inventory gain do not change the character of her gain. All \$180,000 is long-term capital gain on Form 8949. The recapture stays inside Cub Supply and will pass through to its owners as ordinary income only when Cub Supply sells the assets.

```drawing
id: FIG-TCP-01070
# Recapture stays inside the S corporation
text: Bars to compare. The draft: $80,000 (ordinary income) and $100,000 (long-term capital gain). Correct: a sale of stock, not of assets: $180,000 (long-term capital gain).
stack max=180000 The draft
- dark 80000 $80,000 ;; Ordinary income
- gray 100000 $100,000 ;; Long-term capital gain
stack max=180000 Correct: a sale of stock, not of assets
- green 180000 $180,000 ;; Long-term capital gain
```

</MultipleChoice>

---

## Reference: Where Each Disposition Goes {/* #reference-where-each-disposition-goes */}

Line numbers follow the IRS's draft 2026 Form 4797. It adds lines for livestock (lines 7 and 18) and a checkbox for qualified production property (line 27), so most lines moved: Part II now starts at line 11 and Part III at line 21 (lines 10 and 19 on the 2025 form). On the exam, use the form excerpt you are given.

| Disposition | Where it goes |
|---|---|
| Land and other §1231 property held more than 1 year; depreciable property held more than 1 year sold at a loss | Part I, line 2 |
| Depreciable property held more than 1 year sold at a gain | Part III, lines 21 to 26; recapture totals on line 33 and goes to line 14; the rest (line 34) goes to line 6 |
| Section 291 amount (corporations) | Part III, line 28f, inside the recapture on line 28g |
| Property held 1 year or less; §1244 ordinary loss; abandonment loss | Part II, line 11 |
| Casualty or theft of business property | Form 4684, Section B; a net gain goes to line 3, a net loss to line 15 |
| Installment sale | Recapture in Part III in the year of sale and on Form 6252, line 12; §1231 gain from Form 6252, line 26, to line 4 |
| Like-kind exchange | Form 8824, then line 5 or line 17 |
| Prior five years' nonrecaptured §1231 losses | Line 9; that much of the gain is ordinary on line 13 |
| Net §1231 gain after the lookback | Line 10, to Schedule D, line 11 |
| §179 or listed property whose business use drops to 50% or less | Part IV, lines 35 to 37 |
| Capital assets, and a §1244 loss above the limit | Form 8949 and Schedule D |

Part II totals on line 19. A corporation carries it to Form 1120, line 9; an individual carries line 20b to Schedule 1 (Form 1040), line 4. A casualty gain on depreciable property passes through Part III first, and only the gain above recapture returns to Form 4684 for the casualty netting. Form 4797 has no line labeled for §1239; report that gain as ordinary gain in Part II, line 11, so none of it reaches the §1231 netting.

An individual's unrecaptured §1250 gain is figured on a worksheet in the Schedule D instructions and entered on Schedule D, line 19. The worksheet starts from the lesser of the depreciation (line 24) or the gain (line 26) for each building in Part III, less any §1250 recapture (line 28g), limits the total to the net §1231 gain on line 8, and then subtracts the lookback on line 9.

```drawing
id: FIG-TCP-00143
# Part III splits a gain in two
text: The path of a gain on depreciable property held more than a year. The sale is entered in Part III. The recapture goes to Part II, line 14, as ordinary income. The rest goes to Part I, line 6, as Section 1231 gain.
svg h=330
<picture name="form" x="130" y="200" width="220" height="200" /><text x="0" y="262" font-weight="500">Part III</text><text class="ax" x="0" y="310">Depreciable property, at a gain</text>
<arrow x="300" y="10" width="640" class="gray" text="The recapture" /><text x="980" y="42" font-weight="500">Part II, line 14</text><text class="ax" x="980" y="90">Ordinary income</text>
<arrow x="300" y="126" width="640" class="green" text="The rest of the gain" /><text x="980" y="158" font-weight="500">Part I, line 6</text><text class="ax" x="980" y="206">Section 1231 gain</text>
[phone]
svg h=590 w=760
<picture name="form" x="75" y="150" width="150" height="150" /><text x="180" y="72" font-weight="500">Part III</text><text class="ax" x="180" y="120">Depreciable property, at a gain</text>
<arrow x="0" y="186" width="760" class="gray" text="The recapture" /><text x="0" y="324" font-weight="500">Part II, line 14</text><text class="ax" x="280" y="324">Ordinary income</text>
<arrow x="0" y="390" width="760" class="green" text="The rest of the gain" /><text x="0" y="528" font-weight="500">Part I, line 6</text><text class="ax" x="280" y="528">Section 1231 gain</text>
```

<MultipleChoice id="MCQ-TCP-00757">

Which of the following 2026 dispositions, all to unrelated buyers, should Bear Co., a C corporation, enter directly in Part II of Form 4797, Ordinary Gains and Losses?

- [o] A loss on a machine used in the business for eight months
  > Business property held one year or less is not §1231 property, so its gain or loss is ordinary and goes straight to Part II.
- A gain on land used as a parking lot for six years
  > Land used in a business for more than one year is §1231 property, reported in Part I.
- A gain on equipment held three years, less than its depreciation
  > Depreciable property held more than one year and sold at a gain goes in Part III, which computes the recapture. Only the recapture total then carries to Part II.
- A loss on stock of another company held as an investment for two years
  > Stock held as an investment is a capital asset, reported on Form 8949 and Schedule D, not Form 4797.

Form 4797 sorts dispositions by holding period and character. Part I takes §1231 property held more than one year: land, and depreciable property sold at a loss. Part III takes depreciable property held more than one year and sold at a gain, so the recapture can be computed. Part II takes ordinary gains and losses entered directly, such as property held one year or less, an individual's §1244 loss, and §1239 gain, plus the recapture and lookback amounts carried from the other parts.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00758">

Cub Inc., a C corporation, had the following dispositions in 2026, all to unrelated buyers:

| Property | Held | Gain (loss) |
|---|---|---:|
| Land used for storage | 7 years | \$60,000 |
| Delivery truck | 4 years | (\$18,000) |
| Machine, gain less than its depreciation | 4 years | \$25,000 |
| Computer | 7 months | (\$4,000) |

What net amount should Cub report on Form 4797, Part I, line 2?

- \$38,000
  > This includes the computer's loss. Property held one year or less is not §1231 property, so its loss goes in Part II.
- [o] \$42,000
  > Part I takes the land's \$60,000 gain and the truck's \$18,000 loss, both §1231 property held more than one year.
- \$60,000
  > This leaves out the truck. Depreciable property held more than one year and sold at a loss goes in Part I; only gains go through Part III.
- \$67,000
  > This puts the machine's gain in Part I. A gain on depreciable property goes through Part III, where it is all recapture here.

Line 2 takes §1231 property held more than one year that does not go through Part III: land, and depreciable property sold at a loss. That is \$60,000 - \$18,000 = \$42,000. The machine's \$25,000 gain goes to Part III and, being less than its depreciation, comes back to Part II as recapture. The computer was held only seven months, so its \$4,000 loss is ordinary, entered directly in Part II.

```drawing
id: FIG-TCP-01071
# Each sale has its own part of Form 4797
text: Part I, line 2: Land: $60,000; Truck: ($18,000); Net: $42,000. Part II: Computer, held 7 months: ($4,000). Part III: Machine, sold at a gain: $25,000.
buckets
- Part I, line 2
  - Land: $60,000
  - Truck: ($18,000)
  - Net: __$42,000__
- Part II
  - Computer, held // 7 months: ($4,000)
- Part III
  - Machine, sold // at a gain: $25,000
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Review Dimension | What to Verify |
|---|---|
| **Completeness** | Reconcile fixed asset retirements, trade-ins, casualties, and closing statements against the draft schedule so no omitted disposition slips past |
| **Amount realized and adjusted basis** | Include assumed debt, subtract selling expenses, and reduce basis by depreciation allowed or allowable (including bonus and §179) |
| **Holding period and character** | Confirm >1 year for §1231 and long-term capital status; apply §1245 (all depreciation) on personalty, unrecaptured §1250 gain (25% cap) for individuals, and §291 (20% ordinary add-on) for C corporations on realty |
| **Five-year §1231 lookback** | Recapture current net §1231 gains as ordinary income up to unrecaptured net §1231 losses deducted in the prior five years |
| **Special dispositions** | Flag related-party loss disallowances (§267) and ordinary recharacterizations (§1239), like-kind exchanges (§1031, real property only), installment sales (recapture all in Year 1), and §1244 / §1202 small business stock |
| **Form 4797 & Schedule D routing** | Part III computes recapture, sending the ordinary portion to Part II and remaining §1231 gain to Part I; depreciable assets sold at a loss (held over 1 year) and §1231 land go straight to Part I; assets held 1 year or less go straight to Part II |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00759">

In 2026, Polar Inc., a C corporation, sold to an unrelated buyer a warehouse it had used in its business for twelve years, which stands on land Polar leases from the city. The buyer paid \$300,000 in cash and assumed Polar's \$400,000 mortgage on the building, and Polar paid \$20,000 of commissions and closing costs. The warehouse cost \$800,000, and Polar has claimed \$250,000 of straight-line depreciation on it. What amount of the gain is recaptured as ordinary income?

- \$0
  > This stops at §1250 recapture, which is zero for straight-line depreciation. A C corporation also reports a §291 amount on a building sold at a gain.
- [o] \$26,000
  > The gain is \$700,000 - \$20,000 - \$550,000 = \$130,000, and 20% of the lesser of the gain or the \$250,000 of depreciation is \$26,000.
- \$30,000
  > This leaves out the selling costs, using a \$150,000 gain. Commissions and closing costs are expenses of sale, which reduce the gain.
- \$50,000
  > This takes 20% of the depreciation. Section 291 uses the lesser of the gain or the depreciation, and here the gain is smaller.

The amount realized includes the mortgage the buyer assumed, so the gross sales price is \$300,000 + \$400,000 = \$700,000, and the \$20,000 of costs is added to basis as an expense of sale. The adjusted basis is \$800,000 - \$250,000 = \$550,000, so the gain is \$700,000 - \$570,000 = \$130,000. With straight-line depreciation there is no §1250 recapture, but §291 makes 20% × \$130,000 = \$26,000 ordinary income for a C corporation, computed in Form 4797, Part III. The other \$104,000 is §1231 gain.

```drawing
id: FIG-TCP-01072
# The assumed mortgage is part of the price
text: A running total: Cash, $300,000; mortgage that the buyer took, plus $400,000; costs, minus $20,000; basis, minus $550,000; gain, $130,000. The gain is less than the depreciation, so 20% of it, or $26,000, is ordinary.
bridge h=360 $
- (start) Cash | 300000
- Mortgage that // the buyer took | +400000
- Costs | -20000
- Basis | -550000
- (total) Gain | 130000
small The gain is less than the depreciation, so 20% of it, or $26,000, is ordinary.
[phone]
table | Amount
- Cash | $300,000
- Mortgage that the buyer took | 400,000
- Costs | (20,000)
- Basis | (550,000)
- (total) Gain | $130,000
small The gain is less than the depreciation, so 20% of it, or $26,000, is ordinary.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00760">

Cub Inc. bought a machine in 2023 for \$100,000 and elected out of bonus depreciation. Under straight-line MACRS over 5 years with the half-year convention, it claimed \$10,000 for 2023 and \$20,000 for each of 2024 and 2025. In March 2026, Cub sold the machine to an unrelated buyer for \$64,000. The draft claims no depreciation for 2026, because the sale was early in the year, and reports a \$14,000 gain. What amount of Section 1245 ordinary income should Cub report on the sale?

- \$14,000
  > This is the draft's figure, with no depreciation for 2026. Under the half-year convention, the year of sale gets half a year's depreciation, whatever the month.
- [o] \$24,000
  > Half a year's depreciation, \$10,000, brings the adjusted basis to \$40,000, and the \$24,000 gain is all recapture because it is less than the \$60,000 of depreciation.
- \$34,000
  > This claims a full year's depreciation for 2026. In the year of sale, the half-year convention allows only half of the full-year amount.
- \$60,000
  > This recaptures all of the depreciation. Recapture is limited to the gain on the sale.

Property placed in service in an earlier year gets depreciation in the year of sale under its convention, and the half-year convention gives half of a full year, \$20,000 × 50% = \$10,000, even for a sale in March. Depreciation totals \$60,000, so the adjusted basis is \$40,000 and the gain is \$64,000 - \$40,000 = \$24,000. The gain is less than the depreciation, so all of it is §1245 ordinary income, computed in Form 4797, Part III. Omitting the deduction would not have helped Cub: basis falls by the depreciation allowable whether or not it is claimed.

```drawing
id: FIG-TCP-01073
# The year of the sale still gets half a year
text: Columns. 2023: $10,000. 2024: $20,000. 2025: $20,000. 2026: $10,000. Depreciation totals $60,000, which leaves a basis of $40,000.
columns h=360 $
- gray 2023 | 10000
- gray 2024 | 20000
- gray 2025 | 20000
- green 2026 | 10000
small Depreciation totals $60,000, which leaves a basis of $40,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00761">

Blair's father died in 2024, leaving her a forklift he had used in his business. He had bought it for \$70,000 and claimed \$70,000 of bonus depreciation, and it was worth \$40,000 at his death. Blair used the forklift in her own business and claimed \$8,000 of depreciation on it before selling it to an unrelated buyer in 2026 for \$45,000. What amount of Section 1245 ordinary income should Blair report on the sale?

- \$0
  > This treats inherited property as free of recapture altogether. The transfer at death erases her father's depreciation, but Blair's own \$8,000 is recaptured.
- [o] \$8,000
  > Blair's basis is the \$40,000 value at death less her \$8,000 of depreciation, so her gain is \$13,000, and recapture is limited to the depreciation she claimed.
- \$13,000
  > This treats her father's depreciation as still subject to recapture, so the whole gain is recaptured. A transfer at death triggers no recapture, and an heir recaptures only the heir's own depreciation.
- \$45,000
  > This carries over her father's zero basis and his depreciation, as for a gift. Inherited property takes its value at death as its basis.

Inherited property takes a basis equal to its FMV at death, \$40,000, and her father's \$70,000 of depreciation disappears with his basis. Blair's adjusted basis is \$40,000 - \$8,000 = \$32,000, so the sale produces a \$13,000 gain. Section 1245 recaptures only the depreciation reflected in Blair's basis, her own \$8,000, as ordinary income. The other \$5,000 is §1231 gain.

```drawing
id: FIG-TCP-01074
# Only Blair's own depreciation is recaptured
text: Bars to compare. The father's depreciation: $70,000 (gone at his death). Blair sells the forklift for $45,000: $32,000 (basis), $8,000 (ordinary) and $5,000 (Section 1231).
stack max=70000 The father's depreciation
- (hatch) 70000 $70,000 ;; Gone at his death
stack max=70000 Blair sells the forklift for $45,000
- gray 32000 $32,000 ;; Basis
- green 8000 $8,000 ;; Ordinary
- dark 5000 $5,000 ;; Section // 1231
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00762">

Kendall, who is single, has a net Section 1231 gain of \$50,000 in 2026. She had net Section 1231 losses of \$30,000 in 2018 and \$20,000 in 2022, a net Section 1231 gain of \$8,000 in 2024, all treated as ordinary income under the lookback, and no Section 1231 transactions in the other years from 2019 through 2025. What amount of Kendall's 2026 net Section 1231 gain is long-term capital gain?

- \$8,000
  > This counts the 2018 loss, which is outside the five years before 2026. Only net §1231 losses from 2021 through 2025 are looked back to.
- \$30,000
  > This ignores the 2024 recapture. The 2024 gain already recaptured \$8,000 of the 2022 loss, leaving \$12,000.
- [o] \$38,000
  > Of the 2022 loss, \$8,000 was recaptured in 2024, so \$12,000 remains nonrecaptured, and that much of the 2026 gain is ordinary.
- \$50,000
  > This skips the lookback. A net §1231 gain is ordinary up to the nonrecaptured net §1231 losses of the prior five years.

The lookback reaches the five years before 2026, 2021 through 2025, so the 2018 loss is out of reach. The 2022 loss of \$20,000 was partly recaptured in 2024, when \$8,000 of gain was treated as ordinary, so \$12,000 remains. Of the 2026 net §1231 gain, \$12,000 is ordinary income on Form 4797, line 13, and the other \$38,000 is long-term capital gain on Schedule D. The 2022 loss is now fully recaptured.

```drawing
id: FIG-TCP-01075
# The 2018 loss is out of reach by 2026
text: A timeline. A period: The 5 years that count. $30,000 loss. $20,000 loss. $8,000 recaptured. $12,000 recaptured.
timeline pad=0 0..9
- year gray 0..1 2018
- year gray 1..2 2019
- year gray 2..3 2020
- year gray 3..4 2021
- year gray 4..5 2022
- year gray 5..6 2023
- year gray 6..7 2024
- year gray 7..8 2025
- year gray 8..9 2026
- span green 3..8 The 5 years that count
- 0.8 w=300 $30,000 loss
- 4.8 w=300 $20,000 loss
- 6.8 w=300 $8,000 // recaptured
- 8.8 w=300 $12,000 // recaptured
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00763">

Reese, who is single, sold two business assets to unrelated buyers in 2026, both held more than one year: an office building on leased land, which had \$120,000 of straight-line depreciation, at a \$90,000 gain, and a machine at a \$50,000 loss. Reese had no other Section 1231 transactions in 2026 and no net Section 1231 losses in 2021 through 2025. What amount of Reese's gain is unrecaptured Section 1250 gain, taxed at a maximum rate of 25%?

- [o] \$40,000
  > The building's \$90,000 of potential unrecaptured §1250 gain is limited to the \$40,000 net §1231 gain left after the machine's loss.
- \$70,000
  > This subtracts the machine's loss from the depreciation. The limit is the net §1231 gain, \$90,000 - \$50,000.
- \$90,000
  > This is the lesser of the building's gain or its depreciation, before the limit. Unrecaptured §1250 gain cannot exceed the net §1231 gain.
- \$120,000
  > This uses all of the depreciation. Unrecaptured §1250 gain is never more than the building's gain, and here the net §1231 gain limits it further.

The building has no §1250 recapture, because it was depreciated straight-line, so its \$90,000 gain is §1231 gain, and the lesser of that gain or the \$120,000 of depreciation, \$90,000, is potential unrecaptured §1250 gain. The machine's \$50,000 loss is a §1231 loss, so the net §1231 gain is \$40,000, all of it long-term capital gain because there is no lookback. Unrecaptured §1250 gain is limited to the net §1231 gain, so all \$40,000 is taxed at up to 25% and none at the lower rates.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00764">

In July 2019, Honey Bear Foods Inc., a C corporation, bought a bakery's assets, including goodwill of \$150,000, which it has amortized under Section 197. In July 2026, it sells all of the bakery's assets to an unrelated buyer, and the purchase agreement allocates \$200,000 to goodwill. Amortization through the sale totals \$70,000. What amounts of ordinary income and Section 1231 gain should Honey Bear report on the goodwill, respectively?

- \$0; \$50,000
  > This measures the gain from the goodwill's \$150,000 cost, leaving out the amortization. Amortization reduces basis, so the gain is \$120,000, and the amortization in it is recaptured.
- \$0; \$120,000
  > This treats the whole gain as §1231 gain. Goodwill amortized under §197 is §1245 property, so its gain is ordinary up to the \$70,000 of amortization.
- [o] \$70,000; \$50,000
  > The gain is \$200,000 - \$80,000 = \$120,000. Section 1245 recaptures the \$70,000 of amortization as ordinary income, and the other \$50,000 is §1231 gain.
- \$120,000; \$0
  > This treats the whole gain as ordinary, as for a covenant not to compete. Recapture is limited to the amortization, and the rest of the gain on goodwill held more than one year is §1231 gain.

Each asset in the sale of a business takes its own character. Goodwill that Honey Bear bought and amortized under §197 is §1231 property, not a capital asset like goodwill a seller builds itself, and its amortization is recaptured under §1245 like depreciation. The goodwill's adjusted basis is \$150,000 - \$70,000 = \$80,000, so its gain is \$200,000 - \$80,000 = \$120,000. The lesser of the gain or the amortization, \$70,000, is ordinary income, computed in Form 4797, Part III, and the other \$50,000 is §1231 gain, netted with Honey Bear's other §1231 items.

```drawing
id: FIG-TCP-01076
# Bought goodwill is recaptured like a machine
text: A bar. The goodwill, sold for $200,000: $80,000 (basis left), $70,000 (ordinary: amortization) and $50,000 (Section 1231 gain). It cost $150,000, and only the price above that is Section 1231 gain.
stack max=200000 The goodwill, sold for $200,000
- gray 80000 $80,000 ;; Basis left
- dark 70000 $70,000 ;; Ordinary: amortization
- green 50000 $50,000 ;; Section 1231 gain
small It cost $150,000, and only the price above that is Section 1231 gain.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00765">

In 2026, Bear Co. exchanges an office building it used in its business (adjusted basis \$300,000, FMV \$800,000) for an unrelated party's warehouse (FMV \$700,000), which Bear will also use in its business. The other party assumes Bear's \$200,000 mortgage on the office building, and Bear pays the other party \$100,000 in cash. There are no exchange expenses. What gain should Bear recognize on the exchange?

- [o] \$100,000
  > The \$200,000 of liability relief is offset by the \$100,000 of cash Bear paid, leaving \$100,000 of net boot received.
- \$200,000
  > This treats all of the liability relief as boot. Cash the client pays is netted against the liabilities it is relieved of.
- \$300,000
  > This adds the cash Bear paid to the liability relief. Cash paid is boot given, which offsets boot received.
- \$500,000
  > This is the whole realized gain, as if the exchange were a sale. Gain is recognized only to the extent of net boot received.

Bear's realized gain is \$700,000 + \$200,000 of liability relief - \$300,000 of basis - \$100,000 of cash paid = \$500,000. Liability relief is boot received, but it is netted against cash the client pays, so net boot received is \$200,000 - \$100,000 = \$100,000, and that is the gain recognized. The warehouse's basis is the office building's \$300,000 basis, plus the \$100,000 of cash paid and the \$100,000 of gain recognized, less the \$200,000 of liability relief, or \$300,000: its \$700,000 FMV less the \$400,000 deferred gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00766">

In 2026, the county condemned land that Grizzly Inc., a calendar-year corporation, had used as a parking lot for ten years (adjusted basis \$200,000), and it paid Grizzly an award of \$500,000. In 2027, Grizzly buys an office building for \$450,000 to use in its business and elects to defer the gain under the involuntary conversion rules. What gain should Grizzly recognize, and what is its basis in the office building, respectively?

- [o] \$50,000; \$200,000
  > Grizzly kept \$50,000 of the award, so that much gain is recognized, and the building's \$450,000 cost is reduced by the \$250,000 deferred gain.
- \$50,000; \$400,000
  > This reduces the cost by the gain recognized. The replacement's basis is its cost less the gain deferred.
- \$50,000; \$450,000
  > This records the building at cost. The deferred gain reduces the replacement's basis.
- \$300,000; \$450,000
  > This treats the building as failing the replacement test because it does not serve the same function as a parking lot. Condemned business real property may be replaced with any like-kind real property.

The condemnation produces a \$300,000 realized gain, reported on Form 4797 rather than Form 4684. Because condemned real property held for business may be replaced with any like-kind real property, an office building qualifies, and Grizzly has until December 31, 2029, to buy it. Grizzly recognizes gain to the extent the \$500,000 award exceeds the \$450,000 cost, \$50,000, a §1231 gain. The other \$250,000 is deferred, so the building's basis is \$450,000 - \$250,000 = \$200,000.

```drawing
id: FIG-TCP-01077
# Only what Grizzly did not reinvest is taxed
text: Bars to compare. The award: $500,000: $450,000 (spent on the office building) and $50,000 (not spent). The same $500,000: $200,000 (basis), $250,000 (deferred gain) and $50,000 (taxed).
stack max=500000 The award: $500,000
- gray 450000 $450,000 ;; Spent on the office building
- dark 50000 $50,000 ;; Not spent
stack max=500000 The same $500,000
- gray 200000 $200,000 ;; Basis
- (hatch) 250000 $250,000 ;; Deferred gain
- green 50000 $50,000 ;; Taxed
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00767">

In 2024, Kodiak Partners expensed all \$100,000 of a machine's cost under Section 179, and Blake, a 40% partner, deducted his \$40,000 share. In 2026, Kodiak sold the machine to an unrelated buyer for \$75,000. Blake's Schedule K-1 reports his shares of the price, \$30,000, the cost, \$40,000, and the Section 179 deduction, \$40,000, but no gain. The draft assumes that the gain is in the K-1's ordinary business income. What gain should Blake report, and what is its character, respectively?

- [o] \$30,000; ordinary income
  > Blake's basis in his share of the machine is \$40,000 less his \$40,000 §179 deduction, so his \$30,000 share of the price is all gain, and §1245 recaptures it as ordinary income.
- \$30,000; Section 1231 gain
  > This computes the gain correctly but treats it as §1231 gain. A §179 deduction is recaptured under §1245 like other depreciation, up to the gain.
- \$40,000; ordinary income
  > This recaptures Blake's whole §179 deduction. Recapture cannot exceed the gain, and his share of the price is only \$30,000.
- \$75,000; ordinary income
  > This reports the partnership's whole gain. Blake reports only his 40% share, from the figures on his K-1.

When the owners took the §179 deduction on a partnership's property, the partnership does not compute the gain on its sale. It reports each partner's share of the price, cost, and §179 deduction, and each partner computes the gain on the partner's own Form 4797. Blake's share of the machine has a basis of \$40,000 - \$40,000 = \$0, so his \$30,000 share of the price is a \$30,000 gain, all of it §1245 recapture because it is less than his \$40,000 deduction. The draft's assumption that the gain was in ordinary business income left it off the return entirely.

</MultipleChoice>
