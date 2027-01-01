---
uid: far-comprehensive-income
description: "Comprehensive income: what goes in OCI and AOCI, one or two statements, and reclassification adjustments. Free FAR chapter with practice questions."
---

# Statement of Comprehensive Income

<Picture name="share-price" />

Net income does not capture every change in a company's equity from nonowner sources. Under U.S. GAAP (**ASC 220**), a few kinds of gains and losses, mostly unrealized changes in the value of certain assets and liabilities, are kept out of net income so that it is not whipsawed by remeasurements that may reverse before they are ever realized. Those items are **other comprehensive income (OCI)**, and **comprehensive income** is the total of the two:

$$
\text{Comprehensive income} = \text{Net income} + \text{Other comprehensive income (OCI)}
$$

The FAR blueprint asks you to know the purpose and structure of the statement of comprehensive income and to identify which items belong in OCI. This chapter covers the OCI items, how they accumulate in equity, the two presentation formats, and the reclassification adjustments that move items into net income when they are realized.

---

## What Goes in OCI {/* #what-goes-in-oci */}

OCI includes gains and losses that U.S. generally accepted accounting principles (GAAP) recognize in equity but **exclude from net income**. Most are unrealized, so they are held in equity until they are realized or reclassified. The list is short and specific: if an item is not on it, it goes through net income.

:::tip[Remember PUFI]

| Letter | Component |
|--------|-----------|
| **P** | **P**ension and other postretirement benefit adjustments (prior service cost and net actuarial gains and losses not yet recognized in expense) |
| **U** | **U**nrealized gains and losses on available-for-sale (AFS) debt securities, plus gains and losses on cash flow hedges |
| **F** | **F**oreign currency translation adjustments |
| **I** | **I**nstrument-specific credit risk (the part of the change in fair value of a liability measured under the fair value option that is caused by the entity's own credit risk) |

:::

<Picture name="retired" />

**Pension adjustments.** When an employer sponsors a defined benefit plan, two kinds of change are recognized first in OCI rather than in pension expense: **prior service cost**, from plan amendments that grant credit for past service, and **net actuarial gains and losses**, from changes in assumptions and from differences between actual and expected returns on plan assets. Both are later amortized from accumulated OCI into pension expense.

**AFS debt securities and cash flow hedges.** AFS debt securities are reported at fair value, and their unrealized gains and losses go to OCI. The exception is credit losses, which go to net income through an allowance (see the investments chapter). For a **cash flow hedge**, the change in the hedging instrument's fair value that is included in the assessment of hedge effectiveness is recorded in OCI and reclassified to earnings when the hedged transaction affects earnings. Under current hedge accounting rules, the older idea of separating an "effective portion" no longer applies.

<Picture name="globe" />

**Foreign currency translation adjustments.** When a foreign subsidiary's statements are **translated** from its functional currency into the parent's reporting currency, the resulting translation adjustment goes to OCI. Do not confuse translation with **remeasurement**, which is used when the subsidiary's functional currency is the parent's currency, or with foreign currency **transaction** gains and losses on receivables and payables. Both of those go to net income.

<RealExample logos="coca-cola" title="Currency swings that stay out of net income">

Translation can swing a long way in both directions. Coca-Cola does business around the world and reports in dollars. In 2024, translation adjustments took away \$2.9 billion, and in 2025 they gave back \$2.9 billion, both net of tax. Neither amount is in its consolidated net income, which was \$10.6 billion in 2024 and \$13.1 billion in 2025. Both are in OCI ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/R4.htm)).

</RealExample>

**Instrument-specific credit risk.** When an entity elects the **fair value option** for a financial liability, the part of the change in fair value caused by a change in its own credit risk is reported in OCI rather than net income.

Just as important is what is **not** in OCI. Equity securities with readily determinable fair values are measured at fair value through **net income**, so their fair value changes never touch OCI. Unrealized gains and losses on trading debt securities also go to net income.

```drawing
id: FIG-FAR-00054
# Of these four changes, two go to OCI
text: Four pictures. A rise in the price of stock that a company holds goes to net income. A rise in the price of an AFS bond goes to OCI. A change in the dollar cost of a bill to pay in yen goes to net income. The translation of a French subsidiary's books goes to OCI.
slide: far/2.4/fool/2
cards h=200
- ![shares] Stock goes up ;; Net income
- ![bond] AFS bond goes up ;; __OCI__
- ![invoice] A bill in yen changes ;; Net income
- ![french-ski-shop] A French subsidiary // is translated ;; __OCI__
```

<MultipleChoice id="MCQ-FAR-00068">

Polar Co. had each of the following items in Year 2. Which of them should Polar report in other comprehensive income?

- An unrealized gain on equity securities with a readily determinable fair value
  > Under GAAP, equity securities with readily determinable fair values are measured at fair value through net income. Their unrealized gains never pass through OCI.
- A foreign currency transaction loss on a payable denominated in euros
  > Transaction gains and losses on foreign-currency receivables and payables go to net income. Only translation adjustments from translating a foreign operation's statements go to OCI.
- [o] A noncredit decline in fair value of available-for-sale debt securities
  > Unrealized gains and losses on AFS debt securities go to OCI. Only the credit loss portion of a decline goes to net income, through an allowance.
- An unrealized gain on debt securities classified as trading
  > Trading debt securities are measured at fair value with every change in net income, because they are held for short-term profit.

OCI is a short, specific list: pension adjustments, unrealized gains and losses on AFS debt securities (other than credit losses) and cash flow hedges, foreign currency translation adjustments, and instrument-specific credit risk on liabilities measured under the fair value option. Every other gain or loss, including the other three items here, flows through net income.

```drawing
id: FIG-FAR-00680
# Only one kind of change in value waits in OCI
text: A table. Equity securities: Net income. Trading debt securities: Net income. AFS debt securities, from credit: Net income. AFS debt securities, all else: OCI.
table Change in the value of | Goes to
- Equity securities | Net income
- Trading debt securities | Net income
- AFS debt securities, from credit | Net income
- AFS debt securities, all else | __OCI__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00069">

Bear Co.'s reporting currency is the U.S. dollar. In Year 2, Bear had the following items, all before income taxes:

| Item | Amount |
|---|---:|
| Translation loss on a subsidiary whose functional currency is the euro | \$30,000 |
| Remeasurement gain on a subsidiary whose functional currency is the U.S. dollar | 20,000 |
| Transaction loss on a payable denominated in yen | 5,000 |
| Prior service cost from a pension plan amendment, not yet recognized in pension expense | 12,000 |

What amount should Bear report as other comprehensive loss, before income taxes, for Year 2?

- \$22,000
  > This nets the remeasurement gain against the OCI items: \$42,000 - \$20,000. Remeasurement gains and losses go to net income, so the gain does not reduce the loss in OCI.
- \$30,000
  > This counts only the \$30,000 translation loss and leaves out the prior service cost. Prior service cost from a plan amendment is recognized first in OCI and amortized into pension expense later.
- [o] \$42,000
  > The translation loss and the prior service cost are both OCI items (\$30,000 + \$12,000), and the other two items go to net income.
- \$47,000
  > This adds the transaction loss: \$42,000 + \$5,000. Gains and losses on payables denominated in a foreign currency are transaction gains and losses, which go to net income.

Other comprehensive loss before tax is \$30,000 + \$12,000 = \$42,000. Translating a subsidiary whose functional currency is not the reporting currency produces a translation adjustment in OCI, and prior service cost goes to OCI until it is amortized. The remeasurement gain and the transaction loss are both in net income.

```drawing
id: FIG-FAR-00681
# Translation goes to OCI, and remeasurement does not
text: A table. Translation loss, OCI: ($30,000). Remeasurement gain, Net income: $20,000. Transaction loss, Net income: (5,000). Prior service cost, OCI: (12,000). Total, before tax, Net income: $15,000; OCI: ($42,000).
table | Net income | OCI
- Translation loss | | ($30,000)
- Remeasurement gain | $20,000 |
- Transaction loss | (5,000) |
- Prior service cost | | (12,000)
- (total) Total, before tax | $15,000 | ($42,000)
```

</MultipleChoice>

### Recording an OCI Item {/* #recording-an-oci-item */}

Bear Co. holds AFS debt securities with an amortized cost of \$200,000 and a year-end fair value of \$215,000. The \$15,000 increase is an unrealized gain recorded in OCI:

```journal
Dr. Fair value adjustment (AFS)[a]           15,000
    Cr. OCI (unrealized gain on AFS securities)[oci]   15,000
```

OCI items have tax effects, just like items in net income. At a 25% rate, Bear also records deferred tax of \$3,750 (\$15,000 × 25%) against OCI, so the gain adds \$11,250 to equity net of tax:

```journal
Dr. OCI (tax effect)[oci]          3,750
    Cr. Deferred tax liability[l]      3,750
```

```drawing
id: FIG-FAR-00055
# A quarter of the gain is deferred tax
text: A bar of the $15,000 unrealized gain in two parts. $11,250 is added to equity, and $3,750 is a deferred tax liability.
slide: far/2.4/bond/2
stack max=15000 Bear's $15,000 unrealized gain
- green 11250 $11,250 ;; Added to equity, in AOCI
- (hatch) 3750 $3,750 ;; Deferred tax liability
```

<MultipleChoice id="MCQ-FAR-00070">

At December 31, Year 2, available-for-sale debt securities that Grizzly Inc. bought at par during the year for \$300,000 had a fair value of \$340,000. The unrealized gain is taxable only on sale, at 25%. Which of the following entries should Grizzly make for the income tax effect of the gain?

- Debit income tax expense; credit deferred tax liability
  > The tax effect follows the item it relates to. The gain is in OCI, not net income, so its tax effect is charged to OCI rather than to income tax expense.
- Debit OCI; credit income taxes payable
  > The gain is not taxable until the securities are sold, so no tax is payable for Year 2. The tax is deferred.
- No entry until Grizzly sells the securities
  > The securities' carrying amount now exceeds their tax basis by \$40,000, a temporary difference. Grizzly recognizes the deferred tax on it now, not when the securities are sold.
- [o] Debit OCI; credit deferred tax liability
  > The gain creates a taxable temporary difference, and its tax effect is recorded in OCI with the gain.

Grizzly records the unrealized gain in OCI, then the deferred tax on it, \$40,000 × 25% = \$10,000, also against OCI:

```journal
Dr. Fair value adjustment (AFS)[a]                 40,000
    Cr. OCI (unrealized gain on AFS securities)[oci]   40,000
