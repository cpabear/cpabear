---
chapter: far-comprehensive-income
---

## pufi
title: PUFI memory aid
section: what-goes-in-oci

PUFI: the items in OCI

???

- **P**ension and other postretirement benefit adjustments
- **U**nrealized gains and losses on available-for-sale (AFS) debt securities, plus gains and losses on cash flow hedges
- **F**oreign currency translation adjustments
- **I**nstrument-specific credit risk

An item not on the list goes through net income.

## pension-items-in-oci
title: Pension items in OCI
section: what-goes-in-oci

Two pension amounts recognized first in OCI

???

1. **Prior service cost**, from plan amendments that grant credit for past service.
2. **Net actuarial gains and losses**, from changes in assumptions and from differences between actual and expected returns on plan assets.

Both are later amortized from accumulated OCI into pension expense.

## cash-flow-hedge
title: Cash flow hedge
section: what-goes-in-oci

Cash flow hedge gain or loss: where first?

???

First to **OCI**. It is reclassified to earnings **when the hedged transaction affects earnings**.

## translation-vs-transaction
title: Translation vs. transaction
section: what-goes-in-oci

Foreign currency gains and losses: which go to OCI?

???

**Translation adjustments only**, from translating a foreign subsidiary's statements from its functional currency into the parent's reporting currency.

Remeasurement (used when the subsidiary's functional currency is the parent's currency) and transactions on receivables and payables both go to net income.

## tax-on-an-oci-gain
title: Tax on an OCI gain
section: recording-an-oci-item

\$40,000 unrealized AFS gain in OCI, 25% tax rate.

Entry for the tax effect?

???

```journal
Dr. OCI (tax effect)[oci] 10,000
Cr. Deferred tax liability[l] 10,000
```

The tax is charged to **OCI**, not to income tax expense, so the gain adds \$30,000 to equity, net of tax.

## investee-oci-entry
title: Investee OCI entry
section: an-equity-method-investees-oci

Kodiak owns 40% of Koala, equity method. Koala's net income \$100,000, OCI \$20,000.

Entry, ignoring taxes?

???

Each share keeps its character: net income to net income, OCI to OCI.

```journal
Dr. Investment in Koala[a] 48,000
Cr. Equity in earnings of Koala[r] 40,000
Cr. Share of investee's OCI[oci] 8,000
```

Dividends from Koala are neither. They reduce the investment account.

## oci-vs-aoci
title: OCI vs. AOCI
section: accumulated-other-comprehensive-income

OCI vs. AOCI

???

**OCI** is the current period's amount. **AOCI** is the running balance, a separate component of stockholders' equity.

OCI flows into AOCI the way net income flows into retained earnings.

## aoci-rollforward
title: AOCI rollforward
section: accumulated-other-comprehensive-income

AOCI \$30,000 credit, current OCI \$12,000 loss, \$5,000 gain reclassified to net income, net of tax.

Ending AOCI?

???

**\$13,000 credit** = \$30,000 - \$12,000 - \$5,000.

Reclassifying a gain takes it out of AOCI, so it reduces a credit balance.

## comprehensive-income-definition
title: Comprehensive income definition
section: comprehensive-income-and-the-change-in-equity

Comprehensive income: definition and formula

???

The change in a business's equity during a period from **nonowner sources**: every change except investments by owners and distributions to owners.

$$
\begin{aligned}
& \text{Comprehensive income} \\
& \quad = \text{Net income} + \text{OCI}
\end{aligned}
$$

## comprehensive-income-from-equity
title: Comprehensive income from equity
section: comprehensive-income-and-the-change-in-equity

Equity \$400,000 to \$500,000. Stock issued \$60,000, treasury stock bought \$10,000, cash dividends \$30,000.

Comprehensive income?

???

**\$80,000** = \$100,000 increase - \$60,000 + \$10,000 + \$30,000.

Start with the change in equity and remove the owner transactions: subtract what owners put in and add back what they took out. Stock dividends and splits do not enter, because total equity does not change.

