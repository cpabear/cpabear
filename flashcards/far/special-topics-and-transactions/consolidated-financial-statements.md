---
chapter: far-consolidated-financial-statements
---

## ownership-levels
title: Ownership levels
section: when-consolidation-is-required

What accounting method generally goes with owning less than 20%, 20% to 50%, and more than 50% of a company's voting stock?

???

- **Less than 20%:** fair value, or the equity method if significant influence exists
- **20% to 50%:** the equity method, because significant influence is presumed
- **More than 50%:** consolidation, because control is presumed

## majority-owned-not-consolidated
title: Majority owned but not consolidated
section: when-consolidation-is-required

When does a parent **not** consolidate a majority-owned subsidiary?

???

When **control does not rest with the majority owner**.

Examples are a subsidiary in legal reorganization or bankruptcy, or one under foreign exchange or government restrictions so severe that they cast significant doubt on the parent's control.

## reasons-that-do-not-count
title: Reasons to leave a subsidiary out
section: when-consolidation-is-required

A parent controls a subsidiary that is in a different line of business, has a large NCI, and will be sold next year. May the parent leave it out of the consolidated statements?

???

**No.** None of these is a reason to leave out a subsidiary the parent controls. Neither is a negative NCI balance.

## full-consolidation
title: Consolidating a partly owned subsidiary
section: when-consolidation-is-required

A parent owns 80% of a subsidiary. What share of the subsidiary's assets, liabilities, revenues, and expenses goes into the consolidated statements?

???

**100%.** The other owners' 20% is shown as the noncontrolling interest, a separate claim **within equity**. It is not a liability.

## intercompany-elimination-percentage
title: Eliminating an intercompany balance
section: the-consolidation-worksheet

Bear Co. owns 70% of Polar Co., which owes Bear \$40,000 on account at year-end. How much is eliminated in consolidation?

???

**All \$40,000.** Intercompany items are eliminated at 100%, whatever the ownership percentage.

```journal
Dr. Accounts payable (Polar)[l] 40,000
Cr. Accounts receivable (Bear)[a] 40,000
```

Consolidated net income does not change.

## subsidiary-dividends
title: Subsidiary dividends
section: intercompany-balances-and-transactions

A 75%-owned subsidiary pays \$40,000 of dividends. How are they treated in consolidation?

???

- The **\$30,000** paid to the parent is intercompany, so it is eliminated.
- The **\$10,000** paid to the noncontrolling shareholders reduces the NCI balance.

None of it is income in the consolidated statements.

## parent-books-method
title: Method on the parent's books
section: when-the-parent-uses-the-equity-method

In its own books, a parent may carry a subsidiary at cost or by the equity method. How does the choice affect the consolidated statements?

???

**It does not.** Under the equity method, the worksheet removes the investment account and the equity in the subsidiary's earnings, and puts all of the subsidiary's revenues and expenses in their place.

## equity-method-income-check
title: Parent's equity method net income
section: when-the-parent-uses-the-equity-method

A parent uses the equity method for its subsidiary in its own books, and there are no intercompany profits. What consolidated amount should its own net income equal?

???

Consolidated net income **attributable to the parent**. Comparing the two is a useful check.

## upstream-vs-downstream
title: Upstream vs. downstream
section: intercompany-inventory-transactions

Who bears the elimination of unrealized profit on a downstream sale, and who on an upstream sale?

???

- **Downstream** (parent to subsidiary): the **parent alone**, because the parent recorded the profit.
- **Upstream** (subsidiary to parent): the **parent and the NCI**, in proportion to ownership, because the subsidiary recorded it.

The worksheet entries are the same either way.

## intercompany-inventory-entries
title: Intercompany inventory entries
section: downstream-sale-parent-to-subsidiary

Bear Co. sells goods costing \$90,000 to its subsidiary for \$120,000. The subsidiary still holds 30% of them at year-end. Record the elimination entries.

???

