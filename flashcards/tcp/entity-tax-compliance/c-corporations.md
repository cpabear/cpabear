---
chapter: tcp-c-corporations
---

## nol-dividends-received-deduction
title: Dividends received in a loss year
section: computing-the-nol

In a loss year, Polar Inc., a C corporation, has \$300,000 of gross income from operations, \$100,000 of dividends eligible for a 50% dividends-received deduction (DRD), and \$420,000 of operating expenses. What is its net operating loss (NOL)?

???

**\$70,000.** The loss before the DRD is \$20,000 (\$400,000 - \$420,000), and the \$50,000 DRD is added in full: its taxable income limit does not apply when the full DRD creates or increases an NOL.

Charitable contributions and a net capital loss, by contrast, add nothing to an NOL.

## nol-carryover-rules
title: Post-2017 NOL carryovers
section: carryforward-and-the-80-limit

For a C corporation's NOL arising in a tax year beginning after 2017, what are the carryback, the carryforward, and the annual limit?

???

- **Carryback:** none, except 2 years for farming losses (and special rules for some insurance companies).
- **Carryforward:** indefinite.
- **Annual limit:** 80% of taxable income before the NOL deduction.

NOLs from tax years beginning before 2018 have no 80% limit but expire after 20 years.

## nol-old-and-new-losses
title: Deducting old and new NOLs together
section: carryforward-and-the-80-limit

Bear Co., a C corporation, has \$400,000 of taxable income before NOLs. It carries in a \$100,000 NOL from before 2018 and a \$500,000 NOL from after 2017. What is its taxable income after the NOL deduction?

???

**\$60,000.**

1. Deduct the pre-2018 NOL first, in full: \$400,000 - \$100,000 = \$300,000.
2. The post-2017 NOL is limited to 80% of what is left: \$240,000.

The trap is taking 80% of the full \$400,000. The other \$260,000 of the newer NOL carries forward.

## section-382-ownership-change
title: Section 382 ownership change
section: section-382-nols-after-an-ownership-change

What counts as an ownership change that limits a loss corporation's use of its NOLs under Section 382?

???

An increase of **more than 50 percentage points** in the stock ownership of one or more **5% shareholders** over a **3-year testing period**.

Afterward, the pre-change NOLs are usable only up to an annual limit, and that limit drops to zero if the new owners do not continue the old business (or use a significant part of its assets) for 2 years.

## section-382-limitation
title: Section 382 limitation
section: section-382-nols-after-an-ownership-change

An investor buys 70% of Polar Inc., which has a \$1,000,000 post-2017 NOL. Its stock was worth \$5,000,000 just before the purchase, and the long-term tax-exempt rate is 4%. The next year, Polar earns \$600,000 before the NOL deduction. How much of the NOL can it deduct?

???

**\$200,000.** The Section 382 limitation is the value of the stock just before the change × the long-term tax-exempt rate: \$5,000,000 × 4%.

The 80% limit would allow \$480,000, but the lower cap controls. Any unused limitation carries forward and raises the next year's limit.

## corporate-capital-loss-carryovers
title: Corporate capital loss carryovers
section: capital-losses

What can a C corporation do with a net capital loss?

???

Nothing against ordinary income: capital losses offset **capital gains only**. The loss carries **back 3 years**, to the earliest year first, and then **forward 5 years**.

In every carryover year it is **short-term**, whatever its original character, and a carryback cannot create or increase an NOL.

## section-351-control
title: Section 351 requirements
section: contributions-of-property-351

What two requirements make a transfer of property to a corporation tax-free under Section 351?

???

1. The property is transferred **solely for the corporation's stock** (boot makes gain taxable, up to the boot).
2. The transferors, as a group, are in **control immediately afterward**: at least **80% of the total voting power** and at least **80% of the shares of each other class** of stock.

## section-351-boot-and-basis
title: Section 351 gain and basis with boot
section: contributions-of-property-351

Jordan transfers equipment (FMV \$90,000, adjusted basis \$50,000) to Bear Co. for all of its stock, worth \$70,000, and \$20,000 of cash. Find Jordan's recognized gain, Jordan's stock basis, and Bear Co.'s basis in the equipment.

???