Dr. OCI (tax effect)[oci]                          10,000
    Cr. Deferred tax liability[l]                      10,000
```

The gain increases accumulated other comprehensive income by \$30,000, net of tax.

```drawing
id: FIG-FAR-00682
# The tax follows the gain into OCI
text: A table. Gain in value, Balance sheet: Securities up $40,000; OCI: +$40,000. Tax on it, at 25%, Balance sheet: Deferred tax up $10,000; OCI: -$10,000. Added to AOCI, OCI: $30,000.
table | Balance sheet | OCI
- Gain in value | Securities up $40,000 | +$40,000
- Tax on it, at 25% | Deferred tax up $10,000 | -$10,000
- (total) Added to AOCI | | __$30,000__
```

</MultipleChoice>

### An Equity Method Investee's OCI {/* #an-equity-method-investees-oci */}

<Picture name="board" />

PUFI covers the OCI items a company produces from its own assets and liabilities. A company that holds an investment under the equity method also reports its share of the investee's OCI. The equity method gives the investor its slice of every change in the investee's equity from nonowner sources, and each slice keeps its character: the investor's share of the investee's net income goes to its own net income, as equity in earnings, and its share of the investee's OCI goes to its own OCI. Both increase the investment account. Dividends from the investee are neither. They return part of the investment, so they reduce the investment account and are not income at all (see the investments chapter).

Bear Co. owns 30% of Polar Co. For Year 2, Polar reports net income of \$200,000 and an unrealized gain of \$50,000 on available-for-sale debt securities in its OCI, and it pays dividends of \$40,000. Ignoring income taxes, Bear records its shares of Polar's income and OCI, and then the dividend it receives:

```journal
Dr. Investment in Polar[a]               75,000
    Cr. Equity in earnings of Polar[r]       60,000
    Cr. Share of investee's OCI[oci]         15,000
Dr. Cash[a]                              12,000
    Cr. Investment in Polar[a]               12,000
```

Bear's net income includes \$60,000 (30% × \$200,000), its OCI includes \$15,000 (30% × \$50,000), and the investment account rises by \$63,000. The \$15,000 then sits in Bear's accumulated other comprehensive income alongside its own OCI items, until Bear sells some or all of its shares (see [When the Investor Sells Its Shares](#when-the-investor-sells-its-shares)).

<MultipleChoice id="MCQ-FAR-00071">

Grizzly Inc.'s 25% investment in Kodiak Corp., accounted for by the equity method, had a fair value of \$1,500,000 at December 31, Year 2. For Year 2, Kodiak reported net income of \$400,000 and a foreign currency translation gain of \$80,000 in other comprehensive income, and it paid dividends of \$100,000. Ignore income taxes. What amounts from the investment should Grizzly include in its Year 2 net income and other comprehensive income, respectively?

- \$75,000; \$20,000
  > This reduces equity in earnings by Grizzly's \$25,000 share of the dividends (25% × \$100,000): \$100,000 - \$25,000. Dividends from an equity method investee reduce the investment account, not income.
- \$100,000; \$0
  > This leaves out Grizzly's share of Kodiak's OCI. Under the equity method, the investor reports its share of the investee's OCI in its own OCI.
- [o] \$100,000; \$20,000
  > Grizzly's 25% share of Kodiak's net income goes to its net income, and its 25% share of the translation gain goes to its OCI.
- \$120,000; \$0
  > This adds the share of Kodiak's OCI to equity in earnings: \$100,000 + \$20,000. The investee's OCI items keep their character, so Grizzly's share is OCI, not net income.

Grizzly records equity in earnings of 25% × \$400,000 = \$100,000 in net income and its share of Kodiak's translation gain, 25% × \$80,000 = \$20,000, in OCI, so its comprehensive income from the investment is \$120,000. The \$25,000 of dividends it receives reduces the investment account and is not income. The investment's fair value is not used under the equity method.

```drawing
id: FIG-FAR-00683
# Each share goes where the whole went at Kodiak
text: A table. Net income, Kodiak: $400,000; Grizzly's 25%: $100,000; Goes to: Net income. Translation gain, Kodiak: 80,000; Grizzly's 25%: 20,000; Goes to: OCI. Dividends, Kodiak: 100,000; Grizzly's 25%: 25,000; Goes to: The investment.
table | Kodiak | Grizzly's 25% | Goes to
- Net income | $400,000 | $100,000 | Net income
- Translation gain | 80,000 | 20,000 | __OCI__
- Dividends | 100,000 | 25,000 | The investment
[phone]
table | Grizzly's 25% | Goes to
- Net income | $100,000 | Net income
- Translation gain | 20,000 | __OCI__
- Dividends | 25,000 | The investment
```

</MultipleChoice>

---

## Accumulated Other Comprehensive Income {/* #accumulated-other-comprehensive-income */}

Each period's OCI flows into **accumulated other comprehensive income (AOCI)**, a separate component of stockholders' equity, in the same way that net income flows into retained earnings. When an item is reclassified into net income, it leaves AOCI: reclassifying a gain lowers AOCI, and reclassifying a loss raises it.

```drawing
id: FIG-FAR-00056
# There are two paths into equity
text: Two paths side by side. This year's net income goes into retained earnings, which holds every year so far. This year's OCI goes into accumulated OCI, or AOCI, which does the same.
slide: far/2.4/paths
svg h=410
<g><text class="ax" x="190" y="36">This year</text></g>
<g><text class="ax" x="1010" y="36">Every year so far, in equity</text></g>
<g><picture name="register" x="75" y="210" width="150" height="150" /><text x="190" y="152" font-weight="500">Net income</text></g>
<road y="139" from="560" to="960" />
<g><text x="1010" y="152" font-weight="500">Retained earnings</text></g>
<g><picture name="waiting-coins" x="75" y="400" width="150" height="150" /><text x="190" y="342" font-weight="500">OCI</text></g>
<road y="329" from="560" to="960" class="green" />
<g><text x="1010" y="342" font-weight="500">Accumulated OCI (AOCI)</text></g>
[phone]
svg h=490
<g><text class="ax" x="0" y="36">This year</text></g>
<g><text class="ax" x="470" y="36">Every year so far</text></g>
<g><picture name="register" x="65" y="190" width="130" height="130" /><text x="0" y="236" font-weight="500">Net income</text></g>
<road y="130" from="190" to="420" />
<g><text x="470" y="142" font-weight="500">Retained earnings</text></g>
<g><picture name="waiting-coins" x="65" y="430" width="130" height="130" /><text x="0" y="476" font-weight="500">OCI</text></g>
<road y="370" from="190" to="420" class="green" />
<g><text x="470" y="382" font-weight="500">AOCI</text></g>
```

Companies track AOCI by component, and the notes show a rollforward like this one for Polar Co.:

```statement
Polar Co.
Note: Changes in Accumulated Other Comprehensive Income

