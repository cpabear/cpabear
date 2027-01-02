---
uid: tcp-c-corporations
description: "C corporation NOLs, capital losses, shareholder transactions, consolidated returns, and foreign income. Free TCP chapter with practice questions."
---

# C Corporations

<Picture name="twice-sliced-pie" />

A C corporation is a separate taxpayer. It pays its own tax at a flat 21% rate, and its shareholders pay a second tax when earnings come out as dividends. REG introduces this double taxation; TCP asks what happens in the harder cases: a loss year, a capital loss the corporation cannot use, a shareholder who contributes or receives property instead of cash, a group of corporations filing one return, and income that crosses a border. Most questions here are calculations, so most rules below come with a worked example. The chapter moves from loss carryovers to shareholder transactions, then to a short introduction to consolidated returns (covered in full in [Consolidated Returns](./consolidated-returns.md)) and to international issues.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) left the 21% rate and the NOL rules unchanged, but it rewrote parts of the international rules for tax years beginning after December 31, 2025. Those changes have been eligible for TCP testing since July 1, 2026. Its changes to the computation of corporate taxable income (the 1% floor on charitable contributions, the restored EBITDA-based §163(j) interest limit, current deduction of domestic research costs under §174A, and permanent 100% bonus depreciation) are explained in REG's [C Corporation](../../reg/taxation-of-entities/c-corporation.md) chapter. They feed into the NOL and E&P computations below.

---

## Net Operating Losses {/* #net-operating-losses */}

### Computing the NOL {/* #computing-the-nol */}

<Picture name="coins-down" />

A corporation has a **net operating loss (NOL)** when its deductions exceed its gross income. You compute the loss year on its own, so NOL carryovers from other years are left out. Two other items behave differently in a loss year:

- The **dividends-received deduction (DRD)** is allowed in full. Its usual taxable income limit does not apply when the full DRD creates or increases an NOL.
- **Charitable contributions** produce no deduction, because the corporate limit is a percentage of taxable income. They carry forward 5 years instead.

A net capital loss never adds to an NOL; it follows the separate capital loss rules below.

> **Example:** In 2026, Bear Co. has \$400,000 of gross income from operations, \$100,000 of dividends from a 30%-owned domestic corporation, and \$560,000 of operating expenses. Before the DRD, Bear Co. has a \$60,000 loss (\$500,000 - \$560,000). The 65% DRD adds \$65,000 of deductions, and because it increases an NOL, the taxable income limit does not cut it back. Bear Co.'s 2026 NOL is **\$125,000**.

<MultipleChoice id="MCQ-TCP-00218">

In 2026, Polar Inc. has \$300,000 of gross income from operations, \$80,000 of dividends from a domestic corporation in which it owns 25% of the stock, \$400,000 of operating expenses, and \$10,000 of cash contributions to public charities. What is Polar's net operating loss for 2026?

- \$20,000
  > This applies the DRD's taxable income limit, which leaves no DRD because income before the DRD is already a loss. The limit does not apply when the full DRD creates or increases an NOL.
- \$60,000
  > This uses the 50% DRD, which applies to dividends from a corporation owned less than 20%. Polar owns 25%, so the DRD is 65%.
- [o] \$72,000
  > Income before the DRD is a \$20,000 loss, and the full 65% DRD of \$52,000 increases it to \$72,000. The charitable contributions are not deductible in a loss year.
- \$82,000
  > This deducts the \$10,000 of contributions. The corporate charitable limit is a percentage of taxable income, so a loss year allows no deduction; the contributions carry forward 5 years.

Polar's gross income is \$380,000 and its expenses \$400,000, a \$20,000 loss before the DRD. Owning 25% of the payer entitles Polar to a 65% DRD of \$52,000, and because the full DRD increases an NOL, the usual taxable income limit does not apply. The NOL is \$20,000 + \$52,000 = \$72,000. The \$10,000 of contributions produces no deduction this year and carries forward.

```drawing
id: FIG-TCP-00351
# The dividends-received deduction makes the loss bigger
text: A running total: Gross income, $380,000; operating expenses, minus $400,000; dividends-received deduction, minus $52,000; net operating loss, $72,000. The $10,000 of contributions waits for a year with income.
bridge h=360 $
- (start) Gross // income | 380000
- Operating // expenses | -400000
- Dividends-received // deduction | -52000
- (total) Net operating // loss | -72000
small The $10,000 of contributions waits for a year with income.
[phone]
table | Amount
- Gross income | $380,000
- Operating expenses | (400,000)
- Dividends-received deduction | (52,000)
- (total) Net operating loss | ($72,000)
small The $10,000 of contributions waits for a year with income.
```

</MultipleChoice>

### Carryforward and the 80% Limit {/* #carryforward-and-the-80-limit */}

For NOLs arising in tax years beginning after 2017, three rules apply:

| Rule | Detail |
|---|---|
| **Carryback** | None, except a 2-year carryback for farming losses (and special rules for some insurance companies) |
| **Carryforward** | Indefinite |
| **Annual limit** | The NOL deduction cannot exceed **80%** of taxable income computed before the NOL deduction |

NOLs from tax years beginning before 2018 follow the old rules: a 2-year carryback, a 20-year carryforward, and no 80% limit. That is why TCP questions about NOLs always give real dates. A corporation that carries both kinds into a year deducts its pre-2018 NOLs first, in full; the 80% limit then applies to the post-2017 NOLs, measured on taxable income after the pre-2018 deduction (§172(a)).

> **Example:** Sloth Security carries a \$500,000 NOL from 2025 into 2026, when its taxable income before the NOL deduction is \$400,000. The deduction is limited to 80% × \$400,000 = **\$320,000**. Sloth Security pays tax on \$80,000 (\$16,800 at 21%) and carries the remaining \$180,000 forward to 2027.

<MultipleChoice id="MCQ-TCP-00219">

Sloth Security, a calendar-year corporation, carries two NOLs into 2026: \$100,000 from 2017 and \$600,000 from 2022. Its 2026 taxable income before any NOL deduction is \$500,000. What is Sloth Security's 2026 taxable income?

- \$0
  > This deducts the 2017 NOL in full and then 80% of the whole \$500,000 for the 2022 NOL. The 80% limit is measured on taxable income after the pre-2018 NOL deduction, \$400,000.
- [o] \$80,000
  > The 2017 NOL is deducted in full, leaving \$400,000, and the 2022 NOL is limited to 80% of that, \$320,000: \$500,000 - \$100,000 - \$320,000.
- \$100,000
  > This applies the 80% limit to both NOLs together, deducting \$400,000 in all. NOLs from tax years beginning before 2018 are not subject to the 80% limit.
- \$320,000
  > This is the deduction for the 2022 NOL, not taxable income. Taxable income is what remains after both NOL deductions.

The 2017 NOL arose in a tax year beginning before 2018, so it has a 20-year carryforward and no 80% limit: Sloth Security deducts all \$100,000. The 2022 NOL is limited to 80% of taxable income after that deduction, 80% × (\$500,000 - \$100,000) = \$320,000. Taxable income is \$500,000 - \$100,000 - \$320,000 = \$80,000, and \$280,000 of the 2022 NOL carries forward to 2027.

```drawing
id: FIG-TCP-00352
# The 80% limit applies to what the 2017 loss leaves
text: A bar. 2026 income before any NOL: $500,000: $100,000 (2017 loss, in full), $320,000 (2022 loss: 80% of the other $400,000) and $80,000 (taxed).
stack max=500000 2026 income before any NOL: $500,000
- gray 100000 $100,000 ;; 2017 loss, // in full
- gray 320000 $320,000 ;; 2022 loss: 80% of the other $400,000
- green 80000 $80,000 ;; Taxed
```

</MultipleChoice>

### Section 382: NOLs After an Ownership Change {/* #section-382-nols-after-an-ownership-change */}

<Picture name="buying-the-empty-shell" />

Losses are valuable, so the Code stops a profitable buyer from acquiring a loss corporation just to use its NOLs. Under **§382**, an **ownership change** occurs when the stock ownership of one or more 5% shareholders increases by **more than 50 percentage points** over a **3-year testing period**. After the change, the corporation can use pre-change NOLs each year only up to the **§382 limitation**:

$$\S 382 \text{ limitation} = \text{Value of the loss corporation's stock just before the change} \times \text{Long-term tax-exempt rate}$$

The IRS publishes the long-term tax-exempt rate monthly, and an exam question will give it. Any unused limitation carries forward and increases the next year's limit. If the new owners do not continue the old business (or use a significant part of its assets) for 2 years, the limitation drops to zero.

To test for an ownership change, add the increases of all the 5% shareholders during the three years that end on the day of each new purchase. An investor who buys 35% in 2025 and 20% in 2026 is up 55 points, and so are two investors who buy 30% and 25% in those years. Either way, there is an ownership change. If the 35% was bought more than three years before the 20%, only 20 points count, and there is none.

> **Example:** Polar Inc. has a \$3,000,000 NOL. At the end of 2026, an investor buys 60% of its stock, an ownership change. Polar's stock is worth \$4,000,000 immediately before the change, and the long-term tax-exempt rate is 3.5%. The annual §382 limitation is \$4,000,000 × 3.5% = **\$140,000**. In 2027, Polar earns \$500,000 before the NOL deduction. The 80% limit would allow \$400,000, but §382 caps the pre-change NOL at **\$140,000**, so Polar's taxable income is \$360,000.

```drawing
id: FIG-TCP-00045
# After the buyout, Polar can use only $140,000 of its loss
text: Polar's 2027 income is $500,000. Under the 80% limit alone, it could deduct $400,000 of its old losses and pay tax on $100,000. After the ownership change, Section 382 caps the deduction at $140,000, so $360,000 is taxed.
stack max=500000 Under the 80% limit alone
- gray 400000 $400,000 ;; Loss deducted
- dark 100000 $100,000 ;; Taxed
stack max=500000 Under Section 382
- green 140000 $140,000 ;; Loss deducted
- dark 360000 $360,000 ;; Taxed
```

<MultipleChoice id="MCQ-TCP-00220">

Panda Industries has a \$2,000,000 NOL from 2023. At the close of December 31, 2026, an investor buys 70% of its stock, an ownership change. Panda's stock is worth \$5,000,000 immediately before the change, the long-term tax-exempt rate is 3.4%, and Panda continues its business. Its taxable income before any NOL deduction is \$100,000 in 2027 and \$600,000 in 2028. What is Panda's NOL deduction for 2028?

- \$170,000
  > This is the annual §382 limitation alone. The part of the 2027 limitation that Panda could not use carries forward and increases the 2028 limit.
- \$240,000
  > This measures the unused 2027 limitation against taxable income before the 80% limit (\$170,000 - \$100,000). Only \$80,000 of pre-change NOL was actually deducted in 2027, so \$90,000 carries forward.
- [o] \$260,000
  > The 2027 deduction is limited to 80% × \$100,000 = \$80,000, so \$90,000 of the \$170,000 limitation is unused and raises the 2028 limit to \$260,000, which is below 80% × \$600,000.
- \$480,000
  > This applies only the 80% limit. After an ownership change, §382 also caps the use of pre-change NOLs.

The annual §382 limitation is \$5,000,000 × 3.4% = \$170,000. In 2027, the 80% limit allows only \$80,000, so \$90,000 of the limitation goes unused and carries forward, making the 2028 limitation \$170,000 + \$90,000 = \$260,000. In 2028, the 80% limit is \$480,000, so §382 is the tighter limit, and Panda deducts \$260,000.

```drawing
id: FIG-TCP-00353
# What 2027 could not use raises the 2028 limit
text: Bars to compare. 2027 limit: $170,000: $80,000 (used: 80% of income) and $90,000 (not used). 2028 limit: $260,000: $170,000 (the year's own limit) and $90,000 (from 2027).
stack max=260000 2027 limit: $170,000
- gray 80000 $80,000 ;; Used: 80% of income
- green 90000 $90,000 ;; Not used
stack max=260000 2028 limit: $260,000
- gray 170000 $170,000 ;; The year's own limit
- green 90000 $90,000 ;; From 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00221">

Panda Industries has one class of stock and a \$2,000,000 NOL carryforward. None of the buyers below owned Panda stock before the purchases shown or is related to any other shareholder. Which of the following results in an ownership change on May 1, 2026, that limits Panda's use of the carryforward?

- [o] One investor buys 40% of the stock on June 1, 2024, and 15% on May 1, 2026
  > The investor's ownership rises from 0% to 55% within the 3-year testing period that ends May 1, 2026, an increase of more than 50 percentage points.
- One investor buys 30% of the stock on March 1, 2021, and 25% on May 1, 2026
  > The 2021 purchase falls before the 3-year testing period begins. Measured from the 30% the investor already owned when the period began, the increase is only 25 percentage points.
- One investor buys exactly 50% of the stock on May 1, 2026
  > An ownership change requires an increase of more than 50 percentage points. An increase of exactly 50 points is not enough.
- Three unrelated investors each buy 16% of the stock on May 1, 2026
  > Each investor is a 5% shareholder, so all three count, but together their ownership increases by only 48 percentage points.

An ownership change occurs when the stock owned by one or more 5% shareholders increases by more than 50 percentage points during the 3-year testing period, measured against each shareholder's lowest ownership during that period. For a change tested on May 1, 2026, the period began in May 2023. The investor who bought 40% in June 2024 and 15% in May 2026 went from 0% to 55% within the period, so the change occurs. The 2021 buyer's increase within the period is 25 points, the 50% buyer's is not more than 50, and the three new investors together add 48.

```drawing
id: FIG-TCP-00354
# Only purchases inside the 3-year window count
text: A timeline. March 2021: 30% bought: too early. May 2023: Window opens. June 2024: 40% bought. May 1, 2026: 15% more makes 55%. A period: 3 years.
timeline 2021..2026.6
- 2021.2 w=420 March 2021 ;; 30% bought: too early
- 2023.3 ^ w=420 May 2023 ;; Window opens
- 2024.4 w=420 June 2024 ;; 40% bought
- 2026.3 w=420 May 1, 2026 ;; 15% more makes __55%__
- span green 2023.3..2026.3 3 years
```

</MultipleChoice>

---

## Capital Losses {/* #capital-losses */}

A C corporation's capital losses can offset only capital gains. None of a net capital loss is deductible against ordinary income, but the loss can move to other years.

| Rule | C corporation | Individual (for comparison) |
|---|---|---|
| **Offset** | Capital gains only | Capital gains plus up to \$3,000 of ordinary income |
| **Carryback** | **3 years** | None |
| **Carryforward** | **5 years** | Indefinite |
| **Character in other years** | Always **short-term**, whatever the original character | Keeps its character |

The loss goes to the earliest year first. A carryback cannot create or increase an NOL in the carryback year.

> **Example:** In 2026, Panda Industries has \$200,000 of ordinary income and a \$50,000 net capital loss. None of the loss reduces 2026 income. Panda carries it back to 2023 first, where it had \$20,000 of net capital gain, and claims a refund of \$4,200 (21% × \$20,000). It had no capital gains in 2024 or 2025, so the remaining \$30,000 carries forward as a short-term capital loss to 2027 through 2031.

<MultipleChoice id="MCQ-TCP-00222">

In 2026, Grizzly Inc. has \$500,000 of ordinary taxable income and a \$70,000 net capital loss. Its net capital gains in earlier years were \$15,000 in 2023, \$0 in 2024, and \$25,000 in 2025, and it has no other capital loss carryovers. What amount of the 2026 capital loss carries forward to 2027?

- [o] \$30,000
  > The loss carries back 3 years, earliest year first: \$15,000 is used in 2023 and \$25,000 in 2025, leaving \$30,000 to carry forward as a short-term capital loss.
- \$45,000
  > This carries the loss back only 2 years, to 2024 and 2025. A corporation's capital loss carries back 3 years, so the 2023 gain absorbs \$15,000 too.
- \$67,000
  > This applies the individual rule and deducts \$3,000 against ordinary income. A corporation's capital losses offset only capital gains.
- \$70,000
  > This carries the whole loss forward. Unlike a post-2017 NOL, a corporate capital loss carries back 3 years before it carries forward.

None of the \$70,000 loss offsets Grizzly's ordinary income. It carries back to the earliest of the three prior years first: \$15,000 absorbs the 2023 gain, nothing is used in 2024, and \$25,000 absorbs the 2025 gain, producing refunds at 21%. The remaining \$30,000 carries forward to 2027 through 2031 as a short-term capital loss.

```drawing
id: FIG-TCP-00355
# The loss goes back to old gains before it goes forward
text: A bar. The 2026 net capital loss: $70,000: $15,000 (back to 2023), $25,000 (back to 2025) and $30,000 (forward to 2027).
stack max=70000 The 2026 net capital loss: $70,000
- gray 15000 $15,000 ;; Back to 2023
- gray 25000 $25,000 ;; Back to 2025
- green 30000 $30,000 ;; Forward to 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00223">

Grizzly Inc., a calendar-year corporation, had no capital gains from 2018 through 2025. It carries two unused net capital losses into 2026: \$25,000 from 2021 and \$30,000 from 2023. In 2026, Grizzly has \$400,000 of ordinary taxable income and a \$20,000 net long-term capital gain before applying the carryovers. What amount of capital loss carries forward to 2027?

- \$0
  > This lets the carryovers offset ordinary income. A corporation's capital losses offset only capital gains, in the loss year and in every year to which they carry.
- \$10,000
  > This applies the 2023 loss first. Carryovers are used in the order the losses arose, so the 2021 loss absorbs the gain, and the unused part of the 2021 loss is what expires.
- [o] \$30,000
  > The 2021 loss absorbs the \$20,000 gain, and its other \$5,000 expires because 2026 is the last of its 5 carryforward years. The 2023 loss carries forward in full.
- \$35,000
  > This keeps the unused \$5,000 of the 2021 loss alive, as an individual's indefinite carryforward would. A corporate capital loss carries forward only 5 years, and 2026 is the fifth year after 2021.

A corporation's net capital loss carries back 3 years and then forward 5, as a short-term capital loss that can offset any capital gain. Grizzly had no gains before 2026, so both losses are still unused. The 2021 loss can be used from 2022 through 2026, so 2026 is its last year. Applied first, it offsets the \$20,000 gain, and its remaining \$5,000 expires. The \$30,000 loss from 2023, which can be used through 2028, is untouched and carries forward to 2027. The \$400,000 of ordinary income does not absorb any of it.

```drawing
id: FIG-TCP-00356
# The older loss goes first, and its time is up
text: A table. Carried into 2026, 2021 loss: $25,000; 2023 loss: $30,000. Last year to use it, 2021 loss: 2026; 2023 loss: 2028. Offsets the 2026 gain, 2021 loss: (20,000); 2023 loss: 0. Expires, 2021 loss: (5,000); 2023 loss: 0. Goes on to 2027, 2021 loss: $0; 2023 loss: $30,000.
table | 2021 loss | 2023 loss
- Carried into 2026 | $25,000 | $30,000
- Last year to use it | __=yellow 2026__ | 2028
- Offsets the 2026 gain | (20,000) | 0
- Expires | (5,000) | 0
- (total) Goes on to 2027 | $0 | $30,000
```

</MultipleChoice>

---

## Transactions Between a Shareholder and the Corporation {/* #transactions-between-a-shareholder-and-the-corporation */}

### Contributions of Property (§351) {/* #contributions-of-property-351 */}

<Picture name="tools-into-the-company" />

Forming or adding to a corporation is not supposed to be a taxable event when the owners are simply changing the form of their investment. **Section 351** provides that no gain or loss is recognized when one or more persons transfer property to a corporation solely for its stock and the transferors are in **control** immediately afterward. Control means owning at least 80% of the total voting power and at least 80% of the shares of each other class of stock.

If the shareholder also receives **boot** (cash or other property), gain is recognized up to the lesser of the boot or the realized gain. Losses are never recognized.

| Item | Rule |
|---|---|
| **Shareholder's stock basis** | Basis of property transferred - boot received - liabilities assumed by the corporation + gain recognized |
| **Corporation's basis in the property** | Shareholder's basis + gain the shareholder recognized |
| **Loss property** | If the corporation's total basis in the transferred property (the shareholder's basis plus any gain recognized) would exceed the property's total FMV, the corporation's basis is generally limited to FMV (§362(e)(2)), unless the shareholder and the corporation both elect to reduce the stock basis instead |