```journal
Dr. Sales[r] 120,000
Cr. Cost of goods sold[x] 120,000
```

```journal
Dr. Cost of goods sold[x] 9,000
Cr. Inventory[a] 9,000
```

The first removes the intercompany sale. The second removes the unrealized profit: (\$120,000 - \$90,000) × 30%.

## profit-in-beginning-inventory
title: Profit in beginning inventory
section: upstream-sale-subsidiary-to-parent

Unrealized intercompany profit was left in last year's ending inventory, and the goods are sold to outsiders this year. What does this year's worksheet do to cost of goods sold?

???

**Reduces it** by the profit in beginning inventory, because the group has now earned that profit. Any profit in this year's ending inventory increases cost of goods sold.

## markup-on-cost
title: Markup on cost
section: markups-on-cost-and-gross-margins-on-sales

A subsidiary sells to its parent at a 20% markup on cost. The parent's ending inventory includes \$60,000 of these goods at the intercompany price. How much unrealized profit is eliminated?

???

**\$10,000** (\$60,000 × 20/120). Restate the markup as a share of the selling price first: markup ÷ (1 + markup).

If 20% were the gross margin on sales, the profit would be \$60,000 × 20% = \$12,000.

## intercompany-land
title: Intercompany land
section: intercompany-land-and-depreciable-assets

Bear Co. sells land that cost \$70,000 to its subsidiary for \$95,000 in Year 1. In Year 4, the subsidiary sells it to an outsider for \$110,000. What gain do the consolidated statements report, and when?

???

**\$40,000, in Year 4:** the outside price less the group's original cost (\$110,000 - \$70,000).

The \$25,000 intercompany gain is eliminated in Year 1, and the land stays on the consolidated balance sheet at \$70,000 until it leaves the group.

## land-gain-later-years
title: Intercompany land in later years
section: intercompany-land-and-depreciable-assets

A parent that uses the cost method sold land to its subsidiary at a gain last year, and the subsidiary still holds it. What does this year's worksheet debit to eliminate the gain?

???

The **seller's beginning retained earnings**, not the gain account, because last year's gain has been closed. The credit is to land again.

If the parent used the equity method, the debit would go to its investment account.

## intercompany-equipment-entry
title: Intercompany equipment entry
section: intercompany-land-and-depreciable-assets

A parent sells equipment (cost \$100,000, accumulated depreciation \$40,000) to its subsidiary for \$90,000. Record the entry that removes the gain and restores the original basis.

???

The gain is \$90,000 - \$60,000 = \$30,000.

```journal
Dr. Gain on sale of equipment[g] 30,000
Dr. Equipment[a] 10,000
Cr. Accumulated depreciation[ca] 40,000
```

The equipment goes back to its \$100,000 cost, with its original accumulated depreciation.

## excess-depreciation
title: Depreciation after an intercompany sale
section: intercompany-land-and-depreciable-assets

An intercompany equipment sale produced a \$30,000 gain, and the equipment has 5 years of life left. What entry does the worksheet make for depreciation each year?

???

```journal
Dr. Accumulated depreciation[ca] 6,000
Cr. Depreciation expense[x] 6,000
```

The buyer depreciates the higher price it paid, so \$30,000 ÷ 5 = \$6,000 a year is excess. Removing it realizes that much of the gain each year.

## upstream-equipment-nci
title: Upstream equipment sale and NCI
section: upstream-sales-of-depreciable-assets

A 70%-owned subsidiary sells equipment to its parent on January 1 at a \$25,000 gain, with 5 years of life left. The subsidiary reports net income of \$80,000, including the gain. What is the NCI's share of income for the year?

???

**\$18,000.** Take out the unrealized gain and add back the year's excess depreciation: \$80,000 - \$25,000 + \$5,000 = \$60,000, and 30% of that is \$18,000.

In each later year of the asset's life, only the \$5,000 is added.

## constructive-retirement
title: Subsidiary buys the parent's bonds
section: intercompany-bonds

