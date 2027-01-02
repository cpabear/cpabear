---
uid: tcp-tax-planning-for-s-corporations
description: "S corporation planning: the built-in gains tax, ending the election, and distributions. Free TCP chapter with practice questions."
---

# Tax Planning for S Corporations

<Picture name="old-shell-new-coat" />

S corporation planning is about keeping the benefits of pass-through treatment while working inside the rules that come with it. Most of the traps come from a corporation's C corporation past: the built-in gains tax on appreciation from before the election, and accumulated earnings and profits that can turn distributions into dividends or even end the election. The TCP blueprint asks you to project the built-in gains tax on a proposed sale, identify what happens when an election terminates, work out the tax result of contributions, distributions, and loans between the corporation and its shareholders, and evaluate the election to distribute accumulated earnings and profits before the accumulated adjustments account. This chapter builds on [S Corporations](../entity-tax-compliance/s-corporations.md) and takes those topics in turn, adding the one planning question every owner-employee faces: how much salary to take.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) did not change the S corporation rules. It did make the 20% qualified business income deduction permanent for tax years beginning after December 31, 2025, which keeps the S election attractive for profitable businesses whose owners would otherwise face two levels of tax in a C corporation.

---

## Built-In Gains Tax Planning {/* #built-in-gains-tax-planning */}

### How the Tax Works {/* #how-the-tax-works */}

<Picture name="empty-lot" />

A C corporation that elects S status could otherwise sell its appreciated assets after the election and escape the corporate-level tax. The **built-in gains (BIG) tax** of §1374 prevents that. It taxes built-in gain that the corporation recognizes during the **recognition period**, the **5 years** beginning on the first day of its first S year. The total subject to tax is capped at the **net unrealized built-in gain (NUBIG)**: the excess of the FMV of all the corporation's assets over their total basis on that first day. Because NUBIG nets every asset, an asset worth less than its basis on that day reduces it. A corporation that has been an S corporation since its first day has no C corporation gain to tax, unless it took over assets from a C corporation in a tax-free transaction; those assets have a 5-year period of their own, which starts on the day it received them.

| Element | Rule |
|---|---|
| **Built-in gain** | Gain on an asset, up to the asset's built-in gain on the conversion date; appreciation after conversion is not built-in gain |
| **Rate** | The highest corporate rate, **21%** |
| **Annual limit** | Net recognized built-in gain for the year, but not more than the corporation's taxable income computed as if it were a C corporation (an excess carries to later years in the period) |
| **Overall limit** | Total recognized built-in gain over the period cannot exceed NUBIG |
| **Offsets** | NOL and capital loss carryforwards from C corporation years reduce the gain taxed, and C year business credit carryforwards reduce the tax |
| **Pass-through** | The gain still passes through to the shareholders, reduced by the BIG tax, which passes through as a loss |

> **Example:** Bear Co. converted from a C corporation to an S corporation on January 1, 2023. That day it held:
>
> | Asset | FMV | Basis | Built-in gain |
> |---|---|---|---|
> | Land | \$400,000 | \$250,000 | \$150,000 |
> | Equipment | \$180,000 | \$120,000 | \$60,000 |
> | Inventory | \$70,000 | \$50,000 | \$20,000 |
> | **NUBIG** | | | **\$230,000** |
>
> On June 15, 2026, within the recognition period (2023 through 2027), Bear Co. sells the land for \$450,000, a \$200,000 gain with no change in basis since conversion. The recognized built-in gain is the lesser of the \$200,000 gain or the land's \$150,000 built-in gain: **\$150,000**. Assuming taxable income does not limit it, the BIG tax is 21% × \$150,000 = **\$31,500**. The other \$50,000 is post-conversion appreciation and is not subject to the tax. The shareholders report the full \$200,000 gain and a \$31,500 loss for the BIG tax.

```drawing
id: FIG-TCP-00113
# Bear's extra tax stops at the gain from its C years
text: The $450,000 that Bear Co. gets for its land in 2026. The first $250,000 is basis. The next $150,000 is gain that was there when Bear became an S corporation, and it bears $31,500 of built-in gains tax. The last $50,000 came afterward and bears none.
stack max=450000 Bear sells its land for $450,000
- gray 250000 $250,000 ;; Basis
- green 150000 $150,000 ;; Built in: $31,500 of tax
- (hatch) 50000 $50,000 ;; Grew later
```

So the amount taxed in any year is the smallest of three numbers: the year's net recognized built-in gain, the year's taxable income, and the part of NUBIG that earlier years have not used.

> **Example:** Koala Inc. became an S corporation on January 1, 2027, with NUBIG of \$250,000. That day its land had a basis of \$100,000 and a value of \$340,000. In 2029 it sells the land for \$400,000, a \$300,000 gain, and loses \$150,000 on the rest of its business, so its taxable income figured as if it were a C corporation is \$150,000.
>
> | Number to compare | Amount |
> |---|---:|
> | Recognized built-in gain on the land | \$240,000 |
> | Taxable income for 2029 | **\$150,000** |
> | NUBIG not used yet | \$250,000 |
>
> The tax for 2029 is 21% × \$150,000 = **\$31,500**. The other \$90,000 of built-in gain is not forgiven. It counts as recognized built-in gain in 2030, and it keeps moving forward while the recognition period lasts.

<MultipleChoice id="MCQ-TCP-00572">

Bear Co. converted from a C corporation to an S corporation on January 1, 2024, with net unrealized built-in gain of \$200,000, of which it recognized \$50,000 in 2025, and no carryforwards. In 2026, it sells land held at conversion (basis \$200,000, FMV at conversion \$320,000) for \$350,000 and, at a \$20,000 loss, a machine bought in 2025. Its 2026 taxable income, computed as if it were a C corporation, is \$400,000. What is Bear's built-in gains tax for 2026?

- \$6,300
  > This taxes the land's \$30,000 of appreciation after conversion. That part of the gain is outside the tax; only the \$120,000 of built-in gain at conversion is taxed.
- \$14,700
  > This subtracts the \$50,000 recognized in 2025 from the land's own built-in gain. Earlier recognized gain counts against the NUBIG ceiling, which still has \$150,000 left, not against each asset's built-in gain.
- \$21,000
  > This nets the \$20,000 loss on the machine against the built-in gain. The machine was bought after conversion, so its loss is not a recognized built-in loss.
- [o] \$25,200
  > The land's recognized built-in gain is the lesser of its \$150,000 gain or its \$120,000 built-in gain at conversion, which fits within the \$150,000 of NUBIG left and the \$400,000 taxable income limit.

The sale falls within the recognition period (2024 through 2028). The land's recognized built-in gain is the lesser of the \$150,000 gain on the sale or the \$120,000 by which its FMV exceeded its basis at conversion. Only assets held at conversion produce recognized built-in gain or loss, so the loss on the machine bought in 2025 does not reduce it. The overall ceiling is NUBIG of \$200,000 less the \$50,000 recognized in 2025, or \$150,000, and taxable income of \$400,000 does not limit it either. The tax is 21% × \$120,000 = \$25,200, and only \$30,000 of NUBIG remains for later years of the period.

</MultipleChoice>

### Minimizing the Tax {/* #minimizing-the-tax */}

| Strategy | Description |
|---|---|
| **Wait out the recognition period** | Gain recognized after the 5 years end is not subject to the tax |
| **Use C corporation carryforwards** | NOLs and capital losses from C years offset recognized built-in gain; they cannot pass through to the shareholders, so this is often their only use |
| **Sell assets with little built-in gain first** | Sell post-conversion purchases or low-gain assets during the period, and hold high-gain assets until it ends |
| **Track the NUBIG ceiling** | Once cumulative recognized built-in gain reaches NUBIG, no more BIG tax applies |
| **Keep records from the conversion date** | An appraisal at conversion supports the claim that later gain is post-conversion appreciation |

Waiting saves the corporation's tax, but not the shareholders' own.

> **Example:** Koala Inc.'s land has a \$100,000 basis and \$240,000 of built-in gain from January 1, 2027, its first day as an S corporation. Its sole shareholder, Opal, pays tax on the gain at 20%. Compare a sale for \$400,000 in 2029 with a sale for the same price on January 1, 2032, the day after the recognition period ends. Taxable income is no limit in either year.
>
> | | Sold in 2029 | Sold in 2032 |
> |---|---:|---:|
> | Koala's tax, at 21% of \$240,000 | \$50,400 | \$0 |
> | Gain taxed to Opal | \$249,600 | \$300,000 |
> | Opal's tax, at 20% | \$49,920 | \$60,000 |
> | **Both taxes** | **\$100,320** | **\$60,000** |
>
> Waiting saves **\$40,320**, if the price holds. The saving is less than the \$50,400 because Koala's tax would have reduced the gain that passes through to Opal.

```drawing
id: FIG-TCP-01182
# Waiting takes one of the two taxes away
text: Bars to compare. Sold in 2029, the land costs $50,400 of tax at Koala Inc. and $49,920 of tax for Opal, $100,320 in all. Sold in 2032, it costs only Opal's tax of $60,000.
slide: tcp/10.5/wait
stack max=110000 Sold in 2029: $100,320 of tax
- green 50400 $50,400 ;; Koala Inc.
- gray 49920 $49,920 ;; Opal
stack max=110000 Sold in 2032: $60,000 of tax
- gray 60000 $60,000 ;; Opal
```

Installment sales do not escape the tax. If the sale happens during the recognition period, gain from payments received after the period ends is still built-in gain. Giving the property to a shareholder does not escape it either, because the corporation recognizes gain on a distribution of appreciated property as if it had sold it.