> **Example:** Jordan transfers equipment (FMV \$100,000, adjusted basis \$60,000) to Grizzly Inc. for all of its stock (worth \$85,000) plus \$15,000 cash. Jordan's realized gain is \$100,000 - \$60,000 = \$40,000. Jordan recognizes gain equal to the \$15,000 of boot. Jordan's stock basis is \$60,000 - \$15,000 + \$15,000 = **\$60,000**, and Grizzly's basis in the equipment is \$60,000 + \$15,000 = **\$75,000**.

<Picture name="mortgage-comes-along" />

**Liabilities.** A corporation's assumption of the shareholder's debt is not boot, with two exceptions. Under **§357(c)**, if the total liabilities assumed exceed the total basis of the property transferred, the excess is gain. Under **§357(b)**, if the assumption has no business purpose or is aimed at avoiding tax, the **entire** liability is treated as boot. Either way, the liabilities reduce the shareholder's stock basis.

```drawing
id: FIG-TCP-00046
# The gain that Jordan puts off waits in both bases
text: Three bars on one scale. Jordan's equipment is worth $100,000: $60,000 of basis, $15,000 of gain taxed now because of the cash, and $25,000 of gain put off. Jordan's stock, worth $85,000, has a basis of $60,000, so $25,000 is still untaxed. Grizzly's basis in the equipment is $75,000, also $25,000 below its value.
stack max=100000 The equipment Jordan gives up: $100,000
- gray 60000 $60,000 ;; Basis
- green 15000 $15,000 ;; Taxed now
- (hatch) 25000 $25,000 ;; Put off
stack max=100000 Jordan's stock: $85,000
- gray 60000 $60,000 ;; Basis
- (hatch) 25000 $25,000 ;; Not taxed yet
stack max=100000 Grizzly's equipment: $100,000
- gray 75000 $75,000 ;; Basis
- (hatch) 25000 $25,000 ;; Not taxed yet
```

**Services.** Services are not property. A person who receives stock for services has ordinary income equal to the stock's FMV, and stock issued for services does not count toward control. So if a person who contributes only services ends up with more than 20% of the stock, the property transferors are left without control: §351 does not apply to anyone, and they recognize their realized gains in full. They recognize losses too, unless a transferor owns more than 50% of the stock: the related-party rule (§267) disallows that shareholder's loss.

> **Example:** Marisol transfers land (FMV \$200,000, adjusted basis \$60,000) to Polar Inc. for 200 shares worth \$1,000 each. In the same deal, Otis receives shares of the same class for his work in setting up the company.
>
> - **Otis receives 50 shares:** Marisol owns 200 of 250 shares, exactly 80%, so §351 applies and she recognizes no gain. Otis has \$50,000 of ordinary income.
> - **Otis receives 51 shares:** Marisol owns 200 of 251 shares, or 79.7%, so §351 does not apply. She recognizes her whole **\$140,000** gain, though she received no cash, and her stock basis is \$200,000. Otis has \$51,000 of ordinary income.

```drawing
id: FIG-TCP-01164
# One more share, and her gain is taxed today
text: Two bars of Polar Inc.'s shares. When Otis gets 50 shares for his work, Marisol owns 200 of 250 shares, or 80%, and her $140,000 gain can wait. When he gets 51 shares, she owns 200 of 251, or 79.7%, and the whole $140,000 is taxed now.
stack max=100 Otis gets 50 shares: her gain waits
- green 80 80% ;; Marisol, for land
- gray 20 20% ;; Otis
stack max=100 Otis gets 51 shares: __=yellow her $140,000 gain is taxed__
- dark 79.7 79.7% ;; Marisol, for land
- gray 20.3 20.3% ;; Otis
```

A person who contributes both property and services is a transferor of property, so **all** of that person's stock counts toward control, including the shares received for the services. The property cannot be a token amount, though. Under the IRS's ruling guideline, it should be worth at least 10% of the stock received for the services. If Otis had paid \$5,000 of cash for 5 more shares along with his \$50,000 of work, his 55 shares would all count, and he and Marisol together would have 100% control. He would still have \$50,000 of ordinary income.

<MultipleChoice id="MCQ-TCP-00224">

Casey transfers land to Grizzly Inc. in exchange for all of its stock, worth \$40,000, and \$10,000 in cash. The land has an adjusted basis of \$50,000 and a fair market value of \$120,000, and Grizzly assumes the \$70,000 mortgage on it for a valid business purpose. What is Grizzly's basis in the land?

- \$50,000
  > This carries over Casey's basis without adding any gain. Casey recognizes \$30,000 of gain, which increases Grizzly's basis.
- \$60,000
  > This adds only the \$10,000 of gain from the cash. The \$20,000 by which the mortgage exceeds the land's basis is also gain, under §357(c).
- \$70,000
  > This adds only the \$20,000 §357(c) gain. The \$10,000 of cash is boot, which Casey also recognizes as gain.
- [o] \$80,000
  > Casey's \$50,000 basis plus the \$30,000 of gain Casey recognizes: \$10,000 for the cash boot and \$20,000 because the liability exceeds the land's basis.

Casey realizes \$70,000 of gain (\$40,000 of stock + \$10,000 of cash + \$70,000 of debt relief - \$50,000 basis) and is in control afterward, so §351 applies. Casey recognizes gain for the \$10,000 of cash boot and, under §357(c), for the \$20,000 by which the \$70,000 liability exceeds the \$50,000 basis, \$30,000 in all. Grizzly's basis in the land is Casey's \$50,000 basis plus that \$30,000, or \$80,000. Casey's stock basis is \$50,000 - \$10,000 - \$70,000 + \$30,000 = \$0.

```drawing
id: FIG-TCP-00357
# Casey's taxed gain joins the land's basis
text: A bar. The land, worth $120,000: $50,000 (Casey's basis), $10,000 (cash), $20,000 (mortgage over basis) and $40,000 (gain put off). Grizzly's basis is $80,000, which leaves out only the gain put off.
stack max=120000 The land, worth $120,000
- gray 50000 $50,000 ;; Casey's basis
- green 10000 $10,000 ;; Cash
- green 20000 $20,000 ;; Mortgage // over basis
- (hatch) 40000 $40,000 ;; Gain put off
small Grizzly's basis is $80,000, which leaves out only the gain put off.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00225">

Alex and Blake form Grizzly Inc. Alex transfers land with an adjusted basis of \$60,000 and an FMV of \$140,000 for 70 shares of Grizzly stock. Blake receives the other 30 shares, worth \$60,000, for services he performed in organizing the business, and contributes no property. What amounts of gain to Alex and ordinary income to Blake result from the exchange, respectively?

- \$0; \$0
  > This treats the whole formation as tax-free. Stock received for services is always ordinary income, and here Alex fails the control test as well.
- \$0; \$60,000
  > This counts Blake's shares toward control. Stock issued for services does not count, so Alex, the only transferor of property, holds 70%, short of 80%.
- \$80,000; \$0
  > This taxes Alex but treats Blake's stock as a tax-free part of the formation. Stock received for services is ordinary income equal to its FMV.
- [o] \$80,000; \$60,000
  > Alex alone transfers property and owns only 70%, so §351 does not apply and he recognizes his \$80,000 realized gain. Blake has \$60,000 of ordinary income for his services.

Control requires the transferors of property to own at least 80% afterward. Blake contributed only services, so he is not a transferor, and Alex's 70% falls short. Alex recognizes his full realized gain, \$140,000 - \$60,000 = \$80,000, and takes a \$140,000 basis in his stock. Blake has \$60,000 of ordinary income, the FMV of the stock he received for services, whether or not §351 applies.

```drawing
id: FIG-TCP-00358
# Blake gave only services, so Alex falls short of 80%
text: A bar. Grizzly's shares: 80% needed, 70 (Alex, for property) and 30 (Blake, for services).
stack max=100 Grizzly's shares
- (mark) 80 80% needed
- green 70 70 ;; Alex, for property
- (hatch) 30 30 ;; Blake, for services
```

</MultipleChoice>

#### Transfers to an Existing Corporation {/* #transfers-to-an-existing-corporation */}

<Picture name="deed" />

Section 351 also covers a shareholder who transfers property to a corporation that already exists in exchange for more of its stock. The control test is the same, but it counts only the stock owned immediately afterward by the persons who transfer property in the exchange, including the shares they owned before it. Shares held by shareholders who transfer nothing do not count. A shareholder who contributes property alone therefore qualifies only if she owns at least 80% afterward, counting her old shares and her new ones. Otherwise she recognizes her realized gain.

Other shareholders can bring the exchange within §351 by transferring property in the same transaction, because all the transferors are tested as a group. A token transfer does not work, though. Stock issued for property of relatively small value compared with the stock the transferor already owns does not count if the primary purpose of the transfer is to qualify the other transferors' exchanges (Reg. §1.351-1(a)(1)(ii)). For advance rulings, the IRS treats property as not of relatively small value if it is worth at least 10% of the value of the transferor's existing stock under the IRS safe harbor.

> **Example:** Dana owns 60 of Bear Co.'s 100 shares, and Jordan owns the other 40, worth \$400,000. Dana transfers land (FMV \$200,000, adjusted basis \$50,000) for 20 new shares. Alone, she owns 80 of 120 shares, or 66.7%, so §351 does not apply, and she recognizes her \$150,000 gain. If Jordan transfers equipment worth \$50,000 for 5 new shares in the same transaction, his property is worth more than 10% of his stock, he counts as a transferor, and together they own all 125 shares. Neither recognizes gain.

<MultipleChoice id="MCQ-TCP-00226">

Polar Inc. has 100 shares of a single class of stock outstanding, worth \$10,000 a share, of which Morgan owns 60 and Riley owns 40. Morgan plans to transfer land (FMV \$200,000, adjusted basis \$80,000) to Polar for 20 new shares, and Riley is willing to make a transfer too so that Morgan's qualifies as tax-free. Which of the following transfers by Riley would let Morgan defer the gain on the land?

- [o] Land worth \$50,000, for 5 new shares, at the same time
  > Riley's land is worth 12.5% of her \$400,000 of existing stock, so it is not of relatively small value. Morgan and Riley are tested together, and they own all 125 shares afterward.
- Cash of \$20,000, for 2 new shares, at the same time
  > Cash is property, but \$20,000 is only 5% of Riley's \$400,000 of existing stock. Stock issued for property of relatively small value, to qualify another person's exchange, does not count.
- Services worth \$50,000, for 5 new shares, at the same time
  > Services are not property, so Riley is not a transferor and none of her shares count. Morgan's 80 shares are only 64% of the 125 outstanding.
- Land worth \$50,000, for 5 new shares, a year later
  > A transfer a year later, under no prior agreement, is not part of Morgan's exchange. Immediately after that exchange, the only transferor, Morgan, owns 80 of 120 shares.

Section 351 counts only the stock owned by the persons who transfer property in the exchange, including the shares they already held. Alone, Morgan would own 80 of 120 shares, 66.7%, and would recognize her \$120,000 gain. Riley can join the exchange as a transferor, but only with property that is not of relatively small value compared with her \$400,000 of existing stock; the IRS's ruling guideline is at least 10%, or \$40,000. Her \$50,000 of land meets it, so the two transferors own 125 of 125 shares and Morgan defers her gain. The \$20,000 of cash falls short of the guideline, services are not property, and a transfer a year later is a separate transaction.

```drawing
id: FIG-TCP-00359
# Riley's shares count only if every answer is yes
text: Questions in order. Does Riley give property? If no: $50,000 of services. Is it part of the same exchange? If no: Land a year later. Is it worth 10% of Riley's old stock, or $40,000? If no: $20,000 of cash. At the end: $50,000 of land, given now. Morgan and Riley then own all 125 shares.
fork
- Does Riley give property? | No > $50,000 of services
- Is it part of the same exchange? | No > Land a year later
- Is it worth 10% of Riley's old stock, or $40,000? | No > $20,000 of cash
- (end) $50,000 of land, given now
small Morgan and Riley then own all 125 shares.
```

</MultipleChoice>

#### Several Assets and Boot {/* #several-assets-and-boot */}

<Picture name="assets" />

When a shareholder transfers more than one asset and receives boot, the gain is not figured on the transfer as a whole. Each asset is treated as exchanged separately. The stock and the boot are allocated among the assets in proportion to their FMVs, and the gain recognized on each asset is the lesser of its realized gain and the boot allocated to it. A loss on one asset is not recognized and does not offset the gain on another, and boot allocated to a loss asset produces no gain at all.

The corporation's basis follows the same asset-by-asset path: each asset takes the shareholder's basis in it plus the gain the shareholder recognized on that asset (§362(a)). The shareholder's stock basis is still computed in total: the basis of all the property transferred, minus the boot, plus the total gain recognized.

> **Example:** Jordan transfers land (FMV \$120,000, adjusted basis \$40,000) and a truck (FMV \$30,000, adjusted basis \$45,000) to Grizzly Inc. for stock worth \$135,000 and \$15,000 of cash, and he has control afterward. The land is 80% of the \$150,000 total FMV, so \$12,000 of the cash is allocated to it and \$3,000 to the truck. Jordan recognizes \$12,000 of gain on the land, less than its \$80,000 realized gain, and nothing on the truck, which has a \$15,000 realized loss. Netting the two assets would have taxed all \$15,000 of cash. Grizzly's basis is \$52,000 in the land and \$45,000 in the truck, and Jordan's stock basis is \$85,000 - \$15,000 + \$12,000 = **\$82,000**.

<MultipleChoice id="MCQ-TCP-00227">

Casey transfers three assets to Panda Industries in exchange for Panda stock worth \$240,000 and \$60,000 of cash. Afterward, Casey owns 85% of Panda's only class of stock. The assets are:

| Asset | FMV | Adjusted basis |
|---|---:|---:|
| Land | \$150,000 | \$60,000 |
| Equipment A | 50,000 | 45,000 |
| Equipment B | 100,000 | 130,000 |

What amount of gain does Casey recognize?

- [o] \$35,000
  > The cash is allocated by FMV: \$30,000 to the land, \$10,000 to Equipment A, and \$20,000 to Equipment B. Casey recognizes \$30,000 on the land and \$5,000, all of its realized gain, on Equipment A.
- \$40,000
  > This recognizes all \$10,000 of the cash allocated to Equipment A. The gain on each asset cannot exceed its realized gain, and Equipment A's is only \$5,000.
- \$50,000
  > This allocates the cash only to the two gain assets. Boot is allocated to every asset by FMV, and the \$20,000 allocated to Equipment B, a loss asset, produces no gain.
- \$60,000
  > This nets the three assets, so all \$60,000 of cash is taxed against a \$65,000 net realized gain. Each asset is exchanged separately, and the loss on Equipment B shelters nothing.

Casey has control, so §351 applies, and gain is recognized only to the extent of boot, asset by asset. The total FMV is \$300,000, so the \$60,000 of cash is allocated one-half to the land (\$30,000), one-sixth to Equipment A (\$10,000), and one-third to Equipment B (\$20,000). The land's realized gain is \$90,000, so Casey recognizes \$30,000. Equipment A's realized gain is \$5,000, so Casey recognizes \$5,000. Equipment B has a \$30,000 realized loss, which is not recognized, and the cash allocated to it produces no gain. Casey recognizes \$35,000 in all.

```drawing
id: FIG-TCP-00360
# For each asset, the smaller of gain and cash is taxed
text: A table. Land, Gain or loss: $90,000; Share of cash: $30,000; Taxed: $30,000. Equipment A, Gain or loss: 5,000; Share of cash: 10,000; Taxed: 5,000. Equipment B, Gain or loss: (30,000); Share of cash: 20,000; Taxed: 0. Casey, Share of cash: $60,000; Taxed: $35,000.
table Asset | Gain or loss | Share of cash | Taxed
- Land | $90,000 | __$30,000__ | $30,000
- Equipment A | __5,000__ | 10,000 | 5,000
- Equipment B | (30,000) | 20,000 | 0
- (total) Casey | | $60,000 | $35,000
[phone]
table Asset | Gain | Cash | Taxed
- Land | $90,000 | __$30,000__ | $30,000
- A | __5,000__ | 10,000 | 5,000
- B | (30,000) | 20,000 | 0
- (total) Casey | | $60,000 | $35,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00228">

Dana transfers land (FMV \$240,000, adjusted basis \$100,000) and equipment (FMV \$60,000, adjusted basis \$90,000) to Grizzly Inc. in exchange for Grizzly stock worth \$270,000 and \$30,000 of cash. Afterward, Dana owns 90% of Grizzly's only class of stock. She has held both assets for more than 5 years. What are Grizzly's basis in the land and its basis in the equipment, respectively?

