---
uid: tcp-formation-and-liquidation
description: "Choosing a business entity, and the tax on forming and liquidating it, with planning ideas. Free TCP chapter with practice questions."
---

# Formation and Liquidation of Business Entities

<Picture name="three-storefronts" />

Choosing a business entity is one of the most consequential decisions a CPA helps a client make, because the choice decides how income is taxed every year and what it costs to get out. REG teaches each entity on its own. TCP asks you to put them side by side: identify the entity a set of legal characteristics describes, compute the tax cost of forming each type with noncash property, and compare the tax cost of liquidating each type. This chapter starts with the comparison framework, then works through formation and liquidation for C corporations, S corporations, and partnerships, and ends with conversions between them.

Two results of the One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) shape the comparison. The 21% corporate rate is unchanged, and the 20% qualified business income (QBI) deduction for owners of pass-through businesses is now permanent for tax years beginning after December 31, 2025, a change eligible for TCP testing since July 1, 2026. OBBBA's changes to the SALT cap, Section 1202 stock, and bonus depreciation also move the comparison, as explained below.

---

## Choosing an Entity {/* #choosing-an-entity */}

### Legal Characteristics {/* #legal-characteristics */}

<Picture name="founder-interview" />

The exam may describe an entity and ask what it is, or describe a client and ask which entity fits. Start with these tax differences. For the state-law side (how each entity is formed, who manages it, and who is personally liable), including limited liability partnerships, see the comparison table in [Business Structures](../../reg/business-law/business-structures.md#comparison-of-business-structures).

| Characteristic | C corporation | S corporation | Partnership (general, limited, or LLC) |
|---|---|---|---|
| **Liability protection** | Shareholders protected | Shareholders protected | General partners exposed; limited partners and LLC members protected |
| **Number of owners** | Unlimited | No more than 100 | At least 2 (a single-member LLC is disregarded unless it elects to be taxed as a corporation) |
| **Eligible owners** | Anyone | Individuals who are U.S. citizens or residents, estates, certain trusts, and certain exempt organizations | Anyone |
| **Classes of ownership** | Multiple classes of stock | **One class of stock** (voting differences allowed) | Flexible; special allocations allowed |
| **Entity-level income tax** | Yes, at 21%; shareholders are taxed again on dividends | Generally no (exceptions: built-in gains tax and excess passive income tax) | No |
| **Losses** | Stay in the corporation | Pass through, limited by stock and debt basis, at-risk, and passive rules | Pass through, limited by outside basis, at-risk, and passive rules |
| **Basis from entity debt** | Not applicable | Only from **direct shareholder loans** | Yes, recourse and nonrecourse debt |
| **Payroll and self-employment tax** | Salary subject to FICA; dividends are not | Reasonable salary subject to FICA; distributions are not | General partners and active LLC members pay self-employment tax on their distributive share |

<MultipleChoice id="MCQ-TCP-00496">

Grizzly Holdings is owned by 40 U.S. citizens, none personally liable for its debts. Its voting and nonvoting interests have identical rights to distributions and liquidation proceeds. It generally pays no income tax but can owe tax on built-in gains, and its bank loans give its owners no basis. Which of the following kinds of entity is it?

- [o] An S corporation
  > Only an S corporation combines limited liability, no more than 100 eligible owners, one class of stock with voting differences allowed, the built-in gains tax, and no basis from entity debt other than direct shareholder loans.
- A C corporation
  > A C corporation pays 21% tax on all of its income, not only on built-in gains, and its income does not pass through to its owners.
- A limited partnership
  > A limited partnership needs at least one general partner who is personally liable, and its partners include their shares of its debts in outside basis.
- An LLC taxed as a partnership
  > Members of an LLC taxed as a partnership include their shares of its debts, bank loans included, in outside basis, and a partnership never owes a built-in gains tax.

Every clue points to an S corporation. Its 40 owners are within the 100-shareholder limit and are eligible shareholders. Voting and nonvoting shares are allowed, because differences in voting rights alone do not create a second class of stock. The built-in gains tax is one of the few entity-level taxes an S corporation can owe. And S shareholders get basis only for loans they make to the corporation directly, not for its bank borrowing.

```drawing
id: FIG-TCP-00663
# Two clues leave only one kind of entity
text: Questions in order. Does it pay income tax each year? If yes: C corporation. Do its bank loans give owners basis? If yes: Partnership or LLC. At the end: S corporation. The built-in gains tax is one of the few that it can owe.
fork
- Does it pay income tax each year? | Yes > C corporation
- Do its bank loans give owners basis? | Yes > Partnership or LLC
- (end) S corporation
small The built-in gains tax is one of the few that it can owe.
```

</MultipleChoice>

### The Annual Tax Comparison {/* #the-annual-tax-comparison */}

<Picture name="three-tax-jars" />

The heart of the decision is a schedule that compares the total tax on the same income under each structure. With a 21% corporate rate and a 23.8% maximum rate on dividends (20% plus the 3.8% net investment income tax), a C corporation that distributes everything costs more than a pass-through whose owner gets the full QBI deduction:

> **Example:** Jordan expects his new business to earn \$100,000 a year. He is in the 37% bracket, and the business would qualify for the full 20% QBI deduction as a pass-through. Ignoring payroll and self-employment taxes:
>
> | Structure | Entity tax | Owner's tax | Total |
> |---|---|---|---|
> | C corporation, all profits paid as dividends | \$21,000 | 23.8% × \$79,000 = \$18,802 | **\$39,802** |
> | C corporation, all profits retained | \$21,000 | None until distributed or the stock is sold | **\$21,000** for now |
> | S corporation or partnership | None | 37% × (\$100,000 - \$20,000 QBI deduction) = \$29,600 | **\$29,600** |
>
> The pass-through wins if profits come out each year. The C corporation can come out ahead only if the business reinvests its profits for a long time, deferring the second tax. (Earnings kept beyond the reasonable needs of the business can draw the 20% accumulated earnings tax, so the retained profits need a business purpose.)

```drawing
id: FIG-TCP-00101
# Paying profits out adds a second tax
text: Federal income tax on Jordan's $100,000 profit under three structures. A C corporation that pays all its profits as dividends costs $39,802: $21,000 for the corporation and $18,802 on the dividend. An S corporation or a partnership costs $29,600, all paid by Jordan. A C corporation that keeps its profits costs $21,000 now, and the second tax waits.
svg h=510
<column x="165" y="200" width="230" height="200" class="dark" /><column x="165" y="20" width="230" height="180" class="green" />
<column x="725" y="118" width="230" height="282" class="green" /><column x="1285" y="200" width="230" height="200" class="dark" />
<line x1="0" x2="1680" y1="400" y2="400" stroke="var(--text)" stroke-width="2" />
<text x="280" y="122" text-anchor="middle">$18,802</text><text x="280" y="312" text-anchor="middle">$21,000</text><text x="840" y="272" text-anchor="middle">$29,600</text><text x="1400" y="312" text-anchor="middle">$21,000</text>
<text class="ax" x="425" y="122">Jordan</text><text class="ax" x="425" y="312">The corporation</text><text class="ax" x="985" y="272">Jordan</text>
<text x="280" y="456" text-anchor="middle"><tspan x="280">C corporation,</tspan><tspan x="280" dy="42">profits paid out</tspan></text>
<text x="840" y="456" text-anchor="middle"><tspan x="840">S corporation</tspan><tspan x="840" dy="42">or partnership</tspan></text>
<text x="1400" y="456" text-anchor="middle"><tspan x="1400">C corporation,</tspan><tspan x="1400" dy="42">profits kept</tspan></text>
[phone]
stack max=39802 C corporation, profits paid out
- dark 21000 $21,000 ;; The corporation's tax
- green 18802 $18,802 ;; Jordan's tax
stack max=39802 S corporation or partnership
- green 29600 $29,600 ;; Jordan's tax
stack max=39802 C corporation, profits kept
- dark 21000 $21,000 ;; The corporation's tax
```

Above an indexed income threshold, the QBI deduction can be limited by the business's W-2 wages and property and can disappear for a specified service business, so the comparison depends on the client's facts.

<MultipleChoice id="MCQ-TCP-00497">

Pat expects her new business to earn \$300,000 a year before tax. She pays tax at 37% on ordinary income and 23.8% on qualified dividends (including the net investment income tax). As a pass-through, the business would qualify for the full 20% QBI deduction. Ignoring payroll and self-employment taxes, what is the total annual federal income tax on the business's profit if Pat operates it as a C corporation that pays out all of its after-tax profit as dividends?

- \$56,406
  > This is only Pat's tax on the \$237,000 of dividends. The corporation first pays 21% on the \$300,000, and that tax is part of the total.
- \$63,000
  > This is only the corporate tax, which would be the whole current cost if the corporation kept its profits. Paying them out as dividends adds a second level of tax.
- \$88,800
  > This is the tax if the business is a pass-through: 37% of \$240,000 after the QBI deduction. A C corporation gets no QBI deduction and is taxed twice.
- [o] \$119,406
  > The corporation pays \$63,000 (21% of \$300,000), and Pat pays 23.8% on the \$237,000 left, \$56,406, for a total of \$119,406.

A C corporation pays 21% on its \$300,000 of profit, or \$63,000, and can pay out the remaining \$237,000 as dividends, on which Pat pays 23.8%, or \$56,406. The total is \$119,406, about 39.8% of the profit. As an S corporation or partnership, the same profit would bear 37% × (\$300,000 - \$60,000 QBI deduction) = \$88,800, so the pass-through saves \$30,606 a year when profits are paid out.

```drawing
id: FIG-TCP-00664
# The second tax makes the C corporation cost more
text: Bars to compare. As a C corporation: $119,406: $63,000 (on the profit: 21%) and $56,406 (on the dividends: 23.8%). As a pass-through: $88,800: $88,800 (37% of $240,000).
stack max=119406 As a C corporation: $119,406
- gray 63000 $63,000 ;; On the profit: 21%
- green 56406 $56,406 ;; On the dividends: 23.8%
stack max=119406 As a pass-through: $88,800
- gray 88800 $88,800 ;; 37% of $240,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00498">

Kim's consulting practice, a specified service trade or business, earns \$500,000 a year before tax. Kim's taxable income is above the range in which the QBI deduction phases out, and she pays tax at 37% on ordinary income and 23.8% on qualified dividends. Ignoring payroll and self-employment taxes, what is the total annual federal income tax on the profit if the practice is an S corporation?

- \$105,000
  > This is the 21% corporate tax, the current cost of a C corporation that keeps its profit. An S corporation pays no entity-level income tax; Kim is taxed on all of its income.
- \$148,000
  > This takes the 20% QBI deduction. Above the phase-out range, a specified service business gets no QBI deduction at all.
- [o] \$185,000
  > With no QBI deduction for a specified service business at Kim's income, all \$500,000 passes through and is taxed at 37%.
- \$199,010
  > This is the cost of a C corporation that pays out all of its profit: \$105,000 of corporate tax plus 23.8% of the \$395,000 paid as dividends.

An S corporation's income passes through to Kim and is taxed at her rates. The QBI deduction would normally cut the taxable amount by 20%, but a specified service business loses the deduction entirely once the owner's taxable income is above the phase-out range. Kim pays 37% × \$500,000 = \$185,000. That is less than the \$199,010 a C corporation would cost if it paid out its profit, but more than the \$105,000 it would cost for now if the corporation kept the profit, so for a service business the case for deferral inside a C corporation is stronger.

```drawing
id: FIG-TCP-00665
# The S corporation's tax falls between the other two
text: Columns. C corporation that keeps its profit: $105,000. S corporation: $185,000. C corporation that pays it all out: $199,010. With no QBI deduction, Kim pays 37% of the whole $500,000.
columns h=340 $
- gray C corporation that // keeps its profit | 105000
- green S corporation | 185000
- gray C corporation that // pays it all out | 199010
small With no QBI deduction, Kim pays 37% of the whole $500,000.
```

</MultipleChoice>

#### Payroll Taxes in the Comparison {/* #payroll-taxes-in-the-comparison */}

The comparisons above ignore payroll and self-employment taxes, but for owners who work in the business, those taxes often decide between an S corporation and a partnership or sole proprietorship. An owner who works in a partnership, or who runs the business alone through an LLC with no election, pays self-employment tax on net earnings from self-employment, which are 92.35% of the owner's share of the profit. The rate is 15.3% (12.4% for Social Security and 2.9% for Medicare) up to the Social Security wage base and 2.9% above it. An owner who works for an S corporation pays payroll tax only on salary: 7.65% withheld from the salary and another 7.65% paid by the corporation, also 15.3% up to the wage base. The profit left after the salary passes through to the owner free of both taxes.

<Picture name="owner-works-the-oven" />

The catch is that the salary must be reasonable for the work the owner does. If an S corporation pays its working owner little or nothing and distributes the profit instead, the IRS can treat the distributions as wages. In either form, part of these taxes is deductible for income tax purposes, and high earners also owe the 0.9% additional Medicare tax.

> **Example:** Taylor's business earns \$150,000 a year before any pay to her, and \$60,000 is a reasonable salary for her work, both below the wage base.
>
> - **LLC with no election:** self-employment tax on the whole profit, 15.3% × 92.35% × \$150,000 = **\$21,194**
> - **S corporation:** payroll tax on the salary alone, 15.3% × \$60,000 = **\$9,180**. The rest of the profit passes through free of it

```drawing
id: FIG-TCP-00102
# In an S corporation, only the salary bears payroll tax
text: Taylor's $150,000 of profit under two structures. In an LLC with no election, the whole $150,000 counts, and self-employment tax is $21,194. In an S corporation, only the $60,000 salary counts, and payroll tax is $9,180. The other $90,000 passes through free of it.
stack max=150000 An LLC with no election: $21,194 of tax
- dark 150000 $150,000 ;; The whole profit counts
stack max=150000 An S corporation: $9,180 of tax
- dark 60000 $60,000 ;; Taylor's salary
- green 90000 $90,000 ;; Free of payroll tax
```

Income tax takes back part of that saving. Both forms deduct half of the payroll or self-employment tax, but the salary is not qualified business income, so an S corporation's owner gets a smaller QBI deduction.

> **Example:** Suppose Taylor's marginal rate is 22%, her taxable income is below the QBI threshold, and she has enough other income to use the whole QBI deduction. With no election, half of the self-employment tax (\$10,597) leaves \$139,403 of income, and the 20% deduction leaves \$111,522 to tax. In an S corporation, she is taxed on the \$60,000 salary plus 80% of the \$85,410 that passes through (\$150,000 - \$60,000 - \$4,590), or \$128,328. That is \$16,806 more, which costs \$3,697 at 22%. Her real saving is about \$12,014 - \$3,697 = **\$8,317** a year, before the cost of running a payroll and filing Form 1120-S.

<MultipleChoice id="MCQ-TCP-00499">

Jordan's landscaping business earns \$100,000 a year before any pay to Jordan, and \$40,000 is a reasonable salary for his work. Both amounts are below the Social Security wage base and the additional Medicare tax threshold. Payroll tax (both halves) and self-employment tax are each 15.3%, the latter on 92.35% of profit. Ignoring income taxes, how much less payroll and self-employment tax will the business bear each year as an S corporation than as a single-member LLC with no election, rounded to the nearest dollar?

- [o] \$8,010
  > Self-employment tax on the whole profit is 15.3% × 92.35% × \$100,000 = \$14,130, and payroll tax on the salary is 15.3% × \$40,000 = \$6,120, a difference of \$8,010.
- \$9,180
  > This figures self-employment tax on the full \$100,000. Net earnings from self-employment are only 92.35% of the profit, so the tax is \$14,130, not \$15,300.
- \$11,070
  > This counts only the 7.65% withheld from Jordan's salary. The S corporation pays another 7.65% itself, so the payroll tax is \$6,120.
- \$14,130
  > This assumes the S corporation pays Jordan no salary. It must pay him a reasonable salary for his work, and the salary bears payroll tax.

As a single-member LLC with no election, the business is disregarded, and Jordan pays self-employment tax on 92.35% × \$100,000 = \$92,350 of net earnings: 15.3% × \$92,350 = \$14,130. As an S corporation, the business pays Jordan a \$40,000 salary, which bears 7.65% of payroll tax withheld from him and 7.65% paid by the corporation, a total of \$6,120, and the rest of the profit passes through to him free of payroll tax. The S corporation saves \$14,130 - \$6,120 = \$8,010 a year.

```drawing
id: FIG-TCP-00666
# In an S corporation, only the salary bears this tax
text: A table. Taxed, LLC: 92.35% of profit; S corporation: Salary. Amount, LLC: $92,350; S corporation: $40,000. Tax at 15.3%, LLC: $14,130; S corporation: $6,120.
table | LLC | S corporation
- Taxed | 92.35% of profit | Salary
- Amount | $92,350 | __$40,000__
- (total) Tax at 15.3% | $14,130 | $6,120
```

</MultipleChoice>

### How OBBBA Changed the Comparison {/* #how-obbba-changed-the-comparison */}

Beyond making the QBI deduction permanent, OBBBA changed three rules that favor one entity over another. Each has been eligible for TCP testing since July 1, 2026.

| Change | Effect on the choice of entity |
|---|---|
| **SALT cap raised, with a phase-down** | A C corporation deducts state income tax in full. An individual owner deducts the state tax on pass-through income only as an itemized deduction under the SALT cap, which OBBBA raised but phases back down to \$10,000 at high incomes. Most states let a partnership or S corporation elect a **pass-through entity tax (PTET)**, which the entity deducts, and OBBBA left those elections alone. With a PTET election, the cap largely drops out of the comparison (see [Tax Planning for C Corporations](./tax-planning-for-c-corporations.md#pass-through-entity-taxes)) |
| **Section 1202 expanded** | For qualified small business stock acquired after July 4, 2025, a noncorporate shareholder can exclude 50% of the gain after 3 years, 75% after 4, and 100% after 5, and the per-company gain cap and the gross assets limit are higher. Only stock issued by a C corporation qualifies, so founders who expect to sell for a large gain may accept the second tax on dividends to get the exclusion. Stock issued while a corporation is an S corporation never qualifies. An LLC that incorporates later can issue qualifying stock, but only gain that arises after the conversion can be excluded (see [Gains and Losses on Asset Disposition](../property-transactions/gains-and-losses-on-asset-disposition.md#section-1202-qualified-small-business-stock)) |
| **100% bonus depreciation made permanent** | For property acquired after January 19, 2025, a capital-intensive business can deduct the full cost of most equipment at once. In a partnership or S corporation, the deduction flows to the owners, subject to basis, at-risk, passive activity, and excess business loss limits. In a C corporation, a deduction larger than the year's income becomes an NOL that can offset only 80% of a later year's taxable income |

<MultipleChoice id="MCQ-TCP-00500">

On September 1, 2025, Pat, an individual, bought newly issued stock of Panda Industries, a C corporation, for \$1,000,000. The stock is qualified small business stock. On March 1, 2030, Pat sells it for \$9,000,000, a gain well under the per-company limit on excludable gain. What amount of the gain can Pat exclude under Section 1202?

- \$0
  > This applies the rule for stock acquired on or before July 4, 2025, which allows an exclusion only after more than 5 years. Pat bought her stock after that date, so the new partial exclusions apply.
- \$4,000,000
  > This is the 50% exclusion for stock held at least 3 years. Pat held the stock for 4 and a half years, which qualifies for 75%.
- [o] \$6,000,000
  > Pat held the stock at least 4 years but less than 5, so she excludes 75% of her \$8,000,000 gain.
- \$8,000,000
  > This is the 100% exclusion, which requires holding the stock at least 5 years. Pat sold 6 months short of that.

For qualified small business stock acquired after July 4, 2025, OBBBA allows a partial exclusion before the five-year mark: 50% of the gain after 3 years, 75% after 4, and 100% after 5. Pat held the stock from September 1, 2025, to March 1, 2030, four and a half years, so she excludes 75% of her \$9,000,000 - \$1,000,000 = \$8,000,000 gain, or \$6,000,000, and the other \$2,000,000 is taxable. Had Panda Industries been an S corporation or a partnership, no part of the gain could be excluded.

```drawing
id: FIG-TCP-00667
# After four and a half years, Pat can exclude 75%
text: A timeline. September 2025: Pat buys. March 2030: Pat sells. A period: Nothing. A period: 50%. A period: 75%. A period: 100%. 75% of the $8,000,000 gain is $6,000,000.
timeline 0..6 pad=60
- 0 w=420 September 2025 ;; Pat buys
- 4.5 w=420 __March 2030__ ;; Pat sells
- span gray 0..3 Nothing
- span gray 3..4 50%
- span green 4..5 75%
- span gray 5..6 100%
small 75% of the $8,000,000 gain is $6,000,000.
```

</MultipleChoice>

### Decision Factors {/* #decision-factors */}

Work through these questions in order. The first one that clearly applies usually drives the answer.

| Question | If yes |
|---|---|
| Will any owner be a nonresident alien, a corporation, or a partnership? | An S corporation is not available; choose a C corporation or a partnership |
| Will the business have losses in its early years? | Choose a pass-through so owners can deduct them; prefer a partnership if the entity will borrow, because partners get basis from entity debt |
| Do the owners want to reduce self-employment tax on active income? | An S corporation lets owners pay payroll tax only on a reasonable salary |
| Will most profits be reinvested for years, or does the business plan to go public? | A C corporation's 21% rate and unlimited classes of stock fit best |
| Do the owners want flexible profit splits or to distribute appreciated property later? | A partnership allows special allocations and has no entity-level gain on distributions |

<MultipleChoice id="MCQ-TCP-00501">

Four investors, including a nonresident alien and a C corporation, will form a business to lease out buildings. They want its early tax losses to pass through, basis for their shares of its nonrecourse mortgage debt, and no personal liability for its debts. Which of the following forms of business best meets these goals?

- A C corporation
  > A C corporation can have any kind of owner and protects all of them, but its losses stay in the corporation; they do not pass through to the owners.
- A general partnership
  > Losses pass through and partners get basis for the debt, but every general partner is personally liable for the partnership's debts.
- An S corporation
  > A nonresident alien and a corporation cannot own S corporation stock, and S shareholders get no basis from the corporation's debts.
- [o] A multi-member LLC
  > An LLC with two or more members is taxed as a partnership by default, so losses pass through and entity debt adds to basis, and no member is personally liable.

Work through the decision factors in order. The nonresident alien and the corporate investor rule out an S corporation. Pass-through losses rule out a C corporation. Of the partnership forms, a general partnership exposes every partner to the business's debts, while an LLC protects all of its members and, with more than one member, is taxed as a partnership unless it elects otherwise. Each member's share of the nonrecourse mortgages adds to outside basis, generally by profit shares, which lets the members deduct the early losses (subject to the at-risk and passive activity limits).

```drawing
id: FIG-TCP-00668
# Each thing the investors want rules out one form
text: A table. A foreign owner and a corporate one: S corporation. Losses that pass through: C corporation. No personal liability: General partnership. What is left: LLC.
table What they want | Rules out
- A foreign owner and a corporate one | S corporation
- Losses that pass through | C corporation
- No personal liability | General partnership
- (total) What is left | __LLC__
```

</MultipleChoice>

### Default Classification and the Check-the-Box Election {/* #default-classification-and-the-check-the-box-election */}

<Picture name="form" />

State law decides what an entity is; the check-the-box regulations decide how it is taxed. A business organized as a corporation under state law, and a few others such as insurance companies and certain banks, is a **per se corporation** and is always taxed as a corporation. Any other business entity, including every domestic LLC, is an **eligible entity**: it has a default classification and can elect a different one on Form 8832.

| Eligible entity | Default classification | Can elect to be |
|---|---|---|
| Two or more owners | Partnership | Taxed as a corporation |
| One owner | Disregarded: a sole proprietorship, or a branch or division of an owner that is an entity | Taxed as a corporation |

An election on Form 8832 can take effect up to 75 days before or 12 months after it is filed. An eligible entity that wants to be an S corporation does not need Form 8832: a timely Form 2553 is also treated as an election to be taxed as a corporation. Once an entity changes its classification, it generally cannot change again for 60 months, but a new entity's election effective on the day it is formed does not count as a change.

A change in classification is treated as a transaction, not just a new label. When a disregarded entity elects to be taxed as a corporation, its owner is treated as contributing all of the entity's assets and liabilities to a new corporation for its stock, a §351 exchange in which §357(c) applies if the liabilities exceed the basis of the assets. A partnership that elects corporate status is treated as contributing its assets to a new corporation and distributing the stock to its partners. And a corporation that elects to be taxed as a partnership is treated as liquidating, with both levels of tax.

<MultipleChoice id="MCQ-TCP-00502">

Which of the following entities, each formed in 2026 to run a business, is taxed as a partnership for 2026?

- [o] An LLC with two members that files no election
  > A domestic LLC with two or more members is an eligible entity, and its default classification is a partnership.
- An LLC whose only member, Kodiak Corp., files no election
  > An LLC with one owner that files no election is disregarded, so its business is reported as a division of Kodiak Corp. A partnership needs at least two owners.
- An LLC with two members that files a timely Form 2553
  > A timely S election is also treated as an election to be taxed as a corporation, so this LLC is an S corporation.
- A state-law corporation with two shareholders that files Form 8832
  > A corporation organized under state law is a per se corporation. It cannot elect to be taxed as a partnership.

Only an eligible entity can choose its classification, and every domestic LLC is one, but a business organized as a corporation under state law is not. An eligible entity with two or more owners is a partnership unless it elects otherwise, and one with a single owner is disregarded. The two-member LLC that files nothing is therefore a partnership. Kodiak's LLC is disregarded, the LLC that files Form 2553 is taxed as an S corporation, and the state-law corporation is taxed as a corporation whatever it files.

```drawing
id: FIG-TCP-00669
# With no election, the number of owners decides
text: Questions in order. Is it a corporation under state law? If yes: A corporation, always. Has it filed an election? (Such as Form 2553). If yes: Taxed as it chose. Does it have only one owner? If yes: Disregarded. At the end: A partnership.
fork
- Is it a corporation under state law? | Yes > A corporation, always
- Has it filed an election? ;; Such as Form 2553 | Yes > Taxed as it chose
- Does it have only one owner? | Yes > Disregarded
- (end) A partnership
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00503">

Sam's single-member LLC owns equipment (FMV \$200,000, adjusted basis \$80,000) subject to a \$120,000 bank loan that the LLC took out three years ago to expand the business. The LLC has never filed an election. Effective January 1, 2027, it elects to be taxed as a corporation. What amount of gain does Sam recognize, and what is the corporation's basis in the equipment, respectively?

- \$0; \$80,000
  > This treats the election as a change of label with no tax effect. Sam is treated as transferring the equipment and the loan to a new corporation, and §357(c) applies to that transfer.
- \$40,000; \$80,000
  > The gain is right, but the corporation's basis in the equipment is Sam's basis plus the gain he recognizes, \$120,000.
- [o] \$40,000; \$120,000
  > The \$120,000 loan exceeds Sam's \$80,000 basis by \$40,000, which is gain under §357(c), and the corporation's basis is \$80,000 + \$40,000.
- \$120,000; \$200,000
  > This treats the change as a taxable sale at FMV. Sam is treated as receiving all of the stock, so the deemed transfer qualifies under §351, and only the excess of the loan over basis is taxed.

When a disregarded entity elects to be taxed as a corporation, its owner is treated as contributing all of the entity's assets and liabilities to a new corporation for its stock. Sam owns all of the stock, so §351 applies, and the loan, which had a business purpose, is not boot under §357(b). But the \$120,000 loan exceeds the \$80,000 basis of the equipment, so Sam recognizes \$40,000 of gain under §357(c). The corporation's basis in the equipment is \$80,000 + \$40,000 = \$120,000, and Sam's stock basis is \$80,000 - \$120,000 + \$40,000 = \$0.

</MultipleChoice>

---

## Formation {/* #formation */}

### C Corporation (§351) {/* #c-corporation-351 */}

<Picture name="four-of-five-blocks" />

A transfer of property for stock is tax-free under **§351** if the transferors are in **control** immediately afterward: at least 80% of the voting power and at least 80% of the shares of each other class of stock.

Exactly 80% is enough. Stock issued for services is not issued for property, so a person who receives stock only for services is not a transferor: those shares count in the total outstanding, but not toward the transferors' 80%.

| Item | Rule |
|---|---|
| **Gain** | Recognized only to the extent of boot (cash or other property) received, up to the realized gain, or to the extent liabilities assumed exceed basis (§357(c)) |
| **Loss** | Never recognized |
| **Shareholder's stock basis** | Basis of property transferred - boot received - liabilities assumed + gain recognized |
| **Corporation's basis in property** | Shareholder's basis + gain recognized (limited to FMV for net built-in loss property unless the shareholder and the corporation both elect to reduce the stock basis) |
| **Liability assumed with no business purpose** | The entire liability is boot (§357(b)) |

> **Example:** Sam transfers land (FMV \$300,000, adjusted basis \$100,000, subject to a \$130,000 mortgage) to newly formed Bear Co., a C corporation, for all of its stock. The \$130,000 liability exceeds Sam's \$100,000 basis by \$30,000, so Sam recognizes **\$30,000** of gain under §357(c). His stock basis is \$100,000 - \$130,000 + \$30,000 = **\$0**, and Bear Co.'s basis in the land is \$100,000 + \$30,000 = **\$130,000**.
>
> Change one fact: the land is free of debt, and Bear Co. gives Sam stock worth \$260,000 plus \$40,000 cash. Sam's realized gain is \$200,000, but he recognizes only the **\$40,000** of boot. His stock basis is \$100,000 - \$40,000 + \$40,000 = **\$100,000**, and Bear Co.'s basis in the land is \$100,000 + \$40,000 = **\$140,000**.

<MultipleChoice id="MCQ-TCP-00504">

Alex transfers equipment (FMV \$120,000, adjusted basis \$70,000) to newly formed Bear Co. in exchange for 80 of its 100 shares of common stock, worth \$100,000, and \$20,000 of cash. At the same time, Dana receives the other 20 shares, worth \$25,000, solely for services she will perform for Bear Co. What amount of gain does Alex recognize, and what is his basis in his Bear Co. stock, respectively?

- \$0; \$50,000
  > This treats the cash as tax-free and only subtracts it from basis. Boot is taxed to the extent of the realized gain, and the gain recognized is added back to basis.
- \$20,000; \$50,000
  > This recognizes the gain on the cash but leaves it out of basis. Stock basis is increased by the gain recognized, so the \$20,000 subtracted for the cash is added back.
- [o] \$20,000; \$70,000
  > Alex's 80% meets the control test, so he recognizes gain only to the extent of the \$20,000 of cash, and his basis is \$70,000 - \$20,000 + \$20,000 = \$70,000.
- \$50,000; \$100,000
  > This treats the exchange as fully taxable, as if Dana's shares defeated control. Alex alone owns 80% of the stock immediately afterward, which meets the test.

Dana receives her shares only for services, so she is not a transferor, but Alex alone owns exactly 80% of Bear Co.'s stock immediately after the exchange, and §351 applies. His realized gain is \$120,000 - \$70,000 = \$50,000, but he recognizes only the \$20,000 of cash boot. His stock basis is \$70,000 - \$20,000 of boot + \$20,000 of gain = \$70,000, and Bear Co.'s basis in the equipment is \$70,000 + \$20,000 = \$90,000. Dana has \$25,000 of ordinary income for her services.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00505">

Riley transfers land (FMV \$500,000, adjusted basis \$300,000) to newly formed Polar Inc. in exchange for all of its stock, and Polar assumes a \$100,000 mortgage on the land. Riley borrowed the \$100,000 against the land a week before the transfer and spent it on a family vacation; the loan had no business purpose. Riley has owned the land for 12 years. What amount of gain does Riley recognize, and what is his basis in his Polar stock, respectively?

- \$0; \$200,000
  > This applies the general rule that an assumed liability is not boot unless it exceeds basis. A liability assumed with no business purpose is treated as boot in full under §357(b).
- \$100,000; \$200,000
  > This recognizes the gain but leaves it out of basis. Stock basis is reduced by the \$100,000 liability and increased by the \$100,000 of gain recognized.
- [o] \$100,000; \$300,000
  > Under §357(b), the whole \$100,000 liability is boot, so Riley recognizes \$100,000 of his \$200,000 realized gain, and his stock basis is \$300,000 - \$100,000 + \$100,000.
- \$200,000; \$500,000
  > This treats the tainted liability as disqualifying the whole exchange. The liability becomes boot, but §351 still covers the rest of the exchange.

Riley owns all of Polar's stock after the transfer, so §351 applies. Normally a corporation's assumption of a liability is not boot, and gain arises only if liabilities exceed basis under §357(c), which they do not here. But Riley borrowed against the land just before the transfer for a personal purpose, so the assumption has no business purpose, and §357(b) treats the entire \$100,000 as boot. His realized gain is \$500,000 - \$300,000 = \$200,000, of which he recognizes the \$100,000 of boot. His stock basis is \$300,000 - \$100,000 liability + \$100,000 gain = \$300,000, and Polar's basis in the land is \$300,000 + \$100,000 = \$400,000.

</MultipleChoice>

#### Transfers to an Existing Corporation {/* #transfers-to-an-existing-corporation */}

<Picture name="new-investor-alone" />

Section 351 is not limited to new corporations. It applies whenever property is transferred to a corporation for its stock and the transferors as a group control the corporation immediately afterward. The trap is a new investor joining an existing corporation: the shares the old shareholders already own count toward control only if those shareholders are transferors in the same exchange. A newcomer who ends up with less than 80% of the stock, with no one else transferring property, is taxed as if the property had been sold.

An existing shareholder can join the control group by transferring property too, but a token transfer does not count. Stock issued for property of relatively small value, compared with the stock the shareholder already owns, is not treated as issued for property when the main purpose of the transfer is to qualify someone else's exchange. Under the IRS's ruling guidelines, property worth at least 10% of the value of the stock the shareholder already owns is not of relatively small value.

> **Example:** Kim owns all 100 shares of Cub Inc., worth \$400,000. Alex transfers land (FMV \$300,000, adjusted basis \$100,000) to Cub for 75 new shares, about 43% of the stock outstanding afterward. Alone, Alex lacks control, so he would recognize \$200,000 of gain and take a \$300,000 basis in his shares. If Kim transfers \$40,000 of cash for 10 more shares in the same exchange, her transfer equals 10% of the value of her existing stock, she counts as a transferor, and the two of them own all of Cub's stock. Alex's exchange then qualifies under §351, and his gain is deferred.

<MultipleChoice id="MCQ-TCP-00506">

Panda Industries has 100 shares of stock outstanding, all owned by Dana and worth \$500,000 in total. In a single exchange, Riley transfers equipment (FMV \$250,000, adjusted basis \$90,000) to Panda for 50 newly issued shares, and Dana transfers \$30,000 of cash for 6 newly issued shares, mainly so that Riley's exchange can qualify as a tax-free transfer to a controlled corporation. What amount of gain does Riley recognize, and what is his basis in his Panda stock, respectively?

- \$0; \$90,000
  > This counts Dana as a transferor. Her \$30,000 is only 6% of the value of the stock she already owned, short of the 10% guideline, so her shares do not count toward control.
- \$160,000; \$90,000
  > The gain is right, but stock received in a taxable exchange takes a basis equal to its FMV, \$250,000, not the basis of the equipment.
- [o] \$160,000; \$250,000
  > Riley alone owns 50 of the 156 shares, far short of 80%, so the exchange is taxable: \$250,000 - \$90,000 of gain and an FMV basis in the stock.
- \$250,000; \$250,000
  > This taxes the full value of the stock Riley receives. His gain is that value less his \$90,000 basis in the equipment.

Section 351 requires the transferors to own at least 80% of the stock immediately after the exchange. Riley receives 50 of the 156 shares then outstanding, about 32%. Dana's 106 shares would count only if she were a transferor, and a transfer of property of relatively small value made mainly to qualify another person's exchange does not make her one. Under the IRS's guideline, her property would have to be worth at least 10% of her existing \$500,000 of stock, or \$50,000. The exchange is therefore taxable to Riley, who recognizes \$250,000 - \$90,000 = \$160,000 of gain and takes a \$250,000 basis in his shares.

```drawing
id: FIG-TCP-00673
# Dana puts in too little for the old shares to count
text: Bars to compare. 10% of Dana's old shares: $50,000: $30,000 (Dana's cash) and $20,000 (missing). Shares after the exchange: 156: 50 (riley: 32%, and 80% is needed) and 106 (dana: not counted).
stack max=50000 10% of Dana's old shares: $50,000
- green 30000 $30,000 ;; Dana's cash
- (hatch) 20000 $20,000 ;; Missing
stack max=156 Shares after the exchange: 156
- green 50 50 ;; Riley: 32%, and 80% is needed
- gray 106 106 ;; Dana: not counted
```

</MultipleChoice>

#### Avoiding the Gain on Excess Debt {/* #avoiding-the-gain-on-excess-debt */}

Section 357(c) compares the liabilities that the corporation assumes with the adjusted basis of everything that the shareholder transfers, not with the basis of the mortgaged property alone. A shareholder whose debt is larger than the basis can therefore avoid the gain before the exchange in one of two ways: put in enough cash to cover the difference, or pay the debt down first. Either one costs the shareholder real money, and the gain in the property is deferred, not forgiven. Neither one helps when the debt had no business purpose, because §357(b) then treats all of it as boot, whatever the basis is.

> **Example:** Sam's land (FMV \$300,000, adjusted basis \$100,000) is subject to a \$130,000 mortgage. If he transfers the land alone, he recognizes \$30,000 of gain. If he adds \$30,000 of cash, he transfers property with a total basis of \$130,000, which equals the mortgage, so he recognizes **no gain**. His stock basis is \$130,000 - \$130,000 = \$0, and Bear Co. keeps his \$100,000 basis in the land. Paying \$30,000 of the mortgage before the exchange has the same result: the \$100,000 that is left equals the basis of the land.

```drawing
id: FIG-TCP-01172
# $30,000 of cash covers the rest of the mortgage
text: Two bars of $130,000 each. Sam transfers land with a basis of $100,000 and $30,000 of cash, and Bear Co. takes over a $130,000 mortgage, so nothing is left over to tax.
stack max=130000 What Sam transfers, at its basis
- green 100000 $100,000 ;; The land
- green 30000 $30,000 ;; Cash
stack max=130000 What Bear Co. takes over
- dark 130000 $130,000 ;; The mortgage
```

### S Corporation {/* #s-corporation */}

<Picture name="three-signers" />

Forming an S corporation is a §351 transaction exactly like forming a C corporation. The S election is a separate step, made on Form 2553 with the consent of every shareholder. To take effect for the current year, it must be filed no later than 2 months and 15 days after the start of that tax year (or at any time during the preceding year); a later election takes effect the following year. The two corporate forms differ only after formation, in how income, distributions, and liquidation are taxed.

<MultipleChoice id="MCQ-TCP-00507">

Panda Industries, a calendar-year C corporation, wants to be taxed as an S corporation beginning January 1, 2027. All of its shareholders will consent, and it will extend its 2026 return, due April 15, 2027. Without relief for a late election, what is the latest date Panda can file Form 2553?

- December 31, 2026
  > This assumes the election must be filed before the year it covers. Filing during the preceding year is allowed, but an election filed early in 2027 can still take effect for 2027.
- [o] March 15, 2027
  > An election takes effect for the current year if it is filed no later than 2 months and 15 days after the year begins, which for a calendar year is March 15.
- April 15, 2027
  > This ties the deadline to the due date of Panda's 2026 return. The election deadline runs from the start of the year the election is to cover, not from a return's due date.
- October 15, 2027
  > This uses the extended due date of Panda's 2026 return. Extending a return does not extend the time to make an S election.

Form 2553, signed with every shareholder's consent, takes effect for the current tax year if it is filed at any time during the preceding year or no later than 2 months and 15 days after the current year begins. For a calendar-year corporation, that is March 15, so Panda must file by March 15, 2027, for S status to begin January 1, 2027. Without relief, an election filed after that date takes effect January 1, 2028. The due dates of Panda's returns, extended or not, play no part in the deadline.

```drawing
id: FIG-TCP-00674
# The window closes two and a half months into the year
text: A timeline. January 1, 2026. January 1, 2027. March 15, 2027. A period: File here: S status from 2027. A period: From 2028.
timeline 0..18 pad=60
- 0 w=300 January 1, 2026
- 12 w=380 January 1, 2027
- 14.5 ^ w=420 __March 15, 2027__
- span green 0..14.5 File here: S status from 2027
- span gray 14.5..18 From 2028
```

</MultipleChoice>

### Partnership (§721) {/* #partnership-721 */}

A contribution of property for a partnership interest is tax-free under **§721**, with **no control requirement**.

| Item | Rule |
|---|---|
| **Gain** | Only if the partner's net liability relief exceeds the basis of everything the partner contributed |
| **Loss** | Never recognized |
| **Partner's outside basis** | Basis of property and cash contributed - liabilities the partnership assumes + the partner's share of partnership liabilities |
| **Partnership's inside basis** | Carryover basis |

> **Example:** Alex and Dana form Kodiak Partners as equal partners. Alex contributes equipment (FMV \$150,000, adjusted basis \$90,000, subject to a \$60,000 liability that the partnership assumes). Dana contributes \$90,000 cash.
>
> | Outside basis | Alex | Dana |
> |---|---|---|
> | Basis of property or cash contributed | \$90,000 | \$90,000 |
> | Less: liability assumed by the partnership | (\$60,000) | \$0 |
> | Plus: 50% share of the partnership's \$60,000 liability | \$30,000 | \$30,000 |
> | **Outside basis** | **\$60,000** | **\$120,000** |
>
> Alex's net liability relief of \$30,000 is less than his \$90,000 basis, so neither partner recognizes gain. Kodiak's basis in the equipment is \$90,000.

<MultipleChoice id="MCQ-TCP-00508">

Kim joins Bruin Partners, a general partnership, for a 25% interest. She contributes \$10,000 of cash and land (FMV \$200,000, adjusted basis \$40,000) subject to a \$120,000 recourse mortgage, which the partnership assumes. The mortgage was placed on the land five years ago to finance improvements. After the contribution, Kim's share of the mortgage is \$30,000, and Bruin has no other liabilities. What amount of gain does Kim recognize?

- \$0
  > This treats a §721 contribution as always tax-free. A partner recognizes gain when her net liability relief exceeds the basis of everything she contributed.
- [o] \$40,000
  > Kim's net relief is \$120,000 - \$30,000 = \$90,000, and the basis of what she contributed is \$40,000 + \$10,000 = \$50,000, so she recognizes \$40,000.
- \$50,000
  > This leaves the \$10,000 of cash out of the basis contributed. Net liability relief is compared with the basis of everything Kim contributed, cash included.
- \$70,000
  > This applies the corporate rule of §357(c), comparing the full \$120,000 mortgage with Kim's basis. A partner keeps her share of the debt, so only her net relief of \$90,000 counts.

The partnership's assumption of the mortgage is treated as a distribution of cash to Kim, and her 25% share of it as a contribution of cash by her, so her net relief is \$120,000 - \$30,000 = \$90,000. That exceeds the \$50,000 basis of the land and cash she contributed by \$40,000, so she recognizes \$40,000 of gain, and her outside basis is \$50,000 - \$90,000 + \$40,000 = \$0. Bruin takes a carryover \$40,000 basis in the land.

```drawing
id: FIG-TCP-00675
# Kim sheds more debt than the basis can cover
text: A running total: The mortgage, $120,000; Kim's 25% of it, minus $30,000; cash and land, at basis, minus $50,000; gain, $40,000.
bridge h=360 $
- (start) The // mortgage | 120000
- Kim's 25% // of it | -30000
- Cash and land, // at basis | -50000
- (total) Gain | 40000
[phone]
table | Amount
- The mortgage | $120,000
- Kim's 25% of it | (30,000)
- Cash and land, at basis | (50,000)
- (total) Gain | $40,000
```

</MultipleChoice>

### Comparing Formations {/* #comparing-formations */}

| Factor | C corporation (§351) | S corporation (§351) | Partnership (§721) |
|---|---|---|---|
| **Control requirement** | 80% of vote and of each other class | 80% of vote and of each other class | **None** |
| **Boot** | Gain to the extent of boot | Gain to the extent of boot | Cash received soon after may be a disguised sale |
| **Liabilities** | Gain if liabilities exceed basis | Gain if liabilities exceed basis | Gain if net liability relief exceeds basis |
| **Owner's basis** | Substituted basis, reduced by boot and liabilities assumed, increased by gain recognized | Same as a C corporation; entity debt never adds to basis | Contributed basis, adjusted for liabilities, including a share of entity debt |
| **Entity's basis** | Carryover plus gain recognized | Carryover plus gain recognized | Carryover |
| **Equity for services** | Ordinary income to the service provider at FMV; stock received only for services does not count toward control; the corporation deducts or capitalizes the cost | Same as a C corporation | A capital interest is ordinary income at FMV; a profits interest generally is not taxed on receipt |

:::warning

The control requirement is the biggest formation difference. A §351 exchange fails if the transferors end up with less than 80%, which can happen when a new investor contributes only services or when transferors who contribute at different times are not part of one plan. A partnership formation has no ownership threshold at all.

:::

Liabilities are the second big difference, and a schedule that runs the same contribution through each entity shows why.

> **Example:** Return to Sam's land (FMV \$300,000, adjusted basis \$100,000, subject to a \$130,000 mortgage). This time Pat joins him, contributing \$170,000 cash for half of the business, which matches Sam's \$170,000 of equity in the land. The mortgage is recourse, and the owners share losses equally, so in a partnership each owner's share of it is \$65,000.
>
> | | Corporation (C or S) under §351 | Partnership under §721 |
> |---|---|---|
> | Liability relief that counts against Sam | \$130,000 (all of it) | \$65,000 (\$130,000 - his \$65,000 share) |
> | Gain Sam recognizes | **\$30,000** (\$130,000 - \$100,000 basis) | **None** (\$65,000 is less than his \$100,000 basis) |
> | Sam's basis in his stock or interest | \$100,000 - \$130,000 + \$30,000 = **\$0** | \$100,000 - \$130,000 + \$65,000 = **\$35,000** |
> | Entity's basis in the land | \$130,000 | \$100,000 |
> | Pat's basis | \$170,000 | \$170,000 + \$65,000 share of the mortgage = \$235,000 |
>
> Pat's cash makes the two of them a control group, so the §351 result for Sam is the same as when he formed Bear Co. alone. Only the partnership lets Sam keep part of the debt in his basis, which is why mortgaged property is usually easier to contribute to a partnership.

```drawing
id: FIG-TCP-00103
# A partner's own share of the debt does not count
text: Sam's $130,000 mortgage, set against the $100,000 basis of the land. When a corporation takes over the mortgage, all $130,000 counts against Sam. The basis covers $100,000, and $30,000 is taxed. When a partnership takes it over, Sam's half, $65,000, stays with Sam. The other $65,000 is less than the basis, so nothing is taxed.
stack max=130000 In a corporation, the whole mortgage counts
- gray 100000 $100,000 ;; Covered by Sam's basis
- green 30000 $30,000 ;; Taxed
stack max=130000 In a partnership, half of it does
- gray 65000 $65,000 ;; Covered by Sam's basis
- (hatch) 65000 $65,000 ;; Still Sam's share
```

<MultipleChoice id="MCQ-TCP-00509">

Jordan, Sam, and Pat form a business with equal interests. Jordan contributes a building (FMV \$400,000, adjusted basis \$150,000) subject to a \$210,000 recourse mortgage, which financed improvements to it eight years ago and which the business assumes. Sam and Pat each contribute \$190,000 of cash. Partners would share the economic risk of loss on the mortgage equally. What amount of gain does Jordan recognize if the business is a partnership and if it is a corporation, respectively?

- \$0; \$0
  > This overlooks §357(c). In a §351 exchange, the shareholder recognizes gain to the extent the liabilities the corporation assumes exceed the basis of the property transferred.
- [o] \$0; \$60,000
  > In the partnership, Jordan's net relief of \$140,000 is less than his \$150,000 basis; in the corporation, the full \$210,000 counts and exceeds his basis by \$60,000.
- \$0; \$210,000
  > This treats the whole mortgage as boot under §357(b). That rule applies only when the assumption has a tax-avoidance purpose or no business purpose, and this mortgage financed improvements years ago.
- \$60,000; \$60,000
  > This applies the corporate rule to the partnership too, ignoring Jordan's share of the debt. As a partner, he picks up one-third of the mortgage, so only \$140,000 of net relief counts against his basis.

Both formations are tax-free except for the mortgage. In the partnership, Jordan is relieved of \$210,000 but picks up a one-third share of it, \$70,000, so his net relief is \$140,000; that is less than his \$150,000 basis, so he recognizes no gain and his outside basis is \$10,000. In the corporation, the three owners have control under §351, but Jordan keeps no share of the debt, so the full \$210,000 is compared with his \$150,000 basis, and he recognizes \$60,000 of gain under §357(c), leaving his stock with a zero basis.

```drawing
id: FIG-TCP-00676
# A partner keeps some of the debt, and a shareholder none
text: A table. Mortgage that Jordan sheds, Partnership: $140,000; Corporation: $210,000. Jordan's basis, Partnership: 150,000; Corporation: 150,000. Gain, Partnership: $0; Corporation: $60,000.
table | Partnership | Corporation
- Mortgage that Jordan sheds | $140,000 | $210,000
- Jordan's basis | 150,000 | 150,000
- (total) Gain | $0 | __$60,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00510">

Alex and Dana form Grizzly Partners, each contributing \$120,000 of cash. At formation, Kim receives a 20% interest in capital and profits for services she will perform, and Riley receives a 10% interest in future profits only, appraised at \$15,000, for managing the business. Riley's interest meets the IRS safe harbor for profits interests. What amount of ordinary income do Kim and Riley recognize on receiving their interests, respectively?

- \$0; \$0
  > This treats both interests as tax-free. Only a profits interest escapes tax on receipt; a capital interest received for services is ordinary income at its FMV.
- \$0; \$15,000
  > This reverses the rules. Kim's capital interest is taxed at its value, and Riley's profits interest, which meets the safe harbor, is not taxed on receipt despite its appraised value.
- [o] \$48,000; \$0
  > Kim's 20% share of the \$240,000 of capital is \$48,000 of ordinary income, and Riley's safe harbor profits interest is not taxed when received.
- \$48,000; \$15,000
  > Kim's \$48,000 is right, but a profits interest that meets the safe harbor is not taxed on receipt, whatever an appraisal says it is worth.

A partnership interest received for services is not a §721 contribution of property. If it is a capital interest, the service partner has ordinary income equal to the FMV of the capital share: if Grizzly liquidated right after formation, Kim would receive 20% × \$240,000 = \$48,000. A profits interest, which would receive nothing in an immediate liquidation, generally is not taxed when received if it meets the safe harbor, so Riley reports nothing now and is taxed on his share of profits as they are earned.

</MultipleChoice>

### Organizational, Start-Up, and Syndication Costs {/* #organizational-start-up-and-syndication-costs */}

<Picture name="openday" />

Every new business spends money getting started, and the rules for deducting it are nearly the same whichever entity the owners choose. **Organizational costs** are the costs of creating the entity itself, such as legal fees for drafting the charter or partnership agreement, state filing fees, and the costs of organizational meetings (§248 for a corporation, §709 for a partnership). **Start-up costs** are the costs of investigating and preparing to run the business before it opens, such as market studies, training employees, and advertising before opening (§195). For each category separately, the entity deducts up to \$5,000 in the year the business begins, reduced dollar for dollar by the category's costs above \$50,000, and amortizes the rest ratably over 180 months, starting with the month the business begins.

The entities differ on the costs of raising capital. A partnership's **syndication costs**, the costs of selling interests in it, such as brokerage commissions and offering documents, can be neither deducted nor amortized. A corporation's costs of issuing its stock are not deductible either; they reduce the capital it raises.

> **Example:** Bruin Partners begins business on October 1, 2026. It paid \$23,000 of legal and filing fees to organize and \$12,000 of commissions to sell interests in the partnership. It deducts \$5,000 of the organizational costs for 2026 and amortizes the other \$18,000 at \$100 a month, \$300 for October through December, for a total of \$5,300. The \$12,000 of commissions is never deducted.

<MultipleChoice id="MCQ-TCP-00511">

Honey Bear Partners, a calendar-year partnership, begins business on July 1, 2026. Before then, it paid \$32,000 of legal and state filing fees to organize the partnership and \$18,000 of brokerage commissions to sell partnership interests to investors. It has no start-up costs, and it claims the largest deduction the law allows. What is Honey Bear's deduction for these costs for 2026?

- [o] \$5,900
  > The \$32,000 of organizational costs gives a \$5,000 deduction plus 6 months of amortization on the other \$27,000, \$150 a month; the commissions are never deducted.
- \$6,500
  > This treats the commissions as organizational costs. They are syndication costs, which can be neither deducted nor amortized.
- \$6,800
  > This amortizes for a full 12 months. Amortization starts with the month the business begins, so 2026 has only July through December, 6 months.
- \$7,700
  > This amortizes over 60 months, the period under the rules before 2004. Organizational costs are now amortized over 180 months.

The \$32,000 of legal and filing fees are organizational costs. They are under \$50,000, so Honey Bear deducts the full \$5,000 for 2026 and amortizes the other \$27,000 over 180 months, \$150 a month, starting in July: \$150 × 6 = \$900. Its deduction is \$5,000 + \$900 = \$5,900. The \$18,000 of commissions to sell interests are syndication costs, which are neither deductible nor amortizable.

```drawing
id: FIG-TCP-00678
# The cost of selling interests is never deducted
text: A bar. All of the costs: $50,000: $5,000 (at once), $27,000 (over 180 months) and $18,000 (never: commissions). Six months of the middle part comes to $900 for 2026.
stack max=50000 All of the costs: $50,000
- green 5000 $5,000 ;; At once
- gray 27000 $27,000 ;; Over 180 months
- (hatch) 18000 $18,000 ;; Never: commissions
small Six months of the middle part comes to $900 for 2026.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00512">

Polar Inc., a calendar-year C corporation, was incorporated and began business on April 1, 2026. Before opening, it paid \$14,000 of legal and state fees to incorporate, \$54,500 of start-up costs for market studies and employee training, and \$9,000 of commissions to sell its stock. It claims the largest deduction the law allows. What is Polar's total deduction for these costs for 2026?

- \$3,200
  > This deducts only the start-up costs. The legal and state fees to incorporate are organizational costs, which a corporation deducts and amortizes like start-up costs; only the stock commissions are not deductible.
- \$3,425
  > This combines the two categories under one \$5,000 limit and \$50,000 threshold. Organizational costs and start-up costs each have their own.
- \$8,175
  > This denies the whole \$5,000 start-up deduction because the costs exceed \$50,000. The \$5,000 is reduced only by the \$4,500 excess, leaving \$500.
- [o] \$8,650
  > The start-up costs give \$500 plus \$2,700 of amortization, and the organizational costs give \$5,000 plus \$450, for \$3,200 + \$5,450.

Each category is figured separately, with amortization for April through December, 9 months. The \$54,500 of start-up costs exceeds \$50,000 by \$4,500, so the immediate deduction is \$5,000 - \$4,500 = \$500, and the other \$54,000 is amortized at \$300 a month: \$500 + \$2,700 = \$3,200. The \$14,000 of organizational costs gives the full \$5,000 plus \$9,000 / 180 = \$50 a month: \$5,000 + \$450 = \$5,450. The total is \$3,200 + \$5,450 = \$8,650. The \$9,000 of commissions to sell stock reduces the capital Polar raised and is never deducted.

```drawing
id: FIG-TCP-00679
# Each kind of cost has its own $5,000, and its own limit
text: A table. Cost, Start-up: $54,500; Organizational: $14,000. Deducted at once, Start-up: 500; Organizational: 5,000. Nine months of the rest, Start-up: 2,700; Organizational: 450. For 2026, Start-up: $3,200; Organizational: $5,450.
table | Start-up | Organizational
- Cost | $54,500 | $14,000
- Deducted at once | __500__ | 5,000
- Nine months of the rest | 2,700 | 450
- (total) For 2026 | $3,200 | $5,450
[phone]
table | Start-up | Organizing
- Cost | $54,500 | $14,000
- At once | __500__ | 5,000
- Nine months | 2,700 | 450
- (total) For 2026 | $3,200 | $5,450
```

</MultipleChoice>

---

## Liquidation {/* #liquidation */}

### C Corporation {/* #c-corporation */}

<Picture name="closed-store" />

A C corporation's liquidation is usually the most expensive exit, because it triggers **two levels of tax**. The corporation recognizes gain and loss on its assets as if it sold them at FMV (§336), and each shareholder recognizes capital gain or loss equal to the FMV received minus stock basis (§331). The shareholder's basis in the property is FMV.

> **Example:** Panda Industries, a C corporation, owns land (FMV \$500,000, basis \$200,000) and \$63,000 of cash. It liquidates. Its \$300,000 gain on the land produces \$63,000 of corporate tax (21%), which the cash pays. It then distributes the land to its sole shareholder, Dana, whose stock basis is \$150,000. Dana recognizes a \$350,000 capital gain (\$500,000 - \$150,000), and at 23.8% she owes \$83,300. The total tax on the liquidation is **\$146,300**.

Dana receives land and no cash, so she has to find the \$83,300 somewhere else. Panda could instead sell the land for \$500,000 and distribute the proceeds. The corporate gain, the shareholder's gain, and the total tax are all the same, but Dana has the cash to pay with. Keeping the land makes sense only if she wants the land itself. In that case, her basis is its \$500,000 FMV, so a sale at that price produces no third tax.

Assets that have declined can lower the first tax. If Panda also had equipment with an FMV of \$10,000 and an adjusted basis of \$60,000, its \$50,000 loss would be recognized in the liquidation, unless one of the limits below applies, and would save \$10,500 of corporate tax against the gain on the land. Distributed as a dividend while Panda was still in business, the same equipment would have produced no loss at all.

Loss recognition is limited. No loss is allowed on property distributed to a shareholder who owns more than 50% if the distribution is not pro rata (the shareholders do not each receive their proportionate share of the property) or the property was acquired in a §351 transfer or capital contribution within the previous 5 years.

**Subsidiary liquidation (§332).** When a parent corporation owns at least 80% of a subsidiary's vote and value, neither recognizes gain or loss, and the parent takes a carryover basis in the assets and inherits the subsidiary's tax attributes. Only the parent gets this treatment. On property distributed to minority shareholders, the subsidiary recognizes gain (but not loss) as in any liquidation, and the minority shareholders recognize capital gain or loss under §331.

<MultipleChoice id="MCQ-TCP-00513">

Grizzly Inc., a C corporation with no liabilities, adopts a plan of complete liquidation. Its assets are land (FMV \$600,000, adjusted basis \$200,000) and \$100,000 of cash. Grizzly pays the 21% corporate tax on its gain on the land out of the cash, then distributes the land and the remaining cash to its sole shareholder, Alex, whose stock basis is \$250,000. What amount of gain should Alex recognize on the liquidation?

- \$350,000
  > This counts only the land. Alex also receives the \$16,000 of cash left after Grizzly pays its tax, and that cash is part of his amount realized.
- [o] \$366,000
  > Grizzly's \$84,000 tax leaves \$16,000 of cash, so Alex receives \$616,000 of land and cash for stock with a \$250,000 basis.
- \$400,000
  > This is Grizzly's gain on the land, which Grizzly itself is taxed on. Alex's gain is a second level of tax, measured by what he receives less his stock basis.
- \$450,000
  > This ignores Grizzly's tax on the land, as if Alex received all \$100,000 of cash. The corporate tax is paid before the distribution, so it reduces what Alex receives.

Grizzly recognizes a \$400,000 gain on distributing the land, as if it sold it at FMV, and pays 21% × \$400,000 = \$84,000 of tax, leaving \$16,000 of cash. Alex receives land worth \$600,000 and \$16,000 of cash and recognizes a capital gain of \$616,000 - \$250,000 = \$366,000. His basis in the land is its \$600,000 FMV. The same appreciation is taxed twice, once to Grizzly and again to Alex.

```drawing
id: FIG-TCP-00680
# The corporate tax comes out before Alex's gain
text: A running total: Land, $600,000; cash, plus $100,000; Grizzly's tax, minus $84,000; stock's basis, minus $250,000; Alex's gain, $366,000.
bridge h=360 $
- (start) Land | 600000
- Cash | +100000
- Grizzly's // tax | -84000
- Stock's // basis | -250000
- (total) Alex's // gain | 366000
[phone]
table | Amount
- Land | $600,000
- Cash | 100,000
- Grizzly's tax | (84,000)
- Stock's basis | (250,000)
- (total) Alex's gain | $366,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00514">

Kodiak Corp. owns 85% of the vote and value of the only class of stock of Cub Inc.; unrelated individuals own the other 15%. Cub, which has no liabilities, adopts a plan of complete liquidation and distributes land A (FMV \$850,000, adjusted basis \$500,000) to Kodiak and land B (FMV \$150,000, adjusted basis \$60,000) to the minority shareholders, in proportion to their stock. What amount of gain does Cub recognize on the liquidation?

- \$0
  > This extends §332 nonrecognition to all of Cub's distributions. Only the distribution to the 80% parent is tax-free; Cub is taxed on property it distributes to minority shareholders as in any liquidation.
- [o] \$90,000
  > Cub recognizes no gain on land A, distributed to its 80% parent, but recognizes the \$90,000 of gain on land B, distributed to the minority shareholders.
- \$350,000
  > This reverses the rule, taxing the land distributed to Kodiak. The distribution to the 80% parent is the one that is tax-free.
- \$440,000
  > This taxes both distributions, as in an ordinary liquidation. Because Kodiak owns at least 80%, Cub recognizes no gain on the land it distributes to Kodiak.

Kodiak owns at least 80% of Cub's vote and value, so the liquidation is tax-free to Kodiak under §332, Cub recognizes no gain on land A, and Kodiak takes a \$500,000 carryover basis in it. The minority shareholders are outside §332. Cub recognizes the \$90,000 of gain on land B as if it had sold it (a loss would not have been allowed), and the minority shareholders recognize capital gain or loss under §331 and take a \$150,000 basis in land B.

```drawing
id: FIG-TCP-00681
# Only the land that leaves the group is taxed
text: Bars to compare. Land A, to Kodiak: $350,000 (gain not recognized). Land B, to the minority: $90,000 (gain recognized).
stack max=350000 Land A, to Kodiak
- (hatch) 350000 $350,000 ;; Gain not recognized
stack max=350000 Land B, to the minority
- green 90000 $90,000 ;; Gain recognized
```

</MultipleChoice>

### S Corporation {/* #s-corporation-1 */}

<Picture name="selling-off-the-shop" />

An S corporation also recognizes gain and loss on its assets as if it sold them, but the gain passes through to the shareholders and increases their stock basis before they compute their own gain or loss on the stock. The result is **one level of tax**. The character can still differ: the entity-level gain keeps its character (such as ordinary depreciation recapture), while the shareholder's gain or loss on the stock is capital. If the corporation converted from C status within the last 5 years, the built-in gains tax can also apply.

> **Example:** Polar Inc., an S corporation, is owned entirely by Jordan, whose stock basis is \$100,000. Its only asset is equipment (FMV \$180,000, adjusted basis \$100,000). In liquidation, Polar recognizes an \$80,000 gain, which passes through to Jordan and raises his stock basis to \$180,000. Jordan receives the \$180,000 of equipment and has **no further gain**. He is taxed once, on the \$80,000.

The split in character can work against the shareholder. When stock basis is higher than the corporation's basis in its assets, as it often is after the shareholder buys the stock from someone else, the pass-through can bring ordinary income, such as depreciation recapture, while the stock produces a capital loss, which offsets ordinary income only up to \$3,000 a year.

<MultipleChoice id="MCQ-TCP-00515">

Jordan owns all of the stock of Bruin Inc., which has been an S corporation since its formation, and his stock basis is \$150,000. Bruin's only asset is equipment that cost \$260,000, has an adjusted basis of \$80,000, and is worth \$200,000; Bruin has no liabilities. Bruin liquidates and distributes the equipment to Jordan. Apart from the gain that passes through to him from Bruin, what gain or loss does Jordan recognize on his stock?

- No gain or loss
  > This would be the result if the pass-through gain raised Jordan's basis to exactly \$200,000. Here it raises his basis to \$270,000, more than the value he receives.
- \$50,000 capital gain
  > This compares the equipment's value with Jordan's basis before the pass-through. Bruin's \$120,000 gain raises his stock basis first, to \$270,000.
- \$70,000 ordinary loss
  > The amount is right, but a loss on stock in a liquidation is capital. Only the gain that passes through from Bruin keeps its ordinary character as depreciation recapture.
- [o] \$70,000 capital loss
  > Bruin's \$120,000 gain raises Jordan's basis to \$270,000, and receiving \$200,000 of equipment for that stock produces a \$70,000 capital loss.

Bruin recognizes \$200,000 - \$80,000 = \$120,000 of gain on distributing the equipment, all of it ordinary §1245 recapture because it is less than the \$180,000 of depreciation taken. The gain passes through to Jordan as ordinary income and raises his stock basis to \$270,000. He then receives \$200,000 of equipment for his stock and recognizes a \$70,000 capital loss. His net economic gain is \$50,000, but it comes as \$120,000 of ordinary income and a \$70,000 capital loss, which offsets ordinary income only up to \$3,000 a year if he has no capital gains. His basis in the equipment is \$200,000.

</MultipleChoice>

#### Built-In Gains Tax in a Liquidation {/* #built-in-gains-tax-in-a-liquidation */}

<Picture name="five-year-gate" />

A corporation that converts from C to S status brings its C corporation appreciation with it. If it sells or distributes an asset during the 5-year recognition period that begins on its first day as an S corporation, it pays the **built-in gains tax**, at the 21% corporate rate, on the part of the gain that existed at conversion. A liquidation is no exception: the gain the corporation recognizes on distributing its assets is recognized built-in gain to the extent of each asset's built-in gain at conversion. Appreciation after the conversion is not subject to the tax. The taxed amount for a year cannot exceed the corporation's taxable income figured as if it were a C corporation, and the total taxed over the period cannot exceed its net unrealized built-in gain at conversion.

The corporation pays the tax, and the tax passes through to the shareholders as a loss with the same character as the gain that caused it. The shareholders are therefore taxed on the gain less the tax, which raises their stock basis before they figure their own gain or loss on the stock.

> **Example:** Sloth Inc. elected S status effective January 1, 2025, when its land had a basis of \$100,000 and a value of \$250,000. In 2027 it liquidates and distributes the land, now worth \$300,000, to its sole shareholder. Sloth recognizes \$200,000 of gain, of which \$150,000 is built-in gain, and pays 21% × \$150,000 = \$31,500 of built-in gains tax from its cash. The shareholder reports the \$200,000 gain and a \$31,500 loss, a net \$168,500.

<MultipleChoice id="MCQ-TCP-00516">

Sun Bear Inc., a calendar-year C corporation, elected S status effective January 1, 2024, when its only built-in gain or loss was on land (adjusted basis \$200,000, FMV \$320,000). In 2026, it distributes the land, now worth \$400,000, to its sole shareholder, Dana, in complete liquidation. Its taxable income, figured as if it were a C corporation, exceeds its built-in gain. What are its built-in gains tax and the net gain from the land that passes through to Dana, respectively?

- \$0; \$200,000
  > This treats a liquidating distribution as outside the tax. Gain an S corporation recognizes on distributing property in liquidation during the recognition period, which runs through 2028, is recognized built-in gain.
- \$16,800; \$183,200
  > This taxes the \$80,000 of appreciation since the conversion. The tax applies to the \$120,000 of gain that existed at conversion, and later appreciation is free of it.
- [o] \$25,200; \$174,800
  > The \$120,000 of built-in gain is taxed at 21%, and the \$25,200 of tax passes through as a loss, leaving \$200,000 - \$25,200 of net gain.
- \$25,200; \$200,000
  > The tax is right, but it passes through to Dana as a loss, which reduces the net gain she reports to \$174,800.

Sun Bear's recognition period began on January 1, 2024, its first day as an S corporation, and runs for 5 years, through December 31, 2028, so the 2026 liquidation falls within it. Distributing the land produces \$400,000 - \$200,000 = \$200,000 of gain, of which \$320,000 - \$200,000 = \$120,000 existed at conversion. Taxable income does not limit the tax, which is 21% × \$120,000 = \$25,200. The tax is treated as a loss of the same character as the gain, so a net \$200,000 - \$25,200 = \$174,800 passes through to Dana and raises her stock basis before she figures her gain or loss on the stock.

```drawing
id: FIG-TCP-00683
# Only the gain from the C years is taxed to Sun Bear
text: Bars to compare. Gain on the land: $200,000: $120,000 (there at conversion: taxed at 21%) and $80,000 (since then). Where it goes: $25,200 (tax) and $174,800 (passes through to Dana).
stack max=200000 Gain on the land: $200,000
- green 120000 $120,000 ;; There at conversion: taxed at 21%
- gray 80000 $80,000 ;; Since then
stack max=200000 Where it goes
- green 25200 $25,200 ;; Tax
- gray 174800 $174,800 ;; Passes through to Dana
```

</MultipleChoice>

### Partnership {/* #partnership */}

<Picture name="settle-up" />

A partnership recognizes **no gain or loss** when it distributes property in liquidation. The partner recognizes gain only if cash received exceeds outside basis, and loss only if the partner receives nothing but cash, unrealized receivables, and inventory with a total basis below outside basis. Otherwise, the partner's remaining outside basis becomes the basis of the property received, so any gain is deferred until the partner sells it.

> **Example:** Kodiak Partners, which by now has repaid its debt, distributes \$50,000 cash and land (inside basis \$80,000, FMV \$120,000) to Dana in liquidation of her interest. Dana's outside basis is \$140,000. The cash reduces it to \$90,000, and Dana takes a **\$90,000** basis in the land. No one recognizes gain or loss. (Because Dana contributed only cash, the 7-year rules that tax a contributing partner's precontribution gain, covered in [Tax Planning for Partnerships](./tax-planning-for-partnerships.md#nonliquidating-distributions), do not apply.)

Unrealized receivables and inventory never take a higher basis than the partnership had in them. That is why a partner who receives only cash and those assets can recognize a loss: whatever outside basis is left after the cash and the partnership's basis in the assets is a capital loss.

<MultipleChoice id="MCQ-TCP-00517">

Cub Partners, which has no liabilities, holds only cash and inventory. In liquidation of Taylor's interest, it distributes to her \$20,000 of cash and inventory with an inside basis of \$15,000 and an FMV of \$25,000, her proportionate share of each. Taylor's outside basis is \$90,000. What amount of loss does Taylor recognize?

- \$0
  > This carries the leftover basis over to the inventory, as would happen with land or other property. Inventory takes no more than the partnership's \$15,000 basis, so the rest of Taylor's basis is a loss.
- \$45,000
  > This subtracts the inventory's \$25,000 value. A distributed asset is measured at its basis, not its value, and inventory takes the partnership's \$15,000 basis.
- [o] \$55,000
  > Taylor's \$90,000 basis, less \$20,000 of cash and the inventory's \$15,000 carryover basis, leaves \$55,000 that no asset can absorb, a capital loss.
- \$70,000
  > This ignores the inventory, as if only the cash were distributed. The inventory takes a \$15,000 basis, which reduces the loss.

Taylor receives only cash and inventory, so the loss rule applies. The cash reduces her \$90,000 outside basis to \$70,000, and the inventory takes the partnership's \$15,000 basis and no more, leaving \$55,000 of basis with nowhere to go. Taylor recognizes a \$55,000 capital loss. Her basis in the inventory is \$15,000, so she will have \$10,000 of ordinary income if she sells it for \$25,000 within 5 years. Had she received land instead of inventory, the land would have taken the remaining \$70,000 of basis, and she would have recognized no loss.

```drawing
id: FIG-TCP-00684
# The basis that the inventory cannot take is a loss
text: A bar. Taylor's basis: $90,000: $20,000 (cash), $15,000 (inventory) and $55,000 (loss).
stack max=90000 Taylor's basis: $90,000
- gray 20000 $20,000 ;; Cash
- gray 15000 $15,000 ;; Inventory
- green 55000 $55,000 ;; Loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00518">

Riley joined Bruin Partners years ago by contributing only cash. Bruin, which has no liabilities, distributes \$70,000 of cash and land (inside basis \$45,000, FMV \$60,000) to Riley in complete liquidation of his interest. The land is not inventory, and the distribution is Riley's proportionate share of each of Bruin's assets. Riley's outside basis is \$100,000. What is Riley's basis in the land?

- [o] \$30,000
  > The \$70,000 of cash reduces Riley's \$100,000 outside basis to \$30,000, and in a liquidating distribution the land takes all of the basis that is left.
- \$45,000
  > This carries over Bruin's inside basis, the rule for a nonliquidating distribution when enough outside basis remains. In a liquidation, the land takes whatever outside basis is left after the cash.
- \$60,000
  > This gives the land an FMV basis, the rule for a corporate liquidation. A partnership liquidation gives the land the partner's remaining outside basis instead.
- \$100,000
  > This ignores the cash. Cash is applied against outside basis first, so only \$30,000 is left for the land.

Bruin recognizes no gain or loss on the distribution. Riley recognizes no gain, because the \$70,000 of cash does not exceed his \$100,000 outside basis, and no loss, because he received land, not only cash, receivables, and inventory. The cash reduces his outside basis to \$30,000, which becomes his basis in the land, \$15,000 less than Bruin's inside basis. The \$30,000 by which the land's value exceeds that basis is deferred until Riley sells the land.

</MultipleChoice>

### Comparing Liquidations {/* #comparing-liquidations */}

| Factor | C corporation | S corporation | Partnership |
|---|---|---|---|
| **Entity-level gain** | Yes, taxed at 21% | Yes, but passes through to shareholders | **No** |
| **Owner-level gain or loss** | Capital gain or loss: FMV - stock basis | Capital gain or loss: FMV - stock basis after the pass-through | Gain only if cash exceeds outside basis; loss only with cash, receivables, and inventory alone |
| **Levels of tax** | **Two** | **One** | **One**, often deferred |
| **Owner's basis in property received** | FMV | FMV | Remaining outside basis |
| **Special rule** | §332 for an 80% subsidiary | Built-in gains tax if within 5 years of conversion | A partner who contributed appreciated property within 7 years can be taxed on the precontribution gain (§704(c)(1)(B) and §737) |

> **Example:** Run Panda Industries' liquidation through all three entities. The entity holds land (FMV \$500,000, basis \$200,000) and \$63,000 of cash, the owner's basis in the stock or interest is \$150,000, and every gain the owner reports is taxed at 23.8%. As an S corporation, Panda has never been a C corporation; as a partnership, it has no liabilities.
>
> | | C corporation | S corporation | Partnership |
> |---|---|---|---|
> | Entity-level tax | \$63,000 (21% × \$300,000) | None; the \$300,000 gain passes through and raises stock basis to \$450,000 | None |
> | Owner receives | Land worth \$500,000 | Land worth \$500,000 and \$63,000 cash | Land and \$63,000 cash |
> | Owner's gain | \$500,000 - \$150,000 = \$350,000 | \$563,000 - \$450,000 = \$113,000 | None |
> | Tax now | \$63,000 + \$83,300 = **\$146,300** | 23.8% × (\$300,000 + \$113,000) = **\$98,294** | **\$0** |
> | Owner's basis in the land | \$500,000 | \$500,000 | \$150,000 - \$63,000 = **\$87,000** |
>
> The S corporation taxes the same \$413,000 of total appreciation once instead of twice. The partnership taxes none of it now; the \$413,000 is deferred in the land's \$87,000 basis until the owner sells it.

```drawing
id: FIG-TCP-00104
# In a partnership, the whole gain waits in the land
text: What the owner of Panda Industries has after each liquidation. As a C corporation, $146,300 of tax is due now, and the owner's basis in the land is its full $500,000 value. As an S corporation, $98,294 is due, with the same $500,000 basis. As a partnership, no tax is due now, but the owner's basis in the land is only $87,000, and $413,000 of gain is still to be taxed.
stack max=500000 C corporation: $146,300 of tax now
- gray 500000 $500,000 ;; Basis in the land
stack max=500000 S corporation: $98,294 of tax now
- gray 500000 $500,000 ;; Basis in the land
stack max=500000 Partnership: no tax now
- gray 87000 $87,000 ;; Basis
- green 413000 $413,000 ;; Gain, taxed when the owner sells
```

<MultipleChoice id="MCQ-TCP-00519">

Kodiak Inc., an S corporation that has never been a C corporation, has no liabilities and holds land (FMV \$400,000, adjusted basis \$150,000) and \$60,000 of cash. Its sole shareholder, Sam, has a stock basis of \$120,000, and every gain Sam reports is taxed at 23.8%. Kodiak has owned the land for eight years. It liquidates and distributes the land and the cash to Sam. What is the total federal income tax on the liquidation?

- \$0
  > This applies the partnership rule, under which a partner who receives property and less cash than outside basis recognizes nothing. An S corporation recognizes gain on distributed property, and the gain passes through to Sam.
- \$21,420
  > This taxes only Sam's \$90,000 gain on his stock. The \$250,000 gain that passes through from Kodiak raises his basis, but Sam is also taxed on it.
- \$59,500
  > This taxes only the \$250,000 pass-through gain, as if the higher basis absorbed everything Sam receives. He receives \$460,000 for stock with a \$370,000 basis, so \$90,000 more is taxed.
- [o] \$80,920
  > Sam is taxed once on all \$340,000 of appreciation, the \$250,000 pass-through gain plus the \$90,000 gain on his stock, at 23.8%.

Kodiak recognizes a \$250,000 gain on distributing the land (\$400,000 - \$150,000), which passes through to Sam and raises his stock basis from \$120,000 to \$370,000. He receives \$460,000 of land and cash and recognizes a \$90,000 capital gain on his stock. His total gain is \$340,000, the same as the \$460,000 he receives less his original \$120,000 basis, and the tax is 23.8% × \$340,000 = \$80,920. Kodiak itself owes nothing, because it has never been a C corporation, so no built-in gains tax applies. Sam's basis in the land is its \$400,000 FMV.

```drawing
id: FIG-TCP-00686
# Sam reports two gains, but no dollar is taxed twice
text: A bar. What Sam receives: $460,000: $120,000 (Sam's old basis), $250,000 (gain from Kodiak) and $90,000 (gain on the stock). At 23.8%, the tax on $340,000 is $80,920.
stack max=460000 What Sam receives: $460,000
- gray 120000 $120,000 ;; Sam's old basis
- green 250000 $250,000 ;; Gain from Kodiak
- dark 90000 $90,000 ;; Gain on the stock
small At 23.8%, the tax on $340,000 is $80,920.
```

</MultipleChoice>

### Liabilities in a Liquidation {/* #liabilities-in-a-liquidation */}

<Picture name="bills" />

The liquidations above involve entities with no debts. Liabilities change the arithmetic in both kinds of entity, in different ways.

**Corporations.** When a corporation distributes property subject to a liability, or the shareholder assumes a liability in connection with the distribution, the property's FMV is treated as no less than the liability (§336(b)). A corporation therefore cannot avoid gain by distributing property encumbered beyond its value. On the shareholder's side, the liability reduces what the shareholder receives: the amount realized under §331 is the FMV of the property less the liabilities the shareholder assumes or takes it subject to.

**Partnerships.** A partner's outside basis includes a share of the partnership's liabilities. When the partner's interest is liquidated, the partner is relieved of that share, and the relief is treated as a distribution of cash (§752(b)). It reduces outside basis along with any actual cash, before any property takes a basis, and if the two together exceed outside basis, the partner recognizes gain.

> **Example:** Sloth Partners liquidates Riley's interest by distributing \$20,000 of cash and land (inside basis \$30,000, FMV \$50,000), and the remaining partners take over his \$40,000 share of its debts. Riley's outside basis is \$70,000, including that share. The \$40,000 of liability relief and the \$20,000 of cash reduce his basis to \$10,000, which becomes his basis in the land. Had his share of the debts been \$60,000 with the same \$70,000 basis, the \$80,000 of cash and relief would have exceeded his basis, he would have recognized \$10,000 of gain, and the land would have taken a zero basis.

<MultipleChoice id="MCQ-TCP-00520">

Panda Industries, a C corporation, adopts a plan of complete liquidation. It distributes to its sole shareholder, Kim, \$200,000 of cash and land (FMV \$100,000, adjusted basis \$40,000) that Kim takes subject to a \$130,000 nonrecourse mortgage. Kim's stock basis is \$150,000. What amount of gain does Panda recognize on distributing the land?

- \$0
  > This reasons that land worth less than its mortgage gives Kim no net value. Panda is taxed as if it sold the land, and §336(b) treats the price as at least the \$130,000 mortgage.
- \$30,000
  > This counts only the \$30,000 by which the mortgage exceeds the land's value. The whole \$130,000 is treated as the land's value, and the gain is that amount less the \$40,000 basis.
- \$60,000
  > This uses the land's actual \$100,000 value. Because Kim takes the land subject to a larger liability, its value is treated as no less than \$130,000.
- [o] \$90,000
  > The land's value is treated as no less than the \$130,000 mortgage it is subject to, so Panda's gain is \$130,000 - \$40,000.

A liquidating corporation recognizes gain as if it sold each distributed asset at its FMV (§336(a)). When the property is subject to a liability, its FMV is treated as no less than the liability (§336(b)), so the land is treated as worth \$130,000, not \$100,000. Panda's gain is \$130,000 - \$40,000 = \$90,000, as it would be if a lender foreclosed on the land.

```drawing
id: FIG-TCP-00687
# The land counts for as much as the mortgage on it
text: Bars to compare. The mortgage: $130,000: $40,000 (the land's basis) and $90,000 (gain). The land's value: $100,000 (lower, so not used).
stack max=130000 The mortgage: $130,000
- gray 40000 $40,000 ;; The land's basis
- green 90000 $90,000 ;; Gain
stack max=130000 The land's value
- (hatch) 100000 $100,000 ;; Lower, so not used
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00521">

Moon Bear Partners, which has no unrealized receivables or inventory, distributes to Dana \$40,000 of cash and land (inside basis \$20,000, FMV \$50,000) in complete liquidation of her interest, her proportionate share of each asset. The remaining partners take over her \$50,000 share of the partnership's liabilities. Dana's outside basis is \$80,000, including that share, and she contributed only cash when she joined. What amount of gain does Dana recognize, and what is her basis in the land, respectively?

- \$0; \$40,000
  > This ignores the relief from Dana's share of the liabilities. It is treated as a distribution of \$50,000 of cash, which, with the \$40,000 of actual cash, exceeds her basis.
- [o] \$10,000; \$0
  > Cash of \$40,000 and liability relief of \$50,000 exceed Dana's \$80,000 basis by \$10,000, which is gain, and no basis is left for the land.
- \$10,000; \$20,000
  > The gain is right, but the land does not take Moon Bear's inside basis. It takes whatever outside basis is left after the cash and liability relief, which is nothing.
- \$60,000; \$50,000
  > This applies the corporate rule, taxing Dana on the value of everything she receives and giving the land an FMV basis. A partner recognizes gain only when cash, including liability relief, exceeds outside basis.

Dana's relief from her \$50,000 share of the partnership's liabilities is treated as a distribution of cash, so she is treated as receiving \$40,000 + \$50,000 = \$90,000 of cash. That exceeds her \$80,000 outside basis by \$10,000, which she recognizes as gain. Her outside basis is then zero, so the land takes a zero basis, and the \$50,000 by which its value exceeds that basis is deferred until she sells it.

```drawing
id: FIG-TCP-00688
# Debt that others take over counts as cash
text: A running total: Cash, $40,000; share of the debts, plus $50,000; Dana's basis, minus $80,000; gain, $10,000. No basis is left for the land.
bridge h=360 $
- (start) Cash | 40000
- Share of // the debts | +50000
- Dana's // basis | -80000
- (total) Gain | 10000
small No basis is left for the land.
[phone]
table | Amount
- Cash | $40,000
- Share of the debts | 50,000
- Dana's basis | (80,000)
- (total) Gain | $10,000
small No basis is left for the land.
```

</MultipleChoice>

---

## Planning Strategies {/* #planning-strategies */}

### When to Choose Each Entity {/* #when-to-choose-each-entity */}

| Situation | Usual choice | Reason |
|---|---|---|
| Startup expecting early losses and significant borrowing | Partnership or LLC | Losses pass through, and entity debt adds to partner basis |
| Profitable service business with active owners | S corporation | Payroll tax applies only to a reasonable salary |
| Business with foreign or corporate investors | C corporation or partnership | An S corporation is not available |
| Business reinvesting most profits for years | C corporation | The 21% rate applies while the second tax is deferred |
| Business that expects to distribute appreciated property | Partnership | No entity-level gain on distributions |
| Business needing more than one class of equity | Partnership or C corporation | An S corporation is limited to one class of stock |
| Business planning an initial public offering | C corporation | The standard structure for public companies |
| Founders expecting to sell their stock at a large gain after 3 to 5 years | C corporation | Only C corporation stock can qualify for the §1202 exclusion |

<MultipleChoice id="MCQ-TCP-00522">

Alex and Dana, both U.S. citizens, will work full time in their new renovation business. They expect it to be profitable, borrow little, and pay out most of its profit each year, and they want limited liability and the lowest payroll and self-employment taxes the law allows. Which of the following forms of business fits best?

- [o] An S corporation
  > Owners who work in an S corporation pay payroll tax only on a reasonable salary, the rest of the profit comes out as distributions free of payroll tax, and the profit is taxed only once.
- A C corporation
  > A C corporation also limits payroll tax to salaries, but profit paid out each year is taxed twice: at 21% in the corporation and again as dividends.
- A general partnership
  > General partners pay self-employment tax on their whole distributive share, and each is personally liable for the partnership's debts.
- An LLC taxed as a partnership
  > Members who work full time in the business pay self-employment tax on their whole distributive share. Limited liability does not change that.

The owners are active, the business is profitable, and the profit will be paid out, which are the usual reasons to choose an S corporation: Alex and Dana pay payroll tax only on reasonable salaries, and the rest of the profit passes through once, free of payroll tax. As U.S. citizens they are eligible shareholders, and the corporation gives them limited liability. A C corporation would tax the distributed profit twice. A partnership's chief advantage, basis from entity debt, matters little to a business that borrows little, and active partners and LLC members pay self-employment tax on their entire share of the profit.

```drawing
id: FIG-TCP-00689
# The S corporation is the lighter one on both taxes
text: A table. C corporation, Profit paid out: Taxed twice; Payroll or self-employment tax: On salaries. LLC, Profit paid out: Taxed once; Payroll or self-employment tax: On all profit. S corporation, Profit paid out: Taxed once; Payroll or self-employment tax: On salaries.
table | Profit paid out | Payroll or self-employment tax
- C corporation | Taxed twice | On salaries
- LLC | Taxed once | On all profit
- S corporation | __Taxed once__ | __On salaries__
[phone]
table | Profit | Payroll tax
- C corp. | Taxed twice | Salaries
- LLC | Taxed once | All profit
- S corp. | __Taxed once__ | __Salaries__
```

</MultipleChoice>

### Converting Between Entities {/* #converting-between-entities */}

| Conversion | Tax result |
|---|---|
| **C corporation to S corporation** | No immediate tax (except that a corporation using LIFO must include its LIFO reserve in income for its last C year, §1363(d)), but the built-in gains tax applies to appreciation that existed at conversion and is recognized within 5 years |
| **S corporation to C corporation** | No immediate tax; shareholders can take cash distributions of remaining AAA tax-free during the post-termination transition period; the corporation generally cannot re-elect S status for 5 years |
| **Partnership to corporation** | Tax-free under §351 if the 80% control test is met; gain if liabilities exceed basis |
| **C corporation to partnership or LLC** | Treated as a **liquidation** of the corporation followed by a contribution to the partnership, so it triggers both corporate and shareholder tax on all appreciation |

<Picture name="four-envelopes" />

Two of these rules have their own mechanics. The extra tax that LIFO recapture adds to a corporation's last C year is paid in four equal installments, without interest: the first by the original due date of the last C corporation return, and the other three by the due dates of the next three returns, filed as an S corporation (§1363(d)). And when an S election ends, the post-termination transition period generally runs until the later of one year after the last S day or the due date, with extensions, of the last S return. During that period, cash distributions come out of AAA first and are tax-free to the extent of stock basis (§1371(e)); any excess is a C corporation distribution, a dividend to the extent of E&P.

```drawing
id: FIG-TCP-00105
# Three conversions cost no tax now, and one costs two
text: Moves between three kinds of entities. From a partnership to a C corporation is tax-free if the owners have 80% control. From a C corporation to an S corporation, and from an S corporation back to a C corporation, no tax is due at once, apart from a LIFO reserve. From a C corporation to a partnership is taxed as a liquidation, once to the corporation and once to the shareholders.
svg h=330
<picture name="two-partners" x="120" y="227" width="190" height="190" /><picture name="office" x="840" y="227" width="190" height="190" /><picture name="shop" x="1560" y="227" width="190" height="190" />
<text x="120" y="284" text-anchor="middle" font-weight="500">Partnership</text><text x="840" y="284" text-anchor="middle" font-weight="500">C corporation</text><text x="1560" y="284" text-anchor="middle" font-weight="500">S corporation</text>
<arrow x="240" y="20" width="460" class="green" size="34" text="Tax-free with control" /><arrow x="240" y="150" width="460" class="gray" way="back" size="34" text="Taxed twice" />
<arrow x="980" y="20" width="450" class="green" size="34" text="No tax now" /><arrow x="980" y="150" width="450" class="green" way="back" size="34" text="No tax now" />
[phone]
svg h=760 w=760
<text x="0" y="34" font-weight="500">Partnership to C corporation</text><arrow x="0" y="56" width="760" class="green" text="Tax-free with control" />
<text x="0" y="230" font-weight="500">C corporation to S corporation</text><arrow x="0" y="252" width="760" class="green" text="No tax now" />
<text x="0" y="426" font-weight="500">S corporation to C corporation</text><arrow x="0" y="448" width="760" class="green" text="No tax now" />
<text x="0" y="622" font-weight="500">C corporation to partnership</text><arrow x="0" y="644" width="760" class="gray" text="Taxed twice" />
```

:::caution

Moving a C corporation's business into a partnership or LLC is the most expensive conversion, because it is taxed as a full liquidation. A client who wants pass-through treatment for an existing C corporation usually does better with an S election, which defers the corporate-level tax and eliminates it for gain recognized after the 5-year recognition period.

:::

<MultipleChoice id="MCQ-TCP-00523">

Bear Co., a calendar-year C corporation that uses LIFO, elects S status effective January 1, 2027. At December 31, 2026, its inventory is \$800,000 under LIFO and would be \$1,100,000 under FIFO. Its taxable income for 2026 before any LIFO recapture is \$500,000, and its tax rate is 21%. What amount of the tax attributable to the LIFO recapture must Bear pay by the original due date of its 2026 return?

- \$0
  > This treats the conversion as free of immediate tax. The LIFO recapture amount is income for the last C year, and the first installment of the tax on it is due with that year's return.
- [o] \$15,750
  > The \$300,000 recapture amount adds \$63,000 of tax, which is paid in four equal installments of \$15,750, the first with the 2026 return.
- \$63,000
  > This pays all of the tax on the recapture at once. It is payable in four equal annual installments.
- \$75,000
  > This is a quarter of the \$300,000 recapture amount, not of the \$63,000 of tax on it.

Under §1363(d), a C corporation that uses LIFO and elects S status includes its LIFO recapture amount, the excess of the FIFO value of its inventory over the LIFO value at the end of its last C year, in income for that year: \$1,100,000 - \$800,000 = \$300,000. The added tax, 21% × \$300,000 = \$63,000, is payable in four equal installments of \$15,750: the first by the original due date of the 2026 return and the others with the returns for 2027, 2028, and 2029. The tax on Bear's other \$500,000 of income is due in full with the 2026 return as usual. Bear increases the basis of its inventory by the \$300,000 included in income.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00524">

Grizzly Inc. was an S corporation from its formation until its S election was revoked effective January 1, 2026. Its accumulated adjustments account at December 31, 2025, is \$80,000. On June 30, 2026, Grizzly distributes \$100,000 of cash to its sole shareholder, Sam, whose stock basis is \$120,000. Grizzly's current E&P for 2026 is \$50,000, and it has no other E&P. What amount of the distribution is a dividend?

- \$0
  > This treats the whole distribution as a tax-free return of basis. The post-termination rule covers cash only up to the \$80,000 of AAA; the other \$20,000 is a C corporation distribution.
- [o] \$20,000
  > The first \$80,000 comes out of AAA and reduces Sam's basis tax-free, and the remaining \$20,000 is a dividend because Grizzly has \$50,000 of E&P.
- \$50,000
  > This ignores the post-termination transition period and treats the distribution as a dividend up to E&P. Cash distributed in that period comes out of AAA first.
- \$100,000
  > This treats the whole distribution as a dividend. Cash distributed during the post-termination transition period comes out of AAA first, and a dividend cannot exceed E&P.

Grizzly's last day as an S corporation was December 31, 2025, so its post-termination transition period runs through December 31, 2026, one year later (the due date of its last S return, with extensions, is earlier). A cash distribution in that period is applied first against AAA and reduces Sam's stock basis, tax-free: \$80,000 here, which lowers his basis to \$40,000. The other \$20,000 is a distribution by a C corporation, a dividend to the extent of E&P, and Grizzly's \$50,000 of current E&P covers all of it.

```drawing
id: FIG-TCP-00691
# For one more year, AAA comes out before the E&P
text: Bars to compare. Cash paid by December 31, 2026: $100,000: $80,000 (from AAA: lowers basis) and $20,000 (dividend). If the E&P came out first: $50,000 (dividend) and $50,000 (lowers basis).
stack max=100000 Cash paid by December 31, 2026: $100,000
- gray 80000 $80,000 ;; From AAA: lowers basis
- green 20000 $20,000 ;; Dividend
stack max=100000 If the E&P came out first
- (hatch) 50000 $50,000 ;; Dividend
- gray 50000 $50,000 ;; Lowers basis
```

</MultipleChoice>

### Selling the Business: Stock or Assets {/* #selling-the-business-stock-or-assets */}

<Picture name="sell-the-bakery-whole" />

Owners who want out often sell the business rather than simply liquidate it, and the entity decides how expensive a sale of assets is. A buyer usually prefers to buy assets, because it takes a cost basis in them and can depreciate or amortize the price. For a C corporation, that preference is costly to the sellers. An asset sale is taxed to the corporation at 21%, and distributing the proceeds in liquidation is taxed again to the shareholders, the two levels of tax described under Liquidation. A sale of the stock is taxed only once, to the shareholders, but the buyer inherits the corporation's old basis in its assets, so buyers often pay less for stock.

For an S corporation or a partnership, the choice matters much less. An S corporation's gain on an asset sale passes through and raises the shareholders' stock basis, so the assets can be sold with one level of tax, apart from any built-in gains tax. The character can differ, though: an asset sale passes through ordinary income from depreciation recapture, while a sale of the stock is generally all capital gain. A partnership's asset sale is likewise taxed once, to the partners.

> **Example:** Black Bear Inc., a C corporation, has assets worth \$1,000,000 with a basis of \$400,000. Its sole shareholder's stock basis is \$300,000, and every gain the shareholder reports is taxed at 23.8%.
>
> | Tax paid by | Stock sale | Asset sale |
> |---|---:|---:|
> | Black Bear | \$0 | 21% × \$600,000 = \$126,000 |
> | Shareholder | 23.8% × \$700,000 = \$166,600 | 23.8% × \$574,000 = \$136,612 |
> | Total | **\$166,600** | **\$262,612** |
>
> After an asset sale, Black Bear distributes the \$874,000 left after its tax, so the shareholder's gain is \$874,000 - \$300,000 = \$574,000.

```drawing
id: FIG-TCP-00106
# Selling the assets leaves the seller $96,012 less
text: Black Bear Inc.'s $1,000,000, sold two ways. If the owner sells the stock, $166,600 goes to the shareholder's tax, and $833,400 is left. If Black Bear sells its assets and pays out the cash, $126,000 goes to its own tax and $136,612 to the shareholder's, and $737,388 is left, $96,012 less.
stack max=1000000 The stock is sold
- green 833400 $833,400 ;; Left for the owner
- gray 166600 $166,600 ;; Owner's tax
stack max=1000000 The assets are sold
- green 737388 $737,388 ;; Left for the owner
- dark 126000 $126,000 ;; Black // Bear's tax
- gray 136612 $136,612 ;; Owner's tax
```

<MultipleChoice id="MCQ-TCP-00525">

Bear Co., which has always been a C corporation, has no liabilities and has assets with an FMV of \$2,000,000 and an adjusted basis of \$800,000. Its sole shareholder, Jordan, has a stock basis of \$500,000 and pays tax at 23.8% on gains. What is the total federal income tax if Bear Co. sells its assets at FMV and distributes the after-tax proceeds in complete liquidation?

- \$252,000
  > This is only Bear Co.'s tax on its \$1,200,000 gain. Jordan is taxed again when the proceeds are distributed to him in liquidation.
- \$297,024
  > This is only Jordan's tax on the liquidation. Bear Co. first pays 21% on the gain from selling its assets.
- \$357,000
  > This is the cost of selling the stock, 23.8% of Jordan's \$1,500,000 gain, which would also be the one level of tax for an S corporation. A C corporation's asset sale is taxed twice.
- [o] \$549,024
  > Bear Co. pays \$252,000 on its \$1,200,000 gain, and Jordan pays 23.8% on the \$1,248,000 by which the \$1,748,000 he receives exceeds his basis, \$297,024.

Bear Co. recognizes \$2,000,000 - \$800,000 = \$1,200,000 of gain on the asset sale and pays 21%, or \$252,000, leaving \$1,748,000 to distribute. Jordan recognizes \$1,748,000 - \$500,000 = \$1,248,000 of capital gain and pays 23.8%, or \$297,024. The total is \$549,024, which is \$192,024 more than the \$357,000 that a sale of the stock would cost.

</MultipleChoice>

#### Comparing Two Offers {/* #comparing-two-offers */}

Because the buyer of assets gets a new basis, it may offer more for the assets than for the stock. The sellers should compare what they keep, not the two prices. For a C corporation there is a shortcut: take the corporation's own tax off the asset price. What is left is the stock price that would leave the shareholders in the same position, since their own tax is then figured the same way in both sales.

> **Example:** Greta owns all of the stock of Sun Bear Bakery Inc., a C corporation, with a stock basis of \$100,000, and pays 20% on every capital gain. The bakery's assets have a basis of \$250,000. Polar Inc. offers \$600,000 for the stock or \$650,000 for the assets.
>
> | | Stock sale | Asset sale |
> |---|---:|---:|
> | Price | \$600,000 | \$650,000 |
> | Corporate tax, 21% of the \$400,000 gain | 0 | (84,000) |
> | Greta receives | 600,000 | 566,000 |
> | Greta's tax, 20% of her gain | (100,000) | (93,200) |
> | Greta keeps | **\$500,000** | **\$472,800** |
>
> The asset offer is worth only as much to her as \$566,000 for the stock, so the smaller offer wins by \$27,200.

The answer turns around if the bakery has always been an S corporation. Say that \$150,000 of its \$400,000 gain is depreciation recapture, which Greta reports as ordinary income taxed at 35%, and the other \$250,000 is taxed at 20%. Her tax on the gain that passes through is \$52,500 + \$50,000 = \$102,500, and her stock basis rises to \$500,000. When the bakery pays out its \$650,000, she has \$150,000 more gain and \$30,000 more tax. She keeps \$650,000 - \$132,500 = **\$517,500**, more than the \$500,000 from the stock sale.

```drawing
id: FIG-TCP-01173
# The same asset offer is worth more from an S corporation
text: What Greta keeps from three sales. The stock sale for $600,000 leaves her $500,000. The asset sale for $650,000 leaves $472,800 if the bakery is a C corporation, after $84,000 of corporate tax and $93,200 of her own, and $517,500 if it is an S corporation, after $132,500 of her own tax.
stack max=650000 The stock sale: $600,000
- green 500000 $500,000 ;; Greta keeps
- gray 100000 $100,000 ;; Her tax
stack max=650000 The asset sale, from a C corporation: $650,000
- green 472800 $472,800 ;; Greta keeps
- dark 84000 $84,000 ;; Bakery's tax
- gray 93200 $93,200 ;; Her tax
stack max=650000 The asset sale, from an S corporation: $650,000
- green 517500 $517,500 ;; Greta keeps
- gray 132500 $132,500 ;; Her tax
```

<Picture name="company-handover-deal" />

The buyer looks at the same two offers from the other side. If it buys the stock, the corporation's basis in its assets does not change, and its old debts and lawsuits generally come along. If it buys the assets, it takes a cost basis in each one and usually leaves most of the old liabilities with the seller. How soon the higher basis pays off depends on the asset. Equipment can qualify for 100% bonus depreciation in the first year, goodwill is amortized over 15 years and never qualifies for bonus depreciation, and the cost of land is not recovered until the land is sold. That is why a price that favors goodwill or land is worth less to the buyer than one that favors equipment.

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Entity characteristics | C corporations: two levels of tax, unlimited owners and classes; S corporations: 100 eligible shareholders, one class of stock; partnerships: the most flexibility |
| Annual comparison | 21% corporate tax plus 23.8% on dividends (about 39.8% combined) versus 37% on 80% of income with the permanent QBI deduction (29.6%) |
| Other OBBBA effects | PTET elections keep the SALT cap from penalizing pass-throughs; the expanded §1202 exclusion favors a C corporation for founders planning a sale; permanent 100% bonus depreciation creates early deductions that pass through to owners or become NOLs in a C corporation |
| C or S formation (§351) | Tax-free with 80% control; gain to the extent of boot or liabilities over basis; no loss |
| Partnership formation (§721) | Tax-free with no control test; gain only if net liability relief exceeds basis |
| C liquidation | Corporate gain or loss plus shareholder capital gain or loss: two levels of tax; §332 for subsidiaries |
| S liquidation | Entity gain passes through and raises basis first: one level of tax |
| Partnership liquidation | No entity gain; partner gain only if cash exceeds outside basis; basis carries over to property |
| Conversions | C to partnership is taxed as a liquidation; C to S brings a 5-year built-in gains period; S to C bars re-election for 5 years |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00526">

Panda Industries, a domestic C corporation whose shareholders include individuals who are U.S. citizens, wants to elect S status. Which of the following facts would prevent the election?

- Voting and nonvoting common stock
  > Differences in voting rights alone do not create a second class of stock, so voting and nonvoting common shares are allowed.
- An estate as one of its shareholders
  > An estate is an eligible S corporation shareholder, along with individuals who are U.S. citizens or residents and certain trusts.
- Ninety shareholders, all U.S. citizens
  > An S corporation may have up to 100 shareholders, so ninety eligible shareholders are within the limit.
- [o] A class of nonvoting preferred stock
  > Preferred stock has different rights to distributions or liquidation proceeds, so it is a second class of stock, and an S corporation may have only one.

An S corporation may have no more than 100 shareholders, all of them eligible (individuals who are U.S. citizens or residents, estates, certain trusts, and certain exempt organizations), and only one class of stock. Shares that differ only in voting rights count as one class, so voting and nonvoting common stock is allowed. Preferred stock carries different rights to distributions and liquidation proceeds, which makes it a second class of stock and rules out the election.

```drawing
id: FIG-TCP-00693
# Different votes are fine, and different profits are not
text: Questions in order. Are there more than 100 shareholders? If yes: No election. Is any shareholder not eligible? (An estate is eligible). If yes: No election. Do some shares have other rights to profits? If yes: No election: preferred stock. At the end: It may elect S status.
fork
- Are there more than 100 shareholders? | Yes > No election
- Is any shareholder not eligible? ;; An estate is eligible | Yes > No election
- Do some shares have other rights to profits? | Yes > __No election: preferred stock__
- (end) It may elect S status
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00527">

In 2026, Grizzly Inc., a calendar-year C corporation, buys \$900,000 of equipment and deducts its full cost under 100% bonus depreciation, which leaves Grizzly with a \$500,000 net operating loss for 2026. Its taxable income for 2027 before any NOL deduction is \$400,000. What is Grizzly's federal income tax for 2027 at the 21% rate?

- \$0
  > This lets the NOL offset all of 2027's income. An NOL carried to a later year can offset only 80% of that year's taxable income.
- [o] \$16,800
  > The NOL deduction is limited to 80% of \$400,000, or \$320,000, so \$80,000 is taxed at 21%.
- \$67,200
  > This taxes the 80% instead of deducting it. The NOL offsets 80% of the income, so the remaining 20%, \$80,000, is taxed.
- \$84,000
  > This ignores the NOL, as if the 2026 loss had passed through to the owners as it would from an S corporation. A C corporation's loss stays in the corporation and carries forward.

A C corporation cannot pass a loss through to its owners, so the 2026 bonus depreciation that exceeds Grizzly's income becomes a \$500,000 NOL carryforward. In 2027 the NOL deduction is limited to 80% of taxable income before the deduction: 80% × \$400,000 = \$320,000. Grizzly is taxed on \$400,000 - \$320,000 = \$80,000, so its tax is 21% × \$80,000 = \$16,800, and \$180,000 of the NOL carries forward to 2028.

```drawing
id: FIG-TCP-00694
# The old loss covers only 80% of the new income
text: Bars to compare. Income for 2027: $400,000: $320,000 (covered by the loss) and $80,000 (taxed). The loss from 2026: $500,000: $320,000 (used in 2027) and $180,000 (carried to 2028).
stack max=500000 Income for 2027: $400,000
- gray 320000 $320,000 ;; Covered by the loss
- green 80000 $80,000 ;; Taxed
stack max=500000 The loss from 2026: $500,000
- gray 320000 $320,000 ;; Used in 2027
- (hatch) 180000 $180,000 ;; Carried to 2028
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00528">

On January 2, 2027, Kim transfers the assets of her LLC, formed in 2019 (FMV \$2,000,000, adjusted basis \$500,000), to newly formed Brown Bear Inc., a C corporation, for all of its stock in a tax-free exchange. On July 1, 2031, she sells the stock, which is qualified small business stock, for \$9,000,000, a gain under the per-company limit. What amount of the gain can Kim exclude under Section 1202?

- [o] \$5,250,000
  > Kim excludes 75% of the \$7,000,000 of gain that arose after the incorporation, because she held the stock at least 4 years but less than 5.
- \$6,375,000
  > This applies the 75% exclusion to Kim's whole \$8,500,000 gain. The \$1,500,000 of gain that existed in the assets before the incorporation cannot be excluded.
- \$6,750,000
  > This applies the 75% exclusion to the \$9,000,000 sale price. The exclusion applies to gain, and only to the gain that arose after the incorporation.
- \$7,000,000
  > This counts the years Kim ran the business as an LLC, which would give the 100% exclusion. Her holding period for §1202 starts when she receives the stock.

Stock received for property is treated for §1202 as acquired on the date of the exchange, with a basis no lower than the FMV of the property, \$2,000,000. Only the gain above that amount, \$9,000,000 - \$2,000,000 = \$7,000,000, can be excluded; the other \$1,500,000 that built up while the business was an LLC is taxable. Kim held the stock from January 2, 2027, to July 1, 2031, at least 4 years but less than 5, so for stock acquired after July 4, 2025, she excludes 75%: 75% × \$7,000,000 = \$5,250,000. The rest of her \$9,000,000 - \$500,000 = \$8,500,000 gain, \$3,250,000, is taxable: the \$1,500,000 of pre-incorporation gain and the other 25% of the post-incorporation gain.

```drawing
id: FIG-TCP-00695
# Only growth after the LLC incorporated can be excluded
text: A bar. Kim's gain: $8,500,000: $1,500,000 (before: taxed), $5,250,000 (after: 75% excluded) and $1,750,000 (after: taxed).
stack max=8500000 Kim's gain: $8,500,000
- gray 1500000 $1,500,000 ;; Before: taxed
- green 5250000 $5,250,000 ;; After: 75% excluded
- dark 1750000 $1,750,000 ;; After: taxed
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00529">

In 2021, Taylor transferred land (FMV \$300,000, adjusted basis \$100,000) to newly formed Polar Inc., a C corporation, for all of its stock. In 2026, in a complete liquidation, Polar uses its \$63,000 of cash to pay the 21% tax on its liquidation gain and distributes the land, now worth \$400,000, to Taylor. What amount of gain do Polar and Taylor recognize on the liquidation, respectively?

- \$0; \$300,000
  > This applies the partnership rule, under which the entity recognizes no gain on a liquidating distribution. A C corporation is taxed under §336 as if it sold the land.
- \$100,000; \$100,000
  > This gives both the land and Taylor's stock an FMV basis of \$300,000 at formation. Under §351 both take the land's \$100,000 basis, so the gain deferred then is taxed now.
- \$300,000; \$100,000
  > Polar's gain is right, but Taylor's stock basis is the \$100,000 basis of the land she transferred, not its \$300,000 value at the time.
- [o] \$300,000; \$300,000
  > Polar's \$100,000 carryover basis gives it \$300,000 of gain, and Taylor's \$100,000 substituted stock basis gives her \$400,000 - \$100,000 = \$300,000.

The 2021 transfer was tax-free under §351, so Polar took a carryover basis of \$100,000 in the land, and Taylor took a substituted basis of \$100,000 in her stock. In the liquidation, Polar recognizes gain as if it sold the land: \$400,000 - \$100,000 = \$300,000, on which its \$63,000 tax uses up its cash. Taylor receives land worth \$400,000 for stock with a \$100,000 basis and recognizes a \$300,000 capital gain. The \$200,000 of appreciation deferred at formation is taxed twice, along with the \$100,000 that arose later.

```drawing
id: FIG-TCP-00696
# The same growth in the land is taxed twice
text: Bars to compare. The land, to Polar: $400,000: $100,000 (basis since 2021) and $300,000 (Polar's gain). The land, to Taylor: $400,000: $100,000 (basis in the stock) and $300,000 (Taylor's gain).
stack max=400000 The land, to Polar: $400,000
- gray 100000 $100,000 ;; Basis since 2021
- green 300000 $300,000 ;; Polar's gain
stack max=400000 The land, to Taylor: $400,000
- gray 100000 $100,000 ;; Basis in the stock
- green 300000 $300,000 ;; Taylor's gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00530">

Pat, Kim, and Jordan form Spirit Bear Partners as equal partners. Pat contributes a building (FMV \$330,000, adjusted basis \$180,000) subject to a \$90,000 mortgage, which the partnership assumes, and Kim and Jordan each contribute \$240,000 of cash. The partners share the mortgage equally. What is Pat's outside basis?

- [o] \$120,000
  > Pat's \$180,000 basis in the building, less the \$90,000 mortgage the partnership assumes, plus her \$30,000 share of it, is \$120,000.
- \$180,000
  > This ignores the mortgage. Pat's basis is reduced by the \$90,000 the partnership assumes and increased only by her one-third share of it.
- \$210,000
  > This adds Pat's \$30,000 share of the mortgage but does not subtract the \$90,000 the partnership assumes from her.
- \$240,000
  > This is Pat's equity in the building at its value, \$330,000 - \$90,000. Outside basis starts from the building's \$180,000 adjusted basis, not its value.

Under §721, Pat recognizes no gain unless her net liability relief exceeds the basis of what she contributed. She is relieved of the \$90,000 mortgage and picks up a one-third share, \$30,000, so her net relief is \$60,000, well under her \$180,000 basis. Her outside basis is \$180,000 - \$90,000 + \$30,000 = \$120,000, and Spirit Bear takes a carryover \$180,000 basis in the building.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00531">

Grizzly Inc., a C corporation, liquidates completely. Pat, a 70% shareholder, receives a building (FMV \$400,000, adjusted basis \$250,000) and land (FMV \$160,000, adjusted basis \$210,000) that Pat contributed in a tax-free exchange three years ago, when it was worth more than its basis. Jordan, the unrelated 30% shareholder, receives \$60,000 of cash and equipment (FMV \$180,000, adjusted basis \$200,000) bought six years ago. What is Grizzly's net recognized gain?

- \$0
  > This treats the liquidation as tax-free to the corporation, as a partnership's would be. Grizzly recognizes gain and loss on each asset as if it sold it.
- \$80,000
  > This allows both losses. The \$50,000 loss on the land is disallowed, because Pat owns more than 50%, the land goes to Pat alone, and Grizzly acquired it in a §351 exchange within 5 years.
- [o] \$130,000
  > The \$150,000 gain on the building less the \$20,000 loss on the equipment; the \$50,000 loss on the land distributed to Pat is disallowed.
- \$150,000
  > This disallows both losses, as in a §351 formation. In a liquidation, a loss is allowed unless a limit applies, and the equipment goes to Jordan, a 30% shareholder.

Grizzly recognizes gain and loss as if it sold each asset at FMV: a \$150,000 gain on the building, a \$50,000 loss on the land, and a \$20,000 loss on the equipment. The land goes to Pat, who owns more than 50%, so its loss is disallowed on two grounds, either of which would be enough: Pat alone receives it, so the distribution is not pro rata, and Grizzly acquired it in a §351 transfer within the previous 5 years. Jordan owns only 30% and is not related to Pat, so the loss on the equipment is allowed even though he alone receives it. Grizzly's net gain is \$150,000 - \$20,000 = \$130,000.

```drawing
id: FIG-TCP-00698
# One loss counts, and the other does not
text: A table. Building, to Pat, Gain or loss: $150,000; Recognized: $150,000. Land, to Pat, Gain or loss: (50,000); Recognized: 0. Equipment, to Jordan, Gain or loss: (20,000); Recognized: (20,000). Net gain, Recognized: $130,000. Pat owns more than 50%, and Jordan only 30%.
table | Gain or loss | Recognized
- Building, to Pat | $150,000 | $150,000
- Land, to Pat | (50,000) | __0__
- Equipment, to Jordan | (20,000) | (20,000)
- (total) Net gain | | $130,000
small Pat owns more than 50%, and Jordan only 30%.
[phone]
table | Result | Counts
- Building | $150,000 | $150,000
- Land | (50,000) | __0__
- Equipment | (20,000) | (20,000)
- (total) Net gain | | $130,000
small The land goes to Pat, who owns more than 50%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00532">

Jordan and Riley each own half of a business with no liabilities. In complete liquidation, each receives half of its \$300,000 of cash and one of its two identical machines (cost \$200,000, adjusted basis \$60,000, and FMV \$150,000 each). Jordan's basis in his interest is \$120,000. What total gain does Jordan recognize if the business has always been an S corporation and if it is a partnership, respectively?

- \$90,000; \$30,000
  > This counts only Jordan's share of the corporation's gain on the machines. That gain raises his stock basis to \$210,000, and the \$300,000 he receives exceeds it by \$90,000 more.
- \$180,000; \$0
  > This assumes a partner never recognizes gain in a liquidation. A partner recognizes gain when the cash received exceeds outside basis, as Jordan's \$150,000 does.
- [o] \$180,000; \$30,000
  > The S corporation taxes all \$180,000 of Jordan's appreciation once, and the partnership taxes only the \$30,000 by which his cash exceeds his basis.
- \$180,000; \$180,000
  > This applies the S corporation result to the partnership. A partnership recognizes no gain on distributing property, and the partner's gain is limited to cash in excess of basis.

As an S corporation, the business recognizes \$180,000 of gain on distributing the two machines. Each machine's \$90,000 gain is less than the \$140,000 of depreciation taken on it, so all of the gain is §1245 recapture, and Jordan's half, \$90,000, passes through as ordinary income and raises his stock basis to \$210,000. He receives \$300,000 of cash and property and recognizes a further \$90,000 of capital gain, \$180,000 in all. As a partnership, the business recognizes no gain. Jordan's \$150,000 of cash exceeds his \$120,000 outside basis by \$30,000, which he recognizes as gain, and his machine takes a zero basis, deferring the rest of the appreciation.

```drawing
id: FIG-TCP-00699
# Only the S corporation is taxed on the machines now
text: Bars to compare. S corporation: $180,000: $90,000 (half of the gain on the machines) and $90,000 (gain on the stock). Partnership: $30,000: $30,000 (cash above basis).
stack max=180000 S corporation: $180,000
- gray 90000 $90,000 ;; Half of the gain on the machines
- green 90000 $90,000 ;; Gain on the stock
stack max=180000 Partnership: $30,000
- green 30000 $30,000 ;; Cash above basis
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00533">

Kodiak Partners, which has no liabilities, distributes to Alex in complete liquidation of his interest \$30,000 of cash, inventory (inside basis \$20,000, FMV \$25,000), and land (inside basis \$40,000, FMV \$60,000), his proportionate share of each asset. Alex contributed only cash when he joined, and his outside basis is \$100,000. What is Alex's basis in the land?

- [o] \$50,000
  > The cash reduces Alex's basis to \$70,000, the inventory takes Kodiak's \$20,000 basis, and the land takes the \$50,000 that is left.
- \$60,000
  > This gives the land an FMV basis, the rule for a corporate liquidation. In a partnership liquidation, the land takes the partner's remaining outside basis.
- \$70,000
  > This gives the land all of the basis left after the cash, ignoring the inventory. The inventory takes Kodiak's \$20,000 basis first.
- \$80,000
  > This subtracts the inventory's basis but not the cash. Cash is applied against outside basis first.

Kodiak recognizes no gain or loss, and Alex recognizes none either: his \$30,000 of cash is less than his \$100,000 basis, and he receives land, not only cash and inventory. The cash reduces his basis to \$70,000. Inventory takes the partnership's \$20,000 basis and no more, leaving \$50,000 for the land, \$10,000 more than Kodiak's inside basis. Had the distribution included no land, Alex would have recognized a \$50,000 capital loss.

```drawing
id: FIG-TCP-00700
# The land takes whatever basis is left
text: A running total: Alex's basis, $100,000; cash, minus $30,000; inventory, at Kodiak's basis, minus $20,000; land's basis, $50,000.
bridge h=360 $
- (start) Alex's // basis | 100000
- Cash | -30000
- Inventory, at // Kodiak's basis | -20000
- (total) Land's // basis | 50000
[phone]
table | Amount
- Alex's basis | $100,000
- Cash | (30,000)
- Inventory, at Kodiak's basis | (20,000)
- (total) Land's basis | $50,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00534">

Andean Partners decides to incorporate. It transfers all of its assets (FMV \$900,000, adjusted basis \$300,000) and its \$400,000 of liabilities, all incurred in its business, to newly formed Andean Inc. for all of the corporation's stock, then distributes the stock to its partners in liquidation. What amount of gain is recognized on the incorporation?

- \$0
  > This treats every partnership-to-corporation conversion as tax-free. Section 351 applies, but liabilities that exceed basis still produce gain under §357(c).
- [o] \$100,000
  > The \$400,000 of liabilities exceeds the \$300,000 basis of the assets by \$100,000, which is gain under §357(c).
- \$400,000
  > This treats the whole liability as boot, the §357(b) rule for a liability with no business purpose. These liabilities were incurred in the business.
- \$600,000
  > This treats the incorporation as a taxable sale, like the conversion of a C corporation into a partnership. A partnership's incorporation is a §351 exchange.

The partnership is the transferor and owns all of Andean Inc.'s stock immediately afterward, so §351 applies. The corporation's assumption of business liabilities is not boot, but the \$400,000 of liabilities exceeds the \$300,000 basis of the assets, so \$100,000 of gain is recognized under §357(c). The gain passes through to the partners. Andean Inc. takes a \$400,000 basis in the assets, \$300,000 plus the gain, and the stock's basis is \$300,000 - \$400,000 + \$100,000 = \$0.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00535">

Grizzly Inc., a calendar-year C corporation owned by two U.S. citizens, holds land worth far more than its basis. The owners want pass-through treatment for the business and plan to sell the land eventually. Which of the following plans avoids a corporate-level tax on the land's appreciation?

- Convert the corporation into an LLC taxed as a partnership
  > Converting a C corporation into a partnership is treated as a liquidation, which taxes the corporation on all of its appreciation.
- Liquidate the corporation and form a new S corporation
  > The liquidation taxes Grizzly on the land's appreciation as if it sold the land, and the shareholders are taxed again.
- Elect S status and sell the land in its third S year
  > A sale within the 5-year recognition period triggers the built-in gains tax on the appreciation that existed at conversion.
- [o] Elect S status and sell the land after its fifth S year
  > After the 5-year recognition period ends, a sale is free of the built-in gains tax, and the gain passes through to the owners once.

An S election causes no immediate tax, and the built-in gains tax reaches appreciation that existed at conversion only if it is recognized within the 5-year recognition period that begins on the first day of the first S year. A sale after the fifth S year is taxed once, to the shareholders. Converting the corporation into an LLC, or liquidating it, is taxed as a liquidation, and a sale in the third S year falls inside the recognition period.

```drawing
id: FIG-TCP-00702
# After five years, the old gain is taxed only once
text: A timeline. S status begins. A sale here: Taxed twice. A sale here: Taxed once. A period: Five-year recognition period. A period: No corporate tax.
timeline 0..8 pad=60
- 0 w=420 S status begins
- 3 w=420 A sale here ;; Taxed twice
- 6 w=420 __A sale here__ ;; Taxed once
- span gray 0..5 Five-year recognition period
- span green 5..8 No corporate tax
```

</MultipleChoice>