## two-presentation-formats
title: Two presentation formats
section: presenting-comprehensive-income

Presenting comprehensive income: two formats

???

1. A **single continuous statement** that shows net income and then OCI.
2. **Two separate but consecutive statements**: an income statement, followed immediately by a statement of comprehensive income that begins with net income.

Presenting OCI only in the statement of changes in stockholders' equity is not allowed.

## nci-share-of-comprehensive-income
title: NCI's share of comprehensive income
section: noncontrolling-interest

Bear owns 75% of Grizzly: net income \$80,000, OCI \$20,000. Bear's own OCI \$30,000.

NCI's comprehensive income?

???

**\$25,000** = 25% × (\$80,000 + \$20,000).

The noncontrolling interest shares only in the subsidiary whose shares it holds. Bear's own OCI belongs entirely to Bear.

## why-reclassify
title: Purpose of reclassification
section: reclassification-adjustments

Why reclassify realized OCI items?

???

To avoid **counting the gain or loss twice** in comprehensive income. It was in OCI when it arose, and realization puts it in net income, so the same amount comes out of OCI in the same period.

## afs-sale-reclassification
title: AFS sale reclassification
section: reclassification-adjustments

AFS debt sold at its \$58,000 carrying amount. \$8,000 gain was in OCI in an earlier year.

Reclassification entry, ignoring taxes?

???

```journal
Dr. OCI (reclassification adjustment)[oci] 8,000
Cr. Fair value adjustment (AFS)[a] 8,000
```

The \$8,000 is now a realized gain in net income, so it comes out of OCI.

## oci-in-the-year-of-sale
title: OCI in the year of sale
section: a-gain-that-changes-before-the-sale

AFS bonds bought at par for \$50,000. Fair value \$56,000 at last year-end, sold this year for \$54,000.

This year's OCI, ignoring taxes?

???

**\$6,000 loss**, in two parts:

- Holding loss up to the sale: \$54,000 - \$56,000 = (\$2,000)
- Reclassification of the realized gain: \$50,000 - \$54,000 = (\$4,000)

Together they take out the \$6,000 gain that was in AOCI.

## afs-sale-two-measures
title: One sale, two measures
section: a-gain-that-changes-before-the-sale

AFS bond sold: net income vs. comprehensive income

???

**Net income** counts from **amortized cost**: the whole realized gain or loss.

**Comprehensive income** counts from the **fair value at the last year-end**: only this year's change in value.

So one sale can add a gain to net income and a loss to comprehensive income.

## reclassifying-a-loss
title: Reclassifying a loss
section: when-a-loss-comes-back

Loss reclassified out of AOCI: effect on net income, OCI, and comprehensive income

???

- **Net income:** decreases.
- **OCI:** increases by the same amount.
- **Comprehensive income:** no change. The loss was counted there when it arose.

## part-of-an-afs-holding-sold
title: Part of a holding sold
section: when-a-loss-comes-back

Part of an AFS bond holding sold: what leaves AOCI?

???

Only the unrealized gain or loss on the **bonds sold**. It moves to net income, and the rest stays in AOCI with the bonds that are kept.

## equity-method-sale-two-parts
title: Sale of equity method shares
section: when-the-investor-sells-its-shares

Equity method shares sold: two parts of the gain

???

1. The proceeds less the **carrying amount** of the shares sold.
2. The same fraction of the investee's OCI held in the **investor's AOCI**.

An accumulated OCI gain makes the gain on the sale larger, and an accumulated loss makes it smaller.

## aoci-on-shares-kept
title: AOCI on the shares kept
section: when-the-investor-sells-its-shares

Some shares sold, significant influence lost: AOCI on the shares kept

???

The investee's OCI that goes with those shares is **offset against their carrying amount**. It is not income.

Only the part that goes with the shares sold is in the gain or loss on the sale. If significant influence remained, the rest would stay in AOCI.