The value on the first S day decides how much of a gain is built in, and the corporation has to prove it. Without proof, the whole gain is treated as built in. [*Ringgold Telephone Co. v. Commissioner*](https://cetient.com/case/4338108/ringgold-tel-co-v-commr), a 2010 Tax Court case, shows how far apart two values can be. Ringgold, a Georgia telephone company, became an S corporation on January 1, 2000, and that November it sold its quarter of a cellphone partnership for \$5,220,043. Its return put the partnership interest's value on January 1 at \$2,600,000. The IRS said \$5,243,602, close to the sale price. The court settled on \$3,727,142, after weighing two appraisal methods and the later sale equally.

> **Example:** Bear Co. converted with NUBIG of \$500,000 and a \$200,000 NOL carryforward from its C years. In its second S year, it recognizes \$300,000 of built-in gain. The NOL offsets \$200,000, so the BIG tax is 21% × \$100,000 = **\$21,000**. The remaining NUBIG ceiling is \$500,000 - \$300,000 = **\$200,000**.

:::tip[Exam Tip]

The built-in gain on any one sale is limited to that asset's built-in gain at conversion, and total built-in gain over the 5 years is limited to NUBIG. A question that gives you the sale price, the conversion-date values, and the earlier sales is testing both limits.

:::

<MultipleChoice id="MCQ-TCP-00573">

Kodiak Corp., a calendar-year C corporation, elected S corporation status effective January 1, 2024. On that date, it had a \$40,000 net operating loss carryforward from its C corporation years and held these assets:

| Asset | FMV | Adjusted basis |
|---|---:|---:|
| Land | \$230,000 | \$100,000 |
| Equipment | 50,000 | 80,000 |
| Cash | 60,000 | 60,000 |

Kodiak recognized no built-in gain or loss in 2024, 2025, or 2026. In March 2027, it sells the land for \$260,000. Its 2027 taxable income, computed as if it were a C corporation, is \$250,000. What is Kodiak's built-in gains tax for 2027?

- [o] \$12,600
  > NUBIG is \$340,000 - \$240,000 = \$100,000, which caps the land's \$130,000 of built-in gain. The NOL carryforward reduces the \$100,000 to \$60,000, and 21% × \$60,000 = \$12,600.
- \$18,900
  > This taxes the land's full \$130,000 built-in gain, less the NOL. The equipment's \$30,000 built-in loss reduces NUBIG to \$100,000, and total recognized built-in gain cannot exceed NUBIG.
- \$21,000
  > This leaves out the NOL carryforward. A net operating loss from C corporation years reduces the net recognized built-in gain that is taxed.
- \$25,200
  > This treats the whole \$160,000 gain on the land as built-in gain and subtracts the \$40,000 NOL: 21% × \$120,000. The \$30,000 of appreciation after January 1, 2024, is not built-in gain, and the total taxed cannot exceed NUBIG in any case.

The sale falls within the recognition period, which runs from January 1, 2024, through December 31, 2028. Three limits apply in turn. The land's recognized built-in gain is the lesser of its \$160,000 gain or its \$130,000 built-in gain at conversion. Net recognized built-in gain cannot exceed NUBIG of \$100,000, because the equipment's built-in loss offsets part of the land's built-in gain; the \$250,000 of taxable income does not limit it further. Finally, the \$40,000 C year NOL reduces the gain taxed: (\$100,000 - \$40,000) × 21% = \$12,600. The shareholders report the full \$160,000 gain and a \$12,600 loss for the tax.

```drawing
id: FIG-TCP-00810
# Old losses cut the gain that Kodiak is taxed on
text: A running total: Land's built-in gain, $130,000; equipment's built-in loss, minus $30,000; NOL from the C years, minus $40,000; taxed at 21%, $60,000.
bridge h=360 $
- (start) Land's // built-in gain | 130000
- Equipment's // built-in loss | -30000
- NOL from the // C years | -40000
- (total) Taxed // at 21% | 60000
[phone]
table | Amount
- Land's built-in gain | $130,000
- Equipment's built-in loss | (30,000)
- NOL from the C years | (40,000)
- (total) Taxed at 21% | $60,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00574">

Bear Co. converted from a C corporation to an S corporation on January 1, 2022, so its recognition period runs through December 31, 2026. On December 1, 2026, it sells land held at conversion (basis \$100,000, FMV at conversion \$400,000) to an unrelated buyer for \$400,000: \$100,000 at closing and \$300,000, plus adequate interest, in 2027. It uses the installment method and has no carryforwards, and neither its NUBIG nor its taxable income limits the tax. What is Bear's built-in gains tax for 2027?

- \$0
  > This assumes gain received after the recognition period escapes the tax. When the sale takes place within the period, installment gain reported in later years is still built-in gain.
- \$15,750
  > This treats 25% of each payment (basis ÷ price) as gain. The gross profit percentage is \$300,000 ÷ \$400,000 = 75%, so 75% of each payment is gain.
- \$42,000
  > This subtracts the land's whole \$100,000 basis from the 2027 payment. Under the installment method, basis is recovered in proportion to each payment through the gross profit percentage.
- [o] \$47,250
  > The 2027 payment brings in 75% × \$300,000 = \$225,000 of gain, all of it built-in gain from a sale within the period, and 21% × \$225,000 = \$47,250.

The land's gain is \$400,000 - \$100,000 = \$300,000, all of it built-in gain at conversion, and the gross profit percentage is 75%. Bear reports 75% × \$100,000 = \$75,000 of gain in 2026 and 75% × \$300,000 = \$225,000 in 2027. Because the sale happened during the recognition period, gain from the payment received after the period ends is still built-in gain, so the 2027 tax is 21% × \$225,000 = \$47,250 (and the 2026 tax was \$15,750). An installment sale spreads the tax over two years but does not avoid it; only waiting until 2027 to sell would have.

```drawing
id: FIG-TCP-00811
# The date of the sale counts, not the date of the payment
text: A timeline. A period: Recognition period. January 1, 2022: Becomes an S corporation. December 1, 2026: Land sold, $75,000 of gain. 2027: $225,000 of gain, still taxed.
timeline 2022..2028
- span green 2022..2027 Recognition period
- 2022 w=420 January 1, 2022 ;; Becomes an S corporation
- 2026.92 w=420 __December 1, 2026__ ;; Land sold, $75,000 of gain
- 2027.6 ^ w=420 2027 ;; $225,000 of gain, still taxed
```

</MultipleChoice>

### Built-In Losses and Cash-Method Items {/* #built-in-losses-and-cash-method-items */}

<Picture name="seesaw" />

The tax falls on **net** recognized built-in gain, so built-in losses work in the corporation's favor. A **recognized built-in loss** is a loss recognized during the recognition period on an asset the corporation held on the first day of its first S year, but only up to the amount by which the asset's basis exceeded its FMV on that day. The corporation must be able to prove both facts, one more reason to have an appraisal at conversion. Recognized built-in losses offset recognized built-in gains of the same year, so selling a built-in loss asset in the same year as a built-in gain asset lowers the tax. A loss on an asset bought after conversion, or the part of a loss that arose after conversion, offsets nothing.

<Picture name="invoice-from-last-year" />

The same rule reaches income and deductions that belong to C years but are reported in S years (§1374(d)(5)). The common case is a corporation that used the cash method. Its receivables on the conversion date have a zero basis, so collecting them during the recognition period produces recognized built-in gain, and paying expenses it had already incurred produces recognized built-in loss. Both items also count in figuring NUBIG.

> **Example:** Kodiak Corp., a cash-method consulting firm, became an S corporation on January 1, 2026, with NUBIG of \$300,000. That day it had \$90,000 of uncollected receivables and owed \$25,000 of expenses it had incurred in 2025. In 2026, it collects the receivables, pays the expenses, and sells land it held at conversion (basis \$100,000, FMV then \$70,000) for \$60,000.
>
> 1. **Receivables collected:** a built-in gain of \$90,000
> 2. **Expenses paid:** a built-in loss of \$25,000
> 3. **Land sold:** the loss is \$40,000, but it counts only up to the land's \$30,000 built-in loss
> 4. **Net recognized built-in gain:** \$90,000 - \$25,000 - \$30,000 = **\$35,000**
> 5. **BIG tax, if taxable income does not limit it:** 21% × \$35,000 = **\$7,350**

<MultipleChoice id="MCQ-TCP-00575">

Polar Inc. converted from a C corporation to an S corporation on January 1, 2024, with net unrealized built-in gain of \$250,000, and it recognized no built-in gain or loss in 2024 or 2025. In 2026, it sells two parcels of land that it held at conversion:

| Parcel | FMV at conversion | Adjusted basis | Sale price |
|---|---:|---:|---:|
| Land A | \$300,000 | \$180,000 | \$340,000 |
| Land B | 90,000 | 150,000 | 70,000 |

Polar's 2026 taxable income, computed as if it were a C corporation, is \$400,000, and it has no carryforwards from its C corporation years. What is Polar's built-in gains tax for 2026?

- \$8,400
  > This nets Land B's whole \$80,000 loss against the built-in gain. Only the \$60,000 by which Land B's basis exceeded its FMV at conversion is a recognized built-in loss; the other \$20,000 arose after conversion.
- [o] \$12,600
  > Land A's recognized built-in gain is its \$120,000 built-in gain at conversion, and Land B's recognized built-in loss is its \$60,000 built-in loss, so 21% × \$60,000 of net gain is taxed.
- \$16,800
  > This nets the whole results of the two sales, \$160,000 - \$80,000. Each is limited to its built-in amount at conversion: \$120,000 of gain and \$60,000 of loss.
- \$25,200
  > This taxes Land A's \$120,000 built-in gain and ignores Land B. A recognized built-in loss from the same year reduces the net recognized built-in gain that is taxed.

Both sales fall within the recognition period (2024 through 2028). Land A's \$160,000 gain is built-in gain only up to its \$120,000 excess of FMV over basis at conversion (\$300,000 - \$180,000). Land B's \$80,000 loss is a recognized built-in loss only up to its \$60,000 excess of basis over FMV at conversion (\$150,000 - \$90,000). Net recognized built-in gain is \$120,000 - \$60,000 = \$60,000, within both the \$250,000 of NUBIG and the \$400,000 of taxable income, so the tax is 21% × \$60,000 = \$12,600. Selling Land B in the same year as Land A cut the tax by \$12,600.

```drawing
id: FIG-TCP-00812
# Only what was built in at conversion counts
text: A table. Gain or loss on the sale, Land A: $160,000; Land B: ($80,000). Built in at conversion, Land A: 120,000; Land B: (60,000). Counts: the smaller, Land A: $120,000; Land B: ($60,000). The tax is 21% of the net $60,000.
table | Land A | Land B
- Gain or loss on the sale | $160,000 | ($80,000)
- Built in at conversion | 120,000 | (60,000)
- (total) Counts: the smaller | __$120,000__ | __($60,000)__
small The tax is 21% of the net $60,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00576">

Grizzly Inc., a cash-method engineering firm, converted from a C corporation to an S corporation on January 1, 2026, with net unrealized built-in gain of \$150,000 and no carryforwards. In 2026, it collects \$120,000 of receivables for 2025 work and \$200,000 for 2026 work, pays \$30,000 of rent it owed for 2025, and disposes of no other assets held at conversion. Its 2026 taxable income, computed as if it were a C corporation, is \$250,000. What is Grizzly's built-in gains tax for 2026?

- [o] \$18,900
  > The receivables collected are \$120,000 of recognized built-in gain, and the 2025 rent paid is a \$30,000 recognized built-in loss, so 21% × \$90,000 is taxed.
- \$25,200
  > This leaves out the rent. A deduction that belongs to a C year but is allowed during the recognition period is a recognized built-in loss, which reduces the gain taxed.
- \$31,500
  > This taxes the whole \$150,000 of NUBIG in the first S year. NUBIG is only the ceiling on built-in gain over the recognition period; the tax applies as built-in gain is recognized.
- \$52,500
  > This taxes all of Grizzly's taxable income at 21%, as if it were still a C corporation. The \$200,000 earned for work done in 2026 is not built-in gain and bears no corporate-level tax.

A cash-method corporation has not yet taxed its receivables when it converts, so collecting them during the recognition period produces recognized built-in gain, here \$120,000. The rent owed for 2025 is deductible only when paid in 2026, and that deduction is a recognized built-in loss of \$30,000. Net recognized built-in gain is \$90,000, within the \$150,000 of NUBIG and the \$250,000 of taxable income, so the tax is 21% × \$90,000 = \$18,900. The fees for 2026 work are ordinary S corporation income that passes through to the shareholders, and \$60,000 of NUBIG remains for the rest of the recognition period.

</MultipleChoice>

---

## Terminating the S Election {/* #terminating-the-s-election */}

### How an Election Ends {/* #how-an-election-ends */}

| Event | When the termination takes effect |
|---|---|
| **Voluntary revocation**, with the consent of shareholders owning more than 50% of the shares | The first day of the tax year if made by the 15th day of the 3rd month; otherwise the first day of the next tax year; or a later date the revocation specifies |
| **Ceasing to qualify**, such as a 101st shareholder, an ineligible shareholder, or a second class of stock | The day the disqualifying event occurs |
| **Excess passive investment income**: passive investment income above 25% of gross receipts for 3 consecutive years while the corporation has accumulated E&P at the end of each year | The first day of the fourth year |

The passive income rule applies only to a corporation with **accumulated E&P** from C years. Before it ends the election, it costs money: in each year passive investment income exceeds 25% of gross receipts, the corporation pays a 21% tax on its excess net passive income (§1375).

<MultipleChoice id="MCQ-TCP-00577">

On March 10, 2027, Grizzly Inc., a calendar-year S corporation with 1,000 shares outstanding, files a revocation of its S election that specifies no effective date. Alex (400 shares) and Dana (200 shares) consent to it, but Sam (400 shares) does not. On what date, if any, does Grizzly's S election terminate?

- [o] January 1, 2027
  > Shareholders owning more than 50% of the shares (Alex and Dana, 60%) consented, and a revocation made by the 15th day of the third month of the tax year (March 15) takes effect on the first day of that year.
- March 10, 2027
  > This treats the revocation like an event that disqualifies the corporation, such as a transfer to an ineligible shareholder, which ends the election the day it occurs. A revocation with no specified date takes effect at the start of a tax year.
- January 1, 2028
  > A revocation takes effect at the start of the next tax year only when it is made after the 15th day of the third month. Grizzly revoked before March 15.
- None, because Sam did not consent
  > Revoking the election needs the consent of shareholders owning more than half of the shares, not all of them. Unanimous consent is needed to make an S election, not to revoke one.

A voluntary revocation needs the consent of shareholders holding more than 50% of the outstanding shares, and Alex and Dana hold 600 of 1,000. A revocation made on or before the 15th day of the third month of the tax year takes effect on the first day of that year, unless it specifies a later date. Grizzly revoked on March 10, so its election ends on January 1, 2027, and it is a C corporation for all of 2027. Grizzly generally cannot elect S status again for 5 years without IRS consent.

```drawing
id: FIG-TCP-00813
# A revocation by March 15 reaches back to January 1
text: A timeline. January 1, 2027: The election ends. March 10: Grizzly files. March 15: Last day to reach back. A period: Counts from this January 1. A period: Counts from next January 1.
timeline 0..5
- 0 w=420 __January 1, 2027__ ;; The election ends
- 2.3 w=420 March 10 ;; Grizzly files
- 2.5 ^ w=420 March 15 ;; Last day to reach back
- span green 0..2.5 Counts from this January 1
- span gray 2.5..5 Counts from next January 1
```

</MultipleChoice>

### What Termination Means {/* #what-termination-means */}

<Picture name="split-share" />

When an election ends partway through a year, the year splits into an **S short year** and a **C short year**. Income is allocated between them per day, unless the corporation elects to close its books on the termination date. That election needs the consent of everyone who was a shareholder at any time during the S short year and everyone who is a shareholder on the first day of the C short year. If 50% or more of the stock is sold or exchanged during the year, the books must be closed and the per-day allocation is not allowed. The corporation files Form 1120-S for the S period and Form 1120 for the C period. It generally **cannot re-elect S status for 5 years** without IRS consent.

<Picture name="wrong-heir-forgiven" />

An **inadvertent termination**, such as stock passing to an ineligible trust without anyone noticing, can be forgiven under §1362(f) if the corporation and its shareholders fix the problem promptly once it is discovered and the IRS agrees the termination was inadvertent.

<MultipleChoice id="MCQ-TCP-00578">

Grizzly Inc., a calendar-year S corporation, loses its election on May 1, 2027, when a shareholder sells 5% of its stock, the only sale that year, to a nonresident alien. Its 2027 ordinary income is \$730,000, of which \$400,000 was earned before May 1. The S short year (January 1 through April 30) has 120 days, and the C short year (May 1 through December 31) has 245. The shareholders do not elect to close the books. What is Grizzly's federal income tax for its C short year?

- \$50,400
  > This taxes the income allocated to the 120-day S short year. That income passes through to the shareholders; the corporation pays tax only on the C short year's share.
- \$69,300
  > This uses the \$330,000 actually earned after April 30, which requires an election to close the books. Without it, income is allocated by days.
- [o] \$102,900
  > Without an election, the C short year gets 245/365 of the year's \$730,000, or \$490,000, which is taxed at 21%.
- \$153,300
  > This taxes the whole year's income at the corporate rate. Income allocated to the S short year passes through to the shareholders instead.

Without the shareholders' election, Grizzly allocates its 2027 income between the short years by days: \$730,000 × 120/365 = \$240,000 passes through to the shareholders on Form 1120-S, and \$730,000 × 245/365 = \$490,000 is taxed to Grizzly on Form 1120 at 21%, or \$102,900. (The C short year's income is annualized to figure the tax, which makes no difference at a flat 21% rate.) Because Grizzly earned most of its income early in the year, closing the books would have moved \$160,000 into the S short year and cut the corporate tax to \$69,300; the shareholders would decide whether that trade is worth it at their own rates.

```drawing
id: FIG-TCP-00814
# Splitting by days taxes more of an early profit
text: Bars to compare. By days: 120 and 245 of 365: $240,000 (to the shareholders) and $490,000 (taxed to Grizzly). By the books, if the shareholders had elected to: $400,000 (to the shareholders) and $330,000 (taxed to Grizzly). Grizzly's tax is $102,900 by days and $69,300 by the books.
stack max=730000 By days: 120 and 245 of 365
- gray 240000 $240,000 ;; To the shareholders
- green 490000 $490,000 ;; Taxed to Grizzly
stack max=730000 By the books, if the shareholders had elected to
- gray 400000 $400,000 ;; To the shareholders
- green 330000 $330,000 ;; Taxed to Grizzly
small Grizzly's tax is $102,900 by days and $69,300 by the books.
```

