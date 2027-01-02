---
uid: far-consolidated-financial-statements
description: "Consolidation: when it is required, the worksheet, intercompany eliminations, and noncontrolling interest. Free FAR chapter with practice questions."
---

# Consolidated Financial Statements

<Picture name="three-books" />

When a parent controls a subsidiary, the two companies keep separate books, but investors in the parent care about the group as a whole. **Consolidated financial statements** present the parent and its subsidiaries as a **single economic entity**: their assets, liabilities, revenues, and expenses are combined, and every transaction between members of the group is removed. On FAR you will prepare consolidation adjustments and eliminations, report the noncontrolling interest, and find errors in consolidated amounts. This chapter explains when consolidation is required, walks through the common intercompany eliminations, and then shows how each consolidated statement is presented.

## When Consolidation Is Required {/* #when-consolidation-is-required */}

A parent must consolidate an entity in which it holds a **controlling financial interest**. Under the **voting interest model** in Accounting Standards Codification (ASC) 810, control is presumed when the parent owns **more than 50%** of the outstanding voting stock. Ownership levels below that call for other methods:

| Ownership Level | Accounting Method |
| --------------- | ----------------- |
| Less than 20% | Fair value (or the equity method if significant influence exists) |
| 20% to 50% | Equity method (significant influence presumed) |
| More than 50% | **Consolidation** (control presumed) |

A second model, the **variable interest entity (VIE)** model, can require consolidation without majority voting ownership. The **primary beneficiary** of a VIE consolidates it. VIEs are tested in BAR and covered in the BAR [Consolidated Financial Statements](../../bar/technical-accounting-combinations-and-reporting/consolidated-financial-statements.md) chapter.

The portion of a subsidiary's equity not owned by the parent is the **noncontrolling interest (NCI)**. Even when the parent owns less than 100%, the consolidated statements include **100%** of the subsidiary's assets, liabilities, revenues, and expenses. The NCI is then shown as a separate claim within equity.

Majority ownership creates a presumption of control, not a certainty. A parent does not consolidate a majority-owned subsidiary when control does not rest with the majority owner: for example, when the subsidiary is in legal reorganization or bankruptcy, or operates under foreign exchange restrictions, controls, or other government-imposed uncertainties so severe that they cast significant doubt on the parent's ability to control it. A subsidiary whose business differs from the parent's, one with a large or negative NCI, and one the parent plans to sell are all still consolidated.

```drawing
id: FIG-FAR-00290
# Most of the stock is not always control
text: Four subsidiaries that a parent owns most of. One in a different business and one that the parent plans to sell are consolidated. One in reorganization or bankruptcy and one under severe government controls are not.
slide: far/14.1/when/2
cards h=200
- ![coaster] A different // business ;; Consolidate
- ![sale] A plan // to sell it ;; Consolidate
- ![gavel] In reorganization // or bankruptcy ;; __=yellow Do not__ consolidate
- ![government] Severe government // controls ;; __=yellow Do not__ consolidate
```

<RealExample logos="pepsi" title="Owning 100% without control">

<Picture name="locked-cash" />

