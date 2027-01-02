---
uid: tcp-partnerships
description: "A partner's basis, partnership elections, partner transactions, and changes in ownership. Free TCP chapter with practice questions."
---

# Partnerships

<Picture name="bakery-partners-split" />

A partnership pays no income tax. It files Form 1065 as an information return and passes its income, deductions, and credits through to the partners on Schedule K-1, and the partners pay the tax. REG covers that framework. TCP tests the record keeping that makes it work: each partner's basis and how contributions, debt, and distributions change it; the elections a partnership makes; transactions between a partner and the partnership; and what happens when an interest is sold. These are the calculations a preparer or reviewer of a partnership return makes, and this chapter takes them in that order.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) did not change the partnership basis, contribution, distribution, or election rules. Its one partnership change, to disguised payments under §707(a)(2), is covered below.

---

## Basis of a Partner's Interest {/* #basis-of-a-partners-interest */}

<Picture name="stake" />

Two kinds of basis run through every partnership question. **Outside basis** is a partner's basis in the partnership interest itself. **Inside basis** is the partnership's basis in its own assets. Outside basis decides how much loss a partner can deduct (before the at-risk and passive activity limits, covered in [Passive Activity and At-Risk Loss Limitations](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md)), whether a distribution is taxable, and the gain or loss when the interest is sold.

### What Changes Outside Basis {/* #what-changes-outside-basis */}

| Increases | Decreases |
|---|---|
| Cash and the adjusted basis of property contributed | Cash and the partnership's basis in property distributed |
| Distributive share of taxable income and gains | Distributive share of losses and deductions |
| Share of tax-exempt income | Share of nondeductible expenses |
| Increase in share of partnership liabilities (treated as a cash contribution) | Decrease in share of partnership liabilities (treated as a cash distribution) |

Apply the increases first, then distributions, then losses. Basis can never go below zero. A loss that exceeds basis is suspended and carried forward until the partner has basis again.

<MultipleChoice id="MCQ-TCP-00355">

At the start of 2026, Jamie's outside basis in Grizzly Partners LP is \$40,000. For 2026, Jamie's distributive share includes a \$60,000 ordinary loss and \$5,000 of tax-exempt interest. Grizzly distributes \$10,000 of cash to Jamie during the year, and Jamie's share of Grizzly's liabilities decreases by \$10,000. What amount of the ordinary loss can Jamie deduct for 2026, before the at-risk and passive activity limits?

- [o] \$25,000
  > Basis is \$40,000 + \$5,000 of tax-exempt income - \$10,000 of cash - \$10,000 deemed distribution from the lower liability share, leaving \$25,000 for the loss.
- \$35,000
  > This leaves out the \$10,000 decrease in Jamie's share of liabilities. A decrease is treated as a cash distribution and reduces basis.
- \$45,000
  > This deducts the loss before the distributions. Distributions reduce basis before losses, so the loss is limited to the basis left after them.
- \$60,000
  > This deducts the whole loss. A partner's loss is limited to outside basis; the \$35,000 excess is suspended until Jamie has basis again.

Start with the increases: \$40,000 + \$5,000 of tax-exempt interest = \$45,000. Then subtract the distributions, the \$10,000 of cash and the \$10,000 decrease in Jamie's share of liabilities, which is treated as cash: \$25,000. The loss comes last and is limited to that basis, so Jamie deducts \$25,000, Jamie's basis falls to zero, and \$35,000 of the loss is suspended.

```drawing
id: FIG-TCP-00211
# The loss comes last, when $25,000 of basis is left
text: A running total: Start of 2026, $40,000; tax-exempt interest, plus $5,000; cash, minus $10,000; smaller share of debts, minus $10,000; left for the loss, $25,000. $25,000 of the $60,000 loss is deducted, and $35,000 waits.
bridge h=360 $
- (start) Start of 2026 | 40000
- Tax-exempt // interest | +5000
- Cash | -10000
- Smaller share // of debts | -10000
- (total) Left for // the loss | 25000
small $25,000 of the $60,000 loss is deducted, and $35,000 waits.
[phone]
table | Amount
- Start of 2026 | $40,000
- Tax-exempt interest | 5,000
- Cash | (10,000)
- Smaller share of debts | (10,000)
- (total) Left for the loss | $25,000
small $25,000 of the $60,000 loss is deducted, and $35,000 waits.
```

</MultipleChoice>

### Contributions of Property (§721) {/* #contributions-of-property-721 */}

Contributing property to a partnership in exchange for an interest is generally tax-free to the partner and the partnership. Unlike a corporate formation, there is no control requirement.

| Item | Rule |
|---|---|
| **Partner's gain or loss** | None, unless the partner is relieved of liabilities in excess of basis (below) |
| **Partner's outside basis** | Basis of property and cash contributed - liabilities the partnership assumes from the partner + the partner's share of all partnership liabilities |
| **Partnership's inside basis** | **Carryover** basis from the partner |
| **Holding period** | The partnership tacks the partner's holding period for capital and §1231 assets |

<Picture name="mortgaged-land-into-partnership" />

Contributing mortgaged property has two effects at once. The partner is relieved of the whole debt, which is treated as a cash distribution, and the partner picks up a share of the same debt as a partnership liability, which is treated as a cash contribution. Only the net relief reduces basis. If the net relief exceeds the partner's basis, the excess is gain.

> **Example:** Jordan contributes land (FMV \$200,000, adjusted basis \$120,000, subject to a \$90,000 recourse mortgage) to Kodiak Partners for a 50% interest. The partnership assumes the mortgage, and the two partners bear its risk of loss equally.
>
> | Calculation | Amount |
> |---|---|
> | Adjusted basis of land | \$120,000 |
> | Less: mortgage assumed by the partnership | (\$90,000) |
> | Plus: Jordan's 50% share of the mortgage | \$45,000 |
> | **Jordan's outside basis** | **\$75,000** |
>
> Jordan's net relief of \$45,000 is less than his \$120,000 basis, so he recognizes no gain. Kodiak's basis in the land is \$120,000. If Jordan's basis in the land had been only \$30,000 instead, his net relief of \$45,000 would exceed that basis by \$15,000: he would recognize \$15,000 of gain (treated as gain from selling a partnership interest), and his outside basis would be zero.

The other partners' bases move too. The contributed debt is now a partnership liability, and each other partner's share of it increases that partner's outside basis as if the partner had contributed that much cash.

> **Example:** Claire and Devon form a general partnership. Claire contributes a warehouse (FMV \$300,000, adjusted basis \$140,000, subject to a \$100,000 recourse mortgage) for a 40% interest, and Devon contributes \$300,000 of cash for 60%. They share the risk of loss the same way.
>
> - **Claire's outside basis:** \$140,000 - \$100,000 + \$40,000 = **\$80,000**
> - **Devon's outside basis:** \$300,000 + \$60,000 = **\$360,000**
> - **The partnership's inside basis:** \$140,000 + \$300,000 = **\$440,000**
>
> The two outside bases add up to the inside basis, as they do when a partnership is formed and no partner has a gain, so the sum is a quick check. The warehouse's \$160,000 of built-in gain stays inside the partnership, and it is allocated to Claire when the partnership sells the warehouse.

Net relief is compared with the basis of everything the partner contributes, so a partner who would have a gain can avoid it by contributing some cash along with the property. Had Claire's basis in the warehouse been \$40,000, her \$60,000 of net relief would have produced a \$20,000 gain, and \$20,000 of cash from her would have removed it, if her share of the mortgage stayed the same. A corporation is less forgiving. A shareholder gets no share of the corporation's debts, so the whole \$100,000 mortgage would count against her \$40,000 of basis, for a \$60,000 gain (see [Formation and Liquidation](../entity-tax-planning/formation-and-liquidation.md)).

<MultipleChoice id="MCQ-TCP-00356">

Alex and Blake form Kodiak Partners as equal partners. Alex contributes land with an adjusted basis of \$50,000 and an FMV of \$250,000, subject to a \$150,000 recourse mortgage that the partnership assumes. Blake contributes \$100,000 of cash. Alex and Blake bear the economic risk of loss on the mortgage equally. What gain does Alex recognize, and what is Blake's outside basis, respectively?

- \$0; \$100,000
  > This ignores the mortgage on both sides. Alex's net relief of \$75,000 exceeds his \$50,000 basis, and Blake's \$75,000 share of the mortgage increases his basis.
- \$0; \$175,000
  > This treats a §721 contribution as always tax-free. Gain results when the net relief from liabilities exceeds the contributing partner's basis.
- \$25,000; \$100,000
  > This gets Alex's gain right but leaves out Blake's \$75,000 share of the assumed mortgage, which is treated as a cash contribution by Blake.
- [o] \$25,000; \$175,000
  > Alex's net relief of \$150,000 - \$75,000 = \$75,000 exceeds his \$50,000 basis by \$25,000. Blake's basis is his \$100,000 cash plus his \$75,000 share of the mortgage.

Alex is relieved of the \$150,000 mortgage but takes on a \$75,000 share of it as a partnership liability, a net deemed distribution of \$75,000. That exceeds his \$50,000 basis in the land, so he recognizes \$25,000 of gain and his outside basis is zero. Blake's share of the mortgage, \$75,000, is a deemed cash contribution, so his outside basis is \$100,000 + \$75,000 = \$175,000.

```drawing
id: FIG-TCP-00212
# Alex hands over $150,000 of debt and takes back half
text: A table. Contributed, at basis, Alex: $50,000; Blake: $100,000. Mortgage handed over, Alex: (150,000); Blake: 0. Half of the mortgage, Alex: 75,000; Blake: 75,000. Result, Alex: ($25,000); Blake: $175,000. A basis stops at $0, so Alex's $25,000 below zero is gain.
table | Alex | Blake
- Contributed, at basis | $50,000 | $100,000
- Mortgage handed over | (150,000) | 0
- Half of the mortgage | 75,000 | 75,000
- (total) Result | ($25,000) | $175,000
small A basis stops at $0, so Alex's $25,000 below zero is gain.
```

</MultipleChoice>

#### The Partner's Holding Period {/* #the-partners-holding-period */}

<Picture name="two-kinds" />

A partner who later sells the interest needs its holding period, and that depends on what the partner contributed (§1223(1)). The part of the interest received for capital assets or §1231 property includes the time the partner held that property, because the interest takes its basis from the property. The part received for cash, or for inventory and other ordinary income property, starts a new holding period the day after the contribution.

When a partner contributes both kinds at once, the interest has a **divided holding period**. Each part takes the holding period of what was given for it, and the parts are measured by value: the FMV of the part received for each item over the FMV of the whole interest right after the contribution. If the partner sells the whole interest, any capital gain or loss is split between long-term and short-term in the same proportions. The part of the gain that §751 makes ordinary is figured first and does not depend on the holding period.

> **Example:** On February 1, 2026, Jordan contributes \$30,000 of cash and land he has held as an investment for four years (FMV \$90,000) to Kodiak Partners for an interest worth \$120,000. Three-quarters of his interest (\$90,000 / \$120,000) includes the land's four-year holding period, and one-quarter is new. If Jordan sold the whole interest in August 2026 for a \$20,000 capital gain, \$15,000 would be long-term and \$5,000 short-term.

<MultipleChoice id="MCQ-TCP-00357">

On April 1, 2026, Blake contributes \$20,000 of cash and a lot he has held as an investment since 2019 (adjusted basis \$30,000, FMV \$60,000) to Kodiak Partners for an interest worth \$80,000. Kodiak has no liabilities and no unrealized receivables or inventory. Blake's outside basis does not change before November 1, 2026, when he sells his whole interest to an unrelated buyer for \$90,000. What amount of Blake's gain is long-term capital gain?

- \$0
  > This treats the whole interest as held for only seven months. The part received for the lot includes Blake's holding period in the lot, which began in 2019.
- \$24,000
  > This splits the gain by the bases contributed, \$30,000 of \$50,000. The holding period is divided by value: the lot was \$60,000 of the \$80,000 interest.
- [o] \$30,000
  > Three-quarters of the interest (\$60,000 / \$80,000) includes the lot's holding period, so three-quarters of the \$40,000 gain is long-term.
- \$40,000
  > This lets the lot's holding period cover the whole interest. The quarter received for cash has a holding period that began on April 2, 2026.

Blake's outside basis is the \$20,000 of cash plus his \$30,000 basis in the lot, \$50,000, so his gain is \$90,000 - \$50,000 = \$40,000, all capital because Kodiak has no hot assets. He received \$60,000 / \$80,000 = 3/4 of the interest for the lot, a capital asset held since 2019, and that part includes the lot's holding period. The other 1/4, received for cash, was held for only seven months. The gain is split the same way: \$30,000 long-term and \$10,000 short-term.

```drawing
id: FIG-TCP-00213
# Three-fourths of the interest was paid for with the lot
text: Bars to compare. The interest: $80,000: $60,000 (for the lot, held since 2019) and $20,000 (for cash). The gain: $40,000: $30,000 (long-term) and $10,000 (short-term).
stack max=80000 The interest: $80,000
- green 60000 $60,000 ;; For the lot, held since 2019
- gray 20000 $20,000 ;; For cash
stack max=80000 The gain: $40,000
- green 30000 $30,000 ;; Long-term
- gray 10000 $10,000 ;; Short-term
```

</MultipleChoice>

### Partnership Liabilities and Partner Loans {/* #partnership-liabilities-and-partner-loans */}

<Picture name="partners-share-the-load" />

A partner's outside basis includes a share of the partnership's debts. This is the main reason partners can often deduct more loss than S corporation shareholders. How a debt is shared depends on who bears the risk of repaying it:

| Debt type | Allocated to | Also increases at-risk amount? |
|---|---|---|
| **Recourse** | Partners who bear the **economic risk of loss** (typically general partners) | Yes |
| **Nonrecourse** | All partners, generally by their **profit-sharing ratios** | No |
| **Qualified nonrecourse financing** (real estate) | Like other nonrecourse debt | Yes |

When a partner lends money to the partnership, the partnership has a liability to that partner. If no other partner is personally liable on the loan, the lending partner bears the risk of loss, so it is a recourse liability allocated entirely to that partner and increases only the lender's outside basis. If the general partner is personally liable on it, the general partner bears that risk instead, and the basis goes with it.