</MultipleChoice>

### Planning Around Termination {/* #planning-around-termination */}

| Strategy | Description |
|---|---|
| **Shareholder agreements** | Restrict transfers to eligible shareholders and include buy-sell provisions, so no one can terminate the election by selling to an ineligible buyer |
| **Monitor passive investment income** | If the corporation has accumulated E&P, keep passive investment income at or below 25% of gross receipts |
| **Eliminate accumulated E&P** | A corporation with no accumulated E&P can never lose its election, or pay §1375 tax, because of passive income (see the AE&P election below) |
| **Time a voluntary revocation** | Choosing the first day of a tax year avoids a split year and a short-year return |

<Picture name="coin-sprout" />

Until a corporation's accumulated E&P is gone, it helps to know what the §1375 tax costs. Passive investment income means gross receipts from royalties, most rents, dividends, interest, and annuities. Net passive income is that income less the expenses directly connected with producing it. The tax is 21% of **excess net passive income**, the share of net passive income that matches the share of passive investment income above 25% of gross receipts: net passive income × (passive investment income - 25% of gross receipts) ÷ passive investment income. Excess net passive income cannot exceed the corporation's taxable income computed as if it were a C corporation. The tax applies in every year the 25% test is failed, not only after three years, and it reduces the passive income that passes through to the shareholders.

<MultipleChoice id="MCQ-TCP-00579">

Panda Industries, an S corporation with \$50,000 of accumulated E&P from its C corporation years, has 2026 gross receipts of \$400,000, including \$160,000 of interest and dividends. Expenses directly connected with producing the interest and dividends are \$20,000. Panda's taxable income, computed as if it were a C corporation, is \$150,000. 2026 is the first year its passive investment income exceeds 25% of its gross receipts. What is Panda's excess net passive income tax for 2026?

- [o] \$11,025
  > Net passive income of \$140,000 × (\$160,000 - \$100,000) ÷ \$160,000 is \$52,500 of excess net passive income, taxed at 21%.
- \$12,600
  > This taxes the \$60,000 by which passive investment income exceeds 25% of gross receipts. The tax base is net passive income times that excess's share of passive investment income.
- \$29,400
  > This taxes all \$140,000 of net passive income. Only the part in proportion to the excess over 25% of gross receipts is taxed.
- \$33,600
  > This taxes all \$160,000 of passive investment income, before the directly connected expenses and without the excess fraction.

Twenty-five percent of gross receipts is \$100,000, so passive investment income exceeds it by \$60,000, or three-eighths of the \$160,000. Excess net passive income is three-eighths of the \$140,000 of net passive income, \$52,500, which is less than the \$150,000 of taxable income, and the tax is 21% × \$52,500 = \$11,025. The tax applies even though this is the first such year; three consecutive years would also end the election. Eliminating the \$50,000 of AE&P, for example with the §1368(e)(3) election described below, would stop both.

```drawing
id: FIG-TCP-00815
# Three-eighths of the passive income is over the limit
text: Bars to compare. Passive investment income: $160,000: $100,000 (25% of gross receipts) and $60,000 (over the limit). After expenses: $140,000: $87,500 and $52,500 (taxed at 21%).
stack max=160000 Passive investment income: $160,000
- gray 100000 $100,000 ;; 25% of gross receipts
- green 60000 $60,000 ;; Over the limit
stack max=160000 After expenses: $140,000
- gray 87500 $87,500
- green 52500 __$52,500__ ;; Taxed at 21%
```

</MultipleChoice>

#### By Days or by the Books {/* #by-days-or-by-the-books */}

When the year has to be split, the method decides who pays tax on income that came in unevenly. Income in the S short year is taxed once, to the shareholders. Income in the C short year is taxed to the corporation at 21%, and again when it is paid out as a dividend. Closing the books therefore helps most when the corporation earned most of its income before the election ended and its owners want the money, not only the business. Everyone affected has to consent, including whoever owns stock on the first day of the C short year, so the time to settle the method is while the sale of the stock is still being negotiated.

> **Example:** Panda Industries earns \$1,095,000 in 2027, of which \$900,000 comes in by July 31. Its S election ends on August 1, when a partnership buys a few of Riley's shares. The S short year has 212 days, and the C short year 153.
>
> | | By days | By closing the books |
> |---|---:|---:|
> | S short year, taxed to the shareholders | \$636,000 | \$900,000 |
> | C short year, taxed to Panda | \$459,000 | \$195,000 |
> | Panda's tax at 21% | \$96,390 | \$40,950 |
>
> Closing the books moves \$264,000 to the shareholders and saves Panda \$55,440. The shareholders, who pay tax at 30%, owe \$79,200 on it.
>
> - **If Panda would keep its profits,** closing the books costs \$79,200 - \$55,440 = **\$23,760** more.
> - **If Panda would pay them out,** the \$208,560 left after Panda's tax would be a dividend, taxed at 20%, or \$41,712. The two taxes would be \$97,152, so closing the books saves **\$17,952**.

```drawing
id: FIG-TCP-01185
# One tax or two on the $264,000
text: Bars to compare the tax on the $264,000 that closing the books moves. Taxed to the shareholders, it costs $79,200. Taxed to Panda Industries and then paid out as a dividend, it costs $55,440 and $41,712, $97,152 in all.
stack max=97152 In the S short year: $79,200
- gray 79200 $79,200 ;; Shareholders
stack max=97152 In the C short year, then paid out: $97,152
- green 55440 $55,440 ;; Panda Industries
- gray 41712 $41,712 ;; Shareholders, on the dividend
```

#### Coming Back to S Status {/* #coming-back-to-s-status */}

<Picture name="five-year-gate" />

The 5-year wait is counted in tax years, and the first one is the year in which the termination takes effect. If an election ends on January 1, 2028, the corporation is a C corporation for 2028 through 2032 and can be an S corporation again from January 1, 2033. The election for that year is due by March 15, 2033, like any other.

The IRS may consent to an earlier election. It helps if more than 50% of the stock now belongs to people who owned none when the election ended. Otherwise the IRS usually refuses, unless the corporation and its main shareholders could not reasonably have controlled the event that ended the election and had not planned it. So owners who revoke an election, or who sell a share to an ineligible buyer on purpose, should expect to wait the full time.

A corporation that returns brings its C years with it. Earnings and profits from those years can make distributions taxable again and bring back the tax on passive income, and a new 5-year recognition period starts for the built-in gains tax.

### What Counts in the Passive Income Test {/* #what-counts-in-the-passive-income-test */}

<Picture name="hands-on-landlord" />

A corporation that still has AE&P can manage the 25% test from both sides, and two definitions decide how much room it has.

First, not all rent is passive. Rents are left out of passive investment income if the corporation earns them in an active trade or business of renting property, which the regulations test by asking whether it provides **significant services** or incurs **substantial costs** in the rental business (Reg. §1.1362-2(c)(5)(ii)(B)). A corporation whose employees deliver, maintain, and repair the equipment it rents out earns active rents; a corporation that net-leases a building to a tenant who runs and maintains it earns passive rents. Active rents still count in gross receipts, so they help twice: they stay out of the numerator and in the denominator.

<Picture name="shares" />

Second, selling capital assets does little to raise gross receipts. Gross receipts from sales of capital assets other than stock and securities count only to the extent of capital gain net income, and receipts from sales of stock or securities count only to the extent of the gains. A corporation cannot dilute its passive income by selling investment land for a large price; only the gain counts. The 25% test also uses gross amounts: the expenses of producing passive income matter only when the §1375 tax is figured on net passive income.

> **Example:** Kodiak Corp., an S corporation with AE&P, has \$300,000 of rents from an equipment rental business run by its own staff, \$90,000 of interest, and a \$40,000 gain on investment land it sold for \$500,000. Gross receipts are \$300,000 + \$90,000 + \$40,000 = \$430,000, and 25% of that is \$107,500. Passive investment income is the \$90,000 of interest, so Kodiak passes the test. If the rents were passive, passive investment income would be \$390,000, far above the limit.

```drawing
id: FIG-TCP-00114
# Kodiak's passive income has to stay under $107,500
text: Kodiak Corp.'s $430,000 of gross receipts, against the limit of 25%, or $107,500. Because its own staff runs the rental business, only the $90,000 of interest is passive, which is below the limit. If the $300,000 of rents were passive too, passive income would be $390,000, far above it.
stack max=430000 Its own staff runs the rentals
- green 90000 $90,000 ;; Passive
- gray 340000 $340,000 ;; Rents and a gain on land
stack max=430000 If the rents were passive
- green 390000 $390,000 ;; Passive
- gray 40000 $40,000 ;; Gain
```

<MultipleChoice id="MCQ-TCP-00580">

Panda Industries, an S corporation, has accumulated E&P from its years as a C corporation. Its 2026 gross receipts are:

| Source | Amount |
|---|---:|
| Rent from a warehouse net-leased to a tenant who handles all operations, maintenance, and repairs | \$100,000 |
| Rent from construction equipment that Panda's employees deliver, maintain, and repair | 240,000 |
| Interest | 30,000 |
| Dividends | 30,000 |

Panda's expenses directly connected with the warehouse rent are \$40,000. By what amount, if any, does Panda's passive investment income for 2026 exceed 25% of its gross receipts?

- \$0
  > This treats both kinds of rent as active. The warehouse rent comes from a net lease with no significant services or substantial costs, so it is passive investment income.
- \$20,000
  > This subtracts the \$40,000 of warehouse expenses. The 25% test compares gross passive investment income with gross receipts; directly connected expenses matter only for the §1375 tax base.
- [o] \$60,000
  > Passive investment income is the \$100,000 of net-lease rent plus \$60,000 of interest and dividends, or \$160,000, which exceeds 25% of the \$400,000 of gross receipts by \$60,000.
- \$120,000
  > This removes the equipment rents from gross receipts as well as from passive investment income. Active rents are not passive investment income, but they still count as gross receipts.

Panda's gross receipts are \$400,000, and 25% of that is \$100,000. The equipment rents come from an active rental business, because Panda's employees provide significant services, so they are not passive investment income, though they stay in gross receipts. The warehouse rent, the interest, and the dividends are passive: \$160,000, or \$60,000 over the limit. Panda is subject to the §1375 tax for 2026, and if this continues for three consecutive years while it has AE&P, its election will end.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00581">

In 2026, Grizzly Inc., an S corporation with accumulated E&P from its C corporation years, has \$260,000 of gross receipts from selling its products and \$100,000 of interest and dividends. In December, it sells investment land, a capital asset with a basis of \$380,000, for \$400,000. It has no other capital gains or losses. By what amount, if any, does Grizzly's passive investment income for 2026 exceed 25% of its gross receipts?

- \$0
  > This counts the land's whole \$400,000 sale price in gross receipts. Gross receipts from sales of capital assets other than stock and securities count only to the extent of capital gain net income.
- [o] \$5,000
  > Gross receipts include only the \$20,000 gain on the land, for a total of \$380,000. Twenty-five percent of that is \$95,000, and the \$100,000 of interest and dividends exceeds it by \$5,000.
- \$10,000
  > This leaves the land sale out of gross receipts entirely. The \$20,000 of capital gain net income from the sale is part of gross receipts.
- \$25,000
  > This adds the \$20,000 gain to passive investment income. Passive investment income is royalties, rents, dividends, interest, and annuities; a gain on land is not one of them.

Gross receipts are the \$260,000 of sales, the \$100,000 of interest and dividends, and the \$20,000 of capital gain net income from the land (\$400,000 - \$380,000), not its \$400,000 price: \$380,000 in all. Twenty-five percent of \$380,000 is \$95,000, so passive investment income of \$100,000 exceeds it by \$5,000. The sale helped only by the amount of its gain, and Grizzly still fails the test for 2026.

```drawing
id: FIG-TCP-00816
# Only the land's gain joins the receipts
text: Bars to compare. The land, sold for $400,000: $380,000 (basis: left out) and $20,000 (gain). Gross receipts: $380,000: $260,000 (products), $100,000 (interest and dividends) and $20,000 (gain). 25% of $380,000 is $95,000. Interest and dividends are $5,000 more.
stack max=400000 The land, sold for $400,000
- (hatch) 380000 $380,000 ;; Basis: left out
- green 20000 $20,000 ;; Gain
stack max=400000 Gross receipts: $380,000
- gray 260000 $260,000 ;; Products
- dark 100000 $100,000 ;; Interest // and dividends
- green 20000 $20,000 ;; Gain
small 25% of $380,000 is $95,000. Interest and dividends are $5,000 more.
```

</MultipleChoice>

---

## Shareholder Transactions {/* #shareholder-transactions */}

### Contributing Property {/* #contributing-property */}

A contribution of property to an S corporation follows §351, exactly as for a C corporation: no gain or loss if the contributing shareholders have 80% control, except to the extent of boot or liabilities in excess of basis.

| Property | Planning point |
|---|---|
| **Appreciated property** | The gain is deferred, and the corporation takes a carryover basis; when it sells, the gain passes through to **all** shareholders by ownership |
| **Property worth less than its basis** | No loss is recognized; selling it to an unrelated buyer first lets the shareholder deduct the loss |
| **Mortgaged property** | The liability reduces stock basis, and gain results if liabilities exceed the basis of the property contributed |

The first row is the important difference from a partnership. A partnership allocates built-in gain on contributed property back to the contributing partner under §704(c). An S corporation has no such rule: every item passes through in proportion to stock ownership. If one shareholder contributes appreciated property and the corporation sells it, all shareholders share the gain, so the owners should account for the built-in gain when they set the number of shares issued, or use a sale instead of a contribution.

> **Example:** Riley and Jordan form Koala Corp., an S corporation, and each takes half of the stock. Riley contributes land (FMV \$90,000, basis \$30,000), and Jordan contributes \$90,000 of cash. Koala soon sells the land for \$90,000.
>
> - **Koala's gain:** \$90,000 - \$30,000 = **\$60,000**, all of which built up while Riley owned the land
> - **Jordan's share of it:** **\$30,000**, although the land has not gained a dollar since Jordan became an owner
> - **In a partnership instead:** the whole \$60,000 would go to Riley
>
> If Riley sells the land to Koala instead of contributing it, Riley alone is taxed on the \$60,000, and Koala starts with a \$90,000 basis.

