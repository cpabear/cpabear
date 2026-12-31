---
uid: tcp-reviewing-asset-disposition-schedules
description: "Two review exercises: find and correct the errors in schedules of asset sales. Free TCP chapter with practice questions."
---

# Review Exercise: Asset Disposition Schedules

<Picture name="depreciation-recapture-bars" />

A schedule of asset dispositions lists everything a business sold, traded, scrapped, or lost during the year, with the gain or loss on each. Tax software turns it into Form 4797, Form 6252, Form 4684, and Schedule D, and it computes recapture and netting without arithmetic errors, but only for the dispositions it is told about, at the amounts and asset types it is given. The errors that survive are input errors: a trade-in nobody entered, a sales price copied from the wrong line of a closing statement, book basis where tax basis belongs, a buyer who is the owner's own company.

The TCP blueprint tests this review in two tasks at the **Analysis** skill level: "Review a schedule of asset dispositions for the current year and supporting documentation, including any source data used, to determine the completeness and accuracy of the amount and the character of the gain or loss recognized for tax purposes," and "Review and resolve discrepancies identified by automated diagnostic and validation checks to ensure the completeness and accuracy of the amount and character of a gain or loss reported on a tax return based on the source data used to prepare the return." Both rest on **Application** tasks: calculating §1231 gain and loss, §1245 and §1250 recapture, unrecaptured §1250 gain, the loss allowed on §1244 stock, and the gain on an installment sale, and identifying related parties.

<Picture name="obbba-cost-recovery-flow" />

This chapter works two exercises for tax year 2026, an individual with a sole proprietorship and a rental building and a C corporation, each with source data, a draft schedule, the software's messages, and a worked solution with the corrected forms. A checklist, exam tips, and a summary close the chapter. The exercises apply the method in [How to Review Asset Disposition Schedules](./how-to-review-asset-disposition-schedules.md), the page before this one: the three passes (completeness, accuracy, and character), the way to resolve the software's messages, the dispositions that need a closer look, and where each disposition goes on the forms. Form line numbers follow the IRS's draft 2026 Form 4797, as [Reference: Where Each Disposition Goes](./how-to-review-asset-disposition-schedules.md#reference-where-each-disposition-goes) explains. The rules are taught in [Gains and Losses on Asset Disposition](./gains-and-losses-on-asset-disposition.md), [Related Party Transactions](./related-party-transactions.md), and [Nontaxable Disposition of Assets](./nontaxable-disposition-of-assets.md); this chapter applies them.

---

## Exercise 1: Logan {/* #exercise-1-logan */}

{/* #EX-TCP-00004 */}

<Picture name="bank-umbrella" />

Logan, who is single, runs Brown Bear Landscaping as a sole proprietorship and owned a small office building that he leased to tenants. A staff accountant prepared his 2026 disposition schedule in tax software the firm adopted this year, converting its client files from another program. You are the reviewer.

### Source Data {/* #source-data */}

1. **Office building.** Logan bought the building in January 2014 for \$750,000: \$585,000 for the building and \$165,000 for the land. It is nonresidential real property depreciated straight-line over 39 years, \$15,000 a year. The depreciation schedule shows \$157,500 claimed through the sale, including \$8,125 for 2026. The 2021 and 2022 returns claimed none, because the building stood vacant for those two years while listed for rent with a broker.
2. **Building sale.** On July 15, 2026, Logan sold the building and land to an unrelated buyer. The closing statement shows a contract price of \$1,000,000, allocated by appraisal \$800,000 to the building and \$200,000 to the land; \$50,000 of commissions and closing costs; payoff of Logan's \$310,000 mortgage; and \$640,000 of cash to seller. Form 1099-S reports gross proceeds of \$1,000,000.
3. **Truck.** In 2023 Logan bought a heavy pickup (gross vehicle weight rating over 6,000 pounds), used only in the business, for \$64,000. Depreciation allowed through its disposal, including 80% bonus depreciation in 2023 and a half year for 2026, was \$61,051, leaving an adjusted basis of \$2,949. On March 10, 2026, he traded it in for a new truck priced at \$75,000. The dealer's invoice shows a \$34,000 trade-in allowance and \$41,000 paid in cash.
4. **Skid steer.** Logan bought a skid steer loader in 2022 for \$80,000 and claimed 100% bonus depreciation. On November 2, 2026, he sold it to Grizzly Grounds LLC, an unrelated landscaper, for \$45,000: \$15,000 at closing and \$15,000 on each of the next two anniversaries, with interest above the applicable federal rate.
5. **Stock.** In 2021 Logan paid \$70,000 for shares issued to him directly by Moon Bear Compost Inc., a domestic corporation that raised \$600,000 in total for its stock and ran a composting business. It dissolved in 2026 with nothing left for shareholders.
6. **Prior §1231 results.** Logan's 2023 return reported a net §1231 loss of \$40,000, deducted as ordinary. His 2024 return reported a net §1231 gain of \$15,000, all of it treated as ordinary under the lookback. He had no §1231 transactions in 2021, 2022, or 2025, and he has no capital loss carryover.

### Draft Schedule {/* #draft-schedule */}

| No. | Property | Sales price | Basis | Depreciation | Gain (loss) |
|---:|---|---:|---:|---:|---:|
| 1 | Office building and land | \$640,000 | \$750,000 | \$157,500 | \$47,500 |
| 2 | Skid steer (installment) | \$45,000 | \$80,000 | \$80,000 | \$45,000 |
| 3 | Moon Bear Compost stock | \$0 | \$70,000 | | (\$70,000) |

<Picture name="like-kind-bridge" />

The building and land are on one line in Form 4797, Part I. For the skid steer, the draft Form 6252 uses a gross profit percentage of 100%, so \$15,000 of gain is reported in 2026 on Form 4797, line 4, and \$15,000 in each of 2027 and 2028. Form 4797, line 8 is a \$62,500 net §1231 gain, carried to Schedule D, line 11. The stock is a \$70,000 long-term capital loss on Form 8949, so Schedule D shows a \$7,500 net capital loss: \$3,000 deducted and \$4,500 carried to 2027. The software treated the truck trade as a like-kind exchange and put the new truck on the depreciation schedule at \$43,949, the old truck's basis plus the cash paid.

### Messages Raised by the Software {/* #messages-raised-by-the-software */}

| No. | Message |
|---:|---|
| 1 | Forms 1099-S report gross proceeds of \$1,000,000; the gross sales price reported for that property is \$640,000. |
| 2 | Asset 7 (2023 pickup truck) is marked as disposed of in a like-kind exchange on 3/10/2026; no Form 8824 is attached. |
| 3 | Form 6252, line 12 (income recapture) is zero for property with \$80,000 of depreciation allowed or allowable. |
| 4 | Property with \$157,500 of depreciation is reported in Form 4797, Part I; the Unrecaptured Section 1250 Gain Worksheet shows zero. |