PepsiCo owned 100% of its businesses in Venezuela, and in 2015 it stopped consolidating them. Currency controls kept those businesses from turning bolivars into dollars, and government rules limited what they could import and how they could be run. PepsiCo concluded that it no longer met the accounting criteria for control, and it recorded charges of \$1.4 billion ([Form 10-K for 2015](https://www.sec.gov/Archives/edgar/data/77476/000007747616000066/R8.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00635">

Bear Co. owns more than 50% of the voting stock of each of the following companies. Which of them should Bear leave out of its consolidated financial statements?

- [o] A subsidiary in legal reorganization under the control of a bankruptcy court
  > Control of a company in legal reorganization rests with the court, not with the majority owner, so the presumption of control fails and Bear does not consolidate it.
- A finance subsidiary whose business is unlike Bear's manufacturing business
  > Differences in a subsidiary's line of business are not a reason to exclude it. A parent consolidates every entity it controls.
- A subsidiary that Bear has formally committed to sell within the next year
  > A subsidiary held for sale is still controlled, so it is consolidated, with its assets and liabilities presented as held for sale.
- A subsidiary whose recent losses have made its noncontrolling interest negative
  > Losses are attributed to the noncontrolling interest even when they drive its balance below zero. They do not affect whether Bear controls the subsidiary.

Owning more than 50% of the voting stock creates a presumption of control, and a parent consolidates every entity it controls, whatever its business and whatever the parent plans to do with it. A majority-owned subsidiary is left out only when control does not rest with the majority owner, as when a bankruptcy court controls a subsidiary in legal reorganization, or when severe foreign government restrictions cast significant doubt on the parent's control.

</MultipleChoice>

---

## The Consolidation Worksheet {/* #the-consolidation-worksheet */}

<Picture name="consolidation-elimination-scissors" />

Consolidation happens in a worksheet, not in either company's books. Start with the parent's and the subsidiary's trial balances, add them line by line, and post **elimination entries** so that the totals show what the group would report if it were one company. Three kinds of eliminations come up:

1. The **investment elimination**, which replaces the parent's investment account with the subsidiary's equity and records acquisition-date fair value adjustments, goodwill, and the NCI. It is shown in the [Business Combinations](./business-combinations.md) chapter.
2. **Intercompany balances and transactions**, such as receivables and payables, loans, interest, and sales.
3. **Unrealized profits** on assets sold within the group that are still held at year-end.

Intercompany items are eliminated **at 100%**, regardless of the parent's ownership percentage. A company cannot owe money to itself or earn a profit selling to itself, so the full amount comes out.

<MultipleChoice id="MCQ-FAR-00636">

At December 31, Year 1, Bear Co. owns 70% of the voting stock of Polar Co. Bear's accounts payable of \$250,000 include \$30,000 it owes Polar for services. Polar's accounts payable of \$120,000 are all owed to outside suppliers, and its accounts receivable of \$90,000 include the \$30,000 due from Bear. What amount should be reported as accounts payable in the consolidated balance sheet at December 31, Year 1?

- \$304,000
  > This includes only 70% of Polar's payables: \$250,000 + 70% × \$120,000 - \$30,000. Consolidation includes all of a subsidiary's liabilities; the noncontrolling interest's share of the subsidiary appears in equity instead.
- [o] \$340,000
  > All of both companies' payables, \$370,000, less the full \$30,000 Bear owes Polar, which the group owes to itself.
- \$349,000
  > This eliminates only 70% of the intercompany payable (\$21,000), matching Bear's ownership. Intercompany balances are eliminated in full, whatever the ownership percentage.
- \$370,000
  > This adds the two companies' payables without eliminating the \$30,000 Bear owes Polar. A group cannot owe money to itself.

The worksheet adds the two companies' balances line by line, 100% of each, and then eliminates intercompany items in full. Combined payables are \$250,000 + \$120,000 = \$370,000. The \$30,000 Bear owes Polar is eliminated against Polar's receivable, so consolidated accounts payable is \$340,000 and consolidated accounts receivable includes only Polar's \$60,000 due from outsiders, plus any of Bear's.

</MultipleChoice>

### Worked Example: Four-Column Consolidation Worksheet {/* #worked-example-four-column-consolidation-worksheet */}

To see the worksheet work end to end, suppose Bear Co. acquires 80% of Polar Co. on January 1, Year 1, for \$640,000 when the 20% noncontrolling interest has a fair value of \$160,000 (total fair value \$800,000). Polar's January 1 equity is \$500,000 (common stock \$100,000, additional paid-in capital \$150,000, and retained earnings \$250,000). The \$300,000 fair value excess is allocated to undervalued equipment (\$100,000, 10-year remaining life, \$10,000 annual depreciation), customer relationships (\$50,000, 10-year life, \$5,000 annual amortization), and goodwill (\$150,000).

During Year 1, Polar reports \$100,000 of net income and declares \$20,000 of dividends (\$16,000 to Bear, \$4,000 to the NCI). Under the equity method, Bear records equity in Polar's earnings of \$68,000 (80% × (\$100,000 - \$15,000)), so its year-end Investment in Polar balance is \$692,000 (\$640,000 + \$68,000 - \$16,000). At December 31, Year 1, Bear also holds a \$50,000 trade receivable from Polar.

| Account | Bear Co. (Parent) | Polar Co. (Sub) | Eliminations (Dr / Cr) | Consolidated |
|---|---:|---:|---|---:|
| **Income Statement** | | | | |
| Sales | \$1,200,000 | \$500,000 | | \$1,700,000 |
| Cost of goods sold | (700,000) | (280,000) | | (980,000) |
| Operating expenses | (220,000) | (120,000) | Dr. \$15,000 | (355,000) |
| Equity in Polar's earnings | 68,000 | 0 | Dr. \$68,000 | 0 |
| **Consolidated net income** | **\$348,000** | **\$100,000** | | **\$365,000** |
| Less: Net income attributable to NCI | 0 | 0 | Dr. \$17,000 | (17,000) |
| **Net income attributable to Bear Co.** | **\$348,000** | **\$100,000** | | **\$348,000** |
| **Statement of Retained Earnings** | | | | |
| Retained earnings, January 1 | \$600,000 | \$250,000 | Dr. \$250,000 | \$600,000 |
| Net income | 348,000 | 100,000 | | 348,000 |
| Dividends declared | (100,000) | (20,000) | Cr. \$20,000 | (100,000) |
| **Retained earnings, December 31** | **\$848,000** | **\$330,000** | | **\$848,000** |
| **Balance Sheet** | | | | |
| Cash | \$200,000 | \$90,000 | | \$290,000 |
| Accounts receivable | 250,000 | 110,000 | Cr. \$50,000 | 310,000 |
| Inventory | 300,000 | 180,000 | | 480,000 |
| Investment in Polar | 692,000 | 0 | Dr. \$16,000 / Cr. \$708,000 | 0 |
| Equipment, net | 800,000 | 450,000 | Dr. \$100,000 / Cr. \$10,000 | 1,340,000 |
| Customer relationships, net | 0 | 0 | Dr. \$50,000 / Cr. \$5,000 | 45,000 |
| Goodwill | 0 | 0 | Dr. \$150,000 | 150,000 |
| **Total assets** | **\$2,242,000** | **\$830,000** | | **\$2,615,000** |
| Accounts payable | \$394,000 | \$150,000 | Dr. \$50,000 | \$494,000 |
| Long-term debt | 500,000 | 100,000 | | 600,000 |
| Common stock | 200,000 | 100,000 | Dr. \$100,000 | 200,000 |
| Additional paid-in capital | 300,000 | 150,000 | Dr. \$150,000 | 300,000 |
| Retained earnings, December 31 | 848,000 | 330,000 | | 848,000 |
| Noncontrolling interest | 0 | 0 | Dr. \$4,000 / Cr. \$177,000 | 173,000 |
| **Total liabilities and equity** | **\$2,242,000** | **\$830,000** | | **\$2,615,000** |

The eliminations column posts six balanced entries (total debits = total credits = \$970,000):

1. **Investment and acquisition-date fair values:** Debits Polar's beginning equity (\$100,000 common stock, \$150,000 APIC, \$250,000 beginning retained earnings) and records the fair value step-ups (\$100,000 equipment, \$50,000 customer relationships, \$150,000 goodwill); credits Investment in Polar (\$640,000) and NCI (\$160,000).
2. **Equity-method earnings:** Debits Equity in Polar's earnings (\$68,000) and credits Investment in Polar (\$68,000), bringing total credits to the investment account to \$708,000.
3. **Subsidiary dividends:** Debits Investment in Polar (\$16,000) and NCI (\$4,000) and credits Polar's dividends declared (\$20,000). Together with Entries 1 and 2, Investment in Polar nets to \$0.
4. **Fair value depreciation and amortization:** Debits operating expenses (\$15,000) and credits Equipment, net (\$10,000) and Customer relationships, net (\$5,000).
5. **NCI share of income:** Debits Net income attributable to NCI (\$17,000, or 20% × \$85,000) and credits NCI (\$17,000), bringing total credits to NCI to \$177,000 and ending NCI to \$173,000.
6. **Intercompany receivable and payable:** Debits Accounts payable (\$50,000) and credits Accounts receivable (\$50,000).

Notice the built-in self-checks in the consolidated column: consolidated net income attributable to Bear Co. (\$348,000) and consolidated ending retained earnings (\$848,000) match Bear's separate equity-method amounts, Investment in Polar is \$0, and consolidated total assets equal total liabilities and equity (\$2,615,000).

<RealExample logos="john-deere" title="Four columns, and $920 million eliminated">

Deere & Company manufactures tractors and equipment, while its financial services unit lends customers the money to buy them. Each quarter, Deere publishes a four-column supplemental statement showing equipment operations, financial services, eliminations, and consolidated totals (each operating column already reflects its own subsidiaries). In fiscal 2026 (ended November 1, 2026, unaudited), the eliminations column removed \$920 million from total revenues (\$650 million of finance and interest income and \$270 million of other income) and removed the same \$920 million from total costs and expenses, leaving consolidated net income of \$4,853 million unchanged (\$3,968 million from equipment operations plus \$885 million from financial services) ([Earnings release for fiscal 2026](https://www.sec.gov/Archives/edgar/data/315189/000110465926131741/de-ex99d1.htm)).

</RealExample>

---

## Intercompany Balances and Transactions {/* #intercompany-balances-and-transactions */}

Bear Co. (parent) has lent Polar Co. (subsidiary) \$100,000 and charged \$3,000 of interest on the loan during the year. Bear also has a \$50,000 trade receivable from Polar. Each pair of matching accounts is eliminated:

```journal
Dr. Notes payable (Polar)[l]  100,000
    Cr. Notes receivable (Bear)[a]    100,000
```

```journal
Dr. Interest revenue (Bear)[r]  3,000
    Cr. Interest expense (Polar)[x]     3,000
```

```journal
Dr. Accounts payable (Polar)[l]    50,000
    Cr. Accounts receivable (Bear)[a]  50,000
```

None of these eliminations changes consolidated net income. Each removes equal amounts from both sides.

<Picture name="two-pockets" />

Dividends the subsidiary pays to the parent are intercompany too: the group is only moving cash from one pocket to another. If Polar declares \$20,000 of dividends and Bear owns 80%, the \$16,000 Bear received is eliminated against Polar's dividends. (Under the cost method, Bear recorded the \$16,000 as dividend income, so the elimination debits dividend income. Under the equity method, Bear recorded it as a reduction of its investment account, so it is eliminated along with that account.) The other \$4,000, paid to the noncontrolling shareholders, reduces the NCI balance.

<MultipleChoice id="MCQ-FAR-00637">

Bear Co. owns 75% of Polar Co. and uses the cost method in its own books. For Year 2, Polar reported net income of \$100,000 and paid dividends of \$60,000. Bear's separate net income was \$400,000, including \$45,000 of dividend income from Polar. There were no other intercompany transactions or fair value adjustments. What amount should be reported as consolidated net income for Year 2?

- \$355,000
  > This eliminates the dividend income but leaves out Polar's net income. Consolidation adds all of the subsidiary's revenues and expenses, so Polar's \$100,000 is part of consolidated net income.
- \$430,000
  > This is the net income attributable to Bear, after the noncontrolling interest's \$25,000 share. Consolidated net income includes the share that belongs to the noncontrolling interest.
- \$440,000
  > This subtracts all \$60,000 of Polar's dividends. Only the \$45,000 Bear received is in Bear's income; the \$15,000 paid to the noncontrolling shareholders reduces their balance in equity.
- [o] \$455,000
  > Bear's income without the intercompany dividend (\$400,000 - \$45,000) plus all of Polar's \$100,000 of net income.

Under the cost method, Bear recorded the dividends it received as income, but within the group they only move cash from one pocket to another, so the \$45,000 is eliminated. Consolidated net income is Bear's \$355,000 of other income plus Polar's \$100,000, or \$455,000. It is then divided: \$25,000 (25% × \$100,000) to the noncontrolling interest and \$430,000 to Bear.

</MultipleChoice>

### When the Parent Uses the Equity Method {/* #when-the-parent-uses-the-equity-method */}

In its own books, a parent may carry a subsidiary at cost, so that its income includes the dividends it receives, or it may use the **equity method**. Under the equity method, its income includes a single line, **equity in the subsidiary's earnings**: its share of the subsidiary's net income after the year's depreciation and amortization of the acquisition-date fair value adjustments. Dividends from the subsidiary reduce the investment account instead of counting as income.

<Picture name="explains-books" />

The method the parent uses in its own books does not change the consolidated statements. The worksheet eliminates the equity in earnings, along with the investment account, and puts all of the subsidiary's revenues and expenses in its place, so the subsidiary's income is not counted twice. When there are no intercompany profits to adjust for, the parent's own net income under the equity method equals the net income attributable to the parent in the consolidated statements, a useful check.

Bear Co. owns 80% of Polar Co. Polar reports net income of \$100,000, and depreciation of the acquisition-date fair value adjustments is \$10,000, so Bear records equity in earnings of \$72,000 (80% × \$90,000). Bear's own operations earn \$400,000, so its separate net income is \$472,000. Consolidated net income is \$400,000 + \$100,000 - \$10,000 = \$490,000, of which \$18,000 (20% × \$90,000) is attributable to the noncontrolling interest and \$472,000 to Bear.

```drawing
id: FIG-FAR-00291
# Bear's $472,000 is its own income and 80% of Polar's
text: Two bars of the consolidated net income of $490,000. It was earned by Bear's own operations, $400,000, and by Polar, $90,000 after the extra depreciation. It belongs to Bear, $400,000 of its own and $72,000 from Polar, and to the noncontrolling interest, $18,000.
slide: far/14.4/split/2
stack max=490000 Who earned it: $490,000
- gray 400000 $400,000 ;; Bear's own operations
- dark 90000 $90,000 ;; Polar
stack max=490000 Whose it is
- gray 400000 $400,000 ;; Bear
- green 72000 $72,000 ;; Bear's 80%
- dark 18000 $18,000 ;; NCI
```

Say that Polar also paid \$20,000 of dividends, \$16,000 of them to Bear. In its own books, Bear raised the investment by its share of the income and lowered it by the dividend:

```journal
Bear's own books
Dr. Investment in Polar[a]              72,000
    Cr. Equity in Polar's earnings[r]           72,000
```

```journal
Bear's own books
Dr. Cash[a]                             16,000
    Cr. Investment in Polar[a]                  16,000
```

The worksheet turns both around, which brings the investment back to what Bear paid for it. The dividend entry also takes out the \$4,000 that Polar paid to the noncontrolling shareholders:

```journal
Worksheet
Dr. Equity in Polar's earnings[r]       72,000
    Cr. Investment in Polar[a]                  72,000
```

```journal
Worksheet
Dr. Investment in Polar[a]              16,000
Dr. Noncontrolling interest[e]           4,000
    Cr. Dividends declared (Polar)[e]           20,000
```

From there, the worksheet is the same as under the cost method. If you forget the first worksheet entry, consolidated net income comes out at \$562,000 (\$490,000 + \$72,000), because Bear's share of Polar's income is in it twice.

<MultipleChoice id="MCQ-FAR-00638">

Bear Co. owns 90% of Polar Co. and uses the equity method in its own books. For Year 2, Polar reported net income of \$200,000, and depreciation of the acquisition-date fair value adjustments was \$20,000. Bear's separate net income was \$612,000, including \$162,000 of equity in Polar's earnings. There were no intercompany sales. What amount should be reported as consolidated net income for Year 2?

- \$612,000
  > This is Bear's separate net income, which under the equity method equals the net income attributable to Bear. Consolidated net income also includes the noncontrolling interest's \$18,000 share of Polar's adjusted income.
- [o] \$630,000
  > Bear's \$450,000 of income from its own operations, plus Polar's \$200,000 of net income, less the \$20,000 of depreciation on the fair value adjustments.
- \$650,000
  > This leaves out the \$20,000 of depreciation on the acquisition-date fair value adjustments, which is an expense of the consolidated group.
- \$792,000
  > This adds Polar's income without eliminating Bear's \$162,000 of equity in Polar's earnings, so 90% of Polar's adjusted income is counted twice.

Bear's equity in Polar's earnings is 90% × (\$200,000 - \$20,000) = \$162,000, so its own operations earned \$612,000 - \$162,000 = \$450,000. The worksheet eliminates the equity in earnings and adds Polar's revenues and expenses and the depreciation on the fair value adjustments: \$450,000 + \$200,000 - \$20,000 = \$630,000. Of that, \$18,000 (10% × \$180,000) is attributable to the noncontrolling interest and \$612,000 to Bear, equal to Bear's separate net income.

</MultipleChoice>

---

## Intercompany Inventory Transactions {/* #intercompany-inventory-transactions */}

<Picture name="shelf-to-shelf" />

When one affiliate sells inventory to another, consolidation eliminates the **intercompany sale**, the related **cost of goods sold (COGS)**, and any **unrealized profit** left in ending inventory. From the group's point of view, the profit is earned only when the goods are sold to an outside customer.

The direction of the sale matters for the NCI. In a **downstream** sale (parent to subsidiary), the profit was recorded by the parent, so the entire elimination reduces the parent's share of income. In an **upstream** sale (subsidiary to parent), the profit was recorded by the subsidiary, so the elimination is shared between the parent and the NCI in proportion to their ownership.

```drawing
id: FIG-FAR-00292
# Whoever sold the goods waits for the profit
text: Two pictures. In a downstream sale, the parent sells to the subsidiary, and the whole elimination comes out of the parent's share of income. In an upstream sale, the subsidiary sells to the parent, and the parent and the noncontrolling interest share the elimination.
slide: far/14.2/who
buckets h=230
- ![big-to-small] Downstream
  - The parent sells to the subsidiary
  - __The parent__ bears the whole elimination
- ![small-to-big] Upstream
  - The subsidiary sells to the parent
  - __The parent and the NCI__ share the elimination
```

<RealExample logos="intel" title="A chipmaker that is its own biggest customer">

Intel reports its chip factories, Intel Foundry, as an operating segment of its own. In 2025, Intel Foundry recorded \$17,826 million of revenue, of which only \$307 million came from external customers (the other \$17,519 million was sold inside Intel). On the way to consolidated net revenue of \$52,853 million, Intel removed \$17,683 million of intersegment eliminations, which also include a small amount from other parts of the company. Although these are segments rather than a parent and subsidiary, the consolidation mechanics are the same: Intel discloses that "Intersegment sales and related gross profit on inventory recorded at the end of the period or sold through to third-party customers is eliminated for consolidation purposes" ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/50863/000005086326000011/R12.htm)).

</RealExample>

### Downstream Sale (Parent to Subsidiary) {/* #downstream-sale-parent-to-subsidiary */}

Bear Co. sells inventory costing \$60,000 to Polar Co. for \$80,000. At year-end, Polar Co. still holds 25% of this inventory.

**Step 1: Eliminate the intercompany sale and COGS.**

```journal
Dr. Sales (Bear)[r]            80,000
    Cr. Cost of goods sold[x]          80,000
```

**Step 2: Eliminate the unrealized profit in ending inventory.** Unrealized profit = (\$80,000 - \$60,000) × 25% = \$5,000.

```journal
Dr. Cost of goods sold[x]       5,000
    Cr. Inventory (Polar)[a]            5,000
```

Together, the two entries reduce consolidated sales by \$80,000 and consolidated cost of goods sold by \$75,000 (\$80,000 - \$5,000). Consolidated income keeps only the \$15,000 of Bear's profit on the 75% of the goods that Polar has sold to outside customers.

```drawing
id: FIG-FAR-00293
# Only the goods that left the group have earned their profit
text: Bear's goods cost it $60,000, and it sells them to Polar for $80,000. Polar has sold 75% of them to customers, so $15,000 of Bear's profit is earned. The other 25% is still at Polar, with $5,000 of Bear's profit that has to wait.
slide: far/14.2/group/2
svg h=440 w=1680
<building x="0" y="20" width="420" height="230" /><building x="630" y="20" width="420" height="230" />
<text x="210" y="184" text-anchor="middle">Cost: $60,000</text>
<road y="170" from="445" to="605" /><text x="525" y="126" text-anchor="middle">$80,000</text>
<many picture="box" count="1" across="1" x="804" y="134" size="72" step="92" />
<road y="170" from="1075" to="1255" /><text x="1165" y="126" text-anchor="middle">75% sold</text>
<many picture="box" count="3" across="3" x="1342" y="134" size="72" step="92" green="3" />
<text x="210" y="316" text-anchor="middle" font-weight="500">Bear Co.</text>
<text x="840" y="316" text-anchor="middle" font-weight="500">Polar Co.</text><text x="840" y="372" text-anchor="middle">25% left: $5,000 of profit</text><text x="840" y="420" text-anchor="middle">has to wait</text>
<text x="1470" y="316" text-anchor="middle" font-weight="500">Customers</text><text x="1470" y="372" text-anchor="middle">$15,000 of Bear's</text><text x="1470" y="420" text-anchor="middle">profit is earned</text>
[phone]
stack max=20000 Bear's profit on the sale: $20,000
- green 15000 $15,000 ;; Earned: 75% went // to customers
- (hatch) 5000 $5,000 ;; Waits: 25% // is at Polar
```

<MultipleChoice id="MCQ-FAR-00639">

Bear Co. owns 80% of Polar Co. In Year 2, Bear sold goods that cost \$100,000 to Polar for \$150,000, and Polar still held 30% of them at year-end. No intercompany goods were on hand at the start of the year. The companies' separate cost of goods sold for Year 2 was \$600,000 for Bear and \$400,000 for Polar. What amount should be reported as consolidated cost of goods sold for Year 2?

- [o] \$865,000
  > Combined cost of goods sold of \$1,000,000, less the \$150,000 intercompany sale, plus the \$15,000 of profit still in Polar's ending inventory (30% × \$50,000).
- \$900,000
  > This adds back the whole \$50,000 intercompany profit. Only the profit on goods still held at year-end is unrealized; the profit on the 70% sold to outside customers has been earned.
- \$1,000,000
  > This simply adds the two companies' amounts. The intercompany sale and its cost of goods sold must be eliminated, because a group cannot sell to itself.
- \$1,015,000
  > This defers the unrealized profit but does not eliminate the \$150,000 intercompany sale from cost of goods sold.

Consolidation eliminates the intercompany sale and its cost of goods sold, then removes the unrealized profit from ending inventory. Bear's profit on the sale was \$50,000, and \$15,000 of it is in the 30% of the goods Polar still holds. Consolidated cost of goods sold is \$1,000,000 - \$150,000 + \$15,000 = \$865,000. Intercompany items are eliminated in full whatever the ownership percentage, so the 80% is not used. Because the sale is downstream, the whole \$15,000 reduces Bear's share of income.

</MultipleChoice>

### Upstream Sale (Subsidiary to Parent) {/* #upstream-sale-subsidiary-to-parent */}

Polar Co. (an 80%-owned subsidiary) sells inventory costing \$40,000 to Bear Co. for \$55,000. Bear Co. still holds 40% of it at year-end.

**Step 1: Eliminate the intercompany sale and COGS.**

```journal
Dr. Sales (Polar)[r]            55,000
    Cr. Cost of goods sold[x]          55,000
```

**Step 2: Eliminate the unrealized profit.** Unrealized profit = (\$55,000 - \$40,000) × 40% = \$6,000.

```journal
Dr. Cost of goods sold[x]       6,000
    Cr. Inventory (Bear)[a]             6,000
```

Because the sale was upstream, the \$6,000 reduction in consolidated income is shared: \$4,800 (80%) reduces the parent's share and \$1,200 (20%) reduces the NCI's share.

Unrealized profit carries over from one year to the next. The \$6,000 deferred at the end of this year is still in Bear's beginning inventory next year, and when Bear sells those goods to outside customers, the group earns it. Next year's worksheet therefore **reduces** cost of goods sold by the profit in beginning inventory, just as it **increases** cost of goods sold by any profit in ending inventory. For an upstream sale, the profit realized this way is shared with the NCI, in the same 80/20 split.

```drawing
id: FIG-FAR-00294
# The $6,000 waits, and then it comes back
text: A timeline of two years. In the first, the goods are on Bear's shelves at December 31, and the worksheet adds $6,000 to cost of goods sold. In the next, Bear sells the goods to customers, and the worksheet takes $6,000 off cost of goods sold.
slide: far/14.2/next
timeline 0..4 pad=0
- year gray 0..2 This year
- year gray 2..4 Next year
- span gray 0..2 Cost of goods sold: up $6,000
- span green 2..4 Cost of goods sold: down $6,000
- 2 December 31 ;; Still on Bear's shelves
- 3.2 Sold to customers
[phone]
timeline 0..4 pad=0
- year gray 0..2 This year
- year gray 2..4 Next year
- span gray 0..2 Cost of goods sold: up $6,000
- span green 2..4 Cost of goods sold: down $6,000
- 1.9 December 31 ;; Still on Bear's shelves
- 3.2 Sold to customers
```

<MultipleChoice id="MCQ-FAR-00640">

Polar Co., 80% owned by Bear Co., sold goods to Bear for \$200,000 in Year 2. Unrealized profit on Polar's goods in Bear's inventory was \$10,000 at January 1, Year 2, all realized during Year 2, and \$16,000 at December 31, Year 2. The companies' separate cost of goods sold for Year 2 was \$900,000 for Bear and \$600,000 for Polar. What amount should be reported as consolidated cost of goods sold for Year 2?

- \$1,294,000
  > This reverses the two adjustments. Profit in ending inventory is deferred by increasing cost of goods sold, and profit in beginning inventory is realized by decreasing it.
- \$1,300,000
  > This eliminates the intercompany sale but makes no adjustment for unrealized profit, in either the beginning or the ending inventory.
- \$1,304,800
  > This adjusts for only 80% of each amount of unrealized profit. Intercompany profit is eliminated in full; the ownership percentage decides only how an upstream elimination is shared with the noncontrolling interest.
- [o] \$1,306,000
  > Combined cost of goods sold of \$1,500,000, less the \$200,000 intercompany sale, less the \$10,000 of profit realized from beginning inventory, plus the \$16,000 deferred in ending inventory.

Consolidated cost of goods sold is \$1,500,000 - \$200,000 - \$10,000 + \$16,000 = \$1,306,000. The \$10,000 of profit in Bear's beginning inventory was eliminated in the Year 1 statements; Bear sold those goods to outsiders in Year 2, so the group earns that profit now, and consolidated cost of goods sold is reduced. The \$16,000 in ending inventory is deferred until Bear sells those goods. Because the sales are upstream, the net \$6,000 reduction in consolidated income (\$16,000 - \$10,000) is shared 80% to Bear and 20% to the noncontrolling interest.

```drawing
id: FIG-FAR-01433
# The profit from last year comes back as this year's waits
text: A running total: Both companies, $1,500,000; sales to Bear, minus $200,000; in beginning inventory, minus $10,000; in ending inventory, plus $16,000; consolidated, $1,306,000. Cost of goods sold.
bridge h=360 min=1200000 $
- (start) Both // companies | 1500000
- Sales to // Bear | -200000
- In beginning // inventory | -10000
- In ending // inventory | +16000
- (total) Consolidated | 1306000
small Cost of goods sold. The columns start at $1,200,000.
[phone]
table | Amount
- Both companies | $1,500,000
- Sales to Bear | (200,000)
- In beginning inventory | (10,000)
- In ending inventory | 16,000
- (total) Consolidated | $1,306,000
small Cost of goods sold. 
```

</MultipleChoice>

### Markups on Cost and Gross Margins on Sales {/* #markups-on-cost-and-gross-margins-on-sales */}

<Picture name="toy-tag" />

Exam questions often give the intercompany profit as a percentage instead of giving the seller's cost, and the percentage can rest on either of two bases. A **markup on cost** is a percentage of the seller's cost: goods that cost \$100 and are marked up 25% on cost sell for \$125, so the \$25 profit is only 20% of the selling price. A **gross margin on sales** (a gross profit rate) is a percentage of the selling price itself. The buyer carries the goods at the intercompany selling price, so before applying a markup to the buyer's ending inventory, restate it as a share of the selling price:

$$
\text{Profit as a share of selling price} = \frac{\text{Markup on cost}}{1 + \text{Markup on cost}}
$$

Polar Co. sells goods to Bear Co. at a markup of 25% on cost, and Bear's ending inventory includes \$50,000 of these goods at Polar's selling price. The unrealized profit is \$50,000 × 25/125 = \$10,000, not \$12,500 (25% × \$50,000), and the goods cost the group \$40,000, the amount at which they appear in the consolidated balance sheet. Had Polar instead priced its goods to earn a gross margin of 25% on sales, the unrealized profit would be \$12,500. The direction of the sale still decides who bears the elimination: this sale is upstream, so it is shared with the noncontrolling interest.

```drawing
id: FIG-FAR-00295
# The same 25%, and two different profits
text: Two bars of the $50,000 of goods in Bear's inventory. With a markup of 25% on cost, they cost $40,000 and hold $10,000 of profit. With a gross margin of 25% on sales, they cost $37,500 and hold $12,500 of profit.
slide: far/14.2/markup/2
stack max=50000 A markup of 25% on cost
- gray 40000 $40,000 ;; Cost
- green 10000 $10,000 ;; Profit
stack max=50000 A gross margin of 25% on sales
- gray 37500 $37,500 ;; Cost
- green 12500 $12,500 ;; Profit
```

<MultipleChoice id="MCQ-FAR-00641">

Bear Co. sells goods to Polar Co., its 80%-owned subsidiary, at a markup of 30% on cost and to outside customers at a gross margin of 40%. At December 31, Year 2, Polar's inventory of \$260,000 includes goods that it bought from Bear for \$91,000. Bear's inventory is \$400,000, none of it from Polar. What amount should be reported as inventory in the consolidated balance sheet at that date?

- \$623,600
  > This applies Bear's 40% gross margin on outside sales. The intercompany goods were priced at a 30% markup on cost, so their profit is 30/130 of the price Polar paid.
- \$632,700
  > This takes 30% of the \$91,000 selling price. The markup is a percentage of cost, so the profit is \$91,000 × 30/130 = \$21,000.
- [o] \$639,000
  > The combined \$660,000, less the \$21,000 of profit in the goods Polar still holds (\$91,000 × 30/130).
- \$643,200
  > This eliminates only 80% of the unrealized profit. Intercompany profit is eliminated in full, and on a downstream sale all of it comes out of Bear's share of income.

The goods Polar holds cost Bear \$91,000 ÷ 1.30 = \$70,000, so they contain \$21,000 of profit the group has not earned. Consolidated inventory is \$400,000 + \$260,000 - \$21,000 = \$639,000, which carries those goods at the group's \$70,000 cost. Neither the 40% margin on outside sales nor the 80% ownership enters the calculation.

</MultipleChoice>

---

## Intercompany Land and Depreciable Assets {/* #intercompany-land-and-depreciable-assets */}

When one affiliate sells land to another, the **unrealized gain or loss** is eliminated until the land is sold to an outside party. Bear Co. sells land with a book value of \$100,000 to Polar Co. for \$130,000:

```journal
Dr. Gain on sale of land[g]    30,000
    Cr. Land[a]                        30,000
```

<Picture name="empty-lot" />

The land stays on the consolidated balance sheet at its **original cost** of \$100,000 until it is sold outside the group. Until then, each year's worksheet repeats the elimination, charging the \$30,000 to the seller's beginning retained earnings (or, if the parent uses the equity method, to its investment account) instead of the gain. When the buyer finally sells the land to an outside party, the deferred gain is realized: the consolidated gain is the outside price less the group's original cost.

A depreciable asset needs one more step, because the buyer depreciates the higher price it paid. Consolidation must (1) eliminate the unrealized gain and restore the asset and accumulated depreciation to their original amounts, and (2) eliminate the excess depreciation each year.

Panda Industries sells equipment (cost \$80,000, accumulated depreciation \$30,000) to its subsidiary Cub Entertainment for \$70,000. The remaining life is 5 years.

Gain on intercompany sale = \$70,000 - (\$80,000 - \$30,000) = \$20,000

**Step 1: Eliminate the gain and restore the original cost basis.** Equipment goes from the buyer's \$70,000 back to the original \$80,000 cost, and the original \$30,000 of accumulated depreciation is reinstated:

```journal
Dr. Gain on sale of equipment[g]  20,000
Dr. Equipment[a]               10,000
    Cr. Accumulated depreciation[ca]   30,000
```

**Step 2: Eliminate the excess depreciation.** Cub records depreciation of \$70,000 ÷ 5 = \$14,000 per year. The consolidated amount is \$50,000 ÷ 5 = \$10,000. The \$4,000 difference (\$20,000 ÷ 5) is eliminated each year:

```journal
Dr. Accumulated depreciation[ca]    4,000
    Cr. Depreciation expense[x]         4,000
```

At the end of Year 1, Cub carries the equipment at \$56,000 (\$70,000 - \$14,000). The consolidated carrying amount is \$40,000 (\$80,000 cost - \$40,000 accumulated depreciation). The \$16,000 difference is the part of the gain not yet realized (\$20,000 - \$4,000). Each year, another \$4,000 of the gain is realized through the lower consolidated depreciation.

```drawing
id: FIG-FAR-00296
# The $20,000 gain comes back at $4,000 a year
text: A line chart of the equipment's carrying amount over five years. In Cub's books it falls from $70,000 to zero, and for the group from $50,000 to zero. The gap is $20,000 at the sale and $16,000 at the end of Year 1, when the two amounts are $56,000 and $40,000, and it is gone at the end of Year 5.
slide: far/14.3/back
chart h=640 x=0..5 y=0..75000:25000 $ xt="0 Sold, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- line dark 0,70000 5,0 at=2.1,52000 ;; In Cub's books
- line green 0,50000 5,0 at=0.7,17000 ;; For the group
- span 1,55500 1,40500
- note 0.92,47800 anchor=end ;; $16,000
[phone]
chart h=520 x=0..5 y=0..80000:20000 $ xt="0 Sold, 2 Year 2, 5 Year 5"
- line dark 0,70000 5,0 at=2.4,62000 ;; In Cub's books
- line green 0,50000 5,0 at=1,12000 ;; For the group
```

<RealExample logos="john-deere" title="Tractors that Deere sells to itself, then rents out">

Deere's equipment business sells some of its new machines, at a profit, to Deere's own finance company, which rents them out to customers and depreciates them. The group has not earned that profit, because the machines never left it. So when Deere consolidates, it takes out the margin on those machines, and with it the extra depreciation that came from the higher price ([earnings release for fiscal 2026](https://www.sec.gov/Archives/edgar/data/315189/000110465926131741/de-ex99d1.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00642">

In Year 1, Bear Co. sold land that had cost it \$100,000 to Polar Co., its 80%-owned subsidiary, for \$130,000. In Year 3, Polar sold the land to an unrelated buyer for \$150,000. What amount should be reported as a gain on the sale of land in the consolidated income statement for Year 3?

- \$20,000
  > This is the gain Polar recorded, based on its \$130,000 cost. To the group, the land still cost the original \$100,000.
- \$30,000
  > This is only the intercompany gain deferred since Year 1. It is realized now, but the group also earns the \$20,000 by which the land rose in value after Polar bought it.
- \$44,000
  > This realizes only 80% of the deferred gain. Intercompany profit is eliminated in full, and on a downstream sale all of it belongs to Bear, so all \$30,000 is realized when the land leaves the group.
- [o] \$50,000
  > The group bought the land for \$100,000 and sold it to an outsider for \$150,000: Polar's \$20,000 gain plus the \$30,000 deferred since Year 1.

The Year 1 gain was eliminated in consolidation, and the land stayed at its \$100,000 original cost to the group. In Year 3 the land leaves the group, so the deferred gain is realized, and the consolidated gain is \$150,000 - \$100,000 = \$50,000. The worksheet keeps Polar's \$20,000 gain and adds the \$30,000 deferred since Year 1.

```drawing
id: FIG-FAR-01434
# Bear's gain waited until the land left the group
text: A bar. The outside buyer's price: $150,000: $100,000 (the group's cost), $30,000 (Bear's gain, from Year 1) and $20,000 (Polar's gain).
stack max=150000 The outside buyer's price: $150,000
- gray 100000 $100,000 ;; The group's cost
- green 30000 $30,000 ;; Bear's gain, // from Year 1
- dark 20000 $20,000 ;; Polar's gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00643">

On January 1, Year 1, Bear Co. sold equipment with a cost of \$150,000 and accumulated depreciation of \$60,000 to Polar Co., its 80%-owned subsidiary, for \$120,000. Polar depreciates it straight-line over 5 years with no salvage value. For Year 2, Bear reported depreciation expense of \$200,000, and Polar reported \$90,000, including \$24,000 on this equipment. What amount should be reported as consolidated depreciation expense for Year 2?

- \$266,000
  > This removes all \$24,000 of Polar's depreciation on the equipment. The group still uses the asset and depreciates its \$90,000 original book value, \$18,000 a year; only the \$6,000 of excess depreciation is eliminated.
- \$278,000
  > This eliminates two years of excess depreciation. Each year's worksheet eliminates that year's \$6,000; Year 1's excess affects opening retained earnings, not Year 2 expense.
- [o] \$284,000
  > The two companies' \$290,000 of depreciation, less the \$6,000 by which Polar's depreciation on its \$120,000 cost exceeds depreciation on the group's \$90,000 book value.
- \$290,000
  > This adds the two companies' depreciation without eliminating the excess. Polar depreciates a price that includes Bear's \$30,000 unrealized gain.

Bear's gain on the sale was \$120,000 - (\$150,000 - \$60,000) = \$30,000, which the group has not realized. Polar depreciates its \$120,000 cost at \$24,000 a year, but the group's book value of \$90,000 supports only \$18,000 a year. The \$6,000 difference (\$30,000 ÷ 5) is eliminated each year, so consolidated Year 2 depreciation is \$200,000 + \$90,000 - \$6,000 = \$284,000.

</MultipleChoice>

### Upstream Sales of Depreciable Assets {/* #upstream-sales-of-depreciable-assets */}

<Picture name="small-truck-big" />

In the examples above, the parent sold the asset, so the whole unrealized gain came out of the parent's share of income. When the subsidiary is the seller, the gain is part of the subsidiary's net income, and, as with upstream inventory sales, the noncontrolling interest shares in eliminating it. The worksheet entries are the same; what changes is the income on which the NCI's share is based. In the year of the sale, the subsidiary's net income is reduced by the unrealized gain and increased by that year's excess depreciation. In each later year of the asset's life, it is increased by that year's excess depreciation, because that much more of the gain is realized as the group uses the asset.

Polar Co., 80% owned by Bear Co., sells equipment to Bear on January 1, Year 1, at a gain of \$20,000. The equipment has a remaining life of 5 years, so \$4,000 of excess depreciation is eliminated each year. Polar reports net income of \$100,000 for Year 1, including the gain. Its adjusted net income is \$100,000 - \$20,000 + \$4,000 = \$84,000, and the NCI's share is \$16,800 (20%). If Polar again reports \$100,000 in Year 2, its adjusted net income is \$104,000, and the NCI's share is \$20,800.

<MultipleChoice id="MCQ-FAR-00644">

On January 1, Year 2, Polar Co., 75% owned by Bear Co., sold Bear equipment with a cost of \$100,000 and accumulated depreciation of \$40,000 for \$90,000. Bear depreciates it straight-line over 6 years with no salvage value. Polar's Year 2 net income, including the gain, was \$300,000. There were no other intercompany transactions or fair value adjustments. What amount should be reported as net income attributable to the noncontrolling interest for Year 2?

- \$66,250
  > This subtracts the \$5,000 of excess depreciation instead of adding it. Eliminating Bear's extra depreciation raises the group's income, and the \$5,000 is the part of Polar's gain realized in Year 2.
- \$67,500
  > This removes the whole \$30,000 gain but does not add back the \$5,000 realized in Year 2 through the lower depreciation on the equipment.
- [o] \$68,750
  > 25% of Polar's \$275,000 of adjusted net income: \$300,000, less the \$30,000 unrealized gain, plus the \$5,000 realized through depreciation.
- \$75,000
  > This is 25% of Polar's reported net income, as if the sale were downstream. Polar recorded the gain, so the noncontrolling interest shares in eliminating it.

Polar's gain was \$90,000 - (\$100,000 - \$40,000) = \$30,000. Bear depreciates its \$90,000 cost at \$15,000 a year, but the group's \$60,000 book value supports only \$10,000, so \$5,000 of the gain is realized each year through the lower consolidated depreciation. Polar's adjusted net income is \$300,000 - \$30,000 + \$5,000 = \$275,000, and the noncontrolling interest's 25% share is \$68,750.

```drawing
id: FIG-FAR-01435
# The gain goes out, and a sixth of it comes back each year
text: A running total: Polar's income, $300,000; gain on the sale, minus $30,000; Year 2's part of the gain, plus $5,000; adjusted income, $275,000. The noncontrolling share is 25%.
bridge h=360 min=240000 $
- (start) Polar's // income | 300000
- Gain on // the sale | -30000
- Year 2's part // of the gain | +5000
- (total) Adjusted // income | 275000
small The columns start at $240,000. The noncontrolling share is 25%.
[phone]
table | Amount
- Polar's income | $300,000
- Gain on the sale | (30,000)
- Year 2's part of the gain | 5,000
- (total) Adjusted income | $275,000
small The noncontrolling share is 25%.
```

</MultipleChoice>

---

## Intercompany Bonds {/* #intercompany-bonds */}

<Picture name="mirror-debt" />

When one affiliate buys the bonds of another from outside investors, the debt is effectively **retired** from the group's point of view: the group now owes the money to itself. The difference between the bonds' carrying amount and the price paid is a **constructive gain or loss** on retirement, reported in consolidated income even though neither company recorded it.

Grizzly Inc. (parent) has \$200,000 of bonds outstanding with a carrying amount of \$196,000. Its subsidiary, Kodiak Partners, buys these bonds on the open market for \$193,000. The constructive gain is \$196,000 - \$193,000 = \$3,000:

```journal
Dr. Bonds payable (Grizzly)[l]         200,000
    Cr. Discount on bonds (Grizzly)[cl]          4,000
    Cr. Investment in bonds (Kodiak)[a]        193,000
    Cr. Gain on constructive retirement[g]       3,000
```

<RealExample logos="ford" title="Debt that a group owes to itself">

At the end of 2009, Ford held \$646 million of the debt of its own finance company, Ford Credit. Ford Credit had not retired or cancelled that debt. Even so, Ford's consolidated balance sheet took it out of both marketable securities and debt, because the group owed that money to itself ([Form 10-Q for the third quarter of 2010](https://www.sec.gov/Archives/edgar/data/37996/000115752310006707/a6499435.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00645">

Polar Co., an 80%-owned subsidiary of Bear Co., has \$1,000,000 face amount of bonds outstanding. On December 31, Year 2, when the bonds' carrying amount was \$980,000, Bear bought \$400,000 face amount of them from outside investors for \$410,000. What amount should be reported in the Year 2 consolidated income statement for the constructive retirement of the bonds?

- \$10,000 loss
  > This compares the price with the face amount. The bonds are carried at a discount, so the carrying amount of the bonds retired is only \$392,000 (40% of \$980,000).
- \$18,000 gain
  > This gets the direction backward. The group paid \$410,000 to retire debt it carried at \$392,000, which is a loss.
- [o] \$18,000 loss
  > Bear paid \$410,000 for bonds the group carried at \$392,000 (40% of \$980,000), so the group retired them at an \$18,000 loss.
- \$30,000 loss
  > This deducts the whole \$20,000 discount from the \$400,000 face amount bought. Only 40% of the discount, \$8,000, relates to the bonds Bear acquired.

From the group's point of view, Bear's purchase retires 40% of Polar's bonds: the group now owes that money to itself. The carrying amount retired is 40% × \$980,000 = \$392,000, and the price was \$410,000, so consolidated income for Year 2 includes an \$18,000 loss that neither company recorded. The other \$600,000 of face amount is still owed to outsiders and stays in consolidated debt.

```drawing
id: FIG-FAR-01436
# Bear paid more than the debt that it retired
text: Bars to compare. Polar's bonds: $980,000: $588,000 (still owed to outsiders) and $392,000 (retired: 40%). What Bear paid: $410,000: $392,000 (the debt retired) and $18,000 (loss).
stack max=980000 Polar's bonds: $980,000
- gray 588000 $588,000 ;; Still owed to outsiders
- green 392000 $392,000 ;; Retired: 40%
stack max=980000 What Bear paid: $410,000
- green 392000 $392,000 ;; The debt retired
- dark 18000 $18,000 ;; Loss
```

</MultipleChoice>

---

## Year 2+ Intercompany Follow-Up Entries {/* #year-2-intercompany-follow-up-entries */}

Intercompany eliminations do not live in either company's general ledger, so every unrealized profit left on the books at the end of Year 1 has to be carried forward in the Year 2 (and later) consolidation worksheets. Because Year 1's income statement accounts have closed into retained earnings, the Year 2+ entries replace Year 1's revenue or gain debits with `Investment in subsidiary` (when the parent uses the equity method) or beginning `Retained earnings` (when the parent uses the cost method), splitting upstream items with `Noncontrolling interest`.

### Year 2 Beginning-Inventory Profit Realization {/* #year-2-beginning-inventory-profit-realization */}

Return to the upstream sale in which 80%-owned Polar Co. sold inventory to Bear Co. with \$6,000 of unrealized profit still in Bear's Year 1 ending inventory. When Bear sells those goods to outside customers in Year 2, the group realizes that \$6,000 profit by reducing Year 2 consolidated cost of goods sold. Assuming Bear uses the equity method, the Year 2 worksheet splits the debit 80% to Bear's investment account and 20% to beginning NCI:

```journal
Year 2 (Upstream beginning inventory, equity method)
Dr. Investment in Polar[a]          4,800
Dr. Noncontrolling interest[e]      1,200
    Cr. Cost of goods sold[x]               6,000
```

Under the cost method, Bear's \$4,800 debit goes to `Retained earnings (Bear)` instead of `Investment in Polar`. For a **downstream** sale (parent to subsidiary), 100% of the debit goes to `Investment in subsidiary` (or parent `Retained earnings`) with no effect on NCI.

### Year 2+ Land Gain Deferral and Equipment Excess Depreciation {/* #year-2-land-gain-deferral-and-equipment-excess-depreciation */}

**Land still held by the group.** In Bear's downstream sale of land to Polar at a \$30,000 gain, Polar still carries the land at \$130,000 in Year 2 and every later year until it sells the land to an outsider. Each year's worksheet keeps the land at its \$100,000 historical group cost (using `Investment in Polar` under the equity method, or `Retained earnings (Bear)` under the cost method):

```journal
Year 2+ (Downstream land still held, equity method)
Dr. Investment in Polar[a]         30,000
    Cr. Land[a]                            30,000
```

If the land sale had been upstream (subsidiary to parent), the \$30,000 debit would be split between the parent and `Noncontrolling interest` in proportion to ownership.

**Depreciable equipment in Year 2 and beyond.** In Panda Industries' downstream sale of equipment to Cub Entertainment (original cost \$80,000, accumulated depreciation \$30,000, selling price \$70,000, 5-year remaining life), \$4,000 of the \$20,000 gain was realized through Year 1's lower consolidated depreciation, leaving **\$16,000** unrealized at the start of Year 2. In Year 2, Cub carries the equipment at \$70,000 cost and \$14,000 accumulated depreciation, while the group's January 1, Year 2 basis is \$80,000 cost and \$40,000 accumulated depreciation (\$30,000 pre-sale plus \$10,000 Year 1). Two worksheet entries keep Year 2 accurate:

```journal
Year 2 (Restore basis and beginning unrealized gain, equity method)
Dr. Investment in Cub[a]           16,000
Dr. Equipment[a]                   10,000
    Cr. Accumulated depreciation[ca]       26,000
```

```journal
Year 2 (Eliminate Year 2 excess depreciation)
Dr. Accumulated depreciation[ca]    4,000
    Cr. Depreciation expense[x]             4,000
```

Under the cost method, the \$16,000 debit goes to `Retained earnings (Panda)`. If the equipment sale were upstream, the \$16,000 beginning-of-year debit would be split between the parent and `Noncontrolling interest`, and Year 2's \$4,000 depreciation elimination would increase the subsidiary's adjusted income shared with the NCI.

### Constructive Bond Gain or Loss: NCI Attribution and Year 2+ Interest {/* #constructive-bond-gain-or-loss-nci-attribution-and-year-2-interest */}

When one affiliate buys another affiliate's bonds from outside investors, **whose debt was retired** determines whether the noncontrolling interest shares in the constructive gain or loss:

- **Parent's bonds retired by subsidiary (downstream debt):** The constructive gain or loss is attributed **100% to the parent**, with no effect on the NCI.
- **Subsidiary's bonds retired by parent (upstream debt):** The constructive gain or loss is attributed to the **subsidiary** and therefore **allocated between the parent and the NCI** according to their ownership percentages. For instance, if Bear Co. (80% parent) retires Polar Co.'s bonds at an \$18,000 constructive loss, Polar's adjusted net income drops by \$18,000, reducing Bear's share by \$14,400 (80%) and the NCI's share by \$3,600 (20%).

In **Year 2 and subsequent years**, the issuer still records interest expense and the affiliate holding the bonds still records interest revenue. Because their unamortized discounts or premiums differ by the constructive gain or loss, the two interest amounts are unequal: after a constructive gain, the holder's interest revenue **exceeds** the issuer's interest expense each year by the annual amortization of that constructive gain (and the reverse after a constructive loss). Eliminating both interest revenue and interest expense on the worksheet removes that piecemeal amortization so the consolidated group never double-counts the constructive gain or loss already recognized in full in the year of purchase.

Say that Polar has \$100,000 of 6% bonds outstanding, with \$4,000 of discount left to amortize and five years to go. On January 1, Year 1, Bear buys all of them from outside investors for \$91,000. Polar carries the bonds at \$96,000, so the constructive gain is \$5,000, and all of it is in consolidated net income for Year 1. Using the straight-line method, the two companies then record these amounts in their own books:

| Each year, Years 1 to 5 | Polar's interest expense | Bear's interest revenue |
|---|---:|---:|
| Interest paid in cash (6%) | \$6,000 | \$6,000 |
| Discount amortized (÷ 5 years) | 800 | 1,800 |
| **Total** | **\$6,800** | **\$7,800** |

Bear's revenue is \$1,000 more than Polar's expense, and over five years, those differences add up to the same \$5,000. The group has reported that gain already, so each year's worksheet takes out both the \$6,800 and the \$7,800.

---

## Noncontrolling Interest in Net Income {/* #noncontrolling-interest-in-net-income */}

<Picture name="park-cake" />

Consolidated net income belongs to two groups of owners, so the income statement divides it. The **NCI's share** is the NCI percentage times the subsidiary's net income, after adjusting that income for amortization or depreciation of the acquisition-date fair value adjustments and for unrealized profits on **upstream** sales.

Continue the Bear Co. and Polar Co. acquisition from the [Business Combinations](./business-combinations.md) chapter: Bear owns 80%, and Polar's equipment was stepped up by \$100,000 at acquisition. Assume the equipment has a remaining life of 10 years, Polar reports net income of \$100,000 for the year, and the \$6,000 of upstream unrealized profit computed above is still in Bear's inventory. To keep the example short, it leaves out the amortization of Polar's customer relationships, which would lower Polar's adjusted net income in the same way as the depreciation:

| Item | Amount |
|---|--:|
| Polar's reported net income | \$100,000 |
| Less: depreciation of the equipment step-up (\$100,000 ÷ 10) | (10,000) |
| Less: unrealized profit on upstream sale | (6,000) |
| Polar's adjusted net income | \$84,000 |
| **NCI share (20%)** | **\$16,800** |

If consolidated net income is \$500,000, the consolidated income statement ends:

```statement
Bear Co. and Subsidiary
Consolidated Income Statement (Partial)

| Amount
Consolidated net income | $500,000
Less: Net income attributable to the noncontrolling interest | 16,800
---
Net income attributable to Bear Co. | $483,200
===
```

The NCI balance in equity grows by the NCI's share of income and shrinks by dividends paid to the noncontrolling shareholders. Starting from \$160,000 at acquisition, it would be \$176,800 at year-end if Polar paid no dividends. Losses are attributed the same way, even if they drive the NCI balance below zero.

If Bear later buys or sells some Polar shares but keeps control, the change is a transaction between owners, not a sale of a business. No gain or loss is recognized: the NCI balance is adjusted for the change in ownership, and any difference between the price and that adjustment goes to Bear's additional paid-in capital. Losing control is different: the subsidiary is deconsolidated and a gain or loss is recognized, as the BAR chapter on [consolidated financial statements](../../bar/technical-accounting-combinations-and-reporting/consolidated-financial-statements.md#control-is-lost-deconsolidation) shows.

Take the NCI balance of \$176,800 above, which is for 20% of Polar. If Bear pays \$90,000 for another 10% of Polar, it buys half of the noncontrolling shareholders' part, so half of the balance, \$88,400, leaves the NCI. The other \$1,600 of the price lowers Bear's additional paid-in capital:

```journal
Dr. Noncontrolling interest[e]          88,400
Dr. Additional paid-in capital (Bear)[e] 1,600
    Cr. Cash[a]                                 90,000
```

<RealExample logos="walmart" title="Two stakes that changed, with no gain or loss">

<Picture name="phone-shop" />

Walmart's share of two companies changed in fiscal 2024, and it kept control of both. It bought more of Flipkart, its online store in India, which took it from about 75% to about 85%, and its additional paid-in capital went down by about \$1.1 billion. New investors put about \$0.7 billion into PhonePe, another of its companies in India, which took Walmart from about 89% to about 84%, and its additional paid-in capital went up by about \$0.6 billion. Neither deal put a gain or a loss in its income ([Form 10-K for fiscal 2024](https://stock.walmart.com/_assets/_0a9c01083bcefd96c2d04ff77202e4c1/walmart/db/950/9651/annual_report/Walmart_2024-AR-10K_Searchable.pdf), page 57 and note 3).

</RealExample>

<MultipleChoice id="MCQ-FAR-00646">

Bear Co. owns 80% of Polar Co., whose building was written up by \$120,000 at acquisition, with 10 years of life remaining. Polar's Year 2 net income is \$200,000. At December 31, Year 2, Bear's inventory includes \$10,000 of unrealized profit on goods from Polar, and Polar's includes \$15,000 on goods from Bear; beginning inventories included none. What amount should be reported as net income attributable to the noncontrolling interest for Year 2?

- \$32,600
  > This also deducts the \$15,000 of profit on Bear's downstream sales. Bear recorded that profit, so its elimination falls entirely on Bear's share of income.
- [o] \$35,600
  > 20% of Polar's net income after the \$12,000 of depreciation on the building write-up and the \$10,000 of unrealized upstream profit (20% × \$178,000).
- \$37,600
  > This adjusts for the write-up but not for the \$10,000 of profit on Polar's upstream sales, which Polar recorded and which is shared with the noncontrolling interest.
- \$40,000
  > This is 20% of Polar's reported net income. The noncontrolling interest's share is based on Polar's income adjusted for the acquisition-date write-ups and for unrealized upstream profit.

| Item | Amount |
|---|---:|
| Polar's reported net income | \$200,000 |
| Depreciation of the building write-up (\$120,000 ÷ 10) | (12,000) |
| Unrealized profit on upstream sales | (10,000) |
| Polar's adjusted net income | \$178,000 |
| Noncontrolling interest's share (20%) | \$35,600 |

The downstream profit was recorded by Bear and does not affect the noncontrolling interest.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00647">

Bear Co. owns 80% of the voting stock of Polar Co. The noncontrolling interest in Polar was \$300,000 at January 1, Year 2. For Year 2, Polar reported net income of \$150,000 and paid dividends of \$40,000, and depreciation of the acquisition-date fair value adjustments was \$20,000. There were no intercompany sales, and Bear's own net income was \$500,000. What amount should Bear report as the noncontrolling interest in its December 31, Year 2, consolidated balance sheet?

- \$286,000
  > This subtracts all \$40,000 of Polar's dividends. Only the 20% paid to the noncontrolling shareholders, \$8,000, reduces their balance; the rest went to Bear and is eliminated.
- [o] \$318,000
  > The opening \$300,000, plus 20% of Polar's \$130,000 of adjusted net income, less the \$8,000 of dividends paid to the noncontrolling shareholders.
- \$322,000
  > This gives the noncontrolling interest 20% of Polar's reported net income. Its share is based on income after the \$20,000 of depreciation on the fair value adjustments.
- \$326,000
  > This adds the noncontrolling interest's share of income but does not subtract the \$8,000 of dividends paid to the noncontrolling shareholders.

The noncontrolling interest's balance grows by its share of the subsidiary's adjusted income and shrinks by the dividends paid to the noncontrolling shareholders. Polar's adjusted net income is \$150,000 - \$20,000 = \$130,000, so the noncontrolling interest's share is \$26,000, and its dividends are 20% × \$40,000 = \$8,000. The balance at December 31, Year 2, is \$300,000 + \$26,000 - \$8,000 = \$318,000. Bear's own income does not affect it.

</MultipleChoice>

### Earnings per Share {/* #earnings-per-share */}

A parent that reports earnings per share (EPS) computes it for its own common stockholders. The numerator starts from **net income attributable to the parent**, not consolidated net income, because the NCI's share of income belongs to the subsidiary's other owners. The parent's preferred dividends are then subtracted as usual. The denominator is the parent's own weighted-average common shares outstanding; the subsidiary's shares are not the parent's stock, so they are left out. If the income statement reports discontinued operations, each EPS amount is likewise based on the amount attributable to the parent.

Continuing the example above, Bear Co. reports consolidated net income of \$500,000, of which \$483,200 is attributable to Bear. If Bear has 100,000 common shares outstanding all year and no preferred stock, its basic EPS is \$483,200 ÷ 100,000 = \$4.83, not \$5.00. Diluted EPS starts from the same amount.

<RealExample logos="disney" title="ESPN's other owners, and Disney's EPS">

<Picture name="share-price" />

Disney's fiscal 2026 statements go from the whole group's income to the parent's EPS. At the end of that year, Disney had an effective 72% interest in ESPN, and its statements include all of ESPN. Its net income was \$10.6 billion, and \$0.7 billion of that went to the noncontrolling interests in businesses such as ESPN. The other \$9.9 billion belonged to Disney's shareholders, and that is the amount behind its diluted EPS of \$5.63 ([income statement](https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/R3.htm) and [ESPN note](https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/R12.htm) in its Form 10-K).

</RealExample>

<MultipleChoice id="MCQ-FAR-00648">

Bear Co. owns 80% of Polar Co. Bear's Year 2 consolidated income statement reports consolidated net income of \$900,000, of which \$60,000 is attributable to the noncontrolling interest. During Year 2, Bear declared and paid \$40,000 of dividends on its nonconvertible, cumulative preferred stock and \$150,000 of dividends on its common stock. Bear had 200,000 common shares outstanding throughout the year, and Polar had 50,000. What amount should Bear report as basic earnings per share for Year 2?

- \$3.25
  > This also subtracts the \$150,000 of common dividends. Common dividends distribute income to the common stockholders; they do not reduce the income available to them.
- [o] \$4.00
  > Net income attributable to Bear of \$840,000, less \$40,000 of preferred dividends, divided by Bear's 200,000 common shares.
- \$4.20
  > This leaves the \$40,000 of preferred dividends in the numerator. Basic EPS measures the income available to common stockholders, so preferred dividends are subtracted.
- \$4.30
  > This starts from consolidated net income. The noncontrolling interest's \$60,000 share belongs to Polar's other owners, so EPS starts from the \$840,000 attributable to Bear.

Basic EPS is computed for the parent's common stockholders. Net income attributable to Bear is \$900,000 - \$60,000 = \$840,000, and income available to its common stockholders is \$840,000 - \$40,000 = \$800,000. Dividing by Bear's 200,000 weighted-average common shares gives \$4.00. Polar's shares are not Bear's stock, so they are not in the denominator.

</MultipleChoice>

---

## Presenting the Consolidated Statements {/* #presenting-the-consolidated-statements */}

**Balance sheet.** Combine the parent's and subsidiary's assets and liabilities, then eliminate the subsidiary's stockholders' equity and the parent's investment account, add the remaining acquisition-date fair value adjustments, and report goodwill as an asset. The NCI is presented **within equity**, separately from the parent's equity. It is not a liability.

**Income statement.** Include 100% of the parent's revenues and expenses for the full year and 100% of the subsidiary's revenues and expenses for the **post-acquisition period only**. Eliminate intercompany revenues and expenses, then divide consolidated net income between the NCI and the parent, as shown above.

**Comprehensive income.** The other comprehensive income (OCI) items of the parent and subsidiary are combined, and comprehensive income is divided between the parent and the NCI in the same way. If 80%-owned Polar has a \$10,000 unrealized gain on available-for-sale debt securities, all \$10,000 is in consolidated OCI, and then \$8,000 is attributable to Bear and \$2,000 to the NCI. Bear's own OCI items belong to Bear alone.

**Statement of changes in equity.** Show the parent's equity accounts (common stock, additional paid-in capital, retained earnings, and accumulated other comprehensive income) and, in a separate column, the NCI balance and its changes. For the [four-column worksheet](#worked-example-four-column-consolidation-worksheet) above, with Bear's equity accounts added together in one column, the statement looks like this:

```statement
Bear Co. and Subsidiary
Consolidated Statement of Changes in Equity
Year Ended December 31, Year 1

| Bear Co. stockholders | Noncontrolling interest | Total
January 1, after the acquisition | $1,100,000 | $160,000 | $1,260,000
Net income | 348,000 | 17,000 | 365,000
Dividends | (100,000) | (4,000) | (104,000)
---
December 31 | $1,348,000 | $173,000 | $1,521,000
===
```

The NCI's ending balance, \$173,000, is the same one that the balance sheet reports.

<Picture name="park-deal" />

**Statement of cash flows.** Cash paid for an acquisition is an **investing** outflow, reported net of the subsidiary's cash acquired. Only the subsidiary's post-acquisition cash flows are included, and intercompany cash flows are eliminated. If Bear Co. pays \$640,000 cash for 80% of Polar Co. and Polar holds \$40,000 of cash at acquisition, Bear reports an investing outflow of \$600,000 (\$640,000 - \$40,000). Dividends the subsidiary pays to noncontrolling shareholders leave the group, so they are a **financing** outflow; dividends paid to the parent are eliminated.

<MultipleChoice id="MCQ-FAR-00649">

On July 1, Year 1, Bear Co. acquired 80% of the voting stock of Polar Co. For Year 1, Bear reported revenue of \$1,000,000. Polar reported revenue of \$600,000, earned evenly over the year, which includes \$50,000 of sales to Bear made after July 1. What amount should be reported as revenue in the consolidated income statement for Year 1?

- \$1,190,000
  > This includes only 80% of Polar's revenue after the acquisition. Consolidation includes 100% of the subsidiary's revenues and expenses; the noncontrolling interest's share is separated only at net income.
- [o] \$1,250,000
  > Bear's \$1,000,000, plus Polar's \$300,000 of revenue for July through December, less the \$50,000 of sales within the group.
- \$1,300,000
  > This does not eliminate Polar's \$50,000 of sales to Bear. Sales within the group are eliminated in full.
- \$1,550,000
  > This includes Polar's revenue for the whole year. Revenue Polar earned before July 1 belongs to the period before Bear controlled it.

The consolidated income statement includes the parent's revenues for the full year and the subsidiary's only for the period after the acquisition, and it eliminates sales between them. Polar's revenue after July 1 is \$600,000 × 6/12 = \$300,000, so consolidated revenue is \$1,000,000 + \$300,000 - \$50,000 = \$1,250,000.

```drawing
id: FIG-FAR-01437
# Polar's first six months belong to its old owners
text: A timeline. January 1. July 1: Bear gets control. December 31. A period: Polar's $300,000: left out. A period: Polar's $300,000: counted. The $50,000 that Polar sold to Bear then comes out.
timeline 0..12
- 0 w=300 January 1
- 6 w=420 July 1 ;; Bear gets control
- 12 w=300 December 31
- span gray 0..6 Polar's $300,000: left out
- span green 6..12 Polar's $300,000: counted
small The $50,000 that Polar sold to Bear then comes out.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00650">

On July 1, Year 1, Bear Co. paid \$900,000 in cash for 70% of the voting stock of Polar Co., whose balance sheet on that date included \$60,000 of cash. Bear also paid \$20,000 of legal fees for the acquisition, which it expensed. The fair value of the noncontrolling interest was \$360,000. What amount should Bear report as an investing cash outflow for the acquisition in its Year 1 consolidated statement of cash flows?

- [o] \$840,000
  > The \$900,000 paid, less the \$60,000 of Polar's cash that came into the group with the acquisition.
- \$858,000
  > This deducts only 70% of Polar's cash. The consolidated balance sheet includes all of Polar's cash, so all \$60,000 is netted against the price.
- \$900,000
  > This reports the gross price. Cash paid for an acquisition is reported net of the subsidiary's cash acquired, because that cash becomes part of the group's.
- \$920,000
  > This adds the legal fees. Acquisition-related costs are expensed, so the cash paid for them is an operating outflow, not part of the investing outflow.

The group spent \$900,000 of cash but gained Polar's \$60,000, so the net investing outflow for the acquisition is \$840,000. The \$20,000 of legal fees is an expense, and its payment is an operating cash outflow. The noncontrolling interest's fair value affects goodwill and equity but involves no cash.

</MultipleChoice>

### Cash Flows and the Noncontrolling Interest {/* #cash-flows-and-the-noncontrolling-interest */}

Two more rules for the consolidated statement of cash flows involve the NCI. First, under the indirect method, the reconciliation of operating cash flows starts from **consolidated net income**, including the NCI's share. All of the subsidiary's operating cash flows are the group's, and the split of income between the parent and the NCI is an allocation, not a cash flow, so the NCI's share is neither deducted nor added back.

<Picture name="two-envelopes" />

Second, cash flows between the group and the noncontrolling shareholders are **financing** activities, like those with the parent's own stockholders, because the NCI is part of consolidated equity. They include dividends paid to the noncontrolling shareholders, cash received when the parent sells some of its subsidiary shares and keeps control, and cash the parent pays to buy shares from the noncontrolling shareholders. Buying more shares of a subsidiary the parent already controls is a transaction between owners, so it is not an investing activity; paying cash to obtain control is.

Bear Co. reports consolidated net income of \$500,000, of which \$16,800 is attributable to the NCI, depreciation of \$70,000, and an increase in receivables of \$20,000. Its operating cash flows are \$500,000 + \$70,000 - \$20,000 = \$550,000. If Bear also pays \$90,000 to buy another 10% of Polar from the noncontrolling shareholders, and Polar pays them \$5,000 of dividends, Bear reports \$95,000 of financing outflows for the two.

```drawing
id: FIG-FAR-00297
# Paying for control is investing, and paying the NCI is financing
text: A timeline. The cash that Bear pays to get control, $600,000 net of the cash that Polar holds, is an investing outflow. Once Bear has control, the $90,000 for another 10% of Polar and the $5,000 of dividends to the noncontrolling shareholders are financing outflows.
slide: far/14.7/cash/6
timeline 0..12 pad=0
- span gray 0..4 Investing
- span green 4..12 Financing
- 2 w=440 Bear gets control ;; Pays $600,000, net // of Polar's cash
- 7.4 w=420 Buys 10% more ;; Pays $90,000
- 10.6 w=380 Polar's dividends // to the NCI ;; $5,000
```

<MultipleChoice id="MCQ-FAR-00651">

Bear Co. owns 70% of Polar Co. For Year 2, consolidated net income was \$800,000, including \$45,000 attributable to the noncontrolling interest, depreciation was \$120,000, and accounts receivable increased by \$35,000. Polar paid \$30,000 of dividends to its noncontrolling shareholders. There were no other noncash items or changes in operating assets and liabilities. What amount should Bear report as consolidated net cash provided by operating activities under the indirect method?

- \$840,000
  > This starts from the \$755,000 of net income attributable to Bear. The reconciliation starts from consolidated net income, because all of Polar's operating cash flows are part of the group's.
- [o] \$885,000
  > Consolidated net income of \$800,000, plus \$120,000 of depreciation, less the \$35,000 increase in receivables.
- \$930,000
  > This adds back the noncontrolling interest's \$45,000 share of income as if it were a noncash expense. It is an allocation of consolidated net income, which already includes it.
- \$955,000
  > This adds the \$35,000 increase in receivables. Sales made on credit and not yet collected raised income without raising cash, so the increase is subtracted.

The indirect method reconciles consolidated net income, including the noncontrolling interest's share, to operating cash flows: \$800,000 + \$120,000 - \$35,000 = \$885,000. The \$30,000 of dividends paid to Polar's noncontrolling shareholders is a financing outflow, not an operating one.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00652">

During Year 2, Bear Co., which owned 70% of Polar Co., paid \$150,000 to buy another 10% from Polar's noncontrolling shareholders and paid \$200,000 of dividends. Polar paid \$50,000 of dividends, including \$15,000 to its noncontrolling shareholders. Bear also received \$24,000 of dividends from Kodiak Corp., a 30%-owned equity method investee. What amount should Bear report as net cash used in financing activities in its Year 2 consolidated statement of cash flows?

- \$215,000
  > This leaves out the \$150,000 paid for Polar's shares, as if it were an investing outflow. Bear already controlled Polar, so buying shares from the noncontrolling shareholders is a transaction between owners, a financing activity.
- \$341,000
  > This nets the \$24,000 of dividends received from Kodiak against the financing outflows. Dividends received are a return on an investment, an operating cash inflow.
- \$350,000
  > This leaves out the \$15,000 of dividends paid to Polar's noncontrolling shareholders. Only the dividends Polar paid to Bear are eliminated; those paid outside the group are financing outflows.
- [o] \$365,000
  > The \$150,000 paid to the noncontrolling shareholders for Polar's shares, the \$15,000 of Polar's dividends paid to them, and Bear's \$200,000 of dividends.

Cash flows with the noncontrolling shareholders are financing activities, like those with Bear's own stockholders: \$150,000 + \$15,000 + \$200,000 = \$365,000. The \$35,000 of dividends Polar paid to Bear stays within the group and is eliminated, and the dividends received from Kodiak are an operating inflow.

</MultipleChoice>

---

## Checking a Draft Consolidated Statement Against Its Support {/* #checking-a-draft-consolidated-statement-against-its-support */}

The FAR exam does not stop at preparing consolidation entries from scratch; it also tests **Analysis** tasks (Blueprint Area I.A.6) in which you inspect a draft consolidated balance sheet and income statement alongside supporting intercompany schedules, detect discrepancies, and record the missing elimination entries. A crucial insight is that a draft consolidated balance sheet can **still balance** even when major consolidation eliminations were missed, because each omitted entry affects both sides of the accounting equation equally.

Suppose Grizzly Inc. acquired 80% of Cub Entertainment on January 1, Year 2, for \$640,000 when the 20% NCI had a fair value of \$160,000. Grizzly uses the cost method in its own books. The acquisition-date entry properly eliminated Cub's January 1 equity (\$620,000) and recorded a \$100,000 equipment fair value step-up (10-year remaining life, straight-line) and \$80,000 of goodwill. At December 31, Year 2, a staff accountant prepares the following **draft** consolidated statements (where Cub reported \$150,000 of separate net income and paid \$30,000 of dividends, and the draft already eliminated an \$80,000 intercompany sale and COGS):

```statement
Grizzly Inc. and Subsidiary
Consolidated Income Statement (Draft)
Year Ended December 31, Year 2

| Draft
Sales | $1,500,000
Cost of goods sold | 860,000
---
Gross profit | 640,000
Operating expenses | 290,000
---
Operating income | 350,000
Dividend income | 24,000
---
Consolidated net income | 374,000
Less: Net income attributable to NCI (20% × $150,000) | 30,000
---
Net income attributable to Grizzly Inc. | $344,000
===
```

```statement
Grizzly Inc. and Subsidiary
Consolidated Balance Sheet (Draft)
December 31, Year 2

| Draft
# Assets
Cash | $240,000
Accounts receivable | 320,000
Inventory | 410,000
Equipment, net | 1,150,000
Goodwill | 80,000
---
Total assets | $2,200,000
===

# Liabilities and Equity
Accounts payable | $360,000
Long-term debt | 496,000
Common stock and APIC (Grizzly) | 500,000
Retained earnings (Grizzly) | 660,000
Noncontrolling interest | 184,000
---
Total liabilities and equity | $2,200,000
===
```

### Supporting Schedules Reveal Four Classic Discrepancies {/* #supporting-schedules-reveal-four-classic-discrepancies */}

Comparing the draft against the supporting schedules uncovers four omissions:

1. **Uneliminated intercompany AR/AP:** The intercompany aging schedule shows Grizzly owes Cub \$40,000 on open account at December 31, Year 2, and both `Accounts receivable` and `Accounts payable` still include it.
2. **Unrealized upstream inventory profit (plus NCI impact):** During Year 2, Cub sold inventory costing \$60,000 to Grizzly for \$80,000. The draft eliminated the \$80,000 sale and COGS, but the year-end inventory schedule shows Grizzly still holds **50%** of those goods. Unrealized profit is (\$80,000 - \$60,000) × 50% = **\$10,000**. Because the sale was **upstream**, eliminating it reduces Cub's adjusted net income by \$10,000, lowering the NCI's share by \$2,000 (20%) and Grizzly's share by \$8,000 (80%).
3. **Uneliminated intercompany dividend:** Cub declared and paid \$30,000 of dividends in Year 2. Grizzly received 80% (**\$24,000**) and recorded `Dividend income` under the cost method. Leaving that \$24,000 in the draft overstates consolidated net income and net income attributable to Grizzly by \$24,000 (while Cub's matching \$24,000 parent-share dividend reduced draft retained earnings by \$24,000, so ending consolidated retained earnings netted to no change, hiding the error from a balance-sheet-only check).
4. **Omitted fair-value depreciation adjustment:** The acquisition-date equipment step-up of \$100,000 has a 10-year remaining life, requiring **\$10,000** of extra depreciation in Year 2. Omitting it overstated `Equipment, net` and consolidated net income by \$10,000, and overstated Cub's adjusted net income by \$10,000 (overstating NCI by \$2,000 and Grizzly's share by \$8,000).

### Missing Consolidation Elimination Entries {/* #missing-consolidation-elimination-entries */}

Post the four missing worksheet eliminations (plus the \$4,000 reduction in NCI income attribution: \$2,000 for upstream inventory + \$2,000 for fair-value depreciation):

```journal
Dec 31, Year 2 (1. Intercompany AR/AP)
Dr. Accounts payable[l]               40,000
    Cr. Accounts receivable[a]                40,000
```

```journal
Dec 31, Year 2 (2. Unrealized upstream inventory profit)
Dr. Cost of goods sold[x]             10,000
    Cr. Inventory[a]                          10,000
```

```journal
Dec 31, Year 2 (3. Intercompany dividend)
Dr. Dividend income[r]                24,000
    Cr. Dividends declared (Cub)[e]           24,000
```

```journal
Dec 31, Year 2 (4. Fair-value equipment depreciation)
Dr. Depreciation expense[x]           10,000
    Cr. Accumulated depreciation[ca]          10,000
```

```journal
Dec 31, Year 2 (NCI share of upstream profit and FV depreciation: 20% of $20,000)
Dr. Noncontrolling interest[e]         4,000
    Cr. Net income attributable to NCI[e]      4,000
```

### Corrected Consolidated Statements {/* #corrected-consolidated-statements */}

After posting the four missing eliminations and updating NCI attribution, Cub's adjusted Year 2 net income falls from \$150,000 to \$130,000 (\$150,000 - \$10,000 - \$10,000), so NCI net income drops from \$30,000 to **\$26,000** (20% × \$130,000) and ending NCI drops from \$184,000 to **\$180,000** (\$160,000 + \$26,000 - \$6,000):

```statement
Grizzly Inc. and Subsidiary
Consolidated Income Statement
Year Ended December 31, Year 2

| Draft | Adjustments | Corrected
Sales | $1,500,000 | - | $1,500,000
Cost of goods sold | 860,000 | $10,000 | 870,000
---
Gross profit | 640,000 | (10,000) | 630,000
Operating expenses | 290,000 | 10,000 | 300,000
---
Operating income | 350,000 | (20,000) | 330,000
Dividend income | 24,000 | (24,000) | -
---
Consolidated net income | 374,000 | (44,000) | 330,000
Less: Net income attributable to NCI | 30,000 | (4,000) | 26,000
---
Net income attributable to Grizzly Inc. | $344,000 | $(40,000) | $304,000
===
```

```statement
Grizzly Inc. and Subsidiary
Consolidated Balance Sheet
December 31, Year 2

| Draft | Adjustments | Corrected
# Assets
Cash | $240,000 | - | $240,000
Accounts receivable | 320,000 | $(40,000) | 280,000
Inventory | 410,000 | (10,000) | 400,000
Equipment, net | 1,150,000 | (10,000) | 1,140,000
Goodwill | 80,000 | - | 80,000
---
Total assets | $2,200,000 | $(60,000) | $2,140,000
===

# Liabilities and Equity
Accounts payable | $360,000 | $(40,000) | $320,000
Long-term debt | 496,000 | - | 496,000
Common stock and APIC (Grizzly) | 500,000 | - | 500,000
Retained earnings (Grizzly) | 660,000 | (16,000) | 644,000
Noncontrolling interest | 184,000 | (4,000) | 180,000
---
Total liabilities and equity | $2,200,000 | $(60,000) | $2,140,000
===
```

Notice how each discrepancy leaves a distinct diagnostic footprint: uneliminated AR/AP inflates both assets and liabilities with zero income effect; an uneliminated cost-method dividend inflates consolidated income and dividends declared equally with zero ending retained-earnings effect; and omitted upstream inventory profit and fair-value depreciation overstate assets, consolidated income, parent retained earnings (80%), and NCI (20%).

---

## Pushdown Accounting {/* #pushdown-accounting */}

<Picture name="ledger" />

Normally the acquirer's new basis in the subsidiary's assets exists only in the consolidation worksheet. **Pushdown accounting** is an optional election that lets the acquired company reflect that new basis in its **own standalone financial statements**. The subsidiary may elect it each time an acquirer obtains control, in the period of the change in control or later (a later election is a change in accounting principle). Once made, the election is irrevocable.

Under pushdown accounting, the subsidiary restates its assets and liabilities to the amounts the acquirer recognized (generally fair value) and records the goodwill on its own books, with the offset to **additional paid-in capital**. A bargain purchase gain is also recorded in APIC, not in earnings. Pushdown accounting does not change the consolidated statements at all; it affects only the subsidiary's separate statements.

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00653">

At December 31, Year 2, Bear Co. owns 60% of the voting stock of Polar Co. and 35% of that of Kodiak Corp., over which it has significant influence but not control. Inventory is \$500,000 for Bear, \$200,000 for Polar, and \$150,000 for Kodiak, none of it bought from one another. What amount should be reported as inventory in Bear's consolidated balance sheet at that date?

- \$620,000
  > This includes only 60% of Polar's inventory. A consolidated balance sheet includes all of a controlled subsidiary's assets; the noncontrolling interest's 40% appears in equity.
- \$672,500
  > This adds each investee's inventory in proportion to Bear's ownership. Polar is consolidated in full, and Kodiak's inventory is not consolidated at all.
- [o] \$700,000
  > All of Bear's and Polar's inventory. Kodiak is an equity method investee, reported as a single investment balance rather than line by line.
- \$850,000
  > This also consolidates Kodiak. Owning 35% gives Bear significant influence, not control, so Kodiak is accounted for by the equity method.

Bear controls Polar through more than 50% of its voting stock, so it consolidates 100% of Polar's assets and liabilities and reports the 40% noncontrolling interest in equity. A 35% interest with significant influence is accounted for by the equity method: Bear reports one investment balance for Kodiak and none of its individual assets. Consolidated inventory is \$500,000 + \$200,000 = \$700,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00654">

Bear Co. owns 80% of Polar Co. and carries its investment at cost in its own books. Polar paid no dividends in Year 2, and there are no acquisition-date fair value adjustments. Which of the following eliminations in the Year 2 consolidation worksheet makes consolidated net income lower than the sum of the two companies' separate net incomes?

- Interest that Bear charged Polar on an intercompany loan
  > Bear's interest revenue and Polar's interest expense are eliminated in equal amounts, so consolidated net income does not change.
- The balance Polar owes Bear for goods bought on credit
  > Eliminating an intercompany receivable and payable affects only the balance sheet.
- Sales by Bear to Polar of goods Polar resold during Year 2
  > Eliminating the intercompany sale reduces sales and cost of goods sold by the same amount. Polar resold the goods to outsiders, so the group earned the whole profit in Year 2.
- [o] Bear's profit on goods Polar still holds at year-end
  > The group has not earned this profit, because the goods have not left the group, so eliminating it raises consolidated cost of goods sold and lowers net income.

Eliminations of intercompany balances, interest, and sales remove equal amounts from both sides of the income statement or affect only the balance sheet, so they leave consolidated net income unchanged. Only the profit on goods still inside the group at year-end is unrealized: eliminating it increases cost of goods sold and reduces ending inventory, so consolidated net income is lower than the sum of the separate net incomes until the goods are sold to outsiders.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00655">

On January 1, Year 1, Bear Co. sold equipment to Polar Co., its 90%-owned subsidiary, for \$84,000. The equipment had cost Bear \$100,000, and its accumulated depreciation was \$40,000 on that date. Polar depreciates the equipment by the straight-line method over its remaining life of 6 years, with no salvage value. What amount should be reported as the carrying amount of this equipment, net of accumulated depreciation, in the consolidated balance sheet at December 31, Year 2?

- [o] \$40,000
  > The group's \$60,000 book value at the date of the sale, less two years of depreciation at \$10,000 a year.
- \$50,000
  > This takes only one year of depreciation. By December 31, Year 2, the group has used the equipment for two years since the sale.
- \$56,000
  > This is Polar's carrying amount, based on the \$84,000 it paid. To the group, the equipment still carries its original cost and accumulated depreciation, and the \$24,000 gain is unrealized.
- \$60,000
  > This is the equipment's book value when Bear sold it. The group has depreciated the equipment by \$10,000 a year since then.

Consolidation restores the equipment to Bear's original cost of \$100,000 and accumulated depreciation of \$40,000, a book value of \$60,000, and eliminates Bear's \$24,000 gain (\$84,000 - \$60,000). The group depreciates \$60,000 over the 6 remaining years, \$10,000 a year, so the consolidated carrying amount at December 31, Year 2, is \$100,000 - \$60,000 = \$40,000. Polar's own carrying amount is \$84,000 - \$28,000 = \$56,000; the \$16,000 difference is the part of the gain not yet realized (\$24,000 - 2 × \$4,000).

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00656">

On December 31, Year 2, Bear Co. sold 15% of Polar Co.'s voting stock to outside investors for \$270,000, reducing its interest from 90% to 75%. Just before the sale, Polar's net assets were carried at \$1,600,000 in consolidation, and Bear carried its investment at its \$900,000 cost in its own books. What amounts should Bear report in its consolidated statements as a gain on the sale and as the increase in additional paid-in capital, respectively?

- [o] \$0; \$30,000
  > Bear keeps control, so the sale is a transaction between owners: the noncontrolling interest increases by 15% of \$1,600,000, or \$240,000, and the other \$30,000 of the price goes to additional paid-in capital.
- \$0; \$270,000
  > This credits all of the cash to additional paid-in capital. The new owners bought a share of Polar's net assets, so the noncontrolling interest increases by \$240,000.
- \$30,000; \$0
  > This reports the excess of the price over the \$240,000 increase in the noncontrolling interest as a gain. A gain or loss is recognized only when the parent loses control.
- \$120,000; \$0
  > This is the gain in Bear's own books, the price less the \$150,000 cost of the shares sold (15/90 of \$900,000). In consolidation, a sale that keeps control produces no gain.

A change in ownership that does not cost the parent control is an equity transaction. The noncontrolling interest is adjusted for its larger share: 15% × \$1,600,000 = \$240,000, which takes it to \$400,000 (25% of \$1,600,000). The difference between the \$270,000 received and that \$240,000 adjustment, \$30,000, goes to Bear's additional paid-in capital, and no gain or loss appears in consolidated net income.

```drawing
id: FIG-FAR-01438
# Bear's books show a gain, and consolidation shows none
text: Bars to compare. The $270,000, in Bear's own books: $150,000 (cost of the shares sold) and $120,000 (gain). The same $270,000, in consolidation: $240,000 (the new owners' share of Polar) and $30,000 (paid-in capital).
stack max=270000 The $270,000, in Bear's own books
- gray 150000 $150,000 ;; Cost of the shares sold
- dark 120000 $120,000 ;; Gain
stack max=270000 The same $270,000, in consolidation
- gray 240000 $240,000 ;; The new owners' share of Polar
- green 30000 $30,000 ;; Paid-in capital
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00657">

Bear Co. owns 80% of Polar Co. For Year 2, Polar's net income was \$250,000, other comprehensive income was \$60,000 for Bear and \$40,000 for Polar, and depreciation of the acquisition-date fair value adjustments was \$30,000. Ending inventories include unrealized profit of \$20,000 on Polar's sales to Bear and \$10,000 on Bear's sales to Polar; beginning inventories included none. What amount should be reported as comprehensive income attributable to the noncontrolling interest for Year 2?

- \$40,000
  > This is the noncontrolling interest's share of net income only. Comprehensive income also includes its 20% share of Polar's \$40,000 of other comprehensive income.
- \$46,000
  > This also deducts the \$10,000 of profit on Bear's downstream sales. Bear recorded that profit, so its elimination falls entirely on Bear's share.
- [o] \$48,000
  > 20% of Polar's \$200,000 of adjusted net income plus 20% of its \$40,000 of other comprehensive income.
- \$52,000
  > This does not deduct the \$20,000 of unrealized profit on Polar's upstream sales, which Polar recorded and which is shared with the noncontrolling interest.

Comprehensive income is divided between the parent and the noncontrolling interest in the same way as net income. Polar's adjusted net income is \$250,000 - \$30,000 - \$20,000 = \$200,000, and the noncontrolling interest's 20% share is \$40,000. Its share of Polar's other comprehensive income is 20% × \$40,000 = \$8,000, for a total of \$48,000. Bear's own other comprehensive income belongs entirely to Bear.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00658">

On June 30, Year 2, Bear Co. obtained control of Polar Co. by buying all of its voting stock for more than the fair value of Polar's identifiable net assets. Polar elected to apply pushdown accounting in its own separate financial statements. How should Polar account for the goodwill from Bear's acquisition in those statements?

- [o] Records it, with the offset in additional paid-in capital
  > Pushdown accounting carries the new basis Bear established, including goodwill, into Polar's own books, with the offset in additional paid-in capital, as if Bear had contributed it.
- Records it, with the offset in retained earnings
  > The new basis comes from the acquirer, so it is recorded like a contribution of capital, in additional paid-in capital. Retained earnings hold the income Polar has earned.
- Records it, with the offset as a gain in net income
  > Polar earned nothing when its owner changed. Even a bargain purchase gain is recorded in additional paid-in capital under pushdown accounting, not in earnings.
- Does not record it, since only the consolidated statements change
  > This describes Polar's statements without the election. Pushdown accounting changes only Polar's separate statements; the consolidated statements are the same either way.

Normally the acquirer's new basis in the subsidiary's assets exists only in the consolidation worksheet. When Polar elects pushdown accounting, it restates its assets and liabilities to the amounts Bear recognized and records the goodwill on its own books, with the offset in additional paid-in capital. The election, available each time an acquirer obtains control, is irrevocable once made, and it has no effect on Bear's consolidated statements.

</MultipleChoice>
