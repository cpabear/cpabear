---
uid: tcp-related-party-transactions
description: "Related party sales: constructive ownership, disallowed losses, and imputed interest. Free TCP chapter with practice questions."
---

# Related Party Transactions

## Introduction {/* #introduction */}

<Picture name="price-at-the-kitchen-table" />

Two people who share a household or a business can set prices between themselves at whatever level suits their tax returns. The Code responds with related party rules that look through the deal. A loss on a sale to a relative or a controlled company is disallowed. Gain on depreciable property sold to a controlled company becomes ordinary income. An interest-free loan is treated as if it carried interest. And an installment sale or like-kind exchange can be unwound if the related buyer resells too soon.

REG's [Gains and Losses](../../reg/property-transactions/gains-and-losses.md) chapter introduces the related party loss rule. TCP asks you to identify related parties, compute direct and constructive ownership, work out the result when property bought from a related party is later sold to an outsider, and calculate imputed interest. This chapter takes those tasks in that order and closes with planning points.

---

## Who Is Related {/* #who-is-related */}

### IRC §267(b) {/* #irc-267b */}

Section 267 is the main definition. Its list of related parties drives the loss disallowance rule and several other rules in this chapter.

| Relationship | Detail |
|---|---|
| **Family members** | Brothers and sisters (whole or half blood), spouse, ancestors (parents, grandparents), and lineal descendants (children, grandchildren) |
| **Individual and corporation** | The individual owns **more than 50%** of the value of the stock, directly or constructively |
| **Two corporations** | Members of the same controlled group, using a more-than-50% ownership test |
| **Corporation and partnership** | The same persons own more than 50% of the corporation's stock and more than 50% of the partnership's capital or profits |
| **Trusts** | A grantor and the trust's fiduciary; a fiduciary and a beneficiary of the same trust; fiduciaries of two trusts with the same grantor |
| **Tax-exempt organization** | The organization and a person who (with family) controls it |
| **Estates** | The executor and a beneficiary of the estate, except for a sale to satisfy a pecuniary bequest |

:::warning

Aunts, uncles, nieces, nephews, cousins, and in-laws are **not** related parties under §267. The family definition is narrower than most people expect, and the exam tests it.

:::

Section 267 also has a **matching rule** for expenses. When an accrual-method payer owes a deductible amount, such as salary or interest, to a related cash-method payee, the payer cannot deduct it until the payee includes it in income.

The rule matters most for year-end bonuses. An accrual-method employer normally deducts a bonus that is fixed by year-end and paid within 2½ months after it in the year it accrues, but not when the employee is related.

> **Example:** Bear Co., an accrual-method, calendar-year corporation, accrues year-end bonuses of \$50,000 to Derek, who owns all of its stock, and \$30,000 to an unrelated manager. Both bonuses are fixed on December 31, 2026, and paid on February 15, 2027, and both employees use the cash method. Bear deducts the manager's bonus in 2026, but Derek's only in 2027, the year Derek reports it.

<MultipleChoice id="MCQ-TCP-00779">

Kodiak Corp., an accrual-method, calendar-year C corporation, accrues the following 2026 bonuses, all fixed on December 31, 2026, and paid on March 1, 2027, to cash-method employees:

| Employee | Stock owned directly | Bonus |
|---|---:|---:|
| Harper, president | 45% | \$60,000 |
| Harper's husband, sales manager | 10% | 20,000 |
| Plant manager, unrelated to the owners | 0% | 40,000 |

Unrelated investors own the other 45% of Kodiak's stock. What amount of these bonuses may Kodiak deduct for 2026?

- \$0
  > This defers every bonus until it is paid. An unrelated employee's bonus that is fixed at year-end and paid within 2½ months is deductible in the year it accrues.
- [o] \$40,000
  > Only the plant manager's bonus is deductible for 2026. Harper and her husband each own 55% counting the other's shares, so their bonuses wait until 2027.
- \$60,000
  > This defers Harper's bonus but not her husband's. He owns 10% directly and 45% through his wife, so he is related to Kodiak too.
- \$120,000
  > This treats Harper and her husband as unrelated because neither owns more than 50% directly. Constructive ownership counts.

Under the §267 matching rule, an accrual-method payer cannot deduct an amount owed to a related cash-method payee until the payee includes it in income. Each spouse owns more than 50% of Kodiak counting the other's shares (45% + 10% = 55%), so the \$80,000 of bonuses to Harper and her husband is deductible in 2027, when they report it. The plant manager is unrelated, and that bonus was fixed at year-end and paid within 2½ months, so Kodiak deducts it for 2026.

```drawing
id: FIG-TCP-01086
# Kodiak waits until Harper and her husband are taxed
text: A timeline. A period: Plant manager: $40,000. A period: Harper and her husband: $80,000. March 1, 2027: All three are paid. Each amount is over the year in which Kodiak deducts it.
timeline pad=0 0..2
- year gray 0..1 2026
- year gray 1..2 2027
- span green 0..1 Plant manager: $40,000
- span gray 1..2 Harper and her husband: $80,000
- 1.17 w=420 March 1, 2027 ;; All three are paid
small Each amount is over the year in which Kodiak deducts it.
```

</MultipleChoice>

#### The Matching Rule for S Corporations {/* #the-matching-rule-for-s-corporations */}

<Picture name="bonus-not-yet-paid" />

The more-than-50% test does not limit the matching rule when the payer is an S corporation. For the matching rule alone, §267(e) treats an S corporation and **every** shareholder as related, whatever the size of the stake, counting shares owned directly or constructively. Anyone related to a shareholder under §267(b), such as a shareholder's child, is related to the corporation too. A personal service corporation is treated the same way with each employee who owns any of its stock.

Employees who own no stock and are not related to a shareholder are unaffected. An accrual-method S corporation still deducts their bonuses in the year they accrue, as long as the bonuses are fixed by year-end and paid within 2½ months after it.

> **Example:** Polar Inc., an accrual-method, calendar-year S corporation, accrues a \$15,000 bonus to Kai, who owns 2% of its stock, and a \$15,000 bonus to a manager who owns none and is unrelated to the shareholders. Both are cash-method employees, and both bonuses are fixed on December 31, 2026, and paid on January 20, 2027. Polar deducts the manager's bonus for 2026, but Kai's only for 2027, the year Kai reports it. If Polar were a C corporation other than a personal service corporation, Kai's 2% would not make him related, and Polar would deduct both bonuses for 2026.

<MultipleChoice id="MCQ-TCP-00780">

Kodiak Corp., an accrual-method, calendar-year S corporation, accrues the following 2026 bonuses, all fixed on December 31, 2026, and paid on January 15, 2027, to cash-method employees:

| Employee | Stock owned directly | Bonus |
|---|---:|---:|
| Riley | 60% | \$50,000 |
| Jordan | 5% | 20,000 |
| Jordan's daughter | 0% | 8,000 |
| Office manager, unrelated to the shareholders | 0% | 12,000 |

Unrelated investors own the other 35% of Kodiak's stock. What amount of these bonuses may Kodiak deduct for 2026?

- [o] \$12,000
  > Only the office manager is unrelated. For the matching rule, an S corporation is related to every shareholder and to every person related to a shareholder.
- \$20,000
  > This defers the shareholders' bonuses but deducts the bonus to Jordan's daughter. A person related to a shareholder, such as a child, is related to the S corporation too.
- \$40,000
  > This applies the more-than-50% test, so only Riley's bonus waits. For an S corporation, any shareholder, however small the stake, is related for the matching rule.
- \$90,000
  > This deducts every bonus because all were paid within 2½ months after year-end. That timing rule helps only employees who are not related to the corporation.

Under §267(e), an S corporation and every shareholder are related for the matching rule, whatever the size of the stake, and so is anyone related to a shareholder. Riley (60%), Jordan (5%), and Jordan's daughter, a lineal descendant of a shareholder, are all related to Kodiak, so their \$78,000 of bonuses is deductible in 2027, when they report it. The office manager owns no stock and is unrelated, and that bonus was fixed at year-end and paid within 2½ months, so Kodiak deducts \$12,000 for 2026.

```drawing
id: FIG-TCP-01087
# For an S corporation, any stake at all is enough
text: A table. Riley, Stock: 60%; Bonus: $50,000; Deducted in: 2027. Jordan, Stock: 5%; Bonus: 20,000; Deducted in: 2027. Jordan's daughter, Stock: 0%; Bonus: 8,000; Deducted in: 2027. Office manager, Stock: 0%; Bonus: 12,000; Deducted in: 2026.
table Employee | Stock | Bonus | Deducted in
- Riley | 60% | $50,000 | 2027
- Jordan | 5% | 20,000 | 2027
- Jordan's daughter | 0% | 8,000 | 2027
- Office manager | 0% | 12,000 | __2026__
[phone]
table Employee | Bonus | For
- Riley, 60% | $50,000 | 2027
- Jordan, 5% | 20,000 | 2027
- Jordan's daughter | 8,000 | 2027
- Office manager | 12,000 | __2026__
```

</MultipleChoice>

### IRC §707(b): Partnerships {/* #irc-707b-partnerships */}

<Picture name="partner-sells-to-own-firm" />

Section 707(b) applies the same idea to partnerships. A loss on a sale between a partnership and a partner who owns **more than 50%** of its capital or profits (directly or constructively) is disallowed, and so is a loss between two partnerships in which the same persons own more than 50%. Gain on a sale between those parties is ordinary income if the property is not a capital asset in the buyer's hands. Exactly 50% is not enough: a partner with half of the capital and half of the profits, and no family interests to count, can deduct a loss on a sale to the partnership at fair market value.

<MultipleChoice id="MCQ-TCP-00781">

Morgan owns a 60% capital and profits interest in Kodiak Partners. In 2027, Kodiak sells Morgan two parcels of investment land at fair market value: Parcel A, with a basis of \$100,000, for \$250,000, which Morgan will subdivide into lots to sell to customers, and Parcel B, with a basis of \$140,000, for \$100,000, which Morgan will hold as an investment. What amounts of ordinary income and deductible loss does Kodiak recognize on the sales, respectively?

- \$0; \$0
  > This treats Parcel A's gain as capital gain because the land was a capital asset to the partnership. Under §707(b), the character depends on what the property is in the buyer's hands.
- \$0; \$40,000
  > This treats both sales as if Morgan were an unrelated buyer. A partner who owns more than 50% of the capital or profits is related to the partnership.
- [o] \$150,000; \$0
  > Parcel A will be inventory in Morgan's hands, so the gain on a sale to a more-than-50% partner is ordinary, and the loss on Parcel B is disallowed.
- \$150,000; \$40,000
  > This makes the gain ordinary but deducts the loss. A loss on a sale between a partnership and a more-than-50% partner is disallowed.

Morgan's 60% interest makes her and Kodiak related under §707(b). Parcel A is not a capital asset in Morgan's hands, because she will hold it for sale to customers, so Kodiak's \$150,000 gain is ordinary income. Parcel B's \$40,000 loss is disallowed. Morgan's basis in Parcel B is her \$100,000 cost, and if she later sells it at a gain, the disallowed loss can reduce that gain, as under §267.

```drawing
id: FIG-TCP-01088
# Two parcels, one buyer, and two bad results
text: A table. Price, Parcel A: $250,000; Parcel B: $100,000. Basis, Parcel A: (100,000); Parcel B: (140,000). Gain (loss), Parcel A: 150,000; Parcel B: (40,000). On the return, Parcel A: $150,000 ordinary; Parcel B: $0.
table | Parcel A | Parcel B
- Price | $250,000 | $100,000
- Basis | (100,000) | (140,000)
- Gain (loss) | 150,000 | (40,000)
- (total) On the return | $150,000 ordinary | $0
[phone]
table | Parcel A | Parcel B
- Price | $250,000 | $100,000
- Basis | (100,000) | (140,000)
- Gain (loss) | 150,000 | (40,000)
- (total) Reported | $150,000 | $0
- Kind | Ordinary | No loss
```

</MultipleChoice>

### Constructive Ownership Under §267(c) {/* #constructive-ownership-under-267c */}

The more-than-50% tests count shares a taxpayer owns **directly** and shares the taxpayer is treated as owning **constructively** through family members and entities.

| Rule | How It Works |
|---|---|
| **Entity to owner** | Stock owned by a corporation, partnership, estate, or trust is treated as owned proportionately by its shareholders, partners, or beneficiaries |
| **Family** | An individual is treated as owning the stock owned by his or her family: siblings, spouse, ancestors, and lineal descendants |
| **Partner** | An individual who owns stock in a corporation (other than through family attribution) is also treated as owning the stock owned by his or her partners |
| **No double family attribution** | Stock attributed to someone under the family or partner rule cannot be attributed again under those rules. Stock attributed from an entity is treated as actually owned, so it can be attributed again. |

<Picture name="family-tree-two-rules" />

The stock redemption rules use a different set of attribution rules, §318, covered in [Tax Planning for C Corporations](/textbooks/tcp/entity-tax-planning/tax-planning-for-c-corporations). Its family group (spouse, children, grandchildren, and parents) leaves out siblings and grandparents, and it adds attribution from owners to entities. Use §267(c) for related party sales and §318 for redemptions.

<MultipleChoice id="MCQ-TCP-00782">

Panda Industries has 1,000 shares of stock outstanding, owned as follows:

| Owner | Shares |
|---|---:|
| Casey | 200 |
| Casey's grandfather | 100 |
| Reese, Casey's partner in Kodiak Partners | 250 |
| Reese's wife | 150 |
| Unrelated investors | 300 |

Kodiak Partners owns no Panda stock. Under the constructive ownership rules for related-party losses, what percentage of Panda's stock is Casey treated as owning?

- 20%
  > This counts only Casey's own shares. Casey is also treated as owning the shares of his family and, because he owns stock directly, of his partner.
- 30%
  > This leaves out Reese's shares. An individual who owns stock other than through family attribution is treated as owning the stock owned by his partners.
- 45%
  > This leaves out the grandfather's shares, as the §318 family rules would. Section 267 counts all ancestors as family.