Before reading the solution, work each message against the source data, then read every line of the draft against the notes. Three errors raised no message.

### Solution {/* #solution */}

**Message 1: the sales price.** The draft used cash to seller, the price after commissions and after the mortgage payoff. Paying off Logan's own mortgage out of the proceeds does not reduce what he realized, and commissions belong in basis as an expense of sale. The gross sales price is the \$1,000,000 on Form 1099-S, split by the appraisal: \$800,000 for the building and \$200,000 for the land, with the \$50,000 of costs split the same way (\$40,000 and \$10,000). The building goes in Part III. The land goes in Part I, line 2, with a gain of \$200,000 - \$165,000 - \$10,000 = **\$25,000**.

**No message: depreciation allowable.** A building listed for rent is in service even while vacant, so \$15,000 of depreciation was allowable in each of 2021 and 2022. Basis falls by that \$30,000 although it was never deducted, so the depreciation on line 24 is **\$187,500**, not \$157,500. Because it was missed on two consecutive returns, Logan can generally recover the \$30,000 by filing Form 3115 with his 2026 return, deducting it on Schedule E as a §481(a) adjustment. Without the method change, the deduction is lost but the basis reduction stands.

<Picture name="share-price" />

In Part III the building shows a gross sales price of \$800,000, cost plus expense of sale of \$625,000, depreciation of \$187,500, adjusted basis of \$437,500, and a gain of **\$362,500**. The depreciation was straight-line, so there is no §1250 recapture (line 28g is zero), and the whole gain passes through line 34 to line 6 as §1231 gain.

**Message 4: unrecaptured §1250 gain.** The building's gain is §1231 gain, but the part that reflects depreciation is taxed at up to 25%. The worksheet starts with the lesser of the depreciation (\$187,500) or the gain (\$362,500), which is \$187,500. That is less than the net §1231 gain on line 8, but the lookback below reduces it.

**Message 2: the trade-in.** Section 1031 has applied only to real property since 2018, so the trade-in is a sale of the old truck to the dealer for the \$34,000 allowance. The gain is \$34,000 - \$2,949 = **\$31,051**, less than the \$61,051 of depreciation, so all of it is §1245 ordinary income. The new truck's basis is its full \$75,000 cost (\$41,000 of cash plus the \$34,000 allowance), and because Logan acquired it after January 19, 2025, it gets 100% bonus depreciation: Schedule C depreciation rises by \$31,051. Taxable income does not change, but self-employment income falls by \$31,051: the extra depreciation reduces Schedule C, while gain reported on Form 4797 is not self-employment income.

**Message 3: recapture on the installment sale.** All recapture is recognized in the year of sale. The skid steer's \$45,000 gain is less than its \$80,000 of depreciation, so all of it is §1245 recapture, reported in Part III for 2026. On Form 6252, line 12 becomes \$45,000, which makes line 13 \$45,000 and line 14 zero, so nothing is left for the installment method. The payments in 2027 and 2028 bring only interest income. The draft's \$15,000 on line 4 comes out, and the gain moves from §1231 to ordinary.

**No message: the lookback.** The software conversion did not bring over Logan's §1231 history. Of the 2023 net §1231 loss of \$40,000, only \$15,000 was recaptured in 2024, so **\$25,000** is nonrecaptured. Line 8 is the land's \$25,000 plus the building's \$362,500, or \$387,500. Line 9 is \$25,000, which becomes ordinary income on line 13, and line 10 sends \$362,500 to Schedule D. The 2023 loss is now fully recaptured. Line 8 of the worksheet subtracts the \$25,000 lookback, so unrecaptured §1250 gain is \$187,500 - \$25,000 = **\$162,500**.

**No message: §1244 stock.** The Moon Bear shares were issued directly to Logan for cash by an operating company capitalized at \$600,000, so they qualify. Worthless stock is treated as sold on the last day of the year. Logan is single, so **\$50,000** is an ordinary loss on Form 4797, Part II, line 11, and the other **\$20,000** is a long-term capital loss on Form 8949.

| No. | Property | Gain (loss) | Ordinary | §1231 | Capital |
|---:|---|---:|---:|---:|---:|
| 1a | Office building | \$362,500 | \$0 | \$362,500 | |
| 1b | Land | \$25,000 | | \$25,000 | |
| 2 | Skid steer | \$45,000 | \$45,000 | | |
| 3 | Moon Bear Compost stock | (\$70,000) | (\$50,000) | | (\$20,000) |
| 4 | 2023 pickup truck | \$31,051 | \$31,051 | | |
| | Lookback | | \$25,000 | (\$25,000) | |
| | **Total** | **\$393,551** | **\$51,051** | **\$362,500** | **(\$20,000)** |

```drawing
# Logan's corrected Form 4797 ordinary net and Schedule D rate layers
text: Two figures showing Logan's corrected Form 4797 and Schedule D character split (Exercise 1). On Form 4797, Part II (line 20b), ordinary income totals $51,051: $31,051 truck recapture plus $45,000 skid steer recapture plus $25,000 5-year lookback minus $50,000 Section 1244 ordinary loss (single limit). On Schedule D (line 16), the $342,500 net long-term capital gain ($362,500 net Section 1231 gain minus $20,000 excess Moon Bear capital loss) splits into $162,500 unrecaptured Section 1250 gain taxed at up to 25% ($187,500 allowable depreciation minus the $25,000 lookback) and $180,000 taxed at 0%, 15%, or 20% (the $20,000 long-term stock loss reduces the lower-rate layer first).
[left 52]
cap Form 4797, Part II (Ordinary): $51,051
table Component | Amount
- Truck trade-in (§1245 recapture) | $31,051
- Skid steer (§1245 recapture) | 45,000
- 5-year §1231 lookback (line 13) | 25,000
- Moon Bear stock (§1244 single cap) | (50,000)
- (total) Net ordinary (line 20b; draft: $0) | $51,051
[right]
cap Schedule D (Net LTCG): $342,500
stack max=342500 Draft was ($7,500) net capital loss
- dark 162500 $162,500 ;; Max 25%
- green 180000 $180,000 ;; 0/15/20% LTCG
small $187,500 depr. - $25,000 lookback = $162,500 (max 25%); $200,000 - $20,000 LT loss = $180,000 (0/15/20%).
```