| Beginning AOCI | Current OCI | Reclassification | Ending AOCI
AFS unrealized gains | $12,000 | $8,000 | $(3,000) | $17,000
Pension adjustments | (25,000) | (10,000) | 5,000 | (30,000)
Translation adjustments | 18,000 | (6,000) | - | 12,000
---
Total AOCI | $5,000 | $(8,000) | $2,000 | $(1,000)
===
```

<MultipleChoice id="MCQ-FAR-00072">

Bear Co.'s accumulated other comprehensive income was a \$60,000 credit balance, net of tax, at January 1, Year 2. During Year 2, Bear had the following items, all before income taxes:

| Item | Amount |
|---|---:|
| Unrealized holding gain on available-for-sale debt securities | \$24,000 |
| Unrealized holding gain on equity securities with readily determinable fair values | 10,000 |
| Reclassification adjustment for a gain realized on the sale of available-for-sale debt securities | 8,000 |
| Net actuarial loss on the defined benefit pension plan, not yet recognized in pension expense | 20,000 |

Bear's income tax rate is 25%. What amount should Bear report as accumulated other comprehensive income in its December 31, Year 2, balance sheet?

- [o] \$57,000
  > OCI for Year 2 is a \$4,000 loss before tax (\$24,000 - \$8,000 - \$20,000), or \$3,000 after tax, which reduces AOCI from \$60,000.
- \$63,000
  > This leaves out the reclassification adjustment: OCI of (\$24,000 - \$20,000) × 75% = \$3,000 added to \$60,000. The \$8,000 realized gain moved into net income, so it comes out of AOCI.
- \$64,500
  > This includes the gain on equity securities: OCI of (\$24,000 + \$10,000 - \$8,000 - \$20,000) × 75% = \$4,500 added to \$60,000. Equity securities with readily determinable fair values are measured at fair value through net income, so their gains never enter OCI.
- \$72,000
  > This treats the actuarial loss as part of pension expense: OCI of (\$24,000 - \$8,000) × 75% = \$12,000 added to \$60,000. Net actuarial gains and losses are recognized first in OCI and amortized into pension expense later.

| Year 2 other comprehensive income | Amount |
|---|---:|
| Unrealized holding gain on AFS debt securities | \$24,000 |
| Reclassification adjustment | (8,000) |
| Net actuarial loss | (20,000) |
| OCI before tax | (4,000) |
| Income tax effect (25%) | 1,000 |
| **OCI, net of tax** | **(\$3,000)** |

AOCI at December 31, Year 2, is \$60,000 - \$3,000 = \$57,000. The \$10,000 gain on equity securities is in net income, so it reaches retained earnings, not AOCI.

```drawing
id: FIG-FAR-00684
# AOCI moves only by what went through OCI
text: A running total: January 1, $60,000; gain on AFS securities, plus $24,000; moved to net income, minus $8,000; pension loss, minus $20,000; tax at 25%, plus $1,000; December 31, $57,000. The gain on equity securities is in net income.
bridge h=360 min=40000 $
- (start) January 1 | 60000
- Gain on AFS // securities | +24000
- Moved to // net income | -8000
- Pension // loss | -20000
- Tax at // 25% | +1000
- (total) December 31 | 57000
small The columns start at $40,000. The gain on equity securities is in net income.
[phone]
table | Amount
- January 1 | $60,000
- Gain on AFS securities | 24,000
- Moved to net income | (8,000)
- Pension loss | (20,000)
- Tax at 25% | 1,000
- (total) December 31 | $57,000
small The gain on equity securities is in net income.
```

</MultipleChoice>

### Comprehensive Income and the Change in Equity {/* #comprehensive-income-and-the-change-in-equity */}

<Picture name="safe" />

The FASB's conceptual framework defines comprehensive income as the change in a business's equity during a period from transactions and other events and circumstances from nonowner sources. Put simply, it is every change in equity except investments by owners and distributions to owners. Issuing stock, buying treasury stock, and declaring dividends all change equity, but they are dealings with owners, so none of them is part of comprehensive income.

The definition gives a quick way to find comprehensive income, or to check it: start with the change in total equity and remove the owner transactions. Polar Co.'s total equity rose from \$900,000 to \$1,150,000 during Year 2. Polar issued common stock for \$100,000, bought treasury stock for \$30,000, and declared cash dividends of \$50,000:

| Polar Co., Year 2 | Amount |
|---|---:|
| Increase in total equity (\$1,150,000 - \$900,000) | \$250,000 |
| Less: common stock issued | (100,000) |
| Add: treasury stock purchased | 30,000 |
| Add: cash dividends declared | 50,000 |
| **Comprehensive income** | **\$230,000** |

The same amounts take equity from its opening balance to its closing one, and comprehensive income is the step that the owners had no part in:

```drawing
id: FIG-FAR-00057
# What moved Polar's equity in Year 2
text: A running total of Polar's equity in Year 2. It starts at $900,000. Stock issued adds $100,000, and treasury stock and dividends take away $80,000. Comprehensive income adds the other $230,000, and equity ends at $1,150,000.
slide: far/2.4/statement/3
bridge h=400 min=800000 $
- (start) gray January 1 | 900000
- gray Stock // issued | +100000
- Treasury stock // and dividends | -80000
- Comprehensive // income | +230000
- (total) December 31 | 1150000
[phone]
stack max=1150000 January 1
- gray 900000 $900,000 ;; Total equity
stack max=1150000 December 31
- gray 920000 $920,000 ;; After the owners' transactions: // $900,000 + $100,000 - $80,000
- green 230000 $230,000 ;; Comprehensive income
```

If Polar's net income was \$210,000, its OCI was \$20,000. A stock dividend or stock split does not enter the calculation, because it moves amounts between equity accounts without changing total equity. Two other kinds of entries change equity without being part of the current period's comprehensive income: the correction of an error in a prior period and the cumulative effect of a change in accounting principle both adjust beginning retained earnings, so they would be removed as well.

<MultipleChoice id="MCQ-FAR-00073">

Kodiak Corp.'s total stockholders' equity was \$2,400,000 at January 1, Year 2, and \$2,650,000 at December 31, Year 2. During Year 2, Kodiak issued common stock for \$300,000, bought treasury stock for \$120,000, declared and paid cash dividends of \$80,000, and distributed a 10% stock dividend, transferring \$90,000 from retained earnings to paid-in capital. It had no prior period adjustments or accounting changes. What amount should Kodiak report as comprehensive income for Year 2?

- \$30,000
  > This treats the treasury stock purchase as a loss: \$250,000 - \$300,000 + \$80,000. Buying back shares is a distribution to owners, so it is added back to the change in equity, like dividends.
- \$70,000
  > This leaves the cash dividends in comprehensive income: \$250,000 - \$300,000 + \$120,000. Dividends are distributions to owners, so they are added back to the change in equity.
- [o] \$150,000
  > The \$250,000 increase in equity, less the \$300,000 invested by owners, plus the \$120,000 of treasury stock and the \$80,000 of dividends distributed to them.
- \$250,000
  > This is the whole change in equity. Comprehensive income excludes investments by owners and distributions to owners.

| Kodiak Corp., Year 2 | Amount |
|---|---:|
| Increase in total equity (\$2,650,000 - \$2,400,000) | \$250,000 |
| Less: common stock issued | (300,000) |
| Add: treasury stock purchased | 120,000 |
| Add: cash dividends | 80,000 |
| **Comprehensive income** | **\$150,000** |

The stock dividend moved \$90,000 from retained earnings to paid-in capital without changing total equity, so it needs no adjustment.

```drawing
id: FIG-FAR-00685
# Comprehensive income is the piece that is missing
text: Bars to compare. What raised equity: $300,000 (stock issued) and $150,000 (comprehensive income). Where it went: $120,000 (treasury stock), $80,000 (dividends) and $250,000 (increase in equity).
stack max=450000 What raised equity
- gray 300000 $300,000 ;; Stock issued
- green 150000 __$150,000__ ;; Comprehensive income
stack max=450000 Where it went
- dark 120000 $120,000 ;; Treasury stock
- dark 80000 $80,000 ;; Dividends
- gray 250000 $250,000 ;; Increase in equity
```

</MultipleChoice>

---

## Presenting Comprehensive Income {/* #presenting-comprehensive-income */}

<Picture name="report" />

GAAP allows two formats. Under either one, OCI must appear in a **statement of comprehensive income**; it may not be presented only in the statement of changes in stockholders' equity. (An entity with no OCI items does not need to report comprehensive income, and not-for-profit entities are not required to report it.)

**A single continuous statement** shows net income and OCI together:

```statement
Cub Entertainment
Statement of Comprehensive Income
Year Ended December 31

| Amount
Revenues | $900,000
Expenses | 650,000
---
Net income | 250,000

Other comprehensive income:
  Unrealized gain on AFS debt securities (net of $6,000 tax) | 18,000
  Foreign currency translation loss (net of $3,000 tax benefit) | (9,000)
  Pension adjustment (net of $2,000 tax benefit) | (6,000)
---
    Total other comprehensive income | 3,000
---
Comprehensive income | $253,000
===
```

**Two separate but consecutive statements** consist of a traditional income statement that ends with net income, followed immediately by a statement of comprehensive income that begins with net income and adds the OCI items. For Cub, the second statement would start at net income of \$250,000 and end at the same \$253,000. Bear Co.'s [statements of comprehensive income](./sample-financial-statements.md#statements-of-comprehensive-income) in the Sample Financial Statements chapter use this format, with a reclassification adjustment, and so do Apple's.

<RealExample logos="lululemon" title="One statement, from revenue to comprehensive income">

lululemon uses the single statement. For fiscal 2025, it runs from net revenue to net income of \$1.58 billion, and then goes on to comprehensive income of \$1.77 billion ([Form 10-K for fiscal 2025](https://www.sec.gov/Archives/edgar/data/1397187/000139718726000020/R5.htm)).

</RealExample>

Either way, each OCI component can be shown **net of tax**, as above, or **before tax**, with a single line for the aggregate tax effect. The tax effect of each component must be shown on the face of the statement or disclosed in the notes. Cub's OCI presented before tax looks like this:

```statement
Cub Entertainment
Statement of Comprehensive Income (Partial)
Year Ended December 31

| Amount
Other comprehensive income:
  Unrealized gain on AFS debt securities | $24,000
  Foreign currency translation loss | (12,000)
  Pension adjustment | (8,000)
---
    Other comprehensive income, before tax | 4,000
  Income tax effect | (1,000)
---
    Other comprehensive income, net of tax | $3,000
```

When a company has a noncontrolling interest, comprehensive income is also split between the amount attributable to the parent and the amount attributable to the noncontrolling interest.

<MultipleChoice id="MCQ-FAR-00074">

Cub Entertainment, a for-profit company, had unrealized gains on available-for-sale debt securities and foreign currency translation adjustments in Year 2. Which of the following ways of presenting its other comprehensive income (OCI) is permitted under U.S. GAAP?

- OCI shown only in the statement of changes in stockholders' equity
  > OCI may not be presented only in the statement of changes in equity. It must appear in a statement of comprehensive income, either a single continuous statement or two consecutive statements.
- OCI shown only in the notes, with the AOCI balance reported in the balance sheet
  > Disclosure in the notes does not replace presentation. The OCI items must appear in a statement of comprehensive income, and AOCI is then a component of equity.
- OCI listed with other gains in the income statement, before net income
  > OCI items are excluded from net income. In a single continuous statement they come after net income, and the total is comprehensive income.
- [o] A statement of comprehensive income immediately after the income statement
  > Two separate but consecutive statements are one of the two permitted formats. The income statement ends with net income, and the next statement starts there and adds the OCI items.

GAAP allows OCI to be presented in a single continuous statement of comprehensive income, or in two separate but consecutive statements: an income statement followed immediately by a statement of comprehensive income. Either way, OCI must appear in a statement of comprehensive income, below net income, and the tax effect of each component is shown on the face of the statement or in the notes.

```drawing
id: FIG-FAR-00686
# Two ways to show OCI, both of them below net income
text: One statement: Net income; Then OCI; Comprehensive income. Two statements in a row: The first ends with net income; The second adds OCI to it.
buckets
- One statement
  - Net income
  - Then OCI
  - Comprehensive income
- Two statements in a row
  - The first ends with net income
  - The second adds OCI to it
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00075">

Polar Co. presents each component of other comprehensive income before tax, with a single line for the aggregate income tax effect. For Year 2, Polar reported net income of \$250,000 and had the following OCI items, all before tax:

| Item | Amount |
|---|---:|
| Unrealized gain on available-for-sale debt securities | \$30,000 |
| Foreign currency translation loss | 10,000 |
| Net actuarial loss on the defined benefit pension plan | 4,000 |

Polar's income tax rate of 25% applies to all three items. What amount should Polar report on the aggregate income tax line in other comprehensive income for Year 2?

- [o] \$4,000
  > The three items net to \$16,000 of OCI before tax (\$30,000 - \$10,000 - \$4,000), and the tax effect is 25% of that net amount: \$16,000 × 25%.
- \$5,000
  > This leaves out the net actuarial loss: (\$30,000 - \$10,000) × 25%. Actuarial losses not yet recognized in pension expense are OCI items, and their tax benefit reduces the aggregate tax effect.