<MultipleChoice id="MCQ-TCP-00582">

Alex and Dana form Polar Inc., which elects S corporation status from its first day. Alex contributes land (FMV \$100,000, adjusted basis \$40,000) for 50 shares, and Dana contributes \$100,000 of cash for 50 shares. Two years later, Polar sells the land to an unrelated buyer for \$120,000. What amount of the gain on the sale does Alex report?

- \$10,000
  > This gives Alex half of only the \$20,000 of appreciation after the contribution and leaves out the \$60,000 built-in gain. The tax-free contribution deferred that gain; it did not eliminate it.
- [o] \$40,000
  > Polar's gain is \$120,000 - \$40,000 carryover basis = \$80,000, and an S corporation passes every item through by stock ownership, so Alex reports half.
- \$70,000
  > This applies the partnership rule of §704(c): the \$60,000 built-in gain to Alex plus half of the later \$20,000. S corporations have no such rule.
- \$80,000
  > This allocates the whole gain to Alex because he contributed the land. An S corporation allocates every item pro rata by shares, whoever contributed the property.

Alex and Dana together own all of Polar's stock after the transfers, so §351 applies and Polar takes Alex's \$40,000 basis in the land. On the sale, Polar's \$80,000 gain passes through by stock ownership: \$40,000 to Alex and \$40,000 to Dana. Dana reports \$30,000 of gain that arose while Alex owned the land. In a partnership, §704(c) would have given Alex \$70,000 and Dana \$10,000. To avoid that shift, the owners could have issued Alex fewer shares to reflect the tax built into the land, or Alex could have sold the land to Polar instead.