| Form line | Draft | Corrected |
|---|---:|---:|
| Form 4797, line 2 | \$47,500 | \$25,000 |
| Form 4797, line 4 | \$15,000 | \$0 |
| Form 4797, line 6 (building, from line 34) | \$0 | \$362,500 |
| Form 4797, line 8, net §1231 gain | \$62,500 | \$387,500 |
| Form 4797, line 9, nonrecaptured §1231 losses | \$0 | \$25,000 |
| Form 4797, line 11, §1244 loss | \$0 | (\$50,000) |
| Form 4797, line 13, lookback | \$0 | \$25,000 |
| Form 4797, line 14, recapture (line 33) | \$0 | \$76,051 |
| **Form 4797, line 20b (Schedule 1, line 4)** | **\$0** | **\$51,051** |
| Schedule D, line 10, Form 8949 | (\$70,000) | (\$20,000) |
| Schedule D, line 11, from Form 4797 | \$62,500 | \$362,500 |
| **Schedule D, line 16** | **(\$7,500)** | **\$342,500** |
| Schedule D, line 19, unrecaptured §1250 gain | \$0 | \$162,500 |

The recapture on line 14 is the truck's \$31,051 plus the skid steer's \$45,000. Logan's \$342,500 net long-term capital gain is \$162,500 taxed at up to 25% and \$180,000 taxed at 0%, 15%, or 20%; the \$20,000 capital loss is long-term, so it offsets the lower-rate gain first, not the 25% gain. Recognized gain rose by \$401,051 in all: \$340,000 on the building and land (\$310,000 from the mortgage payoff and \$30,000 from allowable depreciation), \$31,051 from the trade-in, and \$30,000 of recapture pulled into 2026 from the installment years.

```drawing
# Logan's recognized gain bridge: draft to corrected (+$401,051)
text: A running total reconciling Logan's net recognized gain across Form 4797 and Schedule D (Exercise 1). Starting from the draft's net loss of -$7,500 ($47,500 building and land, $15,000 skid steer installment, and -$70,000 Moon Bear stock), corrections add $310,000 for the omitted mortgage payoff on the building sale, $30,000 for two years of missed allowable depreciation while vacant, $31,051 for the omitted pickup truck trade-in (Section 1245 recapture, not Section 1031), and $30,000 of skid steer recapture pulled into 2026 from 2027 and 2028, reaching $393,551 total recognized gain (+$401,051).
bridge h=360 $
- (start) Draft // net | -7500
- Mortgage // payoff | +310000
- Allowable // depr. | +30000
- Truck // trade-in | +31051
- Skid steer // recapture | +30000
- (total) green Corrected // net | 393551
small Total recognized gain rose by $401,051: $51,051 net ordinary (Form 4797, line 20b) plus $342,500 net LTCG (Schedule D, line 16).
[phone]
table Logan recognized gain bridge | Amount
- Draft net ($47.5k + $15k - $70k) | ($7,500)
- Mortgage payoff omitted from price | 310,000
- Missing allowable depr. (2021-2022) | 30,000
- Omitted truck trade-in (§1245) | 31,051
- Skid steer recapture pulled to 2026 | 30,000
- (total) Corrected total (+$401,051) | $393,551
small Split into $51,051 ordinary (Form 4797) and $342,500 net LTCG (Schedule D).
```

<MultipleChoice id="MCQ-TCP-00768">

In 2026, Riley sold an office building to an unrelated buyer for \$420,000, not counting the land, with no selling expenses. The building cost \$390,000, and the straight-line depreciation allowable through the sale is \$80,000. Riley claimed only \$60,000, with none for 2021 and 2022, when the building stood vacant while listed for rent, and will deduct the missing \$20,000 by filing Form 3115 with the 2026 return. Riley had no other Section 1231 transactions in 2026 and no earlier Section 1231 losses. What amount of the gain on the building is unrecaptured Section 1250 gain?

- \$0
  > This confuses §1250 recapture, which is zero for straight-line depreciation, with unrecaptured §1250 gain, the part of the §1231 gain that reflects depreciation.
- \$30,000
  > This is the gain above the building's original cost, which is taxed at 0%, 15%, or 20%. The 25% layer is the part of the gain that reflects depreciation.
- \$60,000
  > This uses the depreciation Riley claimed on earlier returns. Basis falls by depreciation allowed or allowable, and with the missing \$20,000 deducted on the 2026 return, the gain and the 25% layer both reflect the full \$80,000.
- [o] \$80,000
  > Basis is reduced by the \$80,000 allowable, so the gain is \$110,000, and the lesser of the gain or the depreciation, \$80,000, is unrecaptured §1250 gain.

Basis is reduced by depreciation allowed or allowable, so the building's adjusted basis is \$390,000 - \$80,000 = \$310,000, not \$330,000, and the gain is \$110,000. With straight-line depreciation there is no §1250 recapture, so all of it is §1231 gain. Unrecaptured §1250 gain is the lesser of the gain or the depreciation, \$80,000, taxed at up to 25%; the other \$30,000 is taxed at 0%, 15%, or 20%. Because the depreciation was missed on two consecutive returns, Riley can deduct the missing \$20,000 by filing Form 3115, the application for a change in accounting method, with the 2026 return, so all \$80,000 has been deducted by the time the gain is taxed.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00769">

In 2026, Quinn, a sole proprietor, traded in a heavy pickup (gross vehicle weight rating over 6,000 pounds) used only in the business for a new heavy pickup that cost \$70,000: a \$30,000 trade-in allowance and \$40,000 of cash. The old truck, bought in 2022 for \$55,000, had an adjusted basis of \$4,000. The draft treats the trade as a like-kind exchange and claims 100% bonus depreciation on a basis of \$44,000. When the reviewer corrects the trade-in, what is the change (decreases in parentheses) in Quinn's Schedule C net profit and in the ordinary gain on Form 4797, respectively?

- (\$26,000); \$0
  > This raises the depreciation for the new truck's full cost but leaves out the gain on the old one. The trade-in is a sale, and its gain is §1245 recapture.
- [o] (\$26,000); \$26,000
  > The new truck's basis rises from \$44,000 to \$70,000, so bonus depreciation on Schedule C rises by \$26,000, and the \$26,000 gain on the old truck is ordinary gain on Form 4797.
- \$0; \$0
  > This reports the gain on Schedule C, where it offsets the extra depreciation. Gain on the sale of business property goes on Form 4797, not Schedule C.
- \$0; \$26,000
  > This records the gain but keeps the draft's \$44,000 basis for the new truck. Once the trade-in is a sale, the new truck is a purchase at its full \$70,000 cost.

Since 2018, a trade-in of a vehicle is a sale. Quinn sells the old truck for the \$30,000 allowance against a \$4,000 basis, a \$26,000 gain, all §1245 recapture because it is less than the \$51,000 of depreciation taken; it goes on Form 4797 and on to Schedule 1 as ordinary gain. The new truck is a purchase at \$70,000, and because Quinn acquired it after January 19, 2025, all of it qualifies for 100% bonus depreciation, so Schedule C net profit falls by \$26,000. The two changes offset in adjusted gross income before the deduction for self-employment tax, but \$26,000 moves out of self-employment income, because gain reported on Form 4797 is not self-employment income.