- \$7,500
  > This is the tax on the AFS gain alone: \$30,000 × 25%. The losses have tax benefits that offset part of it, so the aggregate line shows the net effect.
- \$11,000
  > This takes 25% of \$44,000, adding the losses to the gain. The losses reduce OCI, so they are subtracted before the tax effect is computed.

| Year 2 other comprehensive income | Amount |
|---|---:|
| Unrealized gain on AFS debt securities | \$30,000 |
| Foreign currency translation loss | (10,000) |
| Net actuarial loss | (4,000) |
| Total OCI before tax | 16,000 |
| Income tax effect (25%) | (4,000) |
| **Total OCI, net of tax** | **\$12,000** |

Comprehensive income is \$250,000 + \$12,000 = \$262,000. The tax effect of each component must still be shown on the face of the statement or disclosed in the notes.

```drawing
id: FIG-FAR-00687
# The tax is 25% of what the losses leave
text: Bars to compare. The $30,000 gain: $10,000 (translation loss), $4,000 (pension loss) and $16,000 (OCI before tax). OCI before tax: $12,000 (net of tax) and $4,000 (tax).
stack max=30000 The $30,000 gain
- gray 10000 $10,000 ;; Translation loss
- dark 4000 $4,000 ;; Pension loss
- green 16000 $16,000 ;; OCI before tax
stack max=30000 OCI before tax
- green 12000 $12,000 ;; Net of tax
- (hatch) 4000 __$4,000__ ;; Tax
```

</MultipleChoice>

### Noncontrolling Interest {/* #noncontrolling-interest */}

A consolidated statement of comprehensive income reports the whole group's net income and OCI, including the parts that belong to the outside shareholders of a subsidiary the parent does not wholly own. After the totals, the statement shows how much of net income and how much of comprehensive income is attributable to the parent and how much to the noncontrolling interest (NCI). The NCI shares only in the results of the subsidiary whose shares it holds. OCI that arises in the parent itself, or in a wholly owned subsidiary, belongs entirely to the parent.

Bear Co. owns 80% of Sloth Security. Consolidated net income for Year 2 is \$500,000, of which \$100,000 is Sloth's, with no intra-entity transactions or fair value adjustments to consider. Consolidated OCI is \$40,000: a \$25,000 unrealized gain on Bear's own available-for-sale debt securities and a \$15,000 unrealized gain on Sloth's. The NCI receives 20% of Sloth's amounts and nothing of Bear's:

| Attributable to | Net income | OCI | Comprehensive income |
|---|---:|---:|---:|
| Bear Co. | \$480,000 | \$37,000 | \$517,000 |
| Noncontrolling interest | 20,000 | 3,000 | 23,000 |
| **Total** | **\$500,000** | **\$40,000** | **\$540,000** |

The NCI's \$23,000 is 20% × (\$100,000 + \$15,000), and Bear's \$517,000 is the rest of consolidated comprehensive income. The NCI's share is not an expense: consolidated net income and consolidated comprehensive income include it, and the attribution only divides each total between the two groups of owners.

<MultipleChoice id="MCQ-FAR-00076">

Grizzly Inc. owns 70% of Panda Industries. Its Year 2 consolidated net income of \$900,000 includes Panda's net income of \$200,000, with no intra-entity transactions or fair value adjustments. Consolidated other comprehensive income was \$50,000: a \$30,000 unrealized gain on Panda's available-for-sale debt securities and a \$20,000 net actuarial gain on Grizzly's own pension plan. Grizzly declared dividends of \$100,000. What amount should Grizzly report as comprehensive income attributable to the noncontrolling interest for Year 2?

- \$60,000
  > This is the NCI's share of net income only: 30% × \$200,000. Comprehensive income attributable to the NCI also includes its 30% share of Panda's OCI.
- [o] \$69,000
  > The NCI receives 30% of Panda's \$200,000 of net income and 30% of Panda's \$30,000 of OCI: \$60,000 + \$9,000.
- \$75,000
  > This applies 30% to all \$50,000 of consolidated OCI: \$60,000 + \$15,000. The actuarial gain arose in Grizzly's own pension plan, so it belongs entirely to Grizzly's shareholders.
- \$285,000
  > This applies 30% to consolidated comprehensive income of \$950,000. The NCI shares only in Panda's results, not in income that Grizzly earns itself.

Comprehensive income attributable to the NCI is 30% × (\$200,000 + \$30,000) = \$69,000. Consolidated comprehensive income is \$900,000 + \$50,000 = \$950,000, so \$881,000 is attributable to Grizzly. Grizzly's dividends are distributions to its own shareholders and do not affect comprehensive income.

```drawing
id: FIG-FAR-00688
# The others own 30% of Panda, and nothing of Grizzly
text: Bars to compare. Consolidated comprehensive income: $950,000: $720,000 (Grizzly alone) and $230,000 (Panda). Panda's $230,000, split: $161,000 (Grizzly's 70%) and $69,000 (noncontrolling interest: 30%).
stack max=950000 Consolidated comprehensive income: $950,000
- gray 720000 $720,000 ;; Grizzly alone
- dark 230000 $230,000 ;; Panda
stack max=230000 Panda's $230,000, split
- gray 161000 $161,000 ;; Grizzly's 70%
- green 69000 $69,000 ;; Noncontrolling interest: 30%
```

</MultipleChoice>

---

## Reclassification Adjustments {/* #reclassification-adjustments */}

<Picture name="mirror-lantern" />

When an OCI item is **realized**, for example when AFS securities are sold, the gain or loss is recognized in net income. Because the same gain was already included in OCI when it arose, a **reclassification adjustment** removes it from OCI in the same period. Without it, the gain would be counted twice in comprehensive income.

Kodiak Partners holds AFS debt securities with an amortized cost of \$100,000. It previously recorded a \$10,000 unrealized gain in OCI, so the securities are carried at \$110,000. In the current year, it sells them for \$110,000. The sale produces a realized gain of \$10,000 in net income:

```journal
Dr. Cash[a]                               110,000
    Cr. AFS debt securities[a]                100,000
    Cr. Realized gain on sale of securities[g]    10,000
```

The reclassification adjustment removes the gain from OCI and eliminates the fair value adjustment:

```journal
Dr. OCI (reclassification adjustment)[oci]     10,000
    Cr. Fair value adjustment (AFS)[a]        10,000
```

For the year, net income includes the \$10,000 gain and OCI includes a \$10,000 reduction, so comprehensive income is unaffected by the sale: the gain was already in comprehensive income in the year the value rose. AOCI for these securities returns to zero. Companies disclose the amounts reclassified out of AOCI, by component and by the income statement line affected, either on the face of the statement or in the notes.

```drawing
id: FIG-FAR-00058
# The adjustment keeps the gain from counting twice
text: A running total of Kodiak's comprehensive income over the two years. In the year the value rose, OCI adds $10,000. In the year of the sale, net income adds $10,000, and the reclassification adjustment in OCI takes away $10,000. Both years together come to $10,000.
slide: far/2.4/back/5
bridge h=380 $
- (start) green Year it rose: // OCI | 10000
- Year of sale: // net income | +10000
- Year of sale: // OCI | -10000
- (total) Both years // together | 10000
[phone]
stack max=20000 The year it rose
- green 10000 $10,000 ;; OCI
stack max=20000 The year of the sale
- green 10000 +$10,000 ;; Net income
- (hatch) 10000 -$10,000 ;; OCI: the reclassification adjustment
eq Both years together: **$10,000**
```

<RealExample logos="procter-gamble" title="Losses that moved from AOCI to net income">

Securities are not the only items that leave AOCI. Over the years, Procter & Gamble's currency losses in Argentina built up there. In fiscal 2025, the company substantially liquidated its operations in Argentina, which released the losses into net income as a charge of \$752 million, with no cash paid for it ([Form 10-K for fiscal 2025](https://www.sec.gov/Archives/edgar/data/80424/000008042425000076/R21.htm)). Taxes aside, OCI rose by the same amount, so the charge left comprehensive income unchanged.

</RealExample>

This table compares net income with comprehensive income:

| Feature                      | Net Income | Comprehensive Income                 |
| ---------------------------- | ---------- | ------------------------------------ |
| Includes operating results   | Yes        | Yes                                  |
| Includes OCI items           | No         | Yes                                  |
| Closed to                    | Retained earnings | Net income portion to retained earnings; OCI portion to AOCI |
| Realized OCI items           | Included when realized | Reclassified out of OCI, so not counted twice |

:::warning[Common exam traps]

Fair value changes on **equity securities** go to net income, not OCI. Foreign currency **transaction** gains and losses go to net income; only **translation** adjustments go to OCI. And presenting OCI only in the statement of changes in equity is not allowed.

:::

<MultipleChoice id="MCQ-FAR-00077">

At December 31, Year 1, Grizzly Inc.'s only available-for-sale (AFS) debt security, bought at par for \$80,000, was carried at its fair value of \$90,000. During Year 2, Grizzly sold it for \$93,000 and bought another at par for \$50,000, whose fair value was \$70,000 at December 31, Year 2. Neither security had a credit loss. Ignore income taxes. What amount should Grizzly report as other comprehensive income for Year 2?

- \$7,000
  > This reclassifies the \$13,000 realized gain but leaves out the \$3,000 rise in the sold security's fair value during Year 2, before the sale. That rise is Year 2 OCI before the whole gain is reclassified.
- [o] \$10,000
  > The new security adds a \$20,000 unrealized gain. The sold security adds a \$3,000 holding gain and then a \$13,000 reclassification out of OCI, a net decrease of \$10,000.
- \$20,000
  > This counts only the new security's unrealized gain and ignores the sale. The gain on the sold security that sat in AOCI at the start of the year leaves OCI when it is realized.
- \$23,000
  > This omits the reclassification adjustment. The \$13,000 realized gain is in net income, and the parts of it already recorded in OCI (\$10,000 in Year 1 and \$3,000 in Year 2) must be removed, or they are counted in comprehensive income twice.

| Year 2 OCI | Amount |
|---|---:|
| Unrealized gain on the new security (\$70,000 - \$50,000) | \$20,000 |
| Holding gain on the sold security before the sale (\$93,000 - \$90,000) | 3,000 |
| Reclassification of the realized gain (\$93,000 - \$80,000) | (13,000) |
| **Other comprehensive income** | **\$10,000** |