- [o] 55%
  > Casey owns 20% directly, 10% through his grandfather, and 25% through his partner, Reese. The shares of Reese's wife reach Reese only by family attribution, so they cannot pass on to Casey.

Casey owns 200 shares directly. Family attribution adds his grandfather's 100 shares, because §267 counts all ancestors. Because Casey owns stock himself, not just through family attribution, the partner rule adds the 250 shares owned by Reese. Reese is treated as owning his wife's 150 shares, but stock attributed under the family rule cannot be attributed again under the family or partner rule. Casey owns 550 shares, or 55%, so he and Panda are related parties.

```drawing
id: FIG-TCP-01089
# The shares of Reese's wife never reach Casey
text: Casey: 200 shares, 550 in all: Grandfather: 100: Counts as family; Reese, a partner: 250: Counts as a partner; Reese's wife: 150: Stops with Reese.
tree
- Casey: 200 shares, 550 in all
  - Grandfather: 100 ;; Counts as family
  - Reese, a partner: 250 ;; Counts as a partner
    - Reese's wife: 150 ;; Stops with Reese
```

</MultipleChoice>

---

## Direct and Indirect Ownership Calculations {/* #direct-and-indirect-ownership-calculations */}

<Picture name="ownership-through-a-company" />

**Direct ownership** is simply the shares held in the taxpayer's own name. If Kai owns 300 of the 1,000 outstanding shares of Panda Industries, Kai's direct ownership is 30%. To test whether a taxpayer is related to a corporation, add constructive ownership to that figure and compare the total with 50%.

### Family Attribution {/* #family-attribution */}

> **Example:** Alex owns 25% of Polar Inc. Alex's spouse, Dana, owns 30%.
>
> | Source | Ownership |
> |---|---|
> | Alex (direct) | 25% |
> | Attributed from spouse Dana | 30% |
> | **Total** | **55%** |
>
> Because Alex's total exceeds 50%, Alex and Polar Inc. are related parties. A loss on a sale between them is disallowed.

Family attribution includes siblings under §267, and the no-double-attribution limit stops the chain after one step.

> **Example:** Taylor owns 30% of Honey Entertainment, and Taylor's brother Drew owns 25%. Taylor is treated as owning Drew's shares, for a total of 55%, so Taylor and Honey Entertainment are related. Taylor's spouse is treated as owning Taylor's 30%, but not Drew's 25%: those shares reached Taylor through family attribution and cannot be passed along again, and a brother-in-law is not family.

<MultipleChoice id="MCQ-TCP-00783">

Honey Entertainment has 1,000 shares of stock outstanding, owned as follows:

| Owner | Shares |
|---|---:|
| Rowan | 100 |
| Taylor, Rowan's husband | 300 |
| Drew, Taylor's brother | 250 |
| Blair, Rowan's sister | 150 |
| Unrelated investors | 200 |

Under the constructive ownership rules for related-party losses, what percentage of Honey's stock is Rowan treated as owning?

- 10%
  > This counts only Rowan's own shares. Under §267(c), she is also treated as owning the shares of her family members.
- 40%
  > This leaves out Blair's shares, as the §318 family rules would. Section 267 counts brothers and sisters as family.
- [o] 55%
  > Rowan owns 10% directly and is treated as owning her husband's 30% and her sister's 15%. Drew is her brother-in-law, not family.
- 80%
  > This adds Drew's 25% by attributing it to Taylor and then on to Rowan. Stock attributed under the family rule cannot be attributed again, and a brother-in-law is not family.

Under §267(c), an individual is treated as owning the stock of a spouse, siblings, ancestors, and lineal descendants. Rowan owns 100 shares and is treated as owning Taylor's 300 and Blair's 150, 550 shares or 55% in all, so a loss on a sale between Rowan and Honey would be disallowed. Drew's shares are attributed to Taylor, his brother, but they cannot be passed on to Rowan, and in-laws are not family.

```drawing
id: FIG-TCP-01090
# An in-law's shares stop one step short of Rowan
text: Bars to compare. Shares that count: 550 of 1,000: 100 (Rowan), 300 (husband) and 150 (sister). Shares that do not: 250 (husband's brother) and 200 (unrelated investors).
stack max=1000 Shares that count: 550 of 1,000
- dark 100 100 ;; Rowan
- green 300 300 ;; Husband
- green 150 150 ;; Sister
stack max=1000 Shares that do not
- (hatch) 250 250 ;; Husband's brother
- gray 200 200 ;; Unrelated investors
```

</MultipleChoice>

### Entity Attribution {/* #entity-attribution */}

> **Example:** Priya owns a 60% capital and profits interest in Kodiak Partners. Kodiak Partners owns 400 of the 1,000 outstanding shares of Grizzly Inc. (40%), and Priya owns another 30% of Grizzly Inc. directly.
>
> | Source | Ownership of Grizzly Inc. |
> |---|---|
> | Priya (direct) | 30% |
> | Attributed from Kodiak Partners (60% × 40%) | 24% |
> | Her partners' share of Kodiak's stock, under the partner rule (40% × 40%) | 16% |
> | **Total** | **70%** |
>
> Priya and Grizzly Inc. are related parties (70% > 50%). Because she owns Grizzly stock directly, the partner rule also gives her the stock her partners own indirectly through Kodiak, so she is treated as owning all of Kodiak's 40%. Without the partner rule she would still be related, at 54%.

<MultipleChoice id="MCQ-TCP-00784">

Panda Industries has 1,000 shares of stock outstanding. Logan owns 300 shares, and his wife, Priya, owns 100. Priya also owns a 60% capital and profits interest in Kodiak Partners, which owns 400 shares of Panda. Unrelated investors own the other 200 shares. Under the constructive ownership rules for related-party losses, what percentage of Panda's stock is Logan treated as owning?

- 30%
  > This counts only Logan's own shares. He is also treated as owning his wife's shares, including those attributed to her.
- 40%
  > This attributes Priya's own shares to Logan but not the shares she owns through Kodiak. Stock attributed from an entity is treated as actually owned, so it passes on to family.
- [o] 64%
  > Logan owns 30% directly, 10% through Priya's own shares, and 24% (60% × 40%) that Priya owns through Kodiak, which can be attributed again to him.
- 80%
  > This attributes all of Kodiak's 40% instead of Priya's 60% share of it. Entity attribution is proportionate.

Kodiak's 400 shares are attributed proportionately to its partners, so Priya is treated as owning 60% × 40% = 24% in addition to her own 10%. Stock attributed from an entity counts as actually owned and can be attributed again, so Logan, as Priya's husband, is treated as owning her 34%. With his own 30%, Logan owns 64% and is related to Panda. Only stock that reaches someone through the family or partner rule is barred from a second round.

```drawing
id: FIG-TCP-01091
# Kodiak's shares can travel two steps to Logan
text: Logan: 30% of his own, 64% in all: Priya, his wife: 10%: Family: all of it; Kodiak Partners: 40%: Her 60% share of it: 24%.
tree
- Logan: 30% of his own, 64% in all
  - Priya, his wife: 10% ;; Family: all of it
    - Kodiak Partners: 40% ;; Her 60% share of it: 24%
```

</MultipleChoice>

### Chains of Ownership {/* #chains-of-ownership */}

> **Example:** Sam owns 80% of Cub Entertainment, which owns 70% of Sloth Security. Sam's spouse, Robin, owns another 10% of Sloth Security.
>
> | Source | Ownership of Sloth Security |
> |---|---|
> | Sam (direct) | 0% |
> | Attributed from Cub Entertainment (80% × 70%) | 56% |
> | Attributed from spouse Robin | 10% |
> | **Total** | **66%** |
>
> Sam and Sloth Security are related. Cub Entertainment and Sloth Security are also related to each other, as members of the same controlled group (Cub owns more than 50% of Sloth).

The same tests apply to partnerships, using the greater of the capital interest or the profits interest.

```drawing
id: FIG-TCP-00149
# Sam has no Sloth shares and still owns 66%
text: Ownership of Sloth Security. Sam holds none of its shares but owns 80% of Cub Entertainment, which owns 70% of Sloth Security, so 56% counts as Sam's. Robin, Sam's spouse, owns 10% of Sloth Security, and all of it counts as Sam's. Together, Sam owns 66%.
svg h=500
<picture name="brown-portrait" x="90" y="150" width="160" height="150" /><text x="90" y="200" text-anchor="middle" font-weight="500">Sam</text>
<arrow x="210" y="36" width="370" class="green" text="Owns 80%" />
<picture name="theater" x="760" y="160" width="200" height="160" /><text x="760" y="214" text-anchor="middle" font-weight="500">Cub Entertainment</text>
<arrow x="940" y="36" width="390" class="green" text="Owns 70%" />
<picture name="panda-portrait" x="90" y="434" width="160" height="150" /><text x="90" y="484" text-anchor="middle" font-weight="500">Robin</text>
<arrow x="210" y="318" width="1120" class="gray" text="Owns 10%" />
<picture name="alarm-watch" x="1510" y="300" width="250" height="220" /><text x="1510" y="356" text-anchor="middle" font-weight="500">Sloth Security</text><text x="1510" y="404" text-anchor="middle" class="ax">66% is Sam's</text>
[phone]
stack max=100 Sam's part of Sloth Security: 66%
- green 56 56% ;; 80% of Cub's 70%
- dark 10 10% ;; All of Robin's shares
- (hatch) 34 34% ;; Other owners
```

:::tip[Exam Tip]

When a question gives a chain of ownership percentages, **multiply through** the chain for entity attribution, but **add in full** for family attribution: all of a family member's shares are attributed, not a proportion of them.

:::

What counts is the total at the end of the chain, not whether each step is a majority.

> **Example:** Casey owns 70% of Fox Corp., which owns 60% of Cub Corp., and no one related to Casey owns stock in either. Casey is related to Fox Corp. (70%), and Fox Corp. is related to Cub Corp. (60%). But Casey owns only 70% × 60% = **42%** of Cub Corp., so Casey and Cub Corp. are not related. A loss on a sale from Casey to Fox Corp. is disallowed, and a loss on a sale at fair market value from Casey to Cub Corp. is not. If Casey owned 90% of Fox Corp., the product would be 54%, and both losses would be disallowed.

<MultipleChoice id="MCQ-TCP-00785">

Polar Inc. has 1,000 shares of stock outstanding, owned as follows:

| Owner | Shares |
|---|---:|
| Alex | 200 |
| Blake, Alex's brother | 150 |
| Alex's uncle | 100 |
| Cub Inc., in which Alex owns 40% of the stock | 300 |
| Unrelated individuals | 250 |

Under the constructive ownership rules for related-party losses, what percentage of Polar's stock does Alex own?

- 32%
  > This leaves out Blake's shares, as the §318 family rules would. Section 267 counts brothers and sisters as family.
- [o] 47%
  > Alex owns 20% directly, 15% through his brother, and 12% (40% × 30%) through Cub Inc. His uncle's shares are not attributed to him.
- 57%
  > This attributes the uncle's 10% to Alex. Aunts, uncles, nieces, nephews, and cousins are not family under §267.
- 65%
  > This attributes all of Cub's 30% to Alex. Entity attribution is proportionate, so Alex is treated as owning 40% of Cub's shares.

Alex owns 20% directly. Family attribution adds all of his brother's 15%, and entity attribution adds his proportionate share of the Polar stock Cub owns, 40% × 30% = 12%, for a total of 47%. Stock owned by a corporation is attributed to its shareholders in proportion to their stock, with no minimum stake. The uncle is not a family member under §267. Because 47% is not more than 50%, Alex and Polar are not related parties, and §267 would not disallow a loss on a sale between them.

```drawing
id: FIG-TCP-01092
# Alex's total stops just short of half
text: A timeline. 0%. 20%. 35%. 47%. More than 50%: Related. A period: His own. A period: Brother. A period: Cub. Cub owns 30%, and 40% of that is Alex's. An uncle does not count.
timeline 0..60
- 0 w=300 0%
- 20 w=300 20%
- 35 w=300 35%
- 47 w=260 47%
- 50 ^ w=420 __More than 50%__ ;; Related
- span dark 0..20 His own
- span gray 20..35 Brother
- span green 35..47 Cub
small Cub owns 30%, and 40% of that is Alex's. An uncle does not count.
```

</MultipleChoice>

---

## Loss Disallowance (IRC §267(a)(1)) {/* #loss-disallowance-irc-267a1 */}

### The Basic Rule {/* #the-basic-rule */}

<Picture name="loss-stays-in-the-family" />

When a taxpayer sells or exchanges property **at a loss** to a related party, the loss is **disallowed**. The seller cannot deduct it now, later, or as a carryforward. The rule applies even when the sale is at fair market value and has a good business reason. One exception: a loss on a sale between two corporations in the same controlled group is deferred rather than disallowed, and the seller deducts it when the property leaves the group (§267(f)).

The **buyer** gets a limited benefit. The buyer's basis is what it paid, but if the buyer later sells the property to an **unrelated** party at a gain, the seller's disallowed loss can reduce that gain.

<MultipleChoice id="MCQ-TCP-00786">

Polar Inc. owns 80% of the stock of Grizzly Inc. In 2026, Polar sells Grizzly land with an adjusted basis of \$500,000 for its \$420,000 fair market value. In 2027, Grizzly sells the land to an unrelated buyer for \$450,000. Which of the following describes the treatment of Polar's \$80,000 loss?

- [o] Polar recognizes it in 2027, when Grizzly sells the land
  > A loss on a sale between members of a controlled group is deferred, not disallowed, and the seller recognizes it when the property leaves the group.
- Polar recognizes it in 2026, the year of the sale
  > This treats the sale as allowed because it was at fair market value. Polar and Grizzly are members of the same controlled group, so the loss is deferred.
- Grizzly uses it to reduce its own gain on the 2027 sale of the land
  > This applies the rule for a disallowed loss, which the buyer can use to reduce a later gain. Within a controlled group, the loss is deferred rather than disallowed, so it stays with Polar.
- Neither corporation can ever recognize it
  > This treats the loss as permanently disallowed. Between members of a controlled group, it is only deferred until the property leaves the group.