> **Example:** Grizzly Partners LP has two partners who share profits equally: Jamie, the general partner, and Sarah, a limited partner. During the year, the partnership borrows \$100,000 from a bank on a recourse loan (Jamie bears the risk), borrows \$200,000 on a nonrecourse mortgage, and borrows \$40,000 from Sarah.
>
> | Liability | Jamie | Sarah |
> |---|---|---|
> | Recourse bank loan | \$100,000 | \$0 |
> | Nonrecourse mortgage (50% each) | \$100,000 | \$100,000 |
> | Loan from Sarah | \$0 | \$40,000 |
> | **Increase in outside basis** | **\$200,000** | **\$140,000** |

```drawing
id: FIG-TCP-00071
# Each loan counts for whoever bears its risk
text: Which partner's outside basis each of Grizzly's three loans raises. The recourse bank loan adds all $100,000 to Jamie, the general partner. The nonrecourse mortgage of $200,000 adds $100,000 to each partner. The loan from Sarah adds all $40,000 to Sarah.
cards h=220
- ![bank] The bank's loan ;; All $100,000 // to Jamie
- ![deed] The mortgage ;; $100,000 to each // of the partners
- ![own-money-on-the-table] Sarah's own loan ;; __All $40,000__ // to Sarah
```

The amount at risk can be smaller than the increase in basis. Sarah's \$100,000 share of the mortgage counts for both only if the mortgage is qualified nonrecourse financing: money borrowed from a bank or another regular lender, or from a government, to hold real property that secures the loan. If Grizzly also bought equipment and owed the seller \$30,000 on a nonrecourse note, Sarah's half would add \$15,000 to her outside basis and nothing to her amount at risk.

Interest that Grizzly pays on Sarah's loan is interest income to her, as it would be for any other lender.

<MultipleChoice id="MCQ-TCP-00358">

Grizzly Partners LP, in which Sarah is a limited partner with a 40% share of profits and losses, takes on a \$100,000 recourse bank loan, for which Jamie, the general partner, alone bears the economic risk of loss; a \$50,000 nonrecourse note to the seller of equipment; and a \$200,000 nonrecourse bank mortgage on its office building, which is qualified nonrecourse financing. By what amounts do these liabilities increase Sarah's outside basis and her amount at risk, respectively?

- \$80,000; \$80,000
  > This leaves the seller note out of basis. Every nonrecourse liability is shared by profit ratios for basis; only the at-risk amount excludes the seller note.
- [o] \$100,000; \$80,000
  > Sarah's basis includes 40% of both nonrecourse liabilities, \$100,000. Only her share of the qualified nonrecourse financing, \$80,000, also increases her amount at risk.
- \$100,000; \$100,000
  > This treats all nonrecourse debt as at risk. Only qualified nonrecourse financing on real estate increases a partner's amount at risk.
- \$140,000; \$80,000
  > This gives Sarah 40% of the recourse loan. A recourse liability goes to the partner who bears the economic risk of loss, here Jamie alone.

The recourse loan is allocated entirely to Jamie, who bears its risk of loss. The two nonrecourse liabilities are shared by profit ratios, so Sarah's outside basis increases by 40% × (\$50,000 + \$200,000) = \$100,000. For the at-risk rules, nonrecourse debt counts only if it is qualified nonrecourse financing, so her amount at risk increases by 40% × \$200,000 = \$80,000.