A parent's bonds have a face amount of \$500,000 and a carrying amount of \$490,000. Its subsidiary buys them all from outside investors for \$480,000. What do the consolidated statements report?

???

**A \$10,000 constructive gain** (\$490,000 - \$480,000). For the group, the debt is retired, because it now owes the money to itself.

```journal
Dr. Bonds payable[l] 500,000
Cr. Discount on bonds[cl] 10,000
Cr. Investment in bonds[a] 480,000
Cr. Gain on constructive retirement[g] 10,000
```

## nci-share-of-income
title: NCI's share of income
section: noncontrolling-interest-in-net-income

A 75%-owned subsidiary reports net income of \$120,000. Depreciation of its acquisition-date step-ups is \$15,000, and unrealized profit on its sales to the parent is \$5,000. What net income is attributable to the NCI?

???

**\$25,000:** (\$120,000 - \$15,000 - \$5,000) × 25%.

Adjust for fair value depreciation and amortization and for **upstream** unrealized profit. Profit on downstream sales would not change the NCI's share.

## nci-rollforward
title: NCI rollforward
section: noncontrolling-interest-in-net-income

The 20% NCI in a subsidiary starts the year at \$90,000. The subsidiary's adjusted net income is \$60,000, and it pays \$20,000 of dividends. What is the ending NCI balance?

???

**\$98,000:** \$90,000 + (20% × \$60,000) - (20% × \$20,000).

Losses are attributed to the NCI the same way, even if they drive its balance below zero.

## ownership-change-with-control
title: Ownership change while keeping control
section: noncontrolling-interest-in-net-income

A parent sells some of a subsidiary's shares but keeps control, and the price is more than the adjustment to the NCI balance. Where does the difference go?

???

To the parent's **additional paid-in capital**. While control continues, buying or selling a subsidiary's shares is a transaction between owners, so no gain or loss is recognized.

A gain or loss is recognized when the parent **loses** control.

## consolidated-eps
title: Consolidated EPS
section: earnings-per-share

Which income and which shares go into a parent's basic earnings per share?

???

- **Numerator:** net income **attributable to the parent**, not consolidated net income, less the parent's preferred dividends.
- **Denominator:** the **parent's** weighted-average common shares only. The subsidiary's shares are left out.

## midyear-acquisition-income
title: Midyear acquisition income
section: presenting-the-consolidated-statements

A calendar-year parent acquires a subsidiary on July 1. Which months of each company's revenues and expenses go into that year's consolidated income statement?

???

The parent's for the **full year**, and 100% of the subsidiary's **from July 1 on**. The subsidiary's income before the acquisition date is left out.

## cash-paid-for-acquisition
title: Cash paid for acquisition
section: presenting-the-consolidated-statements

Bear Co. pays \$500,000 cash for 80% of a company that holds \$60,000 of cash on the acquisition date. What does the consolidated statement of cash flows report?

???

A **\$440,000 investing outflow**, the cash paid net of all the cash acquired. Do not take only 80% of the subsidiary's cash.

## nci-cash-flows
title: NCI cash flows
section: cash-flows-and-the-noncontrolling-interest

In a consolidated statement of cash flows, how are dividends paid to noncontrolling shareholders and cash paid to buy more of their shares classified?

???

**Both are financing.** The NCI is part of consolidated equity, so these are transactions with owners. Paying cash to **obtain** control is the investing one.

Under the indirect method, the reconciliation starts from consolidated net income, with no adjustment for the NCI's share.

## pushdown-accounting
title: Pushdown accounting
section: pushdown-accounting

What does electing pushdown accounting change, and where does the offset go in the subsidiary's books?

???

It puts the acquirer's new basis, including goodwill, in the subsidiary's **own separate statements**. The offset, and any bargain purchase gain, goes to **additional paid-in capital**, not earnings.

The election is optional but irrevocable, and it does not change the consolidated statements.