Section 267 generally disallows a loss on a sale to a related party, but under §267(f) a loss on a sale between two corporations in the same controlled group is deferred instead. Polar recognizes the \$80,000 loss in 2027, when Grizzly sells the land outside the group. Because the loss stays with Polar, Grizzly recognizes its own \$30,000 gain (\$450,000 - \$420,000) in full.

```drawing
id: FIG-TCP-01093
# Polar's loss waits until the land leaves the group
text: A timeline. A period: $80,000 loss: waiting. Polar sells to Grizzly. Grizzly sells outside: Polar takes its $80,000 loss.
timeline pad=0 0..2
- year gray 0..1 2026
- year gray 1..2 2027
- span gray 0.4..1.5 $80,000 loss: waiting
- 0.4 w=420 Polar sells to Grizzly
- 1.5 w=420 Grizzly sells outside ;; Polar takes its $80,000 loss
```

</MultipleChoice>

#### Indirect Sales {/* #indirect-sales */}

<Picture name="phonecall" />

Section 267 reaches a loss on a sale made "directly or indirectly" to a related party, so the sale does not have to name the relative as the buyer. In [*McWilliams v. Commissioner*](https://www.law.cornell.edu/supremecourt/text/331/694), a 1947 Supreme Court case, John McWilliams managed both his own investments and his wife's. Several times in 1940 and 1941 he told his broker to sell shares for one of them and to buy the same number of shares of the same stock for the other, at as nearly the same price as possible. Every trade went through the stock exchange, so neither spouse ever knew who was on the other side, and the one who bought got different certificates from the ones sold.

The Court still disallowed the losses. In its words, the statute is "an absolute prohibition" on losses between the members of certain groups, and it covers a sale that only passes through the market on its way from one member to another. Today a direct sale between spouses falls under §1041 (below), but the point holds for everyone on the §267 list: when one related party sells at a loss and another buys the same property back under the same plan, look at who ends up with it.

### Three Possible Outcomes on a Later Sale {/* #three-possible-outcomes-on-a-later-sale */}

| Buyer's Later Sale | Tax Treatment |
|---|---|
| **1. Gain larger than the disallowed loss** | Recognize the gain **minus** the disallowed loss |
| **2. Gain equal to or smaller than the disallowed loss** | Recognize **no gain and no loss**; the unused part of the disallowed loss is gone |
| **3. Loss** | Recognize only the buyer's own loss; the disallowed loss provides no benefit |

<Picture name="digital-coin" />

The rule applies to any property. The wash sale rule (§1091), by contrast, applies only to stock and securities, and under current law it does not reach digital assets, such as bitcoin, that are not securities. Selling cryptocurrency at a loss on an exchange and buying it back is not a wash sale, but selling it at a loss directly to a related party produces a disallowed §267 loss.

<MultipleChoice id="MCQ-TCP-00787">

In December 2026, Drew, who is not a dealer in securities or digital assets, sells the following property at a loss. Which of the losses can Drew recognize for 2026?

- [o] The loss on bitcoin sold on an exchange and bought back four days later
  > The wash sale rule applies only to stock and securities, and bitcoin is neither, so buying it back does not disallow the loss.
- The loss on Polar stock sold on an exchange and bought back four days later
  > Buying identical stock back within 30 days makes this a wash sale, so the loss is disallowed and added to the basis of the new shares.
- The loss on bitcoin sold to his brother at fair market value
  > This treats digital assets as outside §267 as well as the wash sale rule. Section 267 applies to any property, so a loss on a sale to a brother is disallowed.
- The loss on Polar stock sold to his brother at fair market value
  > A brother is a related party under §267, so the loss is disallowed, even though the sale was at fair market value.

Section 267 disallows a loss on a sale to a related party, such as a brother, whatever the property and whatever the price. The wash sale rule disallows a loss on stock or securities when substantially identical ones are bought within 30 days before or after the sale, but under current law it does not reach digital assets, such as bitcoin, that are not securities. Only the loss on the bitcoin sold on the exchange is recognized. The wash sale loss is added to the basis of the new Polar shares, and the losses on the sales to the brother can only reduce his gain if he later sells the property at a gain.

</MultipleChoice>

### Scenario 1: Gain Exceeds the Disallowed Loss {/* #scenario-1-gain-exceeds-the-disallowed-loss */}

> **Example:** Derek owns 100% of Bear Co. He sells land with a basis of \$100,000 to Bear Co. for \$70,000. Derek's \$30,000 loss is disallowed, and Bear Co.'s basis in the land is its \$70,000 cost.
>
> Bear Co. later sells the land to an unrelated buyer for \$120,000:
>
> | Item | Amount |
> |---|---|
> | Amount realized | \$120,000 |
> | Bear Co.'s basis | (\$70,000) |
> | Realized gain | \$50,000 |
> | Less: Derek's disallowed loss | (\$30,000) |
> | **Recognized gain** | **\$20,000** |

### Scenario 2: Gain Is Less Than the Disallowed Loss {/* #scenario-2-gain-is-less-than-the-disallowed-loss */}

> **Example:** Same facts, but Bear Co. sells the land for \$90,000. Its \$20,000 realized gain is fully offset by \$20,000 of the disallowed loss, so Bear Co. recognizes **no gain and no loss**. The remaining \$10,000 of the disallowed loss is permanently lost.

### Scenario 3: Loss on the Later Sale {/* #scenario-3-loss-on-the-later-sale */}

> **Example:** Same facts, but Bear Co. sells the land for \$60,000. Bear Co. recognizes its own \$10,000 loss (\$60,000 - \$70,000). Derek's \$30,000 disallowed loss provides no benefit, because it can only reduce a gain, never create or increase a loss.

```drawing
id: FIG-TCP-00150
# From $70,000 to $100,000, Bear Co. reports nothing
text: A line of what Bear Co. reports at each later sale price of the land, which cost it $70,000. Sold for $60,000, it reports its own $10,000 loss. Sold for $90,000, it reports nothing. Above $100,000, the gain is more than Derek's $30,000 disallowed loss, so sold for $120,000, it reports a $20,000 gain.
small Price of the later sale, in thousands
chart h=520 x=50..130 y=-20000..30000:10000 $ xt="60 $60, 70 $70, 80 $80, 90 $90, 100 $100, 110 $110, 120 $120" right=60
- line green 50,-20000 70,0 100,0 130,30000
- dot dark 60,-10000 at=62,-14500 ;; A $10,000 loss
- dot dark 90,0 at=86.5,4000 ;; Nothing
- dot dark 120,20000 at=101.5,20000 ;; A $20,000 gain
[phone]
small Price of the later sale, in thousands
chart h=520 x=50..130 y=-20000..30000:10000 $ xt="60 $60, 80 $80, 100 $100, 120 $120" right=30
- line green 50,-20000 70,0 100,0 130,30000
- dot dark 60,-10000 at=65,-14500 ;; $10,000 loss
- dot dark 90,0 at=80,5000 ;; Nothing
- dot dark 120,20000 at=84,21000 ;; $20,000 gain
```

:::tip[Exam Tip]

Think of the disallowed loss as a coupon the buyer holds. It can **reduce a gain** on a later sale to an unrelated party, but it can never create or increase a loss. If the buyer sells at a loss, the coupon expires worthless.

:::

<MultipleChoice id="MCQ-TCP-00788">

In 2025, Kai sold shares of Sloth Security stock with a basis of \$50,000 to his sister, Sasha, for their \$35,000 fair market value. In 2027, Sasha sells the shares to an unrelated buyer for \$28,000. What amount of loss does Sasha recognize on the 2027 sale?

- \$0
  > This treats property bought from a related party as unable to produce any loss. The buyer always recognizes her own loss; only the seller's disallowed loss is lost.
- [o] \$7,000
  > Sasha's basis is her \$35,000 cost, so she recognizes her own \$7,000 loss. Kai's disallowed loss can only reduce a gain, so it does not add to her loss.
- \$15,000
  > This is Kai's disallowed loss. It never becomes deductible by either party when the buyer later sells at a loss.
- \$22,000
  > This adds Kai's \$15,000 disallowed loss to Sasha's own loss, which is the same as using Kai's \$50,000 basis. The disallowed loss can reduce a later gain but never create or increase a loss.

Siblings are related under §267, so Kai's \$15,000 loss (\$35,000 - \$50,000) was disallowed. Sasha's basis is her \$35,000 cost. When she sells for \$28,000, she recognizes her own \$7,000 capital loss. Kai's disallowed loss could have reduced a gain on her sale, but it cannot increase a loss, so it is gone for good.

```drawing
id: FIG-TCP-01094
# Sasha's loss starts from what she paid
text: A timeline. $28,000: Resale price. $35,000: What Sasha paid. $50,000: Kai's basis. A period: $7,000 loss. A period: $15,000: gone for good.
timeline 24..54
- 28 w=420 $28,000 ;; Resale price
- 35 w=420 $35,000 ;; What Sasha paid
- 50 w=420 $50,000 ;; Kai's basis
- span green 28..35 $7,000 loss
- span gray 35..50 $15,000: gone for good
```

</MultipleChoice>

### Putting the Steps Together {/* #putting-the-steps-together */}

> **Example:** Jordan owns 40% of Ursa Security, and Jordan's mother owns another 20%. Jordan sells investment land with a basis of \$80,000 to Ursa Security for \$55,000. Two years later, Ursa Security sells the land to an unrelated buyer for \$72,000.
>
> - **Related?** Jordan owns 40% directly and 20% through family attribution from a parent, a total of 60%. Yes.
> - **Jordan's loss:** \$55,000 - \$80,000 = (\$25,000), disallowed. Ursa Security's basis is \$55,000.
> - **Ursa Security's later sale:** \$72,000 - \$55,000 = \$17,000 of realized gain. That is less than the \$25,000 disallowed loss, so Ursa Security recognizes \$0. The remaining \$8,000 of disallowed loss is gone for good.

<MultipleChoice id="MCQ-TCP-00789">

Riley owns 45% of the stock of Bear Co., and Riley's grandfather owns 10%; unrelated investors own the rest. In 2025, Riley sold investment land with an adjusted basis of \$140,000 to Bear Co. for its \$110,000 FMV. In 2027, Bear Co. sells the land to an unrelated buyer for \$165,000. What amount of loss can Riley deduct for 2025, and what amount of gain does Bear Co. recognize in 2027, respectively?

- [o] \$0; \$25,000
  > Riley is related to Bear Co. (55% with the grandfather's shares), so the \$30,000 loss is disallowed. Bear's \$55,000 gain is reduced by the disallowed loss to \$25,000.
- \$0; \$55,000
  > This disallows Riley's loss but forgets that the buyer can use it. The disallowed loss reduces Bear's gain on a later sale to an unrelated party.
- \$30,000; \$25,000
  > This lets Riley deduct the loss and also lets Bear use it, counting it twice. A loss disallowed to the seller is available only to reduce the buyer's later gain.
- \$30,000; \$55,000
  > This treats Riley and Bear as unrelated. A grandparent is an ancestor, so the grandfather's 10% is attributed to Riley, for 55% in all.

Riley owns 45% directly and 10% through family attribution from an ancestor, 55% in all, so Riley and Bear Co. are related under §267, and Riley's \$30,000 loss (\$110,000 - \$140,000) is disallowed. Bear Co.'s basis is its \$110,000 cost, so its realized gain in 2027 is \$165,000 - \$110,000 = \$55,000. Because the gain exceeds the disallowed loss, Bear recognizes \$55,000 - \$30,000 = \$25,000.

```drawing
id: FIG-TCP-01095
# Riley's lost loss covers the first $30,000 of gain
text: A timeline. $110,000: Bear's cost. $140,000: Riley's basis. $165,000: Resale price. A period: $30,000: not taxed. A period: $25,000 gain.
timeline 100..175
- 110 w=420 $110,000 ;; Bear's cost
- 140 w=420 $140,000 ;; Riley's basis
- 165 w=420 $165,000 ;; Resale price
- span gray 110..140 $30,000: not taxed
- span green 140..165 $25,000 gain
```

</MultipleChoice>

### The Buyer's Holding Period and Later Gifts {/* #the-buyers-holding-period-and-later-gifts */}

<Picture name="no-tacking-new-stopwatch" />

The buyer's benefit has two more limits. First, the buyer's holding period starts on the day it buys the property. Its basis is its own cost, not the seller's basis, so the seller's holding period does not carry over. A related buyer who resells within a year has a short-term gain, even if the seller owned the property for decades. A wash sale works differently: there the disallowed loss is added to the basis of the new shares, and the holding period of the old shares tacks on.

Second, only the original buyer can use the seller's disallowed loss, and only to reduce its gain when it sells or otherwise disposes of the property in a taxable transaction. If the buyer gives the property away, the donee takes the buyer's basis under the gift rules but gets no benefit from the disallowed loss, which is gone for good.

> **Example:** In March 2026, Ellis sells land he has held as an investment for 10 years (basis \$90,000) to his daughter, Quinn, for its \$70,000 FMV, and his \$20,000 loss is disallowed. In November 2026, Quinn sells the land to an unrelated buyer for \$95,000. Her \$25,000 realized gain is reduced by Ellis's \$20,000 loss, so she recognizes \$5,000, a short-term capital gain because she held the land only 8 months. Had Quinn instead given the land to her son, who sold it for \$95,000, he would have recognized the full \$25,000 gain.

<MultipleChoice id="MCQ-TCP-00790">

On June 1, 2026, Morgan sells his son, Casey, land that Morgan has held as an investment since 2015 (adjusted basis \$150,000) for its \$120,000 fair market value. Casey holds the land as an investment and, on March 1, 2027, sells it to an unrelated buyer for \$175,000. What amount and character of gain does Casey recognize on the sale?

- \$25,000 long-term capital gain
  > This adds Morgan's holding period to Casey's. Casey's basis is his own cost, so his holding period began on June 1, 2026.
- \$25,000 ordinary income
  > This treats the gain as ordinary because the land came from a related party. Section 1239 reaches only depreciable property sold to a controlled entity, and land is a capital asset here.
- [o] \$25,000 short-term capital gain
  > Casey's \$55,000 gain is reduced by Morgan's \$30,000 disallowed loss, and Casey has held the land only 9 months.
- \$55,000 short-term capital gain
  > This forgets Morgan's disallowed loss. Because Casey sells at a gain to an unrelated buyer, the loss reduces his gain.

Morgan's \$30,000 loss (\$120,000 - \$150,000) is disallowed because Casey is his son. Casey's basis is his \$120,000 cost, so his realized gain is \$175,000 - \$120,000 = \$55,000, which Morgan's disallowed loss reduces to \$25,000. Because Casey's basis is his cost, his holding period began when he bought the land on June 1, 2026, and he held it only 9 months, so the gain is short-term capital gain.

```drawing
id: FIG-TCP-01096
# Casey's holding period starts on the day of the sale
text: A timeline. 2015: Morgan buys. June 1, 2026: Casey buys. March 1, 2027: Casey sells. A period: Morgan's years: lost. A period: 9 months: short-term.
timeline 0..19
- 0 w=420 2015 ;; Morgan buys
- 7 w=420 June 1, 2026 ;; Casey buys
- 16 w=420 March 1, 2027 ;; Casey sells
- span gray 0..7 Morgan's years: lost
- span green 7..16 9 months: short-term
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00791">

In 2025, Pat sold shares of Panda Industries stock with a basis of \$80,000 to Pat's daughter, Jamie, for their \$50,000 fair market value. In 2026, when the shares are worth \$70,000, Jamie gives them to her son, who sells them in 2027 for \$95,000. Who can use Pat's \$30,000 disallowed loss?

- Pat, when Jamie gives the shares away
  > This treats the loss as deferred until the property leaves the family, the rule for sales between members of a controlled group of corporations. Pat's loss is disallowed.
- Jamie, as a deduction in the year of her gift
  > A gift is not a sale at a gain, and the disallowed loss can only reduce a gain. It never becomes a deduction for the buyer.
- Jamie's son, to reduce his gain on the sale
  > This lets the benefit follow the shares. Only the original buyer can use the seller's disallowed loss, and a donee cannot.
- [o] No one, since Jamie never sold the shares
  > The disallowed loss can reduce only the original buyer's gain on a sale or other taxable disposition. Jamie gave the shares away, so the loss is lost.

Pat's \$30,000 loss was disallowed because Jamie is Pat's daughter. Jamie, the original buyer, could have used it to reduce her gain on a later sale, but she made a gift instead, which produces no gain for the loss to offset. Her son takes her \$50,000 basis under the gift rules but not the benefit of Pat's loss, so on his sale he recognizes the full \$95,000 - \$50,000 = \$45,000 gain.

</MultipleChoice>

### Sales Between Spouses {/* #sales-between-spouses */}

<Picture name="couple" />

A spouse is a related party under §267, but a sale between spouses is not handled by the loss disallowance rule. Section 267(g) defers to §1041, which goes further: **no gain or loss** is recognized on any transfer of property to a spouse, or to a former spouse if the transfer is incident to divorce, whether it is a gift or a sale for full value. A transfer is incident to divorce if it occurs within 1 year after the marriage ends or is related to ending it. The rule does not apply when the spouse receiving the property is a nonresident alien.

The spouse who receives the property is treated as getting it by gift, with one difference from the usual gift rules: the basis carries over **whatever the property's value**, even when the value is below basis, and the holding period tacks on. So a loss on a sale between spouses is postponed, not lost: the buying spouse can deduct it on a later sale to an outsider.

> **Example:** Alex sells stock with a basis of \$50,000 to his wife, Dana, for its \$35,000 FMV. Alex recognizes no loss, and Dana takes his \$50,000 basis and his holding period. When Dana later sells the stock for \$30,000, she deducts a \$20,000 loss. Had Alex sold the stock to his brother, Blake, instead, Alex's \$15,000 loss would have been disallowed, and Blake, with a \$35,000 cost basis, would have deducted only \$5,000 on a sale for \$30,000.

<MultipleChoice id="MCQ-TCP-00792">

In 2026, Taylor sells shares of Grizzly Inc. stock that he bought in 2019 for \$80,000 to his wife, Rowan, for their \$55,000 fair market value. In 2027, Rowan sells the shares to an unrelated buyer for \$48,000. What loss does Taylor recognize for 2026, and what loss does Rowan recognize for 2027, respectively?

- \$0; \$7,000
  > This applies the §267 rule, which would give Rowan a cost basis. Between spouses, §1041 applies instead, and Rowan takes Taylor's \$80,000 basis.
- [o] \$0; \$32,000
  > Taylor recognizes nothing under §1041, and Rowan takes his \$80,000 basis, so her sale for \$48,000 produces a \$32,000 loss.
- \$25,000; \$7,000
  > This treats the sale as one between unrelated parties. A transfer between spouses produces no gain or loss.
- \$25,000; \$32,000
  > This lets Taylor deduct his loss and also gives Rowan his basis, counting the \$25,000 twice. Under §1041, Taylor recognizes nothing.

Section 1041 applies to a sale between spouses as well as a gift, so Taylor recognizes no loss although he received \$55,000 for stock with an \$80,000 basis. Rowan takes Taylor's \$80,000 basis, with no limit for the stock's lower value, and his holding period. When she sells for \$48,000, she recognizes an \$80,000 - \$48,000 = \$32,000 long-term capital loss. The couple loses nothing: the \$25,000 decline while Taylor held the shares and the \$7,000 decline while Rowan held them are both deducted, by Rowan in 2027.

```drawing
id: FIG-TCP-01097
# Between spouses, no part of the loss disappears
text: A timeline. $48,000: Resale price. $55,000: Rowan paid. $80,000: Taylor's basis. A period: Rowan deducts all $32,000.
timeline 44..84
- 48 w=420 $48,000 ;; Resale price
- 55 w=420 $55,000 ;; Rowan paid
- 80 w=420 $80,000 ;; Taylor's basis
- span green 48..80 Rowan deducts all $32,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00793">

Alex sells stock for its fair market value, which is less than his basis. None of his sales is required by a divorce instrument or related to ending a marriage. In which of the following sales does the buyer take Alex's adjusted basis in the stock?

- To his brother, Blake, who holds it as an investment
  > Siblings are related under §267, so Alex's loss is disallowed, but Blake's basis is his cost. Only a later gain can use Alex's loss.
- To a corporation in which he owns 80% of the stock
  > The corporation is related to Alex under §267, so his loss is disallowed, but its basis is its cost.
- [o] To his former wife, 6 months after their divorce
  > A transfer within 1 year after the marriage ends is incident to divorce, so §1041 applies, and she takes Alex's basis.
- To his former wife, 3 years after their divorce
  > A transfer more than 1 year after the divorce that is not related to ending the marriage is outside §1041. A former spouse is not related under §267, so she takes a cost basis, and Alex deducts his loss.

Section 1041 gives the buyer a carryover basis only on a transfer to a spouse or to a former spouse incident to divorce. A transfer within 1 year after the marriage ends always qualifies, so the sale 6 months after the divorce does. A sale 3 years later that is not related to ending the marriage does not, and because a former spouse is not family under §267, it is an ordinary sale. The sales to Blake and to the corporation fall under §267: Alex's losses are disallowed, and each buyer takes a cost basis.

```drawing
id: FIG-TCP-01098
# A sale within a year of the divorce always qualifies
text: A timeline. Divorce. 6 months: Basis carries over. 1 year. 3 years: Basis is the price. A period: Always. A period: Only if the sale is related to the divorce.
timeline 0..4
- 0 w=300 Divorce
- 0.5 ^ w=420 6 months ;; Basis carries over
- 1 w=300 1 year
- 3 ^ w=420 3 years ;; Basis is the price
- span green 0..1 Always
- span gray 1..4 Only if the sale is related to the divorce
```

</MultipleChoice>

---

## Gain Recharacterization: Capital to Ordinary (IRC §1239) {/* #gain-recharacterization-capital-to-ordinary-irc-1239 */}

### The Rule {/* #the-rule */}

<Picture name="own-mirror" />

Without a special rule, an owner could sell an appreciated building to his own corporation, pay tax on a capital gain, and let the corporation depreciate the stepped-up basis against ordinary income. **Section 1239** stops that: when property is sold between related persons and is **depreciable in the buyer's hands**, all of the seller's gain is **ordinary income**.

| Requirement | Detail |
|---|---|
| **Sale at a gain** | §1239 does not apply to losses (§267 handles those) |
| **Depreciable property** | The property is depreciable **by the buyer** |
| **Related persons** | Under §1239's own definition, below |

<MultipleChoice id="MCQ-TCP-00794">

Kai owns 80% of the stock of Panda Industries Inc. and 70% of the stock of Polar Inc.; unrelated investors own the rest of each. In 2027, Panda sells Polar a warehouse, excluding land, for \$650,000, and Polar will depreciate it in its business. Panda's cost for the building was \$500,000, and it has claimed \$200,000 of straight-line depreciation. What amount of Panda's gain on the building is ordinary income?

- \$40,000
  > This is the §291 amount, 20% of the depreciation, which would apply on a sale to an unrelated buyer. Here the buyer is related.
- \$70,000
  > This applies the §291 percentage to the whole gain. Section 291 uses the lesser of the gain or the depreciation, and in any case §1239 governs this sale.
- \$200,000
  > This treats the depreciation as fully recaptured, as §1245 would. Section 1239 goes further and makes the whole gain ordinary.
- [o] \$350,000
  > Panda and Polar are both controlled by Kai, so they are related persons under §1239, and the building is depreciable in Polar's hands. All of the gain is ordinary.

Panda's adjusted basis is \$500,000 - \$200,000 = \$300,000, so its gain is \$350,000. Two entities controlled by the same person are related under §1239, and Kai owns more than 50% of each. Because the building will be depreciable by Polar, the entire gain, including the \$150,000 of appreciation above Panda's cost, is ordinary income. Without §1239, only the \$40,000 §291 amount would be ordinary, and the other \$310,000 would be §1231 gain.

```drawing
id: FIG-TCP-01099
# The same sale, to a stranger and to Polar
text: Bars to compare. To a stranger: $40,000 (ordinary) and $310,000 (Section 1231 gain). To Polar, which Kai also controls: $350,000 (all of it ordinary income).
stack max=350000 To a stranger
- dark 40000 $40,000 ;; Ordinary
- gray 310000 $310,000 ;; Section 1231 gain
stack max=350000 To Polar, which Kai also controls
- green 350000 $350,000 ;; All of it ordinary income
```

</MultipleChoice>

### Related Persons Under §1239 {/* #related-persons-under-1239 */}

| Relationship | §1239 Applies? |
|---|---|
| A person and a **controlled entity**: more than 50% of the value of a corporation's stock, or of a partnership's capital or profits, counting constructive ownership | Yes |
| Two entities controlled by the same person | Yes |
| A taxpayer and a trust in which the taxpayer or the taxpayer's spouse is a beneficiary (other than a remote contingent interest) | Yes |
| An executor and a beneficiary of the estate (except for a pecuniary bequest) | Yes |
| Siblings, parents, or children selling directly to each other | No |
| Spouses | Not needed: transfers between spouses are nontaxable under §1041 |

:::info

Control is measured with the §267(c) attribution rules (other than the partner rule). A parent who sells depreciable property to a corporation owned entirely by the parent's child is selling to a controlled entity, because the parent constructively owns the child's shares.

:::

> **Example:** Quinn owns 100% of Salmon Entertainment and sells it a building for \$500,000. Quinn's adjusted basis is \$350,000, and Salmon Entertainment will depreciate the building in its business. Without §1239, much of the \$150,000 gain could have been §1231 gain taxed at capital gain rates. Because the buyer is Quinn's controlled entity and the building is depreciable in its hands, the entire **\$150,000 gain is ordinary income**.

> **Example:** Ellis sells a business computer (cost \$6,000, adjusted basis \$2,000) to Ellis's sibling, Lee, for \$5,000, and Lee uses it in a sole proprietorship. Siblings are related under §267 but **not** under §1239, because no entity is involved. The \$3,000 gain keeps its normal character, which here is ordinary income anyway under §1245, because it is less than the \$4,000 of depreciation taken.

```drawing
id: FIG-TCP-00151
# Quinn's whole gain turns ordinary
text: Two questions in order about Quinn's sale of a building to Salmon Entertainment. Can the buyer depreciate it? If not, the gain keeps its character. Is the buyer a controlled entity? If not, the gain keeps its character. Both answers are yes, so all $150,000 of the gain is ordinary income.
stairs
- Can the buyer // depreciate it? | No > The gain keeps // its character
- Is the buyer // a controlled entity? | No > The gain keeps // its character
- (end) All $150,000 // is ordinary
```

<MultipleChoice id="MCQ-TCP-00795">

Harper owns 20% of the stock of Kodiak Corp., Harper's son owns 35%, and unrelated investors own the rest. Harper sells Kodiak a building and its land from her sole proprietorship, and Kodiak will use the building in its business. The price allocates \$330,000 to the building, whose adjusted basis is \$210,000 after \$90,000 of straight-line depreciation, and \$70,000 to the land, which equals its basis. What amount of ordinary income does Harper recognize on the sale?

- \$0
  > This treats Kodiak as unrelated, so the gain is §1231 gain with no §1250 recapture. Harper's son's shares are attributed to her, giving her 55% of Kodiak.
- \$18,000
  > This applies §291, which makes 20% of the depreciation ordinary only when a corporation sells real property. Harper is an individual, and §1239 applies in any case.
- \$90,000
  > This treats the part of the gain that reflects depreciation as ordinary. For an individual that part is unrecaptured §1250 gain, still capital, but here §1239 makes the whole gain ordinary.
- [o] \$120,000
  > Harper owns 55% of Kodiak counting her son's shares, so Kodiak is her controlled entity, and §1239 makes the entire \$120,000 gain on the depreciable building ordinary.

Section 1239 measures control with the §267(c) attribution rules: Harper owns 20% directly and 35% through her son, 55% in all, so Kodiak is her controlled entity. The building is depreciable in Kodiak's hands, so all of Harper's \$330,000 - \$210,000 = \$120,000 gain on it is ordinary income, not §1231 gain. The land produces no gain or loss, and §1239 would not reach it anyway, because land is not depreciable.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00796">

Priya owns 20% of the stock of Grizzly Inc. Kendall, her unrelated partner in Kodiak Partners, owns 35%, unrelated investors own the rest, and Kodiak owns none. Priya sells Grizzly two assets used in her sole proprietorship: land, at a \$30,000 loss, and a building that Grizzly will depreciate, at a \$100,000 gain, on which she claimed \$60,000 of straight-line depreciation. What amount of loss can Priya deduct, and what amount of ordinary income does she recognize, respectively?

- [o] \$0; \$0
  > The partner rule gives Priya 55% for §267, so the loss is disallowed. Section 1239 ignores the partner rule, so at 20% Grizzly is not her controlled entity, and the gain stays §1231 gain.
- \$0; \$60,000
  > This treats the depreciation as recaptured. A building depreciated straight-line has no §1250 recapture; for an individual, that part of the gain is unrecaptured §1250 gain.
- \$0; \$100,000
  > This uses the partner rule for §1239 as well. Control under §1239 is measured without the partner rule, so Priya owns only 20%.
- \$30,000; \$0
  > This ignores the partner rule for §267. Priya owns stock directly, so she is treated as owning the stock of her partner, 55% in all.

For §267, an individual who owns stock directly is treated as owning the stock owned by his or her partners, so Priya owns 20% + 35% = 55% of Grizzly, and her \$30,000 loss on the land is disallowed. Section 1239 measures control with the §267(c) rules other than the partner rule, so Priya owns only 20%, Grizzly is not her controlled entity, and §1239 does not apply. Her \$100,000 gain on the building has no §1250 recapture, so it is §1231 gain, of which \$60,000 is unrecaptured §1250 gain.

```drawing
id: FIG-TCP-01100
# A partner's stock counts for one rule and not the other
text: A table. Priya, Section 267: 20%; Section 1239: 20%. Kendall, her partner, Section 267: 35%; Section 1239: Not counted. Priya's total, Section 267: 55%; Section 1239: 20%. Related?, Section 267: Yes; Section 1239: No.
table Who owns Grizzly | Section 267 | Section 1239
- Priya | 20% | 20%
- Kendall, her partner | 35% | Not counted
- (total) Priya's total | 55% | 20%
- Related? | Yes | No
[phone]
table Section | 267 | 1239
- Priya | 20% | 20%
- Her partner | 35% | 0%
- (total) Total | 55% | 20%
- Related? | Yes | No
```

</MultipleChoice>

---

## Imputed Interest (IRC §7872 and §1274) {/* #imputed-interest-irc-7872-and-1274 */}

### Overview {/* #overview */}

<Picture name="interest-free-for-daughter" />

When related parties make a loan or a seller-financed sale at a **below-market** interest rate, or with no interest at all, the Code **imputes** interest at the **applicable federal rate (AFR)**. Without this rule, a parent could make a large interest-free loan instead of a taxable gift, and a seller could raise the price and drop the interest, converting ordinary interest into capital gain.

### Applicable Federal Rates {/* #applicable-federal-rates */}

The IRS publishes AFRs monthly in three categories:

| Loan Term | AFR Category |
|---|---|
| 3 years or less (and demand loans) | Short-term AFR |
| More than 3 years, up to 9 years | Mid-term AFR |
| More than 9 years | Long-term AFR |

A question will give you the rate. You need to know which category applies and how to compute the imputed interest.

### Below-Market Loans (IRC §7872) {/* #below-market-loans-irc-7872 */}

Section 7872 treats the lender as if it charged the AFR and then transferred the forgone interest to the borrower, who paid it back as interest. What that deemed transfer is called depends on the relationship:

| Loan Type | Deemed Transfer to the Borrower | Deemed Interest |
|---|---|---|
| **Gift loan** (for example, parent to child) | A **gift** from lender to borrower | Interest income to the lender; possibly deductible by the borrower |
| **Compensation-related loan** (employer to employee) | **Compensation** to the employee, deductible by the employer | Interest income to the employer |
| **Corporation-to-shareholder loan** | A **dividend** to the shareholder (to the extent of E&P) | Interest income to the corporation |
| **Shareholder-to-corporation loan** | A **contribution to capital** by the shareholder | Interest income to the shareholder; interest expense for the corporation |
| **Tax avoidance loan** | Depends on the facts | Interest income to the lender |

For a **demand loan** (payable whenever the lender asks), imputed interest is computed each year:

$$
\text{Imputed Interest} = \text{Loan Principal} \times (\text{AFR} - \text{Stated Rate})
$$

For a **term loan** (with a fixed repayment date) that is not a gift loan, the lender is treated as transferring, on the date of the loan, the excess of the amount loaned over the **present value** of the required payments, discounted at the AFR. That excess is then treated as original issue discount, interest that accrues over the term of the loan. A gift term loan is taxed like a demand loan for income tax purposes, but for gift tax purposes the gift is that same up-front excess.

> **Example:** On January 1, Pat lends \$200,000 to Pat's adult child Jamie as a demand loan at 1% interest. The short-term AFR is 5%.
>
> | Item | Amount |
> |---|---|
> | Loan principal | \$200,000 |
> | AFR minus stated rate | 5% - 1% = 4% |
> | **Imputed interest** | **\$8,000** |
>
> - Pat is treated as making an **\$8,000 gift** to Jamie (which may be covered by the annual gift tax exclusion).
> - Jamie is treated as paying **\$8,000 of interest** to Pat, deductible only if it qualifies (for example, as investment interest or home mortgage interest).
> - Pat reports **\$10,000 of interest income**: the \$2,000 actually received plus the \$8,000 imputed.

```drawing
id: FIG-TCP-00152
# An $8,000 gift that comes back as interest
text: Pat's $200,000 loan to Jamie at 1%, when the federal rate is 5%. Pat is treated as making a gift of $8,000 to Jamie, and Jamie as paying $8,000 of interest back to Pat. With the $2,000 of interest actually received, Pat reports $10,000 of interest income.
svg h=320
<picture name="polar-clerk" x="95" y="176" width="190" height="172" /><text x="95" y="226" text-anchor="middle" font-weight="500">Pat</text><text x="0" y="306" class="ax">Pat reports $10,000 of interest: $8,000 and the $2,000 received</text>
<arrow x="240" y="8" width="1200" class="green" text="A gift of $8,000" />
<arrow x="240" y="108" width="1200" way="back" class="gray" text="Interest of $8,000" />
<picture name="brown-portrait" x="1585" y="176" width="190" height="172" /><text x="1585" y="226" text-anchor="middle" font-weight="500">Jamie</text>
[phone]
svg h=320 w=760
<picture name="polar-clerk" x="68" y="160" width="136" height="130" /><text x="68" y="206" text-anchor="middle" font-weight="500">Pat</text>
<arrow x="160" y="4" width="440" class="green" text="$8,000 gift" />
<arrow x="160" y="104" width="440" way="back" class="gray" text="$8,000 interest" />
<picture name="brown-portrait" x="692" y="160" width="136" height="130" /><text x="692" y="206" text-anchor="middle" font-weight="500">Jamie</text>
<text x="0" y="264" class="ax">Pat reports $10,000 of interest:</text><text x="0" y="308" class="ax">$8,000 and the $2,000 received</text>
```

<MultipleChoice id="MCQ-TCP-00797">

On January 1, 2027, Bear Co., a C corporation with ample earnings and profits, lends \$250,000 to Jordan, who owns 70% of its stock, as an interest-free demand loan. The loan is outstanding all year. The applicable federal rates for 2027 are 4% short-term, 5% mid-term, and 6% long-term; ignore compounding. By what amount does the loan increase Bear's 2027 taxable income?

- \$0
  > This treats the forgone interest as deductible by Bear, as it would be on a loan to an employee. On a loan to a shareholder, the deemed transfer is a dividend, which Bear cannot deduct.
- [o] \$10,000
  > Bear is treated as receiving \$10,000 of interest at the short-term rate, and the matching deemed dividend to Jordan is not deductible.
- \$12,500
  > This uses the mid-term rate. A demand loan uses the short-term AFR.
- \$20,000
  > This counts the deemed dividend as income to Bear as well. Bear pays the dividend, so only the interest is income to it.

A corporation-to-shareholder loan of more than \$10,000 at below the AFR is recast. For a demand loan, the forgone interest is computed each year at the short-term AFR: \$250,000 × 4% = \$10,000. Bear is treated as paying Jordan a \$10,000 dividend, which it cannot deduct, and Jordan as paying it back as interest, which is income to Bear, so Bear's taxable income rises by \$10,000. Jordan reports a \$10,000 dividend and \$10,000 of interest expense, deductible only if it qualifies, for example as investment interest.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00798">

On January 1, 2027, Riley, who owns 60% of the stock of Grizzly Inc., lends Grizzly \$300,000 as an interest-free demand loan to help it buy equipment. The loan is outstanding all year. The applicable federal rates for 2027 are 4% short-term, 5% mid-term, and 6% long-term; ignore compounding. What amount of interest income does Riley report for 2027, and by what amount does the loan increase her basis in her Grizzly stock, respectively?

- \$0; \$0
  > This treats §7872 as reaching only loans to shareholders, employees, and family members. A below-market loan from a shareholder to her corporation is recast too.
- \$0; \$12,000
  > This records the contribution to capital but not the interest. Grizzly is treated as paying the forgone interest back to Riley, which is interest income to her.
- \$12,000; \$0
  > This reports the interest but treats the deemed transfer as a gift or an expense. On a loan from a shareholder to the corporation, it is a contribution to capital, which increases her stock basis.
- [o] \$12,000; \$12,000
  > Riley is treated as contributing the \$12,000 of forgone interest to Grizzly's capital, which adds to her stock basis, and Grizzly as paying it back to her as interest.

A demand loan's forgone interest is computed each year at the short-term AFR: \$300,000 × 4% = \$12,000. On a shareholder-to-corporation loan, the shareholder is treated as transferring that amount to the corporation as a contribution to capital, which increases the basis of her stock, and the corporation as paying it back as interest. Riley reports \$12,000 of interest income, and Grizzly deducts \$12,000 of interest expense.

</MultipleChoice>

#### Gift Loans {/* #gift-loans */}

<Picture name="elder-bears" />

The idea that a free loan is a gift came from the courts first. In [*Dickman v. Commissioner*](https://www.law.cornell.edu/supremecourt/text/465/330), decided by the Supreme Court in 1984, Paul and Esther Dickman had lent money to their son, Lyle, and to a family farm corporation from 1971 to 1976. Nearly all of the loans were payable on demand with no interest. The balances rose and fell: Lyle owed his father between about \$145,000 and \$343,000. The family argued that a loan that has to be paid back is not a gift. The Court held that the gift was not the principal but the use of it: the parents had made taxable gifts of "the reasonable value of the use of the money lent". Congress enacted §7872 later that year, and it puts a figure on that value.

When a gift loan is payable on demand, there is a gift for each year that it is outstanding. When it has a fixed term, the whole gift comes on the day the loan is made, while the interest income still comes a year at a time.

> **Example:** On January 1, 2026, Ellis lends his daughter, Quinn, \$240,000 with no interest, all of it due in 5 years. The mid-term AFR is 5% (compounded annually here for simplicity).
>
> | Step | Amount |
> |---|---:|
> | Amount lent | \$240,000 |
> | Less: present value of \$240,000 due in 5 years at 5% (\$240,000 ÷ 1.27628) | (188,046) |
> | **Gift on January 1, 2026** | **\$51,954** |
> | Less: annual exclusion for 2026 | (19,000) |
> | **Taxable gift** | **\$32,954** |
>
> Ellis files a gift tax return for 2026, although his lifetime exemption probably covers the tax. For income tax, he reports \$240,000 × 5% = \$12,000 of imputed interest for each year that the loan is outstanding. Had the loan been payable on demand, with a short-term AFR of 4%, the gift for 2026 would have been only \$240,000 × 4% = \$9,600, which the annual exclusion covers.

```drawing
id: FIG-TCP-01195
# A fixed term puts the whole gift in the first year
text: Ellis's gifts to Quinn on a $240,000 loan with no interest. If the loan is due on demand, the gift is $9,600 in each year, if the rate stays at 4%. If it is due in five years, the gift is $51,954 in Year 1, at 5%, and nothing in the later years.
columns h=380 $
- (legend) gray Due on demand
- (legend) green Due in five years
- Year 1 | 9600 | 51954
- Year 2 | 9600 | 0
- Year 3 | 9600 | 0
- Year 4 | 9600 | 0
- Year 5 | 9600 | 0
[phone]
table The gift in | Due on demand | Due in 5 years
- Year 1 | $9,600 | __$51,954__
- Year 2 | 9,600 | 0
- Year 3 | 9,600 | 0
- Year 4 | 9,600 | 0
- Year 5 | 9,600 | 0
```

#### Loans to Employees {/* #loans-to-employees */}

<Picture name="boss" />

For a compensation-related loan, the two deemed transfers usually cancel out for the employer. The forgone interest is treated as paid to the employee as compensation, which the employer deducts, and then paid back by the employee as interest, which the employer reports as income. The employer's taxable income does not change.

The employee does not come out even. The deemed compensation is taxable, but the deemed interest is deductible only if it qualifies under the usual rules, for example as investment interest or home mortgage interest. When the employee uses the money for personal purposes, the interest is nondeductible personal interest, so the employee's taxable income rises by the full amount of the forgone interest. Loans to an employee that total \$10,000 or less generally escape the rule under the de minimis exception below.

> **Example:** On January 1, 2027, Bear Co. lends Logan, an employee who owns none of its stock, \$100,000 as an interest-free demand loan, which Logan uses to pay personal debts. The short-term AFR is 4%. Bear is treated as paying Logan \$4,000 of compensation, which it deducts, and receiving \$4,000 of interest income, so its taxable income does not change. Logan reports \$4,000 of compensation and cannot deduct the \$4,000 of personal interest, so his taxable income rises by \$4,000.

<MultipleChoice id="MCQ-TCP-00799">

On January 1, 2027, Grizzly Inc. makes a \$150,000 interest-free demand loan to Casey, an employee who owns no Grizzly stock and is not related to its owners. Casey uses it to buy a used car for personal use. The loan is outstanding all year. The applicable federal rates for 2027 are 4% short-term, 5% mid-term, and 6% long-term; ignore compounding. By what amounts does the loan increase Grizzly's and Casey's 2027 taxable income, respectively?

- \$0; \$0
  > This lets Casey deduct the deemed interest against the deemed compensation. Interest on a loan used to buy a personal car is nondeductible personal interest.
- [o] \$0; \$6,000
  > Grizzly's compensation deduction offsets its \$6,000 of interest income, while Casey reports \$6,000 of compensation and cannot deduct the interest.
- \$0; \$7,500
  > This uses the mid-term AFR. A demand loan uses the short-term AFR.
- \$6,000; \$6,000
  > This treats the deemed transfer as a dividend, which Grizzly could not deduct. On a loan to an employee who owns no stock, it is compensation, which Grizzly deducts.

The forgone interest on a demand loan is computed at the short-term AFR: \$150,000 × 4% = \$6,000. Because the loan is compensation-related, Grizzly is treated as paying Casey \$6,000 of compensation, which it deducts, and Casey as paying it back as interest, which is income to Grizzly, so Grizzly's taxable income does not change. Casey reports \$6,000 of compensation, and because the loan paid for a personal car, the \$6,000 of interest is nondeductible personal interest. (The deduction for car loan interest covers only new cars.)

```drawing
id: FIG-TCP-01101
# The same $6,000 goes to Casey and comes back
text: A table. As pay, Grizzly: ($6,000); Casey: $6,000. Back as interest, Grizzly: 6,000; Casey: 0. Taxable income, Grizzly: $0; Casey: $6,000. Casey's interest is personal, so it is not deductible.
table | Grizzly | Casey
- As pay | ($6,000) | $6,000
- Back as interest | 6,000 | 0
- (total) Taxable income | $0 | $6,000
small Casey's interest is personal, so it is not deductible.
```

</MultipleChoice>

#### Term Loans to Shareholders {/* #term-loans-to-shareholders */}

<Picture name="shareholder-term-loan" />

A term loan that is not a gift loan is taxed differently from a demand loan: the whole benefit of the low rate is counted on the day the loan is made, and the interest is spread over the term. On the loan date, the lender is treated as transferring to the borrower the excess of the amount loaned over the present value of the required payments, discounted at the AFR for the loan's term. On a loan to a shareholder, that excess is a dividend (to the extent of E&P) in the year the loan is made. The same excess is original issue discount, which the lender reports as interest income as it accrues over the term at a constant yield: each year's interest is the AFR times the loan's balance at the start of the year, a balance that grows as interest accrues.

> **Example:** On January 1, 2027, Panda Industries, a C corporation with ample E&P, lends \$500,000 to Reese, who owns 80% of its stock. The loan is interest-free, and the whole amount is due on December 31, 2029. The short-term AFR is 4%, compounded annually for simplicity, and the present value of \$1 for three periods at 4% is 0.888996.
>
> 1. **Present value of the payment:** \$500,000 × 0.888996 = \$444,498
> 2. **Reese's dividend in 2027:** \$500,000 - \$444,498 = **\$55,502**
> 3. **Panda's interest income:** \$444,498 × 4% = \$17,780 in 2027, \$18,491 in 2028, and \$19,231 in 2029, which add up to the \$55,502
>
> Reese is treated as paying that interest, deductible only if it qualifies.

<MultipleChoice id="MCQ-TCP-00800">

On January 1, 2027, Kodiak Corp., a C corporation with ample earnings and profits, lends \$300,000 to Harper, who owns 60% of its stock. The loan is interest-free, and the whole amount is due on December 31, 2029. The applicable federal rates, compounded annually for simplicity, and the present value of \$1 for three periods at each rate are:

| AFR | Rate | Present value of \$1, three periods |
|---|---:|---:|
| Short-term | 4% | 0.888996 |
| Mid-term | 5% | 0.863838 |

What amount of dividend income does Harper report for 2027 because of the loan?

- \$10,668
  > This is Kodiak's 2027 interest income on the loan, the first year's accrual of the discount. The dividend is the whole discount, transferred on the day the loan is made.
- \$12,000
  > This computes a year's forgone interest, as for a demand loan. A term loan that is not a gift loan is recast up front, at the excess of the amount loaned over its present value.
- [o] \$33,301
  > The loan's \$300,000 exceeds the \$266,699 present value of the payment at the short-term AFR by \$33,301, which Harper is treated as receiving as a dividend on the loan date.
- \$36,000
  > This adds up 3 years of forgone interest without discounting. The up-front transfer is the excess of the amount loaned over the present value of the payment.

A 3-year term loan takes the short-term AFR. The \$300,000 payment due in 3 years has a present value of \$300,000 × 0.888996 = \$266,699, so on January 1, 2027, Kodiak is treated as transferring \$300,000 - \$266,699 = \$33,301 to Harper, a dividend because she is a shareholder and Kodiak has ample E&P. The same \$33,301 is original issue discount, which Kodiak reports as interest income over the 3 years, starting with \$266,699 × 4% = \$10,668 in 2027.

```drawing
id: FIG-TCP-01102
# What the loan is worth, and what Harper is given
text: A bar. The $300,000 that Kodiak lends: $266,699 (present value of the repayment) and $33,301 (dividend).
stack max=300000 The $300,000 that Kodiak lends
- gray 266699 $266,699 ;; Present value of the repayment
- green 33301 $33,301 ;; Dividend
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00801">

On January 1, 2027, Polar Inc. lends \$400,000 to Kai, who owns 90% of its stock. The loan is interest-free, and the whole amount is due on December 31, 2029. The short-term AFR is 5%, compounded annually for simplicity, and the present value of \$1 for three periods at 5% is 0.863838. What amount of interest income does Polar report for 2027 because of the loan?

- [o] \$17,277
  > The discount accrues at a constant yield, so 2027's interest is 5% of the \$345,535 present value at the start of the year.
- \$18,155
  > This spreads the \$54,465 discount evenly over 3 years. Original issue discount accrues at a constant yield, so less of it falls in the first year.
- \$20,000
  > This computes a year's forgone interest on the full \$400,000, as for a demand loan. A term loan's discount accrues on its present value.
- \$54,465
  > This reports the whole discount in the year of the loan. Kai's deemed distribution comes up front, but Polar's interest income accrues over the term.

The payment's present value is \$400,000 × 0.863838 = \$345,535, so the loan carries \$54,465 of original issue discount, which Kai is treated as receiving as a distribution on January 1, 2027. Polar reports the discount as interest income as it accrues at the 5% AFR on the growing balance: \$345,535 × 5% = \$17,277 in 2027, \$18,141 in 2028, and the remaining \$19,047 in 2029.

```drawing
id: FIG-TCP-01103
# The discount turns into interest a year at a time
text: A running total: Present value, $345,535; 2027, plus $17,277; 2028, plus $18,141; 2029, plus $19,047; repaid, $400,000.
bridge h=360 min=320000 $
- (start) Present // value | 345535
- 2027 | +17277
- 2028 | +18141
- 2029 | +19047
- (total) Repaid | 400000
small The columns start at $320,000.
[phone]
table | Amount
- Present value | $345,535
- 2027 | 17,277
- 2028 | 18,141
- 2029 | 19,047
- (total) Repaid | $400,000
```

</MultipleChoice>

### De Minimis Exceptions {/* #de-minimis-exceptions */}

| Exception | Threshold | Condition |
|---|---|---|
| **Gift loans between individuals** | Total outstanding loans between the two of **\$10,000 or less** | No imputed interest, unless the loan is used to buy or carry income-producing assets |
| **Gift loans between individuals: investment income cap** | Total outstanding loans of **\$100,000 or less** | For income tax, imputed interest is limited to the borrower's **net investment income** for the year, and is treated as **\$0** if that income is \$1,000 or less; the gift is still the full forgone interest. Not available if tax avoidance is a principal purpose |
| **Compensation-related and corporation-shareholder loans** | Total outstanding loans of **\$10,000 or less** | No imputed interest, unless tax avoidance is a principal purpose |

> **Example:** Morgan lends \$8,000 interest-free to his son Casey, who uses it for living expenses. Because total gift loans between them do not exceed \$10,000 and the money is not used for income-producing assets, no interest is imputed.

> **Example:** Harper lends \$60,000 interest-free to her daughter Reese, whose net investment income for the year is \$750. The loan exceeds \$10,000 but not \$100,000, so imputed interest is capped at Reese's net investment income. Because that income is \$1,000 or less, it is treated as \$0, and no interest is imputed for income tax this year.

```drawing
id: FIG-TCP-00153
# The size of the loan decides the interest
text: Three family loans at low or no interest. Morgan lends Casey $8,000, which is $10,000 or less, so no interest is imputed. Harper lends Reese $60,000, which is $100,000 or less, so the interest is capped at Reese's investment income of $750, which counts as $0. Pat lends Jamie $200,000, which is over $100,000, so the full $8,000 is imputed.
small The loan, and the interest that is imputed
columns h=440 $
- gray Morgan // No interest | 8000
- gray Harper // Capped at $0 | 60000
- green Pat // All $8,000 | 200000
[phone]
table The loan | Interest
- Morgan, $8,000 | None
- Harper, $60,000 | $0
- Pat, $200,000 | $8,000
```

<MultipleChoice id="MCQ-TCP-00802">

On January 1, 2027, Pat lends \$90,000 to Pat's daughter, Jamie, as a demand loan at 1% interest, and Jamie pays the \$900 of interest on December 31. Jamie uses the money toward a home. The short-term AFR is 5% for all of 2027; ignore compounding. Jamie's net investment income for 2027 is \$1,800, and the loan has no tax avoidance purpose. What amount of interest income does Pat report for 2027?

- \$900
  > This reports only the interest Jamie paid. The loan exceeds \$10,000, so interest at the AFR is imputed, limited by Jamie's net investment income.
- \$1,800
  > This is the imputed interest alone. Pat also reports the \$900 of interest Jamie actually paid.
- [o] \$2,700
  > Pat reports the \$900 actually paid plus \$1,800 of imputed interest: the \$3,600 of forgone interest, capped at Jamie's \$1,800 of net investment income.
- \$4,500
  > This imputes the full \$3,600 of forgone interest. For a gift loan of \$100,000 or less, imputed interest is limited to the borrower's net investment income.

Forgone interest is \$90,000 × (5% - 1%) = \$3,600. Because this gift loan between individuals is more than \$10,000 but not more than \$100,000, the interest imputed for income tax is limited to Jamie's net investment income of \$1,800, which is more than \$1,000, so the limit does not reduce it to zero. Jamie is treated as paying Pat \$1,800 of interest, and Pat's interest income is \$900 + \$1,800 = \$2,700. The limit applies only for income tax: for gift tax, Pat is treated as giving Jamie the full \$3,600 of forgone interest.

```drawing
id: FIG-TCP-01104
# Jamie's small investment income limits Pat's interest
text: Bars to compare. Forgone interest: $3,600, all of it a gift: $1,800 (imputed: Jamie's net investment income) and $1,800 (over the limit). Pat's interest income: $2,700: $900 (paid) and $1,800 (imputed).
stack max=3600 Forgone interest: $3,600, all of it a gift
- green 1800 $1,800 ;; Imputed: Jamie's net investment income
- (hatch) 1800 $1,800 ;; Over the limit
stack max=3600 Pat's interest income: $2,700
- gray 900 $900 ;; Paid
- green 1800 $1,800 ;; Imputed
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00803">

On January 1, 2027, Morgan makes a \$9,000 interest-free demand loan to his son, Casey, who uses it to buy dividend-paying stock. It is the only loan between them, is outstanding all year, and has no tax avoidance purpose. The AFR for 2027 is 5% short-term and 6% mid-term; ignore compounding. Casey's net investment income for 2027 is \$1,500. What amount of interest income does Morgan report for 2027 from the loan?

- \$0
  > This applies the \$10,000 de minimis exception. It does not cover a gift loan used to buy or carry income-producing assets, such as dividend-paying stock.
- [o] \$450
  > The forgone interest at the short-term AFR is \$450, and Casey's \$1,500 of net investment income is more than that, so the cap does not reduce it.
- \$540
  > This uses the mid-term AFR. A demand loan uses the short-term AFR.
- \$1,500
  > This imputes Casey's net investment income. For a gift loan of \$100,000 or less, net investment income only caps the imputed interest, and the \$450 of forgone interest is below the cap.

The \$10,000 de minimis exception for gift loans between individuals does not apply, because Casey used the loan to buy income-producing assets. The loan is not over \$100,000, so the imputed interest is limited to Casey's net investment income, \$1,500, which is more than \$1,000. The forgone interest is \$9,000 × 5% = \$450, below that limit, so Morgan is treated as giving Casey \$450, which Casey pays back as interest, and Morgan reports \$450 of interest income.

```drawing
id: FIG-TCP-01105
# A $9,000 loan is small, but it bought stock
text: Questions in order. Is the loan $10,000 or less? If no: Interest is imputed. Did it buy property that earns income? If no: No interest is imputed. Is Casey's $1,500 less than the $450? (His net investment income). If yes: Limited to that income. At the end: Morgan reports all $450.
fork
- Is the loan $10,000 or less? | No > Interest is imputed
- Did it buy property that earns income? | No > No interest is imputed
- Is Casey's $1,500 less than the $450? ;; His net investment income | Yes > Limited to that income
- (end) Morgan reports all $450
```

</MultipleChoice>

### Seller-Financed Sales and Original Issue Discount (IRC §1274) {/* #seller-financed-sales-and-original-issue-discount-irc-1274 */}

<Picture name="price-hides-interest" />

When a seller finances a sale with a note that carries too little interest, §1274 recasts part of the stated price as interest, called **original issue discount (OID)**.

1. Compute the **present value** of all payments on the note, discounted at the AFR.
2. If the present value is **less than** the stated principal, the difference is OID, which the seller reports as interest income and the buyer deducts as interest expense as it accrues over the life of the note.
3. The selling price, and therefore the seller's amount realized and the buyer's basis, is reduced to the present value.

> **Example:** Avery sells investment land (basis \$100,000) to Honey Security Inc., which Avery owns entirely, for \$300,000. The buyer gives a 5-year note with **0% stated interest**, payable in a single \$300,000 payment at the end of Year 5. The mid-term AFR is 5% (compounded annually here for simplicity).
>
> $$
> \text{PV} = \frac{\$300{,}000}{(1.05)^5} = \frac{\$300{,}000}{1.27628} = \$235{,}058
> $$
>
> | Item | Amount |
> |---|---|
> | Stated price | \$300,000 |
> | Less: OID (imputed interest) | (\$64,942) |
> | **Amount realized** | **\$235,058** |
> | Avery's basis | (\$100,000) |
> | **Gain on sale** | **\$135,058** |
>
> Avery reports the \$64,942 of OID as interest income as it accrues over the 5 years, and Honey Security deducts it. The \$135,058 gain is capital gain (the land is a capital asset in Avery's hands). Because the land is not depreciable, §1239 does not apply, and Avery can report the gain under the installment method when the payment arrives, unless Honey Security resells the land within 2 years. Honey Security's basis in the land is \$235,058, not \$300,000.

| Selling Price | Rule |
|---|---|
| **\$250,000 or less** | §1274 does not apply, but §483 imputes interest in much the same way on payments due more than 6 months after the sale, when some payment is due more than one year after it |
| **More than \$250,000** | §1274 applies if the stated rate is below the AFR |

:::danger

Do not confuse the **\$10,000** de minimis rule for loans under §7872 with the **\$250,000** line between §483 and §1274 for seller-financed sales. They apply to different transactions.

:::

<MultipleChoice id="MCQ-TCP-00804">

On January 1, 2027, Morgan sells investment land with an adjusted basis of \$150,000 to Bear Co., which Morgan owns entirely, for \$400,000. Bear Co. gives a note with no stated interest, payable in a single \$400,000 payment on December 31, 2029. The applicable federal rates, compounded annually for simplicity, and the present value of \$1 for three periods at each rate are:

| AFR | Rate | Present value of \$1, three periods |
|---|---:|---:|
| Short-term | 4% | 0.888996 |
| Mid-term | 5% | 0.863838 |
| Long-term | 6% | 0.839619 |

What amount of gain does Morgan realize on the sale?

- \$185,848
  > This discounts at the long-term AFR, which applies to notes of more than 9 years.
- \$195,535
  > This discounts at the mid-term AFR, which applies to notes of more than 3 years. A 3-year note takes the short-term rate.
- [o] \$205,598
  > The price is reduced to the note's present value at the short-term AFR, \$400,000 × 0.888996 = \$355,598, less the \$150,000 basis.
- \$250,000
  > This uses the stated price. Because the note carries no interest and the price exceeds \$250,000, §1274 recasts part of the price as interest.

The note's term is 3 years, so the short-term AFR applies. Its present value is \$400,000 × 0.888996 = \$355,598, which becomes the selling price, so Morgan realizes a \$205,598 capital gain. The other \$44,402 is original issue discount: interest income to Morgan and an interest deduction for Bear Co. as it accrues over the 3 years. Bear Co.'s basis in the land is \$355,598.

```drawing
id: FIG-TCP-01106
# Part of Bear's $400,000 is really interest
text: A bar. The $400,000 payment in 2029: $150,000 (basis), $205,598 (gain on the land) and $44,402 (interest).
stack max=400000 The $400,000 payment in 2029
- gray 150000 $150,000 ;; Basis
- green 205598 $205,598 ;; Gain on the land
- dark 44402 $44,402 ;; Interest
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00805">

On January 1, 2027, Avery sells investment land with an adjusted basis of \$80,000 to Polar Inc., a corporation she owns entirely, for \$200,000. Polar gives her a note with no stated interest, payable in a single \$200,000 payment on December 31, 2029. The short-term AFR is 4%. Which of the following is true of the note?

- [o] Part of the \$200,000 is treated as interest
  > Because the price is \$250,000 or less, §1274 does not apply, but §483 imputes interest in much the same way, here on the single payment due 3 years after the sale.
- Part of the \$200,000 is treated as original issue discount
  > Section 1274 applies only when the selling price is more than \$250,000. Below that line, §483 imputes the interest instead.
- No interest is imputed, because the price is not over \$250,000
  > The \$250,000 line divides §483 from §1274; it is not an exemption. Interest is still imputed, because the payment is due more than one year after the sale.
- The forgone interest is treated as a contribution to capital
  > This applies the below-market loan rules to seller financing. A note given for property is recast under §483 or §1274, not §7872.

A seller-financed sale with too little interest is recast whatever the price. When the price is more than \$250,000, §1274 treats part of it as original issue discount; when it is \$250,000 or less, §483 imputes interest in much the same way on payments due more than 6 months after the sale, when some payment is due more than one year after it. Avery's only payment is due 3 years after the sale, so §483 treats part of it as interest, computed at the 4% short-term AFR, and only the rest is the selling price that enters her gain.

</MultipleChoice>

### Other Related Party Rules on Dispositions {/* #other-related-party-rules-on-dispositions */}

<Picture name="two-years-of-watching" />

Two more related party rules appear in the property transactions chapters:

- **Installment sales:** if a related buyer resells within 2 years, the seller's deferred gain is accelerated, and depreciable property sold to a controlled entity cannot use the installment method. See [Gains and Losses on Asset Disposition](/textbooks/tcp/property-transactions/gains-and-losses-on-asset-disposition).
- **Like-kind exchanges:** related parties must each hold the exchanged property for 2 years. See [Nontaxable Disposition of Assets](/textbooks/tcp/property-transactions/nontaxable-disposition-of-assets).

---

## Planning Considerations {/* #planning-considerations */}

Most related party problems can be avoided with planning before the deal. A client who wants to deduct a loss should sell the property to an unrelated buyer on the open market, not to a family member or a controlled company. If the family wants to keep the property, the related buyer can purchase a similar asset separately. Ownership just above 50% can sometimes be reduced below the line, but constructive ownership must be counted before concluding that two parties are no longer related.

For loans and seller financing, the simplest protection is to charge at least the AFR and put the terms in writing: a promissory note, a repayment schedule, and actual payments. A sale between family members at a price well below fair market value can be treated as part sale and part gift, so independent appraisals are worth the cost for significant transfers.

<MultipleChoice id="MCQ-TCP-00806">

Morgan owns investment land with an adjusted basis of \$200,000 and a fair market value of \$150,000. He plans to sell it at its fair market value and wants to deduct the loss. To which of the following buyers can he sell the land and deduct the loss?

- His younger sister
  > Siblings are family under §267, so a loss on a sale to a sister is disallowed.
- A corporation his son owns entirely
  > Morgan is treated as owning his son's shares, so he owns more than 50% of the corporation, and the loss is disallowed.
- A trust of which he is the grantor
  > A grantor and the fiduciary of the grantor's trust are related parties under §267.
- [o] His wife's brother
  > In-laws are not family under §267, so a sale to a brother-in-law at fair market value produces a deductible capital loss.

Section 267 disallows a loss on a sale to a related party: family members (siblings, a spouse, ancestors, and lineal descendants), a corporation the seller owns more than 50% of directly or constructively, and the fiduciary of a trust the seller created, among others. A brother-in-law is not on the list, so a sale to him at fair market value lets Morgan deduct his \$50,000 capital loss. A sale on the open market would work too; the planning point is to avoid every buyer on the related party list.

</MultipleChoice>

### Bargain Sales to Family Members {/* #bargain-sales-to-family-members */}

<Picture name="cheap-cabin-for-nephew" />

When a client sells property to a family member for less than it is worth, the transaction is part sale and part gift: the gift is the excess of the property's value over the price. The seller does not split its basis between the two parts. It compares the price with its **entire** basis, so it has a gain only if the price exceeds that basis, and it never has a loss, even when the price is below basis. A bargain sale to a charity is different: there the basis is divided between the sale and the gift in proportion to the amount paid and the property's value. The excess value given to a family member is a gift for gift tax purposes, which the annual exclusion may cover in part.

The buyer's basis is the greater of the price paid or the seller's adjusted basis, increased by any gift tax paid on the appreciation. For figuring a loss on a later sale, that basis cannot exceed the property's value at the time of the transfer.

> **Example:** Morgan sells land (adjusted basis \$50,000, FMV \$200,000) to his son, Casey, for \$80,000, and no gift tax is paid. Morgan's gain is \$80,000 - \$50,000 = \$30,000, and he has made a \$120,000 gift. Casey's basis is \$80,000, the greater of the price or Morgan's basis. Had Casey paid only \$40,000, Morgan would have no gain or loss, and Casey's basis would be Morgan's \$50,000.

<MultipleChoice id="MCQ-TCP-00807">

Harper sells a rental house (adjusted basis \$140,000, FMV \$400,000) to her daughter, Reese, for \$180,000. No gift tax is paid. What amount of gain does Harper recognize on the sale?

- [o] \$40,000
  > In a part-sale, part-gift transfer, the seller compares the price with her entire basis, so Harper's gain is \$180,000 - \$140,000.
- \$117,000
  > This divides the basis between the sale and the gift, which is the rule for a bargain sale to a charity. A seller to a family member uses her entire basis.
- \$220,000
  > This is the amount of the gift, the excess of the house's value over the price. Harper's gain is measured by the price she actually received.
- \$260,000
  > This treats the sale as if it were for the house's full value. Harper received only \$180,000, and the rest of the value is a gift.

A sale to a family member for less than fair market value is part sale and part gift. Harper compares the \$180,000 price with her entire \$140,000 basis, so her gain is \$40,000, and the other \$220,000 of value is a gift to Reese. Allocating basis in proportion to the price, \$140,000 × \$180,000 ÷ \$400,000 = \$63,000, which would make the gain \$117,000, is the rule only for bargain sales to charities. Reese's basis is the \$180,000 she paid, the greater of the price or Harper's basis.

```drawing
id: FIG-TCP-01107
# Harper uses her whole basis against the price
text: Bars to compare. The house, worth $400,000: $180,000 (sold to Reese) and $220,000 (given to Reese). The $180,000 price: $140,000 (basis) and $40,000 (gain).
stack max=400000 The house, worth $400,000
- gray 180000 $180,000 ;; Sold to Reese
- (hatch) 220000 $220,000 ;; Given to Reese
stack max=400000 The $180,000 price
- gray 140000 $140,000 ;; Basis
- green 40000 $40,000 ;; Gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00808">

Kai sells investment land (adjusted basis \$90,000, FMV \$250,000) to his sister, Sasha, for \$60,000. No gift tax is paid. What is Sasha's basis in the land for figuring gain on a later sale?

- \$60,000
  > This is the price Sasha paid, her basis only if it were at least Kai's basis. In a part-sale, part-gift transfer, the buyer takes the greater of the price or the seller's basis.
- [o] \$90,000
  > The buyer's basis is the greater of the \$60,000 price or Kai's \$90,000 adjusted basis.
- \$150,000
  > This adds the price to Kai's basis. The buyer's basis is the greater of the two, not their sum.
- \$250,000
  > This is the land's fair market value. Because part of the transfer is a gift, Sasha takes no stepped-up basis for the gift element.

Kai's \$60,000 price is below his \$90,000 basis, so he has no gain, and because the transfer is partly a gift, he has no loss either. The \$190,000 excess of value over price is a gift to Sasha. Her basis is the greater of the \$60,000 she paid or Kai's \$90,000 adjusted basis, and no gift tax was paid to add to it, so it is \$90,000. For figuring a loss, her basis could not exceed the land's \$250,000 value at the transfer, a limit that does not bind here.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **Related parties (§267)** | Family (siblings, spouse, ancestors, lineal descendants); an individual and a more-than-50%-owned corporation; controlled groups; trust, estate, and exempt organization relationships |
| **Related parties (§707(b))** | A partnership and a more-than-50% partner; two partnerships with more-than-50% common ownership |
| **Constructive ownership (§267(c))** | Add family members' shares in full and entity shares proportionately; no second round of family attribution |
| **Loss disallowance** | Loss on a sale to a related party is disallowed to the seller |
| **Later sale at a gain** | The buyer's gain is reduced by the disallowed loss, but not below zero |
| **Later sale at a loss** | Only the buyer's own loss is recognized; the disallowed loss is gone |
| **§1239** | Gain on depreciable property sold to a controlled entity is ordinary income |
| **§7872** | Below-market loans are recast at the AFR as a gift, compensation, dividend, or capital contribution plus interest |
| **De minimis loans** | \$10,000 or less: no imputed interest (with exceptions); gift loans of \$100,000 or less: limited to the borrower's net investment income, zero if \$1,000 or less |
| **§1274 and §483** | Seller financing below the AFR: the price is reduced to present value, and the difference is interest (OID) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00809">

In which of the following sales, all made at fair market value and at a loss, can the seller deduct the loss?

- A trust's sale of stock to a beneficiary of the same trust
  > A fiduciary of a trust and a beneficiary of that trust are related under §267, so the loss is disallowed.
- Ellis's sale of land to his granddaughter, who holds it as an investment
  > A grandchild is a lineal descendant, and lineal descendants are family under §267, so the loss is disallowed.
- [o] An estate's sale of stock in satisfaction of a pecuniary bequest
  > An executor and a beneficiary of the estate are related, but a sale to satisfy a pecuniary bequest is excepted, so the estate deducts the loss.
- Kodiak Partners' sale of equipment to a partner who owns 60%
  > A partnership and a partner who owns more than 50% of its capital or profits are related under §707(b), so the loss is disallowed.

Section 267(b) makes an estate's executor and the estate's beneficiaries related parties, except for a sale or exchange in satisfaction of a pecuniary bequest, so the estate's loss is deductible. A trust's fiduciary and its beneficiaries are related, and so are a grandparent and a grandchild, because the family includes all lineal descendants. Section 707(b) adds a partnership and a partner who owns more than 50% of its capital or profits.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00810">

Drew, a cash-method taxpayer, owns 30% of the stock of Polar Inc., an accrual-method, calendar-year C corporation. Kodiak Partners, in which Drew has a 60% capital and profits interest, owns 40%, and unrelated investors own the rest. For 2026, Polar accrues \$20,000 of interest on a loan from Drew. It pays \$12,000 on January 10, 2027, and \$8,000 on January 10, 2028. What amount of the interest may Polar deduct for 2026 and for 2027, respectively?

- \$0; \$0
  > This treats the interest as permanently disallowed, like a loss on a sale to a related party. The matching rule only defers the deduction until Drew includes the interest in income.
- [o] \$0; \$12,000
  > Drew is related to Polar, so Polar deducts the interest only as Drew reports it: \$12,000 in 2027 and \$8,000 in 2028.
- \$0; \$20,000
  > This deducts all of the interest once payments begin. Polar deducts each payment in the year Drew includes it in income, so \$8,000 waits until 2028.
- \$20,000; \$0
  > This counts only Drew's direct 30%. He is also treated as owning 60% of Kodiak's 40%, which alone brings him to 54%, so the matching rule applies.

Drew owns 30% of Polar directly and 60% × 40% = 24% through Kodiak Partners, or 54%, so he and Polar are related under §267(b). (Because Drew owns Polar stock himself, the partner rule also gives him the other 16% of Polar that his partners own through Kodiak, but 54% is already more than 50%.) Under the matching rule, an accrual-method payer cannot deduct an amount owed to a related cash-method payee until the payee includes it in income. Drew reports \$12,000 of interest in 2027 and \$8,000 in 2028, so Polar deducts nothing for 2026, \$12,000 for 2027, and \$8,000 for 2028.

```drawing
id: FIG-TCP-01108
# Polar deducts interest only as Drew receives it
text: A timeline. A period: Owed: $20,000. A period: Deducted: $12,000. A period: Deducted: $8,000. January 10, 2027: Pays $12,000. January 10, 2028: Pays $8,000.
timeline pad=0 0..3
- year gray 0..1 2026
- year gray 1..2 2027
- year gray 2..3 2028
- span gray 0..1 Owed: $20,000
- span green 1..2 Deducted: $12,000
- span green 2..3 Deducted: $8,000
- 1 w=340 January 10, 2027 ;; Pays $12,000
- 2 w=340 January 10, 2028 ;; Pays $8,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00811">

Bear Co. owns 70% of the stock of Kodiak Corp., so the two corporations are members of the same controlled group. In 2026, Bear sells Kodiak land with an adjusted basis of \$300,000 for its \$240,000 fair market value. In 2027, Kodiak sells the land to an unrelated buyer for \$225,000. What losses do Bear and Kodiak recognize for 2027, respectively?

- \$0; \$15,000
  > This applies the general rule, under which a disallowed loss is lost when the buyer sells at a loss. Between members of a controlled group, the seller's loss is only deferred.
- \$0; \$75,000
  > This lets Kodiak add Bear's loss to its own. A seller's loss can never increase the buyer's loss, and here it stays with Bear.
- \$60,000; \$0
  > This treats Kodiak's own loss as disallowed because it bought the land from a related party. Kodiak sold to an unrelated buyer, so it recognizes its own loss.
- [o] \$60,000; \$15,000
  > Bear's deferred loss is recognized when the land leaves the group, and Kodiak recognizes its own loss, measured from its \$240,000 cost.

Under §267(f), Bear's \$60,000 loss (\$240,000 - \$300,000) on the sale to a member of its controlled group is deferred, not disallowed. When Kodiak sells the land outside the group in 2027, Bear recognizes the \$60,000. Kodiak's basis is its \$240,000 cost, so it recognizes its own \$15,000 loss. Had Bear sold the land to an individual who owns 70% of its stock, the \$60,000 loss would have been disallowed, and with the buyer later selling at a loss, it would have been gone for good.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00812">

Ellis owns 30% of the stock of Bear Co. Reese, Ellis's partner in Kodiak Partners and not a family member, owns another 25%; unrelated investors own the rest, and Kodiak Partners owns no Bear stock. Ellis sells Bear land he held as an investment (adjusted basis \$140,000) for its \$100,000 fair market value. Later, Bear sells the land to an unrelated buyer for \$125,000. What loss can Ellis deduct, and what gain or (loss) does Bear recognize, respectively?

- \$0; (\$15,000)
  > This uses the rest of Ellis's disallowed loss to create a loss for Bear. The disallowed loss can reduce Bear's gain to zero but never below it.
- [o] \$0; \$0
  > Ellis is related to Bear through the partner rule, so his loss is disallowed, and it wipes out Bear's \$25,000 gain.
- \$0; \$25,000
  > This disallows Ellis's loss but forgets that the buyer can use it to reduce a later gain on a sale to an unrelated party.
- \$40,000; \$25,000
  > This treats Ellis and Bear as unrelated. Because Ellis owns Bear stock directly, he is treated as owning his partner's shares, 55% in all.

Because Ellis owns Bear stock directly, the partner rule treats him as owning Reese's 25%, so he owns 55% and is related to Bear. His \$40,000 loss is disallowed, and Bear's basis is its \$100,000 cost. Bear's realized gain is \$125,000 - \$100,000 = \$25,000, which is less than the disallowed loss, so Bear recognizes no gain and no loss, and the remaining \$15,000 of Ellis's loss is gone for good.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00813">

Sasha owns 30% of the stock of Grizzly Inc. Kodiak Partners, in which Sasha has a 50% capital and profits interest, owns another 50%, and unrelated parties own the rest of each. Sasha sells Grizzly a building used in her sole proprietorship, which Grizzly will depreciate in its business. Her gain is \$100,000, and she had claimed \$30,000 of straight-line depreciation. What amounts of ordinary income and Section 1231 gain does Sasha recognize, respectively?

- \$0; \$100,000
  > This leaves out the stock Sasha owns through Kodiak Partners, as if §1239's exclusion of the partner rule also excluded entity attribution. Stock owned by a partnership is attributed to its partners in proportion.
- \$6,000; \$94,000
  > This applies §291, which makes 20% of the depreciation on real property ordinary only when a corporation sells it. Sasha is an individual, and §1239 applies in any case.
- \$30,000; \$70,000
  > This recaptures the depreciation as ordinary income, as §1245 would for equipment. Section 1239 makes the whole gain ordinary.
- [o] \$100,000; \$0
  > Sasha owns 55% of Grizzly counting her share of Kodiak's stock, so Grizzly is her controlled entity, and the whole gain on the depreciable building is ordinary.

Section 1239 measures control with the §267(c) rules other than the partner rule, and entity attribution is not the partner rule. Kodiak's 50% is attributed to its partners in proportion, so Sasha owns 30% + (50% × 50%) = 55% of Grizzly. Grizzly is her controlled entity and will depreciate the building, so all \$100,000 of her gain is ordinary income. Without §1239, the gain would have been §1231 gain, \$30,000 of it unrecaptured §1250 gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00814">

Ellis makes four sales, each at a gain. In each, the buyer will use the property in its business or rent it to tenants. No one related to Ellis owns stock in a corporation that buys from him. In which of the following sales is Ellis's gain ordinary income because of his relationship to the buyer?

- A rental building sold to his sister for its fair market value
  > Siblings selling directly to each other are not related under §1239, so the gain keeps its normal character.
- Land sold to a corporation whose stock he owns entirely
  > Section 1239 applies only to property that is depreciable in the buyer's hands, and land is not.
- A warehouse sold to a corporation in which he owns 50% of the stock
  > A controlled entity is one in which Ellis owns more than 50% of the stock. At exactly 50%, the corporation is not his controlled entity.
- [o] A building sold to a trust his late father set up for him
  > A taxpayer and a trust in which the taxpayer is a beneficiary are related under §1239, and the building is depreciable by the trust.

Section 1239 makes gain ordinary when depreciable property is sold between related persons: a person and a controlled entity (more than 50% owned), two entities controlled by the same person, a taxpayer and a trust in which the taxpayer or the taxpayer's spouse is a beneficiary (other than a remote contingent interest), and an executor and a beneficiary of an estate. Ellis is a beneficiary of his late father's trust, so the two are related, and the building is depreciable in the trust's hands. A sister is not related under §1239, land is not depreciable, and a 50% interest is not control.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00815">

On January 1, 2026, Harper makes a \$150,000 interest-free demand loan to her daughter, Reese, to buy a home. The loan is the only one between them and is outstanding all year. The short-term AFR for 2026 is 4%; ignore compounding. Reese's net investment income is \$800, the annual gift tax exclusion is \$19,000, and Harper makes no other gifts to Reese. What amount of interest income does Harper report for 2026, and what is her taxable gift from the loan, respectively?

- \$0; \$0
  > This treats the imputed interest as zero because Reese's net investment income is \$1,000 or less. That rule covers only gift loans of \$100,000 or less.
- \$800; \$0
  > This caps the imputed interest at Reese's net investment income. The cap applies only to gift loans of \$100,000 or less.
- [o] \$6,000; \$0
  > The loan exceeds \$100,000, so the full \$6,000 of forgone interest is imputed, and the deemed gift of \$6,000 is within the annual exclusion.
- \$6,000; \$6,000
  > This treats the whole deemed gift as taxable. The forgone interest is a present-interest gift, covered here by the \$19,000 annual exclusion.

A gift loan between individuals of more than \$100,000 gets neither de minimis rule, so interest is imputed at the short-term AFR: \$150,000 × 4% = \$6,000. Harper is treated as giving Reese \$6,000, which Reese pays back as interest, so Harper reports \$6,000 of interest income. The \$6,000 gift is within the \$19,000 annual exclusion, so Harper makes no taxable gift. Reese's deemed interest payment is deductible only if it qualifies.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00816">

On January 1, 2027, Bear Co. makes three interest-free demand loans, each outstanding all year and none with a tax avoidance purpose: \$8,000 to Logan, an employee; \$12,000 to Quinn, another employee; and \$9,000 to Jordan, who owns 70% of Bear's stock. None of the borrowers owes Bear anything else. The short-term AFR is 4% and the mid-term AFR is 5%; ignore compounding. What amount of imputed interest income does Bear report for 2027?

- [o] \$480
  > Only Quinn's \$12,000 loan exceeds the \$10,000 de minimis limit, which applies to the loans between Bear and each borrower separately.
- \$600
  > This uses the mid-term AFR. A demand loan uses the short-term AFR.
- \$840
  > This imputes interest on the loan to Jordan too, as if the de minimis exception covered only employees. It also covers corporation-shareholder loans of \$10,000 or less.
- \$1,160
  > This imputes interest on all three loans by adding them together. The \$10,000 limit applies to the loans between Bear and each borrower.

For compensation-related and corporation-shareholder loans, no interest is imputed on any day the loans outstanding between the lender and a borrower total \$10,000 or less, unless tax avoidance is a principal purpose. The loans to Logan (\$8,000) and Jordan (\$9,000) fall within the exception, but the loan to Quinn does not. Bear's imputed interest income is \$12,000 × 4% = \$480, offset by a \$480 compensation deduction.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00817">

On January 1, 2027, Drew sells investment land with an adjusted basis of \$400,000 to Grizzly Inc., which Drew owns entirely, for a \$420,000 note with no stated interest, payable in a single payment on December 31, 2029. The short-term AFR is 4%, compounded annually for simplicity, and the present value of \$1 for three periods at 4% is 0.888996. What loss can Drew deduct on the sale, and what is Grizzly's basis in the land, respectively?

- [o] \$0; \$373,378
  > The price is reduced to the note's present value, which is below Drew's basis, and his \$26,622 loss on a sale to his own corporation is disallowed.
- \$0; \$400,000
  > This gives Grizzly Drew's basis, as if the land were a gift. A buyer's basis after a disallowed loss is its own cost, here the note's present value.
- \$0; \$420,000
  > This uses the stated price, which would give Drew a \$20,000 gain. Because the note bears no interest and the price exceeds \$250,000, §1274 reduces the price to present value.
- \$26,622; \$373,378
  > This measures the loss correctly but lets Drew deduct it. A loss on a sale to a corporation the seller owns more than 50% of is disallowed under §267.

The note's present value is \$420,000 × 0.888996 = \$373,378, which becomes the selling price; the other \$46,622 is original issue discount, interest income to Drew and interest expense to Grizzly as it accrues. Drew's amount realized of \$373,378 is less than his \$400,000 basis, so he has a \$26,622 loss, which is disallowed because he owns all of Grizzly. Grizzly's basis is its \$373,378 cost, and if it later sells the land at a gain, Drew's disallowed loss can reduce that gain.

```drawing
id: FIG-TCP-01109
# The interest in the note turns a gain into a loss
text: A timeline. $373,378: Value of the note. $400,000: Drew's basis. $420,000: Amount of the note. A period: $26,622 loss: disallowed. A period: Not a gain.
timeline 365..430
- 373.378 w=420 $373,378 ;; Value of the note
- 400 w=420 $400,000 ;; Drew's basis
- 420 w=420 $420,000 ;; Amount of the note
- span green 373.378..400 $26,622 loss: disallowed
- span gray 400..420 Not a gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00818">

Bear Co. plans to lend \$300,000 to Jordan, who owns 80% of its stock, for 5 years. Which of the following terms would keep the IRS from imputing interest on the loan?

- Making it a demand loan instead of a term loan
  > Demand loans are recast too. Their forgone interest is computed each year at the short-term AFR.
- Making the loan payable within 3 years
  > A shorter term only changes which AFR applies, to the short-term rate. Interest is still imputed.
- Keeping the loan at \$250,000 or less
  > This confuses the \$250,000 line between §483 and §1274 for seller financing with §7872. Only loans of \$10,000 or less escape §7872 under its de minimis rule.
- [o] Charging interest at least equal to the AFR
  > A loan that charges at least the AFR for its term is not a below-market loan, so §7872 does not apply.

Section 7872 reaches below-market loans: demand loans with interest below the AFR, and term loans whose payments have a present value, at the AFR, below the amount loaned. A loan that charges at least the AFR for its term, here the mid-term AFR for a 5-year loan, is not below-market, so no interest is imputed. Planning should also put the terms in writing, with a promissory note, a repayment schedule, and actual payments.

</MultipleChoice>