</MultipleChoice>

---

## Exercise 2: Panda Industries Inc. {/* #exercise-2-panda-industries-inc */}

{/* #EX-TCP-00005 */}

<Picture name="marked-return" />

Panda Industries Inc. is a calendar-year C corporation that makes outdoor furniture. Kai owns 80% of its stock, and unrelated investors own the rest. In 2026 Panda moved into a new plant and sold or lost several assets. A staff accountant built the disposition schedule from the book fixed-asset disposal report and entered every item on Form 4797, Part I.

### Source Data {/* #source-data-1 */}

1. **CNC router.** Panda bought it and placed it in service in March 2025 for \$400,000. The 2025 tax depreciation schedule shows a \$400,000 special depreciation allowance. For books, Panda depreciates it straight-line over 10 years: \$60,000 through its sale. In September 2026 Panda sold it to an unrelated used-equipment dealer for \$330,000.
2. **Warehouse.** Panda bought the warehouse in 2008: \$780,000 for the building and \$200,000 for the land. Straight-line tax depreciation through the June 2026 sale was \$360,000. The closing statement shows a price of \$1,200,000 (\$900,000 for the building and \$300,000 for the land, per the contract), paid as \$700,000 in cash and the unrelated buyer's assumption of Panda's \$500,000 mortgage, and \$60,000 of commissions and closing costs.
3. **Forklift.** Bought in 2022 for \$40,000, with 100% bonus depreciation. It was destroyed in a fire at the warehouse in May 2026, and the insurer's settlement letter shows \$28,000 paid in June. Panda closed that operation and will not replace the forklift.
4. **Headquarters.** Bought in 2012: \$500,000 for the building and \$250,000 for the land. Straight-line tax depreciation through the sale was \$190,000. In December 2026 Panda sold the property to Kai for \$600,000 in cash, its appraised value (\$420,000 for the building and \$180,000 for the land), and Kai leased it back to Panda.
5. **History.** Panda had no §1231 losses in 2021 through 2025. It has a \$500,000 capital loss carryover from 2024, when it sold its stake in a failed supplier.

### Draft Schedule {/* #draft-schedule-1 */}

| No. | Property | Sales price | Basis | Depreciation | Gain (loss) |
|---:|---|---:|---:|---:|---:|
| 1 | CNC router | \$330,000 | \$400,000 | \$60,000 | (\$10,000) |
| 2 | Warehouse building | \$900,000 | \$825,000 | \$360,000 | \$435,000 |
| 3 | Warehouse land | \$300,000 | \$215,000 | \$0 | \$85,000 |
| 4 | Headquarters building and land | \$600,000 | \$750,000 | \$190,000 | \$40,000 |
| | **Form 4797, Part I, line 2** | | | | **\$550,000** |

<Picture name="calculator-tape" />

Basis includes the expense of sale, as Form 4797 does. Line 8 is a \$550,000 net §1231 gain, carried to Schedule D (Form 1120), line 11, where it absorbs the whole \$500,000 capital loss carryover and leaves \$50,000 of capital gain net income. Part II is blank.

### Messages Raised by the Software {/* #messages-raised-by-the-software-1 */}

| No. | Message |
|---:|---|
| 1 | Asset 1 (CNC router): basis and depreciation entered (\$400,000; \$60,000) differ from the tax fixed-asset ledger (\$400,000; \$400,000). |
| 2 | Assets 2 and 4 are section 1250 property of a corporation, with \$550,000 of depreciation reported in Part I. Part III, line 28f (section 291 amount) is not computed. |
| 3 | The tax fixed-asset ledger shows asset 11 (forklift) retired on 5/14/2026, reason "casualty." No matching entry on Form 4684 or Form 4797. |
| 4 | Assets 2 and 3 (warehouse): gross sales price (\$1,200,000) exceeds the cash received at closing (\$640,000). |

### Solution {/* #solution-1 */}

**Message 1: book basis.** Panda acquired the router after January 19, 2025, so it claimed 100% bonus depreciation in 2025, and its tax basis is zero. The gain is **\$330,000**, less than the \$400,000 of depreciation, so all of it is §1245 ordinary income in Part III. The draft's \$10,000 §1231 loss was a book number. Had Panda bought the router under a binding contract signed before January 20, 2025, its 2025 bonus rate would have been 40%, and its basis would be higher; either way the tax ledger, not the reviewer's assumption, supplies the figure.

**Message 4: the mortgage.** Right as reported. The buyer's assumption of Panda's \$500,000 mortgage is part of the amount realized, and the \$60,000 of costs is already in basis as an expense of sale. Clear the message with a note citing the closing statement. A mortgage assumed by the buyer and a mortgage paid off from the proceeds, as in Logan's sale, are in the price either way.

**Message 2: §291.** A corporation's building sold at a gain goes in Part III. For the warehouse, the gross sales price is \$900,000, cost plus expense of sale \$825,000, depreciation \$360,000, adjusted basis \$465,000, and gain \$435,000. There is no §1250 recapture, because the depreciation was straight-line, but §291 makes 20% of the lesser of the gain or the depreciation ordinary: 20% × \$360,000 = **\$72,000** on line 28f. The other \$363,000 goes through line 34 to line 6. The warehouse land stays in Part I, line 2, at \$85,000. The same computation for the headquarters building would give \$22,000, but that sale has a larger problem.

**Message 3: the forklift.** Insurance proceeds of \$28,000 against a zero basis are a \$28,000 casualty gain, and since Panda will not replace the forklift, there is no §1033 deferral to elect. The gain is less than the \$40,000 of depreciation, so all of it is §1245 recapture. It is reported on Form 4684, Section B, and runs through Form 4797, Part III, to line 14; nothing above recapture returns to Form 4684 for the casualty netting.

**No message: the buyer of the headquarters.** The purchase agreement names Kai, who owns 80% of Panda. Two related party rules apply, and the draft's single line netted them away. Each asset is computed separately. The building's gain is \$420,000 - (\$500,000 - \$190,000) = \$110,000. Kai will depreciate it as rental property, and Panda is his controlled entity, so §1239 makes all **\$110,000** ordinary income (Part II, line 11), not §1231 gain with a §291 slice. The land's \$70,000 loss (\$180,000 - \$250,000) is not covered by §1239, because land is not depreciable, but Panda and Kai are related under §267, so the loss is **disallowed**. It cannot offset the building's gain. Kai's basis in the land is his \$180,000 cost, and if he later sells it at a gain, the \$70,000 reduces that gain.