```drawing
id: FIG-TCP-00214
# The seller's note adds to basis, but not at risk
text: A table. Recourse bank loan: all Jamie's, Sarah's basis: $0; Sarah at risk: $0. Seller's note: 40% of $50,000, Sarah's basis: 20,000; Sarah at risk: 0. Mortgage: 40% of $200,000, Sarah's basis: 80,000; Sarah at risk: 80,000. Total, Sarah's basis: $100,000; Sarah at risk: $80,000.
table Loan | Sarah's basis | Sarah at risk
- Recourse bank loan: all Jamie's | $0 | $0
- Seller's note: 40% of $50,000 | 20,000 | 0
- Mortgage: 40% of $200,000 | 80,000 | 80,000
- (total) Total | $100,000 | $80,000
[phone]
table Loan | Basis | At risk
- Bank loan: Jamie's | $0 | $0
- Seller's note | 20,000 | 0
- Mortgage | 80,000 | 80,000
- (total) Sarah's | $100,000 | $80,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00359">

Sarah, a limited partner, has a 40% share of the profits and losses of Grizzly Partners LP. During 2026, she lends Grizzly \$60,000 at 7% interest on a note on which no other partner is liable. Grizzly also borrows \$50,000 from a bank on a recourse loan, for which Jamie, the general partner, alone bears the economic risk of loss, and \$100,000 on a nonrecourse note. By what amount do these liabilities increase Sarah's outside basis?

- \$40,000
  > This leaves out Sarah's own loan. A loan from a partner is a partnership liability, and it increases the lending partner's outside basis.
- \$64,000
  > This shares Sarah's loan by the profit ratios. She alone bears the risk of loss on her loan, so all \$60,000 of it is allocated to her.
- [o] \$100,000
  > Sarah is allocated all \$60,000 of her own loan, a recourse liability to her, and 40% of the \$100,000 nonrecourse note.
- \$120,000
  > This also gives Sarah 40% of the recourse bank loan. A recourse liability goes to the partner who bears its economic risk of loss, here Jamie.

When a partner lends money to the partnership and no other partner is liable on the loan, the lender bears the risk of loss, so it is a recourse liability allocated entirely to that partner: all \$60,000 goes to Sarah. The bank's recourse loan goes to Jamie, who bears its risk of loss. The nonrecourse note is shared by profit ratios, 40% × \$100,000 = \$40,000 to Sarah. Her outside basis increases by \$60,000 + \$40,000 = \$100,000. The 7% interest Grizzly pays her is income to her and does not change her basis.

</MultipleChoice>

### Reviewing a Basis Schedule {/* #reviewing-a-basis-schedule */}

<Picture name="notes-check" />

The blueprint asks you to review a partner's basis schedule against the K-1 and other source documents. Check the share of liabilities against item K1 and the deemed distributions in box 19, code D; contributions against the partner's records of adjusted basis and liabilities assumed; and the order, with distributions before losses and basis never below zero. [Review Exercise: Basis Schedules](./reviewing-basis-schedules.md) works through a general partner's schedule with errors planted in it.

---

## Partnership and Partner Elections {/* #partnership-and-partner-elections */}

Most elections that affect a partnership's income are made by the **partnership**, not by each partner (§703(b)). A few belong to the partners individually, such as whether to deduct or credit foreign taxes.

### Tax Year {/* #tax-year */}

A partnership cannot simply pick its tax year. Partners report their shares of its income, and their guaranteed payments, in their own tax year in which the partnership's year ends. With a January 31 year, a partnership of calendar-year individuals would put off the tax on 11 months of every year's income, because February through December of 2026 would be part of the year that ends in 2027. To limit that deferral, the partnership must use the first of these that applies:

| Order | Required year |
|---|---|
| 1 | **Majority interest** year: the tax year of partners owning more than 50% of profits and capital |
| 2 | **Principal partners'** year: the tax year of all partners owning 5% or more |
| 3 | **Least aggregate deferral**: the year that produces the least total deferral of income to the partners |

A partnership can use a different year only if it shows a business purpose (such as a natural business year, where at least 25% of gross receipts fall in the last 2 months, in each of the last three 12-month periods) or makes a **§444 election**. A §444 election allows a year with no more than 3 months of deferral, and the partnership must make a required payment that roughly offsets the deferral benefit. The 3 months count back from the required year, so a partnership whose required year ends on September 30 could elect a year that ends on June 30, July 31, or August 31.

```drawing
id: FIG-TCP-00072
# The first year that fits is the partnership's tax year
text: Three steps to a partnership's required tax year, in order. If partners who own more than 50% share a tax year, it uses that year. If not, and all partners who own 5% or more share a tax year, it uses that one. If neither fits, it uses the year with the least total deferral of income.
stairs
- Do owners of more // than 50% share a tax year? | Yes > Use that year
- Do all partners with 5% // or more share a tax year? | Yes > Use that year
- (end) Use the year with // the least deferral
```

For the third test, try the year-end of each partner. Count the months **forward** from the year-end being tested to each partner's own year-end, multiply them by the partner's share of profits, and add up the results. The year with the lowest total wins.

> **Example:** Grizzly Inc. (40%, September 30 year-end), Cub Inc. (20%, March 31), and 40 individuals with 1% each (December 31) are the partners in Bear Partners. No year has more than 50%, and the two principal partners use different years, so neither of the first two tests gives an answer.
>
> | Year-end tested | Grizzly Inc., 40% | Cub Inc., 20% | Individuals, 40% | Total |
> |---|---:|---:|---:|---:|
> | September 30 | 0 months: 0.0 | 6 months: 1.2 | 3 months: 1.2 | **2.4** |
> | December 31 | 9 months: 3.6 | 3 months: 0.6 | 0 months: 0.0 | **4.2** |
> | March 31 | 6 months: 2.4 | 0 months: 0.0 | 9 months: 3.6 | **6.0** |
>
> Bear Partners must use a year that ends on **September 30**.

```drawing
id: FIG-TCP-01176
# A September 30 year makes the partners wait least
text: The total deferral of each year that Bear Partners tests, in months times profit shares: 2.4 for a year that ends on September 30, 4.2 for December 31, and 6.0 for March 31. The lowest, September 30, is the required year.
slide: tcp/7.13/lea/5
columns h=380 max=7
- green September 30 | 2.4
- gray December 31 | 4.2
- gray March 31 | 6.0
small Months of deferral times each partner's share
```

<MultipleChoice id="MCQ-TCP-00360">

Kodiak Partners' partners and their tax years are shown below. Each partner's share of profits equals its share of capital.

| Partner | Share of profits and capital | Tax year ends |
|---|---:|---|
| Polar Inc. | 25% | June 30 |
| Panda Industries | 25% | June 30 |
| Sloth Security Inc. | 4% | September 30 |
| 46 individuals, 1% each | 46% | December 31 |

Kodiak has no business purpose for a different year and makes no election to use a different fiscal year. Which tax year must Kodiak use, and under which test?

- December 31, under the majority interest test
  > The individuals own only 46%, not more than 50%. That most partners by number use the calendar year does not matter; the tests look at interests.
- June 30, under the majority interest test
  > Polar and Panda together own exactly 50%. The majority interest test needs more than 50%, so it does not apply.
- December 31, under the least aggregate deferral test
  > Least aggregate deferral applies only when the first two tests fail. Here the principal partners test sets the year.
- [o] June 30, under the principal partners test
  > No group with the same year owns more than 50%, so the next test applies. The only 5% partners, Polar and Panda, both use June 30.

The tests apply in order. Majority interest: no group of partners with the same tax year owns more than 50% of profits and capital (June 30 partners own 50%, calendar-year partners 46%). Principal partners: the partners owning 5% or more are Polar and Panda, and both use June 30, so Kodiak must use a June 30 year. Least aggregate deferral is never reached.

```drawing
id: FIG-TCP-00216
# Exactly half is not a majority, so the second test decides
text: Questions in order. Do over 50% share a tax year? (June 30 has exactly 50%). If yes: Use that year. Do all partners with 5% or more share one? (Polar and Panda do). If yes: Use June 30. At the end: Use the year with the least deferral.
fork
- Do over 50% share a tax year? ;; June 30 has exactly 50% | Yes > Use that year
- Do all partners with 5% or more share one? ;; Polar and Panda do | Yes > __Use June 30__
- (end) Use the year with the least deferral
```

</MultipleChoice>

### Optional Basis Adjustment (§754) {/* #optional-basis-adjustment-754 */}

<Picture name="offer" />

When a partnership interest changes hands, the buyer's outside basis reflects the price paid, but the partnership's inside basis does not change. Without an adjustment, the buyer can be taxed on gain that the buyer effectively paid for. A **§754 election** fixes this mismatch:

| Event | Code section | Adjustment |
|---|---|---|
| **Transfer of an interest** by sale, exchange, or death | **§743(b)** | Inside basis is adjusted **for the transferee partner only** |
| **Distribution of property** | **§734(b)** | Inside basis of the partnership's **remaining** property is adjusted |

The partnership makes the election, not the buyer, with its own timely filed return for the year of the transfer or distribution. Once made, the election applies to all later transfers and distributions until the IRS consents to revoke it. Even without an election, the adjustment is **mandatory** when the partnership has a **substantial built-in loss** at the time of a transfer or a **substantial basis reduction** on a distribution. The §743(b) calculation appears under Ownership Changes below.

<Picture name="sunken-building" />

A built-in loss is substantial if it meets either of two tests:

1. **The partnership's loss.** Inside basis exceeds the FMV of the partnership's property by more than \$250,000.
2. **The buyer's loss.** The buyer would be allocated a loss of more than \$250,000 if the partnership sold all of its property at FMV right after the transfer. This test can apply to a partnership with no overall built-in loss, when its agreement allocates the loss on particular property to the interest that changed hands.

<MultipleChoice id="MCQ-TCP-00361">

Kodiak Partners has no Section 754 election in effect and no liabilities. Its assets have a total inside basis of \$1,500,000 and a total FMV of \$1,100,000. Pat buys a 25% interest from an existing partner for \$275,000 of cash. What is Pat's basis adjustment to Kodiak's assets?

- (\$400,000)
  > This is the partnership's whole built-in loss. The adjustment reflects only Pat's share: his outside basis less his share of inside basis.
- [o] (\$100,000)
  > Inside basis exceeds FMV by \$400,000, more than \$250,000, so the adjustment is mandatory: \$275,000 - 25% × \$1,500,000.
- \$0
  > This assumes no adjustment without a §754 election. A substantial built-in loss, more than \$250,000 here, makes the adjustment mandatory.
- \$100,000
  > This gets the direction backward. Pat's outside basis is less than his share of inside basis, so the adjustment reduces his basis in the assets.

Without a §754 election, a §743(b) adjustment is still required when the partnership has a substantial built-in loss at the time of the transfer. One test is whether its inside basis exceeds the FMV of its property by more than \$250,000, and Kodiak's does, by \$400,000. Pat's adjustment is his \$275,000 outside basis minus his 25% share of inside basis, \$375,000, or a \$100,000 decrease. The rule keeps Pat from deducting a loss that arose before he bought in.

```drawing
id: FIG-TCP-00217
# A built-in loss over $250,000 forces the adjustment
text: A bar. Kodiak's inside basis: $1,500,000: $1,100,000 (what the assets are worth) and $400,000 (built-in loss). Pat's 25% of the loss is the $100,000 decrease.
stack max=1500000 Kodiak's inside basis: $1,500,000
- gray 1100000 $1,100,000 ;; What the assets are worth
- green 400000 $400,000 ;; Built-in loss
small Pat's 25% of the loss is the $100,000 decrease.
```

</MultipleChoice>

### Other Elections {/* #other-elections */}

| Election | What it does |
|---|---|
| **§704(c) method** | Chooses how to allocate built-in gain or loss on contributed property: the traditional method, traditional with curative allocations, or the remedial method (see [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md)) |
| **Electing out of the centralized audit regime** | A partnership with 100 or fewer partners, counting each shareholder of an S corporation partner as one, all of them eligible types (individuals, C and S corporations, foreign entities that would be C corporations if domestic, and estates of deceased partners), can elect each year on a timely return to be audited partner by partner |

<MultipleChoice id="MCQ-TCP-00362">

Four partnerships want to elect out of the centralized partnership audit regime for 2026, so that any audit adjustments are made partner by partner. Each has gross receipts of more than \$5 million, and each will make the election on its timely filed 2026 return. Which of the following is eligible to elect out?

- [o] Kodiak Partners, with 40 individuals and 2 C corporations
  > Kodiak has 42 partners, no more than 100, and individuals and C corporations are both eligible types of partner.
- Bear Partners, with 120 individual partners
  > Individuals are eligible partners, but a partnership can elect out only if it has 100 or fewer partners.
- Grizzly Partners, with 30 individuals and a trust
  > A trust is not an eligible partner. One ineligible partner keeps the partnership in the centralized regime, however few partners it has.
- Polar Partners, with 20 individuals and another partnership
  > A partnership is not an eligible partner, so a partnership with another partnership among its partners cannot elect out.

A partnership may elect out of the centralized audit regime, one year at a time on a timely filed return, if it has 100 or fewer partners and every partner is an eligible type: an individual, a C corporation (or a foreign entity that would be one if it were domestic), an S corporation, or the estate of a deceased partner. Kodiak's 42 partners are all individuals and C corporations, so it qualifies. Bear has too many partners, and Grizzly and Polar each have a partner of an ineligible type, a trust and a partnership. The size of a partnership's gross receipts does not matter.

</MultipleChoice>

#### Organization and Syndication Costs {/* #organization-and-syndication-costs */}

<Picture name="founding-lunch" />

A new partnership spends money to come into existence and, often, to raise its capital, and §709 treats the two kinds of cost differently. **Organization costs** are the costs of creating the partnership: legal fees for drafting the partnership agreement, accounting fees for setting up its books, and state filing fees. The partnership may deduct up to \$5,000 of them in the year it begins business, reduced dollar for dollar by the amount by which the total exceeds \$50,000, and amortize the rest evenly over 180 months, starting with the month it begins business. It is treated as making this election unless it chooses on a timely return to capitalize the costs instead. **Syndication costs** are the costs of selling interests in the partnership, such as brokers' commissions, registration fees, and the cost of printing an offering memorandum. They are neither deducted nor amortized.

> **Example:** Kodiak Partners begins business on July 1, 2026, after paying \$53,000 of organization costs and \$20,000 of commissions to a broker who sold interests in it.
>
> 1. **Immediate deduction:** \$5,000 - (\$53,000 - \$50,000) = \$2,000
> 2. **Costs left to amortize over 180 months:** \$53,000 - \$2,000 = \$51,000
> 3. **Amortization for July through December:** \$51,000 × 6 ÷ 180 = \$1,700
> 4. **Deduction for 2026:** \$2,000 + \$1,700 = **\$3,700**
>
> Kodiak never deducts the \$20,000 of commissions.

<MultipleChoice id="MCQ-TCP-00363">

Grizzly Partners LP, a calendar-year partnership, begins business on October 1, 2026. Before then, it paid \$30,000 of legal fees for drafting its partnership agreement, \$7,000 of accounting fees for setting up its books, \$4,000 of state filing fees, and \$25,000 of commissions to a broker who sold its limited partnership interests. Grizzly does not elect to capitalize its organization costs. What is Grizzly's total deduction for these costs for 2026?

- \$1,100
  > This treats the commissions as organization costs, which pushes the total to \$66,000 and eliminates the \$5,000 deduction. Commissions for selling interests are syndication costs, never deducted or amortized.
- \$5,000
  > This takes the immediate deduction but leaves out the amortization of the other \$36,000, which starts in October, the month Grizzly begins business.
- [o] \$5,600
  > The \$41,000 of organization costs is under \$50,000, so Grizzly deducts \$5,000 now and amortizes \$36,000 over 180 months, \$600 for October through December.
- \$7,400
  > This amortizes the \$36,000 for a full year. Amortization starts with the month Grizzly begins business, so 2026 has only 3 months of it.

Grizzly's organization costs are the legal, accounting, and filing fees, \$41,000. The broker's commissions are syndication costs, which are never deducted or amortized. Because the organization costs do not exceed \$50,000, the full \$5,000 is deductible in 2026, and the remaining \$36,000 is amortized over 180 months starting in October: \$36,000 × 3 / 180 = \$600. The 2026 deduction is \$5,600.

```drawing
id: FIG-TCP-00219
# Drafting costs are written off, and selling costs never are
text: Bars to compare. Organization costs: $41,000: $5,000 (deducted in 2026) and $36,000 (over 180 months: $600 in 2026). The broker's commissions: $25,000 (never deducted). The 2026 deduction is $5,600 in all.
stack max=41000 Organization costs: $41,000
- green 5000 $5,000 ;; Deducted // in 2026
- gray 36000 $36,000 ;; Over 180 months: $600 in 2026
stack max=41000 The broker's commissions
- (hatch) 25000 $25,000 ;; Never deducted
small The 2026 deduction is $5,600 in all.
```

</MultipleChoice>

---

## Transactions Between a Partner and the Partnership {/* #transactions-between-a-partner-and-the-partnership */}

### Services Performed by a Partner {/* #services-performed-by-a-partner */}

A partner who works for the partnership can be paid in two ways, and the difference is the capacity in which the partner acts:

| Capacity | Payment | Treatment |
|---|---|---|
| **As a partner** | **Guaranteed payment** (§707(c)), fixed without regard to partnership income | Ordinary income to the partner, included in the partner's year in which the partnership's year ends; deductible by the partnership unless it must be capitalized; subject to self-employment tax |
| **Not as a partner** (as an outsider would) | **§707(a) payment** | Treated exactly like a payment to a nonpartner: the partner reports it under the partner's own method, and the partnership deducts or capitalizes it under the normal rules |

> **Example:** Dana, a partner in Kodiak Partners, is a lawyer. If the partnership agreement pays her \$80,000 a year for managing the partnership's legal affairs, that is a guaranteed payment: ordinary income to Dana, deductible by Kodiak, and subject to self-employment tax. If she instead handles a separate lawsuit for Kodiak under an engagement letter, on the same terms she offers her other clients, the fee is a §707(a) payment. Dana reports it with the rest of her law practice's income (where self-employment tax applies, as it would for any client), and Kodiak deducts it when its accounting method allows.

<Picture name="paid-first-then-split" />

Because the partnership deducts a guaranteed payment, the partners' distributive shares are figured after it, and the payment can turn a profit into a loss that every partner shares. Suppose Dana is a 30% partner, her guaranteed payment is \$80,000, and Kodiak earns \$60,000 before deducting it. Kodiak has a \$20,000 ordinary loss, of which Dana's share is \$6,000, so her net ordinary income from Kodiak is \$80,000 - \$6,000 = **\$74,000**. The other partners deduct the remaining \$14,000 of the loss.

A partner can also be paid for services with the partnership interest itself. Services are not property, so §721 does not apply. What the partner would receive if the partnership sold everything at FMV and liquidated on that day tells the two kinds of interest apart. A **capital interest** (a share of existing partnership capital) received for services is ordinary income to the partner equal to its FMV, and the same amount is the partner's starting outside basis. The partnership deducts that amount, or capitalizes it if the services produced a long-lived asset. A **profits interest** (a share only of future profits and appreciation) is generally not taxed when it is received.

> **Example:** Polar Partners owns a lodge worth \$600,000 and owes nothing. Maya, an architect, receives a 25% interest in its capital and profits for designing new rooms, and Leo receives a 25% interest in its future profits and appreciation for managing it.
>
> - **Maya:** a sale of the lodge today would bring her 25% × \$600,000 = \$150,000, so she has **\$150,000** of ordinary income and an outside basis of \$150,000. Polar adds the \$150,000 to the cost of the rooms.
> - **Leo:** a sale today would bring him nothing, so he generally has **no income**, and his outside basis is \$0. If the lodge is later sold for \$800,000, his 25% share of the \$200,000 of new value, \$50,000, is taxed to him then.

```drawing
id: FIG-TCP-01177
# Maya has a share of the lodge today, and Leo does not
text: Two bars. If the lodge is sold today for its $600,000 value, Maya's 25% capital interest brings her $150,000, and Leo's profits interest brings him nothing. Of a later price of $800,000, only the $200,000 of new value counts for Leo, and his 25% of it is $50,000.
stack max=800000 Sold today: $600,000
- green 150000 $150,000 ;; Maya's 25%
- gray 450000 $450,000 ;; The other partners
stack max=800000 Sold later: $800,000
- gray 600000 $600,000 ;; There before Leo came
- green 200000 $200,000 ;; New value: __25% is Leo's__
```

If a partner could still lose a capital interest, such as by leaving within three years, the income waits until the interest vests and is measured by its value on that day, unless the partner makes a §83(b) election within 30 days to be taxed on receipt. The IRS's promise not to tax a profits interest on receipt has three exceptions: an interest in a substantially certain and predictable stream of income, such as rent under a long lease to a safe tenant; an interest that the partner sells within two years; and a limited partnership interest in a publicly traded partnership. [Formation and Liquidation](../entity-tax-planning/formation-and-liquidation.md) compares this with equity for services in a corporation.

**Disguised payments.** If a partner performs services or transfers property and receives a related allocation and distribution that is really a payment for them, §707(a)(2) recharacterizes the arrangement as a payment to a nonpartner. For services performed and property transferred after July 4, 2025, OBBBA made this rule apply "except as provided by the Secretary", so it no longer waits on regulations. Disguised sales of property are covered under Distributions below.

<MultipleChoice id="MCQ-TCP-00364">

Dana is a 40% partner in Kodiak Partners. The partnership agreement pays her a guaranteed payment of \$50,000 a year for managing the business, without regard to Kodiak's income. For 2026, Kodiak's ordinary income before deducting the guaranteed payment is \$35,000, and it distributes \$10,000 of cash to each partner. Dana's outside basis is large enough to absorb any loss. What net amount of ordinary income from Kodiak should Dana report for 2026?

- (\$6,000)
  > This is Dana's share of Kodiak's loss alone. The guaranteed payment is ordinary income to her, in addition to her distributive share.
- \$14,000
  > This is 40% of the income before the guaranteed payment, as if the payment were a distribution of Dana's share. Kodiak deducts the payment, and Dana reports it as income on its own.
- \$35,000
  > This charges the whole \$15,000 loss to Dana, as if the deduction for her payment were hers alone. The loss is shared by all partners in their loss ratio, so Dana bears 40% of it.
- [o] \$44,000
  > Dana reports the \$50,000 guaranteed payment and her 40% share of Kodiak's \$15,000 ordinary loss, a net of \$44,000.

Kodiak deducts the \$50,000 guaranteed payment, which turns its \$35,000 of income into a \$15,000 ordinary loss. Dana's 40% share of the loss is \$6,000, and the guaranteed payment is ordinary income to her (and self-employment income), so her net ordinary income from Kodiak is \$50,000 - \$6,000 = \$44,000. The \$10,000 cash distribution is not income: it reduces her outside basis.

```drawing
id: FIG-TCP-00220
# The payment is Kodiak's deduction and Dana's income
text: A table. Income before the payment, Kodiak: $35,000. Guaranteed payment, Kodiak: (50,000); Dana: $50,000. Dana's 40% of the loss, Dana: (6,000). Ordinary income, Kodiak: ($15,000); Dana: $44,000.
table | Kodiak | Dana
- Income before the payment | $35,000 |
- Guaranteed payment | (50,000) | $50,000
- Dana's 40% of the loss | | (6,000)
- (total) Ordinary income | ($15,000) | $44,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00365">

On July 1, 2026, Pat receives a fully vested 20% interest in the capital and profits of Kodiak Partners, solely for services she performed. On that date, Kodiak has no liabilities, and its assets have a total adjusted basis of \$200,000 and a total FMV of \$500,000. It expects to earn \$150,000 of ordinary income for 2026. What amount of ordinary income must Pat report because she received the interest?

- \$0
  > This treats the interest as a profits interest, or the exchange as a tax-free §721 contribution. Services are not property, and a capital interest received for them is taxed when it is received.
- \$40,000
  > This values Pat's interest at 20% of Kodiak's adjusted basis. The income is the interest's FMV, measured by the value of the assets.
- \$60,000
  > This taxes Pat only on 20% of the assets' \$300,000 of appreciation. A capital interest gives her a share of all of the capital, basis included.
- [o] \$100,000
  > Pat received a share of existing capital for services, so she has ordinary income equal to its FMV, 20% × \$500,000.

A capital interest gives Pat a share of the capital Kodiak already has: if Kodiak liquidated right after she joined, she would receive 20% of its \$500,000 of assets. Received for services, it is compensation, so Pat reports ordinary income of 20% × \$500,000 = \$100,000, and her outside basis starts at that amount. A profits interest, a share only of future profits and appreciation, is generally not taxed when it is received. Kodiak's expected income is allocated to the partners as it is earned and does not change the value Pat received on July 1.

</MultipleChoice>

#### Minimum Guaranteed Amounts {/* #minimum-guaranteed-amounts */}

<Picture name="jar-pour" />