Net income includes the \$13,000 realized gain, so comprehensive income from the two securities is \$23,000 for Year 2: exactly the \$3,000 and \$20,000 increases in value that arose during the year. The \$10,000 gain that arose in Year 1 was in Year 1's comprehensive income and is not counted again.

```drawing
id: FIG-FAR-00689
# OCI gives back what net income takes over
text: A table. Old security, until the sale, OCI: $3,000. Gain on the sale, Net income: $13,000; OCI: (13,000). New security, OCI: 20,000. Year 2, Net income: $13,000; OCI: $10,000.
table | Net income | OCI
- Old security, until the sale | | $3,000
- Gain on the sale | $13,000 | (13,000)
- New security | | 20,000
- (total) Year 2 | $13,000 | $10,000
```

</MultipleChoice>

### A Gain That Changes Before the Sale {/* #a-gain-that-changes-before-the-sale */}

<Picture name="bond-buyer" />

Kodiak sold its securities for the amount on its last balance sheet. More often, the value has moved again since then, and the year of the sale has two amounts in OCI: the holding gain or loss that arose this year, up to the date of sale, and the reclassification adjustment for the whole realized gain.

In January of Year 1, Bear Co. buys AFS bonds at par for \$200,000. Their fair value is \$220,000 at December 31, Year 1, so Bear reports a \$20,000 holding gain in Year 1 OCI. On September 30, Year 2, their value is down to \$212,000, and Bear sells them. None of the change is a credit loss. Before tax, Year 2 has these amounts:

- **Realized gain, in net income:** \$212,000 - \$200,000 = **\$12,000**. It is counted from amortized cost, not from the \$220,000 on last year's balance sheet.
- **Holding loss that arose in Year 2, in OCI:** \$212,000 - \$220,000 = (\$8,000).
- **Reclassification adjustment, in OCI:** (\$12,000), the gain that is now in net income.
- **Total OCI for Year 2:** (\$8,000) + (\$12,000) = **(\$20,000)**.

The (\$20,000) takes out exactly what Year 1 put in, so AOCI for these bonds returns to zero. It would be (\$20,000) at any other price, too, because only net income depends on the price:

| Sold for | Net income | Holding gain (loss) | Reclassified | OCI |
|---:|---:|---:|---:|---:|
| \$225,000 | \$25,000 | \$5,000 | (\$25,000) | (\$20,000) |
| 212,000 | 12,000 | (8,000) | (12,000) | (20,000) |
| 195,000 | (5,000) | (25,000) | 5,000 | (20,000) |

Bear records the sale in this order:

```journal
Sep 30, Year 2
Dr. OCI (holding loss)[oci]                      8,000
    Cr. Fair value adjustment (AFS)[a]               8,000
Dr. Cash[a]                                    212,000
    Cr. AFS debt securities[a]                     200,000
    Cr. Realized gain on sale of securities[g]      12,000
Dr. OCI (reclassification adjustment)[oci]      12,000
    Cr. Fair value adjustment (AFS)[a]              12,000
```

```drawing
id: FIG-FAR-00059
# The gain is counted from the cost
text: The value of Bear's bonds. They cost $200,000, were worth $220,000 at the end of Year 1, and were sold in Year 2 for $212,000, which is $8,000 less than at the end of Year 1 and $12,000 more than the cost.
slide: far/2.5/sale
chart h=540 x=0..26 y=190000..230000:10000 $ xt="0 Bought, 12 End of Year 1, 21 Sold in Year 2"
- hline gray 200000
- line green 0,200000 12,220000 21,212000
- dot green 21,212000 at=17.4,207000 ;; $212,000
- span 21,220000 21,212000 dx=0 anchor=start ;; $8,000 less
- span 21,212000 21,200000 dx=0 anchor=start ;; $12,000 more
[phone]
chart h=560 x=0..21 y=195000..225000:10000 $ xt="12 Year 1, 21 Sold" right=275
- hline gray 200000
- line green 0,200000 12,220000 21,212000
- dot green 21,212000
- span 21,220000 21,212000 dx=0 anchor=start ;; $8,000 less
- span 21,212000 21,200000 dx=0 anchor=start ;; $12,000 more
small Bought for $200,000, and sold for $212,000
```

<Picture name="share-drop" />

Compared with last year's balance sheet, the bonds lost \$8,000. That is the right answer for Year 2 comprehensive income (\$12,000 - \$20,000) and the wrong one for net income, which reports a \$12,000 gain.

Some entities leave out the first entry and reclassify only what was in AOCI at the start of the year, here the \$20,000. The realized gain, total OCI, and ending AOCI are the same either way. An entity chooses one method and applies it consistently.

Each OCI amount also has its own tax. At a 25% rate:

| Year 2 | Before tax | Tax (25%) | Net of tax |
|---|---:|---:|---:|
| Holding loss that arose this year | (\$8,000) | \$2,000 | (\$6,000) |
| Reclassification adjustment | (12,000) | 3,000 | (9,000) |
| **Other comprehensive loss** | **(\$20,000)** | **\$5,000** | **(\$15,000)** |

Year 1 left Bear with a \$5,000 deferred tax liability (\$20,000 × 25%). The \$5,000 of tax in the table removes it:

```journal
Sep 30, Year 2
Dr. Deferred tax liability[l]          5,000
    Cr. OCI (tax effect)[oci]              5,000
```

The tax on the realized gain, \$12,000 × 25% = \$3,000, is part of income tax expense, because the gain is part of net income. If Bear earns \$100,000 before tax each year from everything else, its statements show the bonds in three places:

```statement
Bear Co.
Statements of Comprehensive Income
For the Years Ended December 31, Year 2 and Year 1

| Year 2 | Year 1
Income before the gain and income tax | $100,000 | $100,000
Realized gain on sale of AFS securities | 12,000 | -
---
Income before income tax | 112,000 | 100,000
Income tax expense | (28,000) | (25,000)
---
Net income | 84,000 | 75,000
Other comprehensive income (loss), net of tax:
  Holding gain (loss) arising during the year | (6,000) | 15,000
  Reclassification adjustment for gain in net income | (9,000) | -
---
    Other comprehensive income (loss) | (15,000) | 15,000
Comprehensive income | $69,000 | $90,000
===
```

Over the two years, net income is \$84,000 + \$75,000 = \$159,000, and comprehensive income is \$69,000 + \$90,000 = \$159,000. Once a gain has been reclassified, the two totals agree. OCI changed only the year in which each part of the gain was first reported.

```drawing
id: FIG-FAR-00060
# Over both years, the totals agree
text: Two bars of the same length. Net income is $75,000 in Year 1 and $84,000 in Year 2. Comprehensive income is $90,000 in Year 1 and $69,000 in Year 2. Each adds up to $159,000.
slide: far/2.5/statement/3
stack max=159000 Net income: $159,000
- gray 75000 $75,000 ;; Year 1
- green 84000 $84,000 ;; Year 2
stack max=159000 Comprehensive income: $159,000
- gray 90000 $90,000 ;; Year 1
- green 69000 $69,000 ;; Year 2
```

<MultipleChoice id="MCQ-FAR-01552">

On March 1, Year 1, Polar Co. bought available-for-sale bonds at par for \$360,000. Their fair value was \$390,000 at December 31, Year 1. On August 31, Year 2, right after an interest payment, Polar sold the bonds for \$376,000. It held no other securities, and none of the changes in value was a credit loss. Ignore income taxes. What amount should Polar report as other comprehensive income (loss) for Year 2?

- [o] (\$30,000)
  > The \$14,000 holding loss up to the sale (\$376,000 - \$390,000) and the \$16,000 reclassification of the realized gain both reduce OCI.
- (\$16,000)
  > This is the reclassification adjustment alone. The bonds also lost \$14,000 of value in Year 2 before the sale, and that holding loss goes through OCI first.
- (\$14,000)
  > This is the holding loss alone. The \$16,000 realized gain is now in net income, so it also has to come out of OCI, or comprehensive income would count it twice.
- \$2,000
  > This adds the \$16,000 reclassification adjustment to the \$14,000 holding loss instead of subtracting it. Taking a gain out of OCI reduces OCI.

| Year 2 other comprehensive income | Amount |
|---|---:|
| Holding loss up to the sale (\$376,000 - \$390,000) | (\$14,000) |
| Reclassification of the realized gain (\$376,000 - \$360,000) | (16,000) |
| **Other comprehensive loss** | **(\$30,000)** |

The \$30,000 is the gain that Polar put in OCI in Year 1, so accumulated other comprehensive income for the bonds returns to zero. Net income includes the \$16,000 realized gain, and comprehensive income from the change in the bonds' value is \$16,000 - \$30,000 = (\$14,000), the value lost in Year 2.