| No. | Property | Gain (loss) | Ordinary | §1231 |
|---:|---|---:|---:|---:|
| 1 | CNC router | \$330,000 | \$330,000 | |
| 2 | Warehouse building | \$435,000 | \$72,000 | \$363,000 |
| 3 | Warehouse land | \$85,000 | | \$85,000 |
| 4a | Headquarters building | \$110,000 | \$110,000 | |
| 4b | Headquarters land (loss disallowed) | \$0 | | |
| 5 | Forklift (casualty) | \$28,000 | \$28,000 | |
| | **Total** | **\$988,000** | **\$540,000** | **\$448,000** |

```drawing
# Panda Industries: draft vs. corrected disposition schedule
text: A comparison of Panda Industries' draft schedule against the corrected disposition schedule across all five items. The CNC router shifts from a $10,000 book loss to $330,000 Section 1245 ordinary income (100% bonus left zero tax basis). The warehouse building splits its $435,000 gain into $72,000 Section 291 ordinary income (20% of $360,000 depreciation) and $363,000 Section 1231 gain. The warehouse land stays $85,000 Section 1231 gain (the buyer's $500,000 assumed mortgage was properly included in the price). The headquarters sold to 80% owner Kai splits into $110,000 Section 1239 ordinary income on the building and a $70,000 disallowed Section 267 loss on the land (cannot net against the building). The omitted forklift fire adds $28,000 Section 1245 ordinary income. Total shifts from $550,000 Section 1231 ($0 ordinary) to $540,000 ordinary and $448,000 Section 1231.
table Asset | Draft (all Part I) | Corrected treatment
- CNC router | ($10,000) §1231 ;; Book basis used | **$330,000** ordinary ;; §1245 ($0 tax basis)
- (hl) Warehouse building | $435,000 §1231 ;; Missing §291 | $72,000 ord. (§291) + $363,000 §1231 ;; 20% of $360k depr.
- Warehouse land | $85,000 §1231 ;; Mortgage in price | $85,000 §1231 ;; Right as reported (note)
- (hl) HQ (sold to 80% owner Kai) | $40,000 net §1231 ;; Land & bldg netted | **$110,000** ord. (§1239); $70k land loss disallowed (§267)
- Forklift (fire, omitted) | $0 ;; Left off draft | $28,000 ordinary ;; §1245 (no §1033 election)
- (total) Total reported | $550,000 §1231 ($0 ord.) | $540,000 ordinary + $448,000 §1231
[phone]
table Asset | Draft | Corrected
- CNC router | ($10k) §1231 | $330k ord. (§1245)
- (hl) Warehouse bldg | $435k §1231 | $72k §291 + $363k §1231
- Warehouse land | $85k §1231 | $85k §1231 (correct)
- (hl) HQ (to 80% Kai) | $40k §1231 | $110k §1239; $70k loss disallowed
- Forklift (fire) | $0 omitted | $28k ord. (§1245)
- (total) Total | $550k §1231 | $540k ord. / $448k §1231
```

| Form line | Draft | Corrected |
|---|---:|---:|
| Form 4797, line 2 | \$550,000 | \$85,000 |
| Form 4797, line 6 (warehouse building, from line 34) | \$0 | \$363,000 |
| Form 4797, line 8, to Schedule D (Form 1120), line 11 | \$550,000 | \$448,000 |
| Form 4797, line 11, §1239 gain | \$0 | \$110,000 |
| Form 4797, line 14, recapture (line 33) | \$0 | \$430,000 |
| **Form 4797, line 19 (Form 1120, line 9)** | **\$0** | **\$540,000** |
| Capital loss carryover used | \$500,000 | \$448,000 |
| **Form 1120, line 8, capital gain net income** | **\$50,000** | **\$0** |
| Capital loss carryover to 2027 | \$0 | \$52,000 |

<Picture name="note-swap" />

The recapture on line 14 is the router's \$330,000, the §291 amount of \$72,000, and the forklift's \$28,000. Panda's gains in taxable income rise from \$50,000 to \$540,000, an increase of \$490,000, or \$102,900 of tax at 21%. Only \$438,000 of that is new gain: \$340,000 on the router, \$28,000 on the forklift, and \$70,000 from the land loss that can no longer offset the building's gain. The other \$52,000 comes from character. A corporation pays one rate on all its income, but only capital gains, including a net §1231 gain, can absorb a capital loss carryover. The net §1231 gain fell from \$550,000 to \$448,000, so \$52,000 of the carryover goes unused and carries to 2027 (it expires after 2029).

```drawing
# Panda Industries' taxable gain bridge (+$490,000) and stranded capital loss
text: A running total and bar for Panda Industries Inc. (Exercise 2). Net gains in taxable income start at $50,000 on the draft ($550,000 Section 1231 gain minus $500,000 capital loss carryover), rise by $340,000 for the CNC router's zero tax basis, $28,000 for the omitted forklift fire gain, $70,000 for the disallowed Section 267 headquarters land loss, and $52,000 because the smaller $448,000 net Section 1231 gain strands $52,000 of the capital loss carryover, ending at $540,000 taxable gain (+$102,900 tax at 21%). A bar below shows Panda's $500,000 capital loss carryover: $448,000 offsets corrected net Section 1231 gain, while $52,000 cannot offset ordinary income and carries to 2027 (expiring after 2029).
bridge h=340 $
- (start) Draft // taxable | 50000
- Router // tax basis | +340000
- Forklift // casualty | +28000
- HQ land // §267 loss | +70000
- Stranded // carryover | +52000
- (total) green Corrected // taxable | 540000
stack max=500000 Panda's $500,000 capital loss carryover (offsets capital / §1231 gains only)
- green 448000 $448,000 used ;; Against net §1231 gain
- (hatch) 52000 $52,000 stranded ;; Carries to 2027
small Character costs a C corp real tax when capital losses are present: $438,000 of new gain plus $52,000 of stranded carryover adds $102,900 of tax at 21%.
[phone]
table Panda taxable gain bridge | Amount
- Draft net gain ($550k - $500k carryover) | $50,000
- CNC router (tax basis $0 vs. book $340k) | 340,000
- Omitted forklift casualty (§1245) | 28,000
- HQ land loss disallowed (§267) | 70,000
- Stranded capital loss carryover | 52,000
- (total) Corrected taxable gain (+$102,900 tax) | $540,000
stack max=500000 $500,000 capital loss carryover
- green 448000 $448,000 used ;; Net §1231 gain
- (hatch) 52000 $52,000 stranded ;; Carries to 2027
```

<MultipleChoice id="MCQ-TCP-00770">

Jordan owns 30% of the stock of Grizzly Inc., a C corporation, and Jordan's daughter owns 40%. In 2026, Grizzly sells Jordan an office building, which Jordan will lease to tenants, and its land for their appraised value of \$500,000: \$380,000 for the building (adjusted basis \$300,000, after \$150,000 of straight-line depreciation) and \$120,000 for the land (basis \$160,000). What amounts of ordinary income and deductible loss should Grizzly report on the sale, respectively?