- \$124,000; \$60,000
  > This limits the equipment's basis to its FMV. Section 362(e)(2) applies only when Grizzly's total basis in all the property Dana transfers would exceed its total FMV, and that basis, \$214,000 (Dana's \$190,000 plus her \$24,000 gain), is below the \$300,000 total FMV.
- [o] \$124,000; \$90,000
  > Each asset takes Dana's basis plus the gain she recognizes on it: \$24,000 on the land, to which 80% of the cash is allocated, and nothing on the equipment.
- \$130,000; \$90,000
  > This adds all \$30,000 of cash to the land's basis, as if the gain were figured on the transfer as a whole. The \$6,000 of cash allocated to the equipment, a loss asset, produces no gain.
- \$240,000; \$60,000
  > This gives Grizzly FMV bases, as in a taxable purchase. Dana has control, so §351 applies, and Grizzly takes her bases, increased only by the gain she recognizes.

Dana's 90% gives her control. The \$30,000 of cash is allocated by FMV: \$24,000 to the land (\$240,000 of the \$300,000 total) and \$6,000 to the equipment. On the land, Dana realizes \$140,000 of gain and recognizes \$24,000; on the equipment, she realizes a \$30,000 loss and recognizes none. Under §362(a), Grizzly's basis in each asset is Dana's basis plus the gain she recognized on it: \$100,000 + \$24,000 = \$124,000 for the land and \$90,000 for the equipment. Because Grizzly's total basis in the two assets (\$214,000) is below their total FMV (\$300,000), §362(e)(2) does not reduce the equipment's basis. Dana's stock basis is \$190,000 - \$30,000 + \$24,000 = \$184,000.

</MultipleChoice>

### Nonliquidating Distributions {/* #nonliquidating-distributions */}

A distribution is a dividend only to the extent of the corporation's **earnings and profits (E&P)**, a tax concept that approximates the corporation's economic ability to pay dividends. Each distribution is tested in layers:

| Layer | Treatment to the shareholder |
|---|---|
| **1. Current E&P**, then **accumulated E&P** | **Dividend** (qualified dividend rates for most individual shareholders) |
| **2. Shareholder's stock basis** | **Tax-free return of capital**, reducing basis |
| **3. Any excess** | **Capital gain** (long-term if the stock was held more than 1 year) |

Current E&P is allocated pro rata to all distributions during the year. Accumulated E&P is then applied to distributions in date order.

> **Example:** Bear Co. distributes \$150,000 to its sole shareholder, Dana. Bear Co. has \$90,000 of current and accumulated E&P, and Dana's stock basis is \$40,000. The first \$90,000 is a dividend. The next \$40,000 reduces Dana's basis to zero. The remaining **\$20,000** is capital gain.

```drawing
id: FIG-TCP-00047
# Dana's $150,000 comes out in three layers
text: Bear Co.'s $150,000 distribution to Dana in the order it is taxed. The first $90,000 is a dividend, because it comes from earnings and profits. The next $40,000 is a tax-free return of Dana's basis. The last $20,000 is a capital gain.
stack max=150000
- dark 90000 $90,000 ;; Dividend, from // earnings and profits
- gray 40000 $40,000 ;; Tax-free, uses // up the basis
- green 20000 $20,000 ;; Capital // gain
```

The order of the two balances matters when a corporation pays more than once in a year and the stock changes hands in between.

> **Example:** Morgan owns all of Grizzly Inc., which has \$40,000 of current E&P and \$20,000 of accumulated E&P. Grizzly distributes \$40,000 to Morgan on March 31. On July 1 she sells all of her stock to Alex, who receives a \$60,000 distribution on September 30.
>
> | | March 31 (Morgan) | September 30 (Alex) |
> |---|---:|---:|
> | Distribution | \$40,000 | \$60,000 |
> | Current E&P, by size (40% and 60%) | \$16,000 | \$24,000 |
> | Accumulated E&P, by date | 20,000 | 0 |
> | **Dividend** | **\$36,000** | **\$24,000** |
> | Return of capital, then gain | \$4,000 | \$36,000 |

When there is more than one shareholder, E&P is shared in proportion to their stock, but from the second layer on, each shareholder uses his or her own basis. Suppose Grizzly has \$60,000 of E&P and distributes \$100,000: \$75,000 to Morgan, who owns 75% and has a basis of \$30,000, and \$25,000 to Alex, who owns 25% and has a basis of \$4,000. Morgan has a \$45,000 dividend and a \$30,000 return of capital. Alex has a \$15,000 dividend, a \$4,000 return of capital, and a **\$6,000** capital gain. The same payment on the same day gives one of them a gain and the other none.

**Computing current E&P.** Current E&P starts with the year's taxable income and adjusts it toward what the corporation could actually pay out. The usual adjustments are:

| Adjustment | Common items |
|---|---|
| **Add** income that is excluded or deferred for tax | Tax-exempt interest, life insurance proceeds, deferred gain on an installment sale |
| **Add back** deductions that are not current outlays | The DRD, and NOL, capital loss, and charitable contribution carryovers deducted this year |
| **Add back** accelerated cost recovery | Tax depreciation, including bonus depreciation, in excess of straight-line (ADS) depreciation; §179 expense, which E&P spreads over 5 years |
| **Subtract** outlays that are not deductible | Federal income tax, fines and penalties, the disallowed half of business meals, a net capital loss, and charitable contributions not deductible this year (above the 10% limit or below the 1% floor) |

Because OBBBA made 100% bonus depreciation permanent for property acquired after January 19, 2025, the depreciation add-back can be large.

> **Example:** Bear Co.'s 2026 taxable income is \$500,000, after a \$40,000 DRD and \$100,000 of bonus depreciation on equipment whose ADS depreciation would be \$10,000. Bear Co. also earned \$10,000 of tax-exempt interest, paid a \$5,000 fine, and owes \$105,000 of federal income tax (21% × \$500,000). Current E&P is \$500,000 + \$40,000 + \$90,000 + \$10,000 - \$5,000 - \$105,000 = **\$530,000**.

```drawing
id: FIG-TCP-00048
# From taxable income to what Bear can pay out
text: Bear Co.'s 2026 taxable income of $500,000 becomes current E&P of $530,000. Add back the $40,000 dividends-received deduction, $90,000 of extra depreciation, and $10,000 of tax-exempt interest. Subtract a $5,000 fine and $105,000 of federal income tax, $110,000 together.
bridge h=400 max=660000 min=400000 $
- (start) Taxable // income | 500000
- Dividend // deduction | +40000
- Extra // depreciation | +90000
- Tax-exempt // interest | +10000
- Fine and // income tax | -110000
- (total) Current // E&P | 530000
small The columns start at $400,000.
[phone]
table Bear Co. in 2026 | Amount
- Taxable income | $500,000
- Dividend deduction | 40,000
- Extra depreciation | 90,000
- Tax-exempt interest | 10,000
- Fine | (5,000)
- Federal income tax | (105,000)
- (total) Current E&P | $530,000
```

The distributions themselves are not on the list. Current E&P is figured for the whole year before any distribution to shareholders is taken out, and then it is compared with what was paid.

Several of these adjustments turn around in later years, so that each dollar counts in E&P only once:

- **Equipment.** Suppose a corporation deducts all of a \$20,000 machine in the first year as bonus depreciation, and ADS depreciation is \$2,000 that year and \$4,000 in the next. E&P adds back \$18,000 in the first year. In the next year, the return deducts nothing, but E&P still subtracts \$4,000. Had the corporation expensed the machine under Section 179, E&P would subtract \$4,000 a year for 5 years, and the first year's add-back would be \$16,000.
- **Installment sales.** E&P counts the whole gain in the year of the sale. If the gain is \$30,000 and the return taxes \$10,000 of it that year, E&P adds the other \$20,000. In later years, it subtracts the gain that the return reports, because E&P has counted it already.
- **Charitable contributions.** A gift reduces E&P in the year it is paid, including the part the return cannot deduct yet. When the return deducts a carryover of that gift, E&P adds the deduction back.

**When an E&P balance is negative.** The layers above assume both E&P balances are positive. When one is a deficit:

| Current E&P | Accumulated E&P | Dividend |
|---|---|---|
| Positive | Deficit | Up to current E&P; the accumulated deficit is ignored |
| Deficit | Positive | Net the two as of the distribution date (the current deficit is prorated through the year unless the actual amount to that date is known); dividend up to any positive balance |
| Deficit | Deficit | None |

> **Example:** Polar Inc. starts the year with a \$100,000 accumulated deficit, has \$30,000 of current E&P, and distributes \$50,000 to its sole shareholder. The first \$30,000 is a dividend even though Polar's E&P since formation is still negative, and the other \$20,000 reduces stock basis. If Polar had instead started with \$40,000 of accumulated E&P and had a \$60,000 current deficit that arose evenly, a midyear distribution would be a dividend only to the extent of \$40,000 - \$30,000 = **\$10,000**.

<Picture name="truck-given-to-owner" />

**Distributions of property.** When a corporation distributes property instead of cash, it is treated as if it sold the property at fair market value (FMV). It recognizes **gain** on appreciated property (§311(b)) but **no loss** on property that has declined in value. If the property is subject to a liability, its FMV is treated as no less than the liability. Three other results follow:

- The shareholder's **amount distributed** is the property's FMV minus any liability the shareholder assumes.
- The shareholder's **basis** in the property is its full **FMV**.
- The corporation's E&P increases by the recognized gain and decreases by the property's FMV (its adjusted basis, if higher), net of any liability the shareholder assumes.

> **Example:** Panda Industries distributes land (FMV \$80,000, adjusted basis \$30,000, subject to a \$10,000 mortgage that the shareholder assumes) to its shareholder, Alex. Panda recognizes a **\$50,000** gain, which increases its E&P, and its E&P then decreases by \$70,000 for the distribution. Alex receives a distribution of \$80,000 - \$10,000 = **\$70,000**, a dividend to the extent of Panda's E&P. Alex's basis in the land is **\$80,000**.

The corporation's tax on the gain reduces E&P as well, like any other federal income tax.

> **Example:** Grizzly Inc. has \$200,000 of E&P before it distributes a lot (FMV \$90,000, adjusted basis \$40,000, no debt) to its sole shareholder, Morgan.
>
> - **Gain on the lot:** \$90,000 - \$40,000 = \$50,000, which adds to E&P
> - **Tax on the gain:** 21% × \$50,000 = \$10,500, which reduces E&P
> - **The lot itself:** \$90,000, its FMV, which reduces E&P
> - **E&P afterward:** \$200,000 + \$50,000 - \$10,500 - \$90,000 = **\$149,500**
>
> Property that has declined works differently. If Grizzly distributes a machine with an FMV of \$30,000 and an adjusted basis of \$70,000, it recognizes no loss, and its E&P falls by the \$70,000 basis, while Morgan's distribution and her basis in the machine are only \$30,000. Selling the machine to an unrelated buyer and distributing the \$30,000 of cash gives Morgan the same dividend and gives Grizzly a \$40,000 loss, worth \$8,400 at 21% if it has other income to use it against.

<MultipleChoice id="MCQ-TCP-00229">

Bear Co.'s 2026 taxable income is \$400,000, after a \$26,000 dividends-received deduction and \$90,000 of bonus depreciation on equipment whose straight-line (ADS) depreciation would be \$30,000. Bear Co. also earned \$12,000 of tax-exempt interest, paid a \$3,000 fine, deducted \$4,000 for business meals that cost \$8,000, and owes \$84,000 of federal income tax. What is Bear Co.'s current E&P for 2026?

- \$347,000
  > This leaves out the \$60,000 by which bonus depreciation exceeds ADS depreciation. E&P allows only ADS depreciation, so the excess is added back.
- \$381,000
  > This leaves out the \$26,000 DRD. The DRD is not an outlay, so E&P adds it back.
- \$403,000
  > This subtracts all \$8,000 of meals. Bear Co. already deducted \$4,000; only the nondeductible \$4,000 is subtracted.
- [o] \$407,000
  > \$400,000 + \$26,000 DRD + \$60,000 excess depreciation + \$12,000 tax-exempt interest - \$3,000 fine - \$4,000 nondeductible meals - \$84,000 federal income tax.

Current E&P starts with taxable income and moves it toward what Bear Co. could actually pay out. Add back the DRD (\$26,000) and the depreciation in excess of ADS (\$90,000 - \$30,000 = \$60,000), and add the \$12,000 of tax-exempt interest. Then subtract the outlays that were not deducted: the \$3,000 fine, the \$4,000 nondeductible half of the meals, and the \$84,000 of federal income tax. Current E&P is \$407,000.

```drawing
id: FIG-TCP-00362
# From taxable income to what Bear Co. could pay out
text: A running total: Taxable income, $400,000; dividend deduction, plus $26,000; extra depreciation, plus $60,000; tax-exempt interest, plus $12,000; fine and meals, minus $7,000; income tax, minus $84,000; current E&P, $407,000.
bridge h=380 min=350000 $
- (start) Taxable // income | 400000
- Dividend // deduction | +26000
- Extra // depreciation | +60000
- Tax-exempt // interest | +12000
- Fine and // meals | -7000
- Income // tax | -84000
- (total) Current // E&P | 407000
small The columns start at $350,000.
[phone]
table | Amount
- Taxable income | $400,000
- Dividend deduction | 26,000
- Extra depreciation | 60,000
- Tax-exempt interest | 12,000
- Fine and meals | (7,000)
- Income tax | (84,000)
- (total) Current E&P | $407,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00230">

Bear Co., a calendar-year corporation, has \$20,000 of accumulated E&P on January 1, 2026, and \$60,000 of current E&P for 2026. Dana owns all of its stock until July 1, 2026, when she sells all of it to Jordan. Bear Co. distributes \$100,000 to Dana on March 31 and \$100,000 to Jordan on September 30. What amounts of dividend income do Dana and Jordan have, respectively?

- \$30,000; \$30,000
  > This allocates current E&P correctly but leaves out accumulated E&P. The \$20,000 of accumulated E&P is also a source of dividends, applied to distributions in date order.
- \$40,000; \$40,000
  > This prorates accumulated E&P between the distributions as well. Only current E&P is prorated; accumulated E&P goes to the earliest distribution first.
- [o] \$50,000; \$30,000
  > Current E&P is split equally, \$30,000 each. All \$20,000 of accumulated E&P goes to Dana's earlier distribution, leaving none for Jordan's.
- \$80,000; \$0
  > This applies current E&P in date order, so Dana's distribution uses it all. Current E&P is allocated pro rata to all of the year's distributions.

Current E&P is allocated to the year's distributions in proportion to their size: \$60,000 × \$100,000 / \$200,000 = \$30,000 to each. Accumulated E&P is then applied in date order. Dana's distribution, the earlier one, still has \$70,000 not covered, so it takes all \$20,000, and her dividend is \$50,000. Nothing is left for Jordan, whose dividend is the \$30,000 of current E&P. The rest of each distribution is a return of basis and then capital gain.

```drawing
id: FIG-TCP-00363
# Dana's earlier payment takes all of the old earnings
text: Bars to compare. March 31, to Dana: $100,000: $30,000 (half of current E&P), $20,000 (all of the old E&P) and $50,000 (not a dividend). September 30, to Jordan: $100,000: $30,000 (half of current E&P) and $70,000 (not a dividend).
stack max=100000 March 31, to Dana: $100,000
- gray 30000 $30,000 ;; Half of // current E&P
- green 20000 $20,000 ;; All of // the old E&P
- (hatch) 50000 $50,000 ;; Not a dividend
stack max=100000 September 30, to Jordan: $100,000
- gray 30000 $30,000 ;; Half of // current E&P
- (hatch) 70000 $70,000 ;; Not a dividend
```

</MultipleChoice>

#### Constructive Dividends {/* #constructive-dividends */}

<Picture name="milk-dividend" />

A corporation does not have to declare a dividend to pay one. When it transfers value to a shareholder in some other form, and the payment serves the shareholder rather than the business, the IRS treats it as a **constructive dividend**. It is taxed under the same layers as any distribution (a dividend to the extent of E&P, then a return of capital, then capital gain), and the corporation cannot deduct it, even if it recorded the payment as an expense. Constructive dividends arise mostly in closely held corporations, where the owners decide what the corporation pays them.

| Transaction | Constructive dividend |
|---|---|
| Salary to a shareholder-employee above reasonable compensation | The excess |
| Rent or interest paid to a shareholder above the market rate | The excess |
| Payment of a shareholder's personal expenses | The amount paid |
| A shareholder's personal use of corporate property | Its fair rental value |
| Sale of corporate property to a shareholder below FMV | FMV minus the price paid |

> **Example:** Grizzly Inc. pays its sole shareholder, Morgan, \$36,000 of rent for a warehouse whose fair rental value is \$24,000, and it pays \$5,000 for Morgan's family vacation, which it deducts as travel. Grizzly has ample E&P. Morgan has \$24,000 of rental income and a **\$17,000** constructive dividend: the \$12,000 of excess rent and the \$5,000 vacation. Grizzly deducts only the \$24,000 of fair rent.

The cost of a constructive dividend usually falls on the corporation, through the deduction it loses. The shareholder may even owe less. Suppose Polar Inc. pays its owner a \$140,000 salary for work that is worth \$100,000. Polar loses a \$40,000 deduction, which costs it \$8,400 at 21%. For an owner in the 35% bracket, income tax on that \$40,000 falls from \$14,000 as salary to \$6,000 as a qualified dividend taxed at 15%. That is why a closely held corporation should be able to show, with pay for similar jobs, what the work is worth.

<MultipleChoice id="MCQ-TCP-00231">

Riley is an employee and the sole shareholder of Polar Inc., which has ample E&P. In 2026, Polar pays her a reasonable \$150,000 salary, sells her a car with an FMV of \$40,000 for \$25,000, lets her family vacation rent-free in its lake cabin (fair rental value \$9,000; Polar's depreciation, \$6,000), and pays \$8,000 of her personal bills, deducting them as travel. What is the amount of Riley's constructive dividends for 2026?

- \$17,000
  > This leaves out the car. A sale to a shareholder below FMV is a constructive dividend of the bargain element, \$40,000 - \$25,000 = \$15,000, even though Riley paid something.
- \$23,000
  > This leaves out the cabin. A shareholder's personal use of corporate property is a constructive dividend equal to its fair rental value.
- \$29,000
  > This measures the cabin by Polar's \$6,000 of depreciation. The constructive dividend is what Riley would have paid to rent it, its \$9,000 fair rental value.
- [o] \$32,000
  > The \$15,000 bargain element of the car, the cabin's \$9,000 fair rental value, and the \$8,000 of personal bills. The reasonable salary is compensation, not a dividend.

Each item moves value from Polar to Riley for her benefit as a shareholder, not for her services, so each is a constructive dividend to the extent of E&P: the car's \$15,000 bargain element, the cabin's \$9,000 fair rental value, and the \$8,000 of personal bills, \$32,000 in all. Polar cannot deduct any of it, so it loses the \$8,000 travel deduction it claimed. The \$150,000 salary is reasonable, so it stays deductible compensation.

</MultipleChoice>

#### Rolling Accumulated E&P Forward {/* #rolling-accumulated-ep-forward */}

<Picture name="books-close" />

Accumulated E&P at the start of a year is what remains of all earlier years' E&P after the distributions charged against it. Each year it rolls forward: ending accumulated E&P equals beginning accumulated E&P, plus current E&P (or minus a current deficit), minus the distributions charged to E&P.

The limit is in the last step. A distribution reduces E&P only to the extent of E&P (§312(a)), so a cash distribution reduces it by the part that is a dividend and never by the part that is a return of capital or capital gain. Distributions can bring E&P down to zero, but they never create or deepen a deficit; only a current deficit from operations does that. A distribution that is wrongly allowed to push E&P below zero understates accumulated E&P for every later year, and with it the dividends that later distributions carry.

> **Example:** Sloth Security starts 2026 with \$30,000 of accumulated E&P, has \$50,000 of current E&P, and distributes \$120,000 to its sole shareholder. The dividend is \$80,000, and the other \$40,000 is a return of capital or capital gain. Sloth Security starts 2027 with accumulated E&P of \$30,000 + \$50,000 - \$80,000 = **\$0**, not a \$40,000 deficit. If it earns \$25,000 of current E&P in 2027 and distributes nothing, it starts 2028 with \$25,000 of accumulated E&P, enough to make that much of a later distribution a dividend.

<MultipleChoice id="MCQ-TCP-00232">

Panda Industries, a calendar-year corporation, had \$50,000 of accumulated E&P on January 1, 2024. Its current E&P was \$30,000 in 2024, \$40,000 in 2025, and \$5,000 in 2026. It distributed \$110,000 to its sole shareholder, Alex, in 2024, nothing in 2025, and \$60,000 on December 31, 2026. Alex's stock basis was \$100,000 on January 1, 2024. What amount of the 2026 distribution is a dividend?

- \$5,000
  > This counts only 2026's current E&P. Accumulated E&P is also a source of dividends, and Panda starts 2026 with \$40,000 of it.
- \$15,000
  > This lets the 2024 distribution create a \$30,000 deficit, which leaves only \$10,000 of accumulated E&P at the start of 2026. A distribution reduces E&P only to the extent of E&P, so the 2024 distribution brought it to zero, not below.
- [o] \$45,000
  > Accumulated E&P is \$0 at the start of 2025 and \$40,000 at the start of 2026, so the dividend is the \$5,000 of current E&P plus \$40,000 of accumulated E&P.
- \$60,000
  > This never charges the 2024 distribution against E&P, leaving \$120,000 of accumulated E&P. The 2024 dividend of \$80,000 used up all of the E&P that existed then.

In 2024, Panda had \$50,000 + \$30,000 = \$80,000 of E&P, so \$80,000 of the \$110,000 distribution was a dividend, and accumulated E&P fell to \$0 on January 1, 2025. The other \$30,000 was a return of capital, which reduced Alex's basis to \$70,000 but did not reduce E&P. In 2025, Panda earned \$40,000 and distributed nothing, so it started 2026 with \$40,000 of accumulated E&P. The 2026 distribution is a dividend to the extent of current E&P (\$5,000) plus accumulated E&P (\$40,000), or \$45,000. The remaining \$15,000 reduces Alex's basis to \$55,000.

```drawing
id: FIG-TCP-00365
# The 2024 payout empties E&P, and 2025 fills it again
text: A table. At the start, 2024: $50,000; 2025: $0; 2026: $40,000. Earned, 2024: 30,000; 2025: 40,000; 2026: 5,000. Paid out, 2024: 110,000; 2025: 0; 2026: 60,000. Dividend, 2024: $80,000; 2025: $0; 2026: $45,000.
table | 2024 | 2025 | 2026
- At the start | $50,000 | $0 | $40,000
- Earned | 30,000 | 40,000 | 5,000
- Paid out | 110,000 | 0 | 60,000
- (total) Dividend | $80,000 | $0 | $45,000
[phone]
table | 2024 | 2025 | 2026
- Start | $50,000 | $0 | $40,000
- Earned | 30,000 | 40,000 | 5,000
- Paid | 110,000 | 0 | 60,000
- (total) Dividend | $80,000 | $0 | $45,000
```

</MultipleChoice>

### Liquidating Distributions {/* #liquidating-distributions */}

In a complete liquidation, the corporation distributes everything it owns and goes out of existence. Both sides are treated as if a sale took place:

| Party | Treatment |
|---|---|
| **Corporation (§336)** | Recognizes gain **and loss** as if it sold each asset at FMV |
| **Shareholder (§331)** | Treats the distribution as payment for the stock: **capital gain or loss** equal to the FMV received minus stock basis |
| **Shareholder's basis in property received** | **FMV** |

<Picture name="family" />

Losses are limited in two situations. No loss is allowed on a distribution to a **related shareholder** (one owning more than 50%) if the distribution is not pro rata or the property was acquired in a §351 transfer or capital contribution during the previous 5 years; in that second case the whole loss is disallowed, even the part from a decline in value after the corporation acquired the property. A distribution is pro rata when each asset is shared among the shareholders in proportion to their stock, as when they take it as tenants in common. Loss property that goes to the related shareholder alone, while other assets go to the other shareholders, is not distributed pro rata. And built-in loss on property contributed to the corporation to generate a loss on liquidation is disallowed. Losses on distributions to other shareholders are recognized as usual.

> **Example:** Bear Co. liquidates. It distributes land (FMV \$200,000, basis \$120,000) and equipment it bought years ago (FMV \$50,000, basis \$70,000) to its sole shareholder, Dana, whose stock basis is \$100,000. Bear Co. recognizes an \$80,000 gain on the land and a \$20,000 loss on the equipment (the distribution is pro rata, and the equipment was not recently contributed). Dana recognizes a capital gain of \$250,000 - \$100,000 = **\$150,000** and takes FMV bases of \$200,000 and \$50,000.

Three points follow from treating a liquidation as two sales:

- **Every asset counts,** including goodwill that the corporation built up itself and that has no basis.
- **E&P does not matter to the shareholders.** A liquidating distribution is payment for the stock, so no part of it is a dividend, whatever the corporation's E&P.
- **Each shareholder uses his or her own basis.** If a corporation has \$410,000 left after its tax, an owner of 25% receives \$102,500. An owner who recently paid \$110,000 for that 25% has a \$7,500 capital loss, while an owner who got in early at a low basis has a gain.

**Liquidating a subsidiary (§332).** When a parent corporation owns at least 80% of a subsidiary's voting power and value, the liquidation is tax-free to both. The parent recognizes no gain or loss on its stock, the subsidiary recognizes none on the distributions to the parent (§337), and the parent takes a **carryover basis** in the assets along with the subsidiary's tax attributes, such as its NOLs and E&P.

Minority shareholders are outside this rule. The subsidiary recognizes gain, but not loss (§336(d)(3)), on what it distributes to them, and they have a gain or loss on their stock as in any other liquidation.

> **Example:** Cub Inc. liquidates. Bear Co. owns 90% of its stock, and Otis owns 10%, with a basis of \$15,000. Cub distributes a lot (FMV \$50,000, adjusted basis \$20,000) to Otis and everything else to Bear Co. Cub recognizes the **\$30,000** gain on the lot and nothing on the rest. Otis has a **\$35,000** capital gain and a \$50,000 basis in the lot.

<MultipleChoice id="MCQ-TCP-00233">

In a complete liquidation, Panda Industries distributes to Dana, who owns 60% of its stock, \$120,000 of cash and equipment (FMV \$60,000, adjusted basis \$100,000) that she contributed in a tax-free transfer three years ago, when it was worth more than its basis. Jordan, the unrelated owner of the other 40%, receives land (FMV \$100,000, adjusted basis \$30,000) and securities that Panda bought (FMV \$20,000, adjusted basis \$35,000). What net gain does Panda recognize?

- \$0
  > This treats the liquidation as tax-free to the corporation. Nonrecognition applies only to distributions to an 80% corporate parent under §332 and §337; Panda's shareholders are individuals.
- \$15,000
  > This allows the \$40,000 loss on the equipment. Dana owns more than 50%, and the loss is disallowed on two grounds: the equipment came to Panda in a §351 transfer within 5 years, and it goes to Dana alone, so its distribution is not pro rata.
- [o] \$55,000
  > Panda recognizes the \$70,000 gain on the land and the \$15,000 loss on the securities distributed to Jordan. The \$40,000 loss on the equipment distributed to Dana is disallowed.
- \$70,000
  > This recognizes no loss at all, the rule for nonliquidating distributions. In a liquidation, losses are recognized unless a limit applies, and none applies to the securities distributed to Jordan.

In a complete liquidation, Panda recognizes gain and loss as if it sold each asset at FMV. The land produces a \$70,000 gain and the securities a \$15,000 loss, which is allowed because Jordan is not a related shareholder. The equipment's \$40,000 loss is disallowed, because Dana owns more than 50% and either of two facts is enough: the equipment is property Panda acquired in a §351 transfer during the 5 years before the distribution, and it goes to Dana alone rather than to both shareholders in proportion to their stock, so the distribution is not pro rata. The whole loss is disallowed even though the equipment lost its value after Dana contributed it. Panda's net gain is \$70,000 - \$15,000 = \$55,000.

```drawing
id: FIG-TCP-00366
# The loss on Dana's equipment does not count
text: A table. Land, Goes to: Jordan, with 40%; Gain or loss: $70,000; Counts: $70,000. Securities, Goes to: Jordan, with 40%; Gain or loss: (15,000); Counts: (15,000). Equipment, Goes to: Dana, with 60%; Gain or loss: (40,000); Counts: 0. Panda's net gain, Counts: $55,000.
table Asset | Goes to | Gain or loss | Counts
- Land | Jordan, with 40% | $70,000 | $70,000
- Securities | Jordan, with 40% | (15,000) | (15,000)
- Equipment | Dana, with 60% | (40,000) | __0__
- (total) Panda's net gain | | | $55,000
[phone]
table Asset, to whom | Gain or loss | Counts
- Land, Jordan | $70,000 | $70,000
- Securities, Jordan | (15,000) | (15,000)
- Equipment, Dana | (40,000) | __0__
- (total) Net gain | | $55,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00234">

Bear Co. has owned all of the stock of Cub Inc. for years, and its basis in the Cub stock is \$700,000. Cub adopts a plan of complete liquidation and distributes all of its assets, with an FMV of \$900,000 and an adjusted basis of \$500,000, to Bear Co. Cub has no liabilities and a \$50,000 NOL carryforward. What gain does Bear Co. recognize on the liquidation, and what is its total basis in the assets it receives, respectively?

- [o] \$0; \$500,000
  > Under §332, Bear Co. recognizes no gain on its Cub stock, and it takes Cub's \$500,000 carryover basis in the assets.
- \$0; \$700,000
  > This carries Bear Co.'s stock basis over to the assets. In a §332 liquidation, the parent takes the subsidiary's basis in the assets, and its basis in the stock disappears.
- \$0; \$900,000
  > This gives Bear Co. an FMV basis, the rule for a shareholder in a taxable liquidation under §331. Because §332 makes the liquidation tax-free, the parent takes a carryover basis.
- \$200,000; \$900,000
  > This treats the liquidation as taxable to Bear Co. under §331: \$900,000 received minus \$700,000 of stock basis. A parent owning at least 80% of the vote and value recognizes no gain or loss.

Bear Co. owns at least 80% of Cub's voting power and value, so the liquidation is tax-free to both. Bear Co. recognizes no gain or loss on its stock (§332), Cub recognizes none on the distribution to its parent (§337), and Bear Co. takes Cub's \$500,000 basis in the assets along with Cub's tax attributes, including the \$50,000 NOL. Bear Co.'s \$700,000 basis in the Cub stock disappears, so the \$200,000 by which it exceeds the asset basis produces no loss.

```drawing
id: FIG-TCP-00367
# Bear Co. takes over Cub's basis, and its own disappears
text: Bars to compare. What the assets are worth: $900,000. Bear Co.'s basis in the Cub stock: $700,000 (gone, with no loss). Cub's basis in the assets: $500,000 (now Bear Co.'s).
stack max=900000 What the assets are worth
- gray 900000 $900,000
stack max=900000 Bear Co.'s basis in the Cub stock
- (hatch) 700000 $700,000 ;; Gone, with no loss
stack max=900000 Cub's basis in the assets
- green 500000 $500,000 ;; Now Bear Co.'s
```

</MultipleChoice>

#### Liabilities in a Liquidation {/* #liabilities-in-a-liquidation */}

<Picture name="building-with-its-debt" />

A liquidating corporation often distributes property subject to a mortgage, or its shareholders assume its debts. The liability counts on both sides of the transaction.

For the corporation, §336(b) treats the FMV of distributed property as no less than any liability the property is subject to or the shareholder assumes. The corporation's gain is therefore at least the liability minus the property's basis, so property mortgaged above its value cannot leave the corporation without tax on the borrowed amount.

For the shareholder, a liability assumed or taken subject to is part of the price of what the shareholder receives, so it reduces the amount realized: the cash plus the FMV of the property received, minus the liabilities assumed. The shareholder's basis in the property is still its full FMV (§334(a)).

> **Example:** Polar Inc. liquidates. After paying its taxes, it distributes \$50,000 of cash and a building to its sole shareholder, Casey, whose stock basis is \$120,000. The building has an FMV of \$400,000, an adjusted basis of \$150,000, and a \$100,000 mortgage that Casey assumes.
>
> - **Polar's gain on the building:** \$400,000 - \$150,000 = **\$250,000**
> - **Casey's amount realized:** \$50,000 + \$400,000 - \$100,000 = \$350,000
> - **Casey's capital gain:** \$350,000 - \$120,000 = **\$230,000**
> - **Casey's basis in the building:** its FMV, **\$400,000**
>
> If the mortgage had been \$450,000, more than the building's value, Polar's gain would have been \$450,000 - \$150,000 = \$300,000.

```drawing
id: FIG-TCP-00049
# One building, taxed twice
text: Polar is taxed as if it sold the building for its $400,000 value: $150,000 is its basis and $250,000 is its gain. Casey is taxed on the exchange of stock for $350,000, which is the building and $50,000 of cash, less the $100,000 mortgage: $120,000 is Casey's stock basis and $230,000 is Casey's gain.
stack max=400000 Polar, as if it sold the building for $400,000
- gray 150000 $150,000 ;; Basis in the building
- green 250000 $250,000 ;; Polar's gain
stack max=400000 Casey, who gets $350,000 for the stock
- gray 120000 $120,000 ;; Basis in the stock
- green 230000 $230,000 ;; Casey's gain
```

<MultipleChoice id="MCQ-TCP-00235">

Grizzly Inc. adopts a plan of complete liquidation. After paying all of its taxes, it distributes \$60,000 of cash and land (FMV \$300,000, adjusted basis \$100,000) to its sole shareholder, Sam, who assumes the \$120,000 mortgage on the land. Sam has held his Grizzly stock for 8 years, and his basis in it is \$90,000. What gain does Sam recognize, and what is his basis in the land, respectively?

- \$150,000; \$180,000
  > This nets the mortgage against the land's basis. The mortgage reduces Sam's amount realized, but his basis in the land is its full \$300,000 FMV.
- [o] \$150,000; \$300,000
  > Sam's amount realized is \$60,000 + \$300,000 - \$120,000 = \$240,000, so his gain is \$150,000, and he takes the land at its \$300,000 FMV.
- \$270,000; \$300,000
  > This ignores the mortgage. A liability the shareholder assumes in a liquidation reduces the amount realized.
- \$390,000; \$300,000
  > This adds the mortgage to the amount realized, as if Sam were relieved of a debt. Sam takes on Grizzly's debt, so it reduces what he receives.

Under §331, Sam treats the distribution as payment for his stock. His amount realized is the cash plus the land's FMV, minus the mortgage he assumes: \$60,000 + \$300,000 - \$120,000 = \$240,000. His long-term capital gain is \$240,000 - \$90,000 = \$150,000, and his basis in the land is its \$300,000 FMV. Grizzly, for its part, recognizes a \$200,000 gain on the land, as if it sold it for \$300,000; because the mortgage is less than the land's FMV, §336(b) does not change that amount.

```drawing
id: FIG-TCP-00368
# The mortgage lowers Sam's gain, not the land's basis
text: A running total: Cash, $60,000; land, at FMV, plus $300,000; mortgage, minus $120,000; basis in the stock, minus $90,000; Sam's gain, $150,000. The land's basis is its full $300,000 FMV.
bridge h=360 $
- (start) Cash | 60000
- Land, at FMV | +300000
- Mortgage | -120000
- Basis in // the stock | -90000
- (total) Sam's gain | 150000
small The land's basis is its full $300,000 FMV.
[phone]
table | Amount
- Cash | $60,000
- Land, at FMV | 300,000
- Mortgage | (120,000)
- Basis in the stock | (90,000)
- (total) Sam's gain | $150,000
small The land's basis is its full $300,000 FMV.
```

</MultipleChoice>

### Loans Between a Corporation and Its Shareholders {/* #loans-between-a-corporation-and-its-shareholders */}

<Picture name="loan-or-investment" />

A loan between a corporation and its shareholder is respected only if it looks like real debt. The two issues on the exam are below-market interest and debt that is really equity.

**Below-market loans (§7872).** If a corporation lends to a shareholder at no interest or a rate below the applicable federal rate (AFR), the law treats the forgone interest as if it were paid. The corporation is deemed to pay that amount to the shareholder (as a **dividend** to a shareholder, or as **compensation** to a shareholder-employee), and the shareholder is deemed to pay it back as **interest**. Loans that total \$10,000 or less are exempt unless tax avoidance is a principal purpose.

> **Example:** Bear Co. lends its shareholder Dana \$200,000 interest-free, payable on demand. The AFR is 4%, so the forgone interest for the year is \$8,000. Bear Co. reports \$8,000 of interest income and is treated as paying Dana an \$8,000 dividend, which it cannot deduct. Dana reports an \$8,000 dividend (to the extent of E&P) and is treated as paying \$8,000 of interest, deductible only if it qualifies under the normal rules (for example, as investment interest).

**Debt or equity?** When a shareholder lends to the corporation, the IRS may treat the "loan" as a capital contribution. Interest payments then become nondeductible dividends, and repayments become distributions. Facts that support real debt include a written note with a fixed maturity date, a reasonable stated interest rate, a repayment schedule that is followed, terms an outside lender would accept, and a debt-to-equity ratio that is not excessive (a corporation with very little equity is called **thinly capitalized**).

<MultipleChoice id="MCQ-TCP-00236">

Bear Co. lends \$250,000 to Dana, who owns 40% of its stock and is not an employee, on an interest-free demand loan. Dana uses the money for personal living expenses. The forgone interest for 2026, computed at the applicable federal rate, is \$10,000, and Bear Co. has ample E&P. By what amounts does the loan increase Bear Co.'s taxable income and Dana's taxable income for 2026, respectively?

- \$0; \$0
  > This treats the loan as outside §7872. The \$10,000 exemption covers only loans totaling \$10,000 or less, and this loan is \$250,000.
- \$0; \$10,000
  > This treats the deemed payment to Dana as deductible compensation. Dana is not an employee, so the deemed payment is a dividend, which Bear Co. cannot deduct.
- \$10,000; \$0
  > This lets Dana's deemed interest payment offset her deemed dividend. She used the money for personal expenses, so the interest is nondeductible personal interest.
- [o] \$10,000; \$10,000
  > Bear Co. has \$10,000 of interest income and no deduction for the deemed dividend. Dana has a \$10,000 dividend and cannot deduct the deemed interest, which is personal.

Under §7872, the \$10,000 of forgone interest is treated as transferred from Bear Co. to Dana and then paid back as interest. Because Dana is a shareholder and not an employee, the transfer is a dividend: Bear Co. reports \$10,000 of interest income with no offsetting deduction, and Dana reports a \$10,000 dividend. Her deemed interest payment would be deductible only if it qualified under the normal rules, such as investment interest; spent on living expenses, it is personal interest.

```drawing
id: FIG-TCP-00369
# The same $10,000 is income twice and deducted by no one
text: A table. Bear Co. gives up $10,000, Bear Co.: No deduction; Dana: $10,000 dividend. Dana pays it back as interest, Bear Co.: $10,000 income; Dana: No deduction. Added to income, Bear Co.: $10,000; Dana: $10,000.
table | Bear Co. | Dana
- Bear Co. gives up $10,000 | No deduction | $10,000 dividend
- Dana pays it back as interest | $10,000 income | No deduction
- (total) Added to income | $10,000 | $10,000
[phone]
table $10,000 | Bear Co. | Dana
- Given up | No deduction | Dividend
- Paid back | Interest income | No deduction
- (total) Income | $10,000 | $10,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00237">

Dana, the sole shareholder of Bear Co., advances \$300,000 to the corporation and calls it a loan. Bear Co. deducts the payments it makes to her as interest, and it has ample E&P. Which of the following facts most supports treating the advance as debt rather than as a contribution to capital?

- Bear Co. repays the advance only when its earnings permit
  > Repayment that depends on earnings is a feature of equity. A real lender expects to be repaid whether or not the borrower has profits.
- Dana's advances are fourteen times Bear Co.'s total equity
  > A debt-to-equity ratio this high means Bear Co. is thinly capitalized, which points toward treating the advance as equity.
- Dana lets interest and principal go unpaid without protest
  > A repayment schedule that is not followed suggests Dana is acting as an owner rather than a creditor, which points toward equity.
- [o] The advance is due on a fixed date and bears a market rate
  > A fixed maturity date and a reasonable stated interest rate are terms an outside lender would require, so they support treating the advance as debt.

If the IRS treats the advance as equity, Bear Co.'s "interest" payments become nondeductible dividends and its repayments become distributions, taxable to Dana as dividends to the extent of Bear Co.'s E&P. The facts that support real debt are the ones an outside lender would insist on: a written note, a fixed maturity date, a reasonable stated rate, a repayment schedule that is followed, and a debt-to-equity ratio that is not excessive. Repayment only from earnings, thin capitalization, and ignored defaults all point toward equity.

</MultipleChoice>

#### When a Shareholder Loan Goes Bad {/* #when-a-shareholder-loan-goes-bad */}

<Picture name="worthless" />

The debt-or-equity question comes back if the corporation fails. A shareholder who made a real loan has a bad debt. A shareholder whose "loan" was really a contribution to capital has only more basis in worthless stock.

For an individual shareholder, a loan to the corporation is usually a **nonbusiness bad debt** (§166(d)). It is deductible only when it becomes wholly worthless, not when it is partly worthless, and it is treated as a **short-term capital loss**, however long the loan was outstanding. It is a business bad debt, deductible as an ordinary loss, only if the shareholder's dominant motive for the loan was to protect a trade or business, such as a job as the corporation's employee, rather than an investment (*United States v. Generes*, 1972). Even then, a shareholder who lends to protect a job gets little from it: for an employee, the deduction is a miscellaneous itemized deduction (*Graves v. Commissioner*, T.C. Memo. 2004-140), which individuals can no longer take. Debt issued as a corporate bond in registered form or with interest coupons is a security instead, and its worthlessness is a capital loss under §165(g). Section 166(d) does not apply to a corporation, so a corporate shareholder's worthless loan is an ordinary deduction.

Stock that becomes worthless also produces a capital loss, treated as a sale on the last day of the tax year (§165(g)), long-term if the stock was held more than a year by then. Section 1244 can make part of a loss on qualifying small business stock ordinary, but it applies only to stock, never to a loan.

The facts of [*Generes*](https://www.law.cornell.edu/supremecourt/text/405/93) show how the motive is weighed. Allen Generes owned 44% of a family construction company, for which he had paid about \$39,000. He was also its president, worked there six to eight hours a week, and had a salary of \$12,000. He had guaranteed the company's bonds, and when it defaulted on two projects in 1962, he had to pay about \$162,000, which the company never paid back. He deducted it as a business bad debt, and testified that he had signed only to protect his job. The Supreme Court held that the business motive has to be the dominant one, not merely a significant one. Set against his investment in the company and his family's place in it, a salary that the Court put at about \$7,000 after tax could not reasonably have been his main reason, so the loss was a nonbusiness bad debt.

> **Example:** Dana owns all of Bear Co.'s stock (basis \$80,000, held 6 years) and lent it \$100,000 under a written loan agreement. Her \$30,000 salary from Bear Co. is small beside her investment, so her dominant motive for the loan was protecting the investment. In 2026, Bear Co. fails, and both the loan and the stock become worthless. Ignoring §1244, Dana has a **\$100,000 short-term capital loss** on the loan and an **\$80,000 long-term capital loss** on the stock.

So a shareholder who chooses between lending money and buying more stock is also choosing how a loss would be treated:

| | Loan | Stock |
|---|---|---|
| **Paid while the company runs** | Interest, which the corporation deducts | Dividends, which it cannot deduct |
| **Money returned to the owner** | Repayment of principal, not income | A distribution, a dividend to the extent of E&P unless it qualifies as a redemption treated as a sale |
| **If the company fails** | Nonbusiness bad debt: short-term capital loss | Capital loss, except for the part that §1244 makes ordinary |

> **Example:** Reed, who is single, paid \$40,000 for Honey Corp.'s stock, which qualifies under §1244, and lent it \$100,000. Honey fails, and he loses all \$140,000. The \$40,000 loss on the stock is ordinary, and the \$100,000 loss on the loan is capital. If he had put in all \$140,000 for qualifying stock, **\$50,000** of the loss would be ordinary in that year, and \$90,000 would be capital. With no capital gains, Reed could deduct only \$3,000 of the capital loss a year against his other income.

```drawing
id: FIG-TCP-01165
# Reed loses $140,000 either way, but not the same kind
text: Two bars of Reed's $140,000 loss when Honey Corp. fails. With $40,000 of stock and a $100,000 loan, $40,000 is an ordinary loss under Section 1244 and $100,000 is a capital loss. With all $140,000 in stock, $50,000 is ordinary and $90,000 is capital.
stack max=140000 With $40,000 of stock and a $100,000 loan
- green 40000 $40,000 ;; Ordinary loss
- gray 100000 $100,000 ;; Capital loss
stack max=140000 With all $140,000 in stock
- green 50000 $50,000 ;; Ordinary loss
- gray 90000 $90,000 ;; Capital loss
```

<MultipleChoice id="MCQ-TCP-00238">

Casey, who is single and works full time for an unrelated employer, owns all of the stock of Grizzly Inc. Three years ago, she lent Grizzly \$60,000 under a written agreement with a fixed maturity date and a market interest rate. Grizzly made every payment on time until 2026, when it became insolvent and the loan and the stock became wholly worthless. How should Casey treat the worthless loan on her 2026 return?

- As a \$50,000 ordinary loss and a \$10,000 capital loss
  > This applies §1244, which can make up to \$50,000 of a single taxpayer's loss on small business stock ordinary. Section 1244 covers stock, not loans.
- As a \$60,000 ordinary business bad debt deduction
  > A business bad debt requires a dominant business motive, such as protecting a job with the corporation. Casey works elsewhere, so the loan protected her investment.
- As a \$60,000 long-term capital loss
  > This gives the loss a holding period. A nonbusiness bad debt is a short-term capital loss however long the loan was outstanding.
- [o] As a \$60,000 short-term capital loss
  > The loan is real debt, and Casey's motive was to protect her investment, so it is a nonbusiness bad debt, which §166(d) treats as a short-term capital loss.

The loan has the features of real debt (a written agreement, a fixed maturity date, a market rate, and payments made on time), so it is a debt, not a contribution to capital. Casey is an individual, and with a full-time job elsewhere her dominant motive for lending to Grizzly was to protect her investment, not a trade or business. The loan is therefore a nonbusiness bad debt: deductible only when wholly worthless, as it is in 2026, and treated as a \$60,000 short-term capital loss. Her worthless stock is a separate loss, a capital loss on the last day of 2026, unless §1244 makes part of it ordinary.

```drawing
id: FIG-TCP-00371
# How Casey's loan ends up as a short-term capital loss
text: Questions in order. Was the advance real debt? If no: Part of the cost of the stock. Was lending it part of a trade or business? If yes: Ordinary deduction. Is it wholly worthless? If no: Nothing yet. At the end: $60,000 short-term capital loss.
fork
- Was the advance real debt? | No > Part of the cost of the stock
- Was lending it part of a trade or business? | Yes > Ordinary deduction
- Is it wholly worthless? | No > Nothing yet
- (end) $60,000 short-term capital loss
```

</MultipleChoice>

---

## Consolidated Tax Returns {/* #consolidated-tax-returns */}

<Picture name="one-return-many-companies" />

An **affiliated group** (a common parent corporation and the subsidiaries in which it and the other members own at least 80% of the vote and value) may elect to file one consolidated Form 1120 in place of separate returns. One member's losses then offset another member's income, and gains on sales between members are deferred until the group deals with an outsider. Who may file, the election, the computation of consolidated taxable income, and consolidated NOLs are covered in [Consolidated Returns](./consolidated-returns.md), and the elimination of intercompany transactions, with a full worked case, in [Intercompany Transactions in Consolidated Returns](./intercompany-transactions-in-consolidated-returns.md).

---

## International Tax Issues {/* #international-tax-issues */}

The TCP blueprint tests general concepts of sourcing and allocating income, not specific foreign laws or treaties. Four ideas carry most questions: where income comes from, how a foreign corporation with U.S. income is taxed, how a U.S. corporation is taxed on a controlled foreign corporation, and how the foreign tax credit is limited.

### Sourcing of Income {/* #sourcing-of-income */}

<Picture name="foreign-tax-baskets" />

The **source** of income decides which country has the first claim to tax it. A U.S. corporation is taxed on its worldwide income, so for it sourcing matters mainly for the foreign tax credit limitation. For a foreign corporation, sourcing decides whether the United States can tax the income at all.

| Income type | Source |
|---|---|
| **Compensation for services** | Where the services are **performed** |
| **Rents and royalties** | Where the property is **located or used** |
| **Interest** | **Residence** of the payer |
| **Dividends** | **Country of incorporation** of the paying corporation |
| **Purchased inventory** | Where **title passes** |
| **Inventory the seller produces** | Where the **production** takes place |
| **Other personal property** | Generally the **residence** of the seller |

One exception applies only to the foreign tax credit limitation. For tax years beginning after 2025, a U.S. company that sells goods it produces in the United States through an **office in another country** may treat the income that belongs to that office as foreign-source, up to **50%** of the income from those sales. The goods must be sold for use outside the United States. Without a foreign office, all of the income stays U.S.-source.

For each kind of income, only the one fact beside it in the table matters. Everything else in the story, such as where the customer is or where the money is deposited, does not count.

> **Example:** Panda Industries, a foreign corporation that makes bike parts, receives four payments from U.S. companies.
>
> - **\$50,000 for testing bike frames** in its laboratory at home. The work is done abroad, so the income is foreign-source, and the United States cannot tax it.
> - **\$50,000 for the use of a gear it patented**, on bikes built in Texas. The patent is used here, so the royalty is U.S.-source.
> - **\$20,000 of interest** on a U.S. corporation's bonds. The payer resides here, so the interest is U.S.-source.
> - **\$30,000 of dividends** from a U.S. corporation. The payer was incorporated here, so the dividends are U.S.-source.
>
> The first two payments are the same amount from the same customer, and only one of them can be taxed here.

```drawing
id: FIG-TCP-01167
# One fact puts each payment on its side of the border
text: Testing, $50,000, is foreign-source because the work is done abroad. The royalty, $50,000, the interest, $20,000, and the dividends, $30,000, are U.S.-source, so $100,000 can be taxed in the United States.
svg h=390
<g><picture name="bike-design" x="220" y="230" width="230" height="210" /><text x="220" y="300" text-anchor="middle" font-weight="500">Testing</text><text class="ax" x="220" y="350" text-anchor="middle">$50,000, foreign</text></g>
<path d="M470 10V370" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 12" />
<g><picture name="patent-seal-vault" x="730" y="230" width="230" height="210" /><text x="730" y="300" text-anchor="middle" font-weight="500">Royalty</text><text class="ax" x="730" y="350" text-anchor="middle">$50,000, U.S.</text></g>
<g><picture name="bond" x="1090" y="230" width="220" height="200" /><text x="1090" y="300" text-anchor="middle" font-weight="500">Interest</text><text class="ax" x="1090" y="350" text-anchor="middle">$20,000, U.S.</text></g>
<g><picture name="shares" x="1450" y="230" width="220" height="200" /><text x="1450" y="300" text-anchor="middle" font-weight="500">Dividends</text><text class="ax" x="1450" y="350" text-anchor="middle">$30,000, U.S.</text></g>
[phone]
table Payment | Amount | Source
- Testing | $50,000 | Foreign
- Royalty | 50,000 | __U.S.__
- Interest | 20,000 | __U.S.__
- Dividends | 30,000 | __U.S.__
```

The same facts decide for a U.S. corporation. If Koala Inc. sends an employee to Japan to train a customer, the fee is from Japan, because the work is done there. If it rents a warehouse in Peru to a U.S. tenant, the rent is from Peru. But if a customer in Ohio pays Koala interest on an overdue bill, the interest is from the United States, even if it goes into a bank account in Peru.

<MultipleChoice id="MCQ-TCP-00239">

Bear Co., a U.S. corporation, earns the following items during the year. Which of them is foreign-source income?

- [o] Royalties from a Canadian company for a patent used only in Canada
  > Royalties are sourced where the property is used. The patent is used only in Canada, so the royalties are foreign-source.
- Interest on a U.S. corporation's bonds held by Bear Co.'s London office
  > Interest is sourced by the residence of the payer. A U.S. corporation pays it, so it is U.S.-source wherever the bonds are held.
- Fees for engineering work done in Ohio for a customer in Germany
  > Compensation for services is sourced where the services are performed. The work was done in Ohio, so the fees are U.S.-source.
- Dividends from a U.S. company that earns all of its income in Mexico
  > Dividends are sourced by the paying corporation's country of incorporation. The payer is a U.S. company, so the dividends are U.S.-source.

The source rules look at a different fact for each kind of income: where services are performed, where property is used, where the payer resides, or where the paying corporation is incorporated. Only the royalties have a foreign source, because the patent is used in Canada. Where the customer is, where the bonds are held, and where the dividend payer earns its income do not change the result.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00240">

Bear Co., a U.S. corporation, has the following gross profit from inventory sales in 2026:

| Sale | Gross profit |
|---|---:|
| Goods Bear Co. manufactures at its plant in Mexico, sold to U.S. customers with title passing in the United States | \$300,000 |
| Goods bought from U.S. suppliers, sold to customers in Japan with title passing in Japan | 200,000 |
| Goods bought from a Korean supplier, sold to U.S. customers with title passing in the United States | 100,000 |
| Goods Bear Co. manufactures in Ohio, shipped to customers in Germany with title passing in Germany | 250,000 |

What amount of this gross profit is foreign-source income?

- \$200,000
  > This sources the goods Bear Co. manufactures by the seller's residence, the rule for other personal property. Inventory the seller produces is sourced where production takes place, so the Mexican goods are foreign-source.
- \$400,000
  > This sources purchased inventory by where Bear Co. bought it. Purchased inventory is sourced where title passes to the buyer, so the Japanese sales are foreign-source and the Korean goods are U.S.-source.
- \$450,000
  > This sources all of the inventory by where title passes. That rule is for purchased inventory; inventory Bear Co. produces is sourced where it is produced.
- [o] \$500,000
  > The goods made in Mexico (\$300,000) are foreign-source because they are produced abroad, and the goods sold with title passing in Japan (\$200,000) are foreign-source purchased inventory.

Two rules apply. Purchased inventory is sourced where title passes, and inventory the seller produces is sourced where production takes place. The goods made in Mexico are foreign-source even though title passes in the United States: \$300,000. The goods bought in the United States and sold with title passing in Japan are foreign-source: \$200,000. The goods bought from Korea are U.S.-source because title passes in the United States, and the goods made in Ohio are U.S.-source even though they are sold in Germany. Foreign-source gross profit is \$300,000 + \$200,000 = \$500,000.

```drawing
id: FIG-TCP-00373
# Bought goods follow the title, made goods follow the plant
text: A table. Made in Mexico, What decides: The plant; Foreign: $300,000. Bought, sold in Japan, What decides: The title; Foreign: 200,000. Bought in Korea, sold here, What decides: The title; Foreign: 0. Made in Ohio, sold in Germany, What decides: The plant; Foreign: 0. Foreign source, Foreign: $500,000.
table Goods | What decides | Foreign
- Made in Mexico | The plant | $300,000
- Bought, sold in Japan | The title | 200,000
- Bought in Korea, sold here | The title | 0
- Made in Ohio, sold in Germany | The plant | 0
- (total) Foreign source | | $500,000
[phone]
table Goods | Decides | Foreign
- Made in Mexico | Plant | $300,000
- Sold in Japan | Title | 200,000
- From Korea | Title | 0
- Made in Ohio | Plant | 0
- (total) Total | | $500,000
```

</MultipleChoice>

### A Foreign Corporation With U.S. Operations {/* #a-foreign-corporation-with-us-operations */}

A foreign corporation pays U.S. tax on two kinds of U.S. income, and in different ways:

| Income | How it is taxed |
|---|---|
| **Effectively connected income (ECI)**, from a U.S. trade or business | Net basis at the regular **21%** rate, plus a **30% branch profits tax** on earnings the U.S. branch does not reinvest (a treaty may reduce it) |
| **Fixed, determinable, annual, or periodic (FDAP) income** that is not ECI, such as dividends, interest, rents, and royalties | **30%** of the gross amount, collected through withholding by the U.S. payer (a treaty may reduce the rate) |

<Picture name="passport" />

The branch profits tax approximates the dividend withholding tax a U.S. subsidiary's foreign parent would pay. Its base is the branch's **dividend equivalent amount**: its effectively connected earnings and profits for the year, after U.S. income tax, reduced by any increase in its **U.S. net equity** (earnings reinvested in U.S. branch assets) or increased by any decrease.

> **Example:** In 2027, Panda Industries, whose country has no tax treaty with the United States, opens a repair shop in Ohio. The shop has \$900,000 of sales and \$500,000 of costs, and Panda puts \$116,000 of its earnings into new tools for the shop.
>
> - **Regular tax:** 21% × (\$900,000 - \$500,000) = \$84,000
> - **Earnings after tax:** \$400,000 - \$84,000 = \$316,000
> - **Dividend equivalent amount:** \$316,000 - \$116,000 = \$200,000
> - **Branch profits tax:** 30% × \$200,000 = \$60,000
> - **Total U.S. tax:** \$84,000 + \$60,000 = **\$144,000**

```drawing
id: FIG-TCP-01168
# The second tax falls only on what leaves the shop
text: The shop has $316,000 of earnings after the regular tax. The $116,000 put into new tools is not taxed again. The other $200,000 bears the 30% branch profits tax, which is $60,000.
stack max=316000 The shop's earnings after the 21% tax: $316,000
- gray 116000 $116,000 ;; New tools // for the shop
- green 200000 __$200,000__ ;; Taxed again at 30%: $60,000
```

FDAP income works the other way. No costs come off, and the foreign corporation usually files no return for it: the payer withholds the 30% and sends it to the IRS, and a payer that fails to withhold is liable for the tax itself.

Under most treaties, a foreign corporation's business profits are taxable in the United States only if they are attributable to a **permanent establishment (PE)**. A PE is a fixed place of business through which the enterprise carries on business, such as an office, branch, factory, or workshop. A construction site that lasts longer than a period set by the treaty, or a dependent agent who habitually concludes contracts in the corporation's name, also creates one. Activities that are only preparatory or auxiliary, such as storing goods, displaying them, or purchasing, generally do not.

<MultipleChoice id="MCQ-TCP-00241">

For 2026, the U.S. branch of Kodiak AG, a foreign corporation resident in a country with no income tax treaty with the United States, has \$500,000 of effectively connected taxable income, \$395,000 of effectively connected E&P after U.S. income tax, and a \$195,000 increase in U.S. net equity. Kodiak AG also receives \$100,000 of dividends from a U.S. corporation, unconnected with the branch. What is Kodiak AG's total U.S. tax for 2026?

- \$135,000
  > This leaves out the branch profits tax. The \$200,000 of branch earnings that were not reinvested is taxed at 30%, adding \$60,000.
- \$165,000
  > This leaves out the tax on the dividends. Dividends not connected with the branch are FDAP income, taxed at 30% of the gross amount through withholding.
- [o] \$195,000
  > \$105,000 of regular tax (21% × \$500,000), plus a \$60,000 branch profits tax (30% × \$200,000), plus \$30,000 withheld on the dividends (30% × \$100,000).
- \$253,500
  > This applies the branch profits tax to all \$395,000 of effectively connected E&P. Earnings reinvested in the branch's U.S. net equity are not part of the dividend equivalent amount.

Kodiak AG pays three taxes. Its effectively connected income is taxed on a net basis at 21%: \$105,000. The branch profits tax applies to the dividend equivalent amount, \$395,000 - \$195,000 = \$200,000, at 30% with no treaty to reduce it: \$60,000. The dividends are FDAP income not connected with the branch, so the U.S. payer withholds 30% of the gross \$100,000: \$30,000. The total is \$195,000.

```drawing
id: FIG-TCP-00374
# Kodiak AG pays three U.S. taxes, not one
text: A bar. Total U.S. tax for 2026: $195,000: $105,000 (21% of the branch's income), $60,000 (branch profits tax) and $30,000 (30% of dividends).
stack max=195000 Total U.S. tax for 2026: $195,000
- gray 105000 $105,000 ;; 21% of the branch's income
- green 60000 $60,000 ;; Branch profits tax
- dark 30000 $30,000 ;; 30% of // dividends
```

</MultipleChoice>

#### What the 30% Tax Does Not Reach {/* #what-the-30-tax-does-not-reach */}

<Picture name="foreign-investor-bond" />

The 30% tax on FDAP income is broad, but it has gaps that matter to a foreign corporation without a U.S. business, and real estate is taxed under a separate regime.

**Portfolio interest.** Interest on debt in registered form, which includes most corporate bonds and U.S. Treasury securities, is exempt when paid to a foreign corporation (§881(c)). The exemption does not apply if the recipient owns 10% or more of the payer's voting stock, is a bank lending in the ordinary course of its business, or is a CFC receiving interest from a related person. Interest on deposits with U.S. banks is exempt as well. Dividends have no such exemption.

**Capital gains.** Gains from selling stock, bonds, and other personal property are not FDAP income. A foreign corporation pays no U.S. tax on them unless they are effectively connected with a U.S. trade or business.

**U.S. real property.** Under the Foreign Investment in Real Property Tax Act (FIRPTA, §897), gain on a U.S. real property interest (U.S. land and buildings, and generally stock of a U.S. corporation at least half of whose assets are U.S. real property) is taxed as ECI at 21%, even if the seller has no U.S. business. To collect the tax, the buyer must withhold **15% of the amount realized**, not of the gain (§1445), and the seller credits the withholding against its tax on its U.S. return.

> **Example:** Sun Bear SA, a foreign corporation with no U.S. business, sells U.S. land it held for investment to Bear Co. for \$2,000,000. Its basis in the land is \$1,500,000. Bear Co. withholds 15% × \$2,000,000 = \$300,000. Sun Bear SA owes 21% × \$500,000 = \$105,000 on its U.S. return and recovers the other \$195,000 as a refund.

<MultipleChoice id="MCQ-TCP-00242">

Moon Bear Ltd., a foreign corporation resident in a country that has no income tax treaty with the United States, has no U.S. trade or business. It owns 5% of the voting stock of Bear Co., a U.S. corporation. In 2026, it has the following U.S.-source items:

| Item | Amount |
|---|---:|
| Dividends from Bear Co. | \$200,000 |
| Interest on Bear Co. bonds issued in registered form | 150,000 |
| Interest on deposits at a U.S. bank | 40,000 |
| Royalties for a patent used in the United States | 100,000 |
| Gain on the sale of stock of Grizzly Inc., which owns no real property | 300,000 |

What is Moon Bear Ltd.'s total U.S. tax on these items?

- [o] \$90,000
  > Only the dividends and the royalties are taxed, at 30% of \$300,000. The bond interest is portfolio interest, the deposit interest is exempt, and the stock gain is not FDAP income.
- \$102,000
  > This taxes the bank deposit interest. Interest on deposits with U.S. banks is exempt when it is not effectively connected with a U.S. business.
- \$135,000
  > This taxes the bond interest. Interest on registered debt paid to a foreign corporation that owns less than 10% of the payer's voting stock is exempt portfolio interest.
- \$180,000
  > This taxes the gain on the Grizzly stock. A foreign corporation's capital gains are not FDAP income, and stock of a corporation with no real property is not a U.S. real property interest.

The 30% tax reaches the dividends and the royalties: the dividends come from a U.S. corporation, and the royalties are for a patent used in the United States. The interest on Bear Co.'s registered bonds is portfolio interest, because Moon Bear Ltd. owns less than 10% of Bear Co.'s voting stock and is not a bank or a CFC, and interest on U.S. bank deposits is exempt. The gain on the Grizzly stock is not FDAP income and is not effectively connected, so it is not taxed. The tax, collected through withholding by the payers, is 30% × (\$200,000 + \$100,000) = \$90,000.

```drawing
id: FIG-TCP-00375
# Only two of the five items bear the 30% tax
text: A table. Dividends, Why: Paid by a U.S. corporation; Tax: $60,000. Royalties, Why: Patent used here; Tax: 30,000. Registered bonds, Why: Owns under 10% of Bear Co.; Tax: 0. Bank deposits, Why: Exempt; Tax: 0. Gain on stock, Why: Not FDAP income; Tax: 0. Total, Tax: $90,000.
table From the United States | Why | Tax
- Dividends | Paid by a U.S. corporation | $60,000
- Royalties | Patent used here | 30,000
- Registered bonds | Owns under 10% of Bear Co. | 0
- Bank deposits | Exempt | 0
- Gain on stock | Not FDAP income | 0
- (total) Total | | $90,000
[phone]
table Item | Why | Tax
- Dividends | U.S. payer | $60,000
- Royalties | Used here | 30,000
- Bonds | Under 10% | 0
- Deposits | Exempt | 0
- Stock gain | Not FDAP | 0
- (total) Total | | $90,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00243">

Panda Ltd., a foreign corporation with no U.S. trade or business, sells land in Texas that it has held for investment for 10 years to Polar Inc., a U.S. corporation, for \$1,500,000. Panda Ltd.'s basis in the land is \$900,000, and it has not obtained a withholding certificate from the IRS. What amount must Polar withhold from its payment to Panda Ltd.?

- \$0
  > This treats the gain like a gain on stock, which a foreign corporation without a U.S. business does not pay tax on. Under FIRPTA, gain on U.S. real property is taxed whether or not the seller has a U.S. business.
- \$90,000
  > This withholds 15% of the \$600,000 gain. FIRPTA withholding is 15% of the amount realized, which the buyer knows even when it does not know the seller's basis.
- \$126,000
  > This is Panda Ltd.'s tax on the gain, 21% × \$600,000, which it reports on its own U.S. return. The buyer withholds a flat 15% of the amount realized, and Panda Ltd. credits it against that tax.
- [o] \$225,000
  > Polar must withhold 15% of the \$1,500,000 amount realized and remit it to the IRS.

Under FIRPTA, Panda Ltd.'s \$600,000 gain on U.S. land is taxed as effectively connected income, at 21%, or \$126,000, even though Panda Ltd. has no U.S. business. To make sure the tax is paid, the buyer withholds 15% of the amount realized: 15% × \$1,500,000 = \$225,000. Panda Ltd. files a U.S. return, credits the \$225,000 against its \$126,000 tax, and receives a refund of \$99,000.

```drawing
id: FIG-TCP-00376
# Polar withholds on the price, not on the gain
text: Bars to compare. Polar withholds 15% of the $1,500,000 price: $225,000. Panda Ltd. owes 21% of the $600,000 gain: $126,000 (tax) and $99,000 (refund).
stack max=225000 Polar withholds 15% of the $1,500,000 price
- green 225000 $225,000
stack max=225000 Panda Ltd. owes 21% of the $600,000 gain
- gray 126000 $126,000 ;; Tax
- (hatch) 99000 $99,000 ;; Refund
```

</MultipleChoice>

### A U.S. Corporation With Foreign Operations: Branch or Subsidiary {/* #a-us-corporation-with-foreign-operations-branch-or-subsidiary */}

A U.S. corporation can operate abroad through a **branch** (an unincorporated office of the U.S. company) or a **subsidiary** (a foreign corporation it owns). The choice changes when the income is taxed in the United States.

| Feature | Foreign branch | Foreign subsidiary |
|---|---|---|
| **Legal status** | Part of the U.S. corporation | Separate foreign corporation |
| **U.S. tax on earnings** | Included on the U.S. return as earned | Not taxed as earned, except for Subpart F income and net CFC tested income (below) |
| **Losses** | Reduce U.S. taxable income currently | Stay in the subsidiary |
| **Foreign tax credit** | Direct credit for foreign taxes the branch pays | Deemed-paid credit only for taxes tied to Subpart F and net CFC tested income inclusions |
| **Actual dividends to the U.S. parent** | Not applicable | Foreign-source portion generally eligible for a **100% DRD** (§245A) if the parent owns at least 10% |

<Picture name="branch-abroad" />

> **Example:** Cub Entertainment operates in Country X through a branch that earns \$1,000,000 and pays \$150,000 of Country X tax. Cub includes the \$1,000,000 on its U.S. return and claims a foreign tax credit for the \$150,000, subject to the limitation below. If Cub had used a subsidiary instead, the \$1,000,000 would not appear on Cub's return as earned. Cub would include only its share of any Subpart F income and net CFC tested income, and a later dividend would generally qualify for the 100% DRD.

The §245A deduction has conditions. The recipient must be a domestic C corporation that owns at least 10% of the foreign corporation's vote or value, whether or not the foreign corporation is a CFC, and it must hold the stock for **more than 365 days** during the 731-day period that begins 365 days before the ex-dividend date. The deduction covers only the foreign-source portion of the dividend. A foreign-source dividend from a foreign corporation that fails these tests gets no DRD at all: the 50% and 65% DRDs apply to dividends from domestic corporations, not to a foreign corporation's foreign earnings.

**Which one costs less?** A branch is usually better while the new operation loses money, since its losses reduce U.S. tax at once. A subsidiary is usually better once it earns steady profits, since a C corporation deducts 40% of the subsidiary's tested income (see [Controlled Foreign Corporations](#controlled-foreign-corporations)).

> **Example:** Koala Inc., a U.S. corporation with plenty of other income, opens shops in Japan. They lose \$300,000 in 2027 and make \$500,000 in 2028: \$100,000 of interest, which is Subpart F income, and \$400,000 from the shops, which is tested income. In 2029, they only send cash home. Foreign taxes are ignored.
>
> | U.S. tax on the shops | Branch | Subsidiary |
> |---|---:|---:|
> | 2027: the loss | (\$63,000) | \$0 |
> | 2028: 21% of \$500,000, or of \$340,000 | 105,000 | 71,400 |
> | 2029: the cash | 0 | 0 |
> | **Three years** | **\$42,000** | **\$71,400** |
>
> The subsidiary's \$340,000 is the \$100,000 of Subpart F income plus \$400,000 less the 40% deduction of \$160,000. After three years the branch is ahead, but only because of its loss. One more year like 2028 makes the totals \$147,000 and \$142,800, and the subsidiary is ahead from then on.

Starting with a branch and moving it into a subsidiary once it makes money does not get the best of both. When a U.S. corporation transfers substantially all of a foreign branch's assets to a foreign corporation in which it owns at least 10%, the losses it deducted for the branch, less any income the branch has earned since, are generally added back to its income (§91).

<MultipleChoice id="MCQ-TCP-00244">

In 2026, Bear Co., a domestic C corporation, receives three dividends paid entirely out of foreign corporations' earnings outside the United States: \$300,000 from Polar SA (not a CFC), 40% owned for six years; \$50,000 from Grizzly AG, 30% owned from two months before the dividend until one month after it; and \$20,000 from Panda Ltd., 5% owned for many years. What is Bear Co.'s dividends-received deduction for these dividends?

- [o] \$300,000
  > Only the Polar SA dividend qualifies for the 100% §245A deduction. Bear Co. held the Grizzly AG stock for only three months, and its 5% stake in Panda Ltd. is below 10%.
- \$310,000
  > This gives the Panda Ltd. dividend the 50% DRD for a less-than-20%-owned payer. That DRD applies to dividends from domestic corporations, not to a foreign corporation's foreign earnings.
- \$320,000
  > This allows §245A on the Panda Ltd. dividend. The deduction requires the domestic corporation to own at least 10% of the foreign corporation.
- \$350,000
  > This allows §245A on the Grizzly AG dividend. Bear Co. must hold the stock more than 365 days in the 731-day period around the ex-dividend date, and it held it about three months.

Section 245A allows a 100% DRD for the foreign-source portion of a dividend that a domestic C corporation receives from a foreign corporation it owns at least 10% of, if it meets the holding period. The Polar SA dividend qualifies; a CFC is not required. The Grizzly AG stock was held about three months in all, far short of 365 days, and the Panda Ltd. stake is only 5%, so those dividends are fully taxable. Bear Co.'s DRD is \$300,000.

```drawing
id: FIG-TCP-00377
# Each dividend has to pass two tests
text: A table. Polar SA, 10% or more?: 40%; Held over 365 days?: 6 years; Deduction: $300,000. Grizzly AG, 10% or more?: 30%; Held over 365 days?: 3 months; Deduction: 0. Panda Ltd., 10% or more?: 5%; Held over 365 days?: Many years; Deduction: 0.
table Payer | 10% or more? | Held over 365 days? | Deduction
- Polar SA | 40% | 6 years | $300,000
- Grizzly AG | 30% | __=yellow 3 months__ | 0
- Panda Ltd. | __=yellow 5%__ | Many years | 0
[phone]
table Payer | Stake | Held | Deducted
- Polar | 40% | 6 years | $300,000
- Grizzly | 30% | __=yellow 3 months__ | 0
- Panda | __=yellow 5%__ | Years | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00245">

In 2026, Bear Co., a U.S. corporation, has \$800,000 of taxable income from its U.S. operations. It also begins operating in Country Y, where the new operation has a \$200,000 loss for the year and pays no foreign tax. Bear Co. has no other foreign operations. What is Bear Co.'s 2026 U.S. taxable income if the Country Y operation is a branch, and if it is instead a foreign subsidiary that Bear Co. wholly owns, respectively?

- \$600,000; \$600,000
  > This lets the subsidiary's loss reduce Bear Co.'s income too. A foreign subsidiary is a separate corporation, and its loss stays in the subsidiary.
- [o] \$600,000; \$800,000
  > A branch is part of Bear Co., so its loss reduces U.S. taxable income currently. A foreign subsidiary's loss stays in the subsidiary.
- \$800,000; \$600,000
  > This reverses the two rules. The branch's loss flows into Bear Co.'s return as it is incurred, and the subsidiary's does not.
- \$800,000; \$800,000
  > This keeps the branch's loss off Bear Co.'s return as well. A foreign branch is an unincorporated part of the U.S. corporation, so its results are included as they arise.

A foreign branch is an unincorporated office of Bear Co., so its income and losses go on Bear Co.'s return as they arise: \$800,000 - \$200,000 = \$600,000. A foreign subsidiary is a separate foreign corporation. Its earnings are not taxed to Bear Co. as earned (apart from Subpart F income and NCTI), and its losses stay in the subsidiary, so Bear Co.'s taxable income stays at \$800,000. That is one reason a new foreign operation expected to lose money is often started as a branch.

</MultipleChoice>

### Controlled Foreign Corporations {/* #controlled-foreign-corporations */}

<Picture name="globe" />

A **controlled foreign corporation (CFC)** is a foreign corporation in which **U.S. shareholders** together own more than **50%** of the vote or value. A U.S. shareholder is a U.S. person owning at least **10%** of the vote or value. The order of the two steps matters: first keep only the U.S. owners with at least 10%, then ask whether those owners together have more than half.

> **Example:** A company in Peru is owned 28% by Grizzly Inc., a U.S. corporation, 24% by Kenji and 8% by Ana, who are U.S. citizens not related to anyone else here, and 40% by people in Peru. Ana has less than 10%, so she is not a U.S. shareholder. Grizzly and Kenji together have 28% + 24% = **52%**, so the company is a CFC.

```drawing
id: FIG-TCP-01169
# Only the two green owners count
text: Grizzly Inc. owns 28% and Kenji owns 24%, which is 52% together, more than half. Ana's 8% is left out, and people in Peru own the other 40%.
stack max=100 Who owns the company in Peru
- green 28 28% ;; Grizzly Inc.
- green 24 24% ;; Kenji
- (hatch) 8 8% ;; Ana
- gray 40 40% ;; People in Peru
```

Two regimes make a U.S. shareholder include a CFC's income currently, whether or not the CFC pays a dividend:

- **Subpart F income** is mainly passive and easily moved income, such as dividends, interest, rents, and royalties, plus certain sales and services income from related-party deals. If Grizzly Inc. makes canoes in the United States and sells them to its CFC, which only resells them in other countries, the CFC's profit on them is usually Subpart F income. It is taxed in full, with no special deduction.
- **Net CFC tested income (NCTI)** picks up most of the CFC's remaining income. OBBBA renamed this inclusion (formerly global intangible low-taxed income, or GILTI) for tax years beginning after December 31, 2025, and repealed the old exclusion for a deemed 10% return on the CFC's tangible assets. A domestic C corporation deducts **40%** of its NCTI inclusion under §250, and it may credit **90%** of the foreign taxes tied to the inclusion. An individual shareholder includes the same kinds of income but generally does not get the 40% deduction.

> **Example:** Bear Co. owns 100% of Bear GmbH, a CFC that earns \$1,000,000 of tested income and, to keep things simple, pays no foreign tax. Bear Co. includes \$1,000,000 of NCTI, deducts 40% (\$400,000), and pays 21% × \$600,000 = **\$126,000**, an effective rate of 12.6%. When Bear GmbH later distributes those earnings, they are previously taxed and are not taxed again. If Bear GmbH had paid foreign tax, Bear Co. would also include the tax as a §78 gross-up and claim a credit for 90% of it.

```drawing
id: FIG-TCP-00050
# Bear Co. pays tax on 60% of what Bear GmbH earns
text: Of Bear GmbH's $1,000,000 of tested income, Bear Co. deducts 40%, or $400,000, and pays the 21% tax on the other $600,000, which is $126,000.
stack max=1000000
- green 600000 $600,000 ;; Taxed at 21%: $126,000
- (hatch) 400000 $400,000 ;; Deducted
```

Older study materials describe the rules for tax years that began before 2026:

| | Before 2026 (GILTI) | 2026 and later (NCTI) |
|---|---|---|
| **Deduction for a C corporation** | 50% | 40% |
| **Share of the foreign tax that can be credited** | 80% | 90% |
| **10% return on tangible assets** | Left out | Included |

**With foreign tax.** The gross-up and the credit work in two steps: add the foreign tax back to income, and then credit 90% of it.

> **Example:** Grizzly Inc., a domestic C corporation, owns 80% of Grizzly Europe Corp., a CFC. Its share of the CFC's tested income is \$540,000 after \$60,000 of foreign income tax.
>
> - **Inclusion with the gross-up:** \$540,000 + \$60,000 = \$600,000
> - **After the 40% deduction:** \$600,000 - \$240,000 = \$360,000
> - **U.S. tax before the credit:** 21% × \$360,000 = \$75,600
> - **Credit:** 90% × \$60,000 = \$54,000
> - **U.S. tax:** \$75,600 - \$54,000 = **\$21,600**
>
> The other \$6,000 of foreign tax is lost, because a credit for NCTI cannot be carried to another year.

```drawing
id: FIG-TCP-01170
# The credit takes off 90% of the foreign tax
text: A running total. U.S. tax before the credit, $75,600; the credit for 90% of the $60,000 of foreign tax, minus $54,000; U.S. tax left, $21,600.
bridge h=360 $
- (start) Tax before // the credit | 75600
- 90% of // $60,000 | -54000
- (total) U.S. tax | 21600
```

At a foreign rate of 14% or more, the credit usually takes the U.S. tax on NCTI down to zero, because 90% of 14% is 12.6%, the same as the U.S. rate after the 40% deduction.

**Can Congress tax a shareholder on money the corporation kept?** The Supreme Court allowed it in 2024, for a one-time tax that Congress placed in 2017 on the past profits of American-controlled foreign corporations. Charles and Kathleen Moore had invested \$40,000 in KisanKraft, a company in India, for 13% of its stock. It earned a great deal and distributed nothing to them, and their share of its profits came to about \$508,000 by the end of 2017. They paid \$14,729 of tax on it and sued for a refund. The Court held that Congress could attribute the corporation's income to its American shareholders and tax them on it ([*Moore v. United States*](https://www.supremecourt.gov/opinions/23pdf/22-800_jg6o.pdf)). Subpart F and the tax on tested income work the same way every year.

<Picture name="ship" />

OBBBA also renamed the related deduction for export income. A domestic C corporation that sells property or services to foreign customers deducts 33.34% of its **foreign-derived deduction eligible income (FDDEI)**, formerly called foreign-derived intangible income (FDII), for an effective rate of about 14%. On \$1,000,000 of such income, the deduction is \$333,400, and the tax is 21% × \$666,600 = \$139,986. So a C corporation's income from abroad can bear three rates: 21% on Subpart F income, about 14% on export income, and 12.6% on tested income before any credit.

<MultipleChoice id="MCQ-TCP-00246">

Each of the foreign corporations below has one class of stock. The shareholders named are U.S. persons who are not related to one another, and the rest of each corporation's stock is owned by foreign persons. Which of these corporations is a controlled foreign corporation?

- [o] Bear Co. owns 30%, and a U.S. citizen owns 25%
  > Both owners are U.S. shareholders because each owns at least 10%, and together they own 55%, more than half.
- Bear Co. owns 50%, and foreign persons own the rest
  > A CFC needs U.S. shareholders owning more than 50%. Exactly half is not enough.
- Bear Co. owns 44%, and two U.S. citizens own 8% each
  > The citizens each own less than 10%, so they are not U.S. shareholders and do not count. Only Bear Co.'s 44% counts.
- Six U.S. citizens own 9% each
  > U.S. persons own 54%, but none owns 10%, so none is a U.S. shareholder, and the corporation has no U.S. shareholders to count.

A foreign corporation is a CFC when U.S. shareholders together own more than 50% of its vote or value, and only a U.S. person owning at least 10% is a U.S. shareholder. Count only the 10% owners, then test whether their total exceeds 50%. Bear Co.'s 30% and the citizen's 25% make 55%. In the other three, the qualifying owners hold 50%, 44%, and 0%.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00247">

Bear Co., a domestic C corporation, owns 60% of the only class of stock of Bear GmbH, a CFC; foreign persons own the rest. In 2026, Bear GmbH earns \$200,000 of interest income that is Subpart F income and \$800,000 of tested income. It pays no foreign income tax and distributes nothing. By what amount do Bear GmbH's earnings increase Bear Co.'s 2026 taxable income?

- \$360,000
  > This applies the 40% §250 deduction to the Subpart F income too. The deduction is for NCTI; Subpart F income is included in full.
- [o] \$408,000
  > Bear Co. includes its 60% share of the Subpart F income, \$120,000, in full, plus its \$480,000 share of tested income less the 40% deduction, \$288,000.
- \$600,000
  > This leaves out the §250 deduction. A domestic C corporation deducts 40% of its NCTI inclusion.
- \$680,000
  > This includes all of Bear GmbH's income instead of Bear Co.'s 60% share. A U.S. shareholder includes only its pro rata share of the CFC's Subpart F income and tested income.

Bear GmbH is a CFC because Bear Co., a U.S. shareholder, owns more than 50%. Bear Co. includes its share of the CFC's Subpart F income and NCTI currently, even though nothing is distributed. Subpart F income: 60% × \$200,000 = \$120,000, with no deduction. NCTI: 60% × \$800,000 = \$480,000, less the 40% §250 deduction of \$192,000, or \$288,000. Taxable income increases by \$120,000 + \$288,000 = \$408,000, and the U.S. tax on it is 21% × \$408,000 = \$85,680. When Bear GmbH later distributes these earnings, they are previously taxed and are not taxed again.

```drawing
id: FIG-TCP-00380
# Only the tested income gets the 40% deduction
text: Bars to compare. Bear Co.'s 60% of the Subpart F income: $120,000 (all taxed). Bear Co.'s 60% of the tested income: $480,000: $288,000 (taxed) and $192,000 (deducted).
stack max=480000 Bear Co.'s 60% of the Subpart F income
- green 120000 $120,000 ;; All taxed
stack max=480000 Bear Co.'s 60% of the tested income: $480,000
- green 288000 $288,000 ;; Taxed
- (hatch) 192000 $192,000 ;; Deducted
```

</MultipleChoice>

### The Foreign Tax Credit Limitation {/* #the-foreign-tax-credit-limitation */}

A U.S. corporation can credit foreign income taxes against its U.S. tax, but only up to the U.S. tax on its foreign-source income. Otherwise high foreign taxes would reduce U.S. tax on U.S. income.

$$\text{FTC limitation} = \text{U.S. tax before credit} \times \frac{\text{Foreign-source taxable income}}{\text{Worldwide taxable income}}$$

The limitation is computed separately for each category (basket) of income, such as passive income, foreign branch income, general income, and NCTI. Excess credits carry back 1 year and forward 10 years, except that NCTI-basket credits cannot be carried at all. To find foreign-source taxable income, subtract from foreign-source gross income the expenses directly related to it plus a share of the expenses that relate to all income.

> **Example:** Bear Co. has \$3,000,000 of U.S.-source gross income and \$1,000,000 of foreign-source gross income. Expenses directly related to each are \$2,000,000 and \$400,000. Shared overhead of \$600,000 is apportioned by gross income: 25%, or \$150,000, to foreign sources.
>
> - Foreign-source taxable income: \$1,000,000 - \$400,000 - \$150,000 = **\$450,000**
> - U.S.-source taxable income: \$3,000,000 - \$2,000,000 - \$450,000 = **\$550,000**
> - U.S. tax before credit: 21% × \$1,000,000 = \$210,000
> - FTC limitation: \$210,000 × \$450,000 / \$1,000,000 = **\$94,500**
>
> Bear Co. paid \$120,000 of foreign tax, so it credits \$94,500 and carries the other \$25,500 back 1 year or forward 10. Its net U.S. tax of \$115,500 equals 21% of its U.S.-source income, which is the limitation working as intended.

For a C corporation whose rate is 21%, the limitation for each category is simply 21% of the foreign-source taxable income in it.

```drawing
id: FIG-TCP-00051
# The credit stops at the U.S. tax on foreign income
text: Bear Co. paid $120,000 of foreign tax. The limit is $94,500, the U.S. tax on its foreign-source income, so it credits that much this year. The other $25,500 is carried back 1 year or forward 10.
stack max=120000 Foreign tax paid: $120,000
- green 94500 $94,500 ;; Credited this year
- (hatch) 25500 $25,500 ;; Carried back // or forward
```

<Picture name="height-bar" />

**Two categories.** Spare room under one category's limitation cannot be used for the tax of another. Otherwise a corporation could buy bonds in a country with low taxes just to make room for the high taxes of a country where it does business.

> **Example:** Koala Inc. has \$1,000,000 of worldwide taxable income, so its U.S. tax before credits is \$210,000. Of that income, \$300,000 is general category income from a job in Japan, which took \$90,000 of tax, and \$90,000 is passive interest from Peru, which withheld \$15,000.
>
> - **General:** the limitation is \$210,000 × \$300,000 / \$1,000,000 = \$63,000, so Koala credits \$63,000 of the \$90,000.
> - **Passive:** the limitation is \$210,000 × \$90,000 / \$1,000,000 = \$18,900, so Koala credits all \$15,000.
> - **Credit for the year:** \$63,000 + \$15,000 = **\$78,000**. With one limitation for both, it would have been 21% × \$390,000 = \$81,900.
>
> The \$27,000 of tax from Japan that did not fit stays in the general category. Suppose the year before had no room, and next year Koala has \$200,000 of general category income from Canada, which takes \$30,000 of tax. The limitation is \$42,000, so there is room for \$12,000 of the old tax, and the other \$15,000 carries forward.

<MultipleChoice id="MCQ-TCP-00248">

Bear Co. has \$2,000,000 of worldwide taxable income and \$420,000 of U.S. tax before credits. Its foreign-source taxable income is \$600,000 in the general category, on which it paid \$180,000 of foreign income tax, and \$100,000 in the passive category, on which it paid \$10,000. Bear Co. has no foreign tax credit carryovers. What is Bear Co.'s foreign tax credit for the year?

- \$126,000
  > This is the general category credit alone. The \$10,000 of passive category tax is under that category's own \$21,000 limitation, so it is credited too.
- [o] \$136,000
  > The general category credit is limited to \$420,000 × \$600,000 / \$2,000,000 = \$126,000, and the passive category's \$10,000 is under its \$21,000 limitation.
- \$147,000
  > This uses one limitation for all foreign income, \$420,000 × \$700,000 / \$2,000,000. The limitation is computed separately for each category, so the passive category's unused room cannot absorb general category tax.
- \$190,000
  > This credits all of the foreign tax. The credit in each category cannot exceed the U.S. tax on that category's foreign-source income.

Compute the limitation separately for each category. General: \$420,000 × \$600,000 / \$2,000,000 = \$126,000, less than the \$180,000 paid, so \$126,000 is credited and \$54,000 carries back 1 year and forward 10. Passive: \$420,000 × \$100,000 / \$2,000,000 = \$21,000, more than the \$10,000 paid, so all \$10,000 is credited. The credit is \$136,000. Because the categories are kept apart, the low-taxed passive income cannot shelter the high-taxed general income.

```drawing
id: FIG-TCP-00381
# Spare room in one category cannot help the other
text: Columns. General: $180,000 (Foreign tax paid), $126,000 (Limit). Passive: $10,000 (Foreign tax paid), $21,000 (Limit). The credit is the smaller amount in each: $126,000 + $10,000.
columns h=360 $
- (legend) gray Foreign tax paid
- (legend) green Limit
- General | 180000 | 126000
- Passive | 10000 | 21000
small The credit is the smaller amount in each: $126,000 + $10,000.
[phone]
table Category | Paid | Limit
- General | $180,000 | __$126,000__
- Passive | __10,000__ | 21,000
- (total) Credit | | $136,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00249">

Grizzly Inc., a U.S. corporation, has the following results for 2026, all in the general category:

| Item | U.S. source | Foreign source |
|---|---:|---:|
| Gross income | \$2,400,000 | \$600,000 |
| Expenses directly related to that income | 1,400,000 | 200,000 |

Grizzly also has \$400,000 of overhead that relates to all of its income, which it apportions by gross income. Its U.S. tax before credits is 21% of its worldwide taxable income, and it paid \$90,000 of foreign income tax. Grizzly has no foreign tax credit carryovers. What is Grizzly's foreign tax credit for 2026?

- \$42,000
  > This uses foreign-source gross income in the fraction, \$600,000 / \$3,000,000. The limitation uses foreign-source taxable income, after direct and apportioned expenses.
- [o] \$67,200
  > Foreign-source taxable income is \$600,000 - \$200,000 - \$80,000 of overhead = \$320,000, so the limitation is \$210,000 × \$320,000 / \$1,000,000.
- \$84,000
  > This subtracts only the directly related expenses from foreign-source income. A share of the overhead, \$80,000, must also be apportioned to foreign sources.
- \$90,000
  > This credits all of the foreign tax paid. The credit cannot exceed the U.S. tax on foreign-source income.

Worldwide taxable income is \$3,000,000 - \$1,600,000 - \$400,000 = \$1,000,000, so U.S. tax before credits is \$210,000. Foreign sources produce 20% of gross income (\$600,000 / \$3,000,000), so they take \$80,000 of the overhead, and foreign-source taxable income is \$600,000 - \$200,000 - \$80,000 = \$320,000. The limitation is \$210,000 × \$320,000 / \$1,000,000 = \$67,200. Grizzly credits \$67,200 and carries the other \$22,800 back 1 year or forward 10.

```drawing
id: FIG-TCP-00382
# Foreign income carries its share of the overhead
text: A running total: Foreign gross income, $600,000; its own expenses, minus $200,000; 20% of the overhead, minus $80,000; foreign taxable income, $320,000. That is 32% of worldwide taxable income, so the limit is 32% of $210,000.
bridge h=360 $
- (start) Foreign // gross income | 600000
- Its own // expenses | -200000
- 20% of the // overhead | -80000
- (total) Foreign // taxable income | 320000
small That is 32% of worldwide taxable income, so the limit is 32% of $210,000.
[phone]
table | Amount
- Foreign gross income | $600,000
- Its own expenses | (200,000)
- 20% of the overhead | (80,000)
- (total) Foreign taxable income | $320,000
small That is 32% of worldwide taxable income, so the limit is 32% of $210,000.
```

</MultipleChoice>

#### Credit or Deduction for Foreign Taxes {/* #credit-or-deduction-for-foreign-taxes */}

<Picture name="border-tax-receipts" />

Only foreign **income** taxes can be credited, along with taxes imposed in place of an income tax, such as a withholding tax on dividends or interest. A foreign value-added tax, sales tax, or property tax that a business bears is not creditable. The corporation deducts it as a business expense instead, the way it deducts a state property tax.

The credit is elective each year, and the choice is all or nothing: for each year a corporation either credits all of its creditable foreign income taxes or deducts all of them, and the Code denies a deduction for them in any year the credit is chosen. A credit reduces U.S. tax dollar for dollar, up to the limitation, while a deduction saves only 21 cents per dollar, so the credit is nearly always better, even when part of it must be carried over.

One more rule ties back to §245A. No credit and no deduction is allowed for foreign taxes, including withholding taxes, paid on a dividend that qualifies for the 100% §245A deduction (§245A(d)). The dividend bears no U.S. tax, so there is no U.S. tax for the foreign tax to relieve.

> **Example:** Bear Co.'s branch in Country X pays \$100,000 of Country X income tax and \$40,000 of value-added tax that it cannot recover. Bear Co. deducts the \$40,000 of VAT in computing its taxable income and claims a credit for the \$100,000 of income tax, subject to the limitation. Deducting the income tax instead would save only 21% × \$100,000 = \$21,000 of U.S. tax.

<MultipleChoice id="MCQ-TCP-00250">

Grizzly Inc., a U.S. corporation, operates a branch in Country Y. Before any deduction for foreign taxes, its 2026 worldwide taxable income is \$1,030,000, including \$330,000 of foreign-source income from the branch. The branch paid Country Y \$60,000 of income tax and \$30,000 of value-added tax that it could not recover. Grizzly chooses to credit foreign income taxes and has no foreign tax credit carryovers. What is Grizzly's 2026 U.S. income tax after the foreign tax credit?

- \$147,000
  > This treats the VAT as a creditable income tax and credits \$69,300, the limitation on \$330,000 of foreign-source income. A VAT is not an income tax, so it is deducted, not credited.
- [o] \$150,000
  > Deducting the VAT leaves \$1,000,000 of taxable income, \$300,000 of it foreign-source, so U.S. tax is \$210,000 and the limitation is \$63,000. The \$60,000 of income tax is below it and is credited in full.
- \$156,300
  > This neither deducts nor credits the VAT, leaving taxable income at \$1,030,000 and tax at \$216,300. A foreign tax that is not creditable is deductible as a business expense.
- \$197,400
  > This deducts the \$60,000 of income tax instead of crediting it. Grizzly chose the credit, which reduces tax dollar for dollar; a deduction would save only 21%.

The VAT is not an income tax, so it is deductible, not creditable: taxable income is \$1,030,000 - \$30,000 = \$1,000,000, and U.S. tax before credits is 21% × \$1,000,000 = \$210,000. The VAT is an expense of the branch, so foreign-source taxable income falls to \$330,000 - \$30,000 = \$300,000. The limitation is \$210,000 × \$300,000 / \$1,000,000 = \$63,000, more than the \$60,000 of income tax paid, so the credit is \$60,000, and U.S. tax is \$210,000 - \$60,000 = \$150,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00251">

In 2026, Bear Co., a domestic C corporation, receives a \$500,000 dividend from Polar SA, a foreign corporation. The dividend qualifies for the 100% dividends received deduction for foreign-source dividends, and Polar SA's country withholds a \$50,000 tax from it. How does Bear Co. treat the tax on its United States return?

- [o] It neither credits nor deducts the tax
  > Section 245A(d) denies both a credit and a deduction for foreign taxes paid on a dividend that qualifies for the §245A deduction.
- It credits the tax, subject to the limitation
  > A withholding tax on a dividend is normally a creditable tax, but not when the dividend qualifies for §245A. The dividend bears no U.S. tax for a credit to offset.
- It deducts the tax as a business expense
  > This treats the tax like a noncreditable foreign tax, such as a VAT. Section 245A(d) also bars a deduction for a tax that is not creditable because of the §245A rule.
- It chooses either a credit or a deduction
  > This is the usual annual choice for foreign income taxes. Section 245A(d) takes away both options for taxes on a dividend that qualifies for §245A.

Bear Co. includes the \$500,000 dividend in gross income and deducts all of it under §245A. Because the dividend bears no U.S. tax, §245A(d) allows neither a foreign tax credit nor a deduction for the \$50,000 withheld. The withholding tax is simply a cost of the dividend.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| NOL computation | Full DRD allowed; no charitable deduction; no capital loss |
| NOL carryover (post-2017) | No carryback (except farming); indefinite carryforward; deduction limited to 80% of taxable income |
| §382 | After a more-than-50-point ownership change, annual use of pre-change NOLs is limited to stock value × long-term tax-exempt rate |
| Capital losses | Offset capital gains only; 3-year carryback and 5-year carryforward, always as short-term |
| §351 contributions | No gain or loss with 80% control; gain to the extent of boot; liabilities over basis are gain (§357(c)) |
| Nonliquidating distributions | Dividend to the extent of E&P, then return of basis, then capital gain; positive current E&P is a dividend source even with an accumulated deficit; corporation recognizes gain (not loss) on property; shareholder takes FMV basis |
| Current E&P | Taxable income plus excluded income and the DRD, plus tax depreciation over ADS, minus federal income tax and other nondeductible outlays |
| Liquidations | Corporation recognizes gain and loss (with related-party loss limits); shareholder has capital gain or loss; §332 makes an 80% subsidiary's liquidation tax-free |
| Shareholder loans | Below-market loans impute interest (§7872); loans without real debt features may be treated as equity |
| Consolidated returns | 80% vote and value; defer intercompany gains, exclude intercompany dividends (see [Intercompany Transactions in Consolidated Returns](./intercompany-transactions-in-consolidated-returns.md)) |
| Sourcing | Services where performed; interest by payer's residence; dividends by payer's country; produced inventory where produced |
| Foreign corporations | ECI taxed at 21% plus branch profits tax; FDAP withheld at 30% unless a treaty reduces it |
| CFCs | U.S. shareholders include Subpart F income and NCTI (formerly GILTI) currently; 40% §250 deduction and 90% deemed-paid credit for NCTI |
| Foreign tax credit | Limited to U.S. tax × foreign-source income / worldwide income, by basket; 1-year back, 10-year forward |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00252">

In 2026, Panda Industries has \$600,000 of gross income from operations, \$50,000 of dividends from a domestic corporation in which it owns 25% of the stock, \$700,000 of operating expenses, and a \$20,000 net capital loss from selling investment securities. It also has a \$50,000 NOL carryforward from 2024. What is Panda's NOL for 2026?

- \$50,000
  > This allows no DRD because income before the DRD is already a loss, as the taxable income limit would. That limit does not apply when the full DRD creates or increases an NOL.
- [o] \$82,500
  > The \$50,000 loss before the DRD plus the full 65% DRD of \$32,500. The net capital loss and the 2024 carryforward are left out.
- \$102,500
  > This adds the \$20,000 net capital loss. A net capital loss never adds to an NOL; it follows the capital loss rules instead.
- \$132,500
  > This deducts the \$50,000 carryforward from 2024. The loss year is computed on its own, without NOL carryovers from other years.

Compute the loss year by itself. Gross income is \$650,000 and expenses are \$700,000, a \$50,000 loss before the DRD. Panda owns 25% of the payer, so its DRD is 65% × \$50,000 = \$32,500, allowed in full because it increases an NOL. The 2026 NOL is \$50,000 + \$32,500 = \$82,500. The \$20,000 net capital loss carries back 3 years and forward 5 under the capital loss rules, and the 2024 NOL carries forward separately, alongside the new one.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00253">

On December 31, 2026, an investor buys 80% of the stock of Polar Inc., an ownership change, when the stock is worth \$3,000,000 and the long-term tax-exempt rate is 3.5%. Polar has a \$1,200,000 NOL carryforward from 2024. In March 2027, Polar shuts down its historic business, stops using its assets, and starts an unrelated one. Its 2027 taxable income before any NOL deduction is \$400,000. What is Polar's NOL deduction for 2027?

- [o] \$0
  > Polar does not continue its old business, or use a significant part of its assets, for 2 years after the change, so the §382 limitation drops to zero.
- \$105,000
  > This is the annual §382 limitation, \$3,000,000 × 3.5%. It applies only if Polar continues the old business or uses a significant part of its assets for 2 years after the change.
- \$320,000
  > This applies only the 80% limit. After an ownership change, §382 also limits the use of pre-change NOLs, and here that limitation is zero.
- \$400,000
  > This applies no limit at all. A post-2017 NOL never offsets more than 80% of taxable income, and §382 limits it further after an ownership change.

The investor's 80-point increase within the testing period is an ownership change, so Polar's pre-change NOL would normally be limited to \$3,000,000 × 3.5% = \$105,000 a year, below the 80% limit of \$320,000. But the limitation drops to zero if the new owners do not continue the old business, or use a significant part of its assets, for 2 years after the change. Closing the business in March 2027 fails that test, so Polar deducts none of its \$1,200,000 NOL in 2027.

```drawing
id: FIG-TCP-00386
# The old business must go on for 2 years, and it did not
text: A timeline. December 31, 2026: 80% is bought. March 2027: Business shut down. December 31, 2028: 2 years are up. A period: Old business must continue. The yearly limit falls from $105,000 to $0.
timeline 0..24
- 0 w=420 December 31, 2026 ;; 80% is bought
- 3 ^ w=420 __=yellow March 2027__ ;; Business shut down
- 24 w=420 December 31, 2028 ;; 2 years are up
- span green 0..24 Old business must continue
small The yearly limit falls from $105,000 to $0.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00254">

Grizzly Inc., a calendar-year corporation, has \$300,000 of ordinary taxable income and a \$50,000 net capital loss in 2026. In 2023, it had a \$40,000 net capital gain and a \$25,000 loss from operations, so its 2023 taxable income was \$15,000. It had no capital gains in 2024 or 2025 and has no other capital loss carryovers. What amount of the 2026 capital loss carries forward to 2027?

- \$10,000
  > This uses \$40,000 of the loss against the full 2023 gain. A carryback cannot create or increase an NOL in the carryback year, and 2023 taxable income was only \$15,000.
- \$32,000
  > This also deducts \$3,000 against 2026 ordinary income, the rule for individuals. A corporation's capital losses offset only capital gains.
- [o] \$35,000
  > Only \$15,000 of the loss can be carried back to 2023 without creating an NOL there, so \$35,000 carries forward as a short-term capital loss.
- \$50,000
  > This skips the carryback. A corporation's capital loss carries back 3 years, to the earliest year first, before it carries forward.

None of the loss offsets Grizzly's 2026 ordinary income. It carries back to 2023 first, where it can offset the \$40,000 net capital gain, but only to the extent that it does not create or increase an NOL. Because 2023 taxable income was \$15,000, the carryback absorbs \$15,000 and produces a refund of 21% × \$15,000 = \$3,150. Nothing is used in 2024 or 2025, so the remaining \$35,000 carries forward to 2027 through 2031 as a short-term capital loss.

```drawing
id: FIG-TCP-00387
# The loss can offset only the 2023 gain that was taxed
text: Bars to compare. The 2023 capital gain: $40,000: $25,000 (offset in 2023 by operations) and $15,000 (taxed). The 2026 capital loss: $50,000: $15,000 (used in 2023) and $35,000 (forward to 2027).
stack max=50000 The 2023 capital gain: $40,000
- (hatch) 25000 $25,000 ;; Offset in 2023 // by operations
- green 15000 $15,000 ;; Taxed
stack max=50000 The 2026 capital loss: $50,000
- green 15000 $15,000 ;; Used in 2023
- gray 35000 $35,000 ;; Forward to 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00255">

Jordan transfers land (adjusted basis \$100,000, FMV \$130,000) and equipment (adjusted basis \$90,000, FMV \$40,000) to Panda Industries for 90% of its only class of stock and receives nothing else. Jordan and Panda make no election about the treatment of the built-in loss. What are Jordan's basis in his Panda stock and Panda's total basis in the two assets, respectively?

- \$170,000; \$170,000
  > This reduces both bases to FMV. The loss limit reduces only the corporation's basis; the shareholder's stock keeps the full basis unless the two elect to reduce it instead.
- \$170,000; \$190,000
  > This is the result of the built-in loss stock-basis election, which reduces the shareholder's stock basis instead of the corporation's basis in the property. Jordan and Panda did not make it.
- [o] \$190,000; \$170,000
  > Jordan's stock takes his \$190,000 total basis. Because that exceeds the property's \$170,000 total FMV, Panda's total basis is limited to \$170,000.
- \$190,000; \$190,000
  > This carries over the full basis of both assets. The total basis of the property Jordan transfers exceeds its total FMV, so §362(e)(2) limits Panda's basis to FMV, even though the land has a gain.

Jordan owns 90% afterward, so §351 applies, and he recognizes neither the land's \$30,000 gain nor the equipment's \$50,000 loss. His stock takes a substituted basis of \$100,000 + \$90,000 = \$190,000. Panda would normally take the same \$190,000 carryover basis, but the property's total basis exceeds its total FMV by \$20,000, so §362(e)(2) limits Panda's total basis to the \$170,000 FMV. Without the limit, the \$20,000 net loss could be deducted twice: once by Jordan on his stock and once by Panda on the equipment.

```drawing
id: FIG-TCP-00388
# The $20,000 net loss can be deducted only once
text: Bars to compare. Jordan's basis in the stock: $190,000: $100,000 (from the land) and $90,000 (from the equipment). Panda's basis in the two assets: $170,000 (their total FMV) and $20,000 (cut).
stack max=190000 Jordan's basis in the stock: $190,000
- gray 100000 $100,000 ;; From the land
- gray 90000 $90,000 ;; From the equipment
stack max=190000 Panda's basis in the two assets
- green 170000 $170,000 ;; Their total FMV
- (hatch) 20000 $20,000 ;; Cut
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00256">

Bear Co., a calendar-year corporation, has \$50,000 of accumulated E&P on January 1, 2026, and a \$40,000 current E&P deficit for 2026. The deficit arises evenly over the year, so half of it has arisen by June 30. On June 30, Bear Co. distributes \$45,000 to its sole shareholder, Dana, whose stock basis is \$100,000. What amount of the distribution is a dividend?

- \$0
  > This treats a current deficit as ruling out any dividend. Accumulated E&P is still a source, after netting the part of the current deficit that has arisen by the distribution date.
- \$10,000
  > This nets the whole year's deficit against accumulated E&P. The current deficit is prorated to the distribution date, so only \$20,000 of it is netted.
- [o] \$30,000
  > Accumulated E&P of \$50,000, less the \$20,000 of deficit that has arisen by June 30, leaves \$30,000 to make the distribution a dividend.
- \$45,000
  > This ignores the current deficit and measures the dividend by accumulated E&P alone. When current E&P is a deficit, the two balances are netted as of the distribution date.

When current E&P is a deficit and accumulated E&P is positive, the two are netted as of the distribution date, and the current deficit is prorated through the year unless the actual amount to that date is known. By June 30, half of the \$40,000 deficit, \$20,000, has arisen, leaving \$50,000 - \$20,000 = \$30,000. That much of the \$45,000 distribution is a dividend. The other \$15,000 is a tax-free return of capital that reduces Dana's stock basis to \$85,000.

```drawing
id: FIG-TCP-00389
# Only half of the year's deficit has arisen by June 30
text: A timeline. January 1: E&P of $50,000. June 30: $30,000 left. December 31. A period: $20,000 deficit. A period: $20,000 deficit. Of the $45,000 paid on June 30, $30,000 is a dividend.
timeline 0..12
- 0 w=420 January 1 ;; E&P of $50,000
- 6 w=420 __June 30__ ;; $30,000 left
- 12 w=420 December 31
- span green 0..6 $20,000 deficit
- span gray 6..12 $20,000 deficit
small Of the $45,000 paid on June 30, $30,000 is a dividend.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00257">

Grizzly Inc., a calendar-year corporation, has no accumulated E&P on January 1, 2026. On December 31, 2026, it distributes land (FMV \$200,000, adjusted basis \$120,000) to its sole shareholder, Morgan, its only distribution of the year. Apart from the distribution and the gain on it, Grizzly's current E&P for 2026 is \$60,000. Grizzly pays federal income tax at 21% on the gain. What amount of the distribution is a dividend to Morgan?

- \$60,000
  > This leaves out the gain on the land. A corporation's gain on distributing appreciated property is part of its current E&P, which is measured before the distribution is charged against it.
- [o] \$123,200
  > Current E&P is \$60,000 plus the \$80,000 gain, less the \$16,800 of tax on the gain, and the dividend is limited to that amount.
- \$140,000
  > This adds the gain but not the tax on it. Federal income tax reduces E&P, including the \$16,800 owed on the gain from the land.
- \$200,000
  > This treats the land's full FMV as a dividend. A distribution is a dividend only to the extent of E&P, and Grizzly has no accumulated E&P.

Grizzly recognizes gain on the land as if it sold it: \$200,000 - \$120,000 = \$80,000, on which it owes 21% × \$80,000 = \$16,800 of tax. Both enter current E&P, which becomes \$60,000 + \$80,000 - \$16,800 = \$123,200. Morgan receives a distribution equal to the land's \$200,000 FMV, a dividend to the extent of the \$123,200 of E&P; the remaining \$76,800 is a return of capital and then capital gain. Morgan's basis in the land is its \$200,000 FMV.

```drawing
id: FIG-TCP-00390
# Giving away the land creates E&P of its own
text: A running total: Other earnings, $60,000; gain on the land, plus $80,000; tax on the gain, minus $16,800; dividend, $123,200. The land is worth $200,000, so the other $76,800 is not a dividend.
bridge h=360 $
- (start) Other // earnings | 60000
- Gain on // the land | +80000
- Tax on // the gain | -16800
- (total) Dividend | 123200
small The land is worth $200,000, so the other $76,800 is not a dividend.
[phone]
table | Amount
- Other earnings | $60,000
- Gain on the land | 80,000
- Tax on the gain | (16,800)
- (total) Dividend | $123,200
small The land is worth $200,000, so the other $76,800 is not a dividend.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00258">

Sloth Security adopts a plan of complete liquidation in 2026 and distributes all of its assets to its sole shareholder, Alex, an individual. The assets are marketable securities held as an investment (FMV \$250,000, adjusted basis \$150,000) and inventory (FMV \$80,000, adjusted basis \$50,000). Sloth Security has a \$120,000 capital loss carryforward from 2023 and no other income or deductions for 2026. Alex's stock basis is \$100,000. What is Sloth Security's taxable income for 2026?

- \$0
  > This treats the liquidation as tax-free to the corporation. Nonrecognition applies only to distributions to an 80% corporate parent under §332 and §337, and Alex is an individual.
- \$10,000
  > This lets the unused \$20,000 of the carryforward offset the income on the inventory. A corporation's capital losses offset only capital gains, even in its final year.
- [o] \$30,000
  > The carryforward absorbs the \$100,000 capital gain on the securities, but not the \$30,000 of ordinary income on the inventory.
- \$130,000
  > This ignores the capital loss carryforward. The 2023 loss is still within its 5-year carryforward period, so it offsets the gain on the securities.

In a liquidation, Sloth Security recognizes gain as if it sold each asset at FMV (§336): a \$100,000 capital gain on the securities and \$30,000 of ordinary income on the inventory. The \$120,000 capital loss from 2023 can be used through 2028, but only against capital gains, so it absorbs the \$100,000 gain and nothing else. Taxable income is the \$30,000 from the inventory. The other \$20,000 of the carryforward is lost when Sloth Security goes out of existence. Alex separately recognizes a capital gain on his stock under §331.

```drawing
id: FIG-TCP-00391
# An old capital loss cannot touch the inventory's gain
text: Bars to compare. Gains in the liquidation: $130,000: $100,000 (securities: a capital gain) and $30,000 (inventory: taxed). The capital loss from 2023: $120,000: $100,000 (used) and $20,000 (lost).
stack max=130000 Gains in the liquidation: $130,000
- gray 100000 $100,000 ;; Securities: a capital gain
- green 30000 $30,000 ;; Inventory: // taxed
stack max=130000 The capital loss from 2023: $120,000
- gray 100000 $100,000 ;; Used
- (hatch) 20000 $20,000 ;; Lost
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00259">

Polar Inc. has treated a \$200,000 advance from its sole shareholder, Riley, as a loan. In 2026, Polar pays Riley \$16,000 labeled interest and \$50,000 labeled principal. On audit, the IRS treats the advance as a contribution to capital, and Polar agrees. Polar's current and accumulated E&P for 2026, after the adjustment, total \$40,000, and Riley's stock basis, including the advance, is \$230,000. What amounts of dividend income and tax-free return of capital does Riley have for 2026, respectively?

- \$0; \$66,000
  > This treats the payments as a return of the capital Riley contributed before any dividend. A distribution is a dividend first, to the extent of E&P, and only then a return of capital.
- \$16,000; \$0
  > This recharacterizes only the interest. Once the advance is equity, the \$50,000 labeled principal is also a distribution on Riley's stock.
- \$16,000; \$50,000
  > This treats the "interest" as a dividend and the "principal" as a return of capital. Every payment on equity is a distribution tested first against E&P, so \$40,000 of the \$66,000 is a dividend.
- [o] \$40,000; \$26,000
  > All \$66,000 is a distribution: a dividend to the extent of the \$40,000 of E&P, and a tax-free return of capital for the other \$26,000.

Treating the advance as equity turns every payment on it into a distribution on stock. Polar loses its \$16,000 interest deduction, and Riley has no interest income. Her \$66,000 is tested in layers: a dividend to the extent of E&P, \$40,000, then a tax-free return of capital, \$26,000, which reduces her stock basis to \$204,000. Nothing is capital gain, because her basis exceeds the rest of the distribution.

```drawing
id: FIG-TCP-00392
# The same $66,000, under new names
text: Bars to compare. As Polar reported it: $16,000 (interest) and $50,000 (principal). As the IRS treats it: $40,000 (dividend, up to E&P) and $26,000 (return of capital).
stack max=66000 As Polar reported it
- gray 16000 $16,000 ;; Interest
- gray 50000 $50,000 ;; Principal
stack max=66000 As the IRS treats it
- green 40000 $40,000 ;; Dividend, up to E&P
- gray 26000 $26,000 ;; Return of capital
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00260">

Grizzly AG, a foreign corporation, sells industrial equipment to U.S. customers. Its country of residence has an income tax treaty with the United States under which Grizzly AG's business profits are taxable in the United States only if they are attributable to a permanent establishment there. Which of the following would create a permanent establishment for Grizzly AG?

- A U.S. warehouse used only to store and deliver its goods
  > Storing and delivering goods are preparatory or auxiliary activities, so a warehouse used only for them is not a permanent establishment, even though it is a fixed place.
- A U.S. showroom used only to display its goods to buyers
  > Displaying goods is a preparatory or auxiliary activity. A place used only for display does not create a permanent establishment.
- A U.S. office used only to buy goods for its foreign factory
  > Purchasing is a preparatory or auxiliary activity. An office used only to buy goods for the enterprise is not a permanent establishment.
- [o] A U.S. employee who habitually signs contracts in its name
  > A dependent agent who habitually concludes contracts in the corporation's name creates a permanent establishment, even without a fixed place of business.

A permanent establishment is a fixed place of business through which the enterprise carries on business, such as an office, branch, factory, or workshop, and a dependent agent who habitually concludes contracts in the enterprise's name creates one as well. Activities that are only preparatory or auxiliary, such as storing, displaying, or purchasing goods, do not create one, even at a fixed place. Only the employee who signs contracts brings Grizzly AG's sales profits within U.S. tax under the treaty; those profits would then be taxed as effectively connected income at 21%.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00261">

Bear Co., a domestic C corporation, will earn \$500,000 of taxable income a year in Country Z, free of Country Z income tax. It will operate there either as a branch or through a wholly owned CFC that has no Subpart F income and distributes nothing. What U.S. income tax will Bear Co. pay each year on these earnings if it uses a branch and if it uses a CFC, respectively?

- \$63,000; \$63,000
  > This applies the 40% deduction to the branch's income too. The §250 deduction is for NCTI; a branch's income is taxed in full at 21% as it is earned.
- \$105,000; \$0
  > This defers U.S. tax on the CFC's earnings until they are distributed. A U.S. shareholder includes a CFC's net CFC tested income currently, whether or not it is distributed.
- \$105,000; \$52,500
  > This uses the 50% deduction that applied to GILTI before 2026. For NCTI, a domestic C corporation deducts 40%, so 60% of the income is taxed at 21%.
- [o] \$105,000; \$63,000
  > The branch's \$500,000 is taxed at 21% as it is earned. As a CFC, the same income is NCTI, and after the 40% deduction Bear Co. is taxed on \$300,000.

A foreign branch is part of Bear Co., so its \$500,000 goes on Bear Co.'s return and is taxed at 21%: \$105,000. A foreign subsidiary's earnings are not taxed to Bear Co. as they are earned, except for Subpart F income and net CFC tested income. With no Subpart F income, the \$500,000 is tested income, so Bear Co. includes it as NCTI, deducts 40% under §250, and pays 21% × \$300,000 = \$63,000, an effective rate of 12.6%. When the CFC later distributes those earnings, they are previously taxed and are not taxed again.

```drawing
id: FIG-TCP-00394
# Only 60% of the CFC's earnings are taxed
text: Bars to compare. Through a branch: $500,000 (taxed at 21%: $105,000). Through a CFC: $300,000 (taxed at 21%: $63,000) and $200,000 (deducted).
stack max=500000 Through a branch
- gray 500000 $500,000 ;; Taxed at 21%: $105,000
stack max=500000 Through a CFC
- green 300000 $300,000 ;; Taxed at 21%: $63,000
- (hatch) 200000 $200,000 ;; Deducted
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00262">

For 2026, Bear Co., a U.S. corporation, has \$2,000,000 of general category taxable income: \$500,000 from services performed in Canada for a U.S. customer, \$100,000 of royalties from a Mexican company for a patent used only in the United States, and \$1,400,000 from U.S. operations. Its only foreign tax is \$140,000 of Canadian income tax, and its U.S. tax before credits is \$420,000. What is Bear Co.'s foreign tax credit for 2026?

- \$0
  > This sources the services income by the customer's location, so none of the income is foreign-source. Services income is sourced where the services are performed, here Canada.
- [o] \$105,000
  > Only the Canadian services income is foreign-source, so the limitation is \$420,000 × \$500,000 / \$2,000,000, which is less than the \$140,000 paid.
- \$126,000
  > This treats the royalties as foreign-source because the payer is Mexican. Royalties are sourced where the property is used, and the patent is used in the United States.
- \$140,000
  > This credits all of the Canadian tax. The credit cannot exceed the U.S. tax on foreign-source income.

Sourcing comes first. Services income is sourced where the services are performed, so the \$500,000 earned in Canada is foreign-source even though the customer is in the United States. Royalties are sourced where the property is used, so the \$100,000 from the Mexican payer is U.S.-source. The limitation is \$420,000 × \$500,000 / \$2,000,000 = \$105,000, less than the \$140,000 of Canadian tax, so Bear Co. credits \$105,000 and carries the other \$35,000 back 1 year or forward 10.

</MultipleChoice>