Some agreements promise a partner a share of income but not less than a fixed amount. Only the part of the minimum that the partner's share fails to cover is a guaranteed payment. If the partner's share of income, figured before any guaranteed payment, meets the minimum, the whole amount is a distributive share and there is no guaranteed payment. If it falls short, the shortfall is a guaranteed payment. The partnership deducts it, so the other partners bear it, and the partner still reports the share itself as a distributive share.

> **Example:** Dana's agreement gives her 30% of Kodiak Partners' income, figured before any guaranteed payment, but not less than \$40,000. If Kodiak earns \$200,000, her share is \$60,000, all of it distributive share, and there is no guaranteed payment. If Kodiak earns \$100,000, her share is \$30,000, and the other \$10,000 she is promised is a guaranteed payment. Kodiak deducts the \$10,000, leaving \$90,000 of ordinary income: \$30,000 to Dana and \$60,000 to the other partners. Dana reports \$40,000 in all, and the other partners bear the whole cost of her minimum.

<MultipleChoice id="MCQ-TCP-00366">

Jamie, the general partner of Grizzly Partners LP, is entitled under the partnership agreement to 25% of Grizzly's income, figured before any guaranteed payment, but not less than \$50,000. Sarah, the limited partner, is entitled to the rest. For 2026, Grizzly's ordinary income before any payment to Jamie is \$160,000, and it pays Jamie \$50,000 of cash during the year. What is Sarah's distributive share of Grizzly's 2026 ordinary income?

- \$82,500
  > This treats Jamie's whole \$50,000 minimum as a guaranteed payment and gives Sarah 75% of the \$110,000 left. Only the \$10,000 by which Jamie's 25% share falls short of the minimum is a guaranteed payment.
- [o] \$110,000
  > Jamie's 25% share is \$40,000, so \$10,000 is a guaranteed payment. Of the \$150,000 left after it, Jamie's share is \$40,000 and Sarah's is the rest.
- \$112,500
  > This gives Sarah 75% of the \$150,000 left after the guaranteed payment. Jamie's 25% is figured before the payment, so Sarah bears the whole \$10,000 deduction.
- \$120,000
  > This ignores the guaranteed payment and gives Sarah 75% of \$160,000. Jamie's share falls short of his minimum, and Grizzly deducts the shortfall.

Jamie's 25% share of the \$160,000 is \$40,000, which falls \$10,000 short of his \$50,000 minimum, so \$10,000 is a guaranteed payment. Grizzly deducts it, leaving \$150,000 of ordinary income, of which Jamie's distributive share is \$40,000 and Sarah's the remaining \$110,000. The \$50,000 of cash paid to Jamie does not change the allocation.

```drawing
id: FIG-TCP-00222
# Sarah bears the $10,000 that brings Jamie up to $50,000
text: A bar. Income before any payment: $160,000: $110,000 (Sarah's share), $40,000 (Jamie's 25%) and $10,000 (guaranteed).
stack max=160000 Income before any payment: $160,000
- green 110000 $110,000 ;; Sarah's share
- gray 40000 $40,000 ;; Jamie's 25%
- dark 10000 $10,000 ;; Guaranteed
```

</MultipleChoice>

### Built-In Gain on Contributed Property {/* #built-in-gain-on-contributed-property */}

Contributed property often has a built-in gain or loss: a difference between its FMV and its tax basis at contribution. Three rules keep that built-in amount with the contributing partner:

| Rule | Effect |
|---|---|
| **§704(c)** | Built-in gain or loss is allocated to the **contributing partner** when the partnership sells the property, and depreciation is allocated to account for it |
| **§724** | Contributed unrealized receivables stay ordinary income property, contributed inventory stays ordinary for 5 years, and built-in loss on contributed capital loss property stays capital for 5 years |
| **Depreciation recapture** | Recapture potential carries over to the partnership and is triggered when it sells the property |

The planning side of §704(c), including the 7-year anti-mixing-bowl rules, is in [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md).

<MultipleChoice id="MCQ-TCP-00367">

Alex, a real estate dealer, and Blake form Kodiak Partners as equal partners. Alex contributes lots he held for sale to customers (basis \$40,000, FMV \$100,000), and Blake contributes \$100,000 of cash. Kodiak holds the lots as an investment and, three years later, sells them to an unrelated buyer for \$120,000. Kodiak uses the traditional method for contributed property. What amount of gain is allocated to Alex, and what is its character?

- \$40,000 of ordinary income
  > This splits the whole \$80,000 gain equally. Under §704(c), the \$60,000 built-in gain at contribution goes to Alex first; only the later \$20,000 is shared.
- \$70,000 of capital gain
  > This uses Kodiak's investment purpose for character. The lots were inventory in Alex's hands, so gain on a sale within 5 years of the contribution is ordinary under §724.
- [o] \$70,000 of ordinary income
  > Alex is allocated the \$60,000 built-in gain plus half of the \$20,000 of later appreciation, and §724 keeps the gain ordinary because the sale is within 5 years.
- \$80,000 of ordinary income
  > This gives Alex the entire gain. Only the built-in gain at contribution must go to him; the \$20,000 of appreciation while Kodiak held the lots is shared equally.

Kodiak's gain is \$120,000 - \$40,000 = \$80,000. Section 704(c) allocates the \$60,000 of built-in gain at contribution (\$100,000 - \$40,000) to Alex, and the remaining \$20,000 is split equally, so Alex is allocated \$70,000 and Blake \$10,000. Because the lots were inventory in Alex's hands and Kodiak sold them within 5 years of the contribution, §724 makes all of the gain ordinary income, Blake's share included.

```drawing
id: FIG-TCP-00223
# The gain from before the partnership stays with Alex
text: A bar. Kodiak's gain on the lots: $80,000: $60,000 (built in before: all Alex's), $10,000 (Alex) and $10,000 (Blake). Alex held the lots for sale, and 5 years have not passed: all ordinary income.
stack max=80000 Kodiak's gain on the lots: $80,000
- green 60000 $60,000 ;; Built in before: all Alex's
- green 10000 $10,000 ;; Alex
- gray 10000 $10,000 ;; Blake
small Alex held the lots for sale, and 5 years have not passed: all ordinary income.
```

</MultipleChoice>

### Nonliquidating Distributions {/* #nonliquidating-distributions */}

A distribution that does not end the partner's interest is almost always tax-free, because the partner simply reduces outside basis.