- \$16,000; \$40,000
  > This treats the sale as one to an unrelated buyer: a §291 amount on the building and a deductible land loss. Counting his daughter's shares, Jordan owns 70% of Grizzly, so the related party rules apply.
- \$40,000; \$0
  > This nets the land loss against the building's gain. Each asset is computed separately, and the disallowed land loss cannot reduce the building's gain.
- [o] \$80,000; \$0
  > Section 1239 makes the whole \$80,000 gain on the building ordinary, because the building is depreciable by Grizzly's controlling shareholder, and §267 disallows the \$40,000 land loss.
- \$80,000; \$40,000
  > This applies §1239 to the building but deducts the land loss. Section 267 disallows a loss on a sale between a corporation and a more-than-50% shareholder.

Jordan owns 30% directly and 40% through family attribution from his daughter, 70% in all, so he and Grizzly are related under §267, and Grizzly is his controlled entity under §1239. Computed asset by asset, the building's \$80,000 gain is all ordinary income under §1239, which makes the §291 computation unnecessary, and the land's \$40,000 loss is disallowed. Jordan's basis in the land is his \$120,000 cost; if he later sells it at a gain, the \$40,000 disallowed loss reduces that gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00771">

Cub Outfitters Inc., a C corporation, has a \$300,000 capital loss carryover from 2024 and had no Section 1231 losses from 2021 through 2025. Part I of its draft 2026 Form 4797 reports three sales to unrelated buyers, for a net Section 1231 gain of \$330,000: land at a \$150,000 gain, a machine at a \$100,000 gain after \$140,000 of depreciation, and a warehouse at an \$80,000 gain after \$100,000 of straight-line depreciation. Each was held more than one year. After correcting the character of the gains, what capital loss carryover does Cub have to 2027?

- \$0
  > This is the draft's result. Once the recapture is removed, the net §1231 gain is too small to absorb the whole carryover.
- \$70,000
  > This removes the machine's recapture but leaves out the §291 amount on the warehouse, which a corporation also reports as ordinary income.
- [o] \$86,000
  > The net §1231 gain is the land's \$150,000 plus the \$64,000 of the warehouse gain left after §291, or \$214,000, so \$86,000 of the carryover is unused.
- \$150,000
  > This treats the whole warehouse gain as ordinary. Section 291 makes only 20% of the lesser of the gain or the depreciation ordinary.

The machine's \$100,000 gain is less than its depreciation, so all of it is §1245 recapture. The warehouse has no §1250 recapture, because it was depreciated straight-line, but §291 makes 20% of the lesser of the gain or the depreciation, 20% × \$80,000 = \$16,000, ordinary income. The net §1231 gain is \$150,000 + \$64,000 = \$214,000, and only a capital gain, including a net §1231 gain, can absorb a corporation's capital loss carryover. The carryover used falls to \$214,000, leaving \$300,000 - \$214,000 = \$86,000 to carry to 2027.

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Completeness.** Every asset retired from the tax depreciation schedule, every Form 1099-S, 1099-B, and 1099-DA, every insurance settlement and condemnation award, every trade-in on a purchase invoice, and every abandonment is on the schedule.
- **Amount realized.** The gross contract price, including liabilities assumed by the buyer or paid off at closing, agrees with the closing statement and Form 1099-S, and selling expenses are added to basis.
- **Basis.** Cost and depreciation come from the tax ledger, after bonus and §179, and depreciation is at least the allowable amount. Buildings and land are split.
- **Related parties.** Every buyer is checked against owners, their families, and controlled entities. Related-party losses are disallowed and §1239 gains are ordinary, asset by asset.
- **Recapture first.** §1245 on all depreciation, §291 for corporations, all in the year of sale even on an installment sale.
- **Netting and lookback.** Casualty netting, then §1231 netting, then the prior five years' §1231 results, read from the returns themselves.
- **Rate layers and stock.** Unrecaptured §1250 gain on Schedule D, line 19, after the lookback; §1244 losses ordinary within the annual limit.
- **Forms.** Form 4797, line 1a agrees with the information returns, line 19 or 20b agrees with the return, and Schedule D, line 11 agrees with Form 4797.

:::tip[Exam Tips]

Simulations plant a familiar set of errors: a sales price copied from cash to seller, book basis instead of tax basis, a trade-in or casualty left off, recapture spread over installment payments, a building in Part I with no unrecaptured §1250 gain (individuals) or §291 amount (corporations), a lookback ignored, a §1244 loss treated as capital, and a sale to an owner reported like any other sale. Read the buyer's name on every sale and the prior years' §1231 results before you accept any character. Expect at least one message that is right as reported, such as a mortgage assumed by the buyer included in the price, and expect corrections to cascade: the lookback shrinks the 25% gain, a trade-in changes the new asset's basis, and a change in character changes how much of a capital loss carryover is used.

:::

```drawing
# Software diagnostic clearance workflow
text: A three-stage workflow for clearing tax software messages and catching silent errors. First, trace every validation check or diagnostic message to its source document (Form 1099-S, closing statement, tax fixed-asset ledger, purchase invoice, or insurance letter). Second, branch based on what the document proves: if there is an input error (such as cash to seller instead of gross price, book basis instead of tax basis, or an omitted trade-in or casualty), fix the underlying input and recompute without ever overriding a computed line; if the entry is right as reported (such as Panda's gross price including an assumed mortgage), keep it and write a workpaper note citing the source document. Third, after all messages clear, run a silent-error sweep for issues software cannot detect: buyer relationships (Sections 267 and 1239), prior 5-year Section 1231 losses, missed depreciation allowable, and Section 1244 stock eligibility.
svg h=425
<g><rect x="0" y="130" width="380" height="170" rx="8" fill="#e4e7eb" /><text x="24" y="182" font-weight="500" style="font-size:32px">1. Trace message</text><text class="ax" x="24" y="226" style="font-size:27px">Pull source document</text><text class="ax" x="24" y="264" style="font-size:27px">(1099-S, ledger, contract)</text></g>
<g><rect x="470" y="20" width="520" height="170" rx="8" fill="#d3ffd9" /><path d="M470 24V186" stroke="#00ab4f" stroke-width="6" /><text x="498" y="72" font-weight="500" style="font-size:32px">2a. Input error confirmed</text><text class="ax" x="498" y="116" style="font-size:27px">Correct the underlying input and</text><text class="ax" x="498" y="154" style="font-size:27px">recompute (never override a total)</text></g>
<g><rect x="470" y="240" width="520" height="170" rx="8" fill="#d5d9de" /><path d="M470 244V406" stroke="#8a919b" stroke-width="6" /><text x="498" y="292" font-weight="500" style="font-size:32px">2b. Right as reported</text><text class="ax" x="498" y="336" style="font-size:27px">Leave entry intact and write a</text><text class="ax" x="498" y="374" style="font-size:27px">workpaper note citing the source</text></g>
<g><rect x="1095" y="110" width="585" height="210" rx="8" fill="#d3ffd9" /><path d="M1095 114V316" stroke="#4cc983" stroke-width="6" /><text x="1123" y="164" font-weight="500" style="font-size:32px">3. Sweep for silent errors</text><text class="ax" x="1123" y="210" style="font-size:27px">Buyer relationship (§267 / §1239)</text><text class="ax" x="1123" y="248" style="font-size:27px">Prior 5-yr §1231 lookback returns</text><text class="ax" x="1123" y="286" style="font-size:27px">Allowable depr. &amp; §1244 eligibility</text></g>
<g fill="none" stroke="var(--text)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M380 215H425V105H462M451 95L462 105L451 115" /><path d="M425 215V325H462M451 315L462 325L451 335" /><path d="M990 105H1042V215H1087M1076 205L1087 215L1076 225" /><path d="M990 325H1042V215" /></g>
small Examples: Panda's $1,200,000 gross price (with $500,000 assumed mortgage) takes path 2b; Logan's $640,000 cash-to-seller error takes path 2a.
[phone]
list numbers
- Trace every software message to its source ;; Pull the Form 1099-S, closing statement, tax fixed-asset ledger, or contract
- Fix input errors or document correct items ;; Input wrong: change the input and recompute (never override). Right as reported (e.g., Panda's assumed mortgage): add a workpaper note
- Sweep for silent errors software misses ;; Check buyer names (§267 and §1239), prior 5-year §1231 losses, allowable depreciation, and §1244 stock
```