```drawing
id: FIG-TCP-00817
# An S corporation cannot send the old gain back to Alex
text: Columns. S corporation: $40,000 (Alex's gain), $40,000 (Dana's gain). Partnership: $70,000 (Alex's gain), $10,000 (Dana's gain).
columns h=360 $
- (legend) gray Alex's gain
- (legend) green Dana's gain
- S corporation | 40000 | 40000
- Partnership | 70000 | 10000
[phone]
table | Alex's gain | Dana's gain
- S corporation | $40,000 | __$40,000__
- Partnership | $70,000 | $10,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00583">

Dana and Sam form Cub Inc., which elects S corporation status from its first day. Dana contributes land (FMV \$200,000, adjusted basis \$120,000) subject to a \$50,000 mortgage, which Cub assumes, for 50 shares. Sam contributes \$150,000 of cash for the other 50 shares. Dana took out the mortgage six years ago to buy the land. What is Dana's basis in her Cub stock?

- [o] \$70,000
  > Dana's stock basis is her \$120,000 basis in the land less the \$50,000 mortgage Cub assumes. The liability does not exceed her basis, so she recognizes no gain to add back.
- \$95,000
  > This adds back Dana's half of the mortgage, as a partner would add her share of partnership debt. A shareholder gets no basis for an S corporation's debts.
- \$120,000
  > This ignores the mortgage. A liability the corporation assumes is treated like cash received and reduces the shareholder's stock basis.
- \$150,000
  > This is the land's FMV less the mortgage, Dana's equity in it. In a §351 exchange, stock basis starts from the basis of the property contributed, not its value.

Dana and Sam together own all of Cub's stock after the transfers, so §351 applies. The mortgage had a business purpose and is less than Dana's \$120,000 basis in the land, so she recognizes no gain, and her stock basis is \$120,000 - \$50,000 = \$70,000. Cub takes a carryover basis of \$120,000 in the land. In a partnership, Dana would have added her \$25,000 share of the debt back to her basis, but S corporation debt never adds to stock basis.

</MultipleChoice>

#### Contributions After Formation {/* #contributions-after-formation */}

<Picture name="joins-with-the-others" />

Section 351 is not limited to forming a corporation. It protects a later contribution too, but only if the shareholders who transfer property in the exchange, counted together, own at least 80% of the voting stock and 80% of each other class immediately afterward. A shareholder who already owns 80% or more meets the test alone, and so do shareholders who contribute property together and hold 80% between them. A minority shareholder who contributes property alone does not, even though the corporation already exists and the shareholder already owns stock. The exchange is then taxable: the shareholder recognizes gain or loss equal to the FMV of the stock received less the basis of the property, the new shares take an FMV basis, and the corporation takes an FMV basis in the property. A loss is disallowed under §267 if the shareholder owns more than 50% of the stock.

The other shareholders can bring the exchange under §351 by contributing property at the same time, but stock issued for property of relatively small value, compared with the stock a shareholder already owns, does not count when the main purpose is to qualify the exchange. In an S corporation, where every item passes through by ownership, the choice also decides who is taxed on the built-in gain: a taxable contribution taxes it to the contributing shareholder now, while a tax-free one leaves it in the corporation, to be shared by all the shareholders when the property is sold.

> **Example:** Sam owns 30 of Kodiak Corp.'s 100 shares, and Riley owns the other 70. Sam contributes land (FMV \$60,000, basis \$20,000) for 20 new shares, and Riley contributes nothing. Sam ends with 50 of 120 shares, so §351 does not apply. Sam recognizes a \$40,000 gain, his new shares take a \$60,000 basis, and Kodiak's basis in the land is \$60,000.

<MultipleChoice id="MCQ-TCP-00584">

Dana owns 40 of the 100 outstanding shares of Grizzly Inc., an S corporation, and Kim owns the other 60. In 2026, Dana contributes land she has held for investment (FMV \$90,000, adjusted basis \$50,000) to Grizzly for 30 newly issued shares. Kim transfers nothing to Grizzly. The land is not subject to a liability. What amount of gain does Dana recognize, and what is Grizzly's basis in the land, respectively?

- \$0; \$50,000
  > This applies §351 because Dana owns a majority of the stock after the transfer. Control for §351 means 80%, and Dana, the only transferor, owns 70 of 130 shares, about 54%.
- \$0; \$90,000
  > This defers Dana's gain but gives Grizzly an FMV basis. The corporation's basis is FMV only because the exchange is taxable; a tax-free exchange would give it Dana's \$50,000 basis.
- \$40,000; \$50,000
  > This taxes Dana's gain but gives Grizzly a carryover basis. When §351 does not apply, the corporation acquires the land for its stock and takes a cost basis equal to the land's \$90,000 FMV.
- [o] \$40,000; \$90,000
  > Dana alone transfers property, and she does not have 80% control afterward, so the exchange is taxable: she recognizes \$90,000 - \$50,000, and Grizzly takes an FMV basis.

Section 351 applies to a contribution after formation only if the transferors own at least 80% of the stock immediately afterward. Dana is the only transferor, and she owns 70 of 130 shares, about 54%, so the exchange is taxable. Her gain is the \$90,000 value of the 30 shares less her \$50,000 basis, or \$40,000, and her new shares take a \$90,000 basis. Grizzly takes a \$90,000 cost basis in the land. Had Kim contributed property of more than relatively small value at the same time, the two would have had 100% control, and Dana's gain would have been deferred.

</MultipleChoice>

### Distributing Property {/* #distributing-property */}

<Picture name="truck-key" />

A distribution of property is taxed as if the S corporation sold it. Gain on appreciated property is recognized and passes through to the shareholders. A loss on property worth less than its basis is never recognized, and the shareholder takes an FMV basis, so the loss disappears. [S Corporations](../entity-tax-compliance/s-corporations.md#distributions-of-noncash-property) shows how the gain and the distribution adjust stock basis. Two planning points follow. Sell loss property and distribute the cash, so the shareholders get the deduction. And within the recognition period, distributing an asset that had built-in gain at conversion triggers the BIG tax just as selling it would.

> **Example:** Koala Corp., an S corporation owned entirely by Riley, has an old truck (FMV \$12,000, adjusted basis \$30,000) that Riley would like to get out of the company. Riley's stock basis is \$50,000.

| | Koala distributes the truck | Koala sells the truck and distributes the cash |
|---|---:|---:|
| Riley receives | Truck, \$12,000 | Cash, \$12,000 |
| Loss that passes through | \$0 | \$18,000 |
| Riley's stock basis afterward | \$38,000 | \$20,000 |

Riley's stock basis falls by \$12,000 either way. Only the sale gives Riley the \$18,000 loss, and the lower stock basis is the price of having used it. The buyer must not be related to Koala or Riley, or the loss may be disallowed.

<MultipleChoice id="MCQ-TCP-00585">

Polar Inc., which has been an S corporation since it was formed, distributes land (FMV \$90,000, adjusted basis \$30,000) and equipment (FMV \$20,000, adjusted basis \$50,000) to its sole shareholder, Jordan. Jordan's stock basis before the distribution is \$100,000, and Polar has no other income, loss, or distributions for the year. What is Jordan's stock basis after the distribution?

- \$0
  > This leaves out the \$60,000 gain on the land, which passes through and increases Jordan's basis before the distribution reduces it.
- \$20,000
  > This nets the \$30,000 loss on the equipment against the land's gain. An S corporation recognizes gain on distributed appreciated property but no loss on depreciated property.
- [o] \$50,000
  > The \$60,000 gain on the land passes through and raises Jordan's basis to \$160,000, and the distribution of property worth \$110,000 then reduces it to \$50,000.
- \$80,000
  > This reduces basis by Polar's \$80,000 basis in the property. A property distribution is measured at the property's FMV, here \$110,000.

Polar is treated as selling the land for its \$90,000 FMV, so it recognizes \$60,000 of gain, which passes through to Jordan. The equipment's \$30,000 built-in loss is not recognized. Stock basis is increased for the year's income before it is reduced for distributions: \$100,000 + \$60,000 - \$110,000 = \$50,000. Jordan takes FMV bases of \$90,000 in the land and \$20,000 in the equipment, so the \$30,000 loss is gone for good. Selling the equipment and distributing the cash would have passed a \$30,000 loss through to Jordan.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00586">

Panda Industries converted from a C corporation to an S corporation on January 1, 2024, with NUBIG of \$150,000, and it has recognized no built-in gain or loss since. In 2026, it distributes two parcels of land that it held at conversion to its shareholders:

| Parcel | FMV at conversion | FMV when distributed | Adjusted basis |
|---|---:|---:|---:|
| Land A | \$130,000 | \$150,000 | \$60,000 |
| Land B | 25,000 | 30,000 | 50,000 |

Panda's 2026 taxable income, computed as if it were a C corporation, is \$300,000, and it has no carryforwards from its C corporation years. What is Panda's built-in gains tax for 2026?

- \$0
  > This treats a distribution as outside the tax because nothing is sold. A distribution of appreciated property is treated as a sale, and within the recognition period it triggers the tax.
- \$4,200
  > This taxes only Land A's \$20,000 of appreciation after conversion. That part of the gain is exempt; the \$70,000 of built-in gain at conversion is what is taxed.
- \$10,500
  > This nets the \$20,000 loss on Land B against the gain. A loss on distributed property is not recognized, so there is no recognized built-in loss to offset.
- [o] \$14,700
  > Distributing Land A recognizes \$90,000 of gain, of which \$70,000 is built-in gain at conversion. Land B's loss is not recognized, so the tax is 21% × \$70,000.

A distribution is taxed as if Panda sold the property for its FMV. Land A produces a \$90,000 gain, and its recognized built-in gain is the lesser of that gain or its \$70,000 built-in gain at conversion (\$130,000 - \$60,000). Land B is worth less than its basis, and a loss on distributed property is never recognized, so it has no recognized built-in loss to offset Land A. The \$70,000 is within both the \$150,000 of NUBIG and the \$300,000 of taxable income, so the tax is 21% × \$70,000 = \$14,700. Selling Land B and distributing the cash would have produced a recognized loss and a lower tax.

```drawing
id: FIG-TCP-00818
# Land B's loss never counts in a distribution
text: A table. Gain or loss at FMV, Land A: $90,000; Land B: ($20,000). Built in at conversion, Land A: 70,000; Land B: (25,000). Recognized built-in gain, Land A: $70,000; Land B: $0.
table | Land A | Land B
- Gain or loss at FMV | $90,000 | ($20,000)
- Built in at conversion | 70,000 | (25,000)
- (total) Recognized built-in gain | $70,000 | __$0__
[phone]
table | Land A | Land B
- Gain or loss at FMV | $90,000 | ($20,000)
- Built in | 70,000 | (25,000)
- (total) Counts | $70,000 | __$0__
```

</MultipleChoice>

### Distributions From AAA and AE&P {/* #distributions-from-aaa-and-aep */}

A corporation with accumulated E&P distributes first from the **accumulated adjustments account (AAA)**, tax-free to the extent of stock basis, then from **AE&P** as a taxable dividend, then from any remaining basis, and finally as capital gain.

<Picture name="old-chest" />

Under **§1368(e)(3)**, the corporation can elect, with the consent of every shareholder who receives a distribution that year, to distribute **AE&P first**. That seems backward, since it makes distributions taxable sooner, but it is the way to eliminate AE&P and with it the passive income tax and the termination risk. The regulations also allow a **deemed dividend** election, which treats AE&P as distributed and immediately contributed back, so the corporation can purge AE&P without paying out cash.

> **Example:** Cub Entertainment, an S corporation, has AAA of \$200,000 and AE&P of \$80,000. It distributes \$250,000 to its sole shareholder, Alex, who has ample stock basis.
>
> | Ordering | From AAA (tax-free) | From AE&P (dividend) | AE&P left |
> |---|---|---|---|
> | **Default: AAA first** | \$200,000 | \$50,000 | \$30,000 |
> | **§1368(e)(3) election: AE&P first** | \$170,000 | \$80,000 | **\$0** |
>
> The election adds \$30,000 of dividend income this year (\$7,140 at a 23.8% rate). In exchange, Cub has no AE&P left, so its passive income can no longer trigger the §1375 tax or end its election.

```drawing
id: FIG-TCP-00115
# The election clears out Cub's old earnings
text: Cub Entertainment's $250,000 distribution, in two orders. In the usual order, $200,000 comes out tax-free and $50,000 is a dividend, and $30,000 of old earnings is left. With the election, the $80,000 of old earnings comes out first as a dividend, then $170,000 tax-free, and no old earnings are left.
stack max=250000 The usual order leaves $30,000 behind
- gray 200000 $200,000 ;; Tax-free
- green 50000 $50,000 ;; Dividend
stack max=250000 The election leaves nothing
- green 80000 $80,000 ;; Dividend
- gray 170000 $170,000 ;; Tax-free
```

Part of the extra tax is only a matter of timing. The election leaves AAA behind in place of AE&P (\$30,000 of it in Cub's case), and Alex can take that out later with no tax. The rest of the case for the election is what the AE&P would cost if it stayed.

> **Example:** Koala Inc. has been an S corporation since 2027. In 2030 it has AAA of \$160,000 and AE&P of \$90,000, and it distributes \$200,000 to its sole shareholder, Opal, whose dividends are taxed at 20%. Its gross receipts are \$400,000, of which \$140,000 is passive investment income with no expenses, so \$40,000 is over the 25% limit. It expects the same receipts, and no distributions, in 2031 and 2032.
>
> | | AAA first | AE&P first |
> |---|---:|---:|
> | Opal's tax on the 2030 dividend (\$40,000 or \$90,000) | \$8,000 | \$18,000 |
> | §1375 tax, 2030 through 2032 (21% × \$40,000 a year) | \$25,200 | \$0 |
> | **Tax over the three years** | **\$33,200** | **\$18,000** |
> | AE&P still to be taxed | \$50,000 | \$0 |
> | Status on January 1, 2033 | C corporation | S corporation |
>
> The passive income tax reduces the income that passes through to Opal, which takes back a little of the difference, but the election to distribute AE&P first is clearly the better choice. AE&P is tested at the end of the year, so clearing it out during 2030 stops the tax for 2030 too.

```drawing
id: FIG-TCP-01183
# The bigger tax in 2030 is the smaller one by 2032
text: Bars to compare. If Koala Inc. keeps its old earnings, the tax over three years is $33,200: $8,000 on Opal's dividend and $25,200 of tax on passive income. If it clears them out in 2030, the tax is $18,000, all of it on Opal's dividend.
slide: tcp/10.6/three/2
stack max=33200 Keep the old earnings: $33,200
- gray 8000 $8,000 ;; Dividend
- green 25200 $25,200 ;; Tax on passive income, three years
stack max=33200 Clear them out in 2030: $18,000
- gray 18000 $18,000 ;; Dividend
```

:::tip[Exam Tip]

When an S corporation with AE&P has passive investment income near or above 25% of gross receipts, compare the tax on the extra dividend with the cost of the §1375 tax and a possible loss of the election. The election is usually worth making in that situation.

:::

<MultipleChoice id="MCQ-TCP-00587">

Polar Inc., an S corporation that was a C corporation until 2019, has one shareholder, Jordan, whose stock basis is \$400,000. At the end of 2027, before distributions, Polar's accumulated adjustments account (AAA) is \$150,000 and its accumulated earnings and profits (AE&P) are \$60,000. Polar distributes \$180,000 of cash to Jordan in 2027 and, with Jordan's consent, elects to treat its distributions as coming from AE&P first. What amount of dividend income does Jordan report for 2027?

- \$0
  > This treats the whole distribution as a tax-free return of stock basis, the rule for an S corporation with no AE&P. Polar has AE&P from its C corporation years, and the election sends the distribution through it first.
- \$30,000
  > This is the result without the election: \$150,000 from AAA first, then \$30,000 from AE&P. The election reverses that order.
- [o] \$60,000
  > With the election, the first \$60,000 comes out of AE&P as a dividend, and the remaining \$120,000 comes out of AAA, tax-free because Jordan's stock basis is ample.
- \$180,000
  > This taxes the whole distribution as a dividend, as if Polar were a C corporation. Only the part that comes from AE&P is a dividend.

The election, which needs the consent of every shareholder who receives a distribution during the year, makes distributions come from AE&P before AAA. Jordan reports \$60,000 of dividend income, and the other \$120,000 reduces AAA and his stock basis tax-free. The cost is \$30,000 more dividend income than the default order would produce. The benefit is that Polar has no AE&P left, so its passive investment income can no longer trigger the §1375 tax or end its election.

</MultipleChoice>

#### Distributions in a Loss Year {/* #distributions-in-a-loss-year */}

<Picture name="empty-cafe" />

A loss year looks like a bad year for distributions from a corporation with AE&P: if the loss reduced AAA first, more of the year's distributions would come out of AE&P as dividends. The Code prevents that. In applying the ordering rules to a year's distributions, AAA at year-end is figured **without** the year's **net negative adjustment**, the excess of the year's reductions to AAA (other than for distributions) over its increases. The distributions are measured against AAA as if the year's items netted to zero; the net loss then reduces AAA after the distributions, and it can take AAA below zero.

The rule matches the stock basis order, in which distributions reduce basis before losses, with one difference: it disregards the whole net adjustment, so when losses exceed income, the year's income does not raise AAA for the distributions either. A corporation with AE&P can therefore distribute up to its beginning AAA in a loss year without paying a dividend, as long as stock basis covers the distribution.

> **Example:** Grizzly Inc., an S corporation with AE&P of \$40,000, starts the year with AAA of \$50,000. For the year, it has \$10,000 of interest income and a \$70,000 ordinary loss, a \$60,000 net negative adjustment. It distributes \$50,000 to its sole shareholder, Kim, whose stock basis is \$120,000.
>
> 1. **Distribution:** AAA for the distribution is \$50,000, so all of it comes from AAA, tax-free
> 2. **AAA at year-end:** \$50,000 - \$50,000 - \$60,000 = **(\$60,000)**
> 3. **Kim's stock basis:** \$120,000 + \$10,000 - \$50,000 - \$70,000 = **\$10,000**
>
> Without the rule, AAA would have been negative, and \$40,000 of the distribution would have been a dividend.

<MultipleChoice id="MCQ-TCP-00588">

Panda Industries, an S corporation, has \$30,000 of accumulated E&P from its C corporation years. On January 1, 2026, its AAA is \$45,000, and its sole shareholder, Sam, has a stock basis of \$100,000. For 2026, Panda has a \$20,000 long-term capital gain and an \$80,000 ordinary loss, and in December it distributes \$60,000 of cash to Sam. Panda makes no election to change the order of distributions. What amount of the distribution is dividend income to Sam?

- \$0
  > This adds the \$20,000 gain to AAA before the distribution and holds back only the loss, as the stock basis rules do. When the year's items net to a negative adjustment, the whole net adjustment is disregarded, so AAA for the distribution is \$45,000.
- [o] \$15,000
  > AAA for the distribution is the beginning \$45,000, because the year's \$60,000 net negative adjustment is disregarded. The next \$15,000 comes from AE&P as a dividend.
- \$30,000
  > This reduces AAA by the net loss before the distribution, leaving it below zero, so all \$30,000 of AE&P comes out as a dividend. The year's net negative adjustment is applied after distributions.
- \$60,000
  > This treats the whole distribution as a dividend, as if Panda were a C corporation. Only the part that comes out of AE&P is a dividend, and the first \$45,000 comes from AAA.

The year's reductions to AAA (\$80,000) exceed its increases (\$20,000), a \$60,000 net negative adjustment, which is ignored in measuring AAA for the year's distributions. The first \$45,000 of the distribution comes from AAA, tax-free, and the next \$15,000 from AE&P, a dividend. AAA then ends the year at \$45,000 - \$45,000 - \$60,000 = (\$60,000), and \$15,000 of AE&P remains. Sam's basis rises to \$120,000 for the gain and falls to \$75,000 for the \$45,000 from AAA (the dividend does not reduce it); the loss then uses that \$75,000, and the other \$5,000 of the loss is suspended.

```drawing
id: FIG-TCP-00819
# The cash comes out before the year's net loss goes in
text: Bars to compare. Sam's cash: $60,000: $45,000 (AAA on January 1: tax-free) and $15,000 (dividend). Comes off AAA only afterward: $60,000 (the year's net loss).
stack max=60000 Sam's cash: $60,000
- gray 45000 $45,000 ;; AAA on January 1: tax-free
- green 15000 $15,000 ;; Dividend
stack max=60000 Comes off AAA only afterward
- (hatch) 60000 $60,000 ;; The year's net loss
```

</MultipleChoice>

#### The Deemed Dividend Election {/* #the-deemed-dividend-election */}

<Picture name="paper-money" />

The §1368(e)(3) election purges AE&P only as fast as the corporation pays out cash, and a corporation that needs its cash cannot always distribute enough. The **deemed dividend** election in the regulations (Reg. §1.1368-1(f)(3)) removes that limit. With the consent of every shareholder treated as receiving the dividend, the corporation treats some or all of its AE&P as distributed in cash to the shareholders, in proportion to their stock, on the last day of the tax year, and as contributed straight back to it. The deemed dividend can be as large as AE&P at year-end, less any AE&P actually distributed during the year, and making it also counts as making the AE&P-first election for the year's actual distributions.

Each shareholder reports dividend income for the deemed distribution. The dividend does not reduce stock basis, because it is taxed, but the deemed contribution increases basis, so each shareholder's stock basis rises by the amount of his or her deemed dividend. AAA does not change: a distribution out of AE&P does not reduce it, and contributions do not increase it.

> **Example:** Polar Inc., an S corporation, has \$50,000 of AE&P and no cash to spare. Its two equal shareholders, Alex and Dana, consent to a deemed dividend of the full \$50,000. Each reports a \$25,000 dividend and adds \$25,000 to stock basis. Polar's AE&P is gone, and no cash has left the business.

A corporation can also pay part of the AE&P in cash and the rest on paper. The two parts are both dividends, but only the paper part raises basis.

> **Example:** Koala Inc. has \$90,000 of AE&P and can spare \$30,000 of cash. Its sole shareholder, Opal, has a stock basis of \$300,000. Koala distributes the \$30,000 and makes the deemed dividend election for the rest.
>
> | | Dividend | Opal's stock basis |
> |---|---:|---:|
> | Before | | \$300,000 |
> | Cash, from AE&P first | \$30,000 | no change |
> | Deemed dividend, contributed back | \$60,000 | + \$60,000 |
> | **After** | **\$90,000** | **\$360,000** |
>
> At a 20% rate, Opal owes \$18,000 of tax and has \$30,000 of cash to pay it with. Had the whole \$90,000 been deemed, the tax would have come out of Opal's own pocket, so settle how the shareholders will pay before making the election.

<MultipleChoice id="MCQ-TCP-00589">

Kodiak Corp., an S corporation owned equally by Morgan and Riley, ends 2026 with AAA of \$90,000 and accumulated E&P of \$60,000, and it has made no distributions. After the year's income and deductions, Morgan's stock basis is \$70,000. With the consent of both shareholders, Kodiak elects to make a deemed dividend of all of its accumulated E&P for 2026. What is Morgan's stock basis at the end of 2026, after the deemed dividend?

- \$40,000
  > This reduces Morgan's basis by her \$30,000 share of the deemed dividend and leaves out the deemed contribution. A dividend out of AE&P is taxed, so it does not reduce basis, and the contribution back increases it.
- \$70,000
  > This leaves out the deemed contribution. The deemed dividend is treated as paid to Morgan and immediately contributed back to Kodiak, and the contribution increases her stock basis.
- [o] \$100,000
  > Morgan reports her \$30,000 share of the deemed dividend, which does not reduce her basis, and the deemed contribution of the same \$30,000 increases it to \$100,000.
- \$130,000
  > This adds the whole \$60,000 deemed dividend to Morgan's basis. The deemed dividend is treated as distributed in proportion to stock ownership, so half of it is Morgan's.

The deemed dividend is treated as \$60,000 of cash distributed out of AE&P to the shareholders in proportion to their stock, \$30,000 each, on December 31, 2026, and immediately contributed back. Morgan reports \$30,000 of dividend income. Because the dividend is taxed, it does not reduce her basis, and the contribution adds \$30,000: \$70,000 + \$30,000 = \$100,000. Kodiak's AAA stays at \$90,000, and its AE&P is now zero, so passive investment income can no longer cost it the §1375 tax or its election.

</MultipleChoice>

### Loans and Debt Basis {/* #loans-and-debt-basis */}

A shareholder can deduct S corporation losses only up to stock basis plus **debt basis**, and debt basis comes only from loans the shareholder makes **directly** to the corporation.

| Approach | Effect on basis |
|---|---|
| **Shareholder lends directly to the corporation** | Creates debt basis, allowing more loss to be deducted |
| **Shareholder guarantees a bank loan to the corporation** | No debt basis unless and until the shareholder actually pays |
| **Back-to-back loan** | The shareholder borrows from the bank personally and lends the money to the corporation; this creates debt basis because the corporation owes the shareholder |

> **Example:** Polar Inc., an S corporation, allocates a \$120,000 loss to its sole shareholder, Jordan, whose stock basis is \$50,000 and debt basis is \$0. Jordan can deduct only \$50,000. If Jordan lends Polar \$70,000 before year-end, his debt basis becomes \$70,000 and he can deduct the full \$120,000 (\$50,000 against stock basis and \$70,000 against debt basis).

A back-to-back loan must have substance: the shareholder must be personally liable to the bank, and the corporation must owe the shareholder. Having the bank lend to the corporation with the shareholder's guarantee does not create debt basis, however the paperwork describes it.

```drawing
id: FIG-TCP-00116
# The loan has to pass through Jordan
text: Two ways for a bank's $70,000 to reach Polar Inc. When the bank lends straight to Polar and Jordan only guarantees the loan, Jordan gets no debt basis. When the bank lends to Jordan and Jordan lends to Polar, Jordan gets $70,000 of debt basis.
svg h=450
<picture name="bank" x="130" y="170" width="220" height="170" /><picture name="office" x="1050" y="170" width="220" height="170" />
<road y="120" from="270" to="920" />
<text x="1230" y="100" font-weight="500">No debt basis</text><text class="ax" x="1230" y="148">Jordan only guarantees it</text>
<picture name="bank" x="130" y="420" width="220" height="170" /><picture name="signing" x="590" y="420" width="220" height="170" /><picture name="office" x="1050" y="420" width="220" height="170" />
<road y="370" from="270" to="920" around="590" class="green" />
<text x="1230" y="350" font-weight="500">$70,000 of debt basis</text><text class="ax" x="1230" y="398">Polar owes Jordan</text>
[phone]
svg h=760 w=760
<picture name="bank" x="100" y="180" width="200" height="160" /><picture name="office" x="660" y="180" width="200" height="160" /><road y="130" from="220" to="540" />
<text x="0" y="250" font-weight="500">No debt basis</text><text class="ax" x="0" y="298">Jordan only guarantees the loan</text>
<picture name="bank" x="100" y="560" width="200" height="160" /><picture name="signing" x="380" y="560" width="200" height="160" /><picture name="office" x="660" y="560" width="200" height="160" /><road y="510" from="220" to="540" around="380" class="green" />
<text x="0" y="630" font-weight="500">$70,000 of debt basis</text><text class="ax" x="0" y="678">Polar owes Jordan</text>
```

<MultipleChoice id="MCQ-TCP-00590">

Jordan, the sole shareholder of Polar Inc., an S corporation, starts 2026 with stock basis of \$25,000 and no debt basis. During 2026, he borrows \$40,000 from his bank on his own note, lends it to Polar on Polar's note, and guarantees Polar's \$60,000 loan from another bank, on which he has paid nothing. Polar's 2026 ordinary loss is \$120,000. Before the at-risk and passive activity rules, what amount of the loss can Jordan deduct for 2026?

- \$25,000
  > This allows only stock basis, as if the back-to-back loan were a guarantee. Because Polar owes Jordan, that loan gives him \$40,000 of debt basis.
- [o] \$65,000
  > Jordan can deduct up to his \$25,000 stock basis plus the \$40,000 of debt basis from the back-to-back loan. The guaranteed bank loan gives no basis until Jordan pays on it.
- \$85,000
  > This counts the guaranteed loan as debt basis but not the back-to-back loan, which reverses the two rules.
- \$120,000
  > This counts both loans as basis. A guarantee creates debt basis only if and when Jordan actually pays the bank.

Loss deductions are limited to stock basis plus debt basis, and debt basis arises only from a debt the corporation owes directly to the shareholder. The back-to-back loan qualifies, because Jordan is personally liable to his bank and Polar owes him \$40,000. The guarantee does not, because Polar owes the bank, not Jordan. Jordan deducts \$65,000, reducing stock basis and then debt basis to zero, and carries the other \$55,000 forward until he has basis again. If he later pays the bank under the guarantee, the payment will create debt basis.

```drawing
id: FIG-TCP-00820
# A guarantee is not a loan from Jordan
text: Bars to compare. Jordan's share of the loss: $120,000: $25,000 (stock basis), $40,000 (loan to Polar) and $55,000 (waits for basis). The guaranteed bank loan: $60,000 (no basis: Polar owes the bank).
stack max=120000 Jordan's share of the loss: $120,000
- green 25000 $25,000 ;; Stock basis
- green 40000 $40,000 ;; Loan to Polar
- (hatch) 55000 $55,000 ;; Waits for basis
stack max=120000 The guaranteed bank loan
- (hatch) 60000 $60,000 ;; No basis: Polar owes the bank
```

</MultipleChoice>

### Repaying a Shareholder Loan {/* #repaying-a-shareholder-loan */}

<Picture name="friend-loan" />

If losses have reduced debt basis, repaying the loan produces gain. A full repayment produces gain equal to the repayment minus the reduced debt basis, and a partial repayment produces gain in the same proportion (see [S Corporation](../../reg/taxation-of-entities/s-corporation.md#repayment-of-a-shareholder-loan-with-reduced-basis) in REG). The gain is capital if the loan is evidenced by a note and ordinary if it is an open account. A year's net increase (income less losses and distributions) restores debt basis before stock basis, and in the year of a repayment it does so before the repayment is measured, so the timing of a repayment matters.

> **Example:** Dana lent \$50,000 to Panda Industries, an S corporation, and losses have reduced her debt basis to \$15,000. If Panda repays the full loan now, Dana recognizes a **\$35,000 gain** (\$50,000 - \$15,000), capital if the loan is evidenced by a note. If Panda first allocates \$35,000 of net income to her and makes no distributions, that income restores her debt basis to \$50,000, and the repayment is then tax-free.

<MultipleChoice id="MCQ-TCP-00591">

In 2024, Jordan lent \$60,000 to Polar Inc., an S corporation he owns entirely, in exchange for a written note. Polar's losses in 2024 through 2026 reduced Jordan's stock basis to zero and his debt basis to \$24,000. For 2027, Polar allocates \$10,000 of ordinary income to Jordan and makes no distributions, and during 2027 it repays \$30,000 of the note's principal. What amount of gain does Jordan recognize on the 2027 repayment?

- \$0
  > This compares the \$30,000 repayment with the restored \$34,000 debt basis, as if all of the basis covered a partial repayment. Each dollar repaid carries only its proportionate share of the basis.
- [o] \$13,000
  > The \$10,000 of income first restores debt basis to \$34,000. Half the loan is repaid, so half the basis (\$17,000) is recovered, and the other \$13,000 of the repayment is gain.
- \$18,000
  > This measures the repayment against the \$24,000 debt basis before the year's income. Income for the year of a repayment restores debt basis before the repayment is measured.
- \$26,000
  > This recognizes all of the loan's unrecovered basis (\$60,000 - \$34,000), though only half the loan was repaid. A partial repayment produces gain only in proportion.

Net income restores debt basis before stock basis, and income for the year of a repayment counts before the repayment is measured, so Jordan's debt basis is \$24,000 + \$10,000 = \$34,000. A partial repayment is part return of basis and part gain, in the ratio of debt basis to the loan's face amount: \$30,000 × \$34,000 ÷ \$60,000 = \$17,000 of basis, leaving \$30,000 - \$17,000 = \$13,000 of gain. The loan is evidenced by a note held more than a year, so the gain is long-term capital gain. The \$30,000 of principal still owed carries the other \$17,000 of debt basis.

```drawing
id: FIG-TCP-00821
# Each dollar repaid is part basis and part gain
text: Bars to compare. The note: $60,000: $34,000 (debt basis, after 2027's income) and $26,000 (used up by losses). The $30,000 repaid, in the same proportion: $17,000 (basis) and $13,000 (gain).
stack max=60000 The note: $60,000
- gray 34000 $34,000 ;; Debt basis, after 2027's income
- (hatch) 26000 $26,000 ;; Used up by losses
stack max=60000 The $30,000 repaid, in the same proportion
- gray 17000 $17,000 ;; Basis
- green 13000 $13,000 ;; Gain
```

</MultipleChoice>

### Reasonable Compensation {/* #reasonable-compensation */}

A shareholder who works in the business must be paid a **reasonable salary** before taking distributions (see [S Corporation](../../reg/taxation-of-entities/s-corporation.md#compensation-issues) in REG). The salary is wages: the corporation deducts it, and the corporation and the shareholder each pay FICA, 15.3% in total below the Social Security wage base. Distributions and the rest of the pass-through income bear no payroll or self-employment tax. That gap is the S corporation's main payroll tax advantage over a partnership or sole proprietorship, and it is why the IRS treats distributions as wages when an owner-employee takes too little salary.

<Picture name="wages-and-deduction-seesaw" />

The QBI deduction pulls the other way, but only partly. Wages paid to a shareholder are not qualified business income, so a higher salary shrinks the deduction. Above the income threshold, though, the deduction is limited by the W-2 wages the business pays, including the owner's own salary, so a salary set too low can also cut it.

> **Example:** Jordan owns all of Polar Inc., an S corporation, and works in it full time. Polar earns \$200,000 before paying him, and comparable businesses would pay \$80,000 for his work. If Polar pays him an \$80,000 salary, the salary bears \$12,240 of FICA (15.3% × \$80,000, half paid by Polar, which deducts its share), and the rest of the income passes through free of payroll and self-employment tax. If Polar pays no salary and distributes everything, the IRS can treat \$80,000 of the distributions as wages and assess the payroll taxes, plus penalties and interest. As a sole proprietor, Jordan would owe self-employment tax on the business's net earnings, not just on a salary.

```drawing
id: FIG-TCP-00117
# Skipping the salary does not skip the tax
text: Polar Inc.'s $200,000 before it pays Jordan. With an $80,000 salary, the salary bears $12,240 of payroll tax, and the other $120,000 is free of it. With no salary, the IRS can treat $80,000 of the distributions as wages, with the same payroll tax, plus penalties and interest.
stack max=200000 Polar pays Jordan a salary
- dark 80000 $80,000 ;; Salary: $12,240 of payroll tax
- gray 120000 $120,000 ;; Free of payroll tax
stack max=200000 Polar pays no salary
- green 80000 $80,000 ;; Taxed as wages, with penalties
- gray 120000 $120,000 ;; Free of payroll tax
```

<MultipleChoice id="MCQ-TCP-00592">

Jordan owns all of Polar Inc., an S corporation, and works in it full time. In 2026, Polar earns \$200,000 before paying him a reasonable \$80,000 salary and the 7.65% employer share of FICA on it, and it has no other items. Jordan's taxable income is below the threshold for the W-2 wage limit, and 20% of it exceeds 20% of his qualified business income. What is Jordan's 2026 qualified business income (QBI) deduction?

- [o] \$22,776
  > QBI is Polar's ordinary income after the salary and the \$6,120 employer share of FICA, \$113,880, and the deduction is 20% of it.
- \$24,000
  > This leaves out the employer's share of FICA (7.65% × \$80,000 = \$6,120), which Polar deducts in computing its ordinary income.
- \$38,776
  > This counts Jordan's \$80,000 salary as QBI. Wages an S corporation pays its shareholder are not qualified business income.
- \$40,000
  > This takes 20% of Polar's income before it pays Jordan. The salary and the employer's FICA are deductions that reduce QBI.

Polar's ordinary business income is \$200,000 - \$80,000 - \$6,120 = \$113,880, and that is Jordan's QBI. The \$80,000 salary is wage income, not QBI. Below the threshold, the deduction is simply 20% × \$113,880 = \$22,776. Each extra dollar of salary adds FICA and shrinks QBI, which is one more reason not to overpay salary. Above the threshold, though, the W-2 wage limit can make some salary necessary to keep the deduction.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00593">

In 2026, Grizzly Inc., Kim's wholly owned S corporation, which runs a machine shop, earns \$250,000 before paying her a reasonable \$60,000 salary, its only W-2 wages, and \$4,590 of employer FICA. Its qualified property has an unadjusted basis immediately after acquisition (UBIA) of \$800,000. Kim's taxable income, 20% of which exceeds 20% of her QBI, is above the W-2 wage limit's phase-in range, so her deduction cannot exceed the greater of 50% of W-2 wages or 25% of W-2 wages plus 2.5% of UBIA. What is Kim's 2026 QBI deduction?

- \$15,000
  > This takes 25% of the W-2 wages but leaves out 2.5% of the UBIA, which is part of the same alternative limit.
- \$30,000
  > This uses only the 50% of W-2 wages limit. The limit is the greater of the two amounts, and the alternative using UBIA, \$35,000, is higher.
- [o] \$35,000
  > The wage limit is the greater of \$30,000 (50% of wages) or \$35,000 (25% of wages plus 2.5% of UBIA), and it caps the \$37,082 tentative deduction.
- \$37,082
  > This is 20% of QBI with no wage limit. Above the phase-in range, the deduction cannot exceed the W-2 wage and UBIA limit.

QBI is Grizzly's income after the salary and the employer's FICA: \$250,000 - \$60,000 - \$4,590 = \$185,410, so the tentative deduction is 20% × \$185,410 = \$37,082. Kim's salary is wages, not QBI, but it counts as W-2 wages for the limit, which is the greater of 50% × \$60,000 = \$30,000 or 25% × \$60,000 + 2.5% × \$800,000 = \$15,000 + \$20,000 = \$35,000. The deduction is the lesser of \$37,082 or \$35,000, or \$35,000. A higher salary would raise the wage limit but shrink QBI and add FICA.

```drawing
id: FIG-TCP-00822
# Grizzly's property raises the limit to $35,000
text: Bars to compare. 20% of QBI: $37,082. First limit: 50% of wages: $30,000. Second limit, which is greater: $35,000: $15,000 (25% of wages) and $20,000 (2.5% of property).
stack max=37082 20% of QBI
- gray 37082 $37,082
stack max=37082 First limit: 50% of wages
- gray 30000 $30,000
stack max=37082 Second limit, which is greater: $35,000
- green 15000 $15,000 ;; 25% of wages
- green 20000 $20,000 ;; 2.5% of property
```

</MultipleChoice>

### Loans From the Corporation to a Shareholder {/* #loans-from-the-corporation-to-a-shareholder */}

<Picture name="borrow-from-own-company" />

Loans also run the other way. A shareholder who borrows from the corporation has no income and receives no distribution if the loan is **bona fide**: a real debt that both sides intend to be repaid. The IRS and the courts look for the features of real debt: a written note, a fixed due date or repayment schedule, stated interest, security, actual repayments, and treatment as a loan in the corporation's records. Interest the shareholder pays is income to the corporation that passes through to all shareholders by ownership. If the note charges less than the applicable federal rate, §7872 treats the interest not charged as if the corporation had distributed it to the shareholder and the shareholder had paid it back as interest.

An advance without those features is not a loan at all. It is a distribution when made (or, for a shareholder who works in the business, possibly wages), and it is taxed under the ordering rules: tax-free from AAA to the extent of stock basis, then a dividend out of AE&P, then a return of basis, then capital gain. For a corporation that has never had AE&P, recharacterization usually changes only basis and timing. For one with AE&P, it can turn a "loan" into a dividend.

> **Example:** Jordan withdraws \$70,000 from Polar Inc., an S corporation with AAA of \$30,000 and AE&P of \$50,000. Polar's books call it a loan, but there is no note, no interest, and no due date, and Jordan repays nothing. Treated as a distribution, \$30,000 comes from AAA, tax-free because his stock basis is ample, and the other \$40,000 is a dividend. A written note at a market rate of interest, with payments actually made on schedule, would have kept it a loan.

<MultipleChoice id="MCQ-TCP-00594">

In 2026, Alex, the sole shareholder of Bear Co., an S corporation, withdraws \$80,000, which Bear records as a loan. There is no note, interest, due date, collateral, repayment, or plan to repay. At the end of 2026, before distributions, Bear has AAA of \$40,000 and accumulated E&P of \$25,000, and Alex's stock basis is \$150,000. Bear makes no other distributions and no election to change their order. What amount of dividend income should Alex report for 2026?

- \$0
  > This accepts the label in Bear's books. With no note, interest, due date, or repayments, the withdrawal is not bona fide debt, and it is taxed as a distribution.
- [o] \$25,000
  > As a distribution, the first \$40,000 comes from AAA, tax-free, and the next \$25,000 exhausts AE&P as a dividend; the last \$15,000 is a tax-free return of basis.
- \$40,000
  > This treats everything beyond AAA as a dividend. The dividend layer stops when the \$25,000 of AE&P is used up; the rest is a return of stock basis.
- \$80,000
  > This taxes the whole withdrawal as a dividend, the rule for a C corporation with ample E&P. An S corporation's distribution comes first from AAA, and only the AE&P layer is a dividend.

The withdrawal has none of the features of real debt, so it is a distribution in 2026, whatever Bear's books call it. Because Bear has AE&P, it comes out in layers: \$40,000 from AAA, tax-free, reducing Alex's basis to \$110,000; \$25,000 from AE&P, a dividend that does not reduce basis; and \$15,000 as a return of basis, leaving \$95,000. A written note with market interest and real repayments would have kept the \$80,000 a loan and avoided the dividend.

</MultipleChoice>

---

## The Post-Termination Transition Period {/* #the-post-termination-transition-period */}

<Picture name="hourglass" />

After an S election ends, the former shareholders get a limited window, the **post-termination transition period (PTTP)**, to finish S corporation business. It generally runs for 1 year after the last day of the last S year (or until the due date of the last S return, including extensions, if later).

| Item | Rule |
|---|---|
| **Cash distributions during the PTTP** | Come first from AAA, tax-free to the extent of stock basis |
| **Suspended losses** | Deductible on the last day of the PTTP, up to the shareholder's stock basis at that time |
| **After the PTTP** | Distributions follow C corporation rules: dividends to the extent of E&P |

Because the window is short, plan the AAA distributions and any contributions needed to free suspended losses as soon as the election ends.

```drawing
id: FIG-TCP-00118
# Shareholders get about a year to finish up
text: A line from the end of an S election. For about a year, the transition period, cash comes out of the accumulated adjustments account first, tax-free up to stock basis. On its last day, suspended losses can still be deducted, up to stock basis. After it, cash is a dividend as far as earnings and profits go.
timeline 0..10 pad=0
- span green 2..6 Cash comes out tax-free, up to basis
- span gray 6..10 Cash is a dividend first
- 2 w=360 The election ends
- 6 w=520 About a year later ;; Last day for old losses
[phone]
timeline 0..8
- 0 The election ends
- span green 0..4 Cash comes out tax-free, up to basis
- 4 About a year later ;; Last day for old losses
- span gray 4..8 Cash is a dividend first
```

The window has limits that catch owners who have not read the rule closely:

- **Cash only.** Land, equipment, or any other property distributed during the PTTP does not count against AAA. It is a dividend to the extent of E&P.
- **Up to AAA.** Cash above AAA is a dividend to the extent of E&P, which includes what the corporation has earned since the election ended.
- **For the old owners.** Only people who were shareholders when the election ended can receive AAA this way. Someone who bought stock in the meantime cannot.
- **Stock basis, not debt basis.** A loan to an S corporation lets a shareholder deduct losses, but after the election has ended, only stock basis frees them.

> **Example:** Panda Industries' S election ends on January 1, 2028. It files its last Form 1120-S on time, without an extension, so the PTTP runs through December 31, 2028. Panda has \$320,000 of AAA and earns more than enough E&P as a C corporation in 2028 and 2029. Riley, the sole shareholder, has \$500,000 of stock basis and pays 20% on dividends.
>
> | Panda distributes | Comes from | Riley's tax |
> |---|---|---:|
> | \$240,000 of cash in October 2028 | AAA, in the window | \$0 |
> | \$80,000 of cash in March 2029 | E&P, a dividend | \$16,000 |
>
> Nothing about the \$80,000 changed but the date. Paid by December 31, 2028, it would have been tax-free too, so a bank loan to cover it in time could have cost far less than \$16,000.

A shareholder with suspended losses needs the opposite plan, which is to put money in. Suppose Sam has \$120,000 of suspended losses and no stock basis when the election ends. Lending the corporation \$120,000 frees none of them. Contributing \$90,000 to its capital by the last day of the PTTP frees \$90,000, and the other \$30,000 is gone for good. The at-risk and passive activity limits still apply to what is freed, and the money is now in the business, so the deduction alone is a poor reason to contribute it.

<MultipleChoice id="MCQ-TCP-00595">

Jordan, the sole shareholder of Polar Inc., revoked its S election effective January 1, 2027. Polar filed its 2026 Form 1120-S on March 15, 2027, without an extension. At the end of 2026, Jordan had no stock or debt basis and \$50,000 of suspended losses. He contributes \$20,000 of cash to Polar on September 1, 2027, and lends it \$25,000 on November 1, 2027. What amount of the suspended losses can Jordan deduct?

- \$0
  > This assumes suspended losses are lost when the election ends. They can be deducted at the end of the post-termination transition period, which runs through December 31, 2027.
- [o] \$20,000
  > The losses are treated as incurred on December 31, 2027, the last day of the transition period, and are deductible up to Jordan's \$20,000 stock basis on that day.
- \$45,000
  > This counts the \$25,000 loan. During the transition period, suspended losses are deductible only up to stock basis; a loan to the corporation does not count.
- \$50,000
  > This deducts all the suspended losses. They are limited to Jordan's stock basis at the end of the transition period.

The transition period runs until the later of 1 year after the last day of the last S year (December 31, 2027) or the due date of the last S return, including extensions (March 15, 2027). Suspended losses are treated as incurred on the last day of that period and are deductible up to the shareholder's stock basis then. Jordan's \$20,000 cash contribution creates stock basis; his \$25,000 loan does not. He deducts \$20,000 for 2027, and the other \$30,000 is lost. Contributing \$30,000 more by December 31, 2027, would have freed all of it.

```drawing
id: FIG-TCP-00823
# Only the stock basis on the last day counts
text: A timeline. January 1, 2027: S election is over. September 1: Puts in $20,000. November 1: Lends $25,000: no stock basis. December 31, 2027: Deducts $20,000. A period: Transition period. The other $30,000 of losses is gone.
timeline 0..12
- 0 w=420 January 1, 2027 ;; S election is over
- 8 w=420 September 1 ;; Puts in $20,000
- 10 ^ w=420 November 1 ;; Lends $25,000: no stock basis
- 12 w=420 __December 31, 2027__ ;; Deducts $20,000
- span green 0..12 Transition period
small The other $30,000 of losses is gone.
```

</MultipleChoice>

---

## Comprehensive Planning Example {/* #comprehensive-planning-example */}

> **Example:** The owners of Grizzly Inc., a C corporation, are considering an S election. Grizzly's assets are worth \$2,000,000 and have a total basis of \$1,200,000, so NUBIG is \$800,000. Grizzly also has \$300,000 of accumulated E&P and a \$150,000 NOL carryforward. The owners plan to sell the business in about 6 years.
>
> | Planning question | Analysis |
> |---|---|
> | **BIG tax exposure** | If the assets are sold within the 5-year recognition period, the NOL offsets \$150,000 of the \$800,000 built-in gain, and the BIG tax is 21% × \$650,000 = **\$136,500** |
> | **Timing the sale** | An asset sale in year 6, after the recognition period, avoids the BIG tax entirely, saving \$136,500 |
> | **Passive income risk** | The \$300,000 of AE&P makes passive investment income a risk; Grizzly should monitor it each year |
> | **Purging AE&P** | A §1368(e)(3) election or a deemed dividend election can eliminate the \$300,000 of AE&P, at the cost of dividend tax to the shareholders now |

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| BIG tax | 21% on built-in gain recognized within 5 years of conversion; limited by each asset's built-in gain, taxable income, and NUBIG |
| Reducing the BIG tax | Wait out the period, use C year NOLs, sell low-gain assets first; installment sales do not escape it |
| Termination events | Revocation with more than 50% consent, failing to qualify, or 3 years of excess passive income with AE&P |
| After termination | S and C short years; 5-year wait to re-elect; relief for inadvertent terminations |
| Contributions | §351 applies; no §704(c) equivalent, so gain on contributed property is shared by all shareholders |
| Property distributions | Gain recognized and passed through; no loss, so sell loss property first; BIG tax applies within the recognition period |
| AAA and AE&P | Default order is AAA first; the §1368(e)(3) or deemed dividend election purges AE&P |
| Loans | Direct and back-to-back loans create debt basis; guarantees do not until paid |
| Loan repayments | Gain to the extent repayment exceeds reduced debt basis (proportionate for a partial repayment); a net increase restores debt basis first |
| Reasonable compensation | Salary bears FICA and is not QBI; distributions bear neither payroll nor self-employment tax; too little salary invites recharacterization |
| PTTP | About 1 year to take AAA distributions tax-free and deduct suspended losses against stock basis |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00596">

Kodiak Corp., wholly owned by Riley, converted from a C corporation to an S corporation on January 1, 2024. In 2026, it sells land held at conversion (adjusted basis \$200,000, FMV at conversion \$380,000) for \$500,000. It has no carryforwards, and neither its net unrealized built-in gain nor its 2026 taxable income limits the built-in gains tax. After taking that tax into account, what net amount of gain from the sale does Riley report for 2026?

- \$120,000
  > This passes through only the \$120,000 of appreciation after conversion, as if the built-in gain stayed with the corporation. The whole gain passes through, and the tax passes through as a loss.
- \$142,200
  > This passes through only the \$180,000 built-in gain, less the tax. The \$120,000 of appreciation after conversion also passes through to Riley.
- [o] \$262,200
  > Riley reports the full \$300,000 gain and a \$37,800 loss for the built-in gains tax (21% × \$180,000), a net of \$262,200.
- \$300,000
  > This leaves out the tax. The built-in gains tax Kodiak pays passes through to the shareholders as a loss, reducing the gain they report.

The land's gain is \$500,000 - \$200,000 = \$300,000, and its recognized built-in gain is the lesser of that gain or its \$180,000 built-in gain at conversion (\$380,000 - \$200,000). Kodiak pays 21% × \$180,000 = \$37,800. The full \$300,000 gain passes through to Riley, and the tax passes through as a loss of the same character as the gain, so Riley reports a net \$262,200. The built-in gain is taxed twice, once at 21% by Kodiak and again, net of that tax, by Riley; the appreciation after conversion is taxed only once.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00597">

Polar Inc. converted from a C corporation to an S corporation on January 1, 2023, with net unrealized built-in gain of \$400,000, none of it recognized since, a \$30,000 capital loss carryforward, and a \$5,000 general business credit carryforward. In 2026, it sells investment land held at conversion for a \$190,000 capital gain, of which \$150,000 is built-in gain. Its 2026 taxable income, computed as if it were a C corporation, is \$300,000. What is Polar's built-in gains tax for 2026?

- [o] \$20,200
  > The capital loss carryforward reduces the \$150,000 of built-in gain to \$120,000, the tax on that is \$25,200, and the credit carryforward reduces the tax to \$20,200.
- \$24,150
  > This subtracts the \$5,000 credit from the gain before applying the rate. A business credit carryforward reduces the tax itself, dollar for dollar.
- \$25,200
  > This leaves out the business credit carryforward. Business credit carryforwards from C corporation years reduce the built-in gains tax.
- \$26,500
  > This leaves out the capital loss carryforward. Capital loss carryforwards from C corporation years, like NOLs, reduce the net recognized built-in gain that is taxed.

The sale is within the recognition period (2023 through 2027), and only the \$150,000 of built-in gain is subject to the tax; the other \$40,000 is appreciation after conversion. The \$150,000 is well within NUBIG and taxable income. The \$30,000 C year capital loss carryforward reduces it to \$120,000, and 21% × \$120,000 = \$25,200. The \$5,000 C year business credit carryforward then reduces the tax to \$20,200. These carryforwards cannot pass through to the shareholders, so the built-in gains tax is often their only use.

```drawing
id: FIG-TCP-00824
# The old loss cuts the gain, and the old credit cuts the tax
text: A running total: Built-in gain, $150,000; capital loss carryforward, minus $30,000; gain taxed, $120,000. A running total: Tax at 21%, $25,200; credit carryforward, minus $5,000; Polar pays, $20,200.
[left 50]
bridge h=320 $
- (start) Built-in // gain | 150000
- Capital loss // carryforward | -30000
- (total) Gain // taxed | 120000
[right]
bridge h=320 $
- (start) Tax // at 21% | 25200
- Credit // carryforward | -5000
- (total) Polar // pays | 20200
[phone]
table | Gain | Tax at 21%
- Before | $150,000 | $25,200
- Carryforward | (30,000) | (5,000)
- (total) After | $120,000 | __$20,200__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00598">

Panda Industries, a calendar-year S corporation, had accumulated E&P (AE&P) at the end of 2023 and 2024. In 2025, it elected to distribute AE&P first and paid out all of it. Its passive investment income exceeded 25% of its gross receipts every year from 2023 through 2026. On what date, if any, does Panda's S election terminate because of its passive investment income?

- December 31, 2025
  > This ends the election on the last day of the third year and counts 2025 as a year with AE&P. Termination takes effect on the first day of the fourth year, and Panda had no AE&P at the end of 2025.
- January 1, 2026
  > This counts 2023 through 2025 as three consecutive years. Each of the years must end with AE&P, and Panda had none at the end of 2025.
- January 1, 2027
  > This counts 2024 through 2026. Panda had no AE&P at the end of 2025 or 2026, so neither year counts.
- [o] None
  > The rule ends an election only after 3 consecutive years that each end with AE&P, and the 2025 distributions purged Panda's AE&P before the third year ended.

Excess passive investment income ends an election only if the corporation has AE&P at the end of each of 3 consecutive years and passive investment income above 25% of gross receipts in each. Panda met both tests in 2023 and 2024, but the §1368(e)(3) election let it distribute all of its AE&P during 2025, so 2025 does not count, and with no AE&P the rule no longer threatens it. The election also ended the §1375 tax, which applies only in a year that ends with AE&P. Without the election, Panda's S election would have ended on January 1, 2026.

```drawing
id: FIG-TCP-00825
# The count stops in the year the AE&P is gone
text: A table. Passive income over 25%, 2023: Yes; 2024: Yes; 2025: Yes; 2026: Yes. AE&P left, 2023: Yes; 2024: Yes; 2025: No; 2026: No. Years in a row, 2023: 1; 2024: 2; 2025: 0; 2026: 0.
table At year-end | 2023 | 2024 | 2025 | 2026
- Passive income over 25% | Yes | Yes | Yes | Yes
- AE&P left | Yes | Yes | __No__ | No
- (total) Years in a row | 1 | 2 | 0 | 0
[phone]
table Year | Over 25% | AE&P left | In a row
- 2023 | Yes | Yes | 1
- 2024 | Yes | Yes | 2
- 2025 | Yes | __No__ | 0
- 2026 | Yes | No | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00599">

Kim and Riley form Panda Industries, which elects S corporation status from its first day. Kim contributes land she has held for investment (FMV \$300,000, adjusted basis \$80,000), subject to a \$120,000 mortgage that Panda assumes, for 50 shares. Riley contributes \$180,000 of cash for the other 50 shares. Kim took out the mortgage several years ago to improve the land. What amount of gain does Kim recognize, and what is her basis in her Panda stock, respectively?

- [o] \$40,000; \$0
  > The \$120,000 mortgage exceeds Kim's \$80,000 basis in the land by \$40,000, which is gain. Her stock basis is \$80,000 + \$40,000 - \$120,000 = \$0.
- \$40,000; \$40,000
  > This reduces Kim's basis by the mortgage only down to zero and then adds the gain. The full \$120,000 liability reduces basis, and the \$40,000 gain only brings it back to zero.
- \$120,000; \$80,000
  > This treats the whole mortgage as boot: gain is the lesser of the \$220,000 realized and the \$120,000 of boot, and basis is \$80,000 + \$120,000 - \$120,000. A liability the corporation assumes is not boot. It produces gain only to the extent it exceeds the basis of the property contributed.
- \$220,000; \$180,000
  > This treats the exchange as taxable, as if §351 did not apply: \$180,000 of stock plus \$120,000 of debt relief, less the \$80,000 basis, with the stock taking its value as basis. Kim and Riley own all of the stock after the transfers, so the exchange is tax-free except for the excess liability.

Kim and Riley together own 100% of Panda after the transfers, so §351 applies. A liability the corporation assumes is not boot, but when liabilities exceed the total basis of the property a shareholder contributes, the excess is gain: \$120,000 - \$80,000 = \$40,000. Kim's stock basis starts at the land's \$80,000 basis, rises by the \$40,000 of gain, and falls by the \$120,000 liability, to zero. Panda's basis in the land is \$80,000 + \$40,000 = \$120,000. Because S corporation debt never adds to stock basis, Kim has no basis to absorb early losses unless she contributes more or lends to Panda directly.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00600">

Bear Co. converted from a C corporation to an S corporation on January 1, 2024, with no accumulated E&P or carryforwards. In 2026, it distributes land held at conversion (adjusted basis \$50,000, FMV at conversion \$150,000, current FMV \$200,000) to its sole shareholder, Jordan, whose stock basis before the distribution is \$300,000. Bear has no other 2026 items, and neither its net unrealized built-in gain nor its taxable income limits the built-in gains tax. What is Jordan's stock basis at the end of 2026?

- \$100,000
  > This treats the distribution as producing no gain or tax and reduces basis by the land's FMV. A distribution of appreciated property is taxed as a sale, and the gain passes through and increases basis first.
- [o] \$229,000
  > The \$150,000 gain raises basis to \$450,000, the \$200,000 distribution reduces it to \$250,000, and the \$21,000 built-in gains tax passes through as a loss, leaving \$229,000.
- \$250,000
  > This leaves out the built-in gains tax. The tax Bear pays on the \$100,000 of built-in gain passes through as a loss and reduces Jordan's stock basis.
- \$379,000
  > This reduces basis by Bear's \$50,000 basis in the land. A property distribution reduces stock basis by the property's FMV, here \$200,000.

Bear is treated as selling the land for its \$200,000 FMV, a \$150,000 gain. Within the recognition period, the recognized built-in gain is the lesser of that gain or the \$100,000 built-in gain at conversion (\$150,000 - \$50,000), so Bear pays 21% × \$100,000 = \$21,000 of built-in gains tax. Jordan's basis rises by the \$150,000 gain to \$450,000, falls by the \$200,000 distribution to \$250,000, and falls by the \$21,000 tax, which passes through as a loss, to \$229,000. Jordan takes a \$200,000 basis in the land.

```drawing
id: FIG-TCP-00826
# The gain goes in first, then the land and the tax come out
text: A running total: Jordan's basis, $300,000; gain on the land, plus $150,000; land, at FMV, minus $200,000; built-in gains tax, minus $21,000; end of 2026, $229,000. The tax is 21% of the $100,000 built in at conversion.
bridge h=360 $
- (start) Jordan's // basis | 300000
- Gain on // the land | +150000
- Land, // at FMV | -200000
- Built-in // gains tax | -21000
- (total) End of // 2026 | 229000
small The tax is 21% of the $100,000 built in at conversion.
[phone]
table | Amount
- Jordan's basis | $300,000
- Gain on the land | 150,000
- Land, at FMV | (200,000)
- Built-in gains tax | (21,000)
- (total) End of 2026 | $229,000
small The tax is 21% of the $100,000 built in at conversion.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00601">

Grizzly Inc., an S corporation, has \$30,000 of accumulated E&P from its C corporation years. At the end of 2026, before distributions, its AAA is \$80,000, and its sole shareholder, Sam, has a stock basis of \$100,000. Grizzly distributes \$60,000 of cash to Sam in 2026 and, with his consent, elects to treat its distributions as coming from AE&P first. What are Sam's stock basis and Grizzly's AAA after the distribution, respectively?

- \$40,000; \$20,000
  > This reduces both stock basis and AAA by the whole distribution. The \$30,000 that comes from AE&P is a taxable dividend, which reduces neither.
- \$40,000; \$50,000
  > This gets AAA right but reduces stock basis by the dividend as well. A distribution out of AE&P is taxed as a dividend, so it does not reduce stock basis.
- \$70,000; \$20,000
  > This gets stock basis right but reduces AAA by the dividend as well. Only the part of the distribution that comes out of AAA reduces it.
- [o] \$70,000; \$50,000
  > The first \$30,000 is a dividend out of AE&P, which reduces neither account; the other \$30,000 comes from AAA and reduces both stock basis and AAA.

The election makes the distribution come first from AE&P: \$30,000 is a dividend, which Sam reports as income and which reduces neither his stock basis nor Grizzly's AAA. The remaining \$30,000 comes from AAA, tax-free, and reduces both: stock basis to \$100,000 - \$30,000 = \$70,000 and AAA to \$80,000 - \$30,000 = \$50,000. Grizzly's AE&P is now zero, and the \$50,000 of AAA it keeps can still be distributed tax-free later.

```drawing
id: FIG-TCP-00827
# Only half of the cash touches basis and AAA
text: Bars to compare. The cash: $60,000: $30,000 (dividend from AE&P) and $30,000 (from AAA). Sam's stock basis: $100,000: $30,000 (taken off) and $70,000 (left). AAA: $80,000: $30,000 (taken off) and $50,000 (left).
stack max=100000 The cash: $60,000
- green 30000 $30,000 ;; Dividend from AE&P
- dark 30000 $30,000 ;; From AAA
stack max=100000 Sam's stock basis: $100,000
- (hatch) 30000 $30,000 ;; Taken off
- gray 70000 $70,000 ;; Left
stack max=100000 AAA: $80,000
- (hatch) 30000 $30,000 ;; Taken off
- gray 50000 $50,000 ;; Left
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00602">

At the start of 2026, Kim, the sole shareholder of Panda Industries, an S corporation, has stock basis of \$30,000 and a full \$50,000 of debt basis in the note Panda gave her for a 2025 loan. Panda has a \$60,000 ordinary loss for 2026, which Kim deducts. For 2027, Panda has no income, loss, or distributions, and it repays the full \$50,000 note. What amount of gain does Kim recognize on the repayment?

- \$0
  > This treats the repayment of a loan's principal as never taxable. Losses reduced Kim's debt basis below the face of the note, so repayment produces gain.
- \$20,000
  > This is Kim's remaining debt basis, the part of the repayment that is a tax-free return of basis. The gain is the rest of the repayment.
- [o] \$30,000
  > The loss used Kim's \$30,000 of stock basis first and then \$30,000 of debt basis, leaving \$20,000. Repaying the \$50,000 note produces \$50,000 - \$20,000 of gain.
- \$50,000
  > This applies the loss against debt basis first, using up all \$50,000. Losses reduce stock basis first and debt basis only after stock basis reaches zero.

The \$60,000 loss reduces Kim's stock basis from \$30,000 to zero and then her debt basis from \$50,000 to \$20,000, and it is fully deductible. With no income in 2027 to restore debt basis, the full repayment produces \$50,000 - \$20,000 = \$30,000 of gain, long-term capital gain because the loan is evidenced by a note held more than a year. Had Panda earned \$30,000 of income in 2027, that income would have restored the debt basis before the repayment, and the repayment would have been tax-free.

```drawing
id: FIG-TCP-00828
# The loss that used Kim's loan comes back as a gain
text: Bars to compare. The 2026 loss: $60,000: $30,000 (from stock basis) and $30,000 (from debt basis). The 2027 repayment: $50,000: $20,000 (basis left) and $30,000 (gain).
stack max=60000 The 2026 loss: $60,000
- gray 30000 $30,000 ;; From stock basis
- dark 30000 $30,000 ;; From debt basis
stack max=60000 The 2027 repayment: $50,000
- gray 20000 $20,000 ;; Basis left
- green 30000 $30,000 ;; Gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00603">

Jordan owns all of Polar Inc., an S corporation, and works in it full time as its chief executive. For 2026, Polar pays him no salary and distributes \$150,000 to him. On examination, the IRS determines that \$60,000 is reasonable compensation for his services and treats that much of the distributions as wages. The \$60,000 is below the Social Security wage base. What total FICA tax, the employer and employee shares combined, applies to the amount treated as wages?

- \$0
  > This treats S corporation distributions as free of payroll tax however they are labeled. When an owner-employee takes too little salary, the IRS can treat distributions as wages, which bear FICA.
- \$4,590
  > This is only one share of FICA, 7.65% × \$60,000. The employer and the employee each pay 7.65%, 15.3% in total.
- \$8,478
  > This applies the self-employment tax base of 92.35% of net earnings. FICA on wages is figured on the full \$60,000.
- [o] \$9,180
  > The recharacterized \$60,000 bears FICA at 15.3% in total, 7.65% from Polar and 7.65% from Jordan.

The IRS can treat distributions to an owner-employee as wages to the extent his salary falls short of reasonable compensation. The \$60,000 becomes wages subject to FICA at 7.65% for Polar and 7.65% for Jordan: 15.3% × \$60,000 = \$9,180, plus penalties and interest. Polar can deduct the \$60,000 and its \$4,590 share of the tax, which reduces the income that passes through to Jordan. The other \$90,000 of distributions remains free of payroll and self-employment tax.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00604">

Grizzly Inc.'s S election ended by revocation effective January 1, 2027, and it filed its 2026 return on March 15, 2027, without an extension. At the end of 2026, its AAA was \$70,000, and the stock basis of Riley, its sole shareholder, was \$90,000. Grizzly distributes \$50,000 of cash to Riley in June 2027 and \$40,000 in March 2028, and its E&P is more than enough to cover both. What amounts of dividend income does Riley report for 2027 and 2028, respectively?

- \$0; \$0
  > This applies S corporation rules to both distributions, tax-free up to Riley's stock basis. Once the transition period ends, Grizzly's distributions are taxed under the C corporation rules.
- \$0; \$20,000
  > This applies the \$20,000 of AAA left after the June distribution to the 2028 distribution. AAA shelters only cash distributions made during the post-termination transition period, which ended December 31, 2027.
- [o] \$0; \$40,000
  > The June 2027 distribution falls within the transition period and comes from AAA, tax-free. The March 2028 distribution comes after the period ends, so it is a dividend.
- \$50,000; \$40,000
  > This treats the June 2027 distribution as a dividend because Grizzly was a C corporation then. A cash distribution during the transition period comes first from AAA, tax-free to the extent of stock basis.

The post-termination transition period runs until the later of 1 year after the last day of the last S year (December 31, 2027) or the due date of the last S return (March 15, 2027). The June 2027 distribution falls within it and comes from AAA, tax-free, reducing AAA to \$20,000 and Riley's basis to \$40,000. The March 2028 distribution comes after the period, so it is a dividend to the extent of E&P, all \$40,000. Distributing the remaining \$20,000 of AAA by December 31, 2027, would have kept that part tax-free.

```drawing
id: FIG-TCP-00829
# The second payment comes too late for AAA
text: A timeline. January 1, 2027. June 2027: $50,000: tax-free. December 31, 2027: Period ends. March 2028: $40,000: dividend. A period: Cash comes from AAA first. A period: From E&P.
timeline 0..15
- 0 w=420 January 1, 2027
- 5.5 w=420 June 2027 ;; $50,000: tax-free
- 12 ^ w=420 December 31, 2027 ;; Period ends
- 14.5 w=420 __March 2028__ ;; $40,000: dividend
- span green 0..12 Cash comes from AAA first
- span gray 12..15 From E&P
```

</MultipleChoice>
