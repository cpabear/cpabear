---
uid: far-partnerships
description: "Pass-through entity equity for FAR: partnerships (formation, profit division, admission, liquidation), LLCs, and S corporations. Free chapter."
---

# Partnerships, LLCs, and S Corporations

<Picture name="partners" />

A **partnership** is an association of two or more persons who carry on a business as co-owners for profit. Instead of common stock and retained earnings, a partnership tracks each owner's stake in a separate **capital account**, and most of partnership accounting is about moving amounts into, out of, and between those accounts. The FAR blueprint lists capital account activity in pass-through entities among the equity transactions you should be able to journalize. For a partnership, that activity is forming the partnership, dividing profits and recording drawings, admitting a new partner, a partner's withdrawal, and liquidation. This chapter takes those partnership events in order, and then shows how limited liability companies (LLCs) and S corporations report their equity under U.S. GAAP.

## Capital Accounts and Taxation {/* #capital-accounts-and-taxation */}

Each partner's capital account increases with contributions and allocated income, and decreases with withdrawals (drawings) and allocated losses:

$$\text{Ending capital} = \text{Beginning capital} + \text{Contributions} + \text{Share of income} - \text{Drawings} - \text{Share of losses}$$

Partnerships are **not separate taxable entities**. Income and losses pass through to the partners, who report them on their own tax returns. The partnership files an information return but pays no federal income tax, which is why partnership financial statements show no income tax expense.

<RealExample logos="goldman-sachs" title="One year, as a partnership and as a corporation">