<MultipleChoice id="MCQ-TCP-00772">

Tax software runs its validation checks and diagnostics on a client's draft Form 4797. Which of the following errors is the software most likely to miss?

- A gross sales price that differs from the Form 1099-S for the sale
  > Validation checks compare Form 4797, line 1a, with the Forms 1099-S on file, so this difference raises a message.
- A building in Part I although depreciation was claimed on it
  > A building in Part I with depreciation is one of the inputs diagnostics flag, because a building sold at a gain belongs in Part III.
- An asset retired in the tax fixed-asset ledger with no matching sale
  > Diagnostics compare the fixed-asset ledger with the dispositions entered, so a retired asset with no disposition raises a message.
- [o] A sale of depreciable property to the owner's controlled company
  > Software cannot read a purchase agreement to see who the buyer is, so a related party sale entered like any other sale raises no message.

Software checks forms against each other, against information returns, and against the fixed-asset ledger, so mismatches in amounts and asset types usually surface as messages. What it cannot do is read the source documents. A buyer who is the owner's controlled company, a §1231 loss on a return prepared in another program, or depreciation that was allowable but never claimed raises no message, which is why the reviewer reads the purchase agreements and prior returns rather than relying on a clean diagnostic report.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00773">

In 2026, Morgan, who is single, sold a rental property held for 12 years to an unrelated buyer for \$900,000, allocated by contract \$250,000 to the land and \$650,000 to the building. The land cost \$150,000, and the building cost \$600,000 and has \$180,000 of straight-line depreciation. The draft reports the property on one line in Form 4797, Part I, coded as land, with a \$330,000 gain. Morgan had no other Section 1231 transactions in 2026 and none in the prior five years. What amount of unrecaptured Section 1250 gain should Morgan report?

- [o] \$180,000
  > The building's gain is \$650,000 - \$420,000 = \$230,000, and the part that reflects its \$180,000 of depreciation is taxed at up to 25%.
- \$230,000
  > This treats the building's whole gain as unrecaptured §1250 gain. It is limited to the \$180,000 of depreciation, and the rest of the building's gain is taxed at 0%, 15%, or 20%.
- \$280,000
  > This adds the land's \$100,000 gain to the depreciation. Land is not depreciable, so its gain is taxed at 0%, 15%, or 20%.
- \$330,000
  > This treats the whole gain as unrecaptured §1250 gain. Only the part of the building's gain that reflects depreciation is taxed at up to 25%.

The sale must be split between land and building, using the contract allocation. The land's gain is \$250,000 - \$150,000 = \$100,000. The building's adjusted basis is \$600,000 - \$180,000 = \$420,000, so its gain is \$650,000 - \$420,000 = \$230,000. The building was depreciated straight-line, so it has no §1250 recapture, and the lesser of its gain or its depreciation, \$180,000, is unrecaptured §1250 gain. The total \$330,000 is a net §1231 gain, so all of it is long-term capital gain: \$180,000 taxed at up to 25%, entered on Schedule D, line 19, and \$150,000 taxed at 0%, 15%, or 20%.

</MultipleChoice>

---

## Summary {/* #summary */}

| Check | Rule applied in the exercises |
|---|---|
| Completeness | Trade-ins of personal property and casualties are dispositions; every Form 1099 ties to a line |
| Amount realized | Gross price, including liabilities assumed or paid off at closing, less selling expenses |
| Adjusted basis | Tax basis, reduced by depreciation allowed or allowable |
| §1245 | All depreciation recaptured, in the year of sale even on an installment sale |
| §1250 and §291 | No §1250 recapture on straight-line buildings; corporations treat 20% of the lesser of gain or depreciation as ordinary |
| Unrecaptured §1250 gain | Lesser of depreciation or gain, limited to the net §1231 gain and reduced first by the lookback |
| Lookback | Net §1231 gain is ordinary up to nonrecaptured §1231 losses of the prior 5 years |
| Related parties | §267 disallows losses; §1239 makes gain on depreciable property ordinary; compute asset by asset |
| §1244 | Ordinary loss up to \$50,000 (\$100,000 joint) a year; the rest is capital |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00774">

In 2026, Grizzly Inc. exchanged a business warehouse for a replacement building in a deferred like-kind exchange through a qualified intermediary, within the deadlines and with no boot. The draft disposition schedule omits the warehouse, and a validation check flags the closing agent's Form 1099-S, for \$1,200,000 of gross proceeds, as unmatched. How should the reviewer resolve the message?

- Clear the message with a workpaper note, since no gain is recognized
  > A Form 1099 with no matching line is a missing disposition, even when its gain is deferred. A note cannot take the place of reporting the exchange.
- Report a sale of the warehouse in Form 4797, Part III, with its gain
  > This treats the exchange as a taxable sale. The exchange met the deadlines and had no boot, so its gain is deferred under §1031.
- Ask the closing agent to issue a corrected Form 1099-S showing zero
  > The Form 1099-S is correct, because the warehouse was transferred for value. The return must account for it.
