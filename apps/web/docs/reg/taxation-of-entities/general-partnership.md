---
uid: reg-general-partnership
description: "Partnership tax: formation, outside basis, separately stated items, and guaranteed payments. Free REG chapter with practice questions."
---

# General Partnership

<Picture name="partners" />

A **general partnership** is an unincorporated business with two or more owners carrying on a trade or business for profit. Legally it is a separate entity in many respects, but for federal income tax it is a **pass-through**: the partnership files a return and pays no income tax, and the partners pay tax on their shares of its income whether or not any cash is distributed.

For REG, the partnership rules come down to three skills: computing ordinary business income and separately stated items, computing a partner's basis, and applying the limits on losses. This chapter covers formation, the Form 1065 computation, guaranteed payments, start-up costs, the QBI deduction, basis, losses, self-employment tax, and distributions. The same rules apply to limited partnerships and to LLCs taxed as partnerships.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** Two or more general partners.
- **Liability:** Each general partner generally has **unlimited personal liability** for partnership obligations.
- **Federal return:** **Form 1065**, an information return; the partnership usually pays no federal income tax.
- **Tax character:** Items flow through to partners on **Schedule K-1**.

---

## Formation and basis rules {/* #formation-and-basis-rules */}

### Contributions to the partnership {/* #contributions-to-the-partnership */}

When a partner contributes cash or property in exchange for a partnership interest, neither the partner nor the partnership generally recognizes gain or loss.

<RealExample logos="verizon" title="The businesses that became Verizon Wireless">

<Picture name="flip-phone" />

The property can be a whole business. Verizon Wireless, the phone company, was legally a general partnership named Cellco Partnership. In April 2000, Vodafone put its U.S. wireless business into it, and Bell Atlantic, now Verizon, put in wireless interests of its own. GTE's wireless business went in that July, and after that Verizon owned 55% and Vodafone 45%, according to the partnership's [2002 Form 10-K](https://www.sec.gov/Archives/edgar/data/0001175215/000095010303000788/mar2003_10k.txt). In general, partners who contribute a business this way recognize no gain, and its old basis carries over.

</RealExample>

The rule covers contributions of **property**, not services. A partner who receives a capital interest in exchange for services, rather than for cash or property, recognizes **ordinary income** equal to the fair market value of the interest when it is fully vested, as if the partnership had paid the partner in cash. (A profits interest, a share only of future profits, is generally not taxed when received.)

```drawing
id: FIG-REG-00219
# Of three ways in, only one is taxed today
text: Three ways to get a partnership interest. For property, there is generally no gain or loss. For services, a capital interest is ordinary income at its value, and a profits interest is generally not taxed when received.
slide: reg/12.1/work/5
cards h=220
- ![farmland] Property ;; Generally no gain or loss
- ![stake] Services, for a // capital interest ;; __=yellow Ordinary income__
- ![coins] Services, for a // profits interest ;; Generally not taxed yet
```

> **Example:** Gloria builds tree houses for a partnership and is paid with a fully vested 10% capital interest. The partnership owns \$250,000 of land and cash and owes \$50,000, so her interest is worth 10% of \$200,000, or \$20,000. Gloria has **\$20,000 of ordinary income**. Her outside basis is that \$20,000 plus 10% of the debt, \$5,000, or **\$25,000**.

A loss waits in the same way that a gain does. A partner who contributes property that is worth less than its basis deducts nothing on the contribution, and the property's higher basis carries over.

<MultipleChoice id="MCQ-REG-00692">

Four people form Kodiak Partners. For a 30% interest each, Jamie contributes land worth \$80,000 with a basis of \$30,000, Pat contributes equipment worth \$100,000 with a basis of \$60,000, subject to a \$20,000 loan that Kodiak assumes, and Sarah contributes \$80,000 of cash. For agreeing to manage the business, Jordan receives a fully vested 10% interest in capital and profits, worth \$24,000. Which of the partners recognizes income or gain on the formation?

- Jamie, who contributes land that has appreciated by \$50,000
  > A contribution of property for a partnership interest is generally tax free, however much the property has appreciated. Jamie's basis in her interest starts with the land's \$30,000 basis.
- Pat, who contributes equipment subject to a \$20,000 loan
  > Pat is relieved of \$20,000 of debt and takes on a 30% share of it, \$6,000, a net \$14,000 deemed distribution. That is less than her \$60,000 basis in the equipment, so she recognizes no gain.
- Sarah, who contributes \$80,000 of cash
  > A cash contribution produces no gain or loss. Sarah's basis starts with the \$80,000 she contributed.
- [o] Jordan, who receives his interest for services
  > Nonrecognition applies only to contributions of money or property. A capital interest received for services is compensation, so Jordan has \$24,000 of ordinary income.

A contribution of money or property in exchange for a partnership interest is generally tax free, even when the property is worth more than its basis, as Jamie's land is. Pat's net deemed distribution of \$14,000 from the debt relief does not exceed her basis, so she has no gain either. Jordan, however, contributes only services, which are not property. A fully vested capital interest received for services is taxed as ordinary income at its \$24,000 fair market value, and that amount, plus his share of partnership liabilities, is his outside basis. (A stricter view, which no regulation has settled, also treats Kodiak as paying Jordan with 10% of its appreciated assets, which would give the other partners a small gain; the usual treatment, followed here, taxes only Jordan.)

</MultipleChoice>

### Outside basis {/* #outside-basis */}

<Picture name="jar-pour" />

A partner's **outside basis** (tax basis in the partnership interest) starts with:

- Cash contributed
- Plus the adjusted basis of property contributed
- Plus the partner's share of partnership liabilities
- Minus any of the partner's own liabilities that the partnership assumes (the other partners' share of that debt is treated as a cash distribution to the contributing partner)

> **Example:** Jordan contributes equipment with an adjusted basis of \$60,000 and a fair market value of \$90,000 to Grizzly Partners for a one-third interest. The equipment is subject to a \$30,000 loan that the partnership assumes, and the partnership has no other debt. Jordan's basis starts at the \$60,000 basis of the equipment, falls by the \$30,000 of debt he is relieved of, and rises by his one-third share of the partnership's new \$30,000 liability, \$10,000: \$60,000 - \$30,000 + \$10,000 = **\$40,000**. The net decrease in his debt, \$20,000, is a deemed cash distribution. Because it does not exceed his basis, he recognizes no gain; if it did, the excess would be gain.

```drawing
id: FIG-REG-00220
# Debt moves Jordan's basis like cash
text: From the equipment's basis of $60,000, less $30,000 for the loan that the partnership takes over, plus $10,000 for Jordan's third of that loan, to an outside basis of $40,000.
slide: reg/12.1/hand
bridge h=400 min=0 $
- (start) Old basis | 60000
- His loan leaves him | -30000
- A third comes back | +10000
- (total) Outside basis | 40000
```

<MultipleChoice id="MCQ-REG-00693">

Morgan contributes a building to Polar Partners, a general partnership, for a 25% interest in capital and profits. The building has an adjusted basis of \$20,000 and a fair market value of \$100,000, and it is subject to a \$60,000 mortgage that the partnership assumes. Polar Partners has no other liabilities, and Morgan's share of its liabilities is 25%. What are Morgan's basis in his partnership interest and the gain he recognizes on the contribution, respectively?

- [o] \$0; \$25,000
  > The net deemed distribution of \$60,000 - \$15,000 = \$45,000 exceeds Morgan's \$20,000 basis in the building by \$25,000, which is gain, and his basis falls to zero.
- \$0; \$40,000
  > This compares the whole \$60,000 mortgage with the \$20,000 basis. Morgan's 25% share of the partnership's new liability, \$15,000, offsets the debt relief, so only the net \$45,000 is a deemed distribution.
- \$20,000; \$0
  > This ignores the mortgage. When the partnership assumes it, the net decrease in Morgan's share of liabilities is treated as a cash distribution, which reduces his basis.
- \$55,000; \$0
  > This starts from the building's \$100,000 fair market value. Morgan's basis starts with the building's \$20,000 adjusted basis.

Morgan's basis starts at the building's \$20,000 adjusted basis. He is relieved of the \$60,000 mortgage and takes on a 25% share of it, \$15,000, so the net decrease in his liabilities, \$45,000, is a deemed cash distribution. A cash distribution reduces basis but not below zero, and the \$45,000 - \$20,000 = \$25,000 excess is recognized as gain. Morgan's basis in his interest is \$0, and the partnership's inside basis in the building is \$20,000.

```drawing
id: FIG-REG-00999
# More debt leaves than Morgan's basis can cover
text: Bars to compare. The mortgage that Polar takes over: $60,000: $15,000 (still his share) and $45,000 (off his hands, like cash to him). That $45,000, against his basis: $20,000 (uses up his basis) and $25,000 (gain).
stack max=60000 The mortgage that Polar takes over: $60,000
- gray 15000 $15,000 ;; Still his share
- dark 45000 $45,000 ;; Off his hands, like cash to him
stack max=60000 That $45,000, against his basis
- gray 20000 $20,000 ;; Uses up his basis
- green 25000 $25,000 ;; Gain
```

</MultipleChoice>

### Inside basis {/* #inside-basis */}

The partnership's **inside basis** in contributed property is the partner's **carryover basis**, and the partner's holding period carries over as well.

<Picture name="treehouse" />

Suppose that Julia and Howard form Koala Partners to open a tree house hotel, and each owns half. Julia contributes forest land that is worth \$150,000 and has an adjusted basis of \$60,000. Howard contributes \$150,000 of cash. Julia's outside basis is \$60,000, and so is the partnership's inside basis in the land. Her \$90,000 of gain is not taxed now, but it has not disappeared. If Koala Partners sells the land for \$150,000, it has a \$90,000 gain, and all of it is taxed to Julia, because the land gained that value before she put it in.

```drawing
id: FIG-REG-00221
# One basis is outside, and one is inside
text: On the left, each partner's outside basis: $60,000 for Julia's interest and $150,000 for Howard's. On the right, the partnership's inside basis: $60,000 in the land and $150,000 in the cash. Each side adds up to $210,000.
slide: reg/12.1/two/2
svg h=560
<g><text x="0" y="36" font-weight="500">Outside basis</text><text class="ax" x="0" y="82">Each partner's basis in an interest</text></g>
<g><picture name="julia" x="80" y="300" width="160" height="180" /><text x="190" y="210" font-weight="500">Julia's interest</text><text x="190" y="260">$60,000</text></g>
<g><picture name="howard" x="80" y="530" width="160" height="180" /><text x="190" y="440" font-weight="500">Howard's interest</text><text x="190" y="490">$150,000</text></g>
<g><building x="660" y="124" width="880" height="424" /><text x="660" y="36" font-weight="500">Inside basis</text><text class="ax" x="660" y="82">Koala Partners' basis in what it owns</text></g>
<g><picture name="forest-lot" x="880" y="420" width="260" height="180" /><text x="880" y="470" text-anchor="middle" font-weight="500">The land</text><text x="880" y="520" text-anchor="middle">$60,000</text></g>
<g><picture name="cash" x="1320" y="420" width="240" height="170" /><text x="1320" y="470" text-anchor="middle" font-weight="500">The cash</text><text x="1320" y="520" text-anchor="middle">$150,000</text></g>
[phone]
svg h=960 w=820
<g><text x="0" y="36" font-weight="500">Outside basis: the partners' interests</text></g>
<g><picture name="julia" x="90" y="250" width="170" height="180" /><text x="200" y="154" font-weight="500">Julia</text><text x="200" y="204">$60,000</text></g>
<g><picture name="howard" x="500" y="250" width="170" height="180" /><text x="610" y="154" font-weight="500">Howard</text><text x="610" y="204">$150,000</text></g>
<g><text x="0" y="380" font-weight="500">Inside basis: what the partnership owns</text><building x="0" y="420" width="820" height="520" /></g>
<g><picture name="forest-lot" x="210" y="790" width="260" height="180" /><text x="210" y="850" text-anchor="middle" font-weight="500">The land</text><text x="210" y="900" text-anchor="middle">$60,000</text></g>
<g><picture name="cash" x="610" y="790" width="240" height="170" /><text x="610" y="850" text-anchor="middle" font-weight="500">The cash</text><text x="610" y="900" text-anchor="middle">$150,000</text></g>
```

If the land gains more value after that, the partners share only the new part. Say that Koala Partners sells it for \$170,000 instead. The gain is \$110,000. The first \$90,000 is still Julia's alone. The other \$20,000 came after she put the land in, so she and Howard split it, \$10,000 each.

```drawing
id: FIG-REG-01404
# Howard is not taxed on Julia's old gain
text: One bar for the $110,000 gain when Koala Partners sells the land for $170,000. Julia alone is taxed on $90,000, the gain from before she put the land in. The partners share the other $20,000, $10,000 each.
slide: reg/12.1/wait/3
stack max=110000 Koala Partners' gain on the land: $110,000
- gray 90000 $90,000 ;; Julia's alone: from before she put it in
- green 20000 $20,000 ;; Shared: $10,000 each
```