So a partnership's net income is hard to compare with a corporation's. Goldman Sachs was a partnership until May 1999, and it reported net earnings of about \$2.4 billion for 1998. [Its prospectus](https://www.sec.gov/Archives/edgar/data/886982/0000950123-99-004070.txt) estimates the same year as if it had been a corporation, and there net earnings are about \$1.3 billion. Two of the reasons are what the partners were paid, which had been a share of income and not an expense, and income tax, little of which the partnership had paid itself.

</RealExample>

| Feature | Partnership | Corporation |
|---|---|---|
| **Taxation** | Pass-through (no entity-level tax) | Taxed at entity level (C corporation) or pass-through (S corporation) |
| **Ownership tracking** | Capital accounts | Stockholders' equity (stock, additional paid-in capital, retained earnings) |
| **Life** | Limited; a partner's withdrawal or death can end it, though under the Revised Uniform Partnership Act the business often buys out the departing partner and continues | Perpetual |
| **Liability** | General partners have unlimited liability | Shareholders have limited liability |

<MultipleChoice id="MCQ-FAR-00483">

Polar is a partner in Kodiak Partners. Polar's capital balance was \$150,000 at January 1, Year 2. During Year 2, Polar contributed equipment that had cost Polar \$22,000 and had a fair value of \$30,000, and withdrew \$25,000 in cash. Polar's share of Kodiak's Year 2 net income was \$45,000, which included a \$20,000 salary allowance. Polar paid \$12,000 of personal income tax on that share. What is Polar's capital balance at December 31, Year 2?

- \$192,000
  > This records the equipment at Polar's \$22,000 cost. A partner's contribution is credited to capital at the fair value of the assets contributed.
- [o] \$200,000
  > Beginning capital of \$150,000, plus the \$30,000 contribution at fair value and the \$45,000 share of net income, less \$25,000 of drawings.
- \$220,000
  > This adds the \$20,000 salary allowance on top of Polar's share of net income. The allowance is a step in dividing net income, so it is already part of the \$45,000.
- \$225,000
  > This leaves out the drawings. Withdrawals are closed to the partner's capital account at year-end and reduce it.

Ending capital is beginning capital plus contributions and the share of income, less drawings: \$150,000 + \$30,000 + \$45,000 - \$25,000 = \$200,000. The \$12,000 of income tax is Polar's own. A partnership is not a separate taxable entity: its income passes through to the partners, who pay tax on their shares, so the tax does not appear on the partnership's books.

```drawing
id: FIG-FAR-00846
# Polar's own tax never reaches the partnership's books
text: A T account of Polar, Capital: debit side, Cash withdrawn, $25,000; credit side, January 1, $150,000; credit side, Equipment, at fair value, $30,000; credit side, Share of income, $45,000; credit side, December 31, $200,000.
tacct Polar, Capital
- left Cash withdrawn | 25,000
- right January 1 | 150,000
- right Equipment, at fair value | 30,000
- right Share of income | 45,000
- right (total) December 31 | 200,000
[phone]
table Polar, Capital | Amount
- January 1 | $150,000
- Equipment, at fair value | 30,000
- Share of income | 45,000
- Cash withdrawn | (25,000)
- (total) December 31 | $200,000
```

</MultipleChoice>

### Loans From Partners {/* #loans-from-partners */}

<Picture name="friend-loan" />

A partner can put money into the business in two ways. A **capital contribution** increases the partner's ownership and is credited to the partner's capital account. A **loan** is different: the partnership owes the money back on stated terms, so the loan is a **liability**, reported with the partnership's other debts, and the interest the partnership pays on it is **interest expense** that reduces net income. Contrast the interest allowance on capital balances in the next section, which is not an expense at all but a step in dividing net income.

Bear lends Kodiak Partners \$50,000 at 6% for two years, separate from Bear's capital:

```journal
Dr. Cash[a] 50,000
    Cr. Loan Payable to Bear[l] 50,000
```

The year's interest is an expense of the partnership:

```journal
Dec 31
Dr. Interest Expense[x] 3,000
    Cr. Cash[a] 3,000
```

Bear receives the \$3,000 as a lender, and also shares, as a partner, in the partnership's net income, which is \$3,000 lower because of the interest. The loan does not change Bear's capital balance, and its repayment is not a drawing.

<MultipleChoice id="MCQ-FAR-00484">

Bear and Polar are partners in Kodiak Partners. Their agreement gives Polar a salary allowance of \$30,000 and divides the remainder equally. On January 1, Year 2, Bear lent Kodiak \$100,000 at 8%, separately from its capital investment, and Kodiak paid the year's interest on December 31. For Year 2, Kodiak's revenues less its operating expenses, before the interest on Bear's loan, were \$158,000. What amount of Kodiak's Year 2 net income should be allocated to Bear?

- [o] \$60,000
  > Net income is \$150,000 after the \$8,000 of interest expense on the loan. After Polar's \$30,000 salary allowance, Bear receives half of the \$120,000 remainder.
- \$64,000
  > This leaves the interest out of net income. A loan from a partner is a liability, and the interest on it is an expense that reduces net income before it is divided.
- \$68,000
  > This treats the \$8,000 of interest as an allowance to Bear, a step in dividing net income. Interest on a partner's loan is interest expense; only interest on capital balances is an allowance.
- \$75,000
  > This splits net income equally without first giving Polar its salary allowance. The agreement allocates the salary allowance before the equal split.

The loan is a liability of the partnership, so the \$8,000 of interest (\$100,000 × 8%) is interest expense, and net income is \$158,000 - \$8,000 = \$150,000. Polar receives the \$30,000 salary allowance, and the \$120,000 remainder is divided equally, so Bear's share is \$60,000 and Polar's is \$90,000. Bear also received the \$8,000 of interest, as a lender rather than as a partner.

```drawing
id: FIG-FAR-00847
# Interest on the loan comes out before the partners' shares
text: A bar. Kodiak's $158,000, before the interest: $60,000 (Bear's half of the rest), $60,000 (Polar's half), $30,000 (Polar's salary) and $8,000 (interest).
stack max=158000 Kodiak's $158,000, before the interest
- green 60000 $60,000 ;; Bear's half of the rest
- gray 60000 $60,000 ;; Polar's half
- dark 30000 $30,000 ;; Polar's salary
- (hatch) 8000 $8,000 ;; Interest
```

</MultipleChoice>

---

## Formation {/* #formation */}

<Picture name="put-in" />

Each partner's contribution is recorded at **fair value** on the date of contribution, because that is the economic value each partner is putting at risk. If the partnership assumes a liability attached to a contributed asset, that partner's capital account is credited for the net amount.

Bear and Polar form Kodiak Partners. Bear contributes cash of \$80,000. Polar contributes equipment with a fair value of \$120,000 and a remaining mortgage of \$20,000, which the partnership assumes:

```journal
Dr. Cash[a] 80,000
    Cr. Bear, Capital[e] 80,000
```

```journal
Dr. Equipment[a] 120,000
    Cr. Mortgage Payable[l] 20,000
    Cr. Polar, Capital[e] 100,000
```

```drawing
id: FIG-FAR-00206
# Polar gets credit for what is left after the mortgage
text: A bar of the equipment's $120,000 fair value. The $20,000 mortgage, which the partnership now owes, comes off first. The other $100,000 is Polar's capital.
slide: far/9.5/formation/2
stack max=120000 The equipment, at its fair value of $120,000
- gray 20000 $20,000 ;; Mortgage
- green 100000 $100,000 ;; Polar's capital
```

After formation, total partnership capital is \$180,000 (Bear \$80,000 + Polar \$100,000). Polar's original cost for the equipment does not matter for the partnership's books.

<MultipleChoice id="MCQ-FAR-00485">

Grizzly and Panda form Kodiak Partners. Grizzly contributes land with a fair value of \$250,000, which Grizzly bought years ago for \$140,000. The land is subject to a \$90,000 mortgage, which the partnership assumes. Panda contributes \$60,000 of cash and inventory with a fair value of \$45,000. What amount should the partnership credit to Grizzly's capital account?

- \$50,000
  > This uses Grizzly's \$140,000 cost for the land. Contributed assets are recorded at fair value at the date of contribution; what the partner paid for them does not matter on the partnership's books.
- \$140,000
  > This is Grizzly's original cost for the land, with no deduction for the mortgage. The land goes on the books at fair value, and the mortgage the partnership assumes reduces Grizzly's net contribution.
- [o] \$160,000
  > The land's \$250,000 fair value, less the \$90,000 mortgage the partnership assumes, is Grizzly's net contribution.
- \$250,000
  > This credits Grizzly with the land's full fair value. The partnership also takes on the \$90,000 mortgage, so Grizzly's capital is credited for the net amount.

Each partner's contribution is recorded at fair value, and a liability the partnership assumes reduces the contributing partner's capital:

```journal
Dr. Land[a] 250,000
    Cr. Mortgage Payable[l] 90,000
    Cr. Grizzly, Capital[e] 160,000
```

Panda's capital is \$105,000 (\$60,000 + \$45,000), so total partnership capital after formation is \$265,000.

```drawing
id: FIG-FAR-00848
# The mortgage comes off the land's value, not its old cost
text: Bars to compare. The land, at its fair value of $250,000: $160,000 (Grizzly's capital) and $90,000 (mortgage). What Grizzly paid years ago: not used: $140,000.
stack max=250000 The land, at its fair value of $250,000
- green 160000 $160,000 ;; Grizzly's capital
- gray 90000 $90,000 ;; Mortgage
stack max=250000 What Grizzly paid years ago: not used
- (hatch) 140000 $140,000
```

</MultipleChoice>

### Bonus at Formation {/* #bonus-at-formation */}

Partners do not always bring assets of equal value. One may contribute cash while another contributes experience, contacts, or the work of running the business, and they may agree on capital interests that do not match the assets each put in. Skill is not an asset the partnership can record, so under the **bonus method** total capital equals the fair value of the identifiable net assets contributed, and that total is divided among the partners in the agreed ratio. The partner whose agreed share exceeds the net assets it contributed receives a bonus from the others. (The goodwill method would instead record goodwill for the skill, which raises the same objection as goodwill recorded when a new partner is admitted, discussed below.)

Bear contributes \$90,000 of cash, and Polar contributes equipment worth \$30,000 and years of industry experience. They agree to equal capital interests. Total capital is \$120,000, so each is credited with \$60,000, and Bear in effect gives Polar a \$30,000 bonus:

```journal
Dr. Cash[a] 90,000
Dr. Equipment[a] 30,000
    Cr. Bear, Capital[e] 60,000
    Cr. Polar, Capital[e] 60,000
```

```drawing
id: FIG-FAR-00207
# Equal shares of the same $120,000
text: Two bars of $120,000. In the first, Bear puts in $90,000 and Polar $30,000. In the second, the total is split equally: Bear has $60,000, and Polar has the $30,000 it put in and a $30,000 bonus from Bear.
slide: far/9.5/bonus/2
stack max=120000 What they put in: $120,000
- gray 90000 $90,000 ;; Bear
- dark 30000 $30,000 ;; Polar
stack max=120000 Split into equal shares: still $120,000
- gray 60000 $60,000 ;; Bear
- dark 30000 $30,000 ;; Polar
- green 30000 $30,000 ;; Polar's bonus, from Bear
```

<MultipleChoice id="MCQ-FAR-00486">

Grizzly and Panda form Kodiak Partners. Grizzly contributes \$100,000 of cash and equipment with a fair value of \$60,000 and a carrying amount on Grizzly's books of \$45,000; the partnership assumes a \$20,000 note payable on the equipment. Panda contributes \$40,000 of cash and will manage the business. The partners agree that each will have a 50% interest in capital, and they use the bonus method. What is Panda's capital balance after formation?

- \$40,000
  > This credits Panda with only the cash it contributed. The partners agreed to equal capital interests, so Panda receives half of total capital, with a bonus from Grizzly.
- \$82,500
  > This records the equipment at Grizzly's \$45,000 carrying amount. Contributed assets are recorded at fair value, so total capital is \$180,000.
- [o] \$90,000
  > Total capital is the \$180,000 of identifiable net assets contributed, and Panda's agreed 50% share is \$90,000.
- \$100,000
  > This leaves out the \$20,000 note the partnership assumes. Grizzly's net contribution, and so total capital, is reduced by the liability.

Under the bonus method, total capital is the fair value of the identifiable net assets contributed: \$100,000 + \$60,000 - \$20,000 + \$40,000 = \$180,000. Each partner's agreed 50% interest is \$90,000, so Grizzly, whose net assets were worth \$140,000, gives Panda a \$50,000 bonus:

```journal
Dr. Cash[a] 140,000
Dr. Equipment[a] 60,000
    Cr. Notes Payable[l] 20,000
    Cr. Grizzly, Capital[e] 90,000
    Cr. Panda, Capital[e] 90,000
```

```drawing
id: FIG-FAR-00849
# Equal shares of what they put in
text: Bars to compare. What they put in, net of the note: $180,000: $140,000 (Grizzly) and $40,000 (Panda). Split in half: still $180,000: $90,000 (Grizzly), $40,000 (Panda) and $50,000 (Panda's bonus).
stack max=180000 What they put in, net of the note: $180,000
- gray 140000 $140,000 ;; Grizzly
- dark 40000 $40,000 ;; Panda
stack max=180000 Split in half: still $180,000
- gray 90000 $90,000 ;; Grizzly
- dark 40000 $40,000 ;; Panda
- green 50000 $50,000 ;; Panda's bonus
```

</MultipleChoice>

---

## Dividing Profits and Losses {/* #dividing-profits-and-losses */}

<Picture name="lunch-half" />

Partners share profits and losses according to their **partnership agreement**. If the agreement is **silent**, partners share them **equally**, regardless of capital balances or time devoted to the business. If it states a ratio for profits but not for losses, losses are shared in the profit ratio. Agreements commonly combine three steps:

- **Salary allowances**: fixed amounts that compensate partners for services
- **Interest on capital balances**: a return on invested capital
- **Residual ratio**: the remaining profit (or loss), split by an agreed ratio

Bear, Polar, and Panda are partners in Kodiak Partners. Their agreement provides salary allowances of \$40,000, \$30,000, and \$20,000; interest of 10% on beginning capital balances of \$200,000, \$150,000, and \$100,000; and a residual ratio of 40%, 35%, and 25%. Net income for the year is \$170,000:

| Step | Bear | Polar | Panda | Total |
|---|--:|--:|--:|--:|
| Salary allowances | \$40,000 | \$30,000 | \$20,000 | \$90,000 |
| Interest (10% of capital) | \$20,000 | \$15,000 | \$10,000 | \$45,000 |
| Subtotal allocated | \$60,000 | \$45,000 | \$30,000 | \$135,000 |
| Remainder (\$170,000 - \$135,000 = \$35,000) | \$14,000 | \$12,250 | \$8,750 | \$35,000 |
| **Total share of income** | **\$74,000** | **\$57,250** | **\$38,750** | **\$170,000** |

```journal
Dec 31
Dr. Income Summary[clr] 170,000
    Cr. Bear, Capital[e] 74,000
    Cr. Polar, Capital[e] 57,250
    Cr. Panda, Capital[e] 38,750
```

Salary and interest allowances are **not expenses** of the partnership. They are only steps in dividing profit, and they are allocated in full even if net income is less than the total allowances. In that case, the remainder is **negative** and is allocated to the partners as a loss in the residual ratio. If Kodiak had earned only \$115,000, the remainder would be a \$20,000 loss, and Bear's share would be \$52,000 (\$60,000 - 40% × \$20,000).

<MultipleChoice id="MCQ-FAR-00487">

Bear and Polar are partners in Kodiak Partners. Their partnership agreement provides that profits are divided 60% to Bear and 40% to Polar, and it says nothing about losses. At the start of Year 2, Bear's capital balance was \$100,000 and Polar's was \$150,000. Polar works full-time in the business, and Bear works half-time. Kodiak reported a net loss of \$60,000 for Year 2. What amount of the loss should be allocated to Polar?

- [o] \$24,000
  > The agreement's 40% profit share applies to losses too, because the agreement states a ratio for profits and none for losses.
- \$30,000
  > This splits the loss equally, the rule when an agreement is silent on both profits and losses. Kodiak's agreement states a profit ratio, which also governs losses.
- \$36,000
  > This uses Polar's 60% share of beginning capital. Capital balances affect the division only when the agreement says so, for example through interest on capital.
- \$40,000
  > This divides the loss by time worked, giving Polar two-thirds. Time devoted to the business affects the division only when the agreement provides for it, for example through salary allowances.

When a partnership agreement states how profits are divided but is silent on losses, losses are shared in the profit ratio. Polar absorbs 40% × \$60,000 = \$24,000, and Bear absorbs \$36,000.

```drawing
id: FIG-FAR-00850
# With no word on losses, the profit ratio decides
text: Bars to compare. What the agreement says about profits: 60% (Bear) and 40% (Polar). So the $60,000 loss is shared the same way: $36,000 (Bear) and $24,000 (Polar).
stack max=60000 What the agreement says about profits
- gray 36000 60% ;; Bear
- green 24000 40% ;; Polar
stack max=60000 So the $60,000 loss is shared the same way
- gray 36000 $36,000 ;; Bear
- green 24000 $24,000 ;; Polar
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00488">

Bear and Polar are partners in Kodiak Partners. Their agreement provides salary allowances of \$50,000 to Bear and \$40,000 to Polar, interest of 10% on beginning capital balances of \$250,000 for Bear and \$200,000 for Polar, and any remainder shared equally. For Year 2, Kodiak earned revenues of \$600,000 and incurred operating expenses of \$400,000, which include no amounts for the partners' allowances. What amount should Kodiak report as net income for Year 2?

- \$65,000
  > This deducts both the \$90,000 of salary allowances and the \$45,000 of interest allowances as expenses. Both are only steps in dividing net income among the partners.
- \$110,000
  > This deducts the salary allowances as if they were wages paid to employees. Partners are owners, and their salary allowances divide net income rather than reduce it.
- \$155,000
  > This deducts the interest allowances as if they were interest expense. Interest on capital is a return to the owners, allocated as part of net income.
- [o] \$200,000
  > Revenues of \$600,000 less operating expenses of \$400,000. Salary and interest allowances are not expenses of the partnership.

Net income is \$600,000 - \$400,000 = \$200,000. It is then divided: salary allowances of \$90,000 and interest of \$45,000 (10% of \$450,000) leave a remainder of \$65,000, shared equally. Bear's share is \$50,000 + \$25,000 + \$32,500 = \$107,500, and Polar's is \$40,000 + \$20,000 + \$32,500 = \$92,500.

```drawing
id: FIG-FAR-00851
# The allowances divide net income and do not reduce it
text: A bar. Net income: $600,000 - $400,000 = $200,000: $90,000 (salary allowances), $45,000 (interest) and $65,000 (the rest, in half).
stack max=200000 Net income: $600,000 - $400,000 = $200,000
- gray 90000 $90,000 ;; Salary allowances
- dark 45000 $45,000 ;; Interest
- green 65000 $65,000 ;; The rest, in half
```

</MultipleChoice>

### Drawings {/* #drawings */}

<Picture name="take-out" />

Partners often withdraw cash during the year in anticipation of their share of profit. Each withdrawal is debited to the partner's **drawing account**, a temporary account that is closed to the capital account at year-end. Drawings are distributions to owners, not expenses, so they do not affect net income or its division. If Bear withdrew \$50,000 during the year, the closing entry is:

```journal
Dec 31
Dr. Bear, Capital[e] 50,000
    Cr. Bear, Drawing[ce] 50,000
```

Bear's ending capital is \$224,000: beginning capital of \$200,000, plus the \$74,000 share of income, less \$50,000 of drawings.

<MultipleChoice id="MCQ-FAR-00489">

Bear and Polar are partners in Kodiak Partners. Their agreement provides salary allowances of \$30,000 to Bear and \$20,000 to Polar, interest of 10% on beginning capital balances of \$100,000 for Bear and \$60,000 for Polar, and any remainder shared 60% to Bear and 40% to Polar. Kodiak's net income for Year 1 is \$50,000. During Year 1, Bear withdrew \$35,000 and Polar withdrew \$15,000. What amount of Year 1 net income should be allocated to Polar?

- [o] \$19,600
  > Polar's \$20,000 salary and \$6,000 of interest, less 40% of the \$16,000 by which the allowances exceed net income (\$6,400).
- \$20,000
  > This splits net income in the 60:40 residual ratio alone. The residual ratio applies only to what is left after the salary and interest allowances.
- \$25,000
  > This splits net income equally, the rule when the agreement is silent. Kodiak's agreement sets out how profits are divided.
- \$26,000
  > This gives Polar its full salary and interest allowances but ignores the shortfall. The allowances total \$66,000, more than net income, so the \$16,000 difference is allocated as a loss in the residual ratio.

The allowances are allocated in full even when net income does not cover them, and the shortfall is shared in the residual ratio:

| Step | Bear | Polar | Total |
|---|---:|---:|---:|
| Salary allowances | \$30,000 | \$20,000 | \$50,000 |
| Interest (10% of beginning capital) | 10,000 | 6,000 | 16,000 |
| Remainder (\$50,000 - \$66,000), 60:40 | (9,600) | (6,400) | (16,000) |
| Share of net income | \$30,400 | \$19,600 | \$50,000 |

Drawings are distributions to the partners, not expenses, so the \$35,000 and \$15,000 withdrawals do not affect the division of net income. They reduce the capital accounts when the drawing accounts are closed.

```drawing
id: FIG-FAR-00852
# The agreement promises more than Kodiak earned
text: Bars to compare. Salaries and interest: $66,000: $40,000 (Bear) and $26,000 (Polar). Net income: $50,000: $50,000 and $16,000 short (40% is Polar's). Polar: $26,000, less 40% of $16,000, is $19,600.
stack max=66000 Salaries and interest: $66,000
- gray 40000 $40,000 ;; Bear
- green 26000 $26,000 ;; Polar
stack max=66000 Net income: $50,000
- dark 50000 $50,000
- (hatch) 16000 $16,000 short ;; 40% is Polar's
small Polar: $26,000, less 40% of $16,000, is $19,600.
```

</MultipleChoice>

### Bonuses and Interest on Average Capital {/* #bonuses-and-interest-on-average-capital */}

Agreements often vary the three steps in two ways.

**Interest on weighted-average capital.** Interest on beginning capital ignores contributions and withdrawals of capital during the year, so many agreements base it on weighted-average capital instead, weighting each balance by the fraction of the year it was outstanding. If Polar's capital was \$150,000 until a \$60,000 contribution on May 1 raised it to \$210,000, and a \$30,000 withdrawal on September 1 lowered it to \$180,000, its weighted-average capital is:

$$
\$150{,}000 \times \tfrac{4}{12} + \$210{,}000 \times \tfrac{4}{12} + \$180{,}000 \times \tfrac{4}{12} = \$50{,}000 + \$70{,}000 + \$60{,}000 = \$180{,}000
$$

At 10%, Polar's interest allowance is \$18,000.

```drawing
id: FIG-FAR-00208
# Each balance counts for four months
text: A timeline of Polar's capital in the year. It is $150,000 from January 1 to May 1, $210,000 from May 1, when Polar puts in $60,000, to September 1, and $180,000 from September 1, when Polar takes out $30,000, to December 31.
slide: far/9.5/twists
timeline 0..12 pad=130
- 0 January 1
- 4 May 1 ;; Puts in $60,000
- 8 September 1 ;; Takes out $30,000
- 12 December 31
- span gray 0..4 $150,000
- span green 4..8 $210,000
- span dark 8..12 $180,000
```

<Picture name="bonus-cake" />

**A bonus to a managing partner.** An agreement may give a partner a bonus equal to a percentage of net income, measured either before or after the bonus. A bonus of 20% of net income after the bonus must satisfy $B = 20\% \times (\text{Net income} - B)$, so $B = \text{Net income} \times 0.20 \div 1.20$. With net income of \$120,000, the bonus is \$20,000, which is 20% of the \$100,000 left after it, not \$24,000. Like a salary allowance, the bonus is a step in dividing net income, not an expense, and the rest of net income is divided by the other terms of the agreement.

<MultipleChoice id="MCQ-FAR-00490">

Bear and Polar, partners in Kodiak Partners, are each allowed interest of 10% on weighted-average capital and divide the remainder equally. Bear's capital was \$200,000 on January 1, Year 2, and Bear contributed \$60,000 on April 1 and withdrew \$40,000 on October 1. Polar's capital was \$150,000 all year, and Kodiak's net income was \$90,000. What amount of interest on capital should be allocated to Bear for Year 2?

- \$20,000
  > This uses Bear's beginning capital. The agreement bases interest on weighted-average capital, which reflects the contribution and the withdrawal for the part of the year each was outstanding.
- \$21,000
  > This averages only the beginning and ending balances (\$210,000). Weighted-average capital weights each balance by the months it was outstanding, and Bear's capital was \$260,000 for six months.
- \$22,000
  > This uses Bear's \$220,000 ending capital. The agreement bases interest on weighted-average capital, not the year-end balance.
- [o] \$23,500
  > Bear's weighted-average capital is \$235,000: \$200,000 for three months, \$260,000 for six months, and \$220,000 for three months.

Weight each balance by the months it was outstanding: \$200,000 × 3/12 + \$260,000 × 6/12 + \$220,000 × 3/12 = \$50,000 + \$130,000 + \$55,000 = \$235,000. Bear's interest allowance is 10% of that, \$23,500. Polar's is \$15,000, and the \$51,500 remainder of net income is divided equally.

```drawing
id: FIG-FAR-00853
# Each balance counts for as long as it lasted
text: A timeline of Bear's capital in Year 2. It is $200,000 for three months, $260,000 for six months after Bear puts in $60,000 on April 1, and $220,000 for three months after Bear takes out $40,000 on October 1. The average is $235,000, and 10% of it is $23,500.
timeline 0..12 pad=130
- 0 January 1
- 3 w=300 April 1 ;; Puts in $60,000
- 9 w=300 October 1 ;; Takes out $40,000
- 12 December 31
- span gray 0..3 $200,000
- span green 3..9 $260,000
- span dark 9..12 $220,000
small The average is $235,000, and 10% of it is $23,500.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00491">

Bear and Polar are partners in Kodiak Partners. Their agreement gives Polar, the managing partner, a bonus equal to 25% of net income after the bonus, and divides the rest of net income 60% to Bear and 40% to Polar. Kodiak's net income for Year 2 was \$150,000. During Year 2, Bear withdrew \$50,000 and Polar withdrew \$70,000. What total amount of Year 2 net income should be allocated to Polar?

- \$48,000
  > This is only Polar's 40% share of the \$120,000 left after the bonus. Polar also receives the \$30,000 bonus itself.
- \$60,000
  > This divides all of net income 60:40 and ignores the bonus. The agreement gives Polar its bonus before the rest is divided.
- [o] \$78,000
  > Polar's bonus is \$30,000 (\$150,000 × 0.25 ÷ 1.25), and Polar receives 40% of the remaining \$120,000, or \$48,000.
- \$82,500
  > This computes the bonus as 25% of net income before the bonus (\$37,500). The agreement measures it after the bonus, so the bonus is 25% of what remains once the bonus is deducted.

A bonus of 25% of net income after the bonus satisfies B = 25% × (\$150,000 - B), so B = \$150,000 × 0.25 ÷ 1.25 = \$30,000. Check: \$30,000 is 25% of the \$120,000 left after the bonus. The \$120,000 is divided 60:40, giving Bear \$72,000 and Polar \$48,000, so Polar's total is \$30,000 + \$48,000 = \$78,000. The withdrawals are drawings and do not affect the division of net income.

```drawing
id: FIG-FAR-00854
# The bonus is 25% of what is left after it
text: A bar. Net income: $150,000: $30,000 (Polar's bonus), $48,000 (Polar's 40% of the rest) and $72,000 (Bear's 60% of the rest). The $30,000 is 25% of the other $120,000.
stack max=150000 Net income: $150,000
- green 30000 $30,000 ;; Polar's bonus
- green 48000 $48,000 ;; Polar's 40% of the rest
- gray 72000 $72,000 ;; Bear's 60% of the rest
small The $30,000 is 25% of the other $120,000.
```

</MultipleChoice>

---

## Admitting a New Partner {/* #admitting-a-new-partner */}

A new partner can join in one of two ways, and the accounting is completely different.

```drawing
id: FIG-FAR-00209
# Who gets the new partner's money?
text: The new partner can pay one of the partners, which is a sale between two people, or the partnership, which has new money to use in the business.
slide: far/9.6/buy/2
cards h=360
- ![pays-tara] One of the partners ;; A sale between two people
- ![pays-in] The partnership ;; New money in the business
```

**Buying an interest from an existing partner.** The payment goes to the selling partner personally, not to the partnership, so the partnership's assets do not change. The partnership simply transfers capital from the seller's account to the buyer's account, whatever price the two agree on. If Panda pays Bear \$70,000 for half of Bear's \$120,000 capital interest, the partnership records only:

```journal
Dr. Bear, Capital[e] 60,000
    Cr. Panda, Capital[e] 60,000
```

<Picture name="hands" />

**Contributing assets to the partnership.** Total assets and capital increase. The accounting depends on how the contribution compares with the book value of the ownership share the new partner receives. If they are equal, the entry is simple. Kodiak Partners has total capital of \$200,000. Panda contributes \$100,000 for a one-third interest. Total capital after admission is \$300,000, and one-third of it is \$100,000, exactly what Panda paid, so Panda's capital account is credited for \$100,000 and no adjustment is needed.

When the contribution and the share differ, the partnership agreement specifies one of two methods. The **bonus method** keeps total capital equal to prior capital plus the contribution and reallocates capital among the partners. The **goodwill method** records goodwill so that each partner's capital reflects the implied value of the business. The examples below all start from the same partnership: Kodiak Partners has total capital of \$200,000 (Bear \$120,000, Polar \$80,000), and Bear and Polar share profits equally.

<MultipleChoice id="MCQ-FAR-00492">

Kodiak Partners has total capital of \$200,000: Bear \$120,000 and Polar \$80,000. Bear and Polar share profits and losses equally. With Bear's consent, Cub pays Polar \$70,000 of Cub's own money for one-half of Polar's capital interest. What are Cub's capital balance and Kodiak's total capital immediately after the purchase, respectively?

- [o] \$40,000; \$200,000
  > The partnership transfers half of Polar's \$80,000 capital to Cub. Its assets and total capital do not change, because Cub paid Polar personally.
- \$54,000; \$270,000
  > This treats the \$70,000 as a contribution to the partnership under the bonus method, giving Cub 20% (half of Polar's 40% interest) of \$270,000. Cub paid Polar, not the partnership, so no assets came in.
- \$70,000; \$270,000
  > This credits Cub with the price paid and adds it to partnership capital. The price is a private matter between Cub and Polar; the partnership records only a transfer at book value.
- \$70,000; \$350,000
  > This applies the goodwill method, as if Cub's payment set a value for the whole partnership. A purchase from an existing partner brings in no partnership assets, so no goodwill is recorded.

When a new partner buys an interest from an existing partner, the payment goes to the seller, so the partnership records only a transfer between capital accounts:

```journal
Dr. Polar, Capital[e] 40,000
    Cr. Cub, Capital[e] 40,000
```

Polar's \$30,000 profit on the sale (\$70,000 - \$40,000) is Polar's own and does not appear on the partnership's books.

```drawing
id: FIG-FAR-00855
# Cub pays Polar, so total capital does not move
text: Bars to compare. Before: $200,000: $120,000 (Bear) and $80,000 (Polar). After: still $200,000: $120,000 (Bear), $40,000 (Polar) and $40,000 (Cub). The $70,000 never reaches the partnership's books.
stack max=200000 Before: $200,000
- gray 120000 $120,000 ;; Bear
- dark 80000 $80,000 ;; Polar
stack max=200000 After: still $200,000
- gray 120000 $120,000 ;; Bear
- dark 40000 $40,000 ;; Polar
- green 40000 $40,000 ;; Cub
small The $70,000 never reaches the partnership's books.
```

</MultipleChoice>

### Bonus Method {/* #bonus-method */}

**Bonus to existing partners.** Grizzly contributes \$160,000 for a 25% interest. Total capital after admission is \$360,000 (\$200,000 + \$160,000), so Grizzly's 25% share is \$90,000. Grizzly paid \$70,000 more than the book value received, and that excess is a bonus to Bear and Polar in their profit-and-loss ratio (\$35,000 each):

```journal
Dr. Cash[a] 160,000
    Cr. Grizzly, Capital[e] 90,000
    Cr. Bear, Capital[e] 35,000
    Cr. Polar, Capital[e] 35,000
```

```drawing
id: FIG-FAR-00210
# Grizzly's share comes first, and the rest is a bonus
text: Two bars. The new total is $360,000: 75%, or $270,000, is Bear's and Polar's, and 25%, or $90,000, is Grizzly's. Of the $160,000 that Grizzly paid, $90,000 is its own capital and $70,000 is a bonus to Bear and Polar.
slide: far/9.6/more
stack max=360000 New total: $200,000 + $160,000 = $360,000
- gray 270000 $270,000 ;; Bear and Polar, 75%
- green 90000 $90,000 ;; Grizzly, 25%
stack max=360000 What Grizzly paid: $160,000
- green 90000 $90,000 ;; Grizzly's capital
- dark 70000 $70,000 ;; Bonus to Bear and Polar
```

**Bonus to the new partner.** Cub contributes only \$40,000 for a 25% interest, perhaps because Cub brings valuable skills. Total capital after admission is \$240,000, so Cub's share is \$60,000. The \$20,000 difference is a bonus to Cub, taken from Bear and Polar in their profit-and-loss ratio (\$10,000 each):

```journal
Dr. Cash[a] 40,000
Dr. Bear, Capital[e] 10,000
Dr. Polar, Capital[e] 10,000
    Cr. Cub, Capital[e] 60,000
```

<MultipleChoice id="MCQ-FAR-00493">

Bear and Polar are partners in Kodiak Partners, with capital balances of \$90,000 and \$60,000, and they share profits and losses equally. Grizzly is admitted to the partnership with a cash contribution of \$50,000 for a 30% interest in capital. The partners use the bonus method. What is Bear's capital balance immediately after Grizzly's admission?

- \$84,000
  > This charges Bear with 60% of the \$10,000 bonus, in proportion to the capital balances. A bonus is shared in the profit-and-loss ratio, which is equal here.
- [o] \$85,000
  > Grizzly's 30% share of the \$200,000 total capital is \$60,000, \$10,000 more than Grizzly contributed. Bear and Polar each give up half of that bonus, so Bear's capital falls by \$5,000.
- \$90,000
  > This leaves Bear's capital unchanged, as if Grizzly were credited with the \$50,000 contributed or the difference were recorded as goodwill. Under the bonus method, Grizzly's capital is 30% of total capital, and the difference comes from the existing partners.
- \$95,000
  > This gives the bonus to the existing partners. Grizzly contributed less than the book value of the interest received, so the bonus goes to Grizzly, not to Bear and Polar.

Under the bonus method, total capital after admission is the old capital plus the contribution: \$150,000 + \$50,000 = \$200,000. Grizzly's 30% interest is \$60,000, so Grizzly receives a \$10,000 bonus, taken from Bear and Polar in their equal profit-and-loss ratio:

```journal
Dr. Cash[a] 50,000
Dr. Bear, Capital[e] 5,000
Dr. Polar, Capital[e] 5,000
    Cr. Grizzly, Capital[e] 60,000
```

Bear's capital becomes \$85,000 and Polar's \$55,000.

```drawing
id: FIG-FAR-00856
# Grizzly pays $50,000 for a share worth $60,000
text: Bars to compare. New total: $150,000 + $50,000 = $200,000: $140,000 (Bear and Polar, 70%) and $60,000 (Grizzly, 30%). Where Grizzly's $60,000 comes from: $50,000 (its own cash) and $10,000 (half each from Bear and Polar).
stack max=200000 New total: $150,000 + $50,000 = $200,000
- gray 140000 $140,000 ;; Bear and Polar, 70%
- green 60000 $60,000 ;; Grizzly, 30%
stack max=200000 Where Grizzly's $60,000 comes from
- green 50000 $50,000 ;; Its own cash
- dark 10000 $10,000 ;; Half each from Bear and Polar
```

</MultipleChoice>

### Goodwill Method {/* #goodwill-method */}

**Goodwill to existing partners.** Use the same facts as the first bonus example: Grizzly contributes \$160,000 for a 25% interest. If \$160,000 buys 25%, the whole partnership is implicitly worth \$640,000 (\$160,000 ÷ 0.25). Recorded capital after the contribution would be only \$360,000, so the implied goodwill is \$280,000, credited to the existing partners in their profit-and-loss ratio:

```journal
Dr. Goodwill[a] 280,000
    Cr. Bear, Capital[e] 140,000
    Cr. Polar, Capital[e] 140,000
```

```journal
Dr. Cash[a] 160,000
    Cr. Grizzly, Capital[e] 160,000
```

After these entries, capital is Bear \$260,000 + Polar \$220,000 + Grizzly \$160,000 = \$640,000, and Grizzly's share is 25%, as agreed.

```drawing
id: FIG-FAR-00211
# Goodwill is what the books are missing
text: A bar of the $640,000 that the whole partnership is worth at Grizzly's price. The books have $360,000 of it, Grizzly's cash included. The other $280,000 is goodwill for Bear and Polar.
slide: far/9.6/goodwill
stack max=640000 The whole partnership, at Grizzly's price: $640,000
- gray 360000 $360,000 ;; On the books, with Grizzly's cash
- green 280000 $280,000 ;; Goodwill, for Bear and Polar
```

**Goodwill to the new partner.** Sloth contributes \$30,000 for a 20% interest, and the partners agree that Sloth brings goodwill (an established client base, for example). Now the existing partners' capital is the basis for valuing the business: their \$200,000 represents the remaining 80%, so implied total capital is \$250,000 (\$200,000 ÷ 0.80). Sloth's 20% share is \$50,000, and the \$20,000 Sloth did not contribute in cash is recorded as goodwill brought in by Sloth:

```journal
Dr. Cash[a] 30,000
Dr. Goodwill[a] 20,000
    Cr. Sloth, Capital[e] 50,000
```

After this entry, capital is Bear \$120,000 + Polar \$80,000 + Sloth \$50,000 = \$250,000, and Sloth's share is 20%.

The goodwill method records goodwill that was never purchased in a business combination, which GAAP otherwise does not allow, so many accountants prefer the bonus method. On the exam, use whichever method the question specifies.

:::tip[Which partner does the bonus or goodwill go to?]

Compare the contribution with the book value of the share received. If the new partner pays **more**, the existing partners benefit (bonus to them, or goodwill credited to them). If the new partner pays **less**, the new partner benefits. The bonus method never changes total capital beyond the cash contributed; the goodwill method adds an intangible asset.

:::

<MultipleChoice id="MCQ-FAR-00494">

Kodiak Partners has capital balances of Bear \$80,000 and Polar \$120,000, and Bear and Polar share profits and losses equally. Grizzly is admitted with a cash contribution of \$160,000 for a one-third interest in capital and profits. The partners use the goodwill method. What is Bear's capital balance immediately after Grizzly's admission?

- \$100,000
  > This applies the bonus method: Grizzly's one-third of \$360,000 is \$120,000, and the \$40,000 bonus is split equally. The partners use the goodwill method, which records the value of the business implied by Grizzly's price.
- \$128,000
  > This credits the goodwill in the ratio of the capital balances, 40% to Bear. Goodwill, like any gain, is shared in the profit-and-loss ratio, which is equal.
- [o] \$140,000
  > Grizzly's \$160,000 for one-third implies a \$480,000 partnership. Recorded capital after the contribution is \$360,000, so goodwill of \$120,000 is credited equally to Bear and Polar.
- \$220,000
  > This measures goodwill as the \$480,000 implied value less the \$200,000 of capital before Grizzly's contribution, \$280,000, and credits Bear with half (\$80,000 + \$140,000). The \$160,000 Grizzly contributes is recorded too, so goodwill is only \$480,000 - \$360,000 = \$120,000.

Grizzly paid more than one-third of recorded capital, so the goodwill goes to the existing partners. The implied value of the partnership is \$160,000 ÷ 1/3 = \$480,000, and recorded capital after the contribution is \$200,000 + \$160,000 = \$360,000, so goodwill is \$120,000:

```journal
Dr. Goodwill[a] 120,000
    Cr. Bear, Capital[e] 60,000
    Cr. Polar, Capital[e] 60,000
```

Capital is then Bear \$140,000, Polar \$180,000, and Grizzly \$160,000, a total of \$480,000, of which Grizzly holds one-third.

```drawing
id: FIG-FAR-00857
# Grizzly's price says what the whole business is worth
text: A bar. Three times $160,000: $480,000: $200,000 (Bear and Polar, on the books), $160,000 (Grizzly's cash) and $120,000 (goodwill). Bear gets half of the goodwill: $80,000 + $60,000 = $140,000.
stack max=480000 Three times $160,000: $480,000
- gray 200000 $200,000 ;; Bear and Polar, on the books
- dark 160000 $160,000 ;; Grizzly's cash
- green 120000 $120,000 ;; Goodwill
small Bear gets half of the goodwill: $80,000 + $60,000 = $140,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00495">

Bear and Polar are partners in Kodiak Partners, with capital balances of \$150,000 and \$90,000, and they share profits and losses 60:40. Sloth is admitted with a cash contribution of \$40,000 for a 20% interest in capital and profits. Because Sloth brings an established client base, the partners agree to use the goodwill method and to attribute the goodwill to Sloth. What is Sloth's capital balance immediately after admission?

- \$40,000
  > This credits Sloth with only the cash contributed. The partners agreed that Sloth also brings goodwill, which is recorded and credited to Sloth.
- \$48,000
  > This takes 20% of the existing partners' \$240,000 of capital, as if their capital were the whole partnership. It is the remaining 80%, so the whole is \$300,000.
- \$56,000
  > This applies the bonus method, giving Sloth 20% of the \$280,000 of capital after the contribution. Under the goodwill method, Sloth's capital is based on the value implied by the existing partners' capital.
- [o] \$60,000
  > The existing partners' \$240,000 is 80% of an implied total of \$300,000, so Sloth's 20% is \$60,000: \$40,000 of cash and \$20,000 of goodwill.

Sloth pays less than its 20% share of recorded capital after the contribution (\$56,000), so the goodwill goes to Sloth. The existing partners' capital is the basis for valuing the business: \$240,000 ÷ 80% = \$300,000, and Sloth's 20% is \$60,000. The \$20,000 Sloth did not contribute in cash is recorded as goodwill:

```journal
Dr. Cash[a] 40,000
Dr. Goodwill[a] 20,000
    Cr. Sloth, Capital[e] 60,000
```

Capital is then Bear \$150,000, Polar \$90,000, and Sloth \$60,000, a total of \$300,000, of which Sloth holds 20%.

```drawing
id: FIG-FAR-00858
# The old partners' $240,000 is 80% of the whole
text: Bars to compare. The partnership, with Sloth in it: $300,000: $240,000 (Bear and Polar, 80%) and $60,000 (Sloth, 20%). What Sloth brings: $60,000: $40,000 (cash) and $20,000 (goodwill).
stack max=300000 The partnership, with Sloth in it: $300,000
- gray 240000 $240,000 ;; Bear and Polar, 80%
- green 60000 $60,000 ;; Sloth, 20%
stack max=300000 What Sloth brings: $60,000
- gray 40000 $40,000 ;; Cash
- green 20000 $20,000 ;; Goodwill
```

</MultipleChoice>

### Revaluing Assets Before Admission {/* #revaluing-assets-before-admission */}

<Picture name="mixer" />

Book values can be out of date when a new partner joins. If the partnership's assets are worth more or less than their carrying amounts, the existing partners often agree to **revalue** them first, so that the gain or loss that arose while they owned the business is theirs alone. The adjustment is allocated to the existing partners in their **profit-and-loss ratio**, and the admission is then recorded, by the bonus or goodwill method, using the revised capital balances.

Return to Kodiak Partners, with capital of Bear \$120,000 and Polar \$80,000 and equal profit sharing. Suppose its land, carried at \$50,000, is worth \$90,000. Before admitting Cub, the partners write the land up:

```journal
Dr. Land[a] 40,000
    Cr. Bear, Capital[e] 20,000
    Cr. Polar, Capital[e] 20,000
```

Capital is now \$240,000 (Bear \$140,000, Polar \$100,000). If Cub then contributes \$80,000 for a 25% interest, total capital becomes \$320,000, and Cub's 25% share is exactly \$80,000, so no bonus is needed. Without the revaluation, the bonus method would have credited Cub with only \$70,000 (25% of \$280,000) and given Bear and Polar a \$10,000 bonus.

<MultipleChoice id="MCQ-FAR-00496">

Bear and Polar are partners in Kodiak Partners, with capital balances of \$100,000 and \$50,000, and they share profits and losses 60% to Bear and 40% to Polar. Before admitting Grizzly, they agree to write Kodiak's equipment down from its \$100,000 carrying amount to its \$80,000 fair value. Grizzly then contributes \$70,000 of cash for a 30% interest in capital, and the partners use the bonus method. What is Bear's capital balance immediately after Grizzly's admission?

- \$88,000
  > This records the write-down but credits Grizzly with its \$70,000 contribution. Under the bonus method, Grizzly's capital is 30% of the \$200,000 total, and the \$10,000 difference is a bonus to Bear and Polar.
- [o] \$94,000
  > Bear absorbs 60% of the \$20,000 write-down, falling to \$88,000, and then receives 60% of the \$10,000 bonus Grizzly pays for its interest.
- \$96,000
  > This splits the write-down equally. A revaluation, like any gain or loss, is shared in the profit-and-loss ratio, 60:40.
- \$102,400
  > This skips the revaluation, so the bonus is measured against capital that overstates the equipment. The partners agreed to write the equipment down to fair value before Grizzly's admission.

The \$20,000 write-down is shared 60:40, leaving Bear with \$88,000 and Polar with \$42,000, a total of \$130,000. With Grizzly's \$70,000, total capital is \$200,000, and Grizzly's 30% interest is \$60,000. Grizzly pays \$10,000 more than that, a bonus to Bear and Polar in the 60:40 ratio:

```journal
Dr. Cash[a] 70,000
    Cr. Grizzly, Capital[e] 60,000
    Cr. Bear, Capital[e] 6,000
    Cr. Polar, Capital[e] 4,000
```

Bear's capital becomes \$94,000 and Polar's \$46,000.

```drawing
id: FIG-FAR-00859
# Bear shares in the write-down, then in Grizzly's bonus
text: A running total: Bear's capital, $100,000; 60% of the write-down, minus $12,000; 60% of the bonus, plus $6,000; after the admission, $94,000. The write-down is $20,000, and the bonus is $10,000.
bridge h=360 min=70000 $
- (start) Bear's // capital | 100000
- 60% of the // write-down | -12000
- 60% of the // bonus | +6000
- (total) After the // admission | 94000
small The columns start at $70,000. The write-down is $20,000, and the bonus is $10,000.
[phone]
table | Amount
- Bear's capital | $100,000
- 60% of the write-down | (12,000)
- 60% of the bonus | 6,000
- (total) After the admission | $94,000
small The write-down is $20,000, and the bonus is $10,000.
```

</MultipleChoice>

---

## Withdrawal of a Partner {/* #withdrawal-of-a-partner */}

When a partner withdraws and is paid from partnership assets, the payment rarely equals the partner's capital balance. The difference is handled with either the bonus or the goodwill method.

<RealExample logos="apple" title="The partner who left after 11 days">

<Picture name="stake" />

The amount is whatever the partners agree on. Apple began as a partnership of three people, with shares of 45%, 45%, and 10%, under an agreement signed on April 1, 1976. Eleven days later, the partner with 10% withdrew, and the other two [agreed to pay \$800](https://www.christies.com.cn/lot/lot-6570347) for that share.

</RealExample>

Grizzly withdraws from a three-partner firm. Capital balances are Bear \$100,000, Polar \$80,000, and Grizzly \$70,000, and the partners share profits and losses equally. The partnership pays Grizzly \$85,000.

**Bonus method.** Grizzly receives \$15,000 more than the capital balance. That bonus comes from the remaining partners in their profit-and-loss ratio:

```journal
Dr. Grizzly, Capital[e] 70,000
Dr. Bear, Capital[e] 7,500
Dr. Polar, Capital[e] 7,500
    Cr. Cash[a] 85,000
```

If Grizzly instead accepted \$60,000, the \$10,000 difference would be a bonus to Bear and Polar (\$5,000 each).

**Goodwill method.** The \$15,000 premium implies that the partnership has unrecorded goodwill. Because Grizzly's profit-and-loss share is one-third, the \$15,000 represents one-third of the total, so implied goodwill is \$45,000 (\$15,000 ÷ 1/3). The partnership records it in all three capital accounts:

```journal
Dr. Goodwill[a] 45,000
    Cr. Bear, Capital[e] 15,000
    Cr. Polar, Capital[e] 15,000
    Cr. Grizzly, Capital[e] 15,000
```

Grizzly's capital is now \$85,000, and the partnership pays it out by debiting Grizzly, Capital and crediting Cash.

<MultipleChoice id="MCQ-FAR-00497">

Bear, Polar, and Grizzly share the profits and losses of Kodiak Partners 50:30:20, and their capital balances are \$150,000, \$100,000, and \$50,000. Grizzly withdraws, and the partnership pays Grizzly \$70,000 for its interest. The partners use the goodwill method and record the total goodwill implied by the payment. What is Bear's capital balance after Grizzly's withdrawal?

- \$137,500
  > This applies the bonus method, charging Bear five-eighths of the \$20,000 paid above Grizzly's capital. Under the goodwill method, the premium is recorded as goodwill, which increases the remaining partners' capital.
- \$150,000
  > This records only Grizzly's \$20,000 share of goodwill, so Bear's capital does not change. The partners record the total goodwill implied by the payment, which is credited to all three partners.
- \$170,000
  > This treats the \$20,000 premium as one-third of total goodwill, as if the partners shared equally. Grizzly's share is 20%, so implied goodwill is \$100,000.
- [o] \$200,000
  > The \$20,000 premium is Grizzly's 20% share of implied goodwill of \$100,000, and Bear is credited with 50% of that goodwill.

Grizzly is paid \$20,000 more than its \$50,000 capital balance. Because Grizzly's profit-and-loss share is 20%, the premium implies total goodwill of \$20,000 ÷ 20% = \$100,000, credited 50:30:20:

```journal
Dr. Goodwill[a] 100,000
    Cr. Bear, Capital[e] 50,000
    Cr. Polar, Capital[e] 30,000
    Cr. Grizzly, Capital[e] 20,000
```

Grizzly's capital is now \$70,000, which the partnership pays out. Bear's capital is \$200,000 and Polar's \$130,000.

```drawing
id: FIG-FAR-00860
# Grizzly's extra $20,000 stands for $100,000 in all
text: A bar. The goodwill of the whole business: $100,000: $50,000 (Bear, 50%), $30,000 (Polar, 30%) and $20,000 (Grizzly, 20%). Bear: $150,000 + $50,000 = $200,000.
stack max=100000 The goodwill of the whole business: $100,000
- green 50000 $50,000 ;; Bear, 50%
- gray 30000 $30,000 ;; Polar, 30%
- dark 20000 $20,000 ;; Grizzly, 20%
small Bear: $150,000 + $50,000 = $200,000.
```

</MultipleChoice>

---

## Liquidation {/* #liquidation */}

<Picture name="bakery-sale" />

**Liquidation** winds down the partnership: it sells its assets, pays its creditors, and distributes what is left to the partners. The steps are always in this order:

1. **Sell the noncash assets** (called realization) and recognize the gains or losses.
2. **Allocate the gains or losses** to the partners in their **profit-and-loss ratio**.
3. **Pay the liabilities** to outside creditors.
4. **Distribute the remaining cash** to the partners according to their **capital balances**.

The last step is the one to remember. After gains and losses have been allocated, each capital balance is exactly what that partner is owed, so the profit-and-loss ratio no longer matters.

Creditors come before capital, and partners who have already been paid their capital may have to give some of it back. The New York law firm Dewey & LeBoeuf, a partnership, filed for bankruptcy in May 2012. Some partners had already left and had been paid back their capital. The bankruptcy court [held](https://www.nysb.uscourts.gov/sites/default/files/opinions/247093_21_opinion.pdf) that those payments were distributions of equity, not the payment of a debt, so the partners could not keep them on the ground that the firm owed them the money. In an [earlier settlement](https://www.nysb.uscourts.gov/sites/default/files/opinions/228947_538_opinion.pdf), about 400 of roughly 670 former partners had agreed to pay back about \$71 million in all.

### A Simple Liquidation {/* #a-simple-liquidation */}

Bear, Polar, and Panda decide to liquidate Kodiak Partners. They share profits and losses 50:30:20. Before liquidation, the partnership has cash of \$30,000, noncash assets of \$270,000, liabilities of \$60,000, and capital balances of Bear \$120,000, Polar \$72,000, and Panda \$48,000. The noncash assets are sold for \$180,000, a loss of \$90,000:

```journal
Dr. Cash[a] 180,000
Dr. Bear, Capital[e] 45,000
Dr. Polar, Capital[e] 27,000
Dr. Panda, Capital[e] 18,000
    Cr. Noncash Assets[a] 270,000
```

The partnership pays the \$60,000 of liabilities, leaving cash of \$150,000 (\$30,000 + \$180,000 - \$60,000), which is distributed according to the capital balances:

| Partner | Original Capital | Loss Allocation | Ending Capital and Cash Received |
|---|--:|--:|--:|
| Bear | \$120,000 | (\$45,000) | \$75,000 |
| Polar | \$72,000 | (\$27,000) | \$45,000 |
| Panda | \$48,000 | (\$18,000) | \$30,000 |
| **Total** | **\$240,000** | **(\$90,000)** | **\$150,000** |

<MultipleChoice id="MCQ-FAR-00498">

Bear, Polar, and Panda share the profits and losses of Kodiak Partners 50:30:20 and decide to liquidate it. Before liquidation, Kodiak has cash of \$40,000, noncash assets of \$160,000, and liabilities of \$50,000, and the capital balances are Bear \$90,000, Polar \$30,000, and Panda \$30,000. Kodiak sells the noncash assets for \$220,000 and pays its liabilities. How much cash should Polar receive in the final distribution?

- \$42,000
  > This allocates the \$60,000 gain in the ratio of the capital balances, giving Polar 20%. Gains and losses on realization are allocated in the profit-and-loss ratio, which gives Polar 30%.
- [o] \$48,000
  > Polar's \$30,000 capital plus its 30% share of the \$60,000 gain on the sale. After gains and losses are allocated, each partner receives its capital balance.
- \$50,000
  > This shares the gain equally, the rule when a partnership agreement is silent. Kodiak's agreement sets a 50:30:20 ratio, and that ratio governs gains on realization.
- \$63,000
  > This distributes the \$210,000 of cash in Polar's 30% profit-and-loss ratio. After gains and losses are allocated, cash is distributed according to the capital balances.

The noncash assets sell for \$60,000 more than their \$160,000 carrying amount, and the gain is allocated 50:30:20. Cash after paying the liabilities is \$40,000 + \$220,000 - \$50,000 = \$210,000, which equals total capital and is paid out according to the final balances:

| Partner | Capital before | Gain | Cash received |
|---|---:|---:|---:|
| Bear | \$90,000 | \$30,000 | \$120,000 |
| Polar | 30,000 | 18,000 | 48,000 |
| Panda | 30,000 | 12,000 | 42,000 |
| Total | \$150,000 | \$60,000 | \$210,000 |

```drawing
id: FIG-FAR-00861
# Each partner gets its capital and a share of the gain
text: Columns. Bear, 50%: $90,000 (Capital before), $30,000 (Share of the $60,000 gain). Polar, 30%: $30,000 (Capital before), $18,000 (Share of the $60,000 gain). Panda, 20%: $30,000 (Capital before), $12,000 (Share of the $60,000 gain).
columns h=380 $ stacked
- (legend) gray Capital before
- (legend) green Share of the $60,000 gain
- Bear, 50% | 90000 | 30000
- Polar, 30% | 30000 | 18000
- Panda, 20% | 30000 | 12000
[phone]
table Partner | Gain | Cash
- Bear, 50% | $30,000 | $120,000
- Polar, 30% | 18,000 | __48,000__
- Panda, 20% | 12,000 | 42,000
```

</MultipleChoice>

### Capital Deficiencies {/* #capital-deficiencies */}

A **capital deficiency** occurs when a partner's capital account has a **debit balance** after realization losses are allocated. The deficient partner owes that amount to the partnership.

Change the facts: capital balances are Bear \$130,000, Polar \$80,000, and Panda \$30,000 (still \$240,000 in total), and the noncash assets sell for only \$60,000, a loss of \$210,000:

| Partner | Original Capital | Loss (50:30:20) | Ending Capital |
|---|--:|--:|--:|
| Bear | \$130,000 | (\$105,000) | \$25,000 |
| Polar | \$80,000 | (\$63,000) | \$17,000 |
| Panda | \$30,000 | (\$42,000) | **(\$12,000)** |
| **Total** | **\$240,000** | **(\$210,000)** | **\$30,000** |

```drawing
id: FIG-FAR-00212
# Panda's loss is larger than its capital
text: Bear has $130,000, loses $105,000, and has $25,000 left. Polar has $80,000, loses $63,000, and has $17,000 left. Panda has only $30,000, loses $42,000, and owes the partnership $12,000.
slide: far/9.6/below
svg h=570
<bar x="30" y="70" width="170" height="311" class="hatch" /><column x="30" y="385" width="170" height="75" class="gray" />
<text x="115" y="52" text-anchor="middle" class="ax">$130,000</text>
<text x="222" y="388" class="ax">Loss ($105,000)</text>
<text x="222" y="436" font-weight="500">Left $25,000</text>
<text x="115" y="545" text-anchor="middle" font-weight="500">Bear</text>
<bar x="530" y="220" width="170" height="185" class="hatch" /><column x="530" y="409" width="170" height="51" class="gray" />
<text x="615" y="202" text-anchor="middle" class="ax">$80,000</text>
<text x="722" y="388" class="ax">Loss ($63,000)</text>
<text x="722" y="436" font-weight="500">Left $17,000</text>
<text x="615" y="545" text-anchor="middle" font-weight="500">Polar</text>
<bar x="1030" y="370" width="170" height="86" class="hatch" />
<text x="1115" y="352" text-anchor="middle" class="ax">$30,000</text>
<text x="1222" y="428" class="ax">Loss ($42,000)</text>
<text x="1222" y="498" font-weight="500">Owes $12,000</text>
<text x="1115" y="545" text-anchor="middle" font-weight="500">Panda</text>
<rect x="1030" y="462" width="170" height="36" fill="var(--tint)" /><path d="M1030 496H1200" fill="none" style="stroke:var(--green);stroke-width:5" />
<path d="M0 460H1500" fill="none" style="stroke:var(--text);stroke-width:4" />
[phone]
stack max=130000 Bear's capital: $130,000
- (hatch) 105000 $105,000 ;; Loss
- gray 25000 $25,000 ;; Left
stack max=130000 Polar's capital: $80,000
- (hatch) 63000 $63,000 ;; Loss
- gray 17000 $17,000 ;; Left
stack max=130000 Panda's capital: $30,000
- (hatch) 30000 $30,000 ;; Loss
- green 12000 $12,000 ;; More loss, which Panda owes
```

After the \$60,000 of liabilities is paid, cash is \$30,000, which equals total capital. Panda has a \$12,000 **deficiency**, and there are two possible outcomes.

**The deficient partner pays.** Panda contributes \$12,000, bringing its capital to zero. Cash is now \$42,000, and it is distributed to Bear (\$25,000) and Polar (\$17,000).

**The deficient partner cannot pay.** Bear and Polar absorb the deficiency in their **relative profit-and-loss ratio**, 50:30, or 5:3. Bear absorbs \$7,500 (\$12,000 × 5/8) and Polar absorbs \$4,500 (\$12,000 × 3/8):

```journal
Dr. Bear, Capital[e] 7,500
Dr. Polar, Capital[e] 4,500
    Cr. Panda, Capital[e] 12,000
```

Capital balances are now Bear \$17,500, Polar \$12,500, and Panda \$0, and the \$30,000 of cash is distributed in those amounts:

```journal
Dr. Bear, Capital[e] 17,500
Dr. Polar, Capital[e] 12,500
    Cr. Cash[a] 30,000
```

Either way, the cash distributed equals the remaining capital balances.

```mermaid
%% FIG-FAR-00213
flowchart TD
    A[Sell noncash assets] --> B["Allocate gain or loss<br/>in profit-and-loss ratio"]
    B --> C[Pay liabilities]
    C --> D{Any capital deficiency?}
    D -- No --> E["Distribute cash<br/>per capital balances"]
    D -- Yes --> F{Deficient partner pays?}
    F -- Yes --> E
    F -- No --> G["Other partners absorb it<br/>in their relative ratio"]
    G --> E
```

<MultipleChoice id="MCQ-FAR-00499">

Bear, Polar, and Panda share the profits and losses of Kodiak Partners 50:30:20 and decide to liquidate it. Before liquidation, Kodiak has cash of \$20,000, noncash assets of \$200,000, and liabilities of \$40,000, and the capital balances are Bear \$90,000, Polar \$70,000, and Panda \$20,000. Kodiak sells the noncash assets for \$80,000 and pays its liabilities. Panda is personally insolvent and cannot contribute anything. How much cash should Polar receive in the final distribution?

- \$18,000
  > This distributes the \$60,000 of cash in Polar's 30% profit-and-loss ratio. After gains and losses are allocated, cash is distributed according to the capital balances.
- \$32,000
  > This splits Panda's \$4,000 deficiency equally between Bear and Polar. The remaining partners absorb it in their relative profit-and-loss ratio, 50:30.
- [o] \$32,500
  > Polar's capital falls to \$34,000 after its 30% share of the \$120,000 loss, and Polar then absorbs three-eighths of Panda's \$4,000 deficiency (\$1,500).
- \$34,000
  > This ignores Panda's deficiency. Panda cannot pay its \$4,000 debit balance, so Bear and Polar must absorb it; the \$60,000 of cash cannot pay both of them their full balances.

The \$120,000 loss on the sale (\$200,000 - \$80,000) is allocated 50:30:20, and Bear and Polar then absorb Panda's deficiency in their relative ratio of 5:3:

| Partner | Capital before | Loss | Balance | Panda's deficiency | Cash received |
|---|---:|---:|---:|---:|---:|
| Bear | \$90,000 | (\$60,000) | \$30,000 | (\$2,500) | \$27,500 |
| Polar | 70,000 | (36,000) | 34,000 | (1,500) | 32,500 |
| Panda | 20,000 | (24,000) | (4,000) | 4,000 | 0 |
| Total | \$180,000 | (\$120,000) | \$60,000 | \$0 | \$60,000 |

Cash after the sale and the payment of liabilities is \$20,000 + \$80,000 - \$40,000 = \$60,000, which equals the total of the capital balances, and it is paid out according to the final balances.

```drawing
id: FIG-FAR-00862
# Panda's loss is $4,000 more than its capital can take
text: A bar. Panda's 20% of the loss: $24,000: $20,000 (Panda's capital), $2,500 (Bear) and $1,500 (Polar). Polar: $70,000 - $36,000 - $1,500 = $32,500.
stack max=24000 Panda's 20% of the loss: $24,000
- gray 20000 $20,000 ;; Panda's capital
- dark 2500 $2,500 ;; Bear
- green 1500 $1,500 ;; Polar
small Polar: $70,000 - $36,000 - $1,500 = $32,500.
```

</MultipleChoice>

#### Right of Offset for Partner Loans {/* #right-of-offset-for-partner-loans */}

If a partnership owes a loan payable to a partner who has a capital deficiency during liquidation, the legal doctrine of **right of offset** applies. After outside creditors are paid, the partnership offsets the loan payable to that partner against the partner's capital deficit before asking the partner to contribute cash or reallocating any remaining deficit to the solvent partners.

Suppose Kodiak Partners has \$35,000 of cash left after paying outside creditors, owes Panda a \$5,000 loan, and has capital balances of Bear \$25,000, Polar \$17,000, and Panda (\$12,000). Bear, Polar, and Panda share profits and losses 50:30:20, and Panda cannot contribute personal cash. Before reallocating any loss to Bear and Polar, Kodiak exercises the right of offset to reduce Panda's deficiency from \$12,000 to \$7,000:

```journal
Dr. Loan Payable to Panda[l]    5,000
    Cr. Panda, Capital[e]           5,000
```

Bear and Polar then absorb only the remaining \$7,000 deficiency in their 5:3 relative profit-and-loss ratio (\$4,375 to Bear and \$2,625 to Polar):

```journal
Dr. Bear, Capital[e]            4,375
Dr. Polar, Capital[e]           2,625
    Cr. Panda, Capital[e]           7,000
```

The \$35,000 of cash is distributed to Bear (\$20,625) and Polar (\$14,375), rather than paying \$5,000 to Panda on the loan and forcing Bear and Polar to absorb the entire \$12,000 deficiency. In an installment liquidation (below), a partner's loan payable is likewise combined with that partner's capital balance when computing safe payments.

### Installment Liquidations {/* #installment-liquidations */}

<Picture name="hourglass" />

Selling every asset can take months, and partners often want cash as soon as it is available. In an **installment liquidation**, the partnership pays its creditors first and then distributes cash to the partners in stages. The risk is paying a partner too much early and finding, after later losses, that the partner owes some of it back. To avoid that, each distribution is a **safe payment**, computed on the most pessimistic assumptions:

1. The remaining noncash assets will bring **nothing**, so their entire carrying amount is a potential loss, allocated in the profit-and-loss ratio. Cash held back to pay future liquidation costs is treated as a potential loss too.
2. Any partner whose capital would then be negative **cannot pay** the deficiency, so it is absorbed by the other partners in their relative profit-and-loss ratio.

Whatever capital each partner has left after those hypothetical losses can be paid now.

Bear, Polar, and Panda share profits and losses 50:30:20. After paying all creditors, their partnership has \$40,000 of cash and \$80,000 of unsold noncash assets, and their capital balances are Bear \$60,000, Polar \$50,000, and Panda \$10,000. A total loss of \$80,000 would reduce the balances to \$20,000, \$26,000, and (\$6,000). Bear and Polar would absorb Panda's \$6,000 deficiency 5:3, leaving \$16,250 and \$23,750. Those amounts, which total the \$40,000 of cash, are the safe payments; Panda receives nothing yet.

<MultipleChoice id="MCQ-FAR-00500">

Bear, Polar, and Panda share the profits and losses of Kodiak Partners 40:40:20 and are liquidating it in installments. After paying all liabilities, Kodiak has \$70,000 of cash, \$100,000 of noncash assets, and capital balances of \$95,000 for Bear, \$60,000 for Polar, and \$15,000 for Panda. The partners hold back \$10,000 of cash for future liquidation costs and distribute the rest. How much cash should Polar receive now?

- [o] \$12,500
  > A total loss of the \$110,000 of noncash assets and withheld cash would leave Polar with \$16,000, and Polar then absorbs half of Panda's \$7,000 potential deficiency.
- \$16,000
  > This ignores Panda's potential deficiency. If the remaining assets brought nothing, Panda could not cover a \$7,000 debit balance, so Bear and Polar must hold back enough to absorb it.
- \$17,500
  > This ignores the \$10,000 held back for liquidation costs. That cash may be spent, so it is treated as a potential loss along with the noncash assets.
- \$24,000
  > This distributes the \$60,000 in Polar's 40% profit-and-loss ratio. Safe payments are based on what each partner's capital could absorb if the remaining assets were lost.

Assume the remaining assets bring nothing and the withheld cash is spent: a potential loss of \$100,000 + \$10,000 = \$110,000, allocated 40:40:20.

| Partner | Capital | Potential loss | Balance | Panda's deficiency | Safe payment |
|---|---:|---:|---:|---:|---:|
| Bear | \$95,000 | (\$44,000) | \$51,000 | (\$3,500) | \$47,500 |
| Polar | 60,000 | (44,000) | 16,000 | (3,500) | 12,500 |
| Panda | 15,000 | (22,000) | (7,000) | 7,000 | 0 |
| Total | \$170,000 | (\$110,000) | \$60,000 | \$0 | \$60,000 |

Bear and Polar absorb Panda's potential deficiency in their relative 40:40 ratio, equally. The safe payments total the \$60,000 distributed.

```drawing
id: FIG-FAR-00863
# Polar can have only what the worst case would leave
text: A running total: Polar's capital, $60,000; 40% of $110,000, minus $44,000; half of Panda's shortfall, minus $3,500; safe payment, $12,500.
bridge h=360 $
- (start) Polar's // capital | 60000
- 40% of // $110,000 | -44000
- Half of // Panda's shortfall | -3500
- (total) Safe // payment | 12500
[phone]
table | Amount
- Polar's capital | $60,000
- 40% of $110,000 | (44,000)
- Half of Panda's shortfall | (3,500)
- (total) Safe payment | $12,500
```

</MultipleChoice>

---

## Limited Liability Companies (LLCs) and S Corporations {/* #limited-liability-companies-llcs-and-s-corporations */}

Partnerships are not the only pass-through entities on the FAR exam. The blueprint tests capital account activity across pass-through entities, including **limited liability companies (LLCs)** and **S corporations**. Both pass taxable income through to their owners, so neither generally recognizes federal income tax expense on its financial statements, yet their equity structures under U.S. GAAP look quite different.

### Limited Liability Companies (LLCs) {/* #limited-liability-companies-llcs */}

An **LLC** combines the limited liability protection of a corporation with the flexible governance and pass-through taxation of a partnership. Its owners are called **members**, and its governing document is an **operating agreement**.

Under **U.S. GAAP for limited liability entities**, the equity section of an LLC's balance sheet is titled **Members' equity** and is presented as a **single equity section** (unlike a corporation, it does not separate contributed capital from retained earnings on the face of the balance sheet). Internally and in the statement of changes in members' equity, the LLC tracks each member's capital activity using the same entries as a partnership:

- **Member contributions** increase members' equity at the fair value of assets contributed, net of any liabilities assumed by the LLC.
- **Net income or loss** is closed to members' equity and allocated among the members according to the operating agreement (which may specify preferred returns, management allowances, or different allocation tiers).
- **Member draws (distributions)** reduce members' equity and are not expenses of the LLC.

Suppose Bear and Polar form Glacier Ventures LLC, contributing \$100,000 and \$60,000 in cash, and the operating agreement allocates Year 1 net income of \$40,000 equally while Bear takes a \$15,000 distribution:

```journal
Dr. Cash[a]                         160,000
    Cr. Bear, Member Capital[e]         100,000
    Cr. Polar, Member Capital[e]         60,000
```

```journal
Dec 31, Year 1
Dr. Income Summary[clr]              40,000
    Cr. Bear, Member Capital[e]          20,000
    Cr. Polar, Member Capital[e]         20,000
```

```journal
Dec 31, Year 1
Dr. Bear, Member Capital[e]          15,000
    Cr. Cash[a]                          15,000
```

At year-end, the balance sheet reports total **Members' equity** of \$185,000 (Bear \$105,000 and Polar \$80,000).

U.S. GAAP requires specific disclosures for LLCs:

1. **Limitation on members' liability:** the fact that members have limited liability (commonly noted in the financial statement headings or footnotes, along with "LLC" in the entity's name).
2. **Classes of members' equity:** a description of the different classes of members (if more than one exists) and the rights, preferences, and privileges of each class.
3. **Finite life:** if the LLC has a stated termination date, the date it will cease to exist.

### S Corporations {/* #s-corporations */}

An **S corporation** is a legal corporation that has made a valid Subchapter S election for federal income tax purposes. Like a partnership, its income and losses pass through to its owners (shareholders), so its GAAP income statement generally reports no federal income tax expense (though certain state taxes or entity-level built-in gains taxes can apply).

Because an S corporation is legally a corporation, its GAAP balance sheet reports **corporate stockholders' equity** (**Common Stock**, **Additional Paid-in Capital**, **Retained Earnings**, **AOCI**, and **Treasury Stock**), not individual partner capital accounts. Two rules distinguish S corporation equity transactions from both C corporations and partnerships:

- **Single class of stock and pro-rata distributions:** To maintain S corporation status under tax law, the corporation may have only **one class of stock** (differences in voting rights alone are allowed, provided all shares carry identical rights to distributions and liquidation proceeds). Because of this rule, S corporations cannot make special profit allocations like a partnership or LLC; dividends and distributions must be paid **pro rata** according to share ownership and reduce **Retained Earnings** (debit Retained Earnings, credit Cash).
- **GAAP Retained Earnings vs. Tax Accumulated Adjustments Account (AAA):** On the GAAP balance sheet, cumulative undistributed GAAP net income is reported in **Retained Earnings**. On its federal tax return (Form 1120-S), an S corporation separately tracks an **Accumulated Adjustments Account (AAA)**, which is a tax-basis account measuring cumulative undistributed S corporation taxable income already taxed to shareholders (ensuring distributions up to AAA are generally tax-free returns of previously taxed income rather than taxable dividends from prior C corporation earnings). Because of book-tax differences such as depreciation timing, tax-exempt interest, and nondeductible expenses, GAAP Retained Earnings and tax AAA rarely equal each other, and AAA does not appear on the GAAP balance sheet.

### Comparing Pass-Through Entities {/* #comparing-pass-through-entities */}

| Feature | General / Limited Partnership | Limited Liability Company (LLC) | S Corporation |
|---|---|---|---|
| **Owners** | Partners (general and limited) | Members | Shareholders |
| **Owner liability** | Unlimited for general partners; limited for limited partners | Limited for all members | Limited for all shareholders |
| **GAAP equity presentation** | Partners' capital accounts | Single equity section titled **Members' equity** | Corporate **Stockholders' equity** (Common Stock, APIC, Retained Earnings) |
| **Profit and loss allocation** | Per partnership agreement (equal if silent) | Per operating agreement | Strictly **pro rata** by share ownership (one class of stock) |
| **Distributions** | Partner drawings closed to capital accounts | Member draws/distributions reducing members' equity | Pro-rata distributions reducing Retained Earnings |
| **Federal income tax** | Pass-through (no entity-level federal tax) | Pass-through if taxed as a partnership (no entity-level federal tax) | Pass-through (no entity-level federal tax); tax AAA tracked separately from GAAP Retained Earnings |

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Capital accounts and taxation | Capital increases for contributions and allocated income, decreases for drawings and losses; no entity-level federal income tax |
| Loans from partners | Reported as a **liability**; interest paid to the lending partner is **interest expense**, not an income allocation |
| Formation and bonus at formation | Record contributed assets at **fair value**, net of assumed liabilities; under the bonus method, total capital equals identifiable net assets contributed |
| Dividing profits and losses | Follow the partnership agreement (equal if silent; profit ratio governs losses if silent on losses); salary and interest allowances are steps in dividing net income, not expenses |
| Drawings | Distributions closed to capital at year-end; they do not affect net income or its allocation |
| Admitting a new partner | Private purchase from a partner transfers book value only; contribution to the partnership uses the **bonus method** (no goodwill, capital reallocated in P&L ratio) or **goodwill method** (records implied goodwill) |
| Revaluation before admission | Adjust assets to fair value and allocate gain or loss to existing partners in their P&L ratio before admitting the new partner |
| Withdrawal of a partner | Difference between payout and capital balance is absorbed by remaining partners under the bonus method, or used to record implied goodwill |
| Liquidation and capital deficiencies | Sell noncash assets, allocate gains/losses in P&L ratio, pay outside creditors, distribute remaining cash by **capital balances**; uncollectible deficits are absorbed by solvent partners in their relative P&L ratio |
| Right of offset | Offset a **loan payable to a deficient partner** against that partner's capital deficit before reallocating any remaining deficit to solvent partners |
| Installment liquidations | Compute **safe payments** assuming all remaining noncash assets are worthless, withheld cash is spent, and any resulting deficit is uncollectible |
| LLCs and S corporations | LLCs report a single **Members' equity** section and disclose limited liability, classes of members, and finite life; S corporations use corporate **Stockholders' equity**, pay pro-rata distributions, and track tax **AAA** separately from GAAP Retained Earnings |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00501">

During Year 2, at Bear's request, Kodiak Partners paid \$12,000 of the personal federal income tax that Bear owed on Bear's share of Kodiak's income. How should Kodiak record the payment?

- [o] A drawing by Bear, closed to Bear's capital account
  > Kodiak owes no income tax of its own, so paying Bear's personal tax distributes partnership cash to Bear, just as a cash withdrawal would.
- Income tax expense, which reduces Kodiak's net income
  > A partnership is not a taxable entity, so it has no income tax expense. The tax is Bear's own.
- An expense allocated to the partners in the profit ratio
  > This spreads one partner's personal tax over every partner. The payment benefits Bear alone, so it reduces only Bear's capital.
- A reduction of Bear's share of Kodiak's net income
  > Drawings do not affect net income or its division. They reduce the partner's capital when the drawing account is closed.

A partnership's income passes through to the partners, who pay the tax on their shares, so the partnership records no income tax. When it pays a partner's personal tax, it is distributing cash to that partner:

```journal
Dr. Bear, Drawing[ce] 12,000
    Cr. Cash[a] 12,000
```

At year-end, the drawing account is closed to Bear's capital account.

```drawing
id: FIG-FAR-00864
# It is as if Bear drew the cash and then paid the tax
text: A table. Kodiak's cash, Bear draws it and pays: -$12,000; Kodiak pays it for Bear: -$12,000. Bear's capital, Bear draws it and pays: -$12,000; Kodiak pays it for Bear: -$12,000. Kodiak's expense, Bear draws it and pays: None; Kodiak pays it for Bear: None.
table | Bear draws it and pays | Kodiak pays it for Bear
- Kodiak's cash | -$12,000 | -$12,000
- Bear's capital | -$12,000 | __-$12,000__
- Kodiak's expense | None | None
[phone]
table | Bear pays | Kodiak pays
- Kodiak's cash | -$12,000 | -$12,000
- Bear's capital | -$12,000 | __-$12,000__
- Expense | None | None
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00502">

On January 1, Year 2, Bear and Polar formed Kodiak Partners. Bear contributed \$120,000 of cash, and Polar contributed equipment with a fair value of \$90,000, a carrying amount of \$45,000, and a \$30,000 note that the partnership assumed. The agreement allows each partner interest of 10% on beginning capital and divides the remainder equally. What amount of Kodiak's Year 2 net income of \$50,000 should be allocated to Polar?

- \$19,750
  > This bases Polar's capital on the equipment's \$45,000 carrying amount on Polar's books, so capital is \$15,000 after the note, interest is \$1,500, and Polar gets half of the \$36,500 remainder (\$1,500 + \$18,250). Contributed assets are recorded at fair value, so Polar's capital is \$60,000 after the note.
- [o] \$22,000
  > Polar's capital is \$60,000 (\$90,000 less the \$30,000 note), so its interest is \$6,000, and it receives half of the \$32,000 left after both partners' interest.
- \$23,500
  > This credits Polar's capital with the equipment's full \$90,000 fair value, so its interest is \$9,000 and it gets half of the \$29,000 remainder (\$9,000 + \$14,500). The note the partnership assumes reduces Polar's net contribution to \$60,000.
- \$25,000
  > This splits net income equally and ignores the interest on capital. The agreement allocates interest on beginning capital before the equal split.

Beginning capital is Bear \$120,000 and Polar \$60,000 (\$90,000 - \$30,000), because contributions are recorded at fair value, net of liabilities the partnership assumes. Interest is \$12,000 to Bear and \$6,000 to Polar, leaving \$50,000 - \$18,000 = \$32,000 to split equally. Polar's share is \$6,000 + \$16,000 = \$22,000, and Bear's is \$28,000.

```drawing
id: FIG-FAR-00865
# Polar's interest is on $60,000, net of the note
text: A bar. Net income: $50,000: $6,000 (Polar's interest), $16,000 (Polar's half of the rest), $16,000 (Bear's half of the rest) and $12,000 (Bear's interest). Polar's two parts are $22,000.
stack max=50000 Net income: $50,000
- green 6000 $6,000 ;; Polar's // interest
- green 16000 $16,000 ;; Polar's half // of the rest
- gray 16000 $16,000 ;; Bear's half // of the rest
- dark 12000 $12,000 ;; Bear's // interest
small Polar's two parts are $22,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00503">

Bear, Polar, and Grizzly are partners in Kodiak Partners, with capital balances of \$100,000, \$80,000, and \$70,000, and they share profits and losses equally. With Polar's consent, Grizzly retires by selling its entire interest to Bear, who pays Grizzly \$85,000 from Bear's personal funds. What is Bear's capital balance immediately after the sale?

- \$92,500
  > This treats the sale as a withdrawal paid from partnership assets, with a \$15,000 bonus to Grizzly taken from Bear and Polar. Bear paid Grizzly personally, so no partnership assets change.
- \$100,000
  > This leaves Bear's capital unchanged, as if the purchase happened entirely outside the partnership's records. The partnership transfers Grizzly's capital to Bear, the new owner of that interest.
- [o] \$170,000
  > The partnership transfers Grizzly's \$70,000 capital balance to Bear at book value, whatever price Bear paid.
- \$185,000
  > This credits Bear with the \$85,000 price. The price is a private matter between Bear and Grizzly; the partnership records only the transfer of Grizzly's \$70,000 balance.

When a partner sells an interest to another partner, the payment goes to the seller personally, so the partnership's assets and total capital do not change. The partnership records only a transfer between capital accounts:

```journal
Dr. Grizzly, Capital[e] 70,000
    Cr. Bear, Capital[e] 70,000
```

Bear's capital becomes \$170,000. Grizzly's \$15,000 profit on the sale is Grizzly's own and does not appear on the partnership's books.

```drawing
id: FIG-FAR-00866
# Bear takes over $70,000 of capital, whatever the price
text: A table. Bear, Before: $100,000; After: $170,000. Polar, Before: 80,000; After: 80,000. Grizzly, Before: 70,000; After: 0. Total, Before: $250,000; After: $250,000. The $85,000 goes from Bear to Grizzly, outside the books.
table Capital | Before | After
- Bear | $100,000 | __$170,000__
- Polar | 80,000 | 80,000
- Grizzly | 70,000 | 0
- (total) Total | $250,000 | $250,000
small The $85,000 goes from Bear to Grizzly, outside the books.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00504">

Bear and Polar are partners in Kodiak Partners, with capital balances of \$150,000 and \$50,000, and they share profits and losses 60% to Bear and 40% to Polar. Panda is admitted to the partnership with a cash contribution of \$100,000 for a 25% interest in capital, and the partners use the bonus method. What is Polar's capital balance immediately after Panda's admission?

- \$56,250
  > This shares the bonus in the ratio of the capital balances, giving Polar 25%. A bonus is shared in the profit-and-loss ratio, which gives Polar 40%.
- [o] \$60,000
  > Panda's 25% share of the \$300,000 total capital is \$75,000, so Panda pays a \$25,000 bonus, and Polar's 40% share of it is \$10,000.
- \$62,500
  > This splits the bonus equally, the rule only when the agreement is silent. Bear and Polar share profits and losses 60:40, and the bonus follows that ratio.
- \$90,000
  > This applies the goodwill method, recording \$100,000 of goodwill implied by Panda's price. The partners use the bonus method, which records no goodwill.

Under the bonus method, total capital after admission is \$150,000 + \$50,000 + \$100,000 = \$300,000, and Panda's 25% interest is \$75,000. Panda paid \$25,000 more than that, a bonus to Bear and Polar in their 60:40 ratio:

```journal
Dr. Cash[a] 100,000
    Cr. Panda, Capital[e] 75,000
    Cr. Bear, Capital[e] 15,000
    Cr. Polar, Capital[e] 10,000
```

Polar's capital becomes \$60,000 and Bear's \$165,000.

```drawing
id: FIG-FAR-00867
# Panda pays $25,000 more than its share is worth
text: A bar. What Panda pays: $100,000: $75,000 (its own capital: 25% of $300,000), $15,000 (to Bear) and $10,000 (to Polar).
stack max=100000 What Panda pays: $100,000
- gray 75000 $75,000 ;; Its own capital: 25% of $300,000
- dark 15000 $15,000 ;; To Bear
- green 10000 $10,000 ;; To Polar
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00505">

Bear, Polar, and Grizzly share the profits and losses of Kodiak Partners 50:30:20, and their capital balances are \$120,000, \$80,000, and \$60,000. Grizzly retires, and the partnership pays Grizzly \$52,000 of its cash for Grizzly's interest. The partners use the bonus method. What is Bear's capital balance after Grizzly's withdrawal?

- \$115,000
  > This charges Bear with five-eighths of the \$8,000 (\$5,000), as if Grizzly had been paid more than its capital balance. Grizzly accepted \$8,000 less, so the bonus goes to Bear and Polar.
- \$124,000
  > This gives Bear 50% of the \$8,000 bonus, its share in the original three-way ratio. Between the remaining partners, the bonus is shared in their relative ratio, 50:30, or 5:3.
- \$124,800
  > This shares the bonus in the ratio of the remaining capital balances, 120:80. A bonus is shared in the profit-and-loss ratio, here 5:3 between Bear and Polar.
- [o] \$125,000
  > Grizzly receives \$8,000 less than its \$60,000 capital balance, and Bear takes five-eighths of that bonus, \$5,000.

Under the bonus method, Grizzly's \$60,000 capital is removed, the \$52,000 of cash is paid out, and the \$8,000 difference is a bonus to the remaining partners in their relative profit-and-loss ratio, 50:30:

```journal
Dr. Grizzly, Capital[e] 60,000
    Cr. Cash[a] 52,000
    Cr. Bear, Capital[e] 5,000
    Cr. Polar, Capital[e] 3,000
```

Bear's capital becomes \$125,000 and Polar's \$83,000.

```drawing
id: FIG-FAR-00868
# Grizzly leaves $8,000 of its capital behind
text: A bar. Grizzly's capital: $60,000: $52,000 (paid to Grizzly in cash) and $8,000 (left behind). Bear and Polar share it 50:30, so Bear gets $5,000.
stack max=60000 Grizzly's capital: $60,000
- gray 52000 $52,000 ;; Paid to Grizzly in cash
- green 8000 $8,000 ;; Left behind
small Bear and Polar share it 50:30, so Bear gets $5,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00506">

Bear, Polar, and Panda are liquidating Kodiak Partners, whose agreement says nothing about sharing profits and losses. Kodiak has cash of \$10,000, noncash assets of \$180,000, liabilities of \$40,000, and capital balances of \$70,000 for Bear, \$60,000 for Polar, and \$20,000 for Panda. It sells the noncash assets for \$90,000 and pays its liabilities. Panda is solvent and pays in whatever it owes. How much cash should Polar receive in the final distribution?

- \$24,000
  > This allocates the \$90,000 loss in the ratio of the capital balances. With no agreed ratio, partners share profits and losses equally, whatever their capital balances.
- \$25,000
  > This assumes Panda cannot pay its \$10,000 deficiency, so Bear and Polar absorb it. Panda is solvent and contributes the \$10,000, so Bear and Polar keep their full balances.
- \$28,000
  > This distributes the \$70,000 of cash in the ratio of the original capital balances. After the loss is allocated, cash is distributed according to the final capital balances.
- [o] \$30,000
  > Polar's \$60,000 capital less its one-third share of the \$90,000 loss. Panda pays its \$10,000 deficiency, so Polar receives its full balance.

With the agreement silent, the \$90,000 loss (\$180,000 - \$90,000) is shared equally: \$30,000 each. Bear's capital falls to \$40,000, Polar's to \$30,000, and Panda's to a \$10,000 deficiency, which Panda pays. Cash is \$10,000 + \$90,000 - \$40,000 + \$10,000 = \$70,000, distributed according to the final balances: \$40,000 to Bear and \$30,000 to Polar.

```drawing
id: FIG-FAR-00869
# Panda pays what it owes, so the others cover nothing
text: A table. Bear, Capital: $70,000; A third of the loss: ($30,000); Left: $40,000. Polar, Capital: 60,000; A third of the loss: (30,000); Left: 30,000. Panda, Capital: 20,000; A third of the loss: (30,000); Left: (10,000). Panda pays in the $10,000, and its balance is zero.
table Partner | Capital | A third of the loss | Left
- Bear | $70,000 | ($30,000) | $40,000
- Polar | 60,000 | (30,000) | __30,000__
- Panda | 20,000 | (30,000) | (10,000)
small Panda pays in the $10,000, and its balance is zero.
[phone]
table Partner | Capital | Loss | Left
- Bear | $70,000 | $30,000 | $40,000
- Polar | 60,000 | 30,000 | __30,000__
- Panda | 20,000 | 30,000 | (10,000)
small Panda pays in the $10,000, and its balance is zero.
```

</MultipleChoice>