- [o] Report the exchange on Form 8824 so the proceeds tie to the return
  > Every like-kind exchange is reported on Form 8824, which shows the warehouse given up, the gain deferred, and the replacement building's basis.

Completeness is tested from the documents: every Form 1099-S, 1099-B, and 1099-DA must tie to a line, even when the gain turns out to be deferred or excluded. A deferred like-kind exchange is reported on Form 8824, which computes the realized gain, the recognized gain (zero here, with no boot), and the replacement building's basis, and carries any recognized gain to Form 4797. Adding the exchange resolves the message and puts the replacement building on the depreciation schedule at its carryover basis.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00775">

In 2026, Kodiak Corp. sold equipment to an unrelated buyer for \$200,000: \$40,000 at closing and a \$160,000 note payable \$40,000 a year from 2027 through 2030, with adequate stated interest. The equipment cost \$150,000, Kodiak had claimed \$100,000 of depreciation on it, and Kodiak paid \$10,000 of selling expenses. What gain should Kodiak report for 2026?

- \$8,000
  > This is the installment gain on the down payment alone. The \$100,000 of recapture is recognized in the year of sale, whatever the payment schedule.
- \$28,000
  > This applies the gross profit percentage before recapture, 70%, to the down payment and defers the recapture. Recapture is recognized up front and comes out of the gross profit.
- \$100,000
  > This reports the recapture but not the installment gain on the \$40,000 received at closing.
- [o] \$108,000
  > The \$100,000 of recapture is recognized in 2026, and the remaining \$40,000 of gain is 20% of the contract price, so the down payment brings \$8,000 more.

The gain is \$200,000 - (\$50,000 adjusted basis + \$10,000 of selling expenses) = \$140,000. It exceeds the \$100,000 of depreciation, so \$100,000 is §1245 recapture, recognized in full in 2026 in Form 4797, Part III, and on Form 6252, line 12. The other \$40,000 is installment gain: the gross profit percentage is \$40,000 ÷ \$200,000 = 20%, so the \$40,000 down payment brings \$8,000. Kodiak reports \$108,000 for 2026 and \$8,000 with each of the four later payments.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00776">

Jesse, who is single, paid \$80,000 in 2019 for stock issued to him directly by Sun Bear Roasters Inc., a domestic coffee roaster that raised \$500,000 in total for its stock. In 2026, the stock became worthless, and Jesse sold business land, held for four years, to an unrelated buyer at a \$12,000 gain. He had no other capital or Section 1231 transactions in 2026, no Section 1231 losses in 2021 through 2025, and no earlier capital loss carryover. What capital loss carryover should Jesse have to 2027?

- \$0
  > This applies the \$100,000 limit for a joint return, which would make the whole loss ordinary. Jesse is single, so the limit is \$50,000.
- [o] \$15,000
  > Section 1244 makes \$50,000 of the loss ordinary. The other \$30,000 is a capital loss, which the \$12,000 net §1231 gain and the \$3,000 deduction reduce to \$15,000.
- \$18,000
  > This nets the capital loss with the §1231 gain but forgets the \$3,000 of net capital loss that Jesse can deduct against ordinary income.
- \$65,000
  > This treats the whole \$80,000 loss as a capital loss. Section 1244 makes up to \$50,000 a year ordinary for a single filer.

The stock qualifies under §1244: Jesse is the original holder, the stock was issued for cash, and the corporation raised \$1,000,000 or less. Worthless stock is treated as sold on the last day of 2026, so \$50,000 of the \$80,000 loss is an ordinary loss in Form 4797, Part II, and \$30,000 is a long-term capital loss. The land's \$12,000 gain is a net §1231 gain, which becomes long-term capital gain on Schedule D. The capital items net to an \$18,000 loss; Jesse deducts \$3,000 of it against ordinary income, and \$15,000 carries to 2027.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00777">

In 2026, Pat, who is single, sold an office building on leased land, held for nine years and with \$100,000 of straight-line depreciation, to an unrelated buyer at a \$150,000 gain. Pat also sold stock held as an investment for three years at a \$30,000 loss. Pat had no other capital or Section 1231 transactions in 2026, no Section 1231 losses in 2021 through 2025, and no capital loss carryover. What amount of Pat's gain is taxed at a maximum rate of 25%?

- \$20,000
  > This is the gain taxed at 0%, 15%, or 20% after the stock loss. The 25% layer is the part of the building's gain that reflects depreciation.
- \$50,000
  > This is the part of the building's gain above its depreciation, which is taxed at the lower rates, before the stock loss.
- \$70,000
  > This subtracts the stock loss from the 25% gain. A long-term capital loss from the current year offsets the gain taxed at the lower rates first.
- [o] \$100,000
  > The building's gain reflects \$100,000 of depreciation, and the current year's long-term capital loss reduces the gain taxed at the lower rates, not this layer.

The building's \$150,000 gain is a net §1231 gain, so it is long-term capital gain, and the part that reflects depreciation, the lesser of the gain or the \$100,000 of depreciation, is unrecaptured §1250 gain. Pat's \$30,000 long-term capital loss reduces the net capital gain to \$120,000. A long-term capital loss from the current year is netted against the gain taxed at 0%, 15%, or 20%, so \$100,000 remains taxed at up to 25% and \$20,000 at the lower rates.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00778">

In 2026, a storm damaged a machine used in Skyler's sole proprietorship (adjusted basis \$30,000, FMV \$45,000 before and \$20,000 after), and the insurer paid \$4,000. Skyler also sold business land to an unrelated buyer at a \$50,000 gain. Both assets were held more than one year, and Skyler had no other casualty or Section 1231 transactions in 2026 and no Section 1231 losses in 2021 through 2025. What ordinary loss and what net Section 1231 gain should Skyler report, respectively?

- \$0; \$29,000
  > This measures the loss correctly but puts it in the main §1231 netting. Casualty gains and losses are netted among themselves first, and a net casualty loss is ordinary.
- [o] \$21,000; \$50,000
  > The loss is the \$25,000 decline in value less \$4,000 of insurance, and as a net casualty loss it is ordinary, leaving the land gain as the net §1231 gain.
- \$25,000; \$50,000
  > This leaves out the insurance. A casualty loss is reduced by any reimbursement received.
- \$26,000; \$50,000
  > This measures the loss from basis, as for destroyed property. For property that is only damaged, the decline in value is used when it is less than basis.

The machine was only damaged, so its loss is the lesser of the \$25,000 decline in FMV or the \$30,000 adjusted basis, less the \$4,000 of insurance, or \$21,000, reported on Form 4684, Section B. Casualty gains and losses are netted among themselves first, and with no casualty gains, the \$21,000 net casualty loss is ordinary and goes to Form 4797, Part II. The land's \$50,000 gain is the only §1231 item, so the net §1231 gain is \$50,000, long-term capital gain with no lookback.

</MultipleChoice>