These basis rules matter because outside basis decides how much loss a partner can deduct, whether a distribution is taxable, and the gain or loss when the partner sells the interest.

<MultipleChoice id="MCQ-REG-00694">

Sarah contributes land to Grizzly Partners, a general partnership, for a 25% interest in capital and profits. The land has an adjusted basis of \$30,000 and a fair market value of \$50,000, and it is subject to a \$20,000 mortgage that the partnership assumes. Grizzly Partners has no other liabilities, and Sarah's share of its liabilities is 25%. Immediately after the contribution, what are Grizzly's basis in the land and Sarah's basis in her partnership interest, respectively?

- \$15,000; \$15,000
  > This reduces the land's basis by the net debt Sarah shed, as if the partnership's basis in the land followed her outside basis. Grizzly takes the land at Sarah's \$30,000 adjusted basis; the mortgage affects only her outside basis.
- [o] \$30,000; \$15,000
  > Grizzly takes Sarah's \$30,000 carryover basis in the land. Her outside basis is \$30,000 - \$20,000 of debt relief + her \$5,000 share of the partnership's new liability = \$15,000.
- \$30,000; \$30,000
  > The land's basis is right, but this ignores the mortgage. Sarah is relieved of \$20,000 of debt and takes on a \$5,000 share, and the net \$15,000 decrease is a deemed cash distribution that reduces her outside basis.
- \$50,000; \$15,000
  > This gives the partnership a fair market value basis. Because the contribution is tax free, Grizzly takes the land at Sarah's \$30,000 adjusted basis, which preserves the \$20,000 of built-in gain for later.

Because the contribution is tax free, Grizzly's inside basis in the land is Sarah's carryover basis, \$30,000, and her holding period carries over with it. Sarah's outside basis starts with the same \$30,000. The partnership's assumption of the \$20,000 mortgage is treated as a distribution of cash to her, and her 25% share of the partnership's liability, \$5,000, as a contribution of cash: \$30,000 - \$20,000 + \$5,000 = \$15,000. The net deemed distribution of \$15,000 does not exceed her \$30,000 basis, so she recognizes no gain. The mortgage changes her outside basis but not the partnership's basis in the land.

```drawing
id: FIG-REG-01000
# The mortgage moves Sarah's basis, not Grizzly's
text: Bars to compare. Grizzly's basis in the land: $30,000 (carried over from Sarah). Sarah's basis in her interest: $15,000 (what is left) and $15,000 (net debt that leaves her: $20,000 - $5,000).
stack max=30000 Grizzly's basis in the land
- gray 30000 $30,000 ;; Carried over from Sarah
stack max=30000 Sarah's basis in her interest
- green 15000 $15,000 ;; What is left
- (hatch) 15000 $15,000 ;; Net debt that leaves her: $20,000 - $5,000
```

</MultipleChoice>

### A contribution with a mortgage {/* #a-contribution-with-a-mortgage */}

After partners put in cash and property, their outside bases usually add up to the partnership's inside basis. That makes a quick check of your work.

Say that Julia's forest land came with a \$50,000 mortgage, which Koala Partners takes over. Net of the loan, the land is worth \$100,000, so Howard puts in \$100,000 of cash for the other half. Each of them has half of the \$50,000 debt.

| | Julia | Howard | Together |
|---|---:|---:|---:|
| Basis of what each put in | \$60,000 | \$100,000 | \$160,000 |
| Debt that leaves Julia | (50,000) | 0 | (50,000) |
| Half of the partnership's debt | 25,000 | 25,000 | 50,000 |
| **Outside basis** | **\$35,000** | **\$125,000** | **\$160,000** |

Inside, the mortgage changes nothing. The partnership has a basis of \$60,000 in the land, and it has \$100,000 of cash, so that side is \$160,000 too. A new loan raises both sides. If Koala Partners then borrows \$80,000 to build the tree houses, each partner's outside basis goes up by \$40,000, and the partnership has \$80,000 more cash, so each side comes to \$240,000.

Too much debt is taxed. Suppose that the mortgage was \$130,000, so that Howard put in only \$20,000 for his half. The \$130,000 leaves Julia, and half of it, \$65,000, comes back. The other \$65,000 counts as cash paid to her, and her \$60,000 basis does not cover it. Her outside basis stops at zero, and the last \$5,000 is **gain**, although she received no cash. The partnership's basis in the land is still \$60,000.

```drawing
id: FIG-REG-01405
# Julia's basis covers all but $5,000
text: One bar for the $65,000 that counts as cash paid to Julia: the $130,000 mortgage that leaves her, less the $65,000 half that comes back. Her basis covers $60,000 and falls to zero, and the other $5,000 is gain.
slide: reg/12.1/more/4
stack max=65000 Like cash to Julia: $130,000 - $65,000 = $65,000
- gray 60000 $60,000 ;; Uses up her basis
- green 5000 $5,000 ;; Gain
```

---

## Flow-through taxation {/* #flow-through-taxation */}

### How Form 1065 works {/* #how-form-1065-works */}

The partnership files **Form 1065** to report its income, deductions, gains, losses, and credits. Schedule K summarizes the partnership-level totals, and each partner receives a **Schedule K-1** showing his or her share. Each partner then reports those items on his or her own return.

<RealExample logos="enterprise-products" title="A pipeline partnership's income tax">

<Picture name="pipeline" />