```drawing
id: FIG-FAR-00690
# Year 2 takes back the whole gain of Year 1
text: A table. Net income, Year 1: $0; Year 2: $16,000; Both years: $16,000. OCI, Year 1: 30,000; Year 2: (30,000); Both years: 0. Comprehensive income, Year 1: $30,000; Year 2: ($14,000); Both years: $16,000.
table From the bonds' value | Year 1 | Year 2 | Both years
- Net income | $0 | $16,000 | $16,000
- OCI | 30,000 | __(30,000)__ | 0
- (total) Comprehensive income | $30,000 | ($14,000) | $16,000
[phone]
table | Year 1 | Year 2
- Net income | $0 | $16,000
- OCI | 30,000 | __(30,000)__
- (total) Together | $30,000 | ($14,000)
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01553">

Grizzly Inc. bought available-for-sale bonds at par for \$600,000 in Year 1. Their fair value was \$640,000 at December 31, Year 1, and Grizzly sold them in Year 2 for \$625,000. The bonds had no credit losses. Ignoring income taxes, what effect would a sale price \$10,000 higher have had on Grizzly's Year 2 net income and other comprehensive income, respectively?

- Increase; increase
  > This counts the extra \$10,000 twice. It makes the holding loss in OCI smaller, but it also makes the gain reclassified out of OCI larger by the same amount.
- [o] Increase; no effect
  > The realized gain in net income rises by \$10,000. In OCI, a smaller holding loss and a larger reclassification adjustment cancel out.
- Increase; decrease
  > This counts only the larger reclassification adjustment. The bonds would also have lost \$10,000 less before the sale, and that is part of the year's OCI too.
- No effect; increase
  > This treats the extra \$10,000 as still unrealized. Once the bonds are sold, the whole gain over amortized cost is in net income.

At \$625,000, the realized gain is \$25,000, and OCI is a \$15,000 holding loss and a \$25,000 reclassification adjustment, (\$40,000) in all. At \$635,000, the gain is \$35,000, and OCI is a \$5,000 holding loss and a \$35,000 reclassification adjustment, which is again (\$40,000). At any price, the sale takes out of accumulated other comprehensive income exactly the \$40,000 that was there at the start of the year.

```drawing
id: FIG-FAR-00691
# A better price moves net income, and OCI stays put
text: A table. Net income: the gain, $625,000: $25,000; $635,000: $35,000. OCI: loss before the sale, $625,000: (15,000); $635,000: (5,000). OCI: gain moved out, $625,000: (25,000); $635,000: (35,000). All of OCI, $625,000: ($40,000); $635,000: ($40,000).
table Sold for | $625,000 | $635,000
- Net income: the gain | __$25,000__ | __$35,000__
- OCI: loss before the sale | (15,000) | (5,000)
- OCI: gain moved out | (25,000) | (35,000)
- (total) All of OCI | ($40,000) | ($40,000)
```

</MultipleChoice>

### When a Loss Comes Back {/* #when-a-loss-comes-back */}

A loss goes through the same steps with the signs turned around. It lowers OCI in the year that it arises. When it is realized, it lowers net income, and the reclassification adjustment **increases** OCI by the same amount. If bonds that cost \$50,000 are carried at \$44,000, with no credit loss, and sold for \$44,000, net income has a \$6,000 loss, OCI has a \$6,000 increase, and comprehensive income does not change in the year of the sale.

When only part of a holding is sold, only the gain or loss on that part is reclassified. The rest stays in AOCI.

<RealExample logos="truist" title="An old loss reaches net income">

<Picture name="bank" />

Truist, a large bank, shows both points. When interest rates rose in 2022, its AFS bonds lost value, and the losses went to OCI. By the end of 2023, AOCI held a loss of \$8.8 billion on AFS securities, net of tax. In 2024, the bank sold \$27.7 billion of its lower-yielding bonds. For the year as a whole, \$6.2 billion of losses moved from AOCI to net income, or \$4.7 billion after tax ([Form 10-K for 2024](https://filecache.investorroom.com/mr5ir_truist/997/download/TFC%20Form%2010-K%20-%202024%20-%20Final.pdf), Note 13). Its bonds lost another \$0.5 billion after tax during the year, and it kept many of them, so AOCI still held a \$4.6 billion loss at year-end:

```drawing
id: FIG-FAR-00061
# Truist still had a loss in AOCI
text: Truist's AOCI for available-for-sale securities in 2024, in billions, after tax. A loss of $8.8 billion at the end of 2023, new losses of $0.5 billion, and $4.7 billion moved to net income leave a loss of $4.6 billion at the end of 2024.
slide: far/2.5/loss/2
bridge h=420 $
- (start) End of // 2023 | -8.8
- New // losses | -0.5
- Moved to // net income | +4.7
- (total) End of // 2024 | -4.6
small In billions, rounded and after tax
```

</RealExample>

<MultipleChoice id="MCQ-FAR-01554">

At December 31, Year 1, Panda Industries carried available-for-sale bonds, bought at par for \$500,000, at their fair value of \$460,000, with the \$40,000 loss in accumulated other comprehensive income. On January 2, Year 2, Panda sold one-fourth of the bonds for \$115,000. The rest had a fair value of \$351,000 at December 31, Year 2, with no credit losses. Ignore income taxes. What amount should Panda report as other comprehensive income (loss) for Year 2?

- (\$4,000)
  > This subtracts the \$10,000 reclassification adjustment from the \$6,000 holding gain. Taking a loss out of OCI, where it was counted before, increases OCI.
- \$6,000
  > This is only the holding gain on the bonds that Panda kept. The \$10,000 loss on the bonds sold is now in net income, so it also has to leave OCI.
- [o] \$16,000
  > One-fourth of the \$40,000 loss is reclassified to net income, which adds \$10,000 to OCI, and the bonds kept rose by \$6,000.
- \$46,000
  > This reclassifies the whole \$40,000 loss. Only the loss on the bonds sold has been realized, so the rest stays in AOCI.

The bonds sold cost \$125,000 (1/4 × \$500,000) and brought \$115,000, so net income has a \$10,000 loss. The same loss was in Year 1 OCI, so a reclassification adjustment adds \$10,000 to Year 2 OCI. The bonds kept went from \$345,000 (3/4 × \$460,000) to \$351,000, a \$6,000 holding gain: \$10,000 + \$6,000 = \$16,000. Accumulated other comprehensive income goes from a \$40,000 loss to a \$24,000 loss, the amount by which the remaining bonds' \$375,000 cost exceeds their fair value.

```drawing
id: FIG-FAR-00692
# The loss in AOCI shrinks by $16,000
text: A bar. The $40,000 loss at the start of Year 2: $10,000 (went with the bonds sold), $6,000 (recovered) and $24,000 (still there at year-end).
stack max=40000 The $40,000 loss at the start of Year 2
- green 10000 $10,000 ;; Went with the bonds sold
- green 6000 $6,000 ;; Recovered
- gray 24000 $24,000 ;; Still there at year-end
```

</MultipleChoice>

### Reclassifying Pension Amounts {/* #reclassifying-pension-amounts */}

An AFS gain is reclassified all at once, when the securities are sold. Pension amounts leave AOCI gradually. Prior service cost and net actuarial gains and losses enter OCI in the year they arise. Prior service cost is then amortized into pension expense over later years, and net actuarial gains and losses are amortized once they grow large enough. How those amounts are measured is a BAR topic; for FAR, what matters is the OCI side.

<Picture name="hourglass" />

Each year's amortization is a reclassification adjustment. Amortizing prior service cost increases pension expense, which reduces net income, and moves the same amount out of AOCI, which increases OCI. Comprehensive income does not change, because the cost was already in comprehensive income in the year it arose.

Polar Co. amended its pension plan in Year 1 and recognized \$60,000 of prior service cost in OCI. In Year 2, Polar amortizes \$12,000 of it into pension expense and has a new net actuarial loss of \$20,000. Ignoring income taxes, the amortization is recorded like this:

```journal
Dr. Pension expense[x]                              12,000
    Cr. OCI (amortization of prior service cost)[oci]   12,000
```

Polar's Year 2 pension OCI is a loss of \$8,000: the \$20,000 actuarial loss, less the \$12,000 reclassification adjustment. The pension amounts in AOCI go from a \$60,000 debit balance to \$68,000 (\$60,000 - \$12,000 + \$20,000).

If Polar goes on amortizing \$12,000 a year, the last of the prior service cost leaves AOCI in Year 6:

```drawing
id: FIG-FAR-00062
# The prior service cost leaves AOCI a part at a time
text: Six columns, one for the balance at the end of each year, before tax. The prior service cost in AOCI is $60,000 at the end of Year 1, then $48,000, $36,000, $24,000, and $12,000, and nothing at the end of Year 6.
slide: far/2.4/pension/2
columns h=340 max=60000 $
- (legend) gray Prior service cost left in AOCI at year-end
- Year 1 | 60000
- Year 2 | 48000
- Year 3 | 36000
- Year 4 | 24000
- Year 5 | 12000
- Year 6 | 0
[phone]
columns h=340 max=60 $
- (legend) gray Prior service cost left in AOCI // at year-end, in thousands
- Year 1 | 60
- Year 2 | 48
- Year 3 | 36
- Year 4 | 24
- Year 5 | 12
- Year 6 | 0
```

<MultipleChoice id="MCQ-FAR-00078">

At January 1, Year 2, Bear Co.'s accumulated other comprehensive income included \$90,000 of unamortized prior service cost, of which it amortized \$15,000 into pension expense during Year 2. Bear also had a net actuarial gain of \$20,000, not yet recognized in pension expense, and an unrealized holding gain of \$5,000 on available-for-sale debt securities. Ignore income taxes. What amount should Bear report as other comprehensive income for Year 2?

- \$10,000
  > This subtracts the amortized prior service cost: -\$15,000 + \$20,000 + \$5,000. Amortization moves the cost out of AOCI and into pension expense, so the reclassification adjustment increases OCI.
- \$20,000
  > This leaves out the net actuarial gain: \$15,000 + \$5,000. Actuarial gains and losses are recognized first in OCI, not in pension expense.
- \$25,000
  > This leaves out the reclassification adjustment, as if amortizing prior service cost affected only pension expense: \$20,000 + \$5,000. Amortization moves the \$15,000 out of AOCI, which increases OCI.
- [o] \$40,000
  > The \$15,000 reclassification adjustment for the amortized prior service cost, the \$20,000 actuarial gain, and the \$5,000 AFS gain.

| Year 2 other comprehensive income | Amount |
|---|---:|
| Reclassification adjustment for amortized prior service cost | \$15,000 |
| Net actuarial gain | 20,000 |
| Unrealized holding gain on AFS debt securities | 5,000 |
| **Other comprehensive income** | **\$40,000** |

The \$90,000 beginning balance is not part of Year 2 OCI. After Year 2, the pension amounts in AOCI are a \$55,000 debit: \$75,000 of unamortized prior service cost less the \$20,000 actuarial gain.

```drawing
id: FIG-FAR-00693
# Year 2's OCI is only what changed in Year 2
text: A bar. Other comprehensive income: $40,000: $15,000 (cost amortized), $20,000 (actuarial gain) and $5,000 (AFS gain). The $90,000 at January 1 went through OCI in earlier years.
stack max=40000 Other comprehensive income: $40,000
- gray 15000 $15,000 ;; Cost amortized
- green 20000 $20,000 ;; Actuarial gain
- dark 5000 $5,000 ;; AFS gain
small The $90,000 at January 1 went through OCI in earlier years.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00079">