- **Gain recognized: \$20,000**, the lesser of the boot (\$20,000) and the realized gain (\$40,000).
- **Stock basis: \$50,000**, or \$50,000 basis - \$20,000 boot + \$20,000 gain.
- **Bear Co.'s basis: \$70,000**, or Jordan's \$50,000 basis + \$20,000 gain recognized.

## liabilities-assumed-by-corporation
title: Liabilities assumed in a Section 351 transfer
section: contributions-of-property-351

A corporation's assumption of the shareholder's debt in a Section 351 transfer is normally not boot. What are the two exceptions, and how much of the debt does each one reach?

???

1. **Liabilities exceed basis:** if the total liabilities assumed exceed the total basis of the property transferred, the **excess** is gain.
2. **No business purpose, or a purpose of avoiding tax:** the **entire** liability is treated as boot.

Either way, the liabilities reduce the shareholder's stock basis.

## stock-for-services
title: Stock issued for services
section: contributions-of-property-351

At formation, Morgan receives 25% of a corporation's stock for services only. The other owners transfer appreciated property for 75%. Who is taxed, and on what?

???

**Everyone.** Morgan has ordinary income equal to the stock's FMV. Services are not property, so Morgan's shares do not count toward control. The property transferors hold only 75%, short of 80%, so Section 351 fails and they recognize their entire realized gains or losses.

## transfer-to-existing-corporation
title: Adding property to an existing corporation
section: transfers-to-an-existing-corporation

Dana owns 70 of Grizzly Inc.'s 100 shares. Dana alone transfers appreciated land to Grizzly for 25 new shares. Does Section 351 apply?

???

**No.** Control counts only the stock of persons who transfer property in the exchange, old shares plus new. Dana owns 95 of 125 shares, or 76%, so the realized gain is recognized.

Another shareholder who transfers property in the same transaction would be counted too, unless the transfer is only a token one made to qualify Dana's exchange.

## boot-with-several-assets
title: Boot spread over several assets
section: several-assets-and-boot

In a Section 351 transfer, Alex contributes land (FMV \$60,000, basis \$20,000) and a truck (FMV \$40,000, basis \$50,000) for \$80,000 of stock and \$20,000 of cash. What gain does Alex recognize?

???

**\$12,000.** Boot is allocated by relative FMV, and each asset is tested alone.

- Land: 60% × \$20,000 = \$12,000 of boot, less than the \$40,000 realized gain, so \$12,000 is recognized.
- Truck: \$8,000 of boot, but a realized loss, so nothing is recognized.

The loss on the truck does not offset the gain on the land.

## distribution-layers
title: Layers of a nonliquidating distribution
section: nonliquidating-distributions

Bear Co., a C corporation, distributes \$100,000 of cash to its sole shareholder, whose stock basis is \$30,000. Current and accumulated earnings and profits (E&P) total \$55,000. How is the shareholder taxed?

???

1. **\$55,000 dividend**, to the extent of E&P (current first, then accumulated).
2. **\$30,000 tax-free return of capital**, which takes stock basis to zero.
3. **\$15,000 capital gain** on the rest.

Only the dividend part reduces E&P. A distribution can bring E&P to zero but never create a deficit.

## current-ep-adjustments
title: From taxable income to current E&P
section: nonliquidating-distributions

Starting from taxable income, is each item added or subtracted to reach a C corporation's current earnings and profits (E&P): the dividends-received deduction, federal income tax, tax-exempt interest, fines, tax depreciation above straight-line (ADS), and an NOL carryover deducted this year?

???

**Added:** the dividends-received deduction, tax-exempt interest, tax depreciation above straight-line, and the NOL carryover.

**Subtracted:** federal income tax and fines.

E&P approximates the corporation's economic ability to pay dividends, so untaxed income and deductions that are not current outlays go back in, and nondeductible outlays come out.

## ep-deficits
title: Dividends with an E&P deficit
section: nonliquidating-distributions

How much of a C corporation's distribution can be a dividend when (a) current earnings and profits (E&P) are positive but accumulated E&P is a deficit, and (b) current E&P is a deficit but accumulated E&P is positive?

???

**(a) Up to current E&P.** The accumulated deficit is ignored.

**(b) Up to any positive balance after netting the two** as of the distribution date. The current deficit is prorated through the year unless the actual amount to that date is known.