Even a very large partnership may pay almost no income tax itself. Enterprise Products, a pipeline company whose units trade on the New York Stock Exchange, is a partnership. In 2025, it earned \$5.9 billion before income taxes and recorded only \$23 million of income tax ([2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1061219/000106121926000006/R5.htm)). Its [2026 registration statement](https://www.sec.gov/Archives/edgar/data/0001061219/000119312526361233/d150739ds3.htm) gives the reason: "A partnership is not a taxable entity and incurs no federal income tax liability." Each owner reports a share of the income instead, whether or not any cash comes with it.

</RealExample>

:::info

Form 1065 is due by the **15th day of the 3rd month** after the end of the partnership's tax year (March 15 for a calendar-year partnership), one month earlier than an individual return, so partners have their K-1s in time. A six-month extension is available.

:::

<MultipleChoice id="MCQ-REG-00695">

Cub Partners, a general partnership, has a fiscal tax year that ends on October 31. It files no extension for its tax year ending October 31, 2026. By what date must Cub file its Form 1065 for that year?

- [o] January 15, 2027
  > The return is due on the 15th day of the 3rd month after the tax year ends, and the 3rd month after October is January.
- February 15, 2027
  > This counts to the 15th day of the 4th month, the due date for a C corporation's Form 1120. A partnership's return is due one month earlier.
- March 15, 2027
  > This is the due date for a calendar-year partnership. Cub's tax year ends October 31, so the deadline is counted from that date.
- April 15, 2027
  > This is the due date for an individual's calendar-year return. A partnership counts 3 months from the end of its own tax year.

Form 1065 is due by the 15th day of the 3rd month after the end of the partnership's tax year. Counting from October 31, 2026, the months are November, December, and January, so the return is due January 15, 2027. A six-month extension would move the deadline to July 15, 2027.

</MultipleChoice>

### Required tax year {/* #required-tax-year */}

A partnership cannot pick any tax year it likes; to prevent partners from deferring income, it must follow a three-step hierarchy in order:

1. **Majority-interest taxable year:** The tax year of one or more partners who together own **more than 50%** of partnership profits and capital.
2. **Principal partners' taxable year:** If there is no majority-interest tax year, the tax year shared by **all principal partners** (each partner owning **5% or more** of profits or capital).
3. **Least aggregate deferral method:** If the first two rules do not produce a single tax year, the tax year of one of the partners that results in the **least aggregate deferral** of income to all partners.

A partnership may use a different tax year only if it establishes a valid **business purpose** (such as a natural business year) or makes a **fiscal-year election** (limiting deferral to three months or less and making required tax deposits).

### Ordinary business income vs. separately stated items {/* #ordinary-business-income-vs-separately-stated-items */}

**Ordinary business income (loss)** is the net of items that every partner treats the same way: sales, cost of goods sold, operating expenses, guaranteed payments, and regular depreciation. These are netted on page 1 of Form 1065.

**Separately stated items** are reported individually because each partner may face different limits or rates:

| Category | Why It Is Separately Stated |
|----------|----------|
| Short-term and long-term capital gains and losses | Preferential rates; netted with the partner's other capital items |
| §1231 gains and losses | Netted with the partner's other §1231 items |
| Charitable contributions | Subject to the partner's own AGI limits |
| Interest and dividend income | Portfolio income; qualified dividends get preferential rates |
| Tax-exempt income | Excluded from income but increases basis |
| Rental real estate income and losses | Subject to passive activity rules at the partner level |
| §179 expense | Subject to dollar and business income limits at the partner level |
| Foreign taxes paid | Credit or deduction at the partner level |
| Investment interest expense | Limited to the partner's net investment income |
| Guaranteed payments and self-employment earnings | Used for the partner's SE tax |

One gain shows why the lines matter. Sun Bear Partners sells stock that it held as an investment, and each of its two partners has \$5,000 of the long-term capital gain. Gerald pays 24% on ordinary income and 15% on a long-term gain. Mixed into ordinary business income, his share would cost him \$1,200. On a line of its own, it costs him \$750. Daphne lost \$5,000 this year on stock of her own, so she nets the two and pays nothing, which she can do only because her K-1 says what kind of gain it is.

```drawing
id: FIG-REG-01406
# The same $5,000, and two amounts of tax
text: Two columns for the tax that Gerald pays on his $5,000 share of a long-term gain. Mixed into ordinary business income, $1,200, at 24%. On a line of its own, $750, at 15%.
slide: reg/12.2/why/2
columns h=340 $
- (legend) gray Gerald's tax on his share of the gain
- Mixed into page 1, // at 24% | 1200
- On its own line, // at 15% | 750
```

> **Example:** Grizzly Partners, a general partnership with two equal partners, Jamie and Sarah, has \$600,000 of sales, \$250,000 of cost of goods sold, \$70,000 of employee wages, a \$60,000 guaranteed payment to Jamie for managing the business, \$20,000 of depreciation, \$30,000 of long-term capital gain, and \$10,000 of charitable contributions. Ordinary business income is \$600,000 - \$250,000 - \$70,000 - \$60,000 - \$20,000 = **\$200,000**. Each partner's K-1 shows \$100,000 of ordinary income, \$15,000 of long-term capital gain, and \$5,000 of charitable contributions, and Jamie's also shows the \$60,000 guaranteed payment. The contributions are separately stated because each partner's deduction depends on his or her own AGI.

```drawing
id: FIG-REG-00222
# Where Grizzly's amounts go on Form 1065
text: Two parts of Grizzly Partners' Form 1065. Page 1: sales of $600,000, less cost of goods sold of $250,000, wages of $70,000, the guaranteed payment of $60,000, and depreciation of $20,000, is ordinary business income of $200,000. Schedule K: ordinary business income of $200,000, the guaranteed payment of $60,000, long-term capital gain of $30,000, and charitable contributions of $10,000.
slide: reg/12.2/deal/2
[left 50]
doc Page 1 ;; Netted into one total
- Sales | $600,000
- Cost of goods sold | (250,000)
- Wages | (70,000)
- Guaranteed payment | (60,000)
- Depreciation | (20,000)
- (total) Ordinary business income | $200,000
[right]
doc Schedule K ;; Each on its own line
- Ordinary business income | $200,000
- Guaranteed payment | 60,000
- Long-term capital gain | 30,000
- Charitable contributions | 10,000
```

When you review a draft Form 1065, check that nothing with its own partner-level limit or rate (capital gains and losses, charitable contributions, portfolio income, §179 expense) has been netted into ordinary business income, that nondeductible items have not been deducted, and that guaranteed payments are both deducted on page 1 and reported on the receiving partner's K-1. Distributions to partners are never deducted. To practice finding these errors in a draft return and its diagnostic messages, see the [Review Exercise: Forms 1120-S and 1065](./reviewing-forms-1120-s-and-1065.md).

```drawing
id: FIG-REG-00223
# Where does an amount on the draft belong?
text: Three questions, in order. Is it income or an expense? If not, it is not deducted, like a distribution. Does it count for tax? If not, it is listed on Schedule K, for the partners' bases. Does every partner treat it the same way? If not, it is separately stated. With three yes answers, it goes on page 1.
slide: reg/12.2/ask
fork
- Is it income or an expense? | No > Not deducted, like a distribution
- Does it count for tax? | No > On Schedule K, for basis
- Does every partner treat it the same way? | No > Separately stated
- (end) Page 1
```

<MultipleChoice id="MCQ-REG-00696">

Polar Partners, a calendar-year general partnership, reports the following for 2026:

| Item | Amount |
|---|---:|
| Service revenue | \$500,000 |
| Employee wages | 180,000 |
| Guaranteed payment to Sarah for managing the business | 50,000 |
| Rent | 40,000 |
| Regular MACRS depreciation | 30,000 |
| Section 179 expense on new equipment | 20,000 |
| Interest income on a business savings account | 3,000 |
| Charitable contributions | 6,000 |
| Cash distributions to partners | 60,000 |

What amount should Polar Partners report as ordinary business income on its 2026 Form 1065?

- \$140,000
  > This deducts the \$60,000 of distributions. A distribution is a withdrawal of profits the partners are already taxed on, so it is never deductible.
- \$180,000
  > This deducts the \$20,000 of §179 expense on page 1. Section 179 expense is separately stated because its dollar and business income limits apply again at the partner level.
- [o] \$200,000
  > Revenue of \$500,000 less wages, the guaranteed payment, rent, and regular depreciation (\$300,000). The §179 expense, interest, and contributions are separately stated, and distributions are not deductible.
- \$250,000
  > This leaves out the guaranteed payment. A guaranteed payment for services is deductible by the partnership in computing ordinary business income and is ordinary income to Sarah.

Ordinary business income nets the items every partner treats the same way: \$500,000 - \$180,000 - \$50,000 - \$40,000 - \$30,000 = \$200,000. The guaranteed payment is deducted here and also reported to Sarah on her K-1. The §179 expense, the interest income, and the charitable contributions go to Schedule K as separately stated items, and the \$60,000 of distributions reduces the partners' bases but is not a deduction.

```drawing
id: FIG-REG-01001
# Nine amounts go to three places
text: Netted on page 1: Revenue, $500,000; Wages, $180,000; Guaranteed payment, $50,000; Rent, $40,000; Depreciation, $30,000. Alone on Schedule K: Section 179, $20,000; Interest, $3,000; Charity, $6,000. Not a deduction: Distributions, $60,000.
buckets
- Netted on page 1
  - Revenue, $500,000
  - Wages, $180,000
  - Guaranteed payment, $50,000
  - Rent, $40,000
  - Depreciation, $30,000
- Alone on Schedule K
  - Section 179, $20,000
  - Interest, $3,000
  - Charity, $6,000
- Not a deduction
  - Distributions, $60,000
```

</MultipleChoice>

### Nondeductible expenses {/* #nondeductible-expenses */}

<Picture name="game-seats" />

Some of a partnership's costs are not deductible by anyone. They are left out of ordinary business income, and they are not separately stated as deductions either, because no partner can deduct them. The partnership reports them on Schedule K and each K-1 as **nondeductible expenses**, and each partner reduces outside basis by his or her share (the S in BASE). The ones that come up most often are:

- Fines and penalties paid to a government for breaking a law
- Half of the cost of business meals with clients or while traveling
- Meals provided to employees on the business premises for the employer's convenience or through an on-site eating facility (**0% deductible** starting in 2026, even though employees may still exclude them from income)
- Entertainment, such as tickets to sporting events, even when business is discussed
- Political contributions and lobbying costs
- Premiums on life insurance covering a partner or employee when the partnership is the beneficiary

These are the items most often deducted by mistake on a draft Form 1065, so look for them along with the separately stated items.

> **Example:** Polar Partners spends \$8,000 on business meals with clients and \$3,000 on hockey tickets for clients, and it pays a \$2,000 fine to the state for an environmental violation. It deducts \$4,000 of the meals in computing ordinary business income. The other \$4,000 of meals, the \$3,000 of tickets, and the \$2,000 fine, \$9,000 in all, are nondeductible expenses that reduce the partners' bases.

<MultipleChoice id="MCQ-REG-00697">

Bruin Partners, a calendar-year general partnership, reports the following for 2026:

| Item | Amount |
|---|---:|
| Service revenue | \$300,000 |
| Employee wages | 120,000 |
| Office rent | 30,000 |
| Business meals with clients | 10,000 |
| Tickets to hockey games for clients | 6,000 |
| Fine paid to the state for an environmental violation | 2,000 |
| Premiums on life insurance on a partner, with Bruin as beneficiary | 4,000 |

What amount should Bruin Partners report as ordinary business income on its 2026 Form 1065?

- \$128,000
  > This deducts every item in full. The fine, the hockey tickets, the life insurance premiums, and half of the meals are not deductible by the partnership or by the partners.
- \$140,000
  > This deducts all of the meals. Only 50% of the cost of business meals is deductible; the other \$5,000 is a nondeductible expense.
- \$142,000
  > This deducts half of the hockey tickets as if they were meals. Entertainment is not deductible at all, even when it is for clients.
- [o] \$145,000
  > Revenue of \$300,000 less wages, rent, and half of the meals (\$155,000). The tickets, the fine, the premiums, and the other half of the meals are nondeductible.

Ordinary business income is \$300,000 - \$120,000 - \$30,000 - \$5,000 = \$145,000, where \$5,000 is the deductible half of the \$10,000 of meals. The other \$5,000 of meals, the \$6,000 of tickets, the \$2,000 fine, and the \$4,000 of premiums on insurance that benefits Bruin are nondeductible expenses. Bruin reports their \$17,000 total on Schedule K and the K-1s, where it reduces each partner's basis but is never deducted.

```drawing
id: FIG-REG-01002
# Only half of the meals gets through
text: A bar. The last four costs on the list: $22,000: $5,000 (half of meals), $5,000 (other half), $6,000 (hockey tickets), $2,000 (fine) and $4,000 (insurance). The other $17,000 reduces the partners' bases but is never deducted.
stack max=22000 The last four costs on the list: $22,000
- green 5000 $5,000 ;; Half of meals
- (hatch) 5000 $5,000 ;; Other half
- (hatch) 6000 $6,000 ;; Hockey tickets
- (hatch) 2000 $2,000 ;; Fine
- (hatch) 4000 $4,000 ;; Insurance
small The other $17,000 reduces the partners' bases but is never deducted.
```

</MultipleChoice>

### Sales of business property {/* #sales-of-business-property */}

<Picture name="factory-machine" />

When a partnership sells equipment it has used in its business for more than a year, the gain is split by character before anything reaches the K-1. Gain up to the depreciation the partnership has taken is **§1245 depreciation recapture**, which is ordinary income. The partnership computes it on Form 4797 and includes it in ordinary business income, like any other ordinary income of the business. Only the gain above the recapture, which arises when the price exceeds the equipment's original cost, is **§1231 gain**. That part is separately stated, because each partner nets it with his or her own §1231 gains and losses to find out whether it is capital gain or ordinary income. A loss on the sale has no recapture and is a separately stated §1231 loss.

> **Example:** Grizzly Partners sells equipment for \$56,000. It cost \$50,000, and Grizzly has deducted \$30,000 of depreciation, so its adjusted basis is \$20,000 and the gain is \$36,000. The first \$30,000 of gain, equal to the depreciation, is §1245 recapture and is included in ordinary business income. The other \$6,000, the excess of the price over the original cost, is §1231 gain, separately stated on Schedule K and split between Jamie and Sarah on their K-1s.

```drawing
id: FIG-REG-00224
# The gain splits at what the equipment cost
text: A bar in two parts. Of the $36,000 of gain, the $30,000 up to the $50,000 cost is Section 1245 recapture, which goes on page 1, and the $6,000 above the cost is Section 1231 gain, which goes on Schedule K.
slide: reg/12.2/pairs/3
stack max=36000 $56,000 - $20,000 = $36,000 of gain
- gray 30000 $30,000, up to the $50,000 cost ;; Section 1245 recapture: page 1
- green 6000 $6,000 ;; Section 1231: // Schedule K
```

<MultipleChoice id="MCQ-REG-00698">

Black Bear Partners has \$90,000 of ordinary business income for 2026 before considering the sale of a machine it had used in its business for four years. The machine cost \$40,000, had \$25,000 of depreciation deducted on it, and sold for \$44,000. Black Bear also earned \$3,000 of interest on a savings account. What amount should Black Bear report as ordinary business income on its 2026 Form 1065?

- \$90,000
  > This separately states the whole \$29,000 gain as §1231 gain. The part of the gain equal to the \$25,000 of depreciation is ordinary recapture, which belongs in ordinary business income.
- \$94,000
  > This reverses the two parts of the gain. The \$25,000 of recapture is ordinary income in ordinary business income, and only the \$4,000 above the machine's cost is separately stated §1231 gain.
- [o] \$115,000
  > The \$90,000 plus the \$25,000 of §1245 recapture. The remaining \$4,000 of gain is separately stated as §1231 gain, and the interest is separately stated as portfolio income.
- \$119,000
  > This includes the whole \$29,000 gain. Only the recapture is ordinary income; the \$4,000 by which the price exceeds the cost is §1231 gain, which is separately stated.

The machine's adjusted basis is \$40,000 - \$25,000 = \$15,000, so the gain is \$44,000 - \$15,000 = \$29,000. Gain up to the \$25,000 of depreciation taken is §1245 recapture, ordinary income that is included in ordinary business income: \$90,000 + \$25,000 = \$115,000. The other \$4,000 is §1231 gain, reported on Schedule K as a separately stated item, and the \$3,000 of interest is separately stated as portfolio income.

</MultipleChoice>

---

## Guaranteed payments {/* #guaranteed-payments */}

A **guaranteed payment** is a payment to a partner for services or for the use of capital, determined **without regard** to the partnership's income.

| Aspect | Treatment |
|--------|-----------|
| To the **partnership** | Deductible as an ordinary business expense (reduces ordinary income) |
| To the **receiving partner** | **Ordinary income**, whether or not the partnership has income |
| Self-employment tax | Payments for **services** are **subject to SE tax** for every partner; payments for the **use of capital** are too for a **general partner**, but not for a limited partner |
| Timing | Included in the partner's tax year in which the partnership's tax year ends |

Schedule K separates guaranteed payments for **services** (line 4a) from guaranteed payments for the **use of capital** (line 4b) because the difference matters for a limited partner's self-employment tax. A guaranteed payment for the use of capital is, for example, a fixed annual return on what a partner put in, owed whatever the profit. Both kinds are deductible by the partnership and ordinary income to the partner. In a partnership that carries on a business, both are also self-employment income to a **general partner**. A **limited partner** owes self-employment tax only on the payments for services.

> **Example:** Jamie receives the \$60,000 guaranteed payment from Grizzly Partners for management services. Grizzly Partners deducts the \$60,000. Jamie reports \$60,000 of ordinary income, and it is self-employment income to her, even if Grizzly Partners has a loss for the year.

The payment comes out before the partners split anything. Without it, Grizzly's ordinary business income would have been \$260,000, and Jamie and Sarah would each have reported \$130,000. With it, they split \$200,000, and \$30,000 of the income has moved from Sarah to Jamie.

```drawing
id: FIG-REG-00225
# Jamie's payment comes out first
text: Two bars on one scale. Jamie's ordinary income is $160,000: the $60,000 guaranteed payment and $100,000, half of the $200,000 that is left. Sarah's is $100,000, the other half.
slide: reg/12.3/good/2
stack max=160000 Jamie's ordinary income: $160,000
- green 60000 $60,000 ;; Guaranteed payment
- gray 100000 $100,000 ;; Half of $200,000
stack max=160000 Sarah's ordinary income: $100,000
- gray 100000 $100,000 ;; Half of $200,000
```

The partner goes by the partnership's year, not by the date of the check. Say that Grizzly Partners uses the accrual method and pays Jamie \$5,000 a month, and that her pay for December 2026 arrives in January 2027. Grizzly deducts it in 2026, so Jamie reports it in 2026. If Grizzly instead had a tax year that ended on June 30, 2027, all of the pay that it deducted for that year, from July 2026 on, would be on Jamie's 2027 return.

:::tip[Guaranteed Payments vs. Distributions]

Guaranteed payments are compensation: deductible by the partnership and income to the partner. A **distribution** is a withdrawal of the partner's share of profits or capital: it is not deductible, is not separately taxed (the partner was already taxed on the income), and reduces outside basis. Expect a question that tests the difference.

:::

The name that the ledger gives a payment does not settle which one it is. The partnership agreement does. Ask whether the partner is owed the money even if there is no profit:

- **An advance on a partner's share of the profit,** such as \$2,500 a month that is taken off the partner's share at the end of the year, is not owed without a profit. It is a distribution, even if the ledger calls it pay.
- **"Interest" on what a partner put in,** such as 5% a year on a \$200,000 contribution, with or without a profit, is a guaranteed payment for the use of capital. The partner did not lend that money, so the payment does not go on the partnership's interest line. (Interest on a real loan from a partner to the partnership is ordinary interest.)

A few words in the agreement can move income from one partner to another, as the worked review of [Sloth Bear Chairs](./reviewing-forms-1120-s-and-1065.md#a-second-review-sloth-bear-chairs-form-1065) shows.

<RealExample logos="goldman-sachs" title="Distributions, not guaranteed payments">

<Picture name="bank" />

Goldman Sachs shows the distribution side of that difference. It was a partnership until May 7, 1999, when it became a corporation and sold shares to the public. Until then, on its books, what it paid the limited partners who shared in its profits was "accounted for as distributions of partners' capital rather than as compensation expense" ([1999 Form S-1](https://www.sec.gov/Archives/edgar/data/0000886982/000095012399009951/0000950123-99-009951.txt)). Those were distributions, not guaranteed payments, so they did not reduce the firm's income. Once it was a corporation, the same people's pay became an expense.

</RealExample>

<MultipleChoice id="MCQ-REG-00699">

Kodiak Partners, a general partnership, pays Jordan a \$70,000 guaranteed payment for managing the business in 2026. Before deducting that payment, Kodiak's 2026 ordinary business income is \$50,000. Jordan has a 40% share of every item other than the guaranteed payment, works full time in the business, and has enough basis and amount at risk to absorb any loss. What net amount of ordinary income from Kodiak does Jordan report for 2026?

- \$20,000
  > This treats the guaranteed payment as a distribution, giving Jordan only 40% of the \$50,000. A guaranteed payment is deductible by the partnership and is ordinary income to Jordan.
- [o] \$62,000
  > The guaranteed payment turns ordinary business income into a \$20,000 loss, of which Jordan's 40% share is \$8,000. He reports the \$70,000 payment less his \$8,000 share of the loss.
- \$70,000
  > This reports the guaranteed payment but ignores Jordan's 40% share of the \$20,000 loss that the payment creates.
- \$90,000
  > This adds the guaranteed payment to 40% of the \$50,000 without deducting the payment at the partnership level. Kodiak deducts it, which turns its income into a loss.

A guaranteed payment is ordinary income to the partner whether or not the partnership has income, and it is deductible in computing ordinary business income. Kodiak's ordinary business income is \$50,000 - \$70,000 = (\$20,000), and Jordan's 40% share is an \$8,000 loss. Jordan reports \$70,000 of guaranteed payment income and an \$8,000 ordinary loss, a net \$62,000. The other partners share the remaining \$12,000 of loss.

```drawing
id: FIG-REG-01003
# Jordan's own pay creates a loss to share
text: Bars to compare. Jordan's guaranteed payment: $70,000: $50,000 (covered by Kodiak's income) and $20,000 (Kodiak's loss). Who takes the $20,000 loss: $8,000 (Jordan) and $12,000 (the others). Jordan reports $70,000 - $8,000 = $62,000.
stack max=70000 Jordan's guaranteed payment: $70,000
- gray 50000 $50,000 ;; Covered by Kodiak's income
- dark 20000 $20,000 ;; Kodiak's loss
stack max=70000 Who takes the $20,000 loss
- green 8000 $8,000 ;; Jordan
- gray 12000 $12,000 ;; The others
small Jordan reports $70,000 - $8,000 = $62,000.
```

</MultipleChoice>

### Health insurance premiums paid for a partner {/* #health-insurance-premiums-paid-for-a-partner */}

A partner is not an employee of the partnership, so the exclusion an employee gets for health insurance paid by an employer does not apply. When a partnership pays accident and health insurance premiums for a partner in return for services, without regard to its income, the premiums are a **guaranteed payment**. The partnership deducts them in computing ordinary business income, and the partner includes them in gross income and in self-employment income, along with any other guaranteed payment.

<Picture name="doctor" />

The partner usually gets the income tax back through the **self-employed health insurance deduction**, an adjustment in computing AGI. The deduction cannot exceed the partner's earned income from the partnership, and it is not allowed for any month in which the partner could join a subsidized health plan offered by an employer of the partner or of the partner's spouse. A partner who cannot take it may count the premiums only as a medical expense, deductible as an itemized deduction to the extent his or her medical expenses exceed 7.5% of AGI. Either way, the deduction does not reduce self-employment income, so the premiums still bear self-employment tax.

> **Example:** Grizzly Partners pays \$12,000 of health insurance premiums for Jamie for her services, on top of her \$60,000 guaranteed payment. Grizzly deducts both, and Jamie's K-1 shows \$72,000 of guaranteed payments, all of it gross income and self-employment income to her. She has no other coverage available, so she also deducts the \$12,000 in computing AGI, which offsets the \$12,000 of premiums included in her income.

<MultipleChoice id="MCQ-REG-00700">

For her services in 2026, and without regard to its income, Grizzly Partners pays Sarah, a general partner with no other health coverage available, a \$40,000 guaranteed payment and \$9,000 of health insurance premiums. After deducting both, Grizzly has ordinary business income of \$180,000, and Sarah's share is 50%. What amount should Sarah include in gross income from Grizzly, and what amount may she deduct for the health insurance in computing AGI, respectively?

- \$130,000; \$0
  > This treats the premiums as a tax-free employee benefit. A partner is not an employee, so premiums paid for her services are a guaranteed payment included in her gross income.
- \$130,000; \$9,000
  > This deducts the premiums without first including them in income. They are a guaranteed payment, so they are gross income before the self-employed health insurance deduction offsets them.
- \$139,000; \$0
  > The income is right, but Sarah may also deduct the premiums as self-employed health insurance, because she has no subsidized employer plan available and enough earned income from Grizzly.
- [o] \$139,000; \$9,000
  > Her \$90,000 share of ordinary business income, the \$40,000 guaranteed payment, and the \$9,000 of premiums are gross income, and the premiums are deductible as self-employed health insurance.

Grizzly deducts the premiums as a guaranteed payment, so Sarah's gross income from Grizzly is her \$90,000 share of ordinary business income (50% × \$180,000), her \$40,000 guaranteed payment, and the \$9,000 of premiums, or \$139,000. Because she is not eligible for any subsidized employer plan and her earned income from Grizzly exceeds the premiums, she deducts the \$9,000 as self-employed health insurance in computing AGI. That deduction does not reduce her self-employment income, which includes the premiums.

```drawing
id: FIG-REG-01004
# The premiums go in, and then come out
text: A running total: Half of the income, $90,000; guaranteed payment, plus $40,000; premiums: income, plus $9,000; premiums: deduction, minus $9,000; in AGI, $130,000. Gross income from Grizzly is $139,000, before the deduction.
bridge h=360 min=60000 $
- (start) Half of // the income | 90000
- Guaranteed // payment | +40000
- Premiums: // income | +9000
- Premiums: // deduction | -9000
- (total) In AGI | 130000
small The columns start at $60,000. Gross income from Grizzly is $139,000, before the deduction.
[phone]
table | Amount
- Half of the income | $90,000
- Guaranteed payment | 40,000
- Premiums: income | 9,000
- Premiums: deduction | (9,000)
- (total) In AGI | $130,000
small Gross income from Grizzly is $139,000, before the deduction.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00701">

In 2026, Kodiak Partners pays \$8,000 of health insurance premiums for Jordan, a general partner, in return for his services. Jordan's spouse works for Bear Co., which offers a subsidized family plan that Jordan could have joined for all of 2026 but declined. Which of the following describes how Jordan treats the \$8,000 on his 2026 return?

- He excludes it from gross income as an employer-paid health benefit.
  > A partner is not an employee, so the exclusion for employer-paid health coverage does not apply. Premiums paid for a partner's services are a guaranteed payment, included in gross income.
- He includes it in gross income and deducts it in computing AGI.
  > That is the self-employed health insurance deduction, which is not allowed for any month in which Jordan could join a subsidized plan offered by his spouse's employer.
- He includes it in gross income and may not deduct it in any way.
  > Losing the self-employed health insurance deduction does not make the premiums nondeductible. They pay for medical insurance, so they are a medical expense.
- [o] He includes it in income and may deduct it as a medical expense.
  > The premiums are a guaranteed payment included in his income. Because he could join his spouse's subsidized plan, they count only as an itemized medical expense.

Health insurance premiums a partnership pays for a partner's services, without regard to its income, are a guaranteed payment: Kodiak deducts them, and Jordan includes the \$8,000 in gross income and in self-employment income. The self-employed health insurance deduction is not allowed for any month in which he is eligible for a subsidized plan maintained by an employer of his spouse, and he was eligible all year. He may still add the premiums to his other medical expenses, which are deductible as an itemized deduction to the extent they exceed 7.5% of his AGI.

</MultipleChoice>

---

## Organizational and start-up costs {/* #organizational-and-start-up-costs */}

A partnership may **deduct up to \$5,000** of organizational expenditures in the year it begins business and **amortize the rest over 180 months**. The same rule applies separately to **start-up costs**. Each \$5,000 deduction is **reduced dollar for dollar** once that category's total costs exceed **\$50,000**. These amounts are fixed by statute.

| Cost Type | Examples | Treatment |
|-----------|----------|-----------|
| **Organizational** | Legal fees for drafting the partnership agreement, filing fees, accounting fees for setting up the books | Up to \$5,000 deducted; rest over 180 months |
| **Start-up** | Market research, advertising before operations begin, training employees | Up to \$5,000 deducted; rest over 180 months |
| **Syndication** | Commissions and fees for selling partnership interests | **Never deductible or amortizable** (capitalized) |

> **Example:** Grizzly Partners incurs \$3,500 of organizational costs and \$52,000 of start-up costs. It deducts all \$3,500 of organizational costs. For start-up costs, the \$5,000 deduction is reduced by \$2,000 (\$52,000 - \$50,000), so it deducts \$3,000 and amortizes the remaining \$49,000 over 180 months.

<MultipleChoice id="MCQ-REG-00702">

Panda Partners, a calendar-year general partnership, began business on July 1, 2026. Before then it paid \$5,000 of legal fees to draft its partnership agreement and \$3,000 of accounting fees to set up its books. It also paid \$48,000 of commissions and fees to sell partnership interests to investors. It had no start-up costs. What is Panda's 2026 deduction for these costs?

- \$267
  > This amortizes all \$8,000 of organizational costs over 180 months without the first-year deduction. The first \$5,000 is deducted in the year business begins.
- \$1,867
  > This treats the \$48,000 of syndication costs as organizational costs, so the \$56,000 total wipes out the first-year deduction and is all amortized (\$56,000 ÷ 180 × 6). Syndication costs are capitalized and never deducted.
- \$5,000
  > This takes the first-year deduction but no amortization. The remaining \$3,000 is amortized from July, when Panda began business.
- [o] \$5,100
  > Organizational costs are \$8,000: \$5,000 is deducted, and the remaining \$3,000 is amortized for 6 months: \$3,000 ÷ 180 × 6 = \$100.

The legal fees for the partnership agreement and the accounting fees for setting up the books are organizational costs, \$8,000 in total. That is under \$50,000, so Panda deducts the full \$5,000 in 2026 and amortizes the remaining \$3,000 over 180 months starting in July: \$3,000 ÷ 180 × 6 = \$100. The total deduction is \$5,100. The \$48,000 of commissions and fees for selling interests are syndication costs, which are capitalized and never deductible or amortizable.

</MultipleChoice>

---

## Qualified business income (QBI) deduction {/* #qualified-business-income-qbi-deduction */}

<Picture name="gerald-mail" />

Partners may claim the **§199A QBI deduction** of up to **20%** of the qualified business income that flows through from the partnership. OBBBA made the deduction permanent. It is computed on each partner's own return, using QBI, W-2 wage, and property information from the K-1. A partner's **guaranteed payments are not QBI**.

For partners with taxable income above the threshold, the deduction can be limited by the W-2 wages the partnership paid, by the unadjusted basis of its qualified property, and by whether the business is a **specified service trade or business (SSTB)**. See [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md) for the full computation.

> **Example:** Jamie's share of Grizzly Partners' qualified business income is \$100,000 (her \$60,000 guaranteed payment is not QBI), and her taxable income is below the threshold. Her QBI deduction is 20% × \$100,000 = **\$20,000** (assuming 20% of her taxable income is at least that much), claimed on her own return.

<MultipleChoice id="MCQ-REG-00703">

Sarah, who is single, is a general partner in Grizzly Partners, which is not a specified service trade or business. Her 2026 Schedule K-1 shows \$90,000 of ordinary business income, a \$40,000 guaranteed payment for services, and \$10,000 of long-term capital gain. Her taxable income before the QBI deduction, including the gain, is \$150,000, below the threshold for the W-2 wage and property limits. Disregard self-employment tax. What is Sarah's QBI deduction?

- [o] \$18,000
  > Only the \$90,000 share of ordinary business income is QBI: 20% × \$90,000 = \$18,000, which is less than the overall limit of 20% × (\$150,000 - \$10,000) = \$28,000.
- \$20,000
  > This counts the long-term capital gain as QBI. Capital gains are investment items, not qualified business income.
- \$26,000
  > This counts the guaranteed payment as QBI (20% × \$130,000). Guaranteed payments are compensation for services and are excluded.
- \$28,000
  > This is the overall limit, 20% of taxable income after subtracting net capital gain. The deduction is the lesser of 20% of QBI and that limit.

Below the threshold, the QBI deduction is the lesser of 20% of qualified business income and 20% of taxable income minus net capital gain. Sarah's QBI is her \$90,000 share of ordinary business income; the guaranteed payment and the capital gain are excluded. Twenty percent of QBI is \$18,000, and the overall limit is 20% × (\$150,000 - \$10,000) = \$28,000, so her deduction is \$18,000, claimed on her own Form 1040.

```drawing
id: FIG-REG-01005
# One of the three K-1 amounts is QBI
text: A bar. Sarah's K-1: $140,000: $90,000 (QBI: her share of business income), $40,000 (payment for services) and $10,000 (gain). 20% of $90,000 is $18,000.
stack max=140000 Sarah's K-1: $140,000
- green 90000 $90,000 ;; QBI: her share of business income
- (hatch) 40000 $40,000 ;; Payment for services
- (hatch) 10000 $10,000 ;; Gain
small 20% of $90,000 is $18,000.
```

</MultipleChoice>

---

## Partner's tax basis (outside basis) {/* #partners-tax-basis-outside-basis */}

### The BASE mnemonic {/* #the-base-mnemonic */}

:::tip[BASE: Memorize This]

| Letter | Component |
|--------|-----------|
| **B** | **Beginning** tax basis |
| **A** | **Add**: contributions, all income items (ordinary, separately stated, and tax-exempt), and any increase in the partner's share of partnership liabilities |
| **S** | **Subtract**: distributions, all losses and deductions, nondeductible expenses (for example, the disallowed 50% of meals, and penalties), and any decrease in the partner's share of partnership liabilities |
| **E** | **Ending** tax basis (never below zero) |

:::

<Picture name="loan" />

A partner's share of **partnership liabilities**, recourse and nonrecourse, is part of basis. An increase in that share is treated as a cash contribution, and a decrease is treated as a **cash distribution**, which can trigger gain if it exceeds basis. This is the most important difference from an S corporation, where entity-level debt never adds to a shareholder's basis.

**Example: outside basis computation.** Sarah contributes \$40,000 of cash to Grizzly Partners for a 50% interest. The partnership borrows \$100,000 from a bank, and Sarah's share of that liability is \$50,000, so her initial outside basis is \$90,000. During the year, the partnership earns \$60,000 of ordinary income and \$10,000 of tax-exempt interest and distributes \$20,000 of cash to Sarah.

| Adjustment | Amount |
|-----------|-------:|
| Beginning basis (\$40,000 cash + \$50,000 share of liabilities) | \$90,000 |
| + Share of ordinary income (50%) | \$30,000 |
| + Share of tax-exempt income (50%) | \$5,000 |
| - Cash distribution | (\$20,000) |
| **Ending outside basis** | **\$105,000** |

If the partnership later repays \$40,000 of the loan, Sarah's share of liabilities falls by \$20,000. That decrease is a deemed cash distribution that reduces her basis to \$85,000.

<MultipleChoice id="MCQ-REG-00704">

At January 1, 2026, Jamie's outside basis in Grizzly Partners is \$40,000, which includes her \$10,000 share of partnership liabilities. Her 2026 Schedule K-1 shows the following:

| Item | Amount |
|---|---:|
| Share of ordinary business income | \$28,000 |
| Share of tax-exempt interest | 2,000 |
| Share of nondeductible expenses | 1,000 |
| Cash distributions | 30,000 |
| Share of partnership liabilities at December 31 | 16,000 |

What is Jamie's outside basis at December 31, 2026?

- \$39,000
  > This ignores the \$6,000 increase in Jamie's share of partnership liabilities, which is treated as a cash contribution and adds to basis.
- \$43,000
  > This leaves out the tax-exempt interest. Tax-exempt income increases basis; otherwise the partner would pay tax on it later, as extra gain when the interest is sold.
- [o] \$45,000
  > \$40,000 + \$28,000 + \$2,000 + \$6,000 increase in her liability share - \$30,000 distributed - \$1,000 of nondeductible expenses.
- \$55,000
  > This adds the full \$16,000 year-end share of liabilities. The beginning basis already includes \$10,000 of that share, so only the \$6,000 increase is added.

Using BASE: beginning basis of \$40,000; add ordinary income of \$28,000, tax-exempt interest of \$2,000, and the \$6,000 increase in her share of liabilities (from \$10,000 to \$16,000); subtract the \$30,000 distribution and \$1,000 of nondeductible expenses. Ending basis is \$45,000. The distribution is tax free because it does not exceed her basis before it.

```drawing
id: FIG-REG-01006
# New debt counts like cash that Jamie puts in
text: A running total: January 1, $40,000; income, plus $28,000; tax-exempt interest, plus $2,000; more debt, plus $6,000; cash received, minus $30,000; costs not deducted, minus $1,000; dec. 31, $45,000.
bridge h=380 $
- (start) January 1 | 40000
- Income | +28000
- Tax-exempt // interest | +2000
- More debt | +6000
- Cash // received | -30000
- Costs not // deducted | -1000
- (total) Dec. 31 | 45000
[phone]
table | Amount
- January 1 | $40,000
- Income | 28,000
- Tax-exempt interest | 2,000
- More debt | 6,000
- Cash received | (30,000)
- Costs not deducted | (1,000)
- (total) Dec. 31 | $45,000
```

</MultipleChoice>

### Guaranteed payments and outside basis {/* #guaranteed-payments-and-outside-basis */}

A guaranteed payment paid in cash leaves the receiving partner's outside basis where it was. It is not a distribution, because the partnership pays it as compensation, as it would pay an outsider, so it is not subtracted. Nor is it one of the income items that BASE adds, because it never becomes part of the partnership's income: the partnership deducts it. Its only effect on basis is indirect. The deduction lowers ordinary business income, and so lowers every partner's share of the income that increases basis.

> **Example:** At the start of the year, Jamie's outside basis in Grizzly Partners is \$50,000. Grizzly pays her a \$60,000 guaranteed payment, and her 50% share of ordinary business income, after deducting that payment, is \$100,000. She also withdraws \$40,000 of cash as a distribution. Her ending basis is \$50,000 + \$100,000 - \$40,000 = **\$110,000**. The \$60,000 guaranteed payment is ordinary income to her, but it is neither added to nor subtracted from her basis.

<MultipleChoice id="MCQ-REG-00705">

At January 1, 2026, Lee, the general partner of Sun Bear Partners, has an outside basis of \$45,000. For 2026, he receives a \$30,000 guaranteed payment for managing the business and \$50,000 of cash distributions. His Schedule K-1 shows \$60,000 of ordinary business income, after guaranteed payments, and \$12,000 of long-term capital gain. His share of partnership liabilities did not change. What is Lee's outside basis at December 31, 2026?

- \$37,000
  > This subtracts the guaranteed payment as if it were a distribution. It is compensation for Lee's services, taxed to him as ordinary income, and it does not reduce his basis.
- \$55,000
  > This leaves out Lee's share of the long-term capital gain. Separately stated income items increase basis just as ordinary business income does.
- [o] \$67,000
  > \$45,000 + \$60,000 share of ordinary business income + \$12,000 share of capital gain - \$50,000 of distributions. The guaranteed payment has no direct effect on basis.
- \$97,000
  > This adds the guaranteed payment as an income item. Sun Bear deducted it, so it is not part of the partnership income that flows through and increases basis.

Using BASE: beginning basis of \$45,000, plus Lee's \$60,000 share of ordinary business income and his \$12,000 share of long-term capital gain, less the \$50,000 of distributions, is \$67,000. The \$30,000 guaranteed payment is ordinary income to Lee, but it is neither a distribution nor part of the income that passes through to the partners, so it does not change his basis. It affects basis only by reducing the ordinary business income that every partner shares.

```drawing
id: FIG-REG-01007
# What is income to Lee does not always change his basis
text: A table. Share of business income, In his income: $60,000; In his basis: $60,000. Long-term capital gain, In his income: 12,000; In his basis: 12,000. Guaranteed payment, In his income: 30,000; In his basis: 0. Cash distributions, In his income: 0; In his basis: (50,000). Total, In his income: $102,000; In his basis: $22,000. $45,000 + $22,000 = $67,000.
table | In his income | In his basis
- Share of business income | $60,000 | $60,000
- Long-term capital gain | 12,000 | 12,000
- Guaranteed payment | 30,000 | __0__
- Cash distributions | __0__ | (50,000)
- (total) Total | $102,000 | $22,000
small $45,000 + $22,000 = $67,000
[phone]
table | Income | Basis
- Business income | $60,000 | $60,000
- Capital gain | 12,000 | 12,000
- Payment for services | 30,000 | __0__
- Cash | __0__ | (50,000)
- (total) Total | $102,000 | $22,000
small $45,000 + $22,000 = $67,000
```

</MultipleChoice>

---

## Limits on deducting partnership losses {/* #limits-on-deducting-partnership-losses */}

A partner can deduct passed-through losses only to the extent of **outside basis**. Losses above basis are **suspended** and carry forward indefinitely until the partner has more basis, from contributions, income allocations, or a larger share of liabilities.

:::warning[Losses Lost on Disposal]

Losses suspended for lack of basis are **lost** if the partner sells or otherwise disposes of the interest before restoring basis. They cannot be deducted on the final return.

:::

> **Example:** Jamie's outside basis in Grizzly Partners is \$15,000, and her share of the year's ordinary loss is \$22,000. She deducts \$15,000, reducing her basis to zero, and the remaining \$7,000 is suspended. If she sells her interest next year without restoring basis, the \$7,000 is never deductible.

<Picture name="hurdles" />

Order matters within the year. Outside basis is first increased by the year's income items and any increase in the partner's share of liabilities, then reduced by distributions, including deemed distributions from a decrease in liabilities, and by the partner's share of nondeductible expenses, such as fines. Losses come last. They are deductible only against the basis that remains, so a distribution or a nondeductible expense in a loss year can push part of the loss into the suspended carryforward.

In the example, suppose that Jamie had also taken a \$5,000 cash distribution during the year. It would have used up \$5,000 of her \$15,000 of basis first. She could then have deducted only \$10,000 of the loss, and \$12,000 would have been suspended.

```drawing
id: FIG-REG-00226
# A distribution crowds out part of the loss
text: Two bars for Jamie's $22,000 share of the loss. With no distribution, she deducts $15,000 and $7,000 is suspended. With a $5,000 distribution, she deducts $10,000 and $12,000 is suspended.
slide: reg/12.4/two/5
stack max=22000 With no distribution
- green 15000 $15,000 ;; Deducted
- (hatch) 7000 $7,000 ;; Suspended
stack max=22000 With a $5,000 distribution
- green 10000 $10,000 ;; Deducted
- (hatch) 12000 $12,000 ;; Suspended
```

The timing of a distribution can matter for the same reason. Say that Ruby starts 2028 with a \$36,000 basis in Honey Partners. Her share of the year's loss is \$30,000, and her share of a nondeductible fine is \$2,000. If she takes \$14,000 of cash in December, she has room for only \$20,000 of the loss. If she waits until January 2029, she has room for \$34,000 and deducts all of it, which leaves her a basis of \$4,000. The cash is then tested against her basis for 2029, so waiting helps only if that year gives her enough basis to cover it.

A loss that passes the basis test must then clear the at-risk limit, the passive activity limit, and the excess business loss limit (\$256,000 single / \$512,000 MFJ for 2026; \$264,000 / \$528,000 for 2027), in that order. See [Loss Limitations](../taxation-of-individuals/loss-limitations.md).

<MultipleChoice id="MCQ-REG-00706">

At January 1, 2026, Jamie's outside basis in Grizzly Partners, a general partnership, is \$12,000. For 2026, her Schedule K-1 shows a \$30,000 share of ordinary loss and \$5,000 of cash distributions, and her share of partnership liabilities rose by \$8,000 during the year. Before the at-risk, passive activity, and excess business loss limits, what amount of the ordinary loss may Jamie deduct for 2026?

- \$7,000
  > This leaves out the \$8,000 increase in Jamie's share of partnership liabilities, which is treated as a cash contribution and increases her basis.
- \$12,000
  > This limits the loss to beginning basis, ignoring both the increase in liabilities and the distribution.
- [o] \$15,000
  > Basis available for the loss is \$12,000 + \$8,000 increase in liabilities - \$5,000 distribution = \$15,000. The other \$15,000 of loss is suspended.
- \$20,000
  > This deducts the loss before reducing basis for the distribution. Distributions reduce basis first, and losses are allowed only against what remains.

Jamie's basis is increased by the \$8,000 increase in her share of liabilities and reduced by the \$5,000 distribution before the loss is applied: \$12,000 + \$8,000 - \$5,000 = \$15,000. She deducts \$15,000 of the \$30,000 loss, bringing her basis to zero, and the remaining \$15,000 is suspended until she has more basis. Because the distribution did not exceed her basis before it, it is tax free.

```drawing
id: FIG-REG-01008
# New debt makes room for the loss, and cash takes some away
text: A running total: January 1, $12,000; more debt, plus $8,000; cash received, minus $5,000; room for the loss, $15,000. Jamie's loss is $30,000, so the other $15,000 waits.
bridge h=360 $
- (start) January 1 | 12000
- More debt | +8000
- Cash // received | -5000
- (total) Room for // the loss | 15000
small Jamie's loss is $30,000, so the other $15,000 waits.
[phone]
table | Amount
- January 1 | $12,000
- More debt | 8,000
- Cash received | (5,000)
- (total) Room for the loss | $15,000
small Jamie's loss is $30,000, so the other $15,000 waits.
```

</MultipleChoice>

### One partner's basis over four years {/* #one-partners-basis-over-four-years */}

<Picture name="water-slide" />

Outside basis is a running balance, so each year starts where the last one ended. Judy and Ira are general partners in Brown Bear Partners, which runs a water park, and each has half. These are Judy's shares and the cash that she takes out:

- **2026:** Judy puts in \$30,000 of cash, and the park borrows \$20,000. Her K-1 shows \$20,000 of ordinary business income, \$2,000 of tax-exempt interest, and \$2,000 of nondeductible expenses. She takes out \$10,000.
- **2027:** Her share of the loss is \$60,000, and her share of the debt goes up by \$5,000. She takes out \$15,000.
- **2028:** Her share of the income is \$35,000, and her share of the debt goes down by \$5,000.
- **2029:** Her share of the income is \$5,000. The park pays off its loans, so her last \$10,000 of debt is gone, and she takes out \$13,000.

| Judy's basis | 2026 | 2027 | 2028 | 2029 |
|---|---:|---:|---:|---:|
| Beginning | \$0 | \$50,000 | \$0 | \$10,000 |
| Cash put in, income, and new debt | 62,000 | 5,000 | 35,000 | 5,000 |
| Cash taken out, and debt that is gone | (10,000) | (15,000) | (5,000) | (23,000) |
| Nondeductible expenses | (2,000) | 0 | 0 | 0 |
| Losses deducted | 0 | (40,000) | (20,000) | 0 |
| Gain | 0 | 0 | 0 | 8,000 |
| **Ending** | **\$50,000** | **\$0** | **\$10,000** | **\$0** |

```drawing
id: FIG-REG-01407
# Judy's basis stops at zero twice
text: Judy's basis at the end of each year. In 2026, $50,000. In 2027, $0, and $20,000 of the loss is suspended. In 2028, $10,000, after she deducts the suspended loss. In 2029, $0, and $8,000 is gain.
slide: reg/12.4/all
columns h=340 $
- (legend) gray Judy's basis at the end of the year
- 2026 | 50000
- 2027: $20,000 // of loss waits | 0
- 2028: the old // loss fits | 10000
- 2029: $8,000 // is gain | 0
```

In 2027, Judy has room for only \$40,000 of the loss, so \$20,000 is suspended. In 2028, the new income makes room for it, and Judy's net income from the park is \$35,000 - \$20,000 = \$15,000. In 2029, \$23,000 comes out of a basis of \$15,000, and the other \$8,000 is gain. (This assumes that her losses also clear the limits that come after basis.)

Judy cannot choose the order. If the 2027 loss went first, she would deduct \$55,000 of it, and then no basis would be left, so all \$15,000 of her cash would be gain. The cash goes first, so it is tax free, and she deducts \$40,000. If she had left the cash in the partnership, she could have deducted \$55,000, and only \$5,000 would have been suspended.

---

## Self-employment tax {/* #self-employment-tax */}

A general partner's distributive share of ordinary business income is **self-employment income**, and so are the partner's guaranteed payments, whether for **services** or for the **use of capital**. A **limited partner's** distributive share is generally not self-employment income, and neither is a guaranteed payment to a limited partner for the use of capital. Guaranteed payments to a limited partner for services still are.

In the Grizzly Partners example, Jamie's self-employment income is her \$100,000 share of ordinary business income plus her \$60,000 guaranteed payment, or \$160,000, and Sarah's is her \$100,000 share. Their shares of the capital gain are not self-employment income.

<MultipleChoice id="MCQ-REG-00707">

Lee, the general partner of Sun Bear Partners, a limited partnership, has a 60% share of every item and a \$30,000 guaranteed payment for managing it. Dana, a limited partner, has a 40% share and a \$10,000 guaranteed payment for bookkeeping. For 2026, Sun Bear has \$100,000 of ordinary business income after these payments and a \$20,000 long-term capital gain. What are Lee's and Dana's 2026 self-employment income from Sun Bear, respectively?

- \$30,000; \$10,000
  > This counts only the guaranteed payments. A general partner's distributive share of ordinary business income is also self-employment income.
- \$60,000; \$0
  > This leaves out both guaranteed payments. A guaranteed payment for services is self-employment income to the partner who receives it.
- \$90,000; \$0
  > This excludes Dana's guaranteed payment because she is a limited partner. A limited partner's distributive share is excluded, but a guaranteed payment for services is still self-employment income.
- [o] \$90,000; \$10,000
  > Lee has his \$60,000 share of ordinary business income plus his \$30,000 guaranteed payment, and Dana has only her \$10,000 guaranteed payment for services.

A general partner's self-employment income is his distributive share of ordinary business income plus guaranteed payments for services: Lee's is 60% × \$100,000 + \$30,000 = \$90,000. A limited partner's distributive share is generally not self-employment income, but a guaranteed payment for services is, so Dana's is \$10,000. Neither partner's share of the capital gain is self-employment income.

```drawing
id: FIG-REG-01009
# Profit counts as Lee's work, but not as Dana's
text: Bars to compare. Lee, the general partner: $60,000 (60% of business income) and $30,000 (payment for managing). Dana, a limited partner: $40,000 (40% of business income) and $10,000 (payment for bookkeeping).
stack max=90000 Lee, the general partner
- green 60000 $60,000 ;; 60% of business income
- green 30000 $30,000 ;; Payment for managing
stack max=90000 Dana, a limited partner
- (hatch) 40000 $40,000 ;; 40% of business income
- green 10000 $10,000 ;; Payment for bookkeeping
```

</MultipleChoice>

### Items that are not self-employment income {/* #items-that-are-not-self-employment-income */}

<Picture name="apartments" />

A general partner's self-employment income comes from the partnership's trade or business, not from everything on the K-1. Even for a general partner who works full time in the business, three kinds of income are left out:

- Rents from real estate, unless the partnership is a real estate dealer or provides hotel-type services
- Interest and dividends on the partnership's investments
- Gains and losses on sales of property other than inventory: capital gains, §1231 gains, and the §1245 recapture included in ordinary business income

Losses count, too. A general partner's share of an ordinary business loss reduces self-employment income, so it offsets a guaranteed payment for services or the partner's profit from another business, such as a sole proprietorship. The net amount is then multiplied by 92.35%, as for a sole proprietor, to find net earnings from self-employment. The 7.65% that this leaves out stands for the half of the tax that an employer would pay.

> **Example:** Jordan, a general partner in Kodiak Partners, receives a \$70,000 guaranteed payment for services. His share of Kodiak's ordinary business loss after deducting that payment is \$8,000. His K-1 also shows a \$5,000 share of net rental real estate income and a \$1,000 share of interest.
>
> - **Self-employment income:** \$70,000 - \$8,000 = **\$62,000**
> - **Net earnings from self-employment:** \$62,000 × 92.35% = **\$57,257**
> - **Rent and interest:** taxed to him, but they bear no self-employment tax

<MultipleChoice id="MCQ-REG-00708">

Sarah is a general partner in Polar Partners and works full time in its business. Polar is not a real estate dealer. Her 2026 Schedule K-1 shows the following:

| Item | Amount |
|---|---:|
| Share of ordinary business income | \$48,000 |
| Guaranteed payment for services | 50,000 |
| Share of net rental real estate income | 6,000 |
| Share of interest income | 1,200 |
| Share of net Section 1231 gain | 4,000 |

Her share of ordinary business income includes \$3,000 of Section 1245 recapture from Polar's sale of equipment. What is Sarah's 2026 self-employment income from Polar Partners, before the 92.35% adjustment?

- \$45,000
  > This leaves out the guaranteed payment. A guaranteed payment for services is self-employment income to the partner who receives it.
- [o] \$95,000
  > Her \$48,000 share of ordinary business income less the \$3,000 of recapture, plus the \$50,000 guaranteed payment. The rent, interest, and §1231 gain are excluded.
- \$98,000
  > This leaves the \$3,000 of recapture in. Gain on the sale of property other than inventory, including depreciation recapture, is excluded from self-employment income.
- \$101,000
  > This counts the net rental real estate income. Rents from real estate are excluded from self-employment income unless the partnership is a dealer.

A general partner's self-employment income is the share of ordinary business income plus guaranteed payments for services, with the statutory exclusions (rents, investment income, and property gains) removed. The \$3,000 of recapture is gain on the sale of equipment, which is not inventory, so it comes out of the \$48,000: \$48,000 - \$3,000 + \$50,000 = \$95,000. The rental real estate income, the interest, and the §1231 gain are excluded entirely. Schedule SE then multiplies the \$95,000 by 92.35%.

```drawing
id: FIG-REG-01010
# Work counts, and property does not
text: A bar. The five amounts on Sarah's K-1: $109,200: $45,000 (business income, less recapture), $50,000 (payment for services) and $14,200 (left out). Left out: $3,000 of recapture, $6,000 of rent, $1,200 of interest, and $4,000 of Section 1231 gain.
stack max=109200 The five amounts on Sarah's K-1: $109,200
- green 45000 $45,000 ;; Business income, less recapture
- green 50000 $50,000 ;; Payment for services
- (hatch) 14200 $14,200 ;; Left out
small Left out: $3,000 of recapture, $6,000 of rent, $1,200 of interest, and $4,000 of Section 1231 gain.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00709">

In 2026, Taylor runs a consulting business as a sole proprietor, with \$30,000 of net profit. Taylor is also a general partner in Panda Partners and materially participates in its business. Taylor's 2026 K-1 from Panda shows a \$12,000 share of ordinary business loss and a \$4,000 share of long-term capital gain, and Taylor received no guaranteed payments. Taylor has enough basis and amount at risk to deduct the loss. What are Taylor's 2026 net earnings from self-employment?

- [o] \$16,623
  > The partnership loss offsets the consulting profit, \$30,000 - \$12,000 = \$18,000, and the net is multiplied by 92.35%. The capital gain is excluded.
- \$18,000
  > This is self-employment income before the 92.35% adjustment. Net earnings from self-employment are 92.35% of that amount.
- \$20,317
  > This adds the long-term capital gain: (\$18,000 + \$4,000) × 92.35%. Capital gains are excluded from self-employment income for every partner.
- \$27,705
  > This ignores the partnership loss: \$30,000 × 92.35%. A general partner's share of an ordinary business loss reduces self-employment income from other businesses.

Taylor's self-employment income combines every trade or business Taylor carries on: the \$30,000 consulting profit and Taylor's \$12,000 share of Panda's ordinary business loss, a net \$18,000. The long-term capital gain is excluded. Net earnings from self-employment are \$18,000 × 92.35% = \$16,623, and self-employment tax is computed on that amount.

</MultipleChoice>

---

## LLCs taxed as partnerships {/* #llcs-taxed-as-partnerships */}

A domestic LLC with two or more members is taxed as a partnership by default. It follows every rule in this chapter (Form 1065, K-1s, basis, guaranteed payments, SE tax) while giving its members limited liability. See [Limited Liability Company](./limited-liability-company.md) for the classification rules.

---

## Distributions {/* #distributions */}

### Nonliquidating (current) distributions {/* #nonliquidating-current-distributions */}

A current distribution is generally tax free. The partner recognizes gain only if **cash** distributed, including a deemed cash distribution from a decrease in the partner's share of liabilities, exceeds outside basis. Distributed property generally takes the partnership's basis, limited to the partner's remaining outside basis, and reduces outside basis by that amount.

A deemed distribution is easy to miss. Say that Pat's outside basis, after the year's income, is \$15,000, which includes a \$10,000 share of a partnership loan. The partnership pays off the loan, and Pat also receives \$13,000 of cash. The \$10,000 decrease in Pat's share of liabilities counts as cash too, so Pat's distributions are \$23,000. The first \$15,000 uses up Pat's basis and is not taxed. The other \$8,000 is gain.

```drawing
id: FIG-REG-00227
# More comes out than Pat's basis can cover
text: Two bars of the same $23,000. The first shows what counts as cash: $10,000 of debt that is gone and $13,000 of cash. The second shows how it is taxed: $15,000 is covered by basis and not taxed, and $8,000 is gain.
slide: reg/12.4/four/2
stack max=23000 What counts as cash: $23,000
- gray 10000 $10,000 ;; Debt that is gone
- gray 13000 $13,000 ;; Cash
stack max=23000 How it is taxed
- gray 15000 $15,000 ;; Covered by basis, not taxed
- green 8000 $8,000 ;; Gain
```

<Picture name="basketball-hoop" />

Partners have to keep track of their own basis to apply this rule. For years, investors could buy units of Boston Celtics Limited Partnership, which owned the basketball team, and for its fiscal year 1995 it [declared \$3.00 of cash a unit](https://www.sec.gov/Archives/edgar/data/0000805009/000091064797000210/0000910647-97-000210.txt). When it planned a reorganization in 1998, its [filing with the SEC](https://www.sec.gov/Archives/edgar/data/0000805009/000095013398002229/0000950133-98-002229.txt) told the owners of its units that "gain is recognized to the partner to the extent that the cash distributed exceeds the adjusted basis." It also said that it did not have enough information to determine each owner's basis.

Money that partners draw during the year against their share of the profit is tested at the end of the year, as if it came out on the last day, so the whole year's income goes into basis first. Say that Hugo, who owns half of Honey Partners, a coffee roastery, starts 2027 with an outside basis of \$18,000. He draws \$24,000 in June, and his share of the year's income is \$10,000. The draw is more than his basis was in June, but it is less than the \$28,000 that he has with the full year's income, so none of it is taxed.

**When a partner receives property,** go in this order:

1. **Cash comes first.** It reduces outside basis, and any cash above basis is gain.
2. **Property comes next.** It takes the partnership's basis in it, or the partner's remaining outside basis if that is less. Its fair market value plays no part, so the partner is taxed on any built-in gain only when the partner sells the property.

> **Example:** Ruby, the other partner, has an outside basis of \$45,000. She receives \$10,000 of cash and a coffee truck that is worth \$30,000 and has a \$20,000 basis to the partnership. She recognizes no gain. Her basis in the truck is \$20,000, and her outside basis falls to \$45,000 - \$10,000 - \$20,000 = **\$15,000**. If she then sells the truck for \$30,000, she has \$10,000 of gain.

When outside basis is too small, the property takes only what is left. Suppose that Hugo's outside basis is \$16,000 and that he receives land with a \$25,000 basis to the partnership, together with cash. The amount of cash decides the rest:

| | \$6,000 of cash | \$21,000 of cash |
|---|---:|---:|
| Gain | \$0 | \$5,000 |
| Hugo's basis in the land | 10,000 | 0 |
| Ending outside basis | 0 | 0 |

Only the cash can produce the gain. The part of the land's basis that does not fit is not a gain or a loss today, but it makes Hugo's gain larger when he sells the land.

<MultipleChoice id="MCQ-REG-00710">

Sarah's outside basis in Grizzly Partners is \$20,000 just before a current distribution of \$26,000 of cash and land with a partnership basis of \$18,000 and a fair market value of \$30,000. The partnership has no liabilities, unrealized receivables, or inventory. What gain does Sarah recognize, and what is her basis in the land, respectively?

- \$0; \$0
  > The land's basis is right, but Sarah does recognize gain: cash distributed in excess of outside basis is taxable, and her \$26,000 of cash exceeds her \$20,000 basis.
- [o] \$6,000; \$0
  > The cash reduces Sarah's basis to zero, and the \$6,000 excess is gain. Nothing is left to allocate to the land, so its basis is zero.
- \$6,000; \$18,000
  > The gain is right, but distributed property cannot take more basis than the partner has left after the cash. With none left, the land's basis is zero.
- \$24,000; \$18,000
  > This counts the land as if it were cash. Only money distributed in excess of basis produces gain; the land carries over basis instead.

A current distribution reduces outside basis by cash first. Sarah's \$26,000 of cash exceeds her \$20,000 basis, so she recognizes \$6,000 of gain, treated as gain from the sale of her partnership interest, and her basis falls to zero. Distributed property takes the partnership's basis, \$18,000, but no more than the partner's remaining outside basis, which is now zero, so Sarah's basis in the land is zero. The land's fair market value plays no part.

```drawing
id: FIG-REG-01011
# Cash uses up Sarah's basis before the land gets any
text: Bars to compare. The cash: $26,000: $20,000 (all of her basis) and $6,000 (gain). The land, $18,000 to the partnership: $0 to Sarah (no basis is left for it).
stack max=26000 The cash: $26,000
- gray 20000 $20,000 ;; All of her basis
- green 6000 $6,000 ;; Gain
stack max=26000 The land, $18,000 to the partnership
- (hatch) 18000 $0 to Sarah ;; No basis is left for it
```

</MultipleChoice>

### Liquidating distributions {/* #liquidating-distributions */}

A liquidating distribution ends the partner's interest. The partner's remaining outside basis is allocated to the assets received. A loss can be recognized only when the partner receives nothing but cash, unrealized receivables, and inventory, and the total is less than outside basis.

The reason is that receivables and inventory can never take more basis than the partnership had in them, so some of the partner's basis may be left with nowhere to go. Any other property takes all of it, even when that is more than the partnership's basis, and the loss waits until the partner sells the property.

> **Example:** Hugo leaves Honey Partners for good when his outside basis is \$40,000. He receives \$12,000 of cash and coffee beans, which are inventory with an \$8,000 basis to the partnership. The \$20,000 of basis left over is a capital loss. If he had also received a delivery van, the van would have taken the \$20,000 as its basis, and he would have had no loss.

```drawing
id: FIG-REG-01408
# The van takes the basis that would have been a loss
text: Two bars for Hugo's $40,000 of outside basis. With cash and coffee beans, $12,000 goes to the cash, $8,000 goes to the beans, and $20,000 is a capital loss. With a van as well, the same $20,000 becomes his basis in the van, and there is no loss.
slide: reg/12.11/leave/4
stack max=40000 He gets cash and coffee beans
- gray 12000 $12,000 ;; Cash
- gray 8000 $8,000 ;; The beans
- green 20000 $20,000 ;; Capital loss
stack max=40000 He gets a van, too
- gray 12000 $12,000 ;; Cash
- gray 8000 $8,000 ;; The beans
- (hatch) 20000 $20,000 ;; His basis in the van
```

The two kinds of distribution compare like this:

| | Current | Liquidating |
|---|---|---|
| The partner | Stays a partner | Leaves |
| Cash above outside basis | Gain | Gain |
| Basis left after the cash | Goes to the property, up to the partnership's basis in it; the rest stays in the interest | All of it goes to the property, except that receivables and inventory take no more than the partnership's basis |
| Loss | Never | Only with cash, unrealized receivables, and inventory alone |

<MultipleChoice id="MCQ-REG-00711">

Kodiak Partners liquidates. In complete liquidation of his interest, Jordan receives \$10,000 of cash and inventory with a partnership basis of \$15,000 and a fair market value of \$18,000. His outside basis just before the distribution is \$50,000, and the partnership has no liabilities. What amount of loss, if any, does Jordan recognize?

- \$0
  > A partner can recognize a loss on a liquidating distribution when he receives only cash, unrealized receivables, and inventory. Jordan received only cash and inventory.
- \$22,000
  > This uses the inventory's fair market value. Inventory takes the partnership's \$15,000 basis, so the loss is measured against that amount.
- [o] \$25,000
  > Jordan's \$50,000 basis is reduced by the \$10,000 of cash and the inventory's \$15,000 carryover basis. The \$25,000 of basis left over is a capital loss.
- \$40,000
  > This leaves out the inventory. Jordan takes the inventory with a \$15,000 basis, which uses up that much of his outside basis.

In a liquidating distribution, cash reduces outside basis first. Inventory and unrealized receivables then take the partnership's basis in them, never more, and any other property would absorb whatever outside basis remains. Because Jordan received only cash and inventory, \$50,000 - \$10,000 - \$15,000 = \$25,000 of basis has nowhere to go, and he recognizes it as a capital loss. Had he received a parcel of land as well, the land would have taken the remaining basis, and he would have recognized no loss.

```drawing
id: FIG-REG-01012
# With only cash and inventory, some basis has nowhere to go
text: A bar. Jordan's basis in his interest: $50,000: $10,000 (cash), $15,000 (inventory: no more than the partnership's basis) and $25,000 (capital loss).
stack max=50000 Jordan's basis in his interest: $50,000
- gray 10000 $10,000 ;; Cash
- gray 15000 $15,000 ;; Inventory: no more than // the partnership's basis
- green 25000 $25,000 ;; Capital loss
```

</MultipleChoice>

---

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | General Partnership |
| --- | --- |
| Tax regime | Pass-through taxation |
| Formation | Flexible and easy to organize |
| Liability protection | None for general partners |
| Basis flexibility | Shares of partnership debt increase outside basis |
| Management | Partners can participate directly |

## REG quick hits {/* #reg-quick-hits */}

- Form 1065 is an information return, due **March 15** for a calendar-year partnership.
- Each partner receives a Schedule K-1 showing his or her share of every item.
- Use **BASE** to compute outside basis; it never goes below zero.
- A partner's share of partnership liabilities increases basis; a decrease is a deemed cash distribution.
- Losses above outside basis carry forward indefinitely but are **lost on disposal**.
- Guaranteed payments are deductible by the partnership, ordinary income to the partner, and SE income if for services.
- General partners pay SE tax on their share of business income; limited partners generally do not.
- Organizational and start-up costs: \$5,000 each deducted, rest over 180 months, reduced dollar for dollar above \$50,000. **Syndication costs are never deductible.**
- Partners claim the QBI deduction (up to 20%) on their own returns; guaranteed payments are not QBI.

## Bottom line {/* #bottom-line */}

A general partnership combines pass-through taxation with management flexibility, at the cost of unlimited liability for the partners. On the exam, the recurring themes are separately stated items, guaranteed payments, basis (including liability shares), the loss limits, SE tax, and the treatment of distributions.

## Summary {/* #summary */}

| Topic | General Partnership Rule |
| --- | --- |
| Return and due date | Form 1065 (information return); calendar-year due date is **March 15** (six-month extension to September 15); Schedule K-1 to each partner |
| Required tax year | 3-step hierarchy: (1) majority-interest partners (>50%), (2) principal partners (5% or more) sharing a year, (3) least aggregate deferral |
| Formation and basis | No gain or loss on property contributed for a partnership interest; carryover inside and outside basis; services for a capital interest are ordinary income at FMV |
| Ordinary vs. separately stated | Page 1 nets trade or business items; capital gains/losses, Section 1231, dividends/interest, charitable gifts, and Section 179 flow separately on Schedule K |
| Nondeductible items | Penalties, entertainment, 50% of client meals, and (from 2026) 100% of employer-convenience on-premises meals reduce outside basis without a deduction |
| Guaranteed payments | Deductible on Form 1065 page 1, ordinary income to partner; subject to SE tax for a general partner; for a limited partner, only payments for **services** (line 4a), not those for the **use of capital** (line 4b); excluded from QBI |
| Partner health insurance | Deducted as a guaranteed payment by the partnership; included in partner income; eligible for above-the-line self-employed health insurance deduction |
| Org / start-up / syndication | Up to \$5,000 each for organizational and start-up costs (phased out dollar for dollar above \$50,000), remainder amortized over 180 months; syndication costs never deductible |
| QBI (Section 199A) | Up to 20% deduction claimed by partners (made permanent by OBBBA); guaranteed payments are excluded from QBI |
| Outside basis (BASE) | Beginning + contributions + income + debt share increases - distributions - debt share decreases - nondeductible expenses - losses (never below \$0) |
| Loss limits (in order) | (1) Outside basis, (2) At-risk, (3) Passive activity, (4) Excess business loss (\$256,000/\$512,000 for 2026; \$264,000/\$528,000 for 2027) |
| Self-employment tax | General partners pay SE tax on ordinary business income and guaranteed payments; limited partners, only on guaranteed payments for services; excludes rentals, interest, dividends, and capital/Section 1231 gains |
| Distributions | Current: generally tax free, property takes carryover basis capped at outside basis, no loss recognized. Liquidating: outside basis shifts to distributed property; loss only if cash, unrealized receivables, and inventory are received |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00712">

Panda Partners, a general partnership, owes \$45,000 to a bank. Dana joins the partnership by contributing land with an adjusted basis of \$40,000 and a fair market value of \$80,000, subject to a \$30,000 mortgage that Panda assumes. After the contribution, Dana has a one-third interest in capital and profits, and her share of all of Panda's liabilities is one-third. What is Dana's basis in her partnership interest immediately after the contribution?

- \$20,000
  > This adds only Dana's one-third share of the mortgage she contributed, \$10,000. Her share of the partnership's liabilities also includes one-third of the existing \$45,000 bank loan.
- [o] \$35,000
  > The land's \$40,000 basis, less the \$30,000 mortgage she is relieved of, plus her one-third share of Panda's \$75,000 of liabilities after the contribution, \$25,000.
- \$65,000
  > This adds Dana's share of the liabilities but does not subtract the \$30,000 mortgage the partnership assumed. Relief of her own debt is treated as a cash distribution to her.
- \$75,000
  > This starts from the land's \$80,000 fair market value. Dana's basis carries over from the land's \$40,000 adjusted basis.

After the contribution, Panda's liabilities are the \$45,000 bank loan plus the \$30,000 mortgage it assumed, or \$75,000, and Dana's one-third share is \$25,000. Her basis is the land's \$40,000 adjusted basis, less the \$30,000 of her own debt the partnership assumed, plus her \$25,000 share of all partnership liabilities: \$35,000. The net decrease in her liabilities, \$5,000, is a deemed distribution that does not exceed her basis, so she recognizes no gain.

```drawing
id: FIG-REG-01013
# Dana's third is a third of all of Panda's debt
text: A running total: Basis of her land, $40,000; her mortgage leaves her, minus $30,000; a third of $75,000, plus $25,000; her basis, $35,000. The $75,000 is the $45,000 bank loan and her $30,000 mortgage.
bridge h=360 $
- (start) Basis of // her land | 40000
- Her mortgage // leaves her | -30000
- A third of // $75,000 | +25000
- (total) Her basis | 35000
small The $75,000 is the $45,000 bank loan and her $30,000 mortgage.
[phone]
table | Amount
- Basis of her land | $40,000
- Her mortgage leaves her | (30,000)
- A third of $75,000 | 25,000
- (total) Her basis | $35,000
small The $75,000 is the $45,000 bank loan and her $30,000 mortgage.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00713">

Cub Partners, a general partnership, has a fiscal tax year that ends on October 31. Casey, a partner who files on a calendar-year basis, receives a guaranteed payment for services of \$4,000 a month, raised to \$5,000 a month beginning May 1, 2026. Each payment is made at the end of the month it covers. What amount of guaranteed payments must Casey include in gross income on Casey's 2026 return?

- [o] \$54,000
  > The payments for Cub's tax year from November 1, 2025, through October 31, 2026: six months at \$4,000 and six months at \$5,000. That tax year ends within Casey's 2026 tax year.
- \$56,000
  > This counts the payments made during calendar year 2026. Guaranteed payments are reported for the partnership's tax year that ends within the partner's tax year, not as they are received.
- \$60,000
  > This is twelve months at \$5,000, the payments for Cub's tax year that begins November 1, 2026. That year ends on October 31, 2027, so its payments go on Casey's 2027 return.
- \$64,000
  > This counts every payment from November 2025 through December 2026. The November and December 2026 payments belong to Cub's tax year ending October 31, 2027.

A guaranteed payment is included in the partner's tax year in which the partnership's tax year ends. Cub's tax year ending October 31, 2026, ends in Casey's 2026 tax year, so Casey reports every guaranteed payment for that year: November 2025 through April 2026 at \$4,000 (\$24,000) and May through October 2026 at \$5,000 (\$30,000), or \$54,000. The payments for November and December 2026 are reported on Casey's 2027 return.

```drawing
id: FIG-REG-01014
# Casey reports the payments of Cub's year
text: A timeline. November 2025: Cub's year begins. October 31, 2026: Cub's year ends. A period: $4,000 a month: $24,000. A period: $5,000 a month: $30,000. A period: 2027.
timeline 0..14
- 0 w=320 November 2025 ;; Cub's year begins
- 12 w=420 October 31, 2026 ;; Cub's year ends
- span green 0..6 $4,000 a month: $24,000
- span green 6..12 $5,000 a month: $30,000
- span gray 12..14 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00714">

Kodiak Partners, a calendar-year general partnership, began business on April 1, 2026. Before then it incurred \$4,000 of organizational costs and \$53,000 of start-up costs, and it paid \$12,000 of commissions to a broker for selling partnership interests. What is Kodiak's total 2026 deduction for these costs?

- [o] \$8,550
  > \$4,000 of organizational costs, a \$2,000 start-up deduction (\$5,000 reduced by the \$3,000 above \$50,000), and \$51,000 ÷ 180 × 9 = \$2,550 of amortization.
- \$8,650
  > This amortizes all \$53,000 of start-up costs. The \$2,000 deducted in the first year comes out first, so only \$51,000 is amortized.
- \$9,400
  > This takes 12 months of amortization. Amortization starts in April, the month Kodiak began business, so 2026 gets 9 months.
- \$11,400
  > This takes the full \$5,000 start-up deduction. Because start-up costs exceed \$50,000 by \$3,000, the deduction is reduced dollar for dollar to \$2,000.

The \$4,000 of organizational costs is under the \$5,000 limit, so all of it is deducted. Start-up costs of \$53,000 exceed \$50,000 by \$3,000, which reduces their first-year deduction to \$2,000, and the remaining \$51,000 is amortized over 180 months starting in April: \$51,000 ÷ 180 × 9 = \$2,550. The total is \$4,000 + \$2,000 + \$2,550 = \$8,550. The \$12,000 of commissions are syndication costs, which are never deductible or amortizable.

```drawing
id: FIG-REG-01015
# Three kinds of cost, and three rules
text: A table. Cost, Organizational: $4,000; Start-up: $53,000; Commissions: $12,000. Deducted at once, Organizational: 4,000; Start-up: 2,000; Commissions: 0. April to December, Organizational: 0; Start-up: 2,550; Commissions: 0. 2026 deduction, Organizational: $4,000; Start-up: $4,550; Commissions: $0.
table | Organizational | Start-up | Commissions
- Cost | $4,000 | $53,000 | $12,000
- Deducted at once | 4,000 | 2,000 | 0
- April to December | 0 | 2,550 | 0
- (total) 2026 deduction | $4,000 | $4,550 | $0
[phone]
table Kind | Cost | 2026
- Organizational | $4,000 | $4,000
- Start-up | 53,000 | 4,550
- Commissions | 12,000 | 0
- (total) Deduction | | $8,550
small Start-up: $2,000 at once, and $2,550 for April to December.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00715">

Honey Partners, a general partnership that is not a specified service trade or business, reports the following for 2026:

| Item | Amount |
|---|---:|
| Sales | \$400,000 |
| Cost of goods sold | 150,000 |
| Employee wages | 80,000 |
| Guaranteed payment to Avery for managing the business | 40,000 |
| Regular MACRS depreciation | 30,000 |
| Charitable contributions | 10,000 |
| Cash distributions to partners | 50,000 |

Riley, a general partner who files single, has a 30% share of every item other than the guaranteed payment. Riley's taxable income before the QBI deduction is \$120,000, includes no net capital gain, and is below the threshold for the W-2 wage and property limits. Disregard self-employment tax. What is Riley's QBI deduction from Honey Partners?

- \$3,000
  > This deducts the \$50,000 of distributions in computing ordinary business income. Distributions are withdrawals of income already taxed and are never deductible.
- \$5,400
  > This deducts the charitable contributions in computing ordinary business income. They are separately stated, because each partner's deduction depends on his or her own AGI, and they are not QBI items.
- [o] \$6,000
  > Ordinary business income is \$100,000, Riley's 30% share of it is \$30,000 of QBI, and 20% of that is \$6,000.
- \$8,400
  > This leaves the guaranteed payment in ordinary business income. Honey deducts the \$40,000 paid to Avery, so Riley's QBI is 30% of the income after that deduction.

Ordinary business income is \$400,000 - \$150,000 - \$80,000 - \$40,000 - \$30,000 = \$100,000. The charitable contributions are separately stated, and the distributions are not deductible, so neither affects ordinary business income or QBI. Riley's QBI is 30% × \$100,000 = \$30,000, and 20% of that is \$6,000, well under the overall limit of 20% × \$120,000 = \$24,000. Riley claims the \$6,000 on Riley's own return.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00716">

At December 31, 2026, Jamie's outside basis in Grizzly Partners, a general partnership, was \$0, and \$15,000 of her 2026 ordinary loss had been suspended because it exceeded her basis. For 2027, her Schedule K-1 shows a \$9,000 share of ordinary business income, a \$1,000 share of tax-exempt interest, and a \$2,000 cash distribution, and her share of Grizzly's liabilities increased by \$8,000 during the year. What is Jamie's outside basis at December 31, 2027?

- \$0
  > This leaves out the \$8,000 increase in Jamie's share of liabilities. Without it, only \$8,000 of the suspended loss could be deducted, bringing her basis back to zero.
- [o] \$1,000
  > Basis before the loss is \$9,000 + \$1,000 + \$8,000 - \$2,000 = \$16,000. All \$15,000 of the suspended loss is now deductible, leaving \$1,000.
- \$3,000
  > This ignores the \$2,000 distribution. Distributions reduce basis before the suspended loss is applied.
- \$16,000
  > This does not deduct the suspended loss. A loss suspended for lack of basis carries forward and is allowed as soon as the partner has enough basis.

A loss suspended for lack of basis carries forward and is treated as a loss of the next year. Jamie's basis is first increased by her \$9,000 share of ordinary income, the \$1,000 of tax-exempt interest, and the \$8,000 increase in her share of liabilities, and reduced by the \$2,000 distribution, to \$16,000. That is enough to deduct the whole \$15,000 suspended loss, which leaves her basis at \$1,000 on December 31, 2027.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00717">

Sarah's outside basis in Grizzly Partners is \$30,000 just before a current (nonliquidating) distribution of \$8,000 of cash and equipment with a partnership basis of \$15,000 and a fair market value of \$20,000. Grizzly has no liabilities, unrealized receivables, or inventory. What are Sarah's basis in the equipment and her outside basis after the distribution, respectively?

- [o] \$15,000; \$7,000
  > The cash reduces Sarah's basis to \$22,000, the equipment takes Grizzly's \$15,000 basis, and \$7,000 of outside basis remains.
- \$15,000; \$15,000
  > This forgets to reduce Sarah's outside basis by the \$8,000 of cash. Cash distributed reduces basis first.
- \$20,000; \$2,000
  > This uses the equipment's fair market value. Distributed property takes the partnership's basis, \$15,000, as long as the partner's remaining outside basis covers it.
- \$22,000; \$0
  > This allocates all of Sarah's remaining basis to the equipment, the rule for a liquidating distribution. In a current distribution, property takes the partnership's basis, and the partner keeps the rest of her outside basis.

A current distribution reduces outside basis by the cash first: \$30,000 - \$8,000 = \$22,000. The cash does not exceed her basis, so Sarah recognizes no gain. Distributed property takes the partnership's basis, \$15,000, limited to the outside basis that remains, which is enough here, so her basis in the equipment is \$15,000 and her outside basis falls to \$22,000 - \$15,000 = \$7,000. Her interest in the partnership continues, so she keeps that basis.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00718">

At January 1, 2026, Morgan's outside basis in Polar Partners, a general partnership, is \$12,000, which includes his \$9,000 share of a \$36,000 bank loan. During 2026, Polar repays the entire loan, and Morgan's Schedule K-1 shows a \$4,000 share of ordinary business income and a \$10,000 cash distribution. Polar has no other liabilities. What gain, if any, does Morgan recognize for 2026?

- \$0
  > This ignores the repayment of the loan. The \$9,000 decrease in Morgan's share of liabilities is a deemed cash distribution, added to the \$10,000 he actually received.
- [o] \$3,000
  > Basis of \$12,000 plus \$4,000 of income is \$16,000, and actual and deemed cash distributions of \$10,000 + \$9,000 = \$19,000 exceed it by \$3,000.
- \$7,000
  > This applies the distributions before increasing basis for Morgan's share of the year's income. Income items increase basis first.
- \$30,000
  > This treats the whole \$36,000 repayment as a deemed distribution to Morgan. Only the decrease in his own share of the loan, \$9,000, is a deemed distribution to him.

Morgan's basis is first increased by his \$4,000 share of ordinary business income, to \$16,000. His distributions are the \$10,000 of cash and the \$9,000 decrease in his share of liabilities when Polar repays the loan, which is treated as a cash distribution: \$19,000 in all. Cash distributed in excess of basis is gain, so Morgan recognizes \$3,000, treated as gain from the sale of his partnership interest, and his basis falls to zero.

</MultipleChoice>