In Year 2, Polar Co. amortized \$18,000 of prior service cost from accumulated other comprehensive income into pension expense. Polar had no other pension amounts in OCI for Year 2. Ignoring income taxes, what effect did the amortization have on Polar's Year 2 net income and comprehensive income, respectively?

- [o] Decrease; no effect
  > The amortization increases pension expense, and the matching reclassification adjustment increases OCI by the same amount, so comprehensive income does not change.
- Decrease; decrease
  > This leaves out the reclassification adjustment. The cost moves out of AOCI as it enters pension expense, so OCI rises by the same \$18,000.
- No effect; no effect
  > This treats the amortization as a transfer within equity. Amortized prior service cost is part of pension expense, so it reduces net income.
- No effect; increase
  > This records only the OCI side. Amortization moves the cost into pension expense, which reduces net income by the same amount that OCI rises.

Pension expense rises by \$18,000, so net income falls by \$18,000. The reclassification adjustment adds \$18,000 to OCI, so comprehensive income, net income plus OCI, is unchanged. The prior service cost was part of comprehensive income in the year of the plan amendment, and counting it again would count it twice.

```drawing
id: FIG-FAR-00694
# The cost counts only once, in the year it arose
text: A table. Net income, Plan amended: $0; Year 2: ($18,000). OCI, Plan amended: (18,000); Year 2: 18,000. Comprehensive income, Plan amended: ($18,000); Year 2: $0.
table This $18,000 | Plan amended | Year 2
- Net income | $0 | ($18,000)
- OCI | (18,000) | 18,000
- (total) Comprehensive income | ($18,000) | __$0__
```

</MultipleChoice>

### When the Investor Sells Its Shares {/* #when-the-investor-sells-its-shares */}

<Picture name="third-of-shares" />

An equity method investor's share of its investee's OCI waits in the investor's AOCI, too. It is reclassified when the investor sells its shares, so the gain or loss in net income has two parts: the proceeds less the carrying amount of the shares sold, and the same fraction of the amount in AOCI.