If both are deficits, there is no dividend.

## property-distribution
title: Distribution of appreciated property
section: nonliquidating-distributions

Panda Industries, a C corporation, distributes land (FMV \$70,000, adjusted basis \$45,000) in a nonliquidating distribution. The shareholder assumes its \$20,000 mortgage. Find Panda's gain, the amount distributed, and the shareholder's basis in the land.

???

- **Panda's gain: \$25,000**, as if it sold the land at FMV.
- **Amount distributed: \$50,000**, FMV less the mortgage.
- **Shareholder's basis: \$70,000**, the full FMV.

If the land had been worth less than its basis, Panda could not recognize the loss.

## constructive-dividends
title: Constructive dividends
section: constructive-dividends

Grizzly Inc., a C corporation with ample E&P, pays its sole shareholder a \$200,000 salary when reasonable pay is \$140,000, and pays \$15,000 of the shareholder's personal expenses. What is the constructive dividend, and what can Grizzly deduct?

???

The constructive dividend is **\$75,000**: \$60,000 of excess salary plus \$15,000 of personal expenses. Grizzly deducts only the **\$140,000** of reasonable pay, whatever it recorded as an expense.

Excess rent, personal use of corporate property, and sales to a shareholder below FMV are treated the same way.

## related-shareholder-liquidation-losses
title: Liquidation losses and related shareholders
section: liquidating-distributions

A liquidating corporation generally recognizes losses as well as gains. In what two cases is its loss disallowed on property distributed to a shareholder who owns more than 50%?

???

1. The distribution is **not pro rata**, as when the loss property goes to that shareholder alone.
2. The property was acquired in a **Section 351 transfer or capital contribution during the previous 5 years**. The whole loss is disallowed, even the part from a decline in value after the corporation acquired the property.

## section-332-subsidiary-liquidation
title: Liquidating a subsidiary
section: liquidating-distributions

When is the liquidation of a subsidiary into its parent corporation tax-free, and what basis does the parent take in the assets?

???

When the parent owns **at least 80%** of the subsidiary's voting power and value. Neither corporation recognizes gain or loss, and the parent takes a **carryover basis**, along with the subsidiary's tax attributes, such as its NOLs and E&P.

An individual shareholder in a complete liquidation takes an FMV basis instead.

## liquidation-with-mortgage
title: Liquidating mortgaged property
section: liabilities-in-a-liquidation

In a complete liquidation, Sloth Security distributes \$40,000 of cash and a building (FMV \$300,000, adjusted basis \$180,000) to its sole shareholder, Casey, who assumes the building's \$90,000 mortgage. Casey's stock basis is \$100,000. What gain does each side recognize?

???

**Sloth Security: \$120,000** (\$300,000 - \$180,000).

**Casey: \$150,000 capital gain.** The amount realized is \$40,000 + \$300,000 - \$90,000 = \$250,000, less the \$100,000 stock basis. Casey's basis in the building is its full \$300,000 FMV.

If the mortgage exceeded the building's FMV, the corporation would measure its gain by the mortgage.

## below-market-loan
title: Interest-free loan to a shareholder
section: loans-between-a-corporation-and-its-shareholders

A C corporation lends money interest-free to a shareholder who is not an employee. How is the forgone interest treated on each side?

???

The corporation is deemed to pay it to the shareholder as a **dividend**, which it cannot deduct, and the shareholder is deemed to pay it back as **interest**, which is income to the corporation.

For a shareholder-employee, the deemed payment is compensation. Loans totaling \$10,000 or less are exempt unless tax avoidance is a principal purpose.

## worthless-shareholder-loan
title: Worthless shareholder loan
section: when-a-shareholder-loan-goes-bad

An individual shareholder's loan to a corporation becomes worthless. What kind of loss results if the dominant motive was to protect the investment, and what kind if it was to protect a job with the corporation?

???

**Investment:** a nonbusiness bad debt, which is a **short-term capital loss** however long the loan was outstanding, and deductible only when the debt is **wholly** worthless.

**Job:** a business bad debt, deductible as an **ordinary loss**.

Section 1244 cannot help with a loan, because it applies only to stock.

