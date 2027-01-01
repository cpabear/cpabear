---
uid: tcp-intercompany-transactions-in-consolidated-returns
description: "Deferred intercompany gains, the matching and acceleration rules, and subsidiary stock basis. Free TCP chapter with practice questions."
---

# Intercompany Transactions in Consolidated Returns

<Picture name="coin-move" />

Members of a consolidated group deal with each other all the time. A manufacturer sells goods to its distribution subsidiary, one subsidiary sells land to another, the parent lends to its subsidiaries and charges them management fees, and profits move up the chain as dividends. Because none of these transactions involves anyone outside the group, the regulations treat the members as divisions of a single corporation: a gain or loss on a sale between members waits until the group deals with an outsider or uses up the asset, and a dividend from one member to another is simply excluded. Over the years, the group's income then comes out the same as a single corporation's.

This is the "elimination of intercompany transactions" in the TCP blueprint's **Application** task: "Calculate taxable income for a consolidated federal Form 1120 ... including elimination of intercompany transactions." Expect a simulation that hands you each member's results and a list of intercompany transactions and asks for consolidated taxable income.

The chapter builds on [Consolidated Returns](./consolidated-returns.md), which covers who may file, the [order of the computation](./consolidated-returns.md#the-order-of-the-computation), the items the group computes on its combined totals (§1231 and capital netting, the charitable floor and cap, the DRD, and the NOL deduction), and consolidated NOLs. It starts with the matching rule and applies it to inventory, land, depreciable property, services, and dividends and other distributions between members, then turns to the acceleration rule for when the matching rule can no longer work. A worked case then follows Bear Co. and its two subsidiaries through 2026 and 2027, from each member's separate results to consolidated taxable income and tax. The chapter ends with the parent's basis in its subsidiaries' stock, which moves with each subsidiary's income, losses, and distributions, and closes with a summary, common traps, and practice questions.

---

## Intercompany Transactions {/* #intercompany-transactions */}

### The Matching Rule {/* #the-matching-rule */}

<Picture name="hourglass" />

An **intercompany transaction** is any transaction between two members of the group. The regulations call the member that sells or performs **S** and the member that buys or pays **B**. S's income, gain, deduction, or loss from the transaction is its **intercompany item**; B's later income, deduction, gain, or loss from what it bought is its **corresponding item**.

The guiding idea is that S and B are treated as **divisions of a single corporation**. A transfer between two divisions of one company changes nothing for tax, and the group's income over time should come out the same. The **matching rule** achieves that by changing the timing of S's item:

> Each year, S takes into account enough of its intercompany item to make up the difference between B's corresponding item and the **recomputed corresponding item**, the amount B would have reported if S and B were divisions of one corporation (so that B had S's basis).

S's gain is not erased. It waits until B does something with the asset that would have produced income for a single corporation: resells it outside the group, depreciates it, or uses it up. Holding periods of S and B are added together, and the character of the items is also set on a single-corporation basis. If S is a dealer in the property, for example, B's later gain may be ordinary even though B held the property as an investment.

<MultipleChoice id="MCQ-TCP-00295">

Cub Supply Inc. has held investment land with a basis of \$150,000 since 2019. On November 1, 2026, it sells the land for \$250,000 to Kodiak Realty Inc., a member of the same consolidated group, which sells it to an unrelated buyer for \$230,000 on March 1, 2027. Neither member is a dealer in land. What amount and character of net gain or loss on the land does the group report in 2027?

- \$20,000 of long-term capital loss
  > This is only Kodiak Realty's own loss. When the land leaves the group, Cub Supply also takes its \$100,000 deferred gain into account.
- [o] \$80,000 of long-term capital gain
  > Cub Supply's \$100,000 gain and Kodiak Realty's \$20,000 loss net to \$80,000, long-term because the two members' holding periods are added together.
- \$80,000 of short-term capital gain
  > This uses Kodiak Realty's own four-month holding period. The holding periods of S and B are aggregated, so the land has been held since 2019.
- \$100,000 of long-term capital gain
  > This takes Cub Supply's deferred gain into account but leaves out Kodiak Realty's \$20,000 loss on its sale to the outsider.

Cub Supply's \$100,000 intercompany gain was deferred in 2026. In 2027, Kodiak Realty sells the land outside the group at a \$20,000 loss (\$230,000 - \$250,000), and Cub Supply takes its whole gain into account. The group's net \$80,000 equals what a single corporation would have had, \$230,000 - \$150,000. Character is set as if the members were divisions of one corporation: the holding periods are aggregated, so both items are long-term.