Go back to Bear's 30% of Polar Co., with \$15,000 of Polar's OCI in Bear's AOCI (see [An Equity Method Investee's OCI](#an-equity-method-investees-oci)). Suppose that a few years later, the investment is carried at \$450,000 and the \$15,000 is still there. Bear sells one-third of its shares for \$170,000 and keeps 20% of Polar, with significant influence. Ignoring income taxes:

- **Gain over the carrying amount:** \$170,000 - (1/3 × \$450,000) = \$20,000.
- **Bear's share of Polar's OCI, from AOCI:** 1/3 × \$15,000 = \$5,000.
- **Gain in net income:** \$20,000 + \$5,000 = **\$25,000**.

```journal
Dr. Cash[a]                                    170,000
    Cr. Investment in Polar[a]                     150,000
    Cr. Gain on sale of investment[g]               20,000
Dr. OCI (reclassification adjustment)[oci]       5,000
    Cr. Gain on sale of investment[g]                5,000
```

Bear continues the equity method on the remaining \$300,000, and \$10,000 stays in AOCI.

<Picture name="far/2.5/empty-chair" />

If the sale had ended Bear's significant influence, the part of AOCI that goes with the shares sold would still go to net income, but the rest would not. It is offset against the carrying amount of the shares that Bear keeps. Had Bear sold two-thirds of its shares and lost its influence, \$10,000 of the \$15,000 would go to net income, and the other \$5,000 would reduce the carrying amount of the remaining shares from \$150,000 to \$145,000, before they are measured under the equity securities rules.

When the investor's share of OCI has been a loss, the reclassification makes the gain smaller. Altria Group, which makes Marlboro cigarettes, uses the equity method for its shares of the brewer Anheuser-Busch InBev. In March 2024, it sold some of them for \$408 million more than their carrying amount. But \$243 million of losses, mostly its share of the brewer's OCI, came out of AOCI with them, so the gain was \$165 million, before transaction costs ([Form 10-K for 2024](https://s204.q4cdn.com/505541855/files/doc_downloads/2025/05/2024-FORM-10-K-Q4-2024-FINAL-120pm-2-26-25-IR-version.pdf), Notes 8 and 15).

<MultipleChoice id="MCQ-FAR-01555">

Kodiak Corp. owns 40% of Cub Entertainment's common stock and uses the equity method. On December 31, Year 4, the investment was carried at \$960,000, and Kodiak's accumulated other comprehensive income included a \$20,000 loss, its share of Cub's other comprehensive losses. That day, Kodiak sold one-fourth of its shares for \$275,000 and kept significant influence. Ignore income taxes. What amount should Kodiak report as its gain on the sale?

- \$15,000
  > This takes the whole \$20,000 loss out of AOCI. Kodiak sold one-fourth of its shares, so only one-fourth of the loss, \$5,000, goes with them.
- [o] \$30,000
  > The proceeds exceed the \$240,000 carrying amount of the shares sold by \$35,000, and their \$5,000 share of the loss in AOCI reduces the gain.
- \$35,000
  > This leaves out AOCI: \$275,000 - \$240,000. Kodiak's share of Cub's other comprehensive loss is reclassified to net income in proportion to the shares sold.
- \$40,000
  > This adds the \$5,000 from AOCI to the \$35,000. That amount is a loss, so moving it into net income makes the gain smaller.

The shares sold carry one-fourth of the investment, \$240,000, so the proceeds exceed their carrying amount by \$35,000. One-fourth of the \$20,000 loss in accumulated other comprehensive income, \$5,000, is reclassified at the same time:

```journal
Dec 31, Year 4
Dr. Cash[a]                                    275,000
    Cr. Investment in Cub[a]                       240,000
    Cr. OCI (reclassification adjustment)[oci]       5,000
    Cr. Gain on sale of investment[g]               30,000
```

The gain is \$35,000 - \$5,000 = \$30,000. Kodiak continues the equity method on the remaining \$720,000, and a \$15,000 loss stays in accumulated other comprehensive income.

```drawing
id: FIG-FAR-00695
# The sale also brings a quarter of the OCI loss into income
text: A running total: Cash, $275,000; a quarter of the investment, minus $240,000; a quarter of the OCI loss, minus $5,000; gain, $30,000.
bridge h=360 $
- (start) Cash | 275000
- A quarter of // the investment | -240000
- A quarter of // the OCI loss | -5000
- (total) Gain | 30000
[phone]
table | Amount
- Cash | $275,000
- A quarter of the investment | (240,000)
- A quarter of the OCI loss | (5,000)
- (total) Gain | $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01556">

Bear Co. uses the equity method for its 30% interest in Panda Industries, and its accumulated other comprehensive income includes its share of Panda's unrealized gains. Bear sells two-thirds of its shares and loses significant influence over Panda. How should Bear account for the part of that accumulated amount that goes with the shares it keeps?

- Include it in the gain or loss on the sale
  > Only the part that goes with the shares sold is included in the gain or loss. Bear has not sold the other shares, so their part is not income.
- Leave it in equity until Bear sells those shares as well
  > This would be right if Bear had kept significant influence. Once the equity method stops, the investee's OCI no longer belongs in Bear's equity.
- Transfer it directly to retained earnings
  > Amounts in AOCI do not go straight to retained earnings. They leave through net income or, in this case, through the carrying amount of the shares.
- [o] Offset it against those shares' carrying amount
  > When the equity method stops, the investor's remaining share of the investee's OCI is offset against the carrying amount of the shares it keeps.

When an investor loses significant influence, its share of the investee's OCI is split. The part that goes with the shares sold is reclassified to net income as part of the gain or loss on the sale. The part that goes with the shares kept is offset against their carrying amount, so the unrealized gains here reduce it. Those shares are then measured as equity securities, at fair value through net income if their fair value is readily determinable.

```drawing
id: FIG-FAR-00696
# The gains in AOCI split with the shares
text: A bar. Bear's share of Panda's unrealized gains: With the shares sold (into net income, in the gain or loss) and With the shares kept (off their carrying amount).
stack max=3 Bear's share of Panda's unrealized gains
- gray 2 With the shares sold ;; Into net income, in the gain or loss
- green 1 With the shares kept ;; __Off their carrying amount__
```

</MultipleChoice>

---

## Practice Problem {/* #practice-problem */}

Grizzly Inc. reports the following for the year ended December 31:

- Net income: \$400,000
- Unrealized loss on AFS debt securities (pretax): \$20,000
- Foreign currency translation gain: \$35,000 (no tax effect, because the subsidiary's earnings are indefinitely reinvested)
- Prior service cost from a pension plan amendment (pretax): \$50,000
- Tax rate: 25%

**Required:** Calculate comprehensive income.

<Solution>

| Item | Pretax | Tax Effect | Net of Tax |
|---|---:|---:|---:|
| Net income | | | \$400,000 |
| Unrealized loss on AFS | (\$20,000) | \$5,000 | (\$15,000) |
| Translation gain | \$35,000 | None | \$35,000 |
| Prior service cost | (\$50,000) | \$12,500 | (\$37,500) |
| **Comprehensive income** | | | **\$382,500** |

Other comprehensive income is a net loss of \$17,500, so comprehensive income is lower than net income.

</Solution>

<MultipleChoice id="MCQ-FAR-00080">

Panda Industries reported net income of \$300,000 for Year 2, which includes a \$15,000 unrealized gain on equity securities with readily determinable fair values. Panda also had the following Year 2 items:

| Item | Amount |
|---|---:|
| Unrealized gain on available-for-sale debt securities, before tax | \$40,000 |
| Foreign currency translation loss on a foreign subsidiary, before tax | 12,000 |
| Correction of a Year 1 error, credited to beginning retained earnings, net of tax | 30,000 |
| Cash dividends declared | 50,000 |

Panda's income tax rate is 25%, and it applies to both the available-for-sale gain and the translation loss. What amount should Panda report as comprehensive income for Year 2?

- \$271,000
  > This subtracts the dividends: \$321,000 - \$50,000. Dividends are distributions to owners, which reduce retained earnings but are not part of comprehensive income.
- [o] \$321,000
  > Net income of \$300,000 plus OCI of \$21,000: the \$28,000 net of the AFS gain and the translation loss, less 25% tax.
- \$328,000
  > This adds OCI before tax: \$300,000 + \$28,000. Each OCI item is reported net of its tax effect, which reduces the \$28,000 to \$21,000.
- \$351,000
  > This adds the error correction: \$321,000 + \$30,000. A prior period adjustment goes directly to beginning retained earnings; it is not part of the current period's net income or comprehensive income.

OCI is (\$40,000 - \$12,000) × 75% = \$21,000, so comprehensive income is \$300,000 + \$21,000 = \$321,000. The \$15,000 gain on equity securities is already in net income and is not added again, and neither the dividends nor the error correction is part of comprehensive income.

```drawing
id: FIG-FAR-00697
# What OCI adds to net income, after tax at 25%
text: A running total: Net income, $300,000; AFS gain, net of tax, plus $30,000; translation loss, net, minus $9,000; comprehensive income, $321,000. Net income already has the gain on equity securities.
bridge h=360 min=250000 $
- (start) Net income | 300000
- AFS gain, // net of tax | +30000
- Translation // loss, net | -9000
- (total) Comprehensive // income | 321000
small The columns start at $250,000. Net income already has the gain on equity securities.
[phone]
table | Amount
- Net income | $300,000
- AFS gain, net of tax | 30,000
- Translation loss, net | (9,000)
- (total) Comprehensive income | $321,000
small Net income already has the gain on equity securities.
```

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00081">

Kodiak Corp. elected the fair value option for an investment in bonds issued by Polar Co. and for notes payable that Kodiak issued to a bank. During Year 2, the fair values of both instruments changed. Which of the following changes in fair value should Kodiak report in other comprehensive income?

- A change in the bonds' fair value caused by Polar's credit risk
  > The OCI rule for credit risk applies only to liabilities. For an asset measured under the fair value option, every change in fair value, including one caused by the issuer's credit risk, goes to net income.
- A change in the bonds' fair value caused by market interest rates
  > Changes in the fair value of an asset measured under the fair value option go to net income. Unrealized gains and losses go to OCI for AFS debt securities, not for assets under the fair value option.
- A change in the notes' fair value caused by market interest rates
  > Only the part of a liability's change in fair value caused by the entity's own credit risk goes to OCI. The rest, including changes from market interest rates, goes to net income.
- [o] A change in the notes' fair value caused by Kodiak's credit risk
  > For a financial liability measured under the fair value option, the change in fair value caused by the entity's own instrument-specific credit risk goes to OCI.

Under the fair value option, changes in fair value go to net income, with one exception: for a financial liability, the part of the change caused by a change in the entity's own instrument-specific credit risk is reported in OCI. The exception keeps a company from reporting a gain in net income because its own credit standing has worsened. It does not apply to assets, so every change in the bonds' fair value goes to net income.

```drawing
id: FIG-FAR-00698
# One of the four changes goes to OCI
text: A table. Polar's bonds, an asset, Market rates: Net income; Credit risk: Net income. Kodiak's own notes, Market rates: Net income; Credit risk: OCI.
table Value moved by | Market rates | Credit risk
- Polar's bonds, an asset | Net income | Net income
- Kodiak's own notes | Net income | __OCI__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00082">

In Year 2, Panda Industries bought 5% available-for-sale debt securities at par for \$500,000. Their fair value was \$470,000 at December 31, Year 2, and \$10,000 of the decline was due to credit losses. Panda does not intend to sell them and will not be required to before they recover. Its income tax rate is 25%. What amount should Panda report as accumulated other comprehensive loss for the securities in its December 31, Year 2, balance sheet?

- \$7,500
  > This swaps the two parts of the decline, putting the \$10,000 credit loss in OCI: \$10,000 × 75%. The credit loss goes to net income through an allowance, and the rest of the decline goes to OCI.
- [o] \$15,000
  > The \$20,000 decline not caused by credit losses (\$30,000 - \$10,000), net of its \$5,000 tax effect (\$20,000 × 25%).
- \$20,000
  > This is the loss before tax. OCI items carry their own tax effects, so the \$5,000 deferred tax benefit is recorded in OCI too, and AOCI is reported net of tax.
- \$22,500
  > This puts the whole \$30,000 decline, including the credit loss, in OCI: \$30,000 × 75%. The credit loss is recognized in net income through an allowance for credit losses.

The decline in fair value is \$500,000 - \$470,000 = \$30,000. The \$10,000 credit loss goes to net income through an allowance, and the remaining \$20,000 goes to OCI. Its tax effect, \$20,000 × 25% = \$5,000, is also recorded in OCI, so OCI and AOCI for the securities are a \$15,000 loss. Because Panda bought the securities in Year 2, AOCI equals the Year 2 OCI. The interest is part of net income.

```drawing
id: FIG-FAR-00699
# The $30,000 decline goes three ways
text: A bar. From $500,000 down to $470,000: $10,000 (credit loss: net income), $15,000 (AOCI, net of tax) and $5,000 (tax at 25%).
stack max=30000 From $500,000 down to $470,000
- gray 10000 $10,000 ;; Credit loss: net income
- green 15000 $15,000 ;; AOCI, net of tax
- (hatch) 5000 $5,000 ;; Tax at 25%
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00083">

At January 1, Year 2, Bear Co. had retained earnings of \$500,000 and accumulated other comprehensive income of \$30,000, a credit balance. For Year 2, Bear reported net income of \$120,000 and an other comprehensive loss of \$10,000, net of tax. During Year 2, Bear declared cash dividends of \$40,000 and issued common stock for \$100,000. What amounts should Bear report as retained earnings and accumulated other comprehensive income, respectively, in its December 31, Year 2, balance sheet?

- \$570,000; \$30,000
  > This closes the other comprehensive loss to retained earnings. OCI accumulates in AOCI, a separate component of equity, and only net income goes to retained earnings.
- [o] \$580,000; \$20,000
  > Net income less dividends goes to retained earnings, and the other comprehensive loss reduces AOCI.
- \$580,000; \$30,000
  > This leaves AOCI unchanged, as if OCI were only reported in the statement of comprehensive income. Each period's OCI flows into AOCI, just as net income flows into retained earnings.
- \$620,000; \$20,000
  > This leaves out the dividends. Dividends are distributions to owners, so they reduce retained earnings even though they are not part of comprehensive income.

Retained earnings are \$500,000 + \$120,000 - \$40,000 = \$580,000, and AOCI is \$30,000 - \$10,000 = \$20,000. The stock issued for \$100,000 increases common stock and additional paid-in capital, not either of these balances. Bear's comprehensive income for Year 2 is \$120,000 - \$10,000 = \$110,000.

```drawing
id: FIG-FAR-00700
# Each kind of income adds up in its own account
text: A T account of Retained earnings: debit side, Dividends, $40,000; credit side, January 1, $500,000; credit side, Net income, $120,000; credit side, Year-end, $580,000. A T account of AOCI: debit side, OCI, a loss, $10,000; credit side, January 1, $30,000; credit side, Year-end, $20,000.
[left 50]
tacct Retained earnings
- left Dividends | 40,000
- right January 1 | 500,000
- right Net income | 120,000
- right (total) Year-end | 580,000
[right]
tacct AOCI
- left OCI, a loss | 10,000
- right January 1 | 30,000
- right (total) Year-end | 20,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00084">

Grizzly Inc. presents the components of other comprehensive income before tax in its statement of comprehensive income, with one line for the income tax effect of all of them together. Grizzly shows no other tax amounts for OCI on the face of the statement. Which of the following is Grizzly required to do?

- [o] Disclose each component's tax effect in the notes
  > The tax effect of each component must be shown on the face of the statement or disclosed in the notes. Because Grizzly shows only the aggregate line, the notes must give each component's tax effect.
- Present each component net of tax on the face as well
  > Components may be presented before tax or net of tax; Grizzly need not do both. The before-tax format with one aggregate tax line is permitted, as long as each component's tax effect is disclosed.
- Report the tax effect of OCI in income tax expense
  > The tax effect follows the item it relates to. Taxes on OCI items are part of OCI, not of income tax expense in net income.
- Nothing more, because the single tax line is enough
  > The aggregate line does not show how much tax relates to each component, and GAAP requires that information on the face of the statement or in the notes.

GAAP lets an entity present each OCI component net of tax, or before tax with one line for the aggregate tax effect. Under either format, the tax effect of each component must be presented on the face of the statement or disclosed in the notes. Grizzly has chosen not to show it on the face, so it must disclose it in the notes.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00085">

Polar Co. presents each component of other comprehensive income net of tax, at 25%. At December 31, Year 1, Polar held available-for-sale debt securities bought at par for \$100,000 and carried at their fair value of \$120,000. On March 1, Year 2, Polar sold the securities for \$120,000. What amount should Polar report as the reclassification adjustment for the sale in its Year 2 other comprehensive income?

- \$0
  > This treats the sale as having no effect on OCI because the price equaled the carrying amount. The sale realizes a \$20,000 gain in net income, so the gain held in AOCI must come out.
- \$5,000
  > This is the tax effect of the reclassification, not the adjustment itself. Net of tax, the adjustment is \$20,000 less \$5,000.
- [o] \$15,000
  > The \$20,000 realized gain is removed from OCI, net of its \$5,000 tax effect.
- \$20,000
  > This is the adjustment before tax. Polar presents OCI components net of tax, so the adjustment is shown net of its \$5,000 tax effect.

The sale produces a realized gain of \$120,000 - \$100,000 = \$20,000 in net income. The same gain was in OCI in Year 1, so a reclassification adjustment removes it: \$20,000 × (1 - 25%) = \$15,000, a reduction of Year 2 OCI. AOCI for the securities returns to zero, and comprehensive income is not affected by the sale.

```drawing
id: FIG-FAR-00701
# What went into OCI net of tax comes out net of tax
text: A table. Net income, Year 1: $0; Year 2: $15,000. OCI, Year 1: 15,000; Year 2: (15,000). Comprehensive income, Year 1: $15,000; Year 2: $0.
table After tax at 25% | Year 1 | Year 2
- Net income | $0 | $15,000
- OCI | 15,000 | __(15,000)__
- (total) Comprehensive income | $15,000 | $0
```

</MultipleChoice>