## income-sourcing
title: Sourcing rules by type of income
section: sourcing-of-income

For U.S. tax purposes, what decides the source of each: services, interest, dividends, rents and royalties, purchased inventory, and inventory the seller produces?

???

| Income | Source |
|---|---|
| Services | Where performed |
| Interest | Payer's residence |
| Dividends | Payer's country of incorporation |
| Rents, royalties | Where the property is located or used |
| Purchased inventory | Where title passes |
| Produced inventory | Where produced |

## eci-vs-fdap
title: ECI vs. FDAP income
section: a-foreign-corporation-with-us-operations

How does the United States tax a foreign corporation's effectively connected income (ECI), and how does it tax FDAP income (such as dividends and royalties) that is not ECI?

???

**ECI:** on a **net** basis at the regular **21%** rate, plus a 30% branch profits tax on earnings the U.S. branch does not reinvest.

**FDAP:** **30% of the gross amount**, withheld by the U.S. payer.

A treaty may reduce the 30% rates.

## firpta-withholding
title: Foreign seller of U.S. real estate
section: what-the-30-tax-does-not-reach

A foreign corporation with no U.S. business sells U.S. land (basis \$700,000) for \$1,000,000. How much must the buyer withhold, and what tax does the seller owe?

???

The buyer withholds **\$150,000**: 15% of the **amount realized**, not of the gain.

The gain is taxed as ECI even without a U.S. business, so the seller owes 21% × \$300,000 = **\$63,000** and recovers the other \$87,000 as a refund.

## foreign-dividend-drd
title: The 100% DRD for foreign dividends
section: a-us-corporation-with-foreign-operations-branch-or-subsidiary

What conditions must a domestic C corporation meet to take the 100% dividends-received deduction on a dividend from a foreign corporation?

???

- It owns **at least 10%** of the foreign corporation's vote or value.
- It holds the stock for **more than 365 days** during the 731-day period that begins 365 days before the ex-dividend date.

The deduction covers only the **foreign-source portion** of the dividend, and no credit or deduction is allowed for foreign taxes paid on it.

## cfc-definition
title: Controlled foreign corporation
section: controlled-foreign-corporations

When is a foreign corporation a controlled foreign corporation (CFC), and who counts as a U.S. shareholder?

???

It is a CFC when **U.S. shareholders** together own **more than 50%** of its vote or value. A U.S. shareholder is a U.S. person owning **at least 10%** of the vote or value, so smaller U.S. owners do not count.

U.S. shareholders include its Subpart F income and net CFC tested income currently, whether or not it pays a dividend.

## net-cfc-tested-income
title: Tax on net CFC tested income
section: controlled-foreign-corporations

Bear Co., a domestic C corporation, includes \$500,000 of net CFC tested income from a wholly owned CFC that pays no foreign tax. At the 21% rate, how much U.S. tax does Bear Co. owe on it?

???

**\$63,000.** Bear Co. deducts 40% of the inclusion (\$200,000) and pays 21% × \$300,000, an effective rate of 12.6%.

If the CFC had paid foreign tax, Bear Co. could credit 90% of the tax tied to the inclusion. A later distribution of these earnings is not taxed again.

## foreign-tax-credit-limitation
title: Foreign tax credit limitation
section: the-foreign-tax-credit-limitation

Polar Inc., a U.S. corporation taxed at 21%, has \$1,000,000 of worldwide taxable income, of which \$300,000 is foreign-source general income. It paid \$80,000 of foreign income tax. How much can it credit this year?

???

**\$63,000.** The limitation is U.S. tax before credit × foreign-source ÷ worldwide taxable income: \$210,000 × 30%.

The excess \$17,000 carries **back 1 year and forward 10**. Credits in the net CFC tested income basket cannot be carried at all.

## creditable-foreign-taxes
title: Crediting vs. deducting foreign taxes
section: credit-or-deduction-for-foreign-taxes

A U.S. corporation's foreign branch pays a foreign income tax, a value-added tax it cannot recover, and a property tax. Which can the corporation credit against its U.S. tax?

???

**Only the income tax** (or a tax imposed in place of one, such as a withholding tax on dividends). The other two are deducted as business expenses.

Each year the choice is all or nothing: credit all creditable foreign income taxes, or deduct all of them.