```drawing
id: FIG-TCP-00428
# The group's gain runs from $150,000 to the outside price
text: Bars to compare. Cub Supply sells for $250,000: $150,000 (basis) and $100,000 (its gain, which waits). Kodiak Realty sells for $230,000: $150,000 (basis), $80,000 (the group's net gain) and $20,000 (its loss).
stack max=250000 Cub Supply sells for $250,000
- gray 150000 $150,000 ;; Basis
- dark 100000 $100,000 ;; Its gain, which waits
stack max=250000 Kodiak Realty sells for $230,000
- gray 150000 $150,000 ;; Basis
- green 80000 $80,000 ;; The group's net gain
- (hatch) 20000 $20,000 ;; Its loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00296">

On March 1, 2026, Kodiak Realty Inc. sells investment land with a basis of \$100,000 to Bear Co., a member of the same consolidated group, for \$160,000. On June 1, 2027, Bear Co. sells the land to an unrelated buyer for \$190,000. Both members hold the land as an investment, and neither is a dealer in land. What gain does Bear Co. itself report on its 2027 sale?

- \$0
  > This treats Bear Co.'s gain as deferred too. Bear Co. sold to an outsider, so it reports its own gain now, and Kodiak Realty's deferred gain comes in at the same time.
- [o] \$30,000
  > Bear Co.'s basis is its \$160,000 cost, so its gain is \$190,000 - \$160,000. Kodiak Realty separately takes its \$60,000 gain into account.
- \$60,000
  > This is Kodiak Realty's deferred gain, which Kodiak Realty takes into account in 2027. Bear Co.'s own gain is measured from its \$160,000 cost.
- \$90,000
  > This gives Bear Co. Kodiak Realty's \$100,000 basis, as consolidated financial statements would. The tax rules leave Bear Co. with its cost basis and defer Kodiak Realty's gain instead.

The matching rule changes when S reports its gain; it does not change B's basis. Bear Co.'s basis is the \$160,000 it paid, so its corresponding item is a \$30,000 gain. Had the two been divisions of one corporation, Bear Co. would have had Kodiak Realty's \$100,000 basis and a \$90,000 gain, the recomputed corresponding item. Kodiak Realty takes the \$60,000 difference into account in 2027, so the group reports \$90,000 in all, the same as \$190,000 - \$100,000 for a single corporation.

```drawing
id: FIG-TCP-00429
# Bear Co. reports only the gain over its own cost
text: A bar. The outside price: $190,000: $100,000 (Kodiak Realty's basis), $60,000 (Kodiak Realty's gain) and $30,000 (Bear Co.'s).
stack max=190000 The outside price: $190,000
- gray 100000 $100,000 ;; Kodiak Realty's basis
- dark 60000 $60,000 ;; Kodiak Realty's gain
- green 30000 $30,000 ;; Bear Co.'s
```

</MultipleChoice>

### Inventory {/* #inventory */}

<Picture name="warehouse" />

When one member sells inventory to another, S's profit is deferred until B sells the goods to an outsider. B's cost of goods sold reflects the price it paid S, so the group is taxed on the right total once both members' items are counted.

> **Example:** In 2026, Panda Industries sells goods that cost \$150,000 to its subsidiary Panda Retail for \$200,000, a \$50,000 intercompany profit. By year-end, Panda Retail has resold 60% of the goods to customers. Panda Industries takes **\$30,000** (60% × \$50,000) of its profit into account in 2026 and defers the **\$20,000** on goods still in Panda Retail's inventory. When Panda Retail sells the rest in 2027, Panda Industries takes the remaining \$20,000 into account.

```drawing
id: FIG-TCP-00058
# The profit is taxed as the goods leave the group
text: The goods that Panda Industries sold to its subsidiary Panda Retail, drawn as ten boxes, with a profit of $50,000. By the end of 2026, Panda Retail has resold six of the ten, so $30,000 of the profit is taxed in 2026. The other four are still in its inventory, and their $20,000 waits until they are sold.
svg h=240
<many picture="box" count="6" across="6" x="0" y="0" size="120" step="150" green="6" />
<many picture="box" count="4" across="4" x="1090" y="0" size="120" step="150" />
<text x="0" y="172" font-weight="500">$30,000</text><text class="ax" x="0" y="218">Resold, so taxed in 2026</text>
<text x="1090" y="172" font-weight="500">$20,000</text><text class="ax" x="1090" y="218">Unsold, so it waits</text>
[phone]
svg h=430 w=760
<many picture="box" count="6" across="6" x="0" y="0" size="100" step="122" green="6" />
<text x="0" y="146" font-weight="500">$30,000</text><text class="ax" x="0" y="188">Resold, so taxed in 2026</text>
<many picture="box" count="4" across="4" x="0" y="230" size="100" step="122" />
<text x="0" y="376" font-weight="500">$20,000</text><text class="ax" x="0" y="418">Unsold, so it waits</text>
```

<MultipleChoice id="MCQ-TCP-00297">

In 2026, Grizzly Inc. sells goods that cost \$180,000 to its wholly owned subsidiary Sun Bear Sporting Inc. for \$300,000. By year end, Sun Bear Sporting has resold 70% of the goods to customers. Computed as if each filed alone, Grizzly's taxable income is \$600,000, including the full profit on the sale, and Sun Bear Sporting's is \$100,000. There are no other intercompany transactions and no consolidated items. What is the group's 2026 consolidated taxable income?

- \$580,000
  > This eliminates the whole \$120,000 profit. The profit on the 70% of the goods resold to customers is earned by the group in 2026.
- \$610,000
  > This defers 30% of the \$300,000 sale price, \$90,000. Only the profit on the goods still held is deferred, 30% of \$120,000.
- \$616,000
  > This defers the profit on the 70% that was resold, \$84,000. Profit is deferred only on goods still in Sun Bear Sporting's inventory.
- [o] \$664,000
  > The members' income totals \$700,000, and the profit on the 30% of goods still in Sun Bear Sporting's inventory, 30% × \$120,000 = \$36,000, is deferred.

Grizzly's intercompany profit is \$300,000 - \$180,000 = \$120,000. By year end the group has sold 70% of the goods to outsiders, so \$84,000 of the profit stays in 2026 income; the \$36,000 on goods still in Sun Bear Sporting's inventory is deferred until it sells them. CTI is \$600,000 + \$100,000 - \$36,000 = \$664,000.

```drawing
id: FIG-TCP-00430
# Only the profit on unsold goods leaves 2026 income
text: A bar. Grizzly's profit: $120,000: $84,000 (70% resold: stays in income) and $36,000 (30% unsold: waits).
stack max=120000 Grizzly's profit: $120,000
- gray 84000 $84,000 ;; 70% resold: stays in income
- green 36000 $36,000 ;; 30% unsold: waits
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00298">

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file a consolidated return for 2026. During 2026, Bear Co. sells goods that cost it \$240,000 to Cub Supply for \$300,000. By year end, Cub Supply has resold 75% of the goods to customers for \$315,000 and holds the rest in inventory. What total gross profit on these goods do the two members report for 2026?

- \$45,000
  > This is only Bear Co.'s share, the profit on the goods Cub Supply resold. Cub Supply also reports its own gross profit on its sales to customers.
- \$90,000
  > This is only Cub Supply's gross profit. Bear Co. also takes into account its profit on the 75% of the goods that have left the group.
- [o] \$135,000
  > Cub Supply reports \$315,000 - \$225,000 = \$90,000, and Bear Co. takes into account 75% of its \$60,000 profit, \$45,000.
- \$150,000
  > This adds all of Bear Co.'s \$60,000 profit to Cub Supply's \$90,000. The profit on the 25% of the goods still in Cub Supply's inventory is deferred.

Cub Supply's cost of goods sold is what it paid Bear Co. for the goods it resold, 75% × \$300,000 = \$225,000, so its gross profit is \$90,000. Bear Co.'s intercompany profit is \$60,000, and it takes into account the 75% that matches the goods Cub Supply sold to customers, \$45,000, deferring the other \$15,000. Together the members report \$135,000, exactly what a single corporation would have earned: \$315,000 of sales less its own \$180,000 cost of the goods sold (75% × \$240,000).

```drawing
id: FIG-TCP-00431
# Together, they earn what one corporation would
text: A bar. Sales to customers: $315,000: $180,000 (what the goods cost Bear Co.), $45,000 (Bear Co.) and $90,000 (Cub Supply).
stack max=315000 Sales to customers: $315,000
- gray 180000 $180,000 ;; What the goods cost Bear Co.
- dark 45000 $45,000 ;; Bear Co.
- green 90000 $90,000 ;; Cub Supply
```

</MultipleChoice>

### Land and Other Property Held by the Group {/* #land-and-other-property-held-by-the-group */}

For land and other property that is not depreciated, S's entire gain is deferred until B sells the property outside the group. When it does, S takes its gain into account and B reports its own gain or loss, and the two together equal what a single corporation would have reported.

> **Example:** In 2026, Panda Retail sells investment land with a basis of \$70,000 to Panda Industries for \$100,000. Panda Retail's \$30,000 gain is deferred, and nothing is reported in 2026. In 2027, Panda Industries sells the land to an outsider for \$110,000:
>
> | | Panda Retail (S) | Panda Industries (B) | Group |
> |---|---:|---:|---:|
> | 2026 | \$0 | \$0 | \$0 |
> | 2027 | \$30,000 | \$10,000 | \$40,000 |
>
> The group's \$40,000 gain equals \$110,000 - \$70,000, the gain a single corporation would have had. If Panda Industries had sold the land for only \$90,000, it would report a \$10,000 loss, and Panda Retail would still take its full \$30,000 gain into account in 2027, for a group gain of \$20,000 (\$90,000 - \$70,000).

```drawing
id: FIG-TCP-00059
# Both gains count once the land leaves the group
text: The land's way out of the group. Panda Retail's basis is $70,000. It sells it to Panda Industries for $100,000 in 2026, and that gain of $30,000 waits. Panda Industries sells it to an outsider for $110,000 in 2027. Its own gain is $10,000, and Panda Retail's $30,000 is now taxed too, so the group reports $40,000.
svg h=424
<text class="ax" x="545" y="138" text-anchor="middle">$30,000 gain waits</text><text class="ax" x="1135" y="138" text-anchor="middle">$10,000 gain</text>
<picture name="shop" x="250" y="160" width="160" height="160" /><picture name="factory" x="840" y="160" width="160" height="160" /><picture name="brown-portrait" x="1430" y="160" width="160" height="160" />
<trail y="220" stops="250, 840, 1430" />
<text x="250" y="308" text-anchor="middle"><tspan x="250" font-weight="500">Panda Retail</tspan><tspan class="ax" x="250" dy="46">Basis of $70,000</tspan></text>
<text x="840" y="308" text-anchor="middle"><tspan x="840" font-weight="500">Panda Industries</tspan><tspan class="ax" x="840" dy="46">Pays $100,000 in 2026</tspan></text>
<text x="1430" y="308" text-anchor="middle"><tspan x="1430" font-weight="500">An outsider</tspan><tspan class="ax" x="1430" dy="46">Pays $110,000 in 2027</tspan><tspan x="1430" dy="46" fill="var(--green-text)">$40,000 is taxed</tspan></text>
[phone]
cards h=190
- ![shop] Panda Retail ;; Basis of $70,000
- ![factory] Panda Industries ;; Pays $100,000 in 2026, and the $30,000 gain waits
- ![brown-portrait] An outsider ;; Pays $110,000 in 2027, and __$40,000 is taxed__
```

An intercompany **loss** works the same way: it is deferred until B sells outside the group, then taken into account. It is not disallowed, as a loss on a sale to a related party outside a consolidated group can be (see [Related Party Transactions](../property-transactions/related-party-transactions.md#loss-disallowance-irc-267a1)).

<MultipleChoice id="MCQ-TCP-00299">

In 2026, Kodiak Realty Inc. sells investment land with a basis of \$200,000 to Cub Supply Inc., a member of the same consolidated group, for \$160,000. In 2027, Cub Supply sells the land to an unrelated buyer for \$175,000. Both members hold the land as an investment. What net gain or loss on the land does the group report for 2026 and 2027, respectively?

- [o] \$0; \$25,000 loss
  > Kodiak Realty's \$40,000 loss is deferred in 2026. In 2027, it is taken into account along with Cub Supply's \$15,000 gain, a net loss of \$25,000.
- \$0; \$15,000 gain
  > This treats Kodiak Realty's loss as permanently disallowed, as under the related party rule. Within a consolidated group, an intercompany loss is deferred, not disallowed.
- \$0; \$40,000 loss
  > This takes Kodiak Realty's deferred loss into account but leaves out Cub Supply's own \$15,000 gain on the sale to the outsider.
- \$40,000 loss; \$15,000 gain
  > This deducts Kodiak Realty's loss when it sells to Cub Supply. An intercompany loss waits until the land leaves the group.

Kodiak Realty's \$40,000 loss on the sale to Cub Supply is an intercompany item, deferred while the land stays in the group. When Cub Supply sells to an outsider in 2027, it reports a \$15,000 gain (\$175,000 - \$160,000), and Kodiak Realty takes its \$40,000 loss into account. The group's net \$25,000 loss equals a single corporation's result, \$175,000 - \$200,000.

```drawing
id: FIG-TCP-00432
# The loss counts only when the land leaves the group
text: A table. Kodiak Realty's loss, 2026: $0; 2027: ($40,000). Cub Supply's gain, 2026: 0; 2027: 15,000. The group, 2026: $0; 2027: ($25,000).
table | 2026 | 2027
- Kodiak Realty's loss | $0 | ($40,000)
- Cub Supply's gain | 0 | 15,000
- (total) The group | $0 | ($25,000)
```

</MultipleChoice>

### Depreciable Property {/* #depreciable-property */}

<Picture name="factory-machine" />

When B buys depreciable property from S, B depreciates its higher cost. S's gain is taken into account each year in an amount equal to B's extra depreciation, so the two offset and the group's net deduction is the depreciation a single corporation would have had. The gain taken in this way is ordinary income, because it offsets ordinary depreciation.

> **Example:** Panda Industries bought equipment for \$100,000 on January 1, 2024, and depreciates it straight-line over 10 years. (To keep the numbers round, the example ignores bonus depreciation and conventions, as the regulation's own example does.) On January 1, 2026, with an adjusted basis of \$80,000, it sells the equipment to Panda Retail for \$130,000, a **\$50,000** intercompany gain.
>
> Panda Retail continues Panda Industries' depreciation on the first \$80,000 of its basis, \$10,000 a year, and depreciates the \$50,000 of extra basis as new 10-year property, \$5,000 a year, for a total of \$15,000. Each year, Panda Industries takes **\$5,000** of its gain into account as ordinary income. The group's net deduction stays at \$10,000, as if the sale had not happened.
>
> If Panda Retail sells the equipment to an outsider on January 1, 2028 for \$110,000, its basis is \$100,000 (\$130,000 - 2 × \$15,000), so it reports a \$10,000 gain, and Panda Industries takes the remaining **\$40,000** (\$50,000 - 2 × \$5,000) into account. The group's total gain is \$50,000, which equals \$110,000 minus the \$60,000 basis a single corporation would have had after four years of \$10,000 depreciation.

```drawing
id: FIG-TCP-00060
# The gain waits for the equipment to be used or sold
text: When Panda Industries is taxed on its $50,000 gain from the equipment. In 2026 and in 2027, it takes in $5,000, which matches Panda Retail's extra depreciation. In 2028, when Panda Retail sells the equipment to an outsider, the last $40,000 comes in.
columns h=340 $
- 2026 // Extra depreciation | 5000
- 2027 // Extra depreciation | 5000
- green 2028 // Sold to an outsider | 40000
[phone]
columns h=340 $
- 2026 | 5000
- 2027 | 5000
- green 2028 sale | 40000
```

<MultipleChoice id="MCQ-TCP-00300">

On January 1, 2026, Bear Co. sells equipment with an adjusted basis of \$60,000 to its wholly owned subsidiary Cub Supply Inc. for \$92,000. The two file a consolidated return. Cub Supply continues Bear Co.'s \$10,000 of annual depreciation and depreciates the \$32,000 excess in its basis straight-line over 8 years. On January 1, 2028, it sells the equipment to an unrelated buyer for \$70,000. Ignore conventions and bonus depreciation. What total gain does the group report in 2028?

- \$6,000
  > This is only Cub Supply's gain on the sale. Bear Co. also takes the rest of its deferred gain into account when the equipment leaves the group.
- \$24,000
  > This is only Bear Co.'s remaining deferred gain. Cub Supply also reports its own \$6,000 gain on the sale.
- [o] \$30,000
  > Cub Supply's gain is \$70,000 - \$64,000 = \$6,000, and Bear Co. takes into account the \$24,000 of its gain still deferred after matching Cub Supply's extra depreciation in 2026 and 2027.
- \$38,000
  > This adds Bear Co.'s whole \$32,000 gain to Cub Supply's \$6,000. Bear Co. already took \$4,000 into account in each of 2026 and 2027, matching Cub Supply's extra depreciation.

Cub Supply's depreciation is \$10,000 + \$32,000 ÷ 8 = \$14,000 a year, so its basis on January 1, 2028, is \$92,000 - \$28,000 = \$64,000, and it reports a \$6,000 gain. Bear Co. took \$4,000 of its \$32,000 gain into account in each of 2026 and 2027 to offset Cub Supply's extra depreciation, and it takes the remaining \$24,000 into account in 2028. The group's \$30,000 equals the gain a single corporation would have had: \$70,000 less a \$40,000 basis after two more years of \$10,000 depreciation.

```drawing
id: FIG-TCP-00433
# The group's gain is the one a single corporation would have
text: A table. Basis at the start of 2026, Cub Supply: $92,000; One corporation: $60,000. Two years of depreciation, Cub Supply: (28,000); One corporation: (20,000). Basis when sold, Cub Supply: 64,000; One corporation: 40,000. Gain at $70,000, Cub Supply: $6,000; One corporation: $30,000. Bear Co.'s last $24,000 of gain makes up the difference.
table | Cub Supply | One corporation
- Basis at the start of 2026 | $92,000 | $60,000
- Two years of depreciation | (28,000) | (20,000)
- Basis when sold | 64,000 | 40,000
- (total) Gain at $70,000 | $6,000 | $30,000
small Bear Co.'s last $24,000 of gain makes up the difference.
[phone]
table | Cub Supply | As one
- Start of 2026 | $92,000 | $60,000
- Depreciation | (28,000) | (20,000)
- Basis, sold | 64,000 | 40,000
- (total) Gain | $6,000 | $30,000
small Bear Co.'s last $24,000 of gain makes up the difference.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00301">

On January 1, 2026, Panda Industries sells equipment with an adjusted basis of \$40,000 for \$70,000 to Panda Retail, a member of the same consolidated group. Panda Retail continues Panda Industries' \$10,000 of annual depreciation and depreciates the \$30,000 excess in its basis straight-line over 5 years. Ignore conventions and bonus depreciation. What amount of its intercompany gain does Panda Industries take into account in 2026, and what is its character?

- [o] \$6,000 of ordinary income
  > Panda Retail's depreciation exceeds what a single corporation would have deducted by \$30,000 ÷ 5 = \$6,000, and the gain that offsets it is ordinary.
- \$6,000 of Section 1231 gain
  > The amount is right, but the gain taken into account to match Panda Retail's extra depreciation offsets an ordinary deduction, so it is ordinary income.
- \$16,000 of ordinary income
  > This matches all of Panda Retail's \$16,000 of depreciation. Only the \$6,000 of extra depreciation from the higher basis is matched; the other \$10,000 is what a single corporation would have deducted anyway.
- \$30,000 of ordinary income
  > This takes the whole gain into account in the year of the sale. A gain on depreciable property sold within the group is deferred and taken into account as the buyer depreciates.

Panda Industries' intercompany gain is \$70,000 - \$40,000 = \$30,000. Panda Retail deducts \$16,000 a year: \$10,000 continuing Panda Industries' depreciation and \$6,000 on the \$30,000 of extra basis. A single corporation would have deducted only \$10,000, so Panda Industries takes \$6,000 of its gain into account each year, as ordinary income, and the group's net deduction stays at \$10,000. The other \$24,000 waits for later years' depreciation, a sale outside the group, or an event that accelerates it.

```drawing
id: FIG-TCP-00434
# Extra depreciation brings in the same amount of gain
text: Bars to compare. Panda Retail deducts $16,000 in 2026: $10,000 (as before the sale) and $6,000 (extra). Panda Industries takes in: $6,000 (ordinary income).
stack max=16000 Panda Retail deducts $16,000 in 2026
- gray 10000 $10,000 ;; As before the sale
- green 6000 $6,000 ;; Extra
stack max=16000 Panda Industries takes in
- green 6000 $6,000 ;; Ordinary income
```

</MultipleChoice>

### Services, Rent, and Interest {/* #services-rent-and-interest */}

When one member performs services for another, rents it property, or lends it money, S's income and B's deduction usually fall in the same year and cancel out in CTI. Nothing needs to be adjusted, but both sides must stay in: removing only the income, or only the deduction, is a common error. If B capitalizes the cost instead of deducting it (for example, fees for work on a building B is constructing), S's income is deferred and taken into account as B depreciates the building. S's intercompany item includes its own costs of doing the work, so what is deferred is S's net profit: its fee less the salaries and other expenses it deducted for the job.

<MultipleChoice id="MCQ-TCP-00302">

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. file a consolidated return for 2026. Their separate taxable incomes total \$1,000,000. Bear Co. charged Kodiak Realty an \$80,000 construction management fee, which Kodiak Realty capitalized into an unfinished building, and deducted \$50,000 of salaries and other costs of the work. Cub Supply paid and deducted \$30,000 of rent to Bear Co. There are no other intercompany transactions or consolidated items. What is the group's 2026 CTI?

- \$920,000
  > This defers the whole \$80,000 fee. S's related costs are part of its intercompany item, so only the \$30,000 net profit is deferred.
- \$940,000
  > This defers the \$30,000 profit on the fee but also removes Bear Co.'s rent income. The rent is income to Bear Co. and a deduction to Cub Supply in the same year, so it needs no adjustment.
- [o] \$970,000
  > Bear Co.'s \$30,000 net profit on the fee (\$80,000 - \$50,000) is deferred because Kodiak Realty capitalized the fee. The rent offsets by itself.
- \$1,000,000
  > This makes no adjustment for the fee. Kodiak Realty has not deducted it, so Bear Co.'s profit is deferred until Kodiak Realty depreciates the building.

Intercompany fees that the paying member deducts in the same year cancel out, as the rent does here. When the payer capitalizes the fee, there is nothing to match yet, so S's net intercompany income, the \$80,000 fee less its \$50,000 of related costs, is deferred. CTI is \$1,000,000 - \$30,000 = \$970,000. Bear Co. will take the \$30,000 into account as Kodiak Realty depreciates the building after placing it in service.

```drawing
id: FIG-TCP-00435
# The rent cancels out, but the building fee cannot yet
text: A table. $30,000 of rent, The payer: Deducts it now; In 2026 CTI: Cancels out. $80,000 building fee, The payer: Capitalizes it; In 2026 CTI: $30,000 profit waits.
table Paid to Bear Co. | The payer | In 2026 CTI
- $30,000 of rent | Deducts it now | Cancels out
- $80,000 building fee | Capitalizes it | __$30,000 profit waits__
[phone]
table Paid | Payer | 2026
- Rent | Deducts it | Cancels out
- Building fee | Capitalizes | __$30,000 waits__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00303">

In 2026, Bear Co. installs a machine for Cub Supply Inc., a wholly owned member of its consolidated group. Bear Co. charges a \$50,000 fee and deducts \$30,000 of salaries and other costs of the work. Cub Supply capitalizes the fee, places the machine in service on January 1, 2027, and depreciates it straight-line over 5 years. Ignore conventions and bonus depreciation. What amount of Bear Co.'s deferred income from the fee is taken into account in 2027?

- \$0
  > This keeps the profit deferred until Cub Supply sells the machine, as for land. Because the fee is part of a depreciable asset, Bear Co. takes its profit into account as Cub Supply depreciates it.
- [o] \$4,000
  > Bear Co.'s deferred net profit of \$20,000 (\$50,000 - \$30,000) is taken into account over the machine's 5-year life, \$4,000 a year.
- \$10,000
  > This matches Cub Supply's depreciation on the whole \$50,000 fee. Bear Co.'s costs were part of its intercompany item, so only its \$20,000 net profit was deferred.
- \$20,000
  > This takes the whole deferred profit into account when the machine is placed in service. It comes in only as Cub Supply depreciates the machine.

Bear Co.'s intercompany item is its \$50,000 fee less the \$30,000 it spent on the job. Because Cub Supply capitalized the fee, the \$20,000 net profit was deferred in 2026. Once the machine is in service, Cub Supply deducts \$10,000 a year of depreciation on the fee, and Bear Co. takes \$20,000 ÷ 5 = \$4,000 of its profit into account each year from 2027 through 2031. The group's net deduction, \$6,000 a year, is depreciation on the \$30,000 that a single corporation would have spent.

```drawing
id: FIG-TCP-00436
# The profit comes in over the machine's five years
text: A bar. Bear Co.'s net profit of $20,000: $4,000 (2027), $4,000 (2028), $4,000 (2029), $4,000 (2030) and $4,000 (2031).
stack max=20000 Bear Co.'s net profit of $20,000
- green 4000 $4,000 ;; 2027
- gray 4000 $4,000 ;; 2028
- gray 4000 $4,000 ;; 2029
- gray 4000 $4,000 ;; 2030
- gray 4000 $4,000 ;; 2031
```

</MultipleChoice>

### Intercompany Dividends {/* #intercompany-dividends */}

<Picture name="check" />

A dividend from one member to another is **excluded** from the receiving member's gross income. No DRD is claimed on it, and it does not count in the DRD limit. Instead, the parent reduces its basis in the paying subsidiary's stock (see [Basis in Subsidiary Stock](#basis-in-subsidiary-stock)). Dividends from corporations **outside** the group, even ones the parent owns 79% of, are included in income and get the regular DRD.

<MultipleChoice id="MCQ-TCP-00304">

The Bear Co. group's 2026 consolidated return includes three dividends received by Bear Co.: \$100,000 from Cub Supply Inc., a member of the group; \$50,000 from Polar Inc., a domestic corporation in which Bear Co. owns 79% of the vote and value; and \$20,000 from Panda Industries, a domestic corporation in which Bear Co. owns 10%. The group's CTI before the DRD is \$2,000,000. What is the group's dividends-received deduction?

- [o] \$42,500
  > The Cub Supply dividend is excluded, with no DRD. Polar's dividend gets the 65% DRD (\$32,500) and Panda's the 50% DRD (\$10,000).
- \$45,500
  > This gives Panda's dividend the 65% DRD. A payer owned less than 20% gets the 50% DRD.
- \$60,000
  > This gives Polar's dividend a 100% DRD as if Polar were a member. At 79%, Polar is outside the group, so the regular 65% DRD applies.
- \$142,500
  > This also claims a 100% DRD on Cub Supply's dividend. A dividend between members is excluded from income, so there is no DRD to claim.

Dividends between members of the group are excluded from income, so Cub Supply's \$100,000 dividend never enters CTI and gets no DRD. Polar and Panda are outside the group (79% falls short of 80%), so their dividends are included and get the regular DRD: 65% × \$50,000 = \$32,500 for Polar, owned 20% or more, and 50% × \$20,000 = \$10,000 for Panda, owned less than 20%. The DRD is \$42,500. The taxable income limit, measured on the group's \$2,000,000 of CTI before the DRD, is far above that, so it does not reduce the deduction.

```drawing
id: FIG-TCP-00437
# A member's dividend needs no deduction
text: A table. Cub Supply, $100,000, Bear Co. owns: A member; Deduction: Not in income. Polar, $50,000, Bear Co. owns: 79%; Deduction: 65%: $32,500. Panda, $20,000, Bear Co. owns: 10%; Deduction: 50%: $10,000. The group, Deduction: $42,500.
table Dividend from | Bear Co. owns | Deduction
- Cub Supply, $100,000 | A member | __Not in income__
- Polar, $50,000 | 79% | 65%: $32,500
- Panda, $20,000 | 10% | 50%: $10,000
- (total) The group | | $42,500
[phone]
table Dividend | Stake | Deduction
- Cub Supply | A member | __None__
- Polar | 79% | $32,500
- Panda | 10% | 10,000
- (total) Group | | $42,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00305">

Bear Co.'s basis in the stock of Cub Supply Inc., a wholly owned member of its consolidated group, is \$50,000 at the start of 2026. In 2026, Cub Supply has no items of income or loss and pays Bear Co. a \$90,000 cash dividend out of earnings accumulated as a member. What amount of the dividend is included in CTI, and what is Bear Co.'s basis in the stock at year-end, respectively?

- [o] \$0; (\$40,000)
  > The dividend is excluded, and it reduces Bear Co.'s basis by \$90,000, to \$40,000 below zero, an excess loss account.
- \$0; \$0
  > This stops the basis reduction at zero. In a consolidated group, basis can go below zero; the negative amount is an excess loss account.
- \$0; \$50,000
  > This excludes the dividend but leaves Bear Co.'s basis unchanged. An intercompany dividend reduces the parent's basis in the paying member's stock.
- \$90,000; \$50,000
  > This treats the dividend like one from a corporation outside the group. A dividend between members is excluded from income, and no DRD is needed.

A dividend from one member to another is excluded from the recipient's income, so none of the \$90,000 enters CTI. Instead, Bear Co. reduces its basis in the Cub Supply stock by the amount distributed. The \$90,000 reduction exceeds the \$50,000 basis by \$40,000, leaving an excess loss account of \$40,000. Nothing is taxed now, but if Bear Co. sells the Cub Supply stock or Cub Supply leaves the group, the excess loss account is taken into income.

```drawing
id: FIG-TCP-00438
# No tax now, but basis goes $40,000 below zero
text: Bars to compare. Basis in the Cub Supply stock: $50,000. Dividend: $90,000: $50,000 (uses up the basis) and $40,000 (excess loss account).
stack max=90000 Basis in the Cub Supply stock
- gray 50000 $50,000
stack max=90000 Dividend: $90,000
- gray 50000 $50,000 ;; Uses up the basis
- green 40000 $40,000 ;; Excess loss account
```

</MultipleChoice>

#### Distributions of Property Between Members {/* #distributions-of-property-between-members */}

A member sometimes pays its dividend in property rather than cash. A corporation that distributes appreciated property to an outside shareholder recognizes gain as if it had sold the property at its fair market value (§311(b)), but it cannot deduct a loss on property worth less than its basis (§311(a)). When the shareholder is another member, the distribution is an intercompany transaction, and the regulations change both rules. The distributing member's gain is an intercompany item: it is deferred and later taken into account under the matching and acceleration rules, just like a gain on an intercompany sale. A loss is treated the same way. Section 311(a) does not disallow it, so it is deferred rather than lost.

The receiving member is treated as it would be for a cash dividend. It excludes the distribution from income and reduces its basis in the distributing member's stock by the property's value. The receiving member takes the property at its **fair market value** (§301(d)), so the group's built-in gain or loss is split between the distributing member's deferred item and whatever the receiving member later realizes.

> **Example:** In 2026, Kodiak Realty distributes land with a basis of \$70,000 and a value of \$100,000 to Bear Co. Kodiak Realty's \$30,000 gain is deferred, Bear Co. excludes the \$100,000 and takes the land at a \$100,000 basis, and Bear Co.'s basis in its Kodiak Realty stock falls by \$100,000. In 2028, Bear Co. sells the land to an outsider for \$120,000. Bear Co. reports its own \$20,000 gain, and the matching rule takes Kodiak Realty's \$30,000 into account the same year. The group's total of \$50,000 is the gain a single corporation would have had: \$120,000 - \$70,000.

<MultipleChoice id="MCQ-TCP-00306">

In 2026, Cub Supply Inc. distributes land with a basis of \$40,000 and a fair market value of \$90,000 as a dividend to Bear Co., the common parent of their consolidated group, which still holds it at year-end. Not counting the distribution, the members' taxable incomes total \$500,000, with no other intercompany transactions or consolidated items. What is the group's 2026 CTI, and what is Bear Co.'s basis in the land, respectively?

- \$500,000; \$40,000
  > This gives Bear Co. Cub Supply's \$40,000 basis, as if the deferred gain were kept in the land's basis. The receiving member takes distributed property at its fair market value.
- [o] \$500,000; \$90,000
  > The dividend is excluded and Cub Supply's \$50,000 gain is deferred, so CTI is unchanged, and Bear Co. takes the land at its \$90,000 value.
- \$550,000; \$90,000
  > This recognizes Cub Supply's \$50,000 gain now, as §311(b) would for a distribution to an outside shareholder. Between members, the gain is an intercompany item and is deferred.
- \$590,000; \$90,000
  > This includes the \$90,000 dividend in income. A distribution from one member to another is excluded, with a matching reduction in Bear Co.'s basis in the Cub Supply stock.

Cub Supply's \$50,000 gain on distributing the land (\$90,000 - \$40,000) is an intercompany item, deferred because the land is still in the group. Bear Co. excludes the \$90,000 dividend and reduces its basis in the Cub Supply stock by \$90,000. CTI stays at \$500,000. Bear Co.'s basis in the land is its \$90,000 fair market value, and Cub Supply's gain will be taken into account when Bear Co. sells the land outside the group or the acceleration rule applies.

```drawing
id: FIG-TCP-00439
# Bear Co. takes the land at its value, and the gain waits
text: Bars to compare. Cub Supply gives up land worth $90,000: $40,000 (its basis) and $50,000 (gain: not in 2026 CTI). Bear Co.'s basis in the land: $90,000.
stack max=90000 Cub Supply gives up land worth $90,000
- gray 40000 $40,000 ;; Its basis
- (hatch) 50000 $50,000 ;; Gain: not in 2026 CTI
stack max=90000 Bear Co.'s basis in the land
- green 90000 $90,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00307">

In 2026, Kodiak Realty Inc. distributes investment land with a basis of \$150,000 and a fair market value of \$110,000 to Bear Co., the common parent of their consolidated group, as a dividend. In 2027, Bear Co. sells the land to an unrelated buyer for \$100,000. Both members held the land as an investment. What is Bear Co.'s own loss on the 2027 sale, and what amount of loss does Kodiak Realty take into account in 2027, respectively?

- \$10,000; \$0
  > This applies §311(a), which bars a loss on a distribution to an outside shareholder. Between members, §311(a) does not apply, and the loss is deferred instead.
- [o] \$10,000; \$40,000
  > Bear Co.'s basis is the land's \$110,000 value, and Kodiak Realty's \$40,000 deferred loss is taken into account when Bear Co. sells the land outside the group.
- \$50,000; \$0
  > This gives Bear Co. Kodiak Realty's \$150,000 basis and drops Kodiak Realty's loss. Bear Co. takes the land at its fair market value, and Kodiak Realty's loss is deferred, not disallowed.
- \$50,000; \$40,000
  > This gives Bear Co. Kodiak Realty's \$150,000 basis and also takes Kodiak Realty's loss into account, counting the \$40,000 decline twice. Bear Co.'s basis is the land's \$110,000 value.

Kodiak Realty's \$40,000 loss on the distribution (\$110,000 - \$150,000) is an intercompany item: §311(a) does not disallow it, and it is deferred while the land stays in the group. Bear Co. takes the land at its \$110,000 value, so its own loss on the 2027 sale is \$110,000 - \$100,000 = \$10,000. That sale is Bear Co.'s corresponding item, so the matching rule takes Kodiak Realty's \$40,000 into account in 2027. The group's total loss of \$50,000 equals the land's \$150,000 original basis less the \$100,000 price.

```drawing
id: FIG-TCP-00440
# The price falls in two steps, one for each member
text: A running total: Original basis, $150,000; Kodiak Realty's loss, minus $40,000; Bear Co.'s loss, minus $10,000; outside price, $100,000. Bear Co. took the land at its $110,000 value.
bridge h=360 $
- (start) Original // basis | 150000
- Kodiak // Realty's loss | -40000
- Bear Co.'s // loss | -10000
- (total) Outside // price | 100000
small Bear Co. took the land at its $110,000 value.
[phone]
table | Amount
- Original basis | $150,000
- Kodiak Realty's loss | (40,000)
- Bear Co.'s loss | (10,000)
- (total) Outside price | $100,000
small Bear Co. took the land at its $110,000 value.
```

</MultipleChoice>

### The Acceleration Rule {/* #the-acceleration-rule */}

<Picture name="leaving" />

Sometimes the matching rule can no longer work, because S or B is leaving the group, or because the property leaves in a way that will never produce a matching item for B. In that case, the **acceleration rule** takes S's remaining deferred item into account immediately before the event. If Panda Industries sold all of Panda Retail's stock in the depreciation example above at the end of 2027, Panda Industries would take its remaining \$40,000 of deferred gain into account on the group's 2027 return.

```drawing
id: FIG-TCP-00061
# When the buyer leaves, the rest of the gain comes due
text: Panda Industries' $50,000 gain on the equipment, if it sells all of Panda Retail's stock at the end of 2027. The sale of the equipment is on January 1, 2026. It takes in $5,000 in 2026 and $5,000 in 2027. On December 31, 2027, just before Panda Retail leaves the group, the other $40,000 comes in at once.
timeline 0..24 pad=170
- span gray 0..12 2026: $5,000
- span gray 12..24 2027: $5,000
- 0 w=380 January 1, 2026 ;; A $50,000 gain waits
- 24 w=420 December 31, 2027 ;; __$40,000 comes in__
```

<MultipleChoice id="MCQ-TCP-00308">

On January 1, 2026, Kodiak Realty Inc. sells equipment with an adjusted basis of \$90,000 for \$150,000 to Cub Supply Inc., another member of the Bear Co. consolidated group, which depreciates the \$60,000 excess straight-line over 5 years. At the end of 2027, Bear Co. sells all of the stock of Cub Supply, which still holds the equipment, to an unrelated buyer. Ignore conventions and bonus depreciation. What total amount of its intercompany gain does Kodiak Realty take into account in 2027?

- \$12,000
  > This is only the 2027 matching amount, equal to Cub Supply's extra depreciation. When Cub Supply leaves the group, the rest of the deferred gain is accelerated.
- \$36,000
  > This is only the accelerated amount. Kodiak Realty also takes \$12,000 into account in 2027 under the matching rule, for Cub Supply's extra depreciation that year.
- [o] \$48,000
  > \$12,000 matches Cub Supply's 2027 extra depreciation, and the remaining \$36,000 is accelerated immediately before Cub Supply leaves the group.
- \$60,000
  > This is the whole gain. Kodiak Realty already took \$12,000 into account in 2026, matching that year's extra depreciation.

Kodiak Realty's intercompany gain is \$150,000 - \$90,000 = \$60,000. Cub Supply's extra depreciation is \$60,000 ÷ 5 = \$12,000 a year, so Kodiak Realty takes \$12,000 into account in each of 2026 and 2027. When Cub Supply leaves the group at the end of 2027, the matching rule can no longer work, so the remaining \$60,000 - \$24,000 = \$36,000 is taken into account immediately before it leaves. The 2027 total is \$12,000 + \$36,000 = \$48,000.

```drawing
id: FIG-TCP-00441
# The rest of the gain comes in when Cub Supply leaves
text: A bar. Kodiak Realty's gain: $60,000: $12,000 (2026), $12,000 (2027) and $36,000 (end of 2027, as Cub Supply leaves).
stack max=60000 Kodiak Realty's gain: $60,000
- gray 12000 $12,000 ;; 2026
- green 12000 $12,000 ;; 2027
- green 36000 $36,000 ;; End of 2027, as Cub Supply leaves
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00309">

In 2024, Kodiak Realty Inc. sold land at a \$40,000 gain to Bear Co., the common parent of their consolidated group. On December 31, 2026, Bear Co., which still holds the land, sells all of the Kodiak Realty stock to an unrelated buyer. How is Kodiak Realty's deferred gain treated?

- Taken into account on the group's return when Bear Co. later sells the land
  > That is when the matching rule would take the gain into account if both members stayed. Once Kodiak Realty leaves, its gain can no longer be matched with Bear Co.'s later sale, so it is accelerated.
- Taken into account on Kodiak Realty's own return when Bear Co. sells the land
  > Kodiak Realty's separate returns cover only the time after it leaves. The gain is taken into account immediately before it leaves, while it is still a member.
- Never taken into account, because the selling member has left the group
  > Deferral never erases an intercompany gain. When the selling member leaves, the gain is accelerated rather than lost.
- [o] Taken into account on the group's 2026 return, before Kodiak Realty leaves
  > Because the seller is leaving, the matching rule can no longer work, so the acceleration rule takes the gain into account immediately before Kodiak Realty leaves the group.

The acceleration rule applies whenever the matching rule can no longer work, and that includes S leaving the group, not just B. Kodiak Realty takes its \$40,000 gain into account immediately before it leaves, on the group's 2026 return. The gain is part of Kodiak Realty's income in the group, so it also increases Bear Co.'s basis in the Kodiak Realty stock, which reduces Bear Co.'s gain on selling that stock. Bear Co. keeps its cost basis in the land, and when it sells the land, it reports only its own gain or loss.

```drawing
id: FIG-TCP-00442
# The seller's exit brings in its gain at once
text: A timeline. 2024: A $40,000 gain waits. December 31, 2026: Gain taken in, just before the exit. When the land is sold: Only Bear Co.'s own gain.
timeline 0..12
- 0 w=420 2024 ;; A $40,000 gain waits
- 6.5 w=460 __December 31, 2026__ ;; Gain taken in, // just before the exit
- 12 w=460 When the land is sold ;; Only Bear Co.'s own gain
```

</MultipleChoice>

---

## Worked Case: The Bear Co. Group {/* #worked-case-the-bear-co-group */}

### The Facts {/* #the-facts */}

Bear Co., a manufacturer, has owned all of the stock of **Cub Supply Inc.**, a distributor, and **Kodiak Realty Inc.**, which owns and leases commercial buildings, since 2018. The three calendar-year corporations have filed consolidated returns every year since. Bear Co. also owns 25% of **Polar Inc.**, an unrelated domestic corporation.

```mermaid
%% FIG-TCP-00062
flowchart TD
  B["Bear Co.<br/>common parent"] -->|"100%"| C["Cub Supply Inc."]
  B -->|"100%"| K["Kodiak Realty Inc."]
  B -->|"25%"| P["Polar Inc.<br/>not a member"]
```

Each member's 2026 results, computed as if it filed alone, are:

| Item | Bear Co. | Cub Supply | Kodiak Realty |
|---|---:|---:|---:|
| Ordinary income (loss) | \$600,000 | \$150,000 | (\$150,000) |
| Dividend from Cub Supply | \$60,000 | | |
| Dividend from Polar Inc. | \$40,000 | | |
| Capital gain (loss) | (\$20,000) | \$100,000 | |
| §1231 gain (loss) | | (\$20,000) | \$50,000 |
| Charitable contributions | \$30,000 | \$25,000 | \$0 |

<Picture name="books-close" />

The intercompany transactions behind these figures are:

- **Inventory.** Bear Co. sold goods that cost \$200,000 to Cub Supply for \$300,000. Bear Co.'s ordinary income includes the \$100,000 profit. Cub Supply resold 70% of the goods to customers in 2026, so its cost of goods sold includes \$210,000 for them, and 30% are in its ending inventory.
- **Land.** On June 1, 2026, Cub Supply sold investment land it had held since 2019 (basis \$150,000) to Kodiak Realty for \$250,000. Kodiak Realty also holds the land as an investment. Cub Supply's \$100,000 capital gain is that sale.
- **Interest and fees.** Bear Co. received \$30,000 of interest on a loan to Cub Supply and \$24,000 of management fees from Kodiak Realty. Both are in Bear Co.'s ordinary income and deducted by the payers.
- **Dividend.** Cub Supply paid Bear Co. a \$60,000 cash dividend.

The other items involve outsiders. Bear Co. sold stock of an unrelated company at a \$20,000 long-term capital loss. Cub Supply sold old delivery equipment at a \$20,000 loss, and Kodiak Realty sold a storage lot it used in its business at a \$50,000 gain; both are §1231 items, and the group has no net §1231 losses in the prior five years. All contributions were paid in cash to public charities.

### 2026: The Consolidation Worksheet {/* #2026-the-consolidation-worksheet */}

| Step | Amount |
|---|---:|
| Members' ordinary income: \$600,000 + \$150,000 - \$150,000 | \$600,000 |
| Defer Bear Co.'s profit on goods in Cub's inventory: 30% × \$100,000 | (\$30,000) |
| Intercompany interest and fees: income and deductions offset | \$0 |
| **Ordinary income after intercompany adjustments** | **\$570,000** |
| Consolidated net §1231 gain: \$50,000 - \$20,000, treated as long-term capital gain | \$30,000 |
| Bear Co.'s capital loss | (\$20,000) |
| Cub Supply's \$100,000 gain on the land sold to Kodiak: deferred | \$0 |
| **Consolidated capital gain net income** | **\$10,000** |
| Dividend from Polar Inc. (the \$60,000 from Cub Supply is excluded) | \$40,000 |
| **Adjusted CTI** | **\$620,000** |
| Charitable deduction: \$55,000 - \$6,200 floor (1% × \$620,000) | (\$48,800) |
| CTI before the DRD | \$571,200 |
| DRD: 65% × \$40,000 | (\$26,000) |
| **Consolidated taxable income** | **\$545,200** |
| **Tax at 21%** | **\$114,492** |

<Picture name="ledger" />

Walking through the steps:

- **Intercompany items.** Only the inventory profit on goods still inside the group and the land gain are deferred. The \$70,000 of inventory profit on goods Cub Supply resold stays in income, because the group sold those goods to outsiders. The interest and fees need no entry, and the intercompany dividend is simply left out.
- **§1231 and capital items.** Netting the group's §1231 items gives a \$30,000 net gain, which becomes long-term capital gain and absorbs Bear Co.'s \$20,000 capital loss. On its own return, Bear Co. could not have deducted that loss at all this year.
- **Charitable contributions.** The group's contributions total \$55,000. The floor is \$6,200 and the cap is \$62,000. Because the contributions do not exceed the cap, the group deducts \$48,800, and the \$6,200 below the floor is lost for good rather than carried forward.
- **DRD.** The DRD limit, 65% × \$571,200 = \$371,280, is far above the \$26,000 DRD, so it does not apply.

<Picture name="height-bar" />

Because the DRD limit is measured on CTI, one member's loss can make it bind even when the member that received the dividend has plenty of income of its own. The limit still does not apply if the full DRD would create or increase a consolidated NOL.

<MultipleChoice id="MCQ-TCP-00310">

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file a consolidated return for 2026. Bear Co. has \$300,000 of ordinary income, not counting a \$100,000 dividend it receives from Polar Inc., a domestic corporation in which it owns 25%. Cub Supply has a \$310,000 ordinary loss. The group has no other items. What is the group's 2026 CTI?

- \$25,000
  > This allows the full \$65,000 DRD by testing the limit against Bear Co.'s own \$400,000 of income. The limit is measured on the group's CTI before the DRD, \$90,000.
- [o] \$31,500
  > CTI before the DRD is \$90,000. Subtracting the full \$65,000 DRD would not create an NOL, so the DRD is limited to 65% × \$90,000 = \$58,500.
- \$45,000
  > This uses the 50% DRD and limit for a payer owned less than 20%. Bear Co. owns 25% of Polar, so the rate is 65%.
- \$90,000
  > This allows no DRD, as if the limit were measured on the group's income without the dividend, a \$10,000 loss. The limit is measured on CTI before the DRD, which includes the dividend.

The DRD is a consolidated item. CTI before the DRD is \$300,000 + \$100,000 - \$310,000 = \$90,000. The full DRD, 65% × \$100,000 = \$65,000, would leave \$25,000 of CTI, so it does not create an NOL, and the taxable income limit applies: 65% × \$90,000 = \$58,500. CTI is \$90,000 - \$58,500 = \$31,500. On a separate return, Bear Co. would have deducted the full \$65,000, but Cub Supply's loss would then be an NOL of its own.

```drawing
id: FIG-TCP-00443
# The group's income, not Bear Co.'s, sets the limit
text: Bars to compare. 65% of the Polar dividend: $65,000 (only if it created a loss). Group income before the deduction: $90,000: $58,500 (65%: deducted) and $31,500 (CTI).
stack max=90000 65% of the Polar dividend
- (hatch) 65000 $65,000 ;; Only if it created a loss
stack max=90000 Group income before the deduction: $90,000
- gray 58500 $58,500 ;; 65%: deducted
- green 31500 $31,500 ;; CTI
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00311">

In 2026, the members of a consolidated group sell property to unrelated buyers: Bear Co. has a \$20,000 long-term capital loss, Cub Supply Inc. a \$60,000 Section 1231 gain, and Kodiak Realty Inc. a \$25,000 Section 1231 loss. Cub Supply also has an \$80,000 capital gain on land sold to Kodiak Realty, which still holds it. The group has no net Section 1231 losses in the prior five years. What is its consolidated capital gain net income for 2026?

- \$0
  > This treats the net §1231 gain as ordinary income, which leaves the capital items as a net loss. A net §1231 gain is treated as long-term capital gain.
- [o] \$15,000
  > The group's net §1231 gain of \$35,000 is long-term capital gain, and it absorbs Bear Co.'s \$20,000 capital loss. The gain on the land sold to Kodiak Realty is deferred.
- \$40,000
  > This nets §1231 items member by member, treating Cub Supply's \$60,000 gain as capital and Kodiak Realty's \$25,000 loss as ordinary. All members' §1231 items are netted together.
- \$95,000
  > This includes Cub Supply's \$80,000 gain on the land sold to Kodiak Realty. That intercompany gain is deferred while the land stays in the group.

The group nets all members' §1231 items: \$60,000 - \$25,000 = \$35,000, a net gain, which is treated as long-term capital gain because there are no prior net §1231 losses to recapture. Netted with Bear Co.'s \$20,000 capital loss, it leaves \$15,000 of consolidated capital gain net income. Cub Supply's \$80,000 gain on the land is an intercompany item, deferred until Kodiak Realty sells the land outside the group. On a separate return, Bear Co. could not have deducted its capital loss at all this year.

```drawing
id: FIG-TCP-00444
# Every member's items net together, but the land waits
text: A running total: Cub Supply's 1231 gain, $60,000; Kodiak's 1231 loss, minus $25,000; Bear Co.'s capital loss, minus $20,000; capital gain net income, $15,000. The $80,000 gain on the land is still inside the group.
bridge h=360 $
- (start) Cub Supply's // 1231 gain | 60000
- Kodiak's // 1231 loss | -25000
- Bear Co.'s // capital loss | -20000
- (total) Capital gain // net income | 15000
small The $80,000 gain on the land is still inside the group.
[phone]
table | Amount
- Cub Supply's 1231 gain | $60,000
- Kodiak's 1231 loss | (25,000)
- Bear Co.'s capital loss | (20,000)
- (total) Capital gain net income | $15,000
small The $80,000 gain on the land is still inside the group.
```

</MultipleChoice>

### What Consolidation Changed {/* #what-consolidation-changed */}

Filed separately, the three members would have reported:

| Member | Separate returns |
|---|---:|
| Bear Co. | \$591,000 |
| Cub Supply | \$209,300 |
| Kodiak Realty | NOL of \$100,000 |
| **Total taxable income** | **\$800,300** |
| **Tax at 21%** | **\$168,063** |

Bear Co.'s separate figure is \$700,000 of income before the charitable deduction (including both dividends), less a \$23,000 charitable deduction and an \$86,000 DRD (65% of the Polar dividend and 100% of the Cub dividend). Cub Supply's is \$230,000 (with the land gain and its §1231 loss as an ordinary loss), less a \$20,700 charitable deduction, with \$4,300 of contributions carried forward. Bear Co.'s \$20,000 capital loss would be carried to other years. Kodiak Realty's \$150,000 loss, less its \$50,000 §1231 gain, is a \$100,000 NOL.

Consolidation lowers 2026 taxable income by **\$255,100** and the tax by **\$53,571**. The pieces are Kodiak Realty's \$100,000 loss, used now instead of carried forward; \$130,000 of deferred intercompany gain (\$30,000 on inventory and \$100,000 on land); Bear Co.'s \$20,000 capital loss, absorbed by the group's §1231 gain; and a charitable deduction that is \$5,100 larger. Most of this is timing. The deferred gains come back in 2027, and on separate returns the NOL and capital loss would have carried forward to later years, usable only if those members had enough income of the right kind. The intercompany dividend changes nothing: separately, Bear Co. would have deducted all of it.

```drawing
id: FIG-TCP-00063
# Filing together takes $255,100 off the group's income
text: From the Bear Co. group's taxable income on separate returns to its consolidated taxable income for 2026. Separately, the members would report $800,300. Kodiak Realty's loss takes off $100,000, gains that wait take off $130,000, Bear Co.'s capital loss takes off $20,000, and a larger charitable deduction takes off $5,100, which leaves $545,200.
bridge h=420 $
- (start) Filed // separately | 800300
- Kodiak's // loss | -100000
- Gains // that wait | -130000
- Bear's // capital loss | -20000
- More // charity | -5100
- (total) Filed // together | 545200
[phone]
table Taxable income for 2026 | Amount
- Filed separately | $800,300
- Kodiak's loss | (100,000)
- Gains that wait | (130,000)
- Bear's capital loss | (20,000)
- More charity | (5,100)
- (total) Filed together | $545,200
```

<MultipleChoice id="MCQ-TCP-00312">

Bear Co. and its wholly owned subsidiary Cub Supply Inc. have always filed separate returns. Bear Co.'s separate 2026 taxable income is \$700,000, including a \$60,000 gain on land sold to Cub Supply, which still holds it. Cub Supply has a \$250,000 operating loss for 2026, its first loss. There are no other intercompany or consolidated items. By how much would filing a consolidated return for 2026 reduce the corporations' combined 2026 federal income tax?

- \$12,600
  > This counts only the deferral of the \$60,000 land gain. Consolidation also lets Cub Supply's \$250,000 loss offset Bear Co.'s income in 2026.
- \$52,500
  > This counts only Cub Supply's loss. On a consolidated return, Bear Co.'s \$60,000 gain on the sale to Cub Supply is also deferred while the land stays in the group.
- \$54,600
  > This limits the offset to 80% of Cub Supply's loss. The 80% limit applies to NOL carryforwards, not to a member's current-year loss on a consolidated return.
- [o] \$65,100
  > CTI is \$700,000 - \$60,000 - \$250,000 = \$390,000, so the tax falls from \$147,000 to \$81,900. The difference is 21% × \$310,000.

Filed separately, Bear Co. pays 21% × \$700,000 = \$147,000, and Cub Supply pays nothing but cannot carry its NOL back. Consolidated, the land gain is deferred and Cub Supply's loss offsets Bear Co.'s income in the same year: CTI is \$390,000 and the tax is \$81,900, a saving of \$65,100. Most of it is timing. The \$60,000 gain comes back when the land leaves the group, and on separate returns Cub Supply's NOL would have reduced its own future income.

```drawing
id: FIG-TCP-00445
# Together, the gain waits and the loss is used now
text: A table. Bear Co.'s income, Separate: $700,000; Consolidated: $700,000. Gain on the land, Separate: Stays in; Consolidated: (60,000). Cub Supply's loss, Separate: Waits; Consolidated: (250,000). Taxable, Separate: 700,000; Consolidated: 390,000. Tax at 21%, Separate: $147,000; Consolidated: $81,900.
table For 2026 | Separate | Consolidated
- Bear Co.'s income | $700,000 | $700,000
- Gain on the land | Stays in | (60,000)
- Cub Supply's loss | Waits | (250,000)
- Taxable | 700,000 | 390,000
- (total) Tax at 21% | $147,000 | $81,900
[phone]
table 2026 | Separate | Together
- Bear Co. | $700,000 | $700,000
- Land gain | Stays in | (60,000)
- Loss | Waits | (250,000)
- Taxable | 700,000 | 390,000
- (total) Tax | $147,000 | $81,900
```

</MultipleChoice>

### 2027: The Land Leaves the Group {/* #2027-the-land-leaves-the-group */}

<Picture name="land-deal" />

In 2027, Cub Supply sells the rest of the goods it bought from Bear Co. to customers, and on October 1, 2027, Kodiak Realty sells the land to an unrelated buyer for \$280,000. The members' ordinary results, computed as if each filed alone, are Bear Co. \$650,000, Cub Supply \$180,000, and Kodiak Realty (\$60,000), and there are no other capital, §1231, dividend, or charitable items.

| Step | Amount |
|---|---:|
| Members' ordinary income: \$650,000 + \$180,000 - \$60,000 | \$770,000 |
| Bear Co.'s deferred inventory profit, now that the goods are sold | \$30,000 |
| **Ordinary income** | **\$800,000** |
| Kodiak Realty's gain on the land: \$280,000 - \$250,000 | \$30,000 |
| Cub Supply's deferred gain on the land, taken into account now | \$100,000 |
| **Consolidated capital gain net income** | **\$130,000** |
| **Consolidated taxable income** | **\$930,000** |
| **Tax at 21%** | **\$195,300** |

Over the two years, the land produces exactly what a single corporation would have reported:

| Year | Cub Supply (S) | Kodiak Realty (B) | Group |
|---|---:|---:|---:|
| 2026 | \$0 | \$0 | \$0 |
| 2027 | \$100,000 | \$30,000 | \$130,000 |

The group's \$130,000 equals the outside price of \$280,000 minus Cub Supply's original \$150,000 basis. Both pieces are long-term capital gain: the holding periods of Cub Supply and Kodiak Realty are added together, and neither holds land for sale to customers.

<MultipleChoice id="MCQ-TCP-00313">

In 2026, Grizzly Inc. sold goods at a \$50,000 profit to Sun Bear Sporting Inc., a wholly owned member of its consolidated group, which held 40% of them at year-end and sells them to customers in 2027. In 2027, Grizzly sells more goods to Sun Bear Sporting at a \$120,000 profit, and 20% of them are still in inventory at year-end. The members' separate 2027 taxable incomes, including the \$120,000, total \$900,000, with no other intercompany or consolidated items. What is the group's 2027 CTI?

- \$876,000
  > This defers the 2027 profit on goods still held but does not take back the \$20,000 deferred in 2026. Those goods were sold to customers in 2027, so that profit is now taken into account.
- [o] \$896,000
  > \$900,000 + \$20,000 of 2026 profit taken into account now that the goods are sold - \$24,000 of 2027 profit on goods still in inventory (20% × \$120,000).
- \$920,000
  > This takes the 2026 profit into account but does not defer the profit on goods from the 2027 sale still in Sun Bear Sporting's inventory.
- \$926,000
  > This takes back all \$50,000 of the 2026 profit. Only the \$20,000 on goods still held at the end of 2026 was deferred; the rest was taxed in 2026.

Each year's inventory adjustment has two parts. Profit deferred at the end of 2026, 40% × \$50,000 = \$20,000, is taken into account in 2027 when Sun Bear Sporting sells those goods. Profit on 2027 sales still in ending inventory, 20% × \$120,000 = \$24,000, is deferred to 2028. CTI is \$900,000 + \$20,000 - \$24,000 = \$896,000.

```drawing
id: FIG-TCP-00446
# Last year's unsold profit comes in as this year's goes out
text: A table. Grizzly's profit, 2026: $50,000; 2027: $120,000. Unsold at year-end, 2026: 40%; 2027: 20%. 2027 CTI, 2026: Add $20,000; 2027: Subtract $24,000.
table Goods sold in | 2026 | 2027
- Grizzly's profit | $50,000 | $120,000
- Unsold at year-end | 40% | 20%
- (total) 2027 CTI | Add $20,000 | Subtract $24,000
[phone]
table Sold in | 2026 | 2027
- Profit | $50,000 | $120,000
- Unsold | 40% | 20%
- (total) 2027 CTI | +$20,000 | -$24,000
```

</MultipleChoice>

---

## Basis in Subsidiary Stock {/* #basis-in-subsidiary-stock */}

<Picture name="shares" />

Because a subsidiary's income is taxed on the group's return, the parent's basis in the subsidiary's stock has to move with it. Otherwise, selling the subsidiary would tax its earnings a second time, or let the group deduct the subsidiary's losses twice. The **investment adjustment** rules adjust the parent's basis in each subsidiary's stock at the end of every year:

| Increases basis | Decreases basis |
|---|---|
| The subsidiary's taxable income included in CTI | The subsidiary's taxable loss, to the extent the group uses it |
| The subsidiary's tax-exempt income, such as excluded intercompany dividends it receives | Its noncapital, nondeductible expenses, including the federal income tax allocated to it |
| | Distributions it pays to the parent |

A deferred intercompany gain changes basis only when it is taken into account. If the negative adjustments exceed the parent's basis, the result is negative basis, called an **excess loss account**, which is taken into income if the parent sells the stock or the subsidiary leaves the group.

> **Example:** At the start of 2026, Bear Co.'s basis in its Kodiak Realty stock is \$800,000. In the worked case, the group uses Kodiak's \$150,000 ordinary loss and \$50,000 §1231 gain, a net taxable loss of \$100,000. Assume no tax is allocated to Kodiak and it pays no dividends. Bear Co.'s basis falls to **\$700,000**. In 2027, Kodiak's \$60,000 loss and its \$30,000 gain on the land together reduce the basis by another \$30,000, to **\$670,000**. Cub Supply's \$100,000 land gain increases Bear Co.'s basis in Cub Supply in 2027, the year it is taken into account, not 2026. Cub Supply's \$60,000 dividend in 2026 reduces that basis.

```drawing
id: FIG-TCP-00064
# Kodiak Realty's losses come off Bear Co.'s basis
text: Bear Co.'s basis in its Kodiak Realty stock. It starts 2026 at $800,000. The $100,000 loss that the group uses in 2026 lowers it to $700,000, and the $30,000 loss of 2027 lowers it to $670,000.
bridge h=400 $
- (start) Start of // 2026 | 800000
- Loss of // 2026 | -100000
- Loss of // 2027 | -30000
- (total) End of // 2027 | 670000
```

<MultipleChoice id="MCQ-TCP-00314">

At the start of 2026, Bear Co.'s basis in its Cub Supply Inc. stock is \$400,000. For 2026, Cub Supply contributes \$150,000 of taxable income to CTI, earns \$10,000 of tax-exempt interest, is allocated \$31,500 of the group's tax, and pays Bear Co. a \$60,000 dividend. The \$150,000 excludes a \$20,000 gain on land sold to Bear Co., which still holds it. What is Bear Co.'s basis in the stock at the end of 2026?

- [o] \$468,500
  > \$400,000 + \$150,000 of taxable income + \$10,000 of tax-exempt income - \$31,500 of allocated tax - \$60,000 dividend.
- \$488,500
  > This adds the \$20,000 deferred gain. A deferred intercompany gain changes basis only in the year it is taken into account.
- \$500,000
  > This does not subtract the \$31,500 of federal income tax allocated to Cub Supply, a noncapital, nondeductible expense that reduces basis.
- \$528,500
  > This does not subtract the \$60,000 dividend. Distributions to the parent reduce its basis in the subsidiary's stock.

Bear Co.'s basis rises by Cub Supply's \$150,000 of taxable income and its \$10,000 of tax-exempt income, and falls by the \$31,500 of tax allocated to Cub Supply and the \$60,000 dividend: \$400,000 + \$160,000 - \$91,500 = \$468,500. The \$20,000 land gain will increase the basis in the year Cub Supply takes it into account, when Bear Co. sells the land outside the group or the gain is accelerated.

```drawing
id: FIG-TCP-00447
# Income raises the basis, and tax and dividends lower it
text: A running total: Start of 2026, $400,000; taxable income, plus $150,000; tax-exempt interest, plus $10,000; allocated tax, minus $31,500; dividend, minus $60,000; end of 2026, $468,500. The $20,000 gain on the land does not count yet.
bridge h=360 min=300000 $
- (start) Start // of 2026 | 400000
- Taxable // income | 150000
- Tax-exempt // interest | 10000
- Allocated // tax | -31500
- Dividend | -60000
- (total) End // of 2026 | 468500
small The $20,000 gain on the land does not count yet.
[phone]
table | Amount
- Start of 2026 | $400,000
- Taxable income | 150,000
- Tax-exempt interest | 10,000
- Allocated tax | (31,500)
- Dividend | (60,000)
- (total) End of 2026 | $468,500
small The $20,000 gain on the land does not count yet.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00315">

At the start of 2026, Bear Co.'s basis in the stock of its wholly owned subsidiary Kodiak Realty Inc. is \$100,000. In 2026 and 2027, the group uses all \$250,000 of Kodiak Realty's taxable losses against other members' income. Kodiak Realty has no other items, allocated tax, or dividends. At the end of 2027, Bear Co. sells all of the stock to an unrelated buyer for \$50,000. What gain or loss does Bear Co. recognize?

- \$50,000 loss
  > This uses Bear Co.'s original \$100,000 basis. The group used Kodiak Realty's \$250,000 of losses, and each year's investment adjustment reduces the basis.
- \$50,000 gain
  > This stops the basis at zero. In a consolidated group, basis can go below zero; the negative amount is an excess loss account.
- \$150,000 gain
  > This is the excess loss account alone. Bear Co. also realizes \$50,000 from the buyer, so its gain is the price plus the excess loss account.
- [o] \$200,000 gain
  > The losses reduce Bear Co.'s basis to \$100,000 - \$250,000 = (\$150,000), an excess loss account. Its gain is the \$50,000 price plus the \$150,000 account.

The investment adjustments reduce Bear Co.'s basis in Kodiak Realty's stock by the \$250,000 of Kodiak Realty losses the group used, leaving an excess loss account of \$150,000. When Bear Co. sells the stock, the excess loss account is taken into income, so the gain is \$50,000 + \$150,000 = \$200,000. Without this rule, the group would have deducted the losses once against other members' income and again as a loss on the stock.

```drawing
id: FIG-TCP-00448
# Losses beyond the basis come back as gain on the stock
text: Bars to compare. Losses the group used: $250,000: $100,000 (basis) and $150,000 (excess loss account). Gain on the stock: $200,000: $50,000 (price) and $150,000 (excess loss account).
stack max=250000 Losses the group used: $250,000
- gray 100000 $100,000 ;; Basis
- green 150000 $150,000 ;; Excess loss account
stack max=250000 Gain on the stock: $200,000
- gray 50000 $50,000 ;; Price
- green 150000 $150,000 ;; Excess loss account
```

</MultipleChoice>

### Tiered Subsidiaries {/* #tiered-subsidiaries */}

<Picture name="ladder" />

Many groups are chains: the parent owns a subsidiary that owns a subsidiary of its own. The investment adjustments are then made from the **lowest tier up**. A lower-tier subsidiary's items adjust its owner's basis in its stock first, and that adjustment is carried up into the owner's own adjustment, so the parent's basis in a middle-tier subsidiary reflects the results of every member below it.

> **Example:** Bear Co. owns all of Cub Supply, and Cub Supply owns all of Den Builders. In 2026, Den Builders' items produce \$100,000 of CTI and Cub Supply's own items \$50,000, and assume no tax is allocated to either. Cub Supply's basis in its Den Builders stock rises by \$100,000, and Bear Co.'s basis in its Cub Supply stock rises by \$150,000.

Distributions inside the chain follow the same logic. Suppose Den Builders also pays Cub Supply a \$30,000 dividend. Cub Supply's basis in the Den Builders stock falls by \$30,000, and that reduction tiers up to Bear Co. But Cub Supply excludes the dividend, and an excluded intercompany dividend is tax-exempt income that increases Bear Co.'s basis in the Cub Supply stock by \$30,000. The two offset, so Bear Co.'s basis still rises by \$150,000. Cash moving between lower tiers does not change the parent's basis; only a distribution from Cub Supply itself to Bear Co. reduces Bear Co.'s basis in Cub Supply.

<MultipleChoice id="MCQ-TCP-00316">

At the start of 2026, Grizzly Inc.'s basis in the stock of its wholly owned subsidiary Salmon Logistics Inc., which owns all of Sloth Security Inc., is \$500,000. The three file a consolidated return. For 2026, Salmon Logistics contributes \$80,000 of taxable income and is allocated \$16,800 of the group's tax; Sloth Security contributes \$120,000 and is allocated \$25,200. Neither pays a dividend. What is Grizzly's basis in its Salmon Logistics stock at the end of 2026?

- \$563,200
  > This adjusts only for Salmon Logistics' own income and tax. The adjustment to Salmon Logistics' basis in the Sloth Security stock tiers up into Grizzly's basis in Salmon Logistics.
- [o] \$658,000
  > Salmon Logistics' own \$80,000 - \$16,800, plus Sloth Security's \$120,000 - \$25,200, which tiers up through Salmon Logistics' basis in the Sloth Security stock.
- \$683,200
  > This leaves out the \$25,200 of tax allocated to Sloth Security. The tax reduces Salmon Logistics' basis in the Sloth Security stock, and that reduction tiers up too.
- \$700,000
  > This adds both subsidiaries' taxable income but subtracts none of the tax. Federal income tax allocated to a member is a noncapital, nondeductible expense that reduces basis.

The adjustments start at the bottom. Salmon Logistics' basis in its Sloth Security stock rises by \$120,000 - \$25,200 = \$94,800. That adjustment tiers up, so Grizzly's basis in Salmon Logistics rises by Salmon Logistics' own \$80,000 - \$16,800 = \$63,200 plus the \$94,800: \$500,000 + \$63,200 + \$94,800 = \$658,000.

```drawing
id: FIG-TCP-00449
# What the lowest company earns counts all the way up
text: Grizzly Inc.: Basis: $500,000 + $63,200 + $94,800: Salmon Logistics: Income less tax: $63,200; Sloth Security: Income less tax: $94,800.
tree
- Grizzly Inc. ;; Basis: $500,000 + $63,200 + $94,800
  - Salmon Logistics ;; Income less tax: $63,200
    - Sloth Security ;; Income less tax: $94,800
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00317">

At the start of 2026, Bear Co. has a \$400,000 basis in the stock of its wholly owned subsidiary Cub Supply Inc., which has a \$150,000 basis in the stock of its own wholly owned subsidiary, Den Builders Inc. The three file a consolidated return. In 2026, Den Builders pays Cub Supply a \$60,000 cash dividend out of earlier years' earnings in the group, and neither has any other items. What are Cub Supply's basis in Den Builders and Bear Co.'s basis in Cub Supply at year-end, respectively?

- \$90,000; \$340,000
  > This tiers up the \$60,000 reduction but leaves out Cub Supply's tax-exempt income. The dividend Cub Supply excludes increases Bear Co.'s basis in the Cub Supply stock by \$60,000.
- [o] \$90,000; \$400,000
  > Cub Supply's basis in Den Builders falls by the \$60,000 dividend. At Bear Co.'s level, that reduction is offset by Cub Supply's \$60,000 of tax-exempt income.
- \$90,000; \$460,000
  > This counts Cub Supply's \$60,000 of tax-exempt income but does not tier up the \$60,000 reduction in Cub Supply's basis in the Den Builders stock.
- \$150,000; \$400,000
  > This treats an excluded dividend as having no effect on basis. A distribution reduces the owner's basis in the paying member's stock, here Cub Supply's basis in Den Builders.

Den Builders' dividend reduces Cub Supply's basis in the Den Builders stock: \$150,000 - \$60,000 = \$90,000. That reduction tiers up to Bear Co.'s basis in Cub Supply, but Cub Supply's excluded dividend is tax-exempt income, which increases the same basis by \$60,000. The two offset, and Bear Co.'s basis stays at \$400,000. A dividend paid from one lower-tier member to another moves cash inside the chain without changing what the parent's investment is worth.

```drawing
id: FIG-TCP-00450
# The dividend only moves cash up one level
text: A table. Start of 2026, Den Builders: $150,000; Cub Supply: $400,000. Den Builders pays, Den Builders: (60,000); Cub Supply: (60,000). Cub Supply receives, Cub Supply: 60,000. End of 2026, Den Builders: $90,000; Cub Supply: $400,000.
table Basis in | Den Builders | Cub Supply
- Start of 2026 | $150,000 | $400,000
- Den Builders pays | (60,000) | (60,000)
- Cub Supply receives | | __60,000__
- (total) End of 2026 | $90,000 | $400,000
[phone]
table Basis in | Den | Cub
- Start | $150,000 | $400,000
- Den pays | (60,000) | (60,000)
- Cub receives | | __60,000__
- (total) End | $90,000 | $400,000
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Computation | Separate taxable incomes, intercompany adjustments, then §1231, capital, charitable, DRD, and NOL items on group totals, taxed at 21% |
| Intercompany sales | Gain or loss deferred until B sells outside the group (inventory, land) or as B depreciates (depreciable property); character and holding period set as for one corporation |
| Services, rent, interest | Income and deduction offset; no adjustment |
| Intercompany dividends | Excluded; no DRD; reduce the parent's basis in the payer |
| Stock basis | Up for the subsidiary's income, down for its losses used, distributions, and allocated tax |

## Common Traps {/* #common-traps */}

- **Deferred, not eliminated.** An intercompany gain comes back when B sells outside the group, depreciates the asset, or either member leaves. In a two-year question, the second year almost always picks it up.
- **Only the unsold part is deferred.** For inventory, defer the profit on goods still in the buying member's ending inventory, not the whole profit.
- **Excluded dividends versus the DRD.** Dividends between members are excluded with no DRD. Dividends from outside the group, even from a 79%-owned corporation, get the regular DRD on the consolidated return.
- **One-sided eliminations.** Intercompany interest, rent, and fees cancel out by themselves. Removing only one side misstates CTI.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-TCP-00012 */} Salmon Entertainment Inc. sells goods that cost \$80,000 to its wholly owned subsidiary for \$120,000 in 2026, and the subsidiary resells 75% of them to customers by year-end. Salmon's separate taxable income, which includes the full profit, is \$500,000, and the subsidiary's is \$100,000. There are no other intercompany items or consolidated items. What are the group's 2026 consolidated taxable income and tax? What happens in 2027 when the subsidiary sells the rest?

2. {/* #PRB-TCP-00013 */} In 2026, a member sells land with a basis of \$200,000 to another member for \$150,000. In 2028, the buying member sells the land to an outsider for \$170,000. What does each member report, and when?

3. {/* #PRB-TCP-00014 */} In 2024, Kodiak Realty sold land to Bear Co. at a \$40,000 gain, which is still deferred because Bear Co. still holds the land. At the end of 2026, Bear Co. sells all of its Kodiak Realty stock to an unrelated buyer. What happens to the deferred gain?

4. {/* #PRB-TCP-00015 */} A parent's basis in its subsidiary's stock is \$500,000 at the start of the year. The subsidiary contributes \$120,000 of taxable income to CTI, is allocated \$25,200 of the group's federal income tax, and pays the parent a \$50,000 dividend. What is the parent's basis at year-end?

:::tip[Answers]

1. **CTI \$590,000; tax \$123,900.** The intercompany profit is \$40,000, and 25% of the goods are still in the subsidiary's inventory, so \$10,000 is deferred: \$500,000 + \$100,000 - \$10,000. In 2027, Salmon takes the \$10,000 into account when the subsidiary sells the rest.

2. **Nothing in 2026; a net \$30,000 loss in 2028.** The \$50,000 intercompany loss is deferred, not disallowed. In 2028, the buyer reports a \$20,000 gain (\$170,000 - \$150,000), and the seller takes its \$50,000 loss into account, for a net loss of \$30,000, the same as \$170,000 - \$200,000 for a single corporation.

3. Under the **acceleration rule**, Kodiak Realty takes the \$40,000 gain into account immediately before it leaves, on the group's 2026 consolidated return. The gain also increases Bear Co.'s basis in the Kodiak Realty stock, which reduces Bear Co.'s gain on selling it. Kodiak Realty files separate returns from the next day, takes its share of any unused group losses with it, and cannot rejoin the group for five years without IRS consent.

4. **\$544,800.** \$500,000 + \$120,000 of taxable income - \$25,200 of allocated tax - \$50,000 dividend.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00318">

In 2026, Bear Co. sells slow-moving goods that cost it \$100,000 to its wholly owned subsidiary Cub Supply Inc. for \$80,000, their value. By year-end, Cub Supply has resold 60% of the goods to customers. Computed as if each filed alone, the two members' taxable incomes total \$500,000, and Bear Co.'s figure deducts the full \$20,000 loss. There are no other intercompany transactions and no consolidated items. What is the group's 2026 CTI?

- \$492,000
  > This subtracts the loss on goods still in Cub Supply's inventory as if it were deferred profit. A deferred loss is added back to income, not subtracted.
- \$500,000
  > This allows the whole loss now. An intercompany loss is deferred on the same terms as a gain, so the loss on goods Cub Supply still holds waits.
- [o] \$508,000
  > Bear Co. takes into account the 60% of its loss that matches the goods Cub Supply resold and defers the \$8,000 on the goods still in its inventory.
- \$520,000
  > This defers the whole \$20,000 loss. The loss on the 60% of the goods sold to customers is taken into account now, just as a profit would be.

An intercompany loss is deferred on the same terms as an intercompany profit. Bear Co.'s loss is \$100,000 - \$80,000 = \$20,000. Cub Supply resold 60% of the goods, so Bear Co. takes 60% × \$20,000 = \$12,000 into account in 2026 and defers the other \$8,000 until Cub Supply sells the rest. Because Bear Co.'s separate income already deducts the full loss, the deferred part is added back: CTI is \$500,000 + \$8,000 = \$508,000.

```drawing
id: FIG-TCP-00451
# The loss on unsold goods waits too
text: A bar. Bear Co.'s loss: $20,000: $12,000 (60% resold: counts in 2026) and $8,000 (40% unsold: added back).
stack max=20000 Bear Co.'s loss: $20,000
- gray 12000 $12,000 ;; 60% resold: counts in 2026
- green 8000 $8,000 ;; 40% unsold: added back
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00319">

Kodiak Realty Inc., Cub Supply Inc., and Bear Co. are members of the same consolidated group, and each holds land as an investment. In 2026, Kodiak Realty sells land with a basis of \$100,000 to Cub Supply for \$150,000. In 2027, Cub Supply sells the land to Bear Co. for \$170,000. In 2028, Bear Co. sells it to an unrelated buyer for \$200,000. What total gain on the land does the group report in 2027 and in 2028, respectively?

- [o] \$0; \$100,000
  > The land stays in the group until 2028, so both members' deferred gains wait until then and join Bear Co.'s own \$30,000 gain.
- \$20,000; \$80,000
  > This taxes Cub Supply's gain on its sale to Bear Co. in 2027. That sale is itself an intercompany transaction, so Cub Supply's \$20,000 gain is deferred too.
- \$50,000; \$50,000
  > This takes Kodiak Realty's gain into account when Cub Supply sells the land. Cub Supply sold to another member, so the land is still in the group and Kodiak Realty's gain stays deferred.
- \$70,000; \$30,000
  > This treats Cub Supply's sale to Bear Co. as a sale outside the group, taking both earlier gains into account in 2027. Bear Co. is a member, so both stay deferred.

A sale from one member to another keeps the land inside the group, so neither Kodiak Realty's \$50,000 gain nor Cub Supply's \$20,000 gain is taken into account in 2026 or 2027. When Bear Co. sells to an outsider in 2028, it reports its own \$30,000 gain (\$200,000 - \$170,000), and both deferred gains are taken into account. The 2028 total of \$30,000 + \$20,000 + \$50,000 = \$100,000 is the gain a single corporation would have had: \$200,000 - \$100,000.

```drawing
id: FIG-TCP-00452
# Every gain waits until the land leaves the group
text: A table. 2026, Seller: Kodiak Realty; Its gain: $50,000; Reported: $0. 2027, Seller: Cub Supply; Its gain: 20,000; Reported: 0. 2028, Seller: Bear Co., to an outsider; Its gain: 30,000; Reported: 100,000.
table Year | Seller | Its gain | Reported
- 2026 | Kodiak Realty | $50,000 | $0
- 2027 | Cub Supply | 20,000 | 0
- 2028 | Bear Co., to an outsider | 30,000 | __100,000__
[phone]
table Seller | Its gain | Reported
- 2026: Kodiak | $50,000 | $0
- 2027: Cub | 20,000 | 0
- 2028: Bear Co. | 30,000 | __100,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00320">

In 2026, Panda Retail sells 100 acres of investment land with a basis of \$200,000 to Panda Industries, a member of the same consolidated group, for \$300,000. In 2027, Panda Industries sells 40 of the acres, 40% of the land by both value and cost, to an unrelated buyer for \$140,000 and keeps the rest. Both members hold the land as an investment. What total gain on the land does the group report in 2027?

- \$20,000
  > This is only Panda Industries' own gain, \$140,000 less its \$120,000 cost for the 40 acres. Panda Retail also takes its gain on those acres into account.
- \$40,000
  > This is only Panda Retail's deferred gain on the 40 acres sold. Panda Industries also reports its own \$20,000 gain.
- [o] \$60,000
  > Panda Industries' \$20,000 gain plus 40% of Panda Retail's \$100,000 deferred gain, the part that matches the acres now sold outside the group.
- \$120,000
  > This takes all of Panda Retail's \$100,000 gain into account. Only the part for the 40% of the land that left the group is taken into account; the rest stays deferred.

Panda Retail's \$100,000 intercompany gain is deferred while the land stays in the group. In 2027, Panda Industries sells 40% of it for \$140,000, with a cost of 40% × \$300,000 = \$120,000, so it reports a \$20,000 gain, and Panda Retail takes 40% × \$100,000 = \$40,000 into account. The group's \$60,000 equals what a single corporation would have had: \$140,000 less 40% of the original \$200,000 basis. The other \$60,000 of Panda Retail's gain waits for the rest of the land.

```drawing
id: FIG-TCP-00453
# Selling 40% of the land brings in 40% of the old gain
text: Bars to compare. Panda Retail's gain: $100,000: $40,000 (for the 40 acres sold) and $60,000 (waits for the other 60). Panda Industries' own gain: $20,000 ($140,000 - $120,000).
stack max=100000 Panda Retail's gain: $100,000
- green 40000 $40,000 ;; For the 40 acres sold
- (hatch) 60000 $60,000 ;; Waits for the other 60
stack max=100000 Panda Industries' own gain
- green 20000 $20,000 ;; $140,000 - $120,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00321">

In 2026, Cub Supply Inc. distributes investment land with a basis of \$40,000 and a fair market value of \$90,000 to Bear Co., the common parent of their consolidated group. At the end of the day on December 31, 2027, Bear Co. sells all of the Cub Supply stock to an unrelated buyer. Bear Co. still holds the land. What amount of Cub Supply's gain on the distribution is taken into account in 2026 and in 2027, respectively?

- \$0; \$0
  > This keeps the gain deferred until Bear Co. sells the land. Once Cub Supply leaves the group, the matching rule can no longer work, so the gain is accelerated.
- [o] \$0; \$50,000
  > The gain is deferred in 2026 because the land stays in the group, and it is accelerated immediately before Cub Supply leaves at the end of 2027.
- \$0; \$90,000
  > This takes the land's whole value into account. Cub Supply's gain is only the excess of the value over its \$40,000 basis, and the dividend itself stays excluded.
- \$50,000; \$0
  > This recognizes the gain at the distribution, as §311(b) would for a distribution to an outside shareholder. Between members, the gain is an intercompany item and is deferred.

Cub Supply's \$50,000 gain (\$90,000 - \$40,000) is an intercompany item, deferred in 2026 because the land stays in the group. It would normally be taken into account when Bear Co. sells the land, but at the end of 2027 Cub Supply leaves the group while Bear Co. still holds it. The matching rule can no longer work, so the acceleration rule takes the \$50,000 into account immediately before Cub Supply leaves, on the group's 2027 return. Because it is Cub Supply's income in the group, it also increases Bear Co.'s basis in the Cub Supply stock before the sale.

```drawing
id: FIG-TCP-00454
# The gain cannot wait once Cub Supply is gone
text: A timeline. A period: $50,000 of gain waits. 2026: Bear Co. gets the land. December 31, 2027: Taken in, as Cub Supply leaves.
timeline 0..24
- span gray 0..24 $50,000 of gain waits
- 0 w=420 2026 ;; Bear Co. gets the land
- 24 w=460 __December 31, 2027__ ;; Taken in, as // Cub Supply leaves
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00322">

At the end of 2025, Grizzly Inc. had an \$18,000 deferred profit on goods held by Sun Bear Sporting Inc., a wholly owned member of its consolidated group. On June 30, 2026, Grizzly sells all of the Sun Bear Sporting stock to an unrelated buyer. By then, Sun Bear Sporting has resold half of those goods but none of the goods that Grizzly sold it in 2026 at a \$20,000 profit. What amount of its intercompany profit does Grizzly take into account in 2026?

- \$0
  > This keeps all of the profit deferred until Sun Bear Sporting sells the goods. Some of the goods were sold in 2026, and the rest of the profit is accelerated when Sun Bear Sporting leaves.
- \$9,000
  > This is only the profit matched with Sun Bear Sporting's sales to customers. The profit on goods it still holds is accelerated when it leaves the group.
- \$29,000
  > This is only the accelerated profit. Grizzly also takes \$9,000 into account under the matching rule for the 2025 goods Sun Bear Sporting sold in 2026.
- [o] \$38,000
  > \$9,000 is matched with Sun Bear Sporting's sales to customers, and the remaining \$9,000 + \$20,000 is accelerated immediately before it leaves the group.

Half of the \$18,000 deferred at the end of 2025, \$9,000, is taken into account under the matching rule when Sun Bear Sporting sells those goods to customers. When Grizzly sells the Sun Bear Sporting stock, the buying member leaves the group, so the matching rule can no longer work for the goods it still holds. The acceleration rule takes the rest, \$9,000 + \$20,000 = \$29,000, into account immediately before it leaves. Grizzly's 2026 total is \$9,000 + \$29,000 = \$38,000.

```drawing
id: FIG-TCP-00455
# Unsold goods leave with the buyer, so their profit is due
text: Bars to compare. Deferred from 2025: $18,000: $9,000 (resold: matched) and $9,000 (unsold: accelerated). Sold in 2026: $20,000 of profit: $20,000 (unsold: accelerated).
stack max=20000 Deferred from 2025: $18,000
- gray 9000 $9,000 ;; Resold: matched
- green 9000 $9,000 ;; Unsold: accelerated
stack max=20000 Sold in 2026: $20,000 of profit
- green 20000 $20,000 ;; Unsold: accelerated
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00323">

The members of the Bear Co. consolidated group have separate ordinary income totaling \$780,000 for 2026. This includes Bear Co.'s \$80,000 profit on goods sold to Cub Supply Inc., 25% of which are still in inventory, and \$40,000 of rent that Cub Supply paid Kodiak Realty Inc. and deducted. It excludes Bear Co.'s dividends of \$50,000 from Cub Supply and \$100,000 from Polar Inc., a 25%-owned domestic corporation. The members gave \$70,000 in cash to public charities. What is the group's CTI?

- \$673,000
  > This defers Bear Co.'s whole \$80,000 profit. Only the profit on goods still in Cub Supply's inventory, 25%, is deferred; the rest was earned when Cub Supply sold the goods to customers.
- \$693,200
  > This removes Kodiak Realty's \$40,000 of rent income but keeps Cub Supply's deduction. Intercompany rent cancels out by itself, so neither side is removed.
- \$725,000
  > This deducts all \$70,000 of contributions. A corporation deducts only the amount above a floor of 1% of adjusted CTI, here \$8,600.
- [o] \$733,600
  > Adjusted CTI is \$860,000. Subtract the \$61,400 charitable deduction and the \$65,000 DRD on the Polar dividend.

Start with \$780,000 and defer the profit on goods still in Cub Supply's inventory, 25% × \$80,000 = \$20,000. The rent is income to Kodiak Realty and a deduction to Cub Supply, so it needs no adjustment, and the dividend from Cub Supply is excluded. Adding the \$100,000 Polar dividend gives adjusted CTI of \$860,000. The charitable deduction is \$70,000 less the 1% floor of \$8,600, or \$61,400, under the \$86,000 cap, which leaves \$798,600. The DRD is 65% × \$100,000 = \$65,000, and the taxable income limit does not apply. CTI is \$733,600.

```drawing
id: FIG-TCP-00456
# The rent and the inside dividend need no change
text: A running total: Separate incomes, $780,000; profit in inventory, minus $20,000; Polar dividend, plus $100,000; gifts over the floor, minus $61,400; dividend deduction, minus $65,000; CTI, $733,600.
bridge h=360 min=600000 $
- (start) Separate // incomes | 780000
- Profit in // inventory | -20000
- Polar // dividend | 100000
- Gifts over // the floor | -61400
- Dividend // deduction | -65000
- (total) CTI | 733600
[phone]
table | Amount
- Separate incomes | $780,000
- Profit in inventory | (20,000)
- Polar dividend | 100,000
- Gifts over the floor | (61,400)
- Dividend deduction | (65,000)
- (total) CTI | $733,600
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00324">

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file a consolidated return for 2026. Bear Co. has \$200,000 of ordinary income, not counting a \$100,000 dividend from Polar Inc., a domestic corporation in which it owns 25%. Cub Supply has a \$280,000 ordinary loss. The group has no other items. What is the group's 2026 consolidated net operating loss?

- \$0
  > This applies the taxable income limit, which caps the DRD at 65% × \$20,000 and leaves CTI of \$7,000. The limit does not apply when the full DRD would create a consolidated NOL.
- \$30,000
  > This uses the 50% DRD. Bear Co. owns 25% of Polar, and a corporation owned 20% or more gets the 65% DRD.
- [o] \$45,000
  > CTI before the DRD is \$20,000, and the full 65% DRD of \$65,000 creates a loss, so the limit does not apply.
- \$80,000
  > This leaves out the Polar dividend, as if it were excluded like a dividend from a member. Polar is 25% owned and outside the group, so its dividend is included and gets the DRD.

The DRD is a consolidated item, computed on group totals. CTI before the DRD is \$200,000 + \$100,000 - \$280,000 = \$20,000. The full DRD, 65% × \$100,000 = \$65,000, would turn that into a \$45,000 loss. Because the full DRD creates a consolidated NOL, the taxable income limit does not apply, so the group deducts the full \$65,000 and has a \$45,000 CNOL.

```drawing
id: FIG-TCP-00457
# The full deduction creates a loss, so no limit applies
text: A table. Group income before it, With the limit: $20,000; Full deduction: $20,000. Dividends-received deduction, With the limit: (13,000); Full deduction: (65,000). Result, With the limit: $7,000; Full deduction: ($45,000).
table | With the limit | Full deduction
- Group income before it | $20,000 | $20,000
- Dividends-received deduction | (13,000) | (65,000)
- (total) Result | $7,000 | __($45,000)__
[phone]
table | Limited | Full
- Group income | $20,000 | $20,000
- Deduction | (13,000) | (65,000)
- (total) Result | $7,000 | __($45,000)__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00325">

At the start of 2026, Bear Co.'s basis in the stock of its wholly owned subsidiary Kodiak Realty Inc. is \$500,000. For 2026, Kodiak Realty has a \$300,000 taxable loss, and the other members of the group have \$200,000 of taxable income, leaving a \$100,000 CNOL, all attributed to Kodiak Realty. Kodiak Realty has no other items, allocated tax, or dividends. What is Bear Co.'s basis in the stock at the end of 2026?

- \$200,000
  > This reduces the basis by Kodiak Realty's whole \$300,000 loss. A loss reduces basis only when the group uses it, and \$100,000 of it is still a CNOL carryover.
- [o] \$300,000
  > The group used \$200,000 of Kodiak Realty's loss against the other members' income in 2026, and that amount reduces the basis.
- \$400,000
  > This reduces the basis by the \$100,000 CNOL, the part of the loss the group has not used. Basis falls by the part the group used.
- \$500,000
  > This makes no adjustment for the loss. A subsidiary's loss that the group uses reduces the parent's basis in the year it is used.

A subsidiary's taxable loss reduces the parent's basis in its stock to the extent the group uses it. Of Kodiak Realty's \$300,000 loss, \$200,000 offset the other members' 2026 income, so Bear Co.'s basis falls to \$500,000 - \$200,000 = \$300,000. The other \$100,000 is a CNOL carryover attributed to Kodiak Realty, and it reduces the basis in the year the group uses it.

```drawing
id: FIG-TCP-00458
# Only the loss that the group uses lowers the basis
text: A bar. Kodiak Realty's loss: $300,000: $200,000 (used: basis falls to $300,000) and $100,000 (carried over: not yet).
stack max=300000 Kodiak Realty's loss: $300,000
- green 200000 $200,000 ;; Used: basis falls to $300,000
- (hatch) 100000 $100,000 ;; Carried over: not yet
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00326">

After the 2026 investment adjustments, Bear Co. has a \$200,000 excess loss account in the stock of Kodiak Realty Inc., a wholly owned member of its consolidated group, spread evenly over the shares. At the end of the day on December 31, 2026, Bear Co. sells 25% of the stock to an unrelated buyer for \$50,000. What total amount does Bear Co. take into income in 2026 on the sale and because of it?

- \$50,000
  > This treats Bear Co.'s basis as zero. Basis in a member's stock can go below zero, and the excess loss account is taken into income when it is triggered.
- \$100,000
  > This is only the gain on the shares sold. Kodiak Realty also leaves the group, which triggers the excess loss account in the shares Bear Co. keeps.
- \$200,000
  > This takes the whole excess loss account into income but leaves out the \$50,000 Bear Co. realizes on the sale.
- [o] \$250,000
  > The shares sold produce \$50,000 + \$50,000 = \$100,000 of gain, and Kodiak Realty's departure triggers the \$150,000 excess loss account in the rest.

After the sale, Bear Co. owns 75% of Kodiak Realty, below the 80% test, so Kodiak Realty leaves the group at the end of the day. On the shares sold, Bear Co.'s gain is the \$50,000 price plus those shares' \$50,000 share of the excess loss account, \$100,000. Because Kodiak Realty is no longer a member, the \$150,000 excess loss account in the shares Bear Co. keeps is also taken into income. The total is \$250,000.

```drawing
id: FIG-TCP-00459
# The excess loss account in the shares it keeps comes in too
text: Bars to compare. The 25% it sells: $50,000 (price) and $50,000 (excess loss account). The 75% it keeps: $150,000 (excess loss account).
stack max=150000 The 25% it sells
- gray 50000 $50,000 ;; Price
- green 50000 $50,000 ;; Excess loss account
stack max=150000 The 75% it keeps
- green 150000 $150,000 ;; Excess loss account
```

</MultipleChoice>