| Distribution | Partner's gain or loss | Partner's basis in property received |
|---|---|---|
| **Cash** (including marketable securities and any decrease in the partner's share of liabilities) | Gain only if cash exceeds outside basis; never a loss | Not applicable |
| **Property** | None | **Lesser of** the partnership's inside basis or the partner's outside basis remaining after any cash |

The partnership recognizes no gain or loss. If the partner's remaining outside basis is too small to cover several distributed properties, it is assigned first to unrealized receivables and inventory, then to other property.

> **Example:** Sarah's outside basis in Grizzly Partners LP is \$50,000. The partnership distributes \$20,000 cash and equipment with an inside basis of \$40,000 (FMV \$55,000). The cash reduces her basis to \$30,000. Her basis in the equipment is the lesser of \$40,000 or \$30,000, so it is **\$30,000**, and her outside basis falls to **zero**. She recognizes no gain.

```drawing
id: FIG-TCP-00073
# Cash uses up basis first, and the equipment takes the rest
text: Sarah's $50,000 of outside basis and the equipment, on one scale. The $20,000 of cash uses basis first, which leaves $30,000 for the equipment. Grizzly's own basis in the equipment is $40,000, so $30,000 of it carries over to Sarah and $10,000 is lost.
stack max=50000 Sarah's outside basis: $50,000
- gray 20000 $20,000 ;; Cash
- green 30000 $30,000 ;; Left for the equipment
stack max=50000 Grizzly's basis in the equipment: $40,000
- green 30000 $30,000 ;; Carries over to Sarah
- (hatch) 10000 $10,000 ;; Lost
```

A larger outside basis would not have given Sarah more. If hers had been \$75,000, the cash would have left \$55,000, the equipment would have taken Grizzly's \$40,000 basis, and the other \$15,000 would have stayed in her interest.

Many partners take cash out every month. Draws against a partner's share of the year's income are tested on the **last day of the partnership's year**, after that year's income has gone into outside basis.

> **Example:** Blake starts 2026 with an outside basis of \$12,000 in Kodiak Partners, draws \$5,000 a month against his share of its income, and has a \$70,000 share of that income for the year. By the end of March he has drawn \$15,000, more than the basis he started with, but he has no gain. At the end of the year his basis is \$12,000 + \$70,000 = \$82,000, and the \$60,000 of draws brings it down to **\$22,000**.

<MultipleChoice id="MCQ-TCP-00368">

Sarah's outside basis in Grizzly Partners LP is \$40,000. In a nonliquidating distribution, Grizzly distributes \$25,000 of cash and land (inside basis \$30,000, FMV \$50,000) to her. On the same day, it pays off a \$50,000 nonrecourse bank loan, which reduces Sarah's share of its liabilities by \$20,000. Grizzly has no income or loss for the year. What gain does Sarah recognize, and what is her basis in the land, respectively?

- \$0; \$0
  > This assigns the land the right basis but treats the excess cash as tax-free. Cash, including a decrease in liabilities, in excess of outside basis is gain.
- \$0; \$15,000
  > This leaves out the \$20,000 decrease in Sarah's share of liabilities, which is treated as a cash distribution.
- [o] \$5,000; \$0
  > The \$25,000 of cash and \$20,000 deemed cash distribution exceed her \$40,000 basis by \$5,000, which is gain, and no basis remains for the land.
- \$5,000; \$30,000
  > This carries over Grizzly's inside basis in the land. A partner's basis in distributed property cannot exceed her outside basis remaining after cash, here zero.

The decrease in Sarah's share of Grizzly's liabilities is treated as a distribution of \$20,000 of cash, so she receives \$45,000 of cash in all against a \$40,000 basis. The \$5,000 excess is gain. Cash comes out of basis before property, so her outside basis is zero when the land is distributed, and the land takes the lesser of Grizzly's \$30,000 basis or her remaining \$0. Her basis in the land is \$0.

```drawing
id: FIG-TCP-00224
# Debt relief is cash too, and it goes past the basis
text: A running total: Outside basis, $40,000; cash, minus $25,000; debt relief, minus $20,000; below zero: the gain, $5,000. No basis is left for the land, so its basis is $0.
bridge h=360 $
- (start) Outside // basis | 40000
- Cash | -25000
- Debt // relief | -20000
- (total) Below zero: // the gain | -5000
small No basis is left for the land, so its basis is $0.
[phone]
table | Amount
- Outside basis | $40,000
- Cash | (25,000)
- Debt relief | (20,000)
- (total) Below zero: the gain | ($5,000)
small No basis is left for the land, so its basis is $0.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00369">

Sarah's outside basis in Grizzly Partners LP is \$60,000, and her share of its profits is 25%. In a distribution that does not end her interest, Grizzly distributes to her land held for investment with an inside basis of \$30,000 and an FMV of \$50,000. Grizzly has no liabilities, and it distributes no cash. What are Sarah's basis in the land and her outside basis after the distribution, respectively?

- \$30,000; \$10,000
  > This gives the land Grizzly's basis but reduces Sarah's outside basis by the land's FMV. Outside basis falls by the basis she takes in the land.
- [o] \$30,000; \$30,000
  > The land takes the lesser of Grizzly's \$30,000 basis or Sarah's \$60,000 outside basis, and her outside basis falls by that \$30,000.
- \$50,000; \$10,000
  > This gives the land its FMV, the basis a shareholder takes in property a corporation distributes. A partner takes the partnership's basis, limited to outside basis.
- \$60,000; \$0
  > This assigns all of Sarah's outside basis to the land, which happens only in a liquidating distribution. In a nonliquidating distribution she keeps the basis the land does not take.

With no cash in the distribution, Sarah recognizes no gain. Her basis in the land is the lesser of Grizzly's \$30,000 inside basis or her \$60,000 outside basis, so it is \$30,000, and her outside basis falls by that amount to \$60,000 - \$30,000 = \$30,000. The land's \$20,000 of appreciation stays in its basis, to be taxed when Sarah sells it, and Grizzly recognizes no gain on the distribution.

</MultipleChoice>

#### The Partnership's Basis After a Distribution (§734(b)) {/* #the-partnerships-basis-after-a-distribution-734b */}

<Picture name="bridge" />

A distribution can open a gap between inside and outside basis. When a partner recognizes gain because cash exceeds outside basis, or takes property at less than the partnership's basis in it, the partnership's remaining assets keep their old bases, and the same amount could be taxed again later. With a §754 election in effect, §734(b) closes the gap by **increasing** the basis of the partnership's remaining property by:

1. the gain the distributee partner recognizes, and
2. the excess of the partnership's basis in the distributed property over the partner's basis in it.

The opposite amounts, which arise only in a liquidating distribution, **decrease** the basis of the remaining property: a loss the partner recognizes and the excess of the partner's basis in distributed property over the partnership's. The adjustment belongs to the partnership, so unlike a §743(b) adjustment it benefits every remaining partner. Under §755, an adjustment for recognized gain or loss goes to capital gain property, and one for a basis difference goes to remaining property of the same kind as the property distributed. Without an election, no adjustment is made unless the decreases would exceed \$250,000, a substantial basis reduction.

> **Example:** In the example above, Sarah took Grizzly's equipment at a \$30,000 basis, although Grizzly's basis in it was \$40,000. With a §754 election in effect, Grizzly increases the basis of its remaining property by \$10,000.

<MultipleChoice id="MCQ-TCP-00370">

Sam's outside basis in Kodiak Partners is \$30,000, and his share of its profits is 30%. Kodiak has a Section 754 election in effect and no liabilities. In a distribution that does not end Sam's interest, Kodiak distributes to him \$35,000 of cash and land with an inside basis of \$20,000 and an FMV of \$25,000. By what amount does Kodiak increase the basis of its remaining property?

- \$0
  > This makes no adjustment, the result when a partnership has no §754 election and no substantial basis reduction. Kodiak's election is in effect.
- \$5,000
  > This counts only Sam's recognized gain. The \$20,000 of the land's basis that Sam could not take also increases the basis of Kodiak's remaining property.
- \$20,000
  > This counts only the land's lost basis. The \$5,000 of gain Sam recognizes on the excess cash is added too.
- [o] \$25,000
  > Kodiak adds Sam's \$5,000 gain and the \$20,000 by which its basis in the land exceeds the \$0 basis Sam takes in it.

The \$35,000 of cash exceeds Sam's \$30,000 outside basis, so he recognizes \$5,000 of gain, his outside basis falls to zero, and he takes the land at a \$0 basis. Under §734(b), Kodiak increases the basis of its remaining property by Sam's \$5,000 gain plus the \$20,000 by which its basis in the land exceeded Sam's: \$25,000. The land's FMV does not enter the computation.

```drawing
id: FIG-TCP-00226
# Two amounts raise the basis of what Kodiak keeps
text: A table. Cash above the $30,000 basis, Sam: $5,000 gain; Kodiak's increase: $5,000. Land with a $20,000 basis, Sam: $0 basis; Kodiak's increase: 20,000. Total, Kodiak's increase: $25,000.
table | Sam | Kodiak's increase
- Cash above the $30,000 basis | $5,000 gain | $5,000
- Land with a $20,000 basis | $0 basis | 20,000
- (total) Total | | $25,000
[phone]
table | Sam | Kodiak
- Extra cash | $5,000 gain | $5,000
- Land | $0 basis | 20,000
- (total) Increase | | $25,000
```

</MultipleChoice>

### Liquidating Distributions {/* #liquidating-distributions */}

A liquidating distribution ends the partner's entire interest, so the partner's whole outside basis must go somewhere.

| Rule | Treatment |
|---|---|
| **Gain** | Only if cash received exceeds outside basis |
| **Loss** | Only if the partner receives **nothing but** cash, unrealized receivables, and inventory, and their total basis is less than outside basis |
| **Basis in property received** | Outside basis is reduced by cash, then assigned to unrealized receivables and inventory (up to the partnership's basis), and any remainder goes to other property, even if that exceeds the partnership's basis |

> **Example:** Alex's outside basis in Kodiak Partners is \$100,000. In liquidation of his interest, he receives \$30,000 cash and land with an inside basis of \$60,000 (FMV \$90,000). The cash leaves \$70,000 of basis, all of which goes to the land, so Alex's basis in the land is **\$70,000** and he recognizes no gain or loss. If Alex had instead received \$30,000 cash and inventory with an inside basis of \$40,000, he could not step the inventory up. He would take a \$40,000 basis in the inventory and recognize a **\$30,000 capital loss** (\$100,000 - \$30,000 - \$40,000).

```drawing
id: FIG-TCP-00074
# Land can take all the basis left, but inventory cannot
text: Where Alex's $100,000 of outside basis goes when his interest is liquidated. With $30,000 of cash and land, the land takes the other $70,000, and there is no gain or loss. With $30,000 of cash and inventory, the inventory takes only its old basis of $40,000, and the last $30,000 is a capital loss.
stack max=100000 He receives cash and land
- gray 30000 $30,000 ;; Cash
- green 70000 $70,000 ;; Basis of the land
stack max=100000 He receives cash and inventory
- gray 30000 $30,000 ;; Cash
- green 40000 $40,000 ;; Basis of the inventory
- (hatch) 30000 $30,000 ;; __Capital loss__
```

One item of any other property is enough to take away the loss. If Alex had received a used desk worth \$300 along with the cash and the inventory, the last \$30,000 of his basis would have gone to the desk. He would have had no loss until he sold it.

A partner who leaves is also relieved of a share of the partnership's debts, and that relief counts as cash.

> **Example:** Dana's outside basis in Kodiak Partners is \$65,000, which includes her \$20,000 share of its bank loan. Kodiak pays her \$54,000 of cash for her whole interest and keeps the loan. She is treated as receiving \$54,000 + \$20,000 = \$74,000 of cash, so she has a **\$9,000** gain.

<MultipleChoice id="MCQ-TCP-00371">

Alex's outside basis in Grizzly Partners LP is \$90,000, and Grizzly has no liabilities. In complete liquidation of Alex's interest, Grizzly distributes to him \$20,000 of cash, inventory (Grizzly's basis \$30,000, FMV \$32,000), and land held for investment (Grizzly's basis \$25,000, FMV \$50,000). What is Alex's basis in the land?

- [o] \$40,000
  > The cash reduces Alex's \$90,000 basis to \$70,000, the inventory takes Grizzly's \$30,000 basis, and the remaining \$40,000 goes to the land.
- \$50,000
  > This is the land's FMV, the basis a shareholder takes in property received in a corporate liquidation. A partner's remaining outside basis carries over to the property instead.
- \$60,000
  > This skips the cash. Cash comes out of outside basis first, before any basis is assigned to property.
- \$70,000
  > This gives all of the basis left after the cash to the land. Inventory takes Grizzly's basis in it first, and only the rest goes to other property.

In a liquidating distribution, Alex's whole outside basis must be assigned. Cash reduces it first, from \$90,000 to \$70,000. Inventory then takes Grizzly's \$30,000 basis (never more), and the remaining \$40,000 becomes the basis of the land, even though that exceeds Grizzly's \$25,000 basis. Alex recognizes no gain, because the cash is less than his basis, and no loss, because he received property other than cash, unrealized receivables, and inventory.

```drawing
id: FIG-TCP-00227
# The land takes whatever basis is left
text: A running total: Alex's basis, $90,000; cash, minus $20,000; inventory, minus $30,000; the land, $40,000. Inventory never takes more than Grizzly's basis in it.
bridge h=360 $
- (start) Alex's // basis | 90000
- Cash | -20000
- Inventory | -30000
- (total) The land | 40000
small Inventory never takes more than Grizzly's basis in it.
[phone]
table | Amount
- Alex's basis | $90,000
- Cash | (20,000)
- Inventory | (30,000)
- (total) The land | $40,000
small Inventory never takes more than Grizzly's basis in it.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00372">

Alex has been a partner in Kodiak Partners for six years, and his outside basis is \$80,000. Kodiak has no liabilities. In complete liquidation of Alex's interest, Kodiak distributes to him \$20,000 of cash and inventory with an inside basis of \$35,000 and an FMV of \$45,000. What loss does Alex recognize, and what is his basis in the inventory, respectively?

- \$0; \$60,000
  > This assigns all of the basis left after the cash to the inventory, as it would be assigned to other property. Inventory never takes more than the partnership's basis in it, so the excess is a loss.
- \$15,000; \$45,000
  > This gives the inventory its FMV. A partner's basis in distributed inventory is limited to the partnership's \$35,000 basis.
- [o] \$25,000; \$35,000
  > Alex received only cash and inventory, so the \$25,000 of outside basis that neither of them absorbs is recognized as a capital loss.
- \$45,000; \$35,000
  > This skips the cash. The \$20,000 of cash reduces outside basis first, before any basis is assigned to the inventory.

The cash reduces Alex's \$80,000 outside basis to \$60,000. The inventory takes Kodiak's \$35,000 basis and can take no more. Because Alex received nothing but cash and inventory, the \$25,000 of basis left over has no other property to go to and is recognized as a loss: \$80,000 - \$20,000 - \$35,000 = \$25,000. The loss is treated as a loss on the sale of his partnership interest, so it is a capital loss. Had Kodiak also distributed land, the \$25,000 would have become part of the land's basis, and Alex would have recognized no loss.

```drawing
id: FIG-TCP-00228
# With no land to take the rest, Alex has a loss
text: A bar. Alex's outside basis: $80,000: $20,000 (cash), $35,000 (inventory, at the old basis) and $25,000 (capital loss).
stack max=80000 Alex's outside basis: $80,000
- gray 20000 $20,000 ;; Cash
- gray 35000 $35,000 ;; Inventory, at the old basis
- (hatch) 25000 $25,000 ;; __Capital loss__
```

</MultipleChoice>

#### Allocating Basis Among Several Properties {/* #allocating-basis-among-several-properties */}

<Picture name="basis-poured-into-plots" />

When a partner receives several properties other than cash, unrealized receivables, and inventory, the basis left for them may differ from the partnership's total basis in them. Section 732(c) spreads the difference. Each property first takes the partnership's basis in it, and then:

| Basis available is | First | Then |
|---|---|---|
| **Less** than the partnership's total basis (a decrease) | Reduce properties with unrealized depreciation (basis above FMV), in proportion to it, but not below FMV | Spread any rest of the decrease in proportion to the bases as just reduced |
| **More** than the partnership's total basis (an increase, only in a liquidation) | Increase properties with unrealized appreciation (FMV above basis), in proportion to it, but not above FMV | Spread any rest of the increase in proportion to the properties' FMVs |

A decrease can happen in either kind of distribution, whenever the outside basis left after cash and inventory is too small. An increase happens only in a liquidating distribution, where the partner's whole basis must be used.

> **Example:** In liquidation of his interest, Alex receives two parcels of land: Parcel A (Kodiak's basis \$50,000, FMV \$40,000) and Parcel B (basis \$40,000, FMV \$70,000). His outside basis is \$70,000, \$20,000 less than Kodiak's \$90,000 total. The first \$10,000 of the decrease goes to Parcel A, the only parcel with unrealized depreciation, bringing it to \$40,000. The other \$10,000 is split by the reduced bases, \$40,000 each, so each parcel ends at **\$35,000**.

An increase works the other way, and its second step goes by value instead of basis.

> **Example:** In liquidation of her interest, Dana receives Parcel C (Kodiak's basis \$10,000, FMV \$25,000) and Parcel D (basis \$30,000, FMV \$25,000). Her outside basis is \$70,000, \$30,000 more than Kodiak's \$40,000 total.
>
> | Step | Parcel C | Parcel D |
> |---|---:|---:|
> | Kodiak's basis | \$10,000 | \$30,000 |
> | First: unrealized appreciation | 15,000 | 0 |
> | Then: the other \$15,000, by FMV | 7,500 | 7,500 |
> | **Dana's basis** | **\$32,500** | **\$37,500** |
>
> Both parcels end above their value. Her \$20,000 loss is not gone, but she has it only when she sells them.

<MultipleChoice id="MCQ-TCP-00373">

Sarah's outside basis in Grizzly Partners LP is \$60,000, and Grizzly has no liabilities. In a distribution that does not end her interest, Grizzly distributes to her two parcels of land held for investment and no cash: Parcel 1, with an inside basis of \$60,000 and an FMV of \$40,000, and Parcel 2, with an inside basis of \$40,000 and an FMV of \$60,000. What is Sarah's basis in Parcel 2?

- \$24,000
  > This splits Sarah's \$60,000 basis in proportion to Grizzly's bases, 40% to Parcel 2. The decrease goes first to Parcel 1's unrealized depreciation.
- [o] \$30,000
  > The first \$20,000 of the \$40,000 decrease brings Parcel 1 down to its FMV, and the other \$20,000 is split equally between the two \$40,000 bases.
- \$36,000
  > This splits Sarah's \$60,000 basis in proportion to the parcels' FMVs. FMV is used only to spread an increase, in a liquidation, after unrealized appreciation.
- \$40,000
  > This carries over Grizzly's basis. The two parcels together cannot take more than Sarah's \$60,000 outside basis, so their bases must be reduced.

The parcels take Grizzly's bases first, \$100,000 in all, but Sarah has only \$60,000 of outside basis, so they must be reduced by \$40,000. The first \$20,000 goes to Parcel 1, the only parcel with unrealized depreciation (\$60,000 - \$40,000), leaving it at \$40,000. The remaining \$20,000 is spread by the parcels' bases as reduced, \$40,000 each, so each parcel ends at \$30,000, and Sarah's outside basis falls to zero.

```drawing
id: FIG-TCP-00229
# The parcel that fell in value is cut first
text: A table. Grizzly's basis, Parcel 1: $60,000; Parcel 2: $40,000. First: loss in value, Parcel 1: (20,000); Parcel 2: 0. Then: the rest, by basis, Parcel 1: (10,000); Parcel 2: (10,000). Sarah's basis, Parcel 1: $30,000; Parcel 2: $30,000.
table | Parcel 1 | Parcel 2
- Grizzly's basis | $60,000 | $40,000
- First: loss in value | (20,000) | 0
- Then: the rest, by basis | (10,000) | (10,000)
- (total) Sarah's basis | $30,000 | $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00374">

Alex's outside basis in Kodiak Partners is \$75,000, and Kodiak has no liabilities. In complete liquidation of his interest, Kodiak distributes to him \$15,000 of cash and two parcels of land held for investment: Parcel X, with an inside basis of \$10,000 and an FMV of \$30,000, and Parcel Y, with an inside basis of \$30,000 and an FMV of \$50,000. What is Alex's basis in Parcel Y?

- \$30,000
  > This gives Parcel Y Kodiak's basis and leaves \$20,000 of Alex's basis unassigned. In a liquidation that includes property other than cash, receivables, and inventory, the parcels take all of his remaining basis.
- \$37,500
  > This splits the \$60,000 left after the cash in proportion to the parcels' FMVs. The increase goes first to unrealized appreciation, and FMV is used only for any rest.
- [o] \$40,000
  > Each parcel has \$20,000 of unrealized appreciation, so the \$20,000 increase is split equally, \$10,000 to each, bringing Parcel Y to \$40,000.
- \$45,000
  > This splits the \$60,000 left after the cash in proportion to Kodiak's bases, 3 to 1. An increase goes to unrealized appreciation, not by basis.

The cash reduces Alex's outside basis to \$60,000, which must all go to the two parcels in a liquidation. They start with Kodiak's bases, \$40,000 in all, so they need a \$20,000 increase. The increase goes first to the parcels with unrealized appreciation, in proportion to it: Parcel X and Parcel Y each have \$20,000, so each gets \$10,000. Parcel X ends at \$20,000 and Parcel Y at \$40,000, and Alex recognizes no gain or loss.

</MultipleChoice>

#### Character of Distributed Property (§735) {/* #character-of-distributed-property-735 */}

<Picture name="packages" />

A distribution does not turn ordinary income into capital gain. Under §735, a partner who sells distributed **unrealized receivables** always has ordinary income or loss, and a partner who sells distributed **inventory** within **5 years** of the distribution has ordinary income or loss, even if the partner holds it as an investment. After 5 years, the inventory's character depends on how the partner holds it. For other distributed property, the partner's holding period includes the partnership's, so property the partnership held long-term is long-term in the partner's hands from the day it is received.

> **Example:** In a liquidating distribution, Alex receives inventory with a basis of \$40,000. Two years later he sells it to another investor for \$55,000. The \$15,000 gain is ordinary income because the sale came within 5 years of the distribution, although Alex is not a dealer.

<MultipleChoice id="MCQ-TCP-00375">

In 2026, in a distribution that does not end his interest, Kodiak Partners distributes to Jordan inventory (Kodiak's basis \$12,000, FMV \$20,000) and land it had held as an investment for six years (Kodiak's basis \$40,000, FMV \$70,000). Jordan's outside basis before the distribution is \$100,000. In 2028, Jordan, who holds both as investments, sells the inventory for \$22,000 and the land for \$75,000. What amount of ordinary income does Jordan report on the two sales?

- \$0
  > This uses Jordan's investment purpose for both. Inventory sold within 5 years of the distribution produces ordinary income however the partner holds it.
- \$2,000
  > This gives the inventory its \$20,000 FMV as its basis. In a nonliquidating distribution, Jordan takes Kodiak's \$12,000 basis.
- \$8,000
  > This treats only the gain built in at the distribution as ordinary. All of the gain on inventory sold within 5 years is ordinary, including the later \$2,000.
- [o] \$10,000
  > Jordan's whole \$10,000 gain on the inventory is ordinary because he sold it within 5 years. The land gain is long-term capital gain.

Jordan's outside basis is large enough, so he takes Kodiak's bases: \$12,000 for the inventory and \$40,000 for the land. Because he sells the inventory within 5 years of the distribution, his \$22,000 - \$12,000 = \$10,000 gain is ordinary income, even though he holds it as an investment. His \$35,000 gain on the land is long-term capital gain, because his holding period includes Kodiak's six years.

```drawing
id: FIG-TCP-00231
# For 5 years, the inventory still brings ordinary income
text: A timeline. 2026: Jordan gets it. 2028: Sold at a $10,000 gain. 2031: 5 years are up. A period: Ordinary income, even for an investor. The land's $35,000 gain is long-term capital gain.
timeline 0..6
- 0 w=420 2026 ;; Jordan gets it
- 2 w=420 __2028__ ;; Sold at a $10,000 gain
- 5 w=420 2031 ;; 5 years are up
- span green 0..5 Ordinary income, even for an investor
small The land's $35,000 gain is long-term capital gain.
```

</MultipleChoice>

### Disguised Sales (§707(a)(2)(B)) {/* #disguised-sales-707a2b */}

A partner might try to sell property to the partnership tax-free by "contributing" it and then taking cash out. If a contribution and a related distribution occur within **2 years**, they are **presumed** to be a sale unless the facts clearly show otherwise; after 2 years, the presumption reverses. Inside 2 years, a partner can point to facts such as a payout of normal operating profits that every partner received. After 2 years, the IRS can point to papers that promised the cash from the start.

When the cash is less than the property's value, only part of the property is sold. That part is the cash divided by the FMV, and the partner's basis is split the same way. The rest is a contribution under §721.

> **Example:** Owen transfers land (FMV \$400,000, adjusted basis \$160,000) to Polar Partners on March 1, 2026, and receives \$100,000 of cash on May 1, 2027, 14 months later. The cash paid for 25% of the land.
>
> | | Sold (25%) | Contributed (75%) |
> |---|---:|---:|
> | Value | \$100,000 | \$300,000 |
> | Basis | (\$40,000) | \$120,000 |
> | **Gain recognized** | **\$60,000** | **\$0** |
>
> Owen's outside basis is the \$120,000 from the contributed part, and Polar's basis in the land is its \$100,000 cost plus the \$120,000 carryover, or \$220,000. Had the same cash come after 30 months, with nothing to show that it was arranged in advance, it would have been an ordinary distribution: no gain, and an outside basis of \$160,000 - \$100,000 = \$60,000.

[Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md#disguised-sales-707a2b) has another example and the signs of a disguised sale.

<MultipleChoice id="MCQ-TCP-00376">

On March 1, 2025, Jordan contributes land (adjusted basis \$60,000, FMV \$150,000) to Kodiak Partners for a 30% interest. On November 1, 2026, Kodiak distributes \$90,000 of cash to Jordan alone. Nothing shows that the contribution and the distribution are unrelated. How are the two transfers treated?

- As a contribution and a distribution, because the distribution came more than a year later
  > The presumption is not limited to one year. A contribution and a distribution within 2 years of each other are presumed to be a sale.
- [o] As a sale of part of the land to Kodiak, because the transfers are presumed to be a sale
  > The distribution came 20 months after the contribution, within 2 years, and nothing in the facts rebuts the presumption.
- As a contribution and a distribution, because every contribution to a partnership is tax-free
  > Section 721 covers a true contribution. A contribution followed by a related distribution can be a disguised sale under §707(a)(2)(B).
- As a sale of part of the land, but only if the IRS proves that the transfers are related
  > This reverses the presumption. Only transfers more than 2 years apart are presumed not to be a sale unless the facts clearly show one.

Under §707(a)(2)(B), a contribution of property and a related distribution to the contributing partner can be a disguised sale. Transfers within 2 years of each other are presumed to be a sale unless the facts clearly show otherwise; after 2 years, they are presumed not to be a sale. Jordan received the cash 20 months after contributing the land, and nothing rebuts the presumption, so he is treated as selling part of the land to Kodiak for \$90,000 and contributing the rest. He recognizes gain on the part sold, instead of receiving the cash tax-free as a reduction of his outside basis. His 30% share of Kodiak does not change the result.

```drawing
id: FIG-TCP-00232
# Cash within 2 years makes the contribution look like a sale
text: A timeline. March 1, 2025: Contributes land. November 1, 2026: Gets $90,000. March 1, 2027: 2 years are up. A period: Presumed a sale.
timeline 0..24
- 0 w=420 March 1, 2025 ;; Contributes land
- 20 ^ w=420 __November 1, 2026__ ;; Gets $90,000
- 24 w=420 March 1, 2027 ;; 2 years are up
- span green 0..24 Presumed a sale
```

</MultipleChoice>

---

## Ownership Changes {/* #ownership-changes */}

### Allocating the Year's Income When an Interest Is Sold {/* #allocating-the-years-income-when-an-interest-is-sold */}

<Picture name="calendar" />

When a partner sells an interest during the year, the year's income must be split between the seller and the buyer. The default is the **interim closing of the books** method, which allocates actual results before and after the sale. The partners may agree to use the **proration** method instead, which spreads the full year's results evenly by day.

> **Example:** Sam sells his 25% interest in Kodiak Partners to Pat on September 30. Kodiak earns \$80,000 in the first 9 months and \$40,000 in the last 3 months.
>
> | Method | Sam | Pat |
> |---|---:|---:|
> | Interim closing | 25% × \$80,000 = **\$20,000** | 25% × \$40,000 = **\$10,000** |
> | Proration | 273/365 × \$30,000 = **\$22,438** | 92/365 × \$30,000 = **\$7,562** |
>
> Proration ignores when the income was earned. It splits the 25% share of the whole year's income, \$30,000, by days.

The partnership's tax year closes for the seller on the date of the sale, and the income allocated to the seller for the part of the year before the sale increases the seller's outside basis before the gain on the sale is figured. The buyer's outside basis starts at the price paid plus the buyer's share of partnership liabilities, and the buyer's share of income after the sale increases it.

<MultipleChoice id="MCQ-TCP-00377">

On June 30, 2026, Sam sells his 25% interest in Kodiak Partners to Pat for \$80,000 of cash. His outside basis on January 1, 2026, was \$50,000, and he received no distributions in 2026. Kodiak, which has no liabilities, unrealized receivables, or inventory, earns \$60,000 of ordinary income from January 1 through June 30 and \$40,000 afterward. The partners do not agree to use the proration method. What gain does Sam recognize on the sale?

- \$5,000
  > This adds Sam's 25% share of the full year's \$100,000 of income to his basis. Under an interim closing, he is allocated only the income earned through June 30.
- [o] \$15,000
  > Sam's basis rises by 25% × \$60,000 = \$15,000 of income through June 30, to \$65,000, and \$80,000 - \$65,000 = \$15,000.
- \$20,000
  > This allocates Sam the income from July through December. Under an interim closing, the seller gets the results before the sale and the buyer the results after it.
- \$30,000
  > This uses Sam's January 1 basis. The income allocated to him for the part of the year before the sale increases his basis first.

With no agreement to prorate, the interim closing method applies. Sam is allocated 25% × \$60,000 = \$15,000 of ordinary income for January through June, and that income raises his outside basis from \$50,000 to \$65,000. His capital gain on the sale is \$80,000 - \$65,000 = \$15,000; with no hot assets, none of it is ordinary under §751. Pat is allocated 25% × \$40,000 = \$10,000 for the rest of the year.

</MultipleChoice>

#### A New Partner's Share of the Year {/* #a-new-partners-share-of-the-year */}

<Picture name="newcomer-midyear" />

The same allocation rules apply when the partnership admits a new partner during the year, whether the newcomer buys in by contributing cash or property or receives an interest for services. Under §706(d), each partner's share of the year's items must take into account the partner's varying interest during the year, using an interim closing of the books or, if the partners agree, proration by day. A new partner therefore shares only in income and loss after joining. An agreement that gives a newcomer a full year's share of a loss incurred mostly before the partner joined is a **retroactive allocation**, and it is not respected for tax purposes, even though the partners agree to it.

> **Example:** Pat joins Kodiak Partners on October 1, 2026, by contributing cash for a 20% interest. Kodiak uses an interim closing and loses \$200,000 for 2026, \$150,000 of it through September 30. Pat's share of the loss is 20% × \$50,000 = **\$10,000**, not 20% × \$200,000 = \$40,000, whatever the partnership agreement says.

<MultipleChoice id="MCQ-TCP-00378">

On July 1, 2026, Blake contributes \$100,000 of cash for a 25% interest in Grizzly Partners LP, a calendar-year partnership that uses an interim closing of its books when interests change. Grizzly's 2026 ordinary loss is \$240,000: \$180,000 from January 1 through June 30 and \$60,000 from July 1 through December 31. The amended partnership agreement allocates Blake 25% of the loss for the whole year. What is Blake's share of the loss?

- [o] \$15,000
  > With an interim closing, Blake shares only in the \$60,000 lost after he joined, and his 25% share of it is \$15,000.
- \$30,000
  > This splits the year's loss evenly between the two halves of the year, as a proration roughly would. Grizzly uses an interim closing, so Blake shares only the actual loss after July 1.
- \$45,000
  > This gives Blake 25% of the loss from before he joined. A new partner shares only in the results after joining.
- \$60,000
  > This follows the agreement's allocation of 25% of the whole year's loss. Under §706(d), a new partner cannot be allocated a loss incurred before joining.

Under §706(d), Blake's share must reflect his varying interest during the year. With an interim closing, Grizzly's results are split at July 1: Blake had no interest in the \$180,000 lost before he joined, and his 25% share of the \$60,000 lost afterward is \$15,000. The agreement's allocation of 25% of the full year's loss would be a retroactive allocation, which is not respected for tax purposes.

```drawing
id: FIG-TCP-00234
# Blake shares only the loss after July 1
text: A timeline. January 1. July 1: Blake joins. December 31. A period: $180,000 loss: none is Blake's. A period: $60,000 loss: 25% is Blake's.
timeline 0..12
- 0 w=420 January 1
- 6 w=420 __July 1__ ;; Blake joins
- 12 w=420 December 31
- span gray 0..6 $180,000 loss: none is Blake's
- span green 6..12 $60,000 loss: 25% is Blake's
```

</MultipleChoice>

### The Seller's Gain or Loss {/* #the-sellers-gain-or-loss */}

$$\text{Gain or loss} = \text{Amount realized} - \text{Outside basis}$$

The amount realized includes cash, the FMV of any property received, and the seller's share of partnership liabilities, because the seller is relieved of them. The gain is capital, except that **§751** treats the part attributable to the partnership's "hot assets" (unrealized receivables, including depreciation recapture, and inventory) as **ordinary income**.

```drawing
id: FIG-TCP-00075
# Hot assets turn part of the gain into ordinary income
text: Two bars of the same length for a partner who sells an interest. What the seller receives is the price and relief from a share of the partnership's debts. Of that, the part up to the outside basis is not taxed. The gain above it has two parts: the seller's share of the gain in hot assets is ordinary income, and the rest is capital gain.
stack max=100 What the seller receives
- gray 74 The price ;; Cash and property
- dark 26 Debt relief ;; A share of the debts
stack max=100 How it is taxed
- gray 54 Outside basis ;; Not taxed
- green 20 Hot assets ;; Ordinary income
- (hatch) 26 The rest ;; Capital gain
```

<MultipleChoice id="MCQ-TCP-00379">

Sam sells his 25% interest in Kodiak Partners to Pat for \$90,000 of cash. Sam's outside basis is \$60,000, which includes his \$20,000 share of Kodiak's liabilities; the liabilities stay with Kodiak, and Sam's share passes to Pat. Kodiak's only hot asset is inventory with a basis of \$40,000 and an FMV of \$100,000, and Kodiak has a Section 754 election in effect. What amounts of ordinary income and capital gain should Sam report on the sale, respectively?

- \$0; \$50,000
  > This treats the whole gain as capital. Under §751, the part of the gain that comes from Sam's share of the inventory's appreciation is ordinary income.
- \$15,000; \$15,000
  > This leaves the liabilities out of the amount realized, so the total gain is only \$30,000. Relief from Sam's \$20,000 share of the liabilities is part of what he receives.
- [o] \$15,000; \$35,000
  > Sam's \$50,000 gain (\$110,000 realized less \$60,000 basis) includes \$15,000 of ordinary income for his share of the inventory's appreciation; the other \$35,000 is capital gain.
- \$25,000; \$25,000
  > This uses Sam's share of the inventory's value (25% × \$100,000) as the ordinary part. §751 reaches only his share of the inventory's built-in gain, 25% × \$60,000.

Sam's amount realized is the \$90,000 of cash plus the \$20,000 of liabilities he is relieved of, or \$110,000, so his gain is \$110,000 - \$60,000 = \$50,000. Under §751, the part attributable to his 25% share of the inventory's \$60,000 of appreciation, \$15,000, is ordinary income, and the remaining \$35,000 is capital gain. The §754 election affects only Pat's basis in Kodiak's assets, not Sam's gain.

```drawing
id: FIG-TCP-00235
# The inventory's gain comes out before the capital gain
text: A running total: Cash, $90,000; debt relief, plus $20,000; basis, minus $60,000; ordinary income, minus $15,000; capital gain, $35,000. Ordinary income is 25% of the inventory's $60,000 gain.
bridge h=360 $
- (start) Cash | 90000
- Debt relief | +20000
- Basis | -60000
- Ordinary // income | -15000
- (total) Capital // gain | 35000
small Ordinary income is 25% of the inventory's $60,000 gain.
[phone]
table | Amount
- Cash | $90,000
- Debt relief | 20,000
- Basis | (60,000)
- Ordinary income | (15,000)
- (total) Capital gain | $35,000
small Ordinary income is 25% of the inventory's $60,000 gain.
```

</MultipleChoice>

### Basis Adjustment for the Buyer (§743(b)) {/* #basis-adjustment-for-the-buyer-743b */}

<Picture name="partnership-basis-stepup" />

With a §754 election in effect (or when the adjustment is mandatory), the buyer gets a special basis adjustment equal to the difference between the buyer's outside basis and the buyer's share of the partnership's inside basis. The adjustment is then allocated among the partnership's assets based on the buyer's share of the built-in gain or loss in each, first between ordinary income property and capital gain property (§755).

> **Example:** Continuing the sale above, Kodiak Partners has no liabilities and two assets:
>
> | Asset | Inside basis | FMV | Pat's 25% share of built-in gain |
> |---|---|---|---|
> | Inventory | \$80,000 | \$100,000 | \$5,000 |
> | Land | \$200,000 | \$260,000 | \$15,000 |
> | **Total** | **\$280,000** | **\$360,000** | **\$20,000** |
>
> Pat pays Sam \$90,000 (25% × \$360,000). Sam's outside basis is \$70,000, so Sam has \$20,000 of gain: **\$5,000 ordinary** under §751 (his share of the inventory gain) and **\$15,000 capital**. Kodiak has a §754 election, so Pat's §743(b) adjustment is \$90,000 - \$70,000 (25% of inside basis) = **\$20,000**, allocated \$5,000 to the inventory and \$15,000 to the land. When Kodiak later sells the inventory for \$100,000, Pat's \$5,000 share of the gain is offset by the \$5,000 adjustment, so Pat is not taxed on appreciation he paid for. A negative adjustment works the same way in reverse.

The other partners get nothing from Pat's adjustment. They are still taxed on their 75% of the gain when Kodiak sells the inventory or the land. An adjustment to depreciable property gives the buyer extra depreciation instead of waiting for a sale.

Without the election, Pat would be taxed on his \$5,000 share of the inventory gain. That income would raise his outside basis by \$5,000, so he would have \$5,000 less gain, or more loss, when he sold his interest. He would get the amount back, but perhaps many years later, and usually as capital gain or loss rather than ordinary income.

An heir gets the same kind of adjustment, because an inherited interest takes a basis equal to its FMV at the date of death, plus the heir's share of liabilities.

> **Example:** Taylor inherits a 30% interest in Grizzly Partners LP, which has no liabilities and owns only land with a basis of \$200,000 and an FMV of \$500,000. Taylor's outside basis is \$150,000, and 30% of Grizzly's inside basis is \$60,000. With a §754 election, Taylor's adjustment is **\$90,000**. If Grizzly then sells the land for \$500,000, Taylor's \$90,000 share of the gain is offset in full.

The adjustment goes down when the property has lost value.

> **Example:** Jamie pays \$80,000 for a 20% interest in Polar Partners, which has no liabilities and owns land with a basis of \$700,000 and an FMV of \$400,000. Jamie's share of the inside basis is \$140,000, so the adjustment is **-\$60,000**. It applies even if Polar has never made a §754 election, because Polar's built-in loss of \$300,000 is more than \$250,000. Without it, Jamie could deduct a loss that happened before the purchase.

```drawing
id: FIG-TCP-00076
# The election raises Pat's share to the price he paid
text: Pat's share of the basis of Kodiak's assets. A quarter of the partnership's inside basis is $70,000. The Section 743(b) adjustment adds $5,000 for inventory and $15,000 for land, which brings his share to $90,000, the price that he paid Sam.
bridge h=380 $
- (start) A quarter // of the basis | 70000
- Inventory | +5000
- Land | +15000
- (total) green Pat's // share | 90000
[phone]
stack max=90000 Without the election: $70,000
- gray 70000 $70,000 ;; A quarter of the basis
stack max=90000 With the election: $90,000
- gray 70000 $70,000 ;; A quarter of the basis
- green 5000 $5,000 ;; Added for inventory
- green 15000 $15,000 ;; Added for land
```

<MultipleChoice id="MCQ-TCP-00380">

Grizzly Partners LP has a Section 754 election in effect and no liabilities. Its assets are:

| Asset | Inside basis | FMV |
|---|---:|---:|
| Cash | \$40,000 | \$40,000 |
| Inventory | 100,000 | 140,000 |
| Land | 160,000 | 220,000 |

Pat buys a 20% interest in Grizzly from an existing partner for \$80,000 of cash. What amount of Pat's basis adjustment to Grizzly's assets is allocated to the inventory?

- [o] \$8,000
  > Pat's 20% share of the inventory's \$40,000 built-in gain is \$8,000, so that much of the \$20,000 adjustment goes to the inventory.
- \$20,000
  > This is the whole adjustment. Under §755, it is split among the assets by Pat's share of the built-in gain in each, so \$12,000 of it goes to the land.
- \$28,000
  > This is Pat's share of the inventory's FMV (20% × \$140,000), which is what his share of its basis becomes after the adjustment. The adjustment is only the \$8,000 added to his \$20,000 share of Grizzly's basis.
- \$40,000
  > This is the inventory's entire built-in gain. The adjustment reflects only the part Pat paid for, his 20% share.

Pat's outside basis is the \$80,000 he paid, and his share of Grizzly's inside basis is 20% × \$300,000 = \$60,000, so his §743(b) adjustment is \$20,000. Section 755 allocates it by Pat's share of the gain each asset would produce on a sale at FMV: 20% × \$40,000 = \$8,000 to the inventory and 20% × \$60,000 = \$12,000 to the land. Cash has no built-in gain, so it gets none. The adjustment belongs to Pat alone; the other partners' bases in the assets do not change.

```drawing
id: FIG-TCP-00236
# The adjustment goes where the gain is
text: A table. Cash, Gain at FMV: $0; Pat's 20%: $0. Inventory, Gain at FMV: 40,000; Pat's 20%: 8,000. Land, Gain at FMV: 60,000; Pat's 20%: 12,000. Adjustment, Pat's 20%: $20,000.
table Asset | Gain at FMV | Pat's 20%
- Cash | $0 | $0
- Inventory | 40,000 | __8,000__
- Land | 60,000 | 12,000
- (total) Adjustment | | $20,000
```

</MultipleChoice>

### When a Partnership Terminates {/* #when-a-partnership-terminates */}

A sale of an interest closes the partnership's year only for the partner whose whole interest ends. The same is true when a partner dies: the year closes for that partner on the date of death, the partner's share of income through that date goes on the partner's final return, and the share after it goes to the estate or other successor. For everyone else, the partnership's year runs on.

<Picture name="closed-office" />

The partnership itself terminates only when **no part of its business continues** to be carried on by any of its partners in a partnership (§708(b)(1)). That happens when it winds up its business, or when a single owner is left, because one person cannot be a partnership. Before 2018, a sale of 50% or more of the interests within 12 months also caused a "technical termination," which closed the year and restarted elections and depreciation. The Tax Cuts and Jobs Act repealed that rule for partnership tax years beginning after 2017, so a partnership that changes hands keeps its tax year, its §754 and other elections, and its depreciation schedules.

> **Example:** On May 1, 2026, Sam and Dana sell their 30% and 40% interests in Kodiak Partners to Pat. Kodiak's year closes for Sam and Dana on that date, and their shares of income through then increase their outside bases before their gains are figured. Kodiak itself continues: its calendar year, its elections, and its depreciation go on unchanged, and Pat holds a 70% interest. If Pat later bought out every other partner, Kodiak would terminate, because only one owner would remain.

The share that changes hands matters only if one owner is left. Suppose that a single buyer acquires interests in one day:

| | Buys 60% | Buys 100% |
|---|---|---|
| The partnership | Continues | Terminates |
| Its tax year | Runs on | Ends that day |
| Its elections | Stay in effect, a §754 election included | End |
| Its depreciation | Runs on | Starts over for the buyer, on what the buyer paid |
| The sellers | Sold partnership interests | Sold partnership interests |

In the second case, the two sides see different deals. The sellers are still taxed as partners who sold their interests, hot assets included, while the buyer is treated as buying the partnership's assets, with a cost basis and a new holding period.

<MultipleChoice id="MCQ-TCP-00381">

Kodiak Partners, a calendar-year partnership with four partners, has a Section 754 election in effect. On March 1, 2026, Alex sells his 35% interest and Blake sells his 25% interest to Pat, who was not a partner. The other two partners keep their interests, and Kodiak's business continues. Which of the following is true?

- Kodiak terminates, and a new partnership starts a new tax year
  > This is the technical termination rule, under which a sale of 50% or more of the interests within 12 months ended a partnership. It was repealed for partnership tax years beginning after 2017.
- Kodiak continues, but its tax year closes for all partners on March 1
  > The year closes only for the partners whose whole interests ended, Alex and Blake. The other partners' year runs to December 31.
- Kodiak continues, but Pat needs a new Section 754 election to adjust basis
  > An election stays in effect until the IRS consents to revoke it, and Kodiak has not terminated, so the existing election gives Pat his §743(b) adjustment.
- [o] Kodiak continues, and its Section 754 election stays in effect
  > Kodiak terminates only if no part of its business continues in a partnership. Its tax year and elections carry on, and Pat gets a §743(b) adjustment under the existing election.

Selling 60% of the interests within 12 months once caused a technical termination, but that rule no longer applies. Kodiak terminates only if no part of its business continues to be carried on by any of its partners in a partnership, and here the business continues with three partners. Its tax year closes only for Alex and Blake, whose whole interests ended. Kodiak's §754 election stays in effect, so Pat's purchase gives him a §743(b) adjustment.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Outside basis | Increases first, then distributions, then losses; never below zero |
| Property contributions (§721) | No gain or loss; carryover inside basis; gain only if net liability relief exceeds basis |
| Liabilities | Recourse to partners with the risk of loss; nonrecourse by profit shares; a partner's loan goes to that partner |
| Tax year | Majority interest, then principal partners, then least aggregate deferral; or business purpose or §444 |
| §754 election | §743(b) adjustment for a transferee; §734(b) adjustment on distributions; mandatory for substantial built-in loss |
| Guaranteed payments | Ordinary income; deductible by the partnership; subject to self-employment tax |
| §707(a) payments | Treated as paid to a nonpartner; disguised payments recharacterized (self-executing after July 4, 2025) |
| Contributed property | §704(c) built-in gain or loss goes to the contributor; §724 preserves character |
| Nonliquidating distributions | Gain only if cash exceeds basis; no loss; property basis is the lesser of inside or outside basis |
| Liquidating distributions | Loss only with cash, receivables, and inventory alone; remaining basis goes to other property |
| Disguised sales | Contribution and distribution within 2 years presumed to be a sale |
| Sale of an interest | Interim closing (default) or proration; §751 ordinary income for hot assets; liabilities are part of amount realized |
| §743(b) adjustment | Buyer's outside basis minus share of inside basis, allocated by built-in gain (§755) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00382">

On January 1, 2026, Sarah, a limited partner with a 40% share of the profits and losses of Grizzly Partners LP, has an outside basis of \$50,000. During 2026, Grizzly repays a \$50,000 nonrecourse note that it owed on January 1; borrows \$60,000 on a recourse loan, for which Jamie, the general partner, alone bears the economic risk of loss; and distributes \$5,000 of cash to Sarah. Her share of its 2026 ordinary loss is \$60,000. Before the at-risk and passive activity limits, what amount of the loss can Sarah deduct?

- [o] \$25,000
  > Sarah's basis falls by her \$20,000 share of the repaid note and the \$5,000 of cash, to \$25,000, and the recourse loan adds nothing for her.
- \$30,000
  > This leaves out the \$5,000 cash distribution, which reduces basis before the loss is deducted.
- \$45,000
  > This leaves out the repayment of the nonrecourse note. Sarah's 40% share of it, \$20,000, is a decrease in her share of liabilities, treated as a cash distribution.
- \$49,000
  > This gives Sarah 40% of the recourse loan. A recourse liability goes to the partner who bears the economic risk of loss, here Jamie alone.

The new recourse loan is allocated entirely to Jamie, so it does not change Sarah's basis. The repaid nonrecourse note had been shared by profit ratios, so repaying it reduces Sarah's share of liabilities by 40% × \$50,000 = \$20,000, a deemed cash distribution. Distributions come before losses: \$50,000 - \$5,000 - \$20,000 = \$25,000. Sarah deducts \$25,000 of the loss, and the other \$35,000 is suspended until she has basis again.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00383">

Kodiak Partners' partners and their tax years are shown below. Each partner's share of profits equals its share of capital.

| Partner | Share of profits and capital | Tax year ends |
|---|---:|---|
| Polar Inc. | 40% | June 30 |
| Panda Industries | 25% | September 30 |
| 35 individuals, 1% each | 35% | December 31 |

Kodiak has no business purpose for a different year and makes no election to use a different fiscal year. Which of the following tax years must Kodiak use?

- [o] A year ending June 30
  > Neither of the first two tests applies, and June 30 produces the least aggregate deferral, 2.85, against 4.65 for each of the other two years.
- A year ending September 30
  > This is Panda's year. Under least aggregate deferral it produces 4.65 of deferral (Polar 40% × 9 months plus the individuals 35% × 3 months), more than June 30.
- A year ending December 31
  > Most partners by number use the calendar year, but the tests look at interests. December 31 produces 4.65 of deferral (Polar 40% × 6 months plus Panda 25% × 9 months).
- Any year it chooses, because no test applies
  > When the first two tests fail, least aggregate deferral always produces a required year. A different year needs a business purpose or a §444 election.

The tests apply in order. Majority interest: no group of partners with the same tax year owns more than 50% (June 30, 40%; September 30, 25%; December 31, 35%). Principal partners: the 5% partners, Polar and Panda, use different years, so this test fails too. Least aggregate deferral: for each partner's year end, weight each partner's months of deferral by its share and add them up. June 30: Panda 25% × 3 + individuals 35% × 6 = 2.85. September 30: Polar 40% × 9 + individuals 35% × 3 = 4.65. December 31: Polar 40% × 6 + Panda 25% × 9 = 4.65. June 30 produces the least, so Kodiak must use it.

```drawing
id: FIG-TCP-00239
# A June 30 year defers the least income
text: A table. Polar, 40%, June 30: 0; September 30: 3.60; December 31: 2.40. Panda, 25%, June 30: 0.75; September 30: 0; December 31: 2.25. Individuals, 35%, June 30: 2.10; September 30: 1.05; December 31: 0. Total deferral, June 30: 2.85; September 30: 4.65; December 31: 4.65.
table Months × share, if the year ends | June 30 | September 30 | December 31
- Polar, 40% | 0 | 3.60 | 2.40
- Panda, 25% | 0.75 | 0 | 2.25
- Individuals, 35% | 2.10 | 1.05 | 0
- (total) Total deferral | __2.85__ | 4.65 | 4.65
[phone]
table Year ends | Months × share
- June 30 | __2.85__
- September 30 | 4.65
- December 31 | 4.65
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00384">

Dana, a calendar-year individual, is a partner in Kodiak Partners, which uses a tax year ending September 30. The partnership agreement gives her a guaranteed payment of \$4,000 a month for Kodiak's tax year ending September 30, 2026, and \$6,000 a month starting October 1, 2026. Kodiak pays each month's amount in that month. What total amount of guaranteed payments must Dana include in her 2026 income?

- \$36,000
  > This counts only the nine months of Kodiak's year that fall in 2026. The payments for Kodiak's whole year are included in the partner's year in which Kodiak's year ends.
- [o] \$48,000
  > Dana includes the payments for Kodiak's whole tax year ending September 30, 2026, 12 × \$4,000, because that year ends within her 2026.
- \$54,000
  > This counts the payments Dana received in calendar 2026. A guaranteed payment is included in the partner's year in which the partnership's year ends, not when it is paid.
- \$66,000
  > This adds the \$18,000 paid for October through December 2026. Those payments belong to Kodiak's year ending September 30, 2027, so Dana includes them in 2027.

A guaranteed payment is included in the partner's income for the partner's tax year in which the partnership's tax year ends. Kodiak's year ending September 30, 2026, ends within Dana's 2026, so she includes all 12 payments for that year, including those paid in October through December 2025: 12 × \$4,000 = \$48,000. The \$18,000 paid for October through December 2026 belongs to Kodiak's next year and goes in her 2027 income.

```drawing
id: FIG-TCP-00240
# The end of Kodiak's year decides Dana's year
text: A timeline. October 1, 2025. September 30, 2026: Kodiak's year ends. December 31, 2026: Dana's year ends. A period: $48,000: in Dana's 2026 income. A period: $18,000. The $18,000 goes in Dana's 2027 income.
timeline 0..15
- 0 w=420 October 1, 2025
- 12 w=420 __September 30, 2026__ ;; Kodiak's year ends
- 15 ^ w=420 December 31, 2026 ;; Dana's year ends
- span green 0..12 $48,000: in Dana's 2026 income
- span gray 12..15 $18,000
small The $18,000 goes in Dana's 2027 income.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00385">

Dana is a 40% partner in Kodiak Partners. Her outside basis at the start of 2026 is \$50,000. For 2026, Kodiak pays her a \$30,000 guaranteed payment in cash, and its ordinary income after deducting that payment is \$20,000. Kodiak also distributes \$10,000 of cash to Dana, and its liabilities do not change. What is Dana's outside basis at the end of 2026?

- [o] \$48,000
  > \$50,000 plus her 40% share of the \$20,000 of income, less the \$10,000 distribution. The guaranteed payment does not change her basis.
- \$58,000
  > This leaves out the \$10,000 distribution, which reduces outside basis.
- \$60,000
  > This figures Dana's share on Kodiak's income before the guaranteed payment, 40% × \$50,000. Kodiak deducts the payment, so her distributive share is 40% of the \$20,000 left.
- \$78,000
  > This adds the guaranteed payment to her basis. It is income to Dana as if paid by an outsider, and she receives it in cash, so it neither increases nor decreases her basis.

A guaranteed payment is treated like a payment to someone who is not a partner: Dana reports the \$30,000 as ordinary income, Kodiak deducts it, and neither the income nor the cash changes her outside basis. Her basis rises by her distributive share, 40% × \$20,000 = \$8,000, and falls by the \$10,000 distribution: \$50,000 + \$8,000 - \$10,000 = \$48,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00386">

Sarah's outside basis in Grizzly Partners LP is \$60,000, and Grizzly has no liabilities. In a distribution that does not end her interest, Grizzly distributes to her \$15,000 of cash, inventory with an inside basis of \$30,000 and an FMV of \$35,000, and land held for investment with an inside basis of \$30,000 and an FMV of \$50,000. What are Sarah's bases in the inventory and the land, respectively?

- \$15,000; \$30,000
  > This assigns basis to the land before the inventory. Basis left after cash goes first to inventory, up to the partnership's basis, and only the rest to other property.
- \$22,500; \$22,500
  > This splits the \$45,000 left after the cash in proportion to Grizzly's bases. The inventory takes its full \$30,000 basis first.
- [o] \$30,000; \$15,000
  > After the cash, \$45,000 of basis remains. The inventory takes Grizzly's \$30,000 basis, and the land gets the remaining \$15,000.
- \$30,000; \$30,000
  > This carries over Grizzly's basis in both. In a nonliquidating distribution, the properties together cannot take more than the outside basis left after cash.

The cash reduces Sarah's outside basis to \$45,000, and she recognizes no gain. That is less than Grizzly's \$60,000 total basis in the two properties, so the inventory takes Grizzly's \$30,000 basis first, and the land gets the remaining \$15,000. Her outside basis falls to zero. If she sells the inventory within 5 years, her gain will be ordinary income.

```drawing
id: FIG-TCP-00242
# The inventory goes ahead of the land
text: Bars to compare. Sarah's outside basis: $60,000: $15,000 (cash), $30,000 (inventory) and $15,000 (land). Grizzly's basis in the land: $30,000: $15,000 (carries over) and $15,000 (lost).
stack max=60000 Sarah's outside basis: $60,000
- gray 15000 $15,000 ;; Cash
- gray 30000 $30,000 ;; Inventory
- green 15000 $15,000 ;; Land
stack max=60000 Grizzly's basis in the land: $30,000
- green 15000 $15,000 ;; Carries over
- (hatch) 15000 $15,000 ;; Lost
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00387">

Alex's outside basis in Kodiak Partners is \$100,000, which includes his \$30,000 share of Kodiak's liabilities. In complete liquidation of his interest, Kodiak distributes to him \$20,000 of cash and land held for investment with an inside basis of \$40,000 and an FMV of \$75,000, and Alex is relieved of his share of the liabilities, which stay with Kodiak. Kodiak has no unrealized receivables or inventory. What is Alex's basis in the land?

- [o] \$50,000
  > The \$30,000 of liabilities he is relieved of and the \$20,000 of cash reduce his basis to \$50,000, all of which goes to the land.
- \$70,000
  > This leaves out the \$20,000 of cash. Cash reduces outside basis first, before any basis is assigned to the land.
- \$75,000
  > This is the land's FMV. In a liquidation, a partner takes the outside basis left after cash, not the FMV.
- \$80,000
  > This leaves out the relief from Alex's \$30,000 share of the liabilities, which is treated as a cash distribution.

Being relieved of his \$30,000 share of Kodiak's liabilities is a deemed cash distribution, so Alex receives \$50,000 of cash in all against his \$100,000 basis and recognizes no gain. The remaining \$50,000 of basis is assigned to the land, more than Kodiak's \$40,000 basis in it, because in a liquidation the partner's whole basis must go somewhere. He recognizes no loss, because he received property other than cash, unrealized receivables, and inventory.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00388">

On April 30, 2026, Sam sells his 25% interest in Kodiak Partners to Pat, who takes over his \$20,000 share of its liabilities, for \$110,000 of cash. His outside basis on January 1, 2026, including that share, was \$70,000, and he received no distributions in 2026. Kodiak's 2026 ordinary income is \$365,000, of which \$150,000 is earned through April 30, and the partners agree to use the proration method. Kodiak has no unrealized receivables or inventory. What gain does Sam recognize on the sale?

- \$10,000
  > This leaves the \$20,000 of liabilities out of the amount realized. Relief from Sam's share of Kodiak's liabilities is part of what he receives.
- \$22,500
  > This allocates Sam 25% of the income actually earned through April 30, the interim closing method. The partners agreed to prorate the year's income by day.
- [o] \$30,000
  > Proration gives Sam 25% × \$120,000 for his 120 days, raising his basis to \$100,000, and he realizes \$110,000 of cash plus \$20,000 of liability relief.
- \$60,000
  > This uses Sam's January 1 basis. His share of the income for the part of the year before the sale increases his basis first.

Under proration, Kodiak's \$365,000 is spread at \$1,000 a day, and Sam held his interest for the 120 days from January 1 through April 30, so his share is 25% × \$120,000 = \$30,000. That raises his outside basis to \$100,000. His amount realized is the \$110,000 of cash plus the \$20,000 of liabilities he is relieved of, \$130,000, so his gain is \$30,000, all capital because Kodiak has no hot assets.

```drawing
id: FIG-TCP-00244
# Sam's 120 days of income come off the gain
text: A running total: Cash, $110,000; debt relief, plus $20,000; basis on January 1, minus $70,000; income for 120 days, minus $30,000; gain, $30,000.
bridge h=360 $
- (start) Cash | 110000
- Debt relief | +20000
- Basis on // January 1 | -70000
- Income for // 120 days | -30000
- (total) Gain | 30000
[phone]
table | Amount
- Cash | $110,000
- Debt relief | 20,000
- Basis on January 1 | (70,000)
- Income for 120 days | (30,000)
- (total) Gain | $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00389">

Kodiak Partners has no liabilities. Its assets are equipment, which cost \$250,000 and has an adjusted basis of \$100,000 and an FMV of \$180,000, and land held for investment with a basis of \$200,000 and an FMV of \$220,000. Sam owns a 20% interest with an outside basis of \$60,000 and sells it to Pat for \$80,000 of cash. What amounts of ordinary income and capital gain does Sam report, respectively?

- \$0; \$20,000
  > This treats the equipment as a §1231 asset with no hot-asset element. Depreciation recapture on partnership property is an unrealized receivable under §751, so Sam's share of it is ordinary.
- [o] \$16,000; \$4,000
  > Sam's 20% share of the equipment's \$80,000 of recapture is ordinary income, and the rest of his \$20,000 gain is capital gain.
- \$16,000; \$20,000
  > This adds the ordinary income on top of the \$20,000 gain. The §751 amount is part of Sam's total gain, so the capital gain is what remains, \$4,000.
- \$30,000; (\$10,000)
  > This uses all \$150,000 of depreciation taken as the recapture. Recapture is limited to the gain the equipment would produce on a sale at FMV, \$80,000.

Sam's gain is \$80,000 - \$60,000 = \$20,000. Under §751, unrealized receivables include depreciation recapture. If Kodiak sold the equipment for its \$180,000 FMV, its \$80,000 gain would all be §1245 recapture, because it is less than the \$150,000 of depreciation taken. Sam's 20% share, \$16,000, is ordinary income, and the remaining \$4,000 is capital gain. The land is not a hot asset.

```drawing
id: FIG-TCP-00245
# The equipment's whole gain is recapture
text: A timeline. $100,000: Basis. $180,000: FMV. $250,000: Cost. A period: $80,000: ordinary income. Sam's 20% is $16,000. The other $4,000 of the $20,000 gain is capital.
timeline 80..270
- 100 w=420 $100,000 ;; Basis
- 180 w=420 $180,000 ;; FMV
- 250 w=420 $250,000 ;; Cost
- span green 100..180 $80,000: ordinary income
small Sam's 20% is $16,000. The other $4,000 of the $20,000 gain is capital.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00390">

Kodiak Partners has a Section 754 election in effect. Its assets have a total inside basis of \$400,000 and a total FMV of \$480,000, and it has \$120,000 of liabilities, which the partners share by their profit ratios. Pat buys a 25% interest from an existing partner for \$90,000 of cash and takes over the seller's \$30,000 share of the liabilities. What is Pat's basis adjustment to Kodiak's assets?

- (\$10,000)
  > This leaves Pat's \$30,000 share of the liabilities out of his outside basis. His outside basis is \$120,000, the cash plus the liabilities he takes on.
- [o] \$20,000
  > Pat's outside basis of \$90,000 + \$30,000 = \$120,000, less his 25% share of the \$400,000 inside basis.
- \$50,000
  > This compares Pat's outside basis, which includes his share of the liabilities, with a share of inside basis net of the liabilities, 25% × \$280,000. Both must include the liabilities.
- \$80,000
  > This is the partnership's whole built-in gain. Pat's adjustment reflects only his 25% share of it.

Pat's outside basis is the \$90,000 he paid plus the \$30,000 share of Kodiak's liabilities he takes on, \$120,000. His share of Kodiak's inside basis is 25% × \$400,000 = \$100,000. The §743(b) adjustment is the difference, \$20,000, which equals his 25% share of the \$80,000 by which the assets' FMV exceeds their basis. Under §755 it is allocated among the assets, and it benefits Pat alone.

```drawing
id: FIG-TCP-00246
# Pat paid for $20,000 more than a share of the old basis
text: Bars to compare. Pat's outside basis: $120,000: $90,000 (cash) and $30,000 (share of debts). Pat's share of the assets' basis, with the adjustment: $100,000 (25% of $400,000) and $20,000 (added).
stack max=120000 Pat's outside basis: $120,000
- gray 90000 $90,000 ;; Cash
- dark 30000 $30,000 ;; Share of debts
stack max=120000 Pat's share of the assets' basis, with the adjustment
- gray 100000 $100,000 ;; 25% of $400,000
- green 20000 $20,000 ;; Added
```

</MultipleChoice>
