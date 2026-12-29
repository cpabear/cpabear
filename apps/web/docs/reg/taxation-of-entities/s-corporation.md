---
uid: reg-s-corporation
description: "S corporation tax: eligibility, the election, separately stated items, AAA, and shareholder basis. Free REG chapter with practice questions."
---

# S Corporation

An **S corporation** is a corporation that has elected to be taxed under **Subchapter S** of the Code. It is a corporation under state law, with limited liability for its shareholders, but for federal income tax it is generally a pass-through: its income, deductions, and credits flow to the shareholders, who pay the tax. In exchange, it must meet strict eligibility rules.

S status may sound like a special case, but it is the usual one. For tax year 2023, the IRS estimates that about 5.4 million of the roughly 7.0 million returns of active corporations came from S corporations, [more than three out of four](https://www.irs.gov/pub/irs-pdf/p16.pdf).

REG tests S corporations from start to finish: who can be a shareholder, how the election is made and lost, how ordinary income and separately stated items are computed, how the accumulated adjustments account works, and how stock and debt basis change each year. This chapter follows that order.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** Shareholders.
- **Liability:** Shareholders generally have limited liability.
- **Federal return:** **Form 1120-S**, due the 15th day of the 3rd month after year end (March 15 for a calendar-year corporation), with a six-month extension available.
- **Tax character:** Pass-through, with items reported to shareholders on **Schedule K-1**.

---

## Eligibility requirements {/* #eligibility-requirements */}

A corporation must meet **all** of these requirements, and keep meeting them, to be an S corporation:

| Requirement | Detail |
|-------------|--------|
| **Domestic corporation** | Organized under U.S. federal or state law |
| **Eligible shareholders only** | Individuals who are U.S. citizens or residents, estates, certain trusts (such as grantor trusts, qualified subchapter S trusts, and electing small business trusts), and certain tax-exempt organizations (§501(c)(3) charities and qualified retirement plan trusts). **No** partnerships, corporations, or nonresident aliens. |
| **No more than 100 shareholders** | Members of one family (a common ancestor and descendants, up to six generations, plus spouses) count as one shareholder |
| **One class of stock** | All outstanding shares carry identical rights to distributions and liquidation proceeds. Differences in **voting rights** alone are allowed. |
| **Not an ineligible corporation** | Not a bank using the reserve method for bad debts, an insurance company, or a DISC, among others |

:::info[One Class of Stock]

An S corporation may have voting and nonvoting common stock, because the economic rights are the same. Stock with a preferred right to dividends or liquidation proceeds creates a second class and ends the election. So can shareholder "loans" that are really equity, if a main purpose of them is to change who shares in distributions or liquidation proceeds, or to get around the limits on who may own stock. Loans that the shareholders hold in the same proportions as their stock are not a second class.

:::

<MultipleChoice id="MCQ-REG-00773">

Bear Co. has been an S corporation since it was formed. It has 40 shareholders, all individuals who are U.S. citizens. Which of the following events would terminate its S election?

- [o] Selling 5% of its stock to a nonresident alien
  > A nonresident alien is not an eligible shareholder. The election ends on the date of the sale, and a C corporation year begins that day.
- Issuing nonvoting common stock to a key employee
  > Shares that differ only in voting rights are one class of stock, so nonvoting common stock does not create a second class.
- Earning passive income of 40% of gross receipts for 3 years
  > The passive income test can end the election only for a corporation with accumulated E&P from C corporation years. Bear has always been an S corporation, so it has none.
- Admitting a Section 501(c)(3) public charity as a shareholder
  > A §501(c)(3) organization is an eligible shareholder, and adding one brings Bear to only 41 shareholders.

An S corporation must have only eligible shareholders (U.S. citizen or resident individuals, estates, certain trusts, and certain exempt organizations, including §501(c)(3) charities), no more than 100 shareholders, and one class of stock. A sale to a nonresident alien breaks the first rule, so the election terminates on the date of the sale. Voting differences are allowed, and the excess passive income test applies only to former C corporations with accumulated E&P.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00774">

Kodiak Corp., an S corporation, has the following shareholders on December 31, 2026. Each one is an eligible shareholder.

| Shareholder | Number of persons |
|---|---:|
| Unrelated individuals, all U.S. citizens | 90 |
| One family: a grandmother, her 3 children, their 3 spouses, and her 5 grandchildren | 12 |
| The estate of a deceased shareholder | 1 |
| A Section 501(c)(3) public charity | 1 |

How many shareholders does Kodiak have for purposes of the 100-shareholder limit?

- [o] 93
  > The 12 family members count as one shareholder, and the estate and the charity count as one each: 90 + 1 + 1 + 1 = 93.
- 95
  > This counts each generation of the family as a separate shareholder. A common ancestor, her descendants, and their spouses count as one shareholder across all of their generations, up to six.
- 96
  > This counts the 3 spouses as separate shareholders. Spouses of the common ancestor's descendants are members of the family, so they count with it as one.
- 104
  > This counts every family member separately. Members of one family, a common ancestor and her descendants plus their spouses, count as a single shareholder.

An S corporation may have no more than 100 shareholders, and members of one family count as one: a common ancestor, her lineal descendants up to six generations, and the spouses of all of them. Kodiak's 12 family members are one shareholder, the estate and the charity are one each, and the 90 unrelated individuals count individually, for 93. Kodiak could add 7 more unrelated shareholders before another sale would end its election.

</MultipleChoice>

### Trusts as shareholders {/* #trusts-as-shareholders */}

A trust is a separate taxpayer, so letting any trust own S corporation stock would open a way around the shareholder rules. Only a few kinds of trust can hold the stock, and for each the Code names who is treated as the shareholder:

| Trust | Treated as the shareholder |
|---|---|
| Grantor trust, such as a revocable living trust | The grantor, who is taxed on the trust's income |
| Grantor trust that continues after the grantor dies | The grantor's estate, but only for 2 years after the death |
| Trust that receives the stock under a will | The estate, but only for 2 years after the transfer |
| Voting trust, set up to vote the owners' shares together | Each beneficiary, who still owns a share of the stock |
| Qualified subchapter S trust (QSST) | The one income beneficiary |
| Electing small business trust (ESBT) | The trust, but each potential current beneficiary counts toward the 100-shareholder limit |

A **QSST** may have only one income beneficiary, a U.S. citizen or resident, and must distribute all of its income to that beneficiary currently. The beneficiary elects QSST treatment and reports the S corporation items as if he or she owned the stock. An **ESBT** suits a trust with several beneficiaries or one that accumulates income. Its trustee makes the election, its beneficiaries must be individuals, estates, or certain charities, and the trust itself pays tax on its share of the S corporation's income at the highest rate that applies to trusts. For the 100-shareholder limit, every potential current beneficiary (anyone entitled to, or eligible at the trustee's discretion for, a distribution) counts, but a remainder beneficiary who can receive nothing yet does not. Since 2018, a nonresident alien may be a potential current beneficiary of an ESBT, though a nonresident alien still cannot own S stock directly or be a QSST's income beneficiary. An IRA may not buy S stock. The one exception is narrow: an IRA may keep stock of a bank, or of a bank's holding company, that it already held on October 22, 2004.

> **Example:** Polar Co. has 80 unrelated individual shareholders. A QSST for Nora and an ESBT whose trustee may distribute income to any of three unrelated individuals also own stock. Polar has 80 + 1 + 3 = 84 shareholders.

<MultipleChoice id="MCQ-REG-00775">

Bear Co. is an S corporation. Each of the following wants to buy some of its stock. Where a trust's income beneficiary can elect QSST treatment, the beneficiary has done so, but no trust has made an ESBT election. Which of them can hold Bear's stock without terminating its election?

- A trust that accumulates its income for two grandchildren
  > A trust with two beneficiaries that accumulates income cannot be a QSST. It could qualify only as an ESBT, and its trustee has made no ESBT election.
- A trust that pays all of its income to a nonresident alien
  > A QSST's income beneficiary must be a U.S. citizen or resident, so this trust cannot be a QSST. A trust for a nonresident alien could hold S stock only as an ESBT, and its trustee has made no ESBT election.
- A traditional IRA that holds the stock for its owner
  > An IRA may not buy S stock, even though its owner could hold the shares directly.
- [o] A trust that pays all of its income to one U.S. citizen
  > A trust with one income beneficiary who is a U.S. citizen or resident and receives all of the income currently can be a QSST, and the beneficiary has elected.

Only a few kinds of trust can hold S stock, among them grantor trusts, voting trusts, trusts that receive stock under a will (for 2 years), QSSTs, and ESBTs. A QSST has one income beneficiary, a U.S. citizen or resident, who receives all of its income currently and elects QSST treatment, so the trust for one U.S. citizen qualifies. The accumulation trust could qualify only by electing ESBT status, the trust for a nonresident alien cannot be a QSST and has made no ESBT election, and an IRA may not buy S stock.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00776">

Grizzly Inc., an S corporation, has the following shareholders on December 31, 2026. No individual named or described is related to any other, and none of the trusts' grantors or beneficiaries owns stock directly.

| Shareholder | Number |
|---|---:|
| Individuals who are U.S. citizens | 90 |
| A revocable living trust whose grantor is living | 1 |
| A QSST whose one income beneficiary has made the QSST election | 1 |
| An ESBT whose trustee may distribute income or principal to any of 6 individuals, with 4 other individuals entitled to the remainder after those 6 die | 1 |

How many shareholders does Grizzly have for purposes of the 100-shareholder limit?

- 93
  > This counts each trust as one shareholder. That is right for the grantor trust and the QSST, but each potential current beneficiary of an ESBT counts separately.
- [o] 98
  > The 90 individuals, the grantor, the QSST's income beneficiary, and the ESBT's 6 potential current beneficiaries: 90 + 1 + 1 + 6 = 98.
- 99
  > This counts the ESBT itself as well as its 6 potential current beneficiaries. For the 100-shareholder limit, the beneficiaries take the trust's place.
- 102
  > This also counts the ESBT's 4 remainder beneficiaries. Only beneficiaries who may receive distributions now count; the remainder beneficiaries can receive nothing yet.

For the 100-shareholder limit, a grantor trust counts as its grantor, a QSST as its income beneficiary, and an ESBT as each of its potential current beneficiaries. Grizzly has 90 individuals, 1 grantor, 1 QSST beneficiary, and 6 ESBT beneficiaries, or 98 shareholders. Remainder beneficiaries of the ESBT do not count until they become eligible for distributions, so if the 6 current beneficiaries died and the 4 took their place, the count would fall to 96.

</MultipleChoice>

---

## Election process {/* #election-process */}

### Filing Form 2553 {/* #filing-form-2553 */}

The election is made on **Form 2553** (Election by a Small Business Corporation).

| Timing Rule | Detail |
|-------------|--------|
| **Effective for the current year** | File no later than **2 months and 15 days** after the start of the tax year (March 15 for a calendar-year corporation), or at any time during the preceding year |
| **New corporation** | The tax year starts on the earliest of the date it first has shareholders, acquires assets, or begins business, so the 2-month-and-15-day window runs from that date |
| **Late election** | Takes effect for the **following** tax year, unless the IRS grants relief for reasonable cause |

For a calendar-year corporation that wants S status for all of 2027, the window opens at the start of 2026 and closes on March 15, 2027:

```drawing
# Form 2553 can be filed early, but not late
text: A timeline of 2026 and 2027. A Form 2553 filed from January 1, 2026, to March 15, 2027, makes the corporation an S corporation for all of 2027. One filed after March 15, 2027, counts from 2028.
slide: reg/13.1/form
timeline pad=0 0..24
- year gray 0..12 2026
- year gray 12..24 2027
- span green 0..14.5 Filed here: S for all of 2027
- span gray 14.5..24 Filed here: S from 2028
- 14.5 w=420 March 15, 2027 ;; 2 months and 15 days in
```

<MultipleChoice id="MCQ-REG-00777">

Kodiak Corp. is incorporated on January 10, 2027, and adopts a calendar year. It issues stock to its first shareholders and acquires its first assets on February 1, 2027, and it begins business on March 3, 2027. Kodiak wants to be an S corporation for its first tax year. What is the last day on which it can file Form 2553 for the election to take effect for that year?

- March 15, 2027
  > This is the deadline for an existing calendar-year corporation, 2 months and 15 days after January 1. A new corporation's window runs from the day its first tax year begins.
- March 24, 2027
  > This counts from the date of incorporation. Incorporating alone does not start the tax year; it starts when the corporation first has shareholders, acquires assets, or begins business.
- [o] April 15, 2027
  > Kodiak's first tax year began on February 1, when it first had shareholders and assets. Two months run through March 31, and 15 more days end on April 15.
- May 17, 2027
  > This counts from March 3, when Kodiak began business. The tax year starts on the earliest of the three events, and Kodiak had shareholders and assets a month earlier.

A new corporation's first tax year begins on the earliest of the dates it first has shareholders, acquires assets, or begins business. For Kodiak that is February 1, 2027, when it issued stock and acquired assets. The election is timely for that year if it is filed within 2 months and 15 days of that date: two months end on March 31, and 15 more days end on April 15, 2027. A later filing would make the election effective for 2028, unless the IRS grants relief for a late election.

</MultipleChoice>

### Shareholder consent {/* #shareholder-consent */}

**Every shareholder** who owns stock when the election is filed must consent. For an election filed during the year it is to take effect, anyone who owned stock earlier in that year and has since sold it must also consent; if any of them does not, or if the corporation was not eligible for the whole pre-election part of the year, the election starts the next year.

> **Example:** Sarah and Marcus each own 50% of Salmon Entertainment, a calendar-year C corporation. To be an S corporation for all of 2027, Salmon must file Form 2553 by **March 15, 2027**, and both Sarah and Marcus must consent.

<MultipleChoice id="MCQ-REG-00778">

Grizzly Inc. has been a calendar-year C corporation since it was formed. On January 25, 2027, Tom sells all of his Grizzly stock to Ann, an existing shareholder. On February 20, 2027, Grizzly files Form 2553 to elect S status for 2027. Every person who owns stock on February 20 consents, but Tom refuses to sign a consent. Grizzly meets every eligibility requirement for all of 2027. On what date does the S election take effect?

- January 1, 2027
  > This counts only the shareholders who own stock when the form is filed. For an election meant to cover the current year, anyone who held stock earlier in that year must also consent.
- January 26, 2027
  > This starts the S year the day after Tom sold his stock, as if his refusal mattered only for the days he owned shares. An election cannot start partway through a year this way.
- February 20, 2027
  > An S election does not take effect on the day the form is filed. It takes effect at the start of a tax year: this one, or the next if the election fails for this one.
- [o] January 1, 2028
  > Tom held stock earlier in 2027 and did not consent, so the election, although filed by March 15, is treated as made for the following tax year.

An election filed within the first 2 months and 15 days of the year is effective for that year only if every person who held stock at any time during the year before the election consents and the corporation was eligible for that whole period. Tom owned stock in January and refused, so the election is treated as made for 2028. Grizzly is a C corporation for all of 2027 and an S corporation from January 1, 2028.

</MultipleChoice>

---

## Termination of the election {/* #termination-of-the-election */}

An S election ends in one of three ways.

### 1. Voluntary revocation {/* #1-voluntary-revocation */}

Shareholders holding **more than 50%** of the shares (voting and nonvoting) consent to revoke.

| Revocation Filed | Effective Date |
|---------------------|----------------|
| On or before the **15th day of the 3rd month** of the year | Beginning of the **current** tax year |
| After that date | Beginning of the **following** tax year |
| With a **specific future date** designated | The designated date |

<MultipleChoice id="MCQ-REG-00779">

Grizzly Inc., a calendar-year S corporation, has 1,000 shares outstanding: 700 voting shares and 300 nonvoting shares. On February 10, 2027, shareholders who own 450 of the voting shares, and no nonvoting shares, file a revocation of the S election that names no effective date. No other shareholder consents. What is the effect of the filing?

- The election ends on January 1, 2027
  > This counts only the voting shares, of which the group holds 64%. A revocation needs consent from holders of more than 50% of all outstanding shares, voting and nonvoting, and the group holds 45%.
- The election ends on February 10, 2027
  > This treats the filing like a disqualifying event, which ends the election on the day it occurs. A valid revocation takes effect at the start of a tax year or on a date it names, and this one is not valid.
- The election ends on January 1, 2028
  > This applies the rule for a revocation filed after the 15th day of the 3rd month. This one was filed in time; the problem is that too few shares consented.
- [o] The election does not end
  > The consenting shareholders own 450 of the 1,000 outstanding shares, or 45%. Without consent from holders of more than 50%, the revocation has no effect.

A revocation requires the consent of shareholders holding more than 50% of the corporation's outstanding shares, counting voting and nonvoting shares alike. The group owns 450 ÷ 1,000 = 45%, so the revocation fails and Grizzly remains an S corporation. Had holders of more than 500 shares consented, a revocation filed by March 15 that names no date would have taken effect on January 1, 2027.

</MultipleChoice>

### 2. Ceasing to be eligible {/* #2-ceasing-to-be-eligible */}

If the corporation fails **any** eligibility requirement (for example, a nonresident alien or a partnership buys stock, or a 101st shareholder appears), the election ends on the **date of the disqualifying event**. The S corporation year ends the day before, and a C corporation year begins that day.

<Logos of="dominos" />

Domino's Pizza was an S corporation for not quite two years. It made the election on December 30, 1996. On December 21, 1998, investors that included funds of Bain Capital bought about 93% of its parent company's common stock and also received preferred stock, and Domino's was a C corporation again that same day. Its [annual report for 1999](https://www.sec.gov/Archives/edgar/data/1079458/000106731200000145/0001067312-00-000145.txt) names the deal as the reason but not the rule. As we read it, the new owners and the preferred stock did not fit the rules: partnerships and corporations cannot own S corporation stock, and preferred stock is a second class.

### 3. Excess passive investment income (former C corporations only) {/* #3-excess-passive-investment-income-former-c-corporations-only */}

If an S corporation has **accumulated earnings and profits (E&P)** from years when it was a C corporation, and its **passive investment income** (interest, dividends, rents, royalties, and similar income) exceeds **25%** of gross receipts for **three consecutive tax years**, the election ends at the start of the **fourth** year. A corporation that has always been an S corporation has no C corporation E&P and cannot lose its election this way.

### Short years and the 5-year wait {/* #short-years-and-the-5-year-wait */}

When an election ends mid-year, the year's income is split between the short S year and the short C year either **pro rata by day** (the default) or by an **actual closing of the books**, which requires the consent of every affected shareholder. The books must be closed, with or without consent, when 50% or more of the stock is sold or exchanged during the year. After a termination or revocation, the corporation generally **cannot re-elect** S status for **five tax years** without IRS consent. The IRS can waive a termination that was inadvertent and promptly corrected.

Suppose Sun Bear Co., a calendar-year S corporation, earns \$500,000 in 2027, and on May 27 one of its shareholders sells 2% of the stock to a partnership. The election ends that day for every shareholder, however small the sale. The S year has 146 of the 365 days, so by the day it gets \$200,000 of the income, which goes on the shareholders' returns. The C year gets the other \$300,000, which is taxed to Sun Bear at 21%.

```drawing
# One small sale splits the year
text: A timeline of 2027. Sun Bear Co. is an S corporation until May 26 and has $200,000 of the year's income for those 146 days. A partnership buys 2% of the stock on May 27, and from that day Sun Bear is a C corporation, with $300,000 of income for the last 219 days.
slide: reg/13.2/broke/2
timeline pad=0 0..12
- year gray 0..12 2027
- span green 0..4.85 S corporation: 146 days, $200,000
- span gray 4.85..12 C corporation: 219 days, $300,000
- 4.85 w=420 May 27 ;; A partnership buys 2%
```

<MultipleChoice id="MCQ-REG-00780">

Bear Co. has been a calendar-year S corporation since 2020. On March 10, 2027, shareholders holding 60% of its outstanding shares file a revocation of the S election. The revocation names July 1, 2027, as its effective date. On what date does Bear Co. become a C corporation?

- January 1, 2027
  > This applies the rule for a revocation filed by the 15th day of the 3rd month that names no date. When the revocation names a future date, that date controls.
- March 10, 2027
  > This treats the filing like a disqualifying event, such as a sale to an ineligible shareholder, which ends the election on the day it happens. A revocation takes effect under its own timing rules.
- [o] July 1, 2027
  > A revocation that names a specific future date takes effect on that date. Bear files a short S corporation return for January 1 to June 30 and a short C corporation return for the rest of 2027.
- January 1, 2028
  > This applies the rule for a revocation filed after the 15th day of the 3rd month that names no date. This revocation was filed on time and names a date.

A revocation requires the consent of shareholders holding more than 50% of the shares, which the 60% group meets. With no date named, a revocation filed by March 15 would take effect on January 1, 2027, and one filed later on January 1, 2028. Here the revocation names July 1, 2027, so the election ends then. Bear's 2027 income is split between the short S year and the short C year, and Bear generally cannot elect S status again for five tax years.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00781">

Polar Co. has been a calendar-year S corporation for several years. On May 1, 2027, one of its shareholders sells 5% of Polar's outstanding shares to a nonresident alien, and the S election terminates. No other shares are sold or exchanged in 2027. Polar's ordinary income for all of 2027 is \$730,000, and its books show that \$300,000 of that income was earned from January 1 through April 30. Polar's shareholders do not elect to close the books. What amount of ordinary income does Polar report on its short S corporation return for 2027?

- [o] \$240,000
  > The S short year runs from January 1 through April 30, 120 of the year's 365 days, so it gets 120/365 × \$730,000 = \$240,000.
- \$300,000
  > This uses the income the books show through April 30, the closing-of-the-books method. That method requires an election consented to by every affected shareholder, and none was made.
- \$490,000
  > This is the C short year's share, for the 245 days from May 1 through December 31. Polar is a C corporation from the day of the sale.
- \$730,000
  > This passes the whole year's income through, as if the election ended on December 31. A termination by an ineligible shareholder ends the S year on the day before the sale.

The election terminates on May 1, 2027, the date of the sale to an ineligible shareholder, so the S short year is January 1 through April 30 (120 days) and the C short year is May 1 through December 31 (245 days). Without an election to close the books, the year's income is allocated pro rata by day: \$730,000 ÷ 365 = \$2,000 a day. The S short year gets \$240,000, which passes through to the shareholders, and Polar pays corporate tax on the other \$490,000 on its short C corporation return.

</MultipleChoice>

---

## Ordinary business income and separately stated items {/* #ordinary-business-income-and-separately-stated-items */}

The S corporation computes its income much like a partnership. Items that need no special treatment at the shareholder level, such as sales, cost of goods sold, salaries (including shareholders' wages), and regular depreciation, are netted into **ordinary business income (loss)**. Items that can affect shareholders differently are **separately stated**:

| Category | Examples |
|----------|----------|
| Capital gains and losses | Short-term and long-term |
| §1231 gains and losses | Gains and losses on business property held more than 1 year |
| Charitable contributions | Subject to each shareholder's AGI limits |
| Portfolio income | Interest and dividends |
| Tax-exempt income | Municipal bond interest |
| Rental real estate income and losses | Subject to passive activity rules |
| §179 deduction | Subject to shareholder-level limits |
| Foreign taxes paid | Credit or deduction at the shareholder level |
| Investment interest expense | Subject to the investment interest limit |
| Nondeductible expenses | Penalties, the disallowed 50% of meals |

Each shareholder reports a **pro rata share** of each item, based on the percentage of stock owned and the number of days it was held during the year.

> **Example:** Polar Co., an S corporation with two equal shareholders, has \$900,000 of sales, \$350,000 of cost of goods sold, \$200,000 of salaries (including reasonable compensation of \$60,000 paid to each shareholder), \$50,000 of depreciation, a \$40,000 long-term capital gain, \$10,000 of charitable contributions, and a \$2,000 penalty. Ordinary business income is \$900,000 - \$350,000 - \$200,000 - \$50,000 = **\$300,000**. The capital gain and the contributions are separately stated, and the penalty is nondeductible. Each shareholder reports \$150,000 of ordinary income, \$20,000 of long-term capital gain, and \$5,000 of charitable contributions on the K-1, plus \$60,000 of wages on a W-2. Each shareholder's \$1,000 share of the penalty reduces stock basis but is never deducted.

When you review a draft Form 1120-S, look for three kinds of misclassification: an item with its own shareholder-level limit (a charitable contribution, a capital loss, §179 expense) netted into ordinary income; a nondeductible item (a penalty, the disallowed half of meals) deducted; and a distribution to shareholders deducted as if it were salary. Shareholder wages belong in ordinary income; distributions never do. For practice reviewing a draft Form 1120-S and resolving software diagnostics, work the [Review Exercise: Forms 1120-S and 1065](./reviewing-forms-1120-s-and-1065.md).

An S corporation usually pays no federal income tax. The exceptions apply to former C corporations: a **built-in gains tax** on appreciation that existed at conversion and is recognized within five years, and a tax on **excess net passive income** when C corporation E&P remains.

The built-in gains tax looks at what the property was worth on the day of the conversion. Say that Ursa Packaging, until then a C corporation, became an S corporation on January 1, 2025, when land that had cost it \$60,000 was worth \$100,000, and that it sells the land in 2028 for \$130,000:

```drawing
# Only the gain from the C corporation years is taxed to Ursa
text: A bar of the $130,000 that Ursa Packaging gets for its land, in three parts. The first $60,000 is what the land cost. The next $40,000 is gain from before 2025, on which Ursa pays the built-in gains tax. The last $30,000 is gain since then, which only its shareholders are taxed on.
slide: reg/13.3/tax/2
stack max=130000 The land, sold in 2028 for $130,000
- gray 60000 $60,000 ;; What it cost
- dark 40000 $40,000 ;; Gain before 2025: // built-in gains tax
- green 30000 $30,000 ;; Gain since then: // no such tax
```

<MultipleChoice id="MCQ-REG-00782">

Panda Industries, an S corporation, reports the following for the current year:

| Item | Amount |
|---|---:|
| Gross receipts | \$800,000 |
| Cost of goods sold | 300,000 |
| Salaries to employees who own no stock | 150,000 |
| Salary to Lin, the sole shareholder, who works full time (reasonable compensation) | 90,000 |
| MACRS depreciation | 40,000 |
| Section 179 expense | 25,000 |
| Charitable contributions | 10,000 |
| Distributions to Lin | 70,000 |

What amount should Panda report as ordinary business income on its Form 1120-S?

- \$150,000
  > This also deducts the \$70,000 of distributions. Distributions to a shareholder are not deductible; they reduce the shareholder's stock basis.
- \$185,000
  > This nets the §179 expense and the charitable contributions into ordinary income. Both are separately stated, because each is subject to limits applied at the shareholder level.
- [o] \$220,000
  > Gross receipts less cost of goods sold, both salaries, and MACRS depreciation: \$800,000 - \$300,000 - \$150,000 - \$90,000 - \$40,000 = \$220,000.
- \$310,000
  > This leaves out Lin's \$90,000 salary. Reasonable compensation paid to a shareholder-employee is deductible wages, like any other employee's pay.

Ordinary business income nets the items that need no special treatment at the shareholder level: gross receipts, cost of goods sold, salaries (including Lin's reasonable compensation, which is reported on his W-2), and regular MACRS depreciation, for \$220,000. The §179 expense and the charitable contributions are separately stated on Schedule K and the K-1, because each shareholder applies his or her own limits to them. The distributions are neither income nor deductions: they reduce Lin's stock basis.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00783">

Each of the following calendar-year corporations sells land at a gain in 2026. A corporation described as converted was a C corporation until its S election took effect on January 1 of the year shown, and any land it owned on that date was then worth more than its basis. Which corporation owes federal income tax at the corporate level on its gain?

- Always an S corporation; sells land it bought in 2016
  > A corporation that has always been an S corporation has no appreciation from C corporation years. Its gain passes through to the shareholders, and it pays no tax.
- Converted in 2018; sells land it bought in 2010
  > The built-in gains tax reaches only gain recognized within five years after the conversion, a period that ended on December 31, 2022. The 2026 gain simply passes through.
- Converted in 2023; sells land it bought in 2024
  > Land bought after the conversion carries no appreciation from C corporation years, so the built-in gains tax does not reach it, even within the five-year period.
- [o] Converted in 2023; sells land it bought in 2010
  > The land had appreciated while the corporation was a C corporation, and 2026 falls within the five years that began on January 1, 2023, so the built-in gain is taxed at the corporate level.

An S corporation usually pays no federal income tax, but a former C corporation that recognizes gain within five years after converting pays the built-in gains tax on the appreciation that existed on the conversion date. That keeps a C corporation from escaping corporate tax on gains that arose in its C corporation years by electing S status just before a sale. Only the corporation that converted in 2023 and sells land it owned at conversion meets both conditions; the other three owe no corporate-level tax, and their gains pass through to the shareholders.

</MultipleChoice>

### QBI deduction {/* #qbi-deduction */}

Shareholders may claim the **§199A QBI deduction** of up to **20%** of the qualified business income that passes through, computed on their own returns. The One Big Beautiful Bill Act (OBBBA, P.L. 119-21) made the deduction permanent. **Reasonable compensation** paid to a shareholder-employee is wages, not QBI. See [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md) for the computation.

<MultipleChoice id="MCQ-REG-00784">

Lin owns all of the stock of Panda Industries, an S corporation whose business is not a specified service trade or business. In 2026, Panda pays Lin \$90,000 of wages, which is reasonable compensation for his work, and reports \$150,000 of ordinary business income after deducting them. Lin and his spouse file jointly. Their taxable income before the QBI deduction is \$260,000, with no capital gains, which is below the threshold at which the SSTB and W-2 wage limits begin to apply. What is Lin's QBI deduction for 2026?

- \$12,000
  > This subtracts Lin's wages from ordinary business income a second time: 20% × (\$150,000 - \$90,000). Panda already deducted the wages in arriving at \$150,000.
- [o] \$30,000
  > QBI is Panda's \$150,000 of ordinary business income, which already leaves out Lin's wages. Twenty percent of it is \$30,000, less than 20% of taxable income (\$52,000).
- \$48,000
  > This counts Lin's \$90,000 of wages as QBI: 20% × \$240,000. Reasonable compensation paid to a shareholder-employee is wages, not qualified business income.
- \$52,000
  > This is 20% of taxable income, which is only the ceiling on the deduction. The deduction starts from 20% of QBI, which is lower here.

The QBI deduction is the lesser of 20% of qualified business income or 20% of taxable income before the deduction (minus net capital gain), and Lin claims it on his own return. His QBI is Panda's \$150,000 of ordinary business income. The \$90,000 of reasonable compensation is wages, not QBI, and Panda has already deducted it. The deduction is the lesser of 20% × \$150,000 = \$30,000 or 20% × \$260,000 = \$52,000, so \$30,000.

</MultipleChoice>

### Fringe benefits for more-than-2% shareholders {/* #fringe-benefits-for-more-than-2-shareholders */}

A shareholder who owns **more than 2%** of the stock is treated like a **partner** for fringe benefit purposes. Health insurance premiums the corporation pays for that shareholder are included in the shareholder's W-2 wages (and the shareholder may then deduct them as self-employed health insurance), and benefits such as group-term life insurance and on-premises meals and lodging are not tax free to that shareholder.

<MultipleChoice id="MCQ-REG-00785">

Maya owns 30% of the stock of Cub Entertainment, an S corporation, and works for it full time at a salary of \$80,000. During the current year, Cub pays \$12,000 of premiums for Maya's coverage under the health insurance plan it maintains for its employees. Maya is not eligible for any other employer's health plan. What amount should Cub report as Maya's wages in box 1 of her Form W-2, and what amount may Maya deduct as self-employed health insurance, respectively?

- \$80,000; \$0
  > This treats the premiums as a tax-free fringe benefit, as they would be for an employee who owns 2% or less. A more-than-2% shareholder is treated like a partner, so the premiums are wages.
- \$80,000; \$12,000
  > This leaves the premiums out of wages but still deducts them. The deduction is available because the premiums are included in Maya's wages first; she cannot both exclude and deduct them.
- \$92,000; \$0
  > This includes the premiums in wages but denies the offsetting deduction. A more-than-2% shareholder whose premiums are included in wages may deduct them as self-employed health insurance.
- [o] \$92,000; \$12,000
  > The premiums are added to Maya's W-2 wages, and because she is not eligible for another employer's plan, she deducts them as an adjustment to income.

Because Maya owns more than 2% of the stock, she is treated like a partner for fringe benefit purposes. Cub deducts the premiums as compensation and includes them in her box 1 wages: \$80,000 + \$12,000 = \$92,000. Maya then deducts the \$12,000 as self-employed health insurance on her own return, so the two entries offset for income tax. An employee who owns 2% or less would simply exclude the premiums.

</MultipleChoice>

#### Who is a more-than-2% shareholder {/* #who-is-a-more-than-2-shareholder */}

The 2% test looks through the family and across the whole year. A person is a more-than-2% shareholder if he or she owns, or is treated as owning under the constructive ownership rules of §318, more than 2% of the stock on any day of the year (§1372(b)). Section 318 treats an individual as owning the stock owned by his or her spouse, children, grandchildren, and parents, but not by siblings or grandparents. So the son of a 40% shareholder who works for the corporation is a more-than-2% shareholder even though he owns no stock himself, and the health insurance premiums the corporation pays for him go into his W-2 wages. A shareholder who sold down to 1% in June is still a more-than-2% shareholder for that whole year. An employee who owns exactly 2%, with no relatives who own stock, is not, because the test is more than 2%; his premiums remain a tax-free fringe benefit.

```drawing
# Whose stock counts as yours
text: Two groups of relatives. Stock owned by your spouse, your children and grandchildren, and your parents counts as yours. Stock owned by your brothers and sisters or your grandparents does not.
slide: reg/13.7/two
buckets h=200
- ![family] It counts as yours
  - Your spouse's
  - Your children's // and grandchildren's
  - Your parents'
- ![grandparent] It does not
  - Your brothers' and sisters'
  - Your grandparents'
```

> **Example:** Lin owns 30% of Panda Industries. His daughter owns no stock but works for Panda, which pays \$6,000 of premiums for her under its health plan for employees. She is treated as owning Lin's 30%, so the \$6,000 is included in her W-2 wages, and she may deduct it as self-employed health insurance if she is not eligible for another employer's plan.

<MultipleChoice id="MCQ-REG-00786">

Polar Co., an S corporation, pays health insurance premiums under the plan it maintains for all of its employees. Ana owns 40% of Polar's stock, and unrelated individuals own the rest. In 2026, Polar pays premiums for the following employees:

| Employee | Stock owned throughout 2026 | Premiums |
|---|---|---:|
| Ana | 40% | \$9,000 |
| Ben, Ana's son | None | 7,000 |
| Nora, Ana's sister | None | 6,000 |
| Lee, who is unrelated to Ana | 2% | 5,000 |

What total amount of these premiums must Polar include in the employees' W-2 wages?

- \$9,000
  > This includes only Ana's premiums. Ben is treated as owning his mother's 40% under the family attribution rules, so he is a more-than-2% shareholder too.
- [o] \$16,000
  > Ana owns 40%, and her son Ben is treated as owning her stock, so both are more-than-2% shareholders: \$9,000 + \$7,000.
- \$21,000
  > This also includes Lee's premiums. Lee owns exactly 2%, and only a shareholder who owns more than 2% is treated like a partner.
- \$22,000
  > This also includes Nora's premiums. The attribution rules reach a shareholder's spouse, children, grandchildren, and parents, but not her siblings.

A more-than-2% shareholder is anyone who owns, directly or through §318 attribution, more than 2% of the stock on any day of the year. Ana owns 40%. Ben, her son, is treated as owning her shares. Nora, her sister, is not, because §318 does not attribute stock between siblings, and Lee's 2% is not more than 2%. Polar includes Ana's and Ben's premiums, \$16,000, in their W-2 wages; Nora's and Lee's premiums are tax-free fringe benefits.

</MultipleChoice>

---

## Accumulated adjustments account (AAA) {/* #accumulated-adjustments-account-aaa */}

The **accumulated adjustments account (AAA)** is a corporate-level account that tracks income the shareholders have already been taxed on but that the corporation has not yet distributed. It matters most when the corporation also has **accumulated E&P** from C corporation years, because it decides whether a distribution is tax free or a dividend.

### Computing AAA for the year {/* #computing-aaa-for-the-year */}

AAA starts at zero on the first day of the S election and is adjusted each year much like stock basis, with two key differences:

| Item | Stock Basis | AAA |
|---|---|---|
| Ordinary income and separately stated income | Increase | Increase |
| **Tax-exempt income** | Increase | **No effect** |
| Losses and deductions | Decrease (not below zero) | Decrease (**can go below zero**) |
| Nondeductible expenses | Decrease | Decrease (except those related to tax-exempt income) |
| Distributions | Decrease (not below zero) | Decrease, but **not below zero** |

> **Example:** Panda Industries, an S corporation that was once a C corporation, begins the year with AAA of \$40,000. During the year it has \$60,000 of ordinary income, \$5,000 of tax-exempt interest, and \$2,000 of nondeductible penalties, and it distributes \$30,000. Ending AAA is \$40,000 + \$60,000 - \$2,000 - \$30,000 = **\$68,000**. The tax-exempt interest increases the shareholders' stock basis but not AAA.

One timing rule matters in a year when losses and deductions (other than distributions) exceed the items that increase AAA. In applying that year's distributions, AAA is measured before the year's **net negative adjustment**, the amount of that excess, so a distribution can come out of AAA as it stood before the loss. The loss is then subtracted after the distribution and can take AAA below zero. With AAA of \$40,000 at the start of a year, a \$50,000 loss, and a \$30,000 distribution, the whole distribution comes out of AAA, and AAA ends the year at \$40,000 - \$30,000 - \$50,000 = (\$40,000).

```drawing
# The distribution goes first, and the loss can take AAA below zero
text: AAA during a year with a loss. It starts at $40,000. The $30,000 distribution comes out first, and then the $50,000 loss, which takes AAA to negative $40,000 at the end of the year.
slide: reg/13.6/lossy/2
bridge h=380 $ min=-40000
- (start) AAA at the start | 40000
- Paid out | -30000
- Loss | -50000
- (total) AAA at the end | -40000
```

<MultipleChoice id="MCQ-REG-00787">

Kodiak Corp. converted from a C corporation to an S corporation several years ago and still has accumulated E&P from its C corporation years. Derek is its sole shareholder. On January 1, 2026, Kodiak's AAA is \$10,000, and Derek's stock basis is \$30,000. For 2026, Kodiak reports a \$25,000 ordinary loss and \$3,000 of tax-exempt interest, and it makes no distributions. What are Kodiak's AAA and Derek's stock basis on December 31, 2026, respectively?

- (\$15,000); \$5,000
  > This gets AAA right but leaves the tax-exempt interest out of stock basis. Tax-exempt income has no effect on AAA, but it does increase stock basis.
- [o] (\$15,000); \$8,000
  > AAA is \$10,000 - \$25,000 = (\$15,000), because losses can take AAA below zero. Stock basis is \$30,000 + \$3,000 - \$25,000 = \$8,000.
- (\$12,000); \$8,000
  > This adds the tax-exempt interest to AAA. Tax-exempt income increases stock basis but has no effect on AAA.
- \$0; \$8,000
  > This stops AAA at zero. Only distributions cannot reduce AAA below zero; losses can make it negative.

AAA and stock basis start from different amounts and move differently. AAA falls by the \$25,000 loss, from \$10,000 to (\$15,000); the tax-exempt interest is ignored, and a loss can push AAA below zero. Stock basis rises by the \$3,000 of tax-exempt interest and falls by the loss: \$30,000 + \$3,000 - \$25,000 = \$8,000, so the whole loss is within Derek's basis. Had Kodiak made a distribution in 2026, up to \$10,000 of it could have come out of AAA, because in a net loss year AAA is measured before the year's loss. From 2027 on, until later income restores the negative AAA, no distribution can come out of AAA, so a distribution would come from accumulated E&P as a dividend.

</MultipleChoice>

### Distribution ordering when accumulated E&P exists {/* #distribution-ordering-when-accumulated-ep-exists */}

| Priority | Source | Tax Treatment |
|----------|--------|--------------|
| 1st | **AAA** | Tax free to the extent of stock basis; reduces basis |
| 2nd | **Accumulated E&P** from C corporation years | **Dividend income**; does not reduce basis |
| 3rd | **Remaining stock basis** | Tax-free return of capital; reduces basis |
| 4th | **Excess** | **Capital gain** |

> **Example:** Bear Co. converted from a C corporation to an S corporation several years ago. It has AAA of \$60,000 and accumulated E&P of \$40,000, and it distributes \$120,000 to its sole shareholder, whose stock basis is \$100,000.
>
> - The first \$60,000 comes from AAA. It is tax free and reduces stock basis to \$40,000.
> - The next \$40,000 comes from accumulated E&P. It is a **dividend** and does not reduce basis.
> - The last \$20,000 is a tax-free return of capital that reduces stock basis to **\$20,000**.
>
> The shareholder has \$40,000 of dividend income and ends with \$20,000 of stock basis.

```drawing
# Bear's $120,000 comes out in three layers
text: A bar of the $120,000 distribution in the order it comes out. The first $60,000 is AAA, tax free. The next $40,000 is accumulated E&P, a dividend. The last $20,000 is remaining stock basis, tax free.
slide: reg/13.6/deep
stack max=120000 The distribution: $120,000
- green 60000 $60,000 ;; 1. AAA: // tax free
- dark 40000 $40,000 ;; 2. Accumulated E&P: // __=yellow a dividend__
- green 20000 $20,000 ;; 3. Stock basis: // tax free
```

An S corporation with **no** accumulated E&P (one that has always been an S corporation, for example) skips the AAA layers: distributions are tax free up to stock basis, and any excess is capital gain.

<MultipleChoice id="MCQ-REG-00788">

Polar Co. converted from a C corporation to an S corporation several years ago. On January 1, 2026, it has AAA of \$30,000 and accumulated E&P of \$25,000 from its C corporation years. For 2026 it reports \$50,000 of ordinary business income and \$6,000 of tax-exempt interest. On December 31, 2026, it distributes \$100,000 to its sole shareholder, Sarah, whose stock basis on January 1, 2026, was \$40,000. What amount of the distribution is dividend income to Sarah?

- \$0
  > This ignores the accumulated E&P and treats the distribution as tax free up to basis, the rule for an S corporation with no C corporation E&P. Polar has E&P, so the part beyond AAA is a dividend.
- \$14,000
  > This counts the \$6,000 of tax-exempt interest in AAA. Tax-exempt income increases stock basis but not AAA.
- [o] \$20,000
  > AAA before the distribution is \$30,000 + \$50,000 = \$80,000. The first \$80,000 is tax free, and the next \$20,000 comes from accumulated E&P and is a dividend.
- \$25,000
  > This uses only the \$30,000 of AAA at the start of the year. AAA is increased by the year's income before the year-end distribution is applied to it.

AAA at year end, before the distribution, is \$30,000 + \$50,000 = \$80,000 (the tax-exempt interest is left out). Sarah's stock basis before the distribution is \$40,000 + \$50,000 + \$6,000 = \$96,000. The first \$80,000 comes from AAA: tax free, and it reduces her basis to \$16,000. The remaining \$20,000 comes from accumulated E&P and is a dividend that does not reduce basis. Nothing is left over for the return-of-capital or capital gain layers.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00789">

Kodiak Inc. has always been an S corporation and has no accumulated E&P. Its sole shareholder, Nora, has a stock basis of \$20,000 on January 1, 2026. For 2026, Kodiak reports \$30,000 of ordinary business income and a \$5,000 long-term capital loss, and on December 31, 2026, it distributes \$65,000 to Nora. What amount of capital gain does Nora recognize on the distribution?

- [o] \$15,000
  > Basis is first increased by the income, to \$50,000. The distribution is tax free up to that \$50,000, and the \$15,000 excess is capital gain. The loss comes off last and is suspended.
- \$20,000
  > This subtracts the \$5,000 loss before the distribution. Stock basis is reduced by distributions before losses, so the loss does not reduce the tax-free amount.
- \$35,000
  > This treats only the year's \$30,000 of income as tax free. With no accumulated E&P, a distribution is tax free up to the shareholder's entire stock basis, including her basis at the start of the year.
- \$45,000
  > This compares the distribution with Nora's basis at the start of the year. Basis is increased by the year's income before the year-end distribution is applied.

Because Kodiak has no accumulated E&P, the distribution is tax free up to Nora's stock basis, and any excess is capital gain. Her basis is adjusted in order: \$20,000 + \$30,000 of income = \$50,000, then the \$65,000 distribution takes it to zero, leaving \$65,000 - \$50,000 = \$15,000 of capital gain. The \$5,000 capital loss comes off after the distribution, so with no basis left it is suspended and carries forward until Nora has basis to absorb it.

</MultipleChoice>

---

## Shareholder basis {/* #shareholder-basis */}

A shareholder's **stock basis** and **debt basis** decide whether distributions are taxable and how much loss the shareholder can deduct.

### Stock basis ordering {/* #stock-basis-ordering */}

Stock basis starts with the amount paid for the stock (or the basis of property contributed for it) and is adjusted each year in this order:

| Step | Adjustment | Direction |
|------|-----------|-----------|
| 1 | Capital contributions and all income items (ordinary, separately stated, and tax-exempt) | **Increase** |
| 2 | Distributions | **Decrease** (not below zero) |
| 3 | Nondeductible, noncapital expenses (penalties, the disallowed 50% of meals) | **Decrease** (not below zero) |
| 4 | Losses and deductions | **Decrease** (not below zero) |

Because distributions come off **before** losses, a large distribution can use up basis and leave no room to deduct the year's losses.

Suppose a shareholder starts the year with \$30,000 of stock basis, receives \$18,000 of distributions, and has a \$20,000 share of the year's loss. Together that is \$8,000 more than the basis. In the law's order, it is the loss that runs out of basis, not the distribution:

```drawing
# The order protects the distribution
text: Two bars, each of the $18,000 distribution and the $20,000 loss, against $30,000 of basis. In the law's order, the $18,000 distribution is tax free, $12,000 of the loss is deducted, and $8,000 of the loss is suspended. In the wrong order, the $20,000 loss is deducted, $10,000 of the distribution is tax free, and $8,000 of it is taxed as a capital gain.
slide: reg/13.4/orders/2
stack max=38000 The law's order: cash first
- gray 18000 $18,000 ;; Distribution, tax free
- green 12000 $12,000 ;; Loss, deducted
- (hatch) 8000 $8,000 ;; Suspended
- (mark) 30000 Basis
stack max=38000 The wrong order: the loss first
- green 20000 $20,000 ;; Loss, deducted
- gray 10000 $10,000 ;; Distribution, tax free
- dark 8000 $8,000 ;; Capital gain
- (mark) 30000 Basis
```

> **Example:** Jamie owns 100% of Honey Security, an S corporation. Her stock basis at the start of the year is \$50,000. During the year, Honey Security has \$80,000 of ordinary business income, \$5,000 of tax-exempt interest, \$8,000 of charitable contributions, and \$2,000 of nondeductible expenses, and it distributes \$30,000 to her.

| Step | Amount |
|------|-------:|
| Beginning stock basis | \$50,000 |
| + Ordinary income | \$80,000 |
| + Tax-exempt interest | \$5,000 |
| - Distribution | (\$30,000) |
| - Nondeductible expenses | (\$2,000) |
| - Charitable contributions | (\$8,000) |
| **Ending stock basis** | **\$95,000** |

<MultipleChoice id="MCQ-REG-00790">

Ana owns all of the stock of Bear Co., which has always been an S corporation. Her stock basis on January 1, 2026, is \$50,000. For 2026, Bear pays Ana \$60,000 of wages, which is reasonable compensation, and reports \$30,000 of ordinary business income after deducting them, \$2,000 of tax-exempt interest, and \$4,000 of cash charitable contributions. It distributes \$10,000 to Ana during the year. On December 31, 2026, Ana sells all of her Bear stock for \$90,000. What amount of gain does Ana recognize on the sale?

- \$18,000
  > This leaves the charitable contributions out of the basis adjustments. Separately stated deductions passed through to Ana reduce her stock basis, so her basis is \$68,000, not \$72,000.
- [o] \$22,000
  > Ana's basis is adjusted for the year's items before the sale: \$50,000 + \$30,000 + \$2,000 - \$10,000 - \$4,000 = \$68,000, and \$90,000 - \$68,000 = \$22,000.
- \$24,000
  > This leaves the tax-exempt interest out of basis. Tax-exempt income increases stock basis, so it is not taxed again when Ana sells the stock.
- \$40,000
  > This uses Ana's basis at the start of the year. Stock basis is adjusted for the year's income, deductions, and distributions before the gain on a sale at year end is measured.

Ana's stock basis increases for the \$30,000 of ordinary business income and the \$2,000 of tax-exempt interest (\$82,000), decreases for the \$10,000 distribution (\$72,000), and decreases for her \$4,000 share of the charitable contributions (\$68,000). Her gain is \$90,000 - \$68,000 = \$22,000. The \$60,000 of wages is taxed to her as compensation and does not affect her stock basis; Bear has already deducted it in arriving at ordinary business income.

</MultipleChoice>

### Debt basis {/* #debt-basis */}

An S corporation shareholder gets **debt basis** only from **loans the shareholder makes directly to the corporation**. Debt the corporation owes to a bank or other third party never creates basis for a shareholder, **even if the shareholder guarantees it**.

| Source of Debt | Creates Shareholder Basis? |
|---------------|-----------------|
| Shareholder's direct loan to the S corporation | Yes |
| Bank loan to the corporation guaranteed by the shareholder | No |
| Other third-party loans to the corporation | No |

The guarantee rule can cost an owner a lot of money. In one case, the owner of several S corporations wanted to deduct their losses. In 1993, his companies had borrowed \$4 million from a bank, and he had signed for the loan with them, guaranteed it, and pledged his stock and a life insurance policy. But the bank never asked him to pay, and he never did. In 2006, a [federal appeals court](https://www.opn.ca6.uscourts.gov/opinions.pdf/06a0278p-06.pdf) ruled that the loan gave him no basis, and it upheld more than \$3 million of tax.

:::caution[S Corporation vs. Partnership Debt]

This is one of the most tested distinctions in REG. A **partner's** share of partnership liabilities increases outside basis. An **S corporation shareholder** gets basis only from his or her own direct loans to the corporation.

:::

<MultipleChoice id="MCQ-REG-00791">

Lee owns 50% of the stock of Grizzly Inc., an S corporation. He is also a 50% general partner in Polar Partners, a general partnership whose two partners share profits, losses, and liabilities equally. In 2026, Grizzly borrows \$100,000 from a bank, and Lee personally guarantees the loan. Lee also lends Grizzly \$20,000 of his own money in exchange for a note. Polar Partners borrows \$100,000 from a bank on a recourse loan that no partner guarantees. By what amounts do these loans increase Lee's basis in Grizzly (stock and debt basis combined) and his outside basis in Polar Partners, respectively?

- \$0; \$50,000
  > This gets the partnership right but gives no basis for the \$20,000 Lee lent Grizzly himself. A shareholder's direct loan to the S corporation creates debt basis.
- \$20,000; \$0
  > This applies the S corporation rule to the partnership. A partner's share of partnership liabilities increases outside basis, whether or not he guarantees them.
- [o] \$20,000; \$50,000
  > Only Lee's direct loan gives him basis in Grizzly, and his 50% share of the partnership's \$100,000 loan increases his outside basis in Polar Partners.
- \$120,000; \$50,000
  > This gives Lee basis for the bank loan he guaranteed. Debt an S corporation owes to a bank never creates shareholder basis, even with a guarantee.

For an S corporation shareholder, only a loan the shareholder makes directly to the corporation creates debt basis, so Lee's basis in Grizzly increases by \$20,000; the guaranteed bank loan adds nothing. For a partner, the share of partnership liabilities is treated as a contribution of money, so Lee's outside basis in Polar Partners increases by 50% × \$100,000 = \$50,000, even though he signed nothing.

</MultipleChoice>

#### Payments on a guarantee and back-to-back loans {/* #payments-on-a-guarantee-and-back-to-back-loans */}

Two refinements of the guarantee rule come up often. First, a shareholder who actually pays on a guarantee, with his or her own money, gets debt basis for the amount paid. Signing the guarantee creates nothing, but once the shareholder pays the lender, the corporation owes the shareholder, who now stands in the lender's place as its creditor. The part of the loan the shareholder has not paid still adds nothing.

Second, what matters is to whom the corporation owes the money, not where the money came from. If a shareholder borrows from a bank personally and lends the proceeds to the corporation, the corporation's debt runs to the shareholder, so the loan creates debt basis even though a bank supplied the cash. The reverse arrangement, a bank loan to the corporation that the shareholder guarantees, does not. A loan to the corporation from anyone else, such as a relative of the shareholder or another company the shareholder owns, creates no basis for the shareholder either.

```drawing
# The same bank's money, with two results
text: Two ways for a bank's money to reach the corporation. When the bank lends to the corporation and the shareholder guarantees the loan, the corporation owes the bank, and there is no debt basis. When the bank lends to the shareholder, who lends the money to the corporation, the corporation owes the shareholder, and the loan is debt basis.
slide: reg/13.5/owe/4
svg h=640
<g><picture name="bank" x="120" y="230" width="220" height="200" /><text x="120" y="282" text-anchor="middle">Bank</text></g>
<g><picture name="drive-in" x="860" y="230" width="230" height="200" /><text x="860" y="282" text-anchor="middle">Corporation</text></g>
<road y="140" from="250" to="730" /><text class="ax" x="490" y="200" text-anchor="middle">With a guarantee</text>
<g><text x="1040" y="120" font-weight="500">It owes the bank</text><text x="1040" y="172">No debt basis</text></g>
<g><picture name="bank" x="120" y="580" width="220" height="200" /><text x="120" y="632" text-anchor="middle">Bank</text></g>
<g><picture name="roger" x="490" y="580" width="220" height="210" /><text x="490" y="632" text-anchor="middle">Shareholder</text></g>
<g><picture name="drive-in" x="860" y="580" width="230" height="200" /><text x="860" y="632" text-anchor="middle">Corporation</text></g>
<road y="490" from="250" to="370" class="green" />
<road y="490" from="610" to="730" class="green" />
<g><text x="1040" y="470" font-weight="500">It owes the shareholder</text><text x="1040" y="522">The loan is debt basis</text></g>
[phone]
svg h=880
<g><picture name="bank" x="130" y="190" width="190" height="170" /><text x="130" y="244" text-anchor="middle">Bank</text></g>
<g><picture name="drive-in" x="690" y="190" width="200" height="170" /><text x="690" y="244" text-anchor="middle">Corporation</text></g>
<road y="110" from="240" to="580" /><text class="ax" x="410" y="170" text-anchor="middle">With a guarantee</text>
<g><text x="0" y="330" font-weight="500">It owes the bank</text><text class="ax" x="0" y="382">No debt basis</text></g>
<g><picture name="bank" x="100" y="660" width="180" height="170" /><text x="100" y="714" text-anchor="middle">Bank</text></g>
<g><picture name="roger" x="405" y="660" width="180" height="180" /><text x="405" y="714" text-anchor="middle">Shareholder</text></g>
<g><picture name="drive-in" x="715" y="660" width="190" height="170" /><text x="715" y="714" text-anchor="middle">Corporation</text></g>
<road y="580" from="205" to="300" class="green" />
<road y="580" from="510" to="605" class="green" />
<g><text x="0" y="800" font-weight="500">It owes the shareholder</text><text class="ax" x="0" y="852">The loan is debt basis</text></g>
```

> **Example:** Grizzly Inc. owes a bank \$60,000, and Lee, its sole shareholder, guaranteed the loan. When Grizzly misses payments, Lee pays the bank \$25,000 from his savings. His debt basis increases by \$25,000; the \$35,000 that Grizzly still owes the bank adds nothing.

<MultipleChoice id="MCQ-REG-00792">

Lee owns all of the stock of Grizzly Inc., an S corporation, and had no debt basis at the start of 2026. During 2026, the following occur:

1. Grizzly defaults on a \$100,000 bank loan that Lee had personally guaranteed, and Lee pays the bank \$30,000 from his own savings.
2. Lee borrows \$40,000 from his own bank on a personal loan and lends the money to Grizzly in exchange for Grizzly's note payable to him.
3. Lee's brother lends Grizzly \$25,000 in exchange for Grizzly's note payable to the brother.

Before taking into account Grizzly's 2026 income or loss, what is Lee's debt basis at the end of 2026?

- \$30,000
  > This leaves out the \$40,000 Lee lent Grizzly because the money came from a bank. Grizzly owes Lee, so the loan creates debt basis.
- \$40,000
  > This leaves out the \$30,000 Lee paid on the guarantee. A guarantee alone creates no basis, but paying on it makes Lee the corporation's creditor for the amount paid.
- [o] \$70,000
  > Lee's payment on the guarantee (\$30,000) and his own loan to Grizzly (\$40,000) both leave Grizzly owing Lee.
- \$95,000
  > This also counts the brother's loan. Debt basis comes only from debt the corporation owes the shareholder himself, not a relative.

An S corporation shareholder has debt basis only in debt the corporation owes directly to him. Lee's \$30,000 payment on the guarantee makes him Grizzly's creditor for that amount, and the \$40,000 he lent Grizzly is owed to him even though he borrowed it from his bank. The \$70,000 still owed to the bank on the guaranteed loan and the brother's \$25,000 loan add nothing. Lee's debt basis is \$30,000 + \$40,000 = \$70,000.

</MultipleChoice>

### Losses limited to stock and debt basis {/* #losses-limited-to-stock-and-debt-basis */}

A shareholder can deduct passed-through losses only up to **stock basis plus debt basis**. Losses first reduce stock basis to zero and then reduce debt basis. Any excess is **suspended** and carries forward indefinitely, to be used when basis is restored. When debt basis has been reduced, later net income restores **debt basis first**, before it increases stock basis.

> **Example:** Marcus owns 100% of Cub Entertainment, an S corporation. His stock basis is \$10,000, and he has lent the corporation \$15,000, so his debt basis is \$15,000. Cub Entertainment passes through a \$35,000 ordinary loss. Marcus deducts **\$25,000** (his total basis), stock and debt basis both fall to zero, and the remaining **\$10,000** is suspended.

<MultipleChoice id="MCQ-REG-00793">

Derek owns 100% of Kodiak Corp., an S corporation. At January 1, 2026, his stock basis is \$20,000, and he has lent Kodiak \$8,000 under a written note. He has also personally guaranteed a \$5,000 bank loan to Kodiak. For 2026, Kodiak reports a \$30,000 ordinary loss, \$4,000 of tax-exempt interest, and \$1,000 of nondeductible penalties, and it distributes \$10,000 to Derek. Before the at-risk and passive activity limits, what amount of the ordinary loss may Derek deduct for 2026?

- \$13,000
  > This is Derek's stock basis after the income, distribution, and nondeductible items. It leaves out his \$8,000 of debt basis from the loan he made directly to Kodiak.
- [o] \$21,000
  > Stock basis is \$20,000 + \$4,000 - \$10,000 - \$1,000 = \$13,000, and debt basis is \$8,000. The loss is deductible up to \$21,000, and \$9,000 is suspended.
- \$26,000
  > This counts the \$5,000 bank loan Derek guaranteed. A guarantee does not give an S corporation shareholder debt basis; only a loan he makes directly to the corporation does.
- \$30,000
  > This applies the loss before the distribution. Stock basis is reduced by distributions before losses, so the \$10,000 distribution uses up basis that would otherwise absorb the loss.

Stock basis is adjusted in order: increase for the \$4,000 of tax-exempt interest (\$24,000), decrease for the \$10,000 distribution (\$14,000), decrease for the \$1,000 of nondeductible penalties (\$13,000), and then the loss. The loss uses the \$13,000 of stock basis and then the \$8,000 of debt basis from Derek's direct loan, so he deducts \$21,000. The other \$9,000 is suspended and carries forward indefinitely. The guaranteed bank loan adds nothing.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00794">

Marcus owns 100% of Cub Entertainment, an S corporation. He lent Cub \$15,000 in exchange for a written note, and losses passed through by December 31, 2026, reduced both his stock basis and his basis in the note to zero. He has no suspended losses. For 2027, Cub reports \$40,000 of ordinary business income and \$3,000 of tax-exempt interest. It makes no distributions and does not repay any of the loan. What are Marcus's basis in the note and his stock basis on December 31, 2027, respectively?

- \$0; \$43,000
  > This adds all of the year's income to stock basis. When losses have reduced debt basis, the next net increase restores debt basis first.
- \$15,000; \$25,000
  > This restores debt basis correctly but leaves the tax-exempt interest out of the increase. Tax-exempt income is part of the net increase that restores basis.
- [o] \$15,000; \$28,000
  > The \$43,000 net increase first restores the \$15,000 of debt basis that losses took, and the remaining \$28,000 increases stock basis.
- \$43,000; \$0
  > This puts the whole increase into debt basis. Debt basis is restored only up to the \$15,000 that losses took away, and the rest goes to stock basis.

Cub's income items for 2027 total \$40,000 + \$3,000 = \$43,000, with nothing to subtract, so the net increase is \$43,000. Because losses reduced Marcus's debt basis, the net increase restores debt basis first, but only to its \$15,000 face amount. The remaining \$43,000 - \$15,000 = \$28,000 increases his stock basis. With his debt basis fully restored, a later repayment of the note would be a tax-free return of basis.

</MultipleChoice>

#### Allocating a loss that exceeds basis {/* #allocating-a-loss-that-exceeds-basis */}

When a shareholder's losses and deductions for the year exceed his or her stock and debt basis, the limit does not fall on the ordinary loss first. The basis available is spread over all of the year's loss and deduction items in proportion to their size, separately stated items included: the ordinary loss, capital and §1231 losses, the §179 deduction, and charitable contributions. Each item is allowed in the ratio of total basis to total losses and deductions. The disallowed part of each item is suspended and keeps its character, so a suspended capital loss comes back in a later year as a capital loss, not as an ordinary loss. Nondeductible expenses are not part of the proration; they reduce basis before the losses, as the ordering table shows.

> **Example:** Kodiak Inc. passes through to Derek, its sole shareholder, a \$30,000 ordinary loss and a \$10,000 long-term capital loss. Derek's stock and debt basis total \$20,000, half of the \$40,000 of losses. He deducts \$15,000 of the ordinary loss and \$5,000 of the capital loss. The other \$15,000 of ordinary loss and \$5,000 of capital loss are suspended.

<MultipleChoice id="MCQ-REG-00795">

Jamie owns all of the stock of Honey Security, an S corporation, and materially participates in its business. After adjusting for 2026 income items and distributions, her stock basis is \$18,000, and she has \$12,000 of debt basis from a loan she made directly to the corporation. For 2026, Honey Security passes through the following:

| Item | Amount |
|---|---:|
| Ordinary business loss | \$36,000 |
| Net Section 1231 loss | 12,000 |
| Cash charitable contributions | 12,000 |

Before the at-risk and passive activity limits, what amount of the ordinary business loss may Jamie deduct for 2026?

- [o] \$18,000
  > Jamie's \$30,000 of basis is half of the \$60,000 of losses and deductions, so half of the \$36,000 ordinary loss is allowed.
- \$22,500
  > This prorates the basis over the two losses but leaves out the charitable contributions: \$30,000 × \$36,000 ÷ \$48,000. Separately stated deductions share in the proration too.
- \$30,000
  > This applies all of Jamie's basis to the ordinary loss first. The basis limit is spread over all of the loss and deduction items in proportion to their size.
- \$36,000
  > This ignores the basis limit. Losses and deductions are deductible only up to stock basis plus debt basis, here \$30,000.

Jamie's losses and deductions total \$36,000 + \$12,000 + \$12,000 = \$60,000, and her basis is \$18,000 + \$12,000 = \$30,000. The limit is allocated pro rata, so 50% of each item is allowed: \$18,000 of the ordinary loss, \$6,000 of the §1231 loss, and \$6,000 of the contributions. The other half of each is suspended, keeps its character, and carries forward until she has basis to absorb it.

</MultipleChoice>

#### Suspended losses after a sale or termination {/* #suspended-losses-after-a-sale-or-termination */}

A suspended loss belongs to the shareholder personally and carries forward only while he or she still owns stock in the corporation. If the shareholder sells or gives away all of the stock, any loss still suspended is lost for good: it does not pass to the buyer or the donee, and it neither increases the seller's basis nor reduces the gain on the sale. The one exception is a transfer to a spouse, or to a former spouse incident to a divorce, where the suspended loss moves with the stock to the new owner.

When the S election ends, the shareholder gets one last chance. Losses still suspended at the end of the last S year are treated as incurred on the last day of the **post-termination transition period**, which generally ends one year after the last day of the S year or, if later, on the due date (with extensions) of the last Form 1120-S. They are deductible then, but only up to the shareholder's **stock** basis on that day. Debt basis does not count, so a shareholder who wants the deduction contributes capital during the period rather than lending money.

> **Example:** Derek's stock and debt basis in Kodiak Inc. are zero, and \$15,000 of his losses are suspended, when Kodiak's S election ends at the close of 2026. If he contributes \$10,000 to Kodiak's capital during 2027, he deducts \$10,000 of the suspended losses on December 31, 2027, the end of the period. The other \$5,000 is lost.

<MultipleChoice id="MCQ-REG-00796">

Derek bought all of the stock of Kodiak Inc., an S corporation, several years ago for \$50,000. Losses have since reduced his stock basis and debt basis to zero, and \$15,000 of losses remain suspended. On January 2, 2027, Derek sells all of his stock to Nora, an unrelated individual, for \$40,000. Kodiak has no income or loss for 2027 before the sale. What are Derek's recognized gain (loss) on the sale and the amount of the suspended losses he may deduct for 2027, respectively?

- (\$10,000); \$0
  > This measures the gain from Derek's original \$50,000 cost. Losses passed through over the years reduced his basis to zero, so the whole \$40,000 is gain.
- \$25,000; \$0
  > This adds the suspended losses back to basis, or nets them against the gain. Suspended losses do not increase basis; they are simply lost when the stock is sold.
- [o] \$40,000; \$0
  > Derek's basis is zero, so the \$40,000 price is all gain, and the suspended losses disappear with the sale.
- \$40,000; \$15,000
  > This frees the suspended losses on the sale, as a fully taxable disposition frees suspended passive activity losses. Losses suspended for lack of basis are personal to the shareholder and are lost when the stock is sold.

Derek's stock basis is zero, so he recognizes a \$40,000 gain. Losses suspended under the basis limit carry forward only while the shareholder still owns stock. They do not transfer to Nora, they do not increase Derek's basis, and they are not freed by the sale. Only a transfer to a spouse, or to a former spouse incident to a divorce, would have carried them over to the new owner.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00797">

Ana owns all of the stock of Polar Co., a calendar-year S corporation. On December 31, 2026, her stock basis and debt basis are both zero, and \$30,000 of losses are suspended. Polar's S election is revoked effective January 1, 2027, and Polar files its 2026 Form 1120-S by the original due date. During 2027, Ana contributes \$20,000 of cash to Polar's capital and lends Polar \$8,000 in exchange for a written note. What amount of the suspended losses may Ana deduct?

- \$0
  > This treats the suspended losses as lost when the election ends. They are treated as incurred on the last day of the post-termination transition period and are deductible up to stock basis on that day.
- [o] \$20,000
  > On December 31, 2027, the end of the post-termination transition period, Ana's stock basis is the \$20,000 she contributed, so \$20,000 of the losses is deductible.
- \$28,000
  > This counts the \$8,000 loan. After the election ends, suspended losses are deductible only up to stock basis; debt basis does not count.
- \$30,000
  > This deducts all of the suspended losses. They are deductible only up to Ana's stock basis at the end of the period, and the other \$10,000 is lost.

Polar's last S year ended December 31, 2026. The post-termination transition period runs to the later of one year after that day (December 31, 2027) or the due date of the last S return (March 15, 2027), so it ends December 31, 2027. Ana's suspended losses are treated as incurred on that day, and she may deduct them up to her stock basis then: the \$20,000 she contributed. The \$8,000 loan does not help, because after the election ends the limit is stock basis alone, and the remaining \$10,000 of losses is lost.

</MultipleChoice>

### Repayment of a shareholder loan with reduced basis {/* #repayment-of-a-shareholder-loan-with-reduced-basis */}

If the corporation repays a shareholder loan whose debt basis was reduced by losses, part of each repayment is **gain**. The gain is the repayment times the ratio of the gain built into the loan (face amount minus debt basis) to the face amount. The gain is capital if the loan is evidenced by a written note, and ordinary if it is an open account.

> **Example:** Continue with Marcus. The next year, Cub Entertainment has no net income to restore his debt basis, and it repays \$6,000 of the \$15,000 loan, which is evidenced by a note.
>
> - **His debt basis is \$0:** the entire \$6,000 repayment is capital gain.
> - **If losses had reduced it only to \$5,000:** the gain would be \$6,000 × (\$10,000 ÷ \$15,000) = \$4,000. The other \$2,000 would recover basis, leaving \$5,000 - \$2,000 = \$3,000.

```drawing
# With $5,000 of debt basis, two thirds of the repayment is gain
text: Two bars. The $15,000 loan has $5,000 of debt basis and $10,000 that losses used up, two thirds of it. The $6,000 repayment splits the same way: $2,000 is tax free and $4,000 is gain.
slide: reg/13.5/early/3
stack max=15000 Marcus's loan: $15,000
- gray 5000 $5,000 ;; Debt basis
- (hatch) 10000 $10,000 ;; Used up by losses
stack max=15000 The repayment: $6,000
- gray 2000 $2,000 ;; Tax free
- dark 4000 $4,000 ;; Gain
```

<MultipleChoice id="MCQ-REG-00798">

Sarah owns 100% of Bear Co., an S corporation. Several years ago she lent Bear \$20,000 in exchange for a written note. Losses passed through in earlier years reduced her stock basis to zero and her basis in the note to \$12,000. In 2027, Bear has no income or loss, and it repays \$5,000 of the note's principal. What amount of gain does Sarah recognize on the repayment, and what is her basis in the note afterward, respectively?

- \$0; \$7,000
  > This treats the repayment as a tax-free return of basis because it is less than her \$12,000 of debt basis. Once debt basis has been reduced, each repayment is part gain and part return of basis.
- [o] \$2,000; \$9,000
  > The reduced basis leaves 40% of the note (\$8,000 ÷ \$20,000) as built-in gain, so \$2,000 of the \$5,000 is gain and \$3,000 recovers basis, leaving \$9,000.
- \$3,000; \$10,000
  > This inverts the ratio, using basis over face (60%) to measure the gain. The gain fraction is the face amount minus the debt basis, over the face amount.
- \$5,000; \$12,000
  > This treats the whole repayment as gain, which is right only when debt basis has been reduced to zero. Sarah still has \$12,000 of basis in the note.

The gain on repaying a loan with reduced basis is the repayment times (face amount - debt basis) ÷ face amount: \$5,000 × (\$20,000 - \$12,000) ÷ \$20,000 = \$2,000. The other \$3,000 is a return of basis, so Sarah's basis in the note falls from \$12,000 to \$9,000, and the remaining \$15,000 of principal still carries the same 40% of built-in gain (\$6,000 ÷ \$15,000). Because the loan is evidenced by a written note, the gain is capital gain; on an open account it would be ordinary income.

</MultipleChoice>

---

## Compensation issues {/* #compensation-issues */}

A shareholder who works for the S corporation must be paid **reasonable compensation** as W-2 wages before taking distributions. Wages are subject to payroll taxes, while distributions and flow-through income are not, so the IRS watches for owners who pay themselves too little. If it challenges a low salary successfully, it recharacterizes distributions as wages.

Paying some salary is not enough. A CPA in Iowa was the only shareholder and employee of his own S corporation. It received \$203,651 of profit from his accounting firm in 2002 and \$175,470 in 2003, paid him a salary of \$24,000 each year, and paid out what was left after its costs as distributions. The courts found that his work was worth \$91,044 a year and treated the difference, \$67,044 a year, as wages. In 2012, a [federal appeals court](https://ecf.ca8.uscourts.gov/opndir/12/02/111589P.pdf) upheld the result, a judgment of \$23,431 for employment taxes, penalties, and interest.

## When businesses choose an S corporation {/* #when-businesses-choose-an-s-corporation */}

An S corporation suits a closely held business that wants liability protection, pass-through taxation, and the payroll tax advantage over a sole proprietorship or partnership (only wages, not all income, bear employment taxes). It is a poor fit for owners who need more than one class of stock, more than 100 shareholders, or investors such as partnerships, corporations, or nonresident aliens.

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | S Corporation |
| --- | --- |
| Liability protection | Strong |
| Tax regime | Pass-through taxation |
| Ownership restrictions | Significant |
| Capital raising | More limited than a C corporation |
| Exam focus | Eligibility, AAA, basis, distributions, and reasonable compensation |

## REG quick hits {/* #reg-quick-hits */}

- File Form 1120-S; generally no entity-level income tax.
- Eligibility: domestic corporation, no more than 100 eligible shareholders, one class of stock.
- Elect on **Form 2553** within 2 months and 15 days of the start of the year; **all shareholders** consent.
- The election ends by revocation (more than 50% of shares), by losing eligibility, or by excess passive income for 3 years with C corporation E&P.
- A **5-year wait** applies before re-electing.
- More-than-2% shareholders are treated as partners for fringe benefits.
- AAA ignores tax-exempt income and can go negative from losses, but not from distributions.
- With accumulated E&P, distributions come from AAA, then E&P (dividend), then remaining basis, then capital gain.
- Stock basis order: income, then distributions, then nondeductible expenses, then losses.
- Debt basis comes **only** from direct shareholder loans; guarantees do not count.
- Repayment of a loan with reduced debt basis produces gain.
- Shareholders claim the QBI deduction on their own returns; reasonable compensation is not QBI.

## Bottom line {/* #bottom-line */}

An S corporation gives owners corporate liability protection without corporate-level income tax, but the election comes with strict eligibility limits. On REG, know the qualification and election rules, the termination triggers, the AAA computation and distribution ordering, the stock and debt basis rules (especially the direct-loan-only rule for debt basis), and the line between wages and distributions.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00799">

Bear Co., a calendar-year S corporation, begins 2027 with 99 shareholders, all unrelated individuals who are U.S. citizens. Jamie, one of them, dies on March 1, 2027, and her shares pass to her estate. On August 1, 2027, the estate distributes the shares in equal parts to three of Jamie's friends, none of whom is related to another or already owns Bear stock. On what date does Bear's C corporation year begin?

- January 1, 2027
  > This reaches back to the start of the year, as a revocation filed by the 15th day of the 3rd month does. A disqualifying event ends the election on the day it occurs.
- March 1, 2027
  > This treats Jamie's death, or her estate, as disqualifying. An estate is an eligible shareholder and counts as one, so Bear still has 99 shareholders.
- July 31, 2027
  > This is the last day of Bear's S short year. The C corporation year begins the next day, the date of the disqualifying event.
- [o] August 1, 2027
  > The distribution replaces one shareholder, the estate, with three, giving Bear 101. The election ends that day, and the C corporation year begins.

An estate is an eligible shareholder, so Jamie's death changes nothing: her estate takes her place, and Bear still has 99 shareholders. The estate's distribution to three unrelated friends replaces one shareholder with three, for 101, which breaks the 100-shareholder limit. The election terminates on the date of the disqualifying event, August 1, 2027. Bear's S short year runs from January 1 through July 31, its C short year from August 1 through December 31, and it generally cannot elect S status again for five years without IRS consent.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00800">

Polar Co. converted from a C corporation to an S corporation in 2020 and still has accumulated E&P from its C corporation years. Its passive investment income exceeded 25% of its gross receipts in 2024, 2025, and 2026, and it expects the same in 2027. Its shareholders have not revoked the election. Which of the following describes Polar's S election?

- [o] The election ends on January 1, 2027
  > After three consecutive years of excess passive investment income with C corporation E&P, the election ends at the start of the fourth year.
- The election ends on December 31, 2026
  > This ends the election on the last day of the third year. It ends at the start of the following year, the fourth.
- The election ends on January 1, 2028
  > This waits for a fourth year of excess passive income. Three consecutive years are enough, and the election ends as the fourth begins.
- The election continues, with a tax due
  > The tax on excess net passive income can apply in each year the test is failed, but it does not replace termination. After three consecutive years, the election ends.

An S corporation with accumulated E&P from C corporation years loses its election if its passive investment income exceeds 25% of gross receipts for three consecutive tax years. Polar's third such year is 2026, so the election ends at the start of the fourth, January 1, 2027, and Polar is a C corporation for 2027. In each of the three years it was also subject to the corporate tax on any excess net passive income. A corporation that has always been an S corporation has no C corporation E&P and cannot lose its election this way.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00801">

Jamie owns all of the stock of Honey Security, an S corporation, and works for it full time. Its 2026 records show the following:

| Item | Amount |
|---|---:|
| Gross profit | \$400,000 |
| Wages to employees who own no stock | 120,000 |
| Salary to Jamie (reasonable compensation) | 90,000 |
| Health insurance premiums for Jamie, under the plan for all employees | 12,000 |
| Health insurance premiums for the other employees, under the same plan | 18,000 |
| MACRS depreciation | 30,000 |
| Cash charitable contributions | 5,000 |
| Distributions to Jamie | 50,000 |

What amounts should Honey Security report as ordinary business income and as Jamie's wages in box 1 of her Form W-2, respectively?

- \$80,000; \$102,000
  > This also deducts the \$50,000 of distributions. Distributions are not deductible; they reduce Jamie's stock basis.
- \$125,000; \$102,000
  > This deducts the charitable contributions on page 1. An S corporation's contributions are separately stated so that Jamie applies her own limits.
- \$130,000; \$90,000
  > This treats Jamie's premiums as a tax-free fringe benefit. She owns more than 2% of the stock, so they are included in her W-2 wages, although Honey Security deducts them either way.
- [o] \$130,000; \$102,000
  > Ordinary business income deducts all of the wages and premiums and the depreciation, and Jamie's box 1 wages are her \$90,000 salary plus her \$12,000 of premiums.

Honey Security deducts the wages, all of the health insurance premiums, and the depreciation: \$400,000 - \$120,000 - \$90,000 - \$12,000 - \$18,000 - \$30,000 = \$130,000. The contributions are separately stated, and the distributions are not deductible. Because Jamie owns more than 2% of the stock, she is treated like a partner for fringe benefits: the \$12,000 of premiums paid for her is added to her W-2 wages, for \$102,000 in box 1, and she may deduct it as self-employed health insurance if she qualifies. The other employees exclude their premiums from income.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00802">

Kodiak Corp. converted from a C corporation to an S corporation several years ago. On December 31, 2026, after adjusting for the year's income and before distributions, its AAA is \$20,000 and its accumulated E&P from C corporation years is \$10,000, and Derek, its sole shareholder, has a stock basis of \$45,000. That day Kodiak distributes \$70,000 to Derek. What amounts of dividend income and capital gain does Derek recognize, respectively?

- [o] \$10,000; \$15,000
  > \$20,000 from AAA is tax free and reduces basis to \$25,000, \$10,000 from E&P is a dividend, \$25,000 returns the rest of the basis, and \$15,000 is capital gain.
- \$10,000; \$25,000
  > This reduces stock basis by the dividend. A distribution out of accumulated E&P is a dividend that does not reduce basis, so \$25,000 of basis remains for the return-of-capital layer.
- \$25,000; \$0
  > This treats the amount by which the distribution exceeds basis as a dividend. The dividend layer is limited to accumulated E&P, and an amount beyond basis is capital gain.
- \$50,000; \$0
  > This treats everything beyond AAA as a dividend. Only \$10,000 of accumulated E&P is available, so the dividend layer stops there.

With accumulated E&P, a distribution comes first from AAA, then from E&P, then from remaining stock basis, and any excess is capital gain. The first \$20,000 comes from AAA: tax free, reducing Derek's basis from \$45,000 to \$25,000. The next \$10,000 comes from E&P and is a dividend that does not reduce basis. The next \$25,000 is a tax-free return of the remaining basis, and the last \$15,000 is capital gain. Derek's stock basis ends at zero.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00803">

Nora owns all of the stock of Kodiak Inc., an S corporation. Over the years she advanced Kodiak \$10,000 on open account, with no written note, and losses passed through in earlier years reduced her stock basis to zero and her basis in the advances to \$4,000. In 2027, Kodiak has no income or loss, and it repays \$5,000 of the advances. What does Nora recognize on the repayment?

- \$1,000 of ordinary income
  > This lets the repayment recover all of the basis first and taxes only the excess. Once debt basis has been reduced, each repayment is part gain and part return of basis.
- \$2,000 of ordinary income
  > This inverts the ratio, using basis over face (40%) to measure the gain. The gain fraction is the face amount minus the debt basis, over the face amount.
- \$3,000 of capital gain
  > The amount is right, but capital gain treatment requires a loan evidenced by a written note. Repayment of an open account produces ordinary income.
- [o] \$3,000 of ordinary income
  > The advances carry 60% built-in gain (\$6,000 ÷ \$10,000), so \$3,000 of the \$5,000 is gain, and because there is no written note, it is ordinary income.

The gain on repaying a shareholder loan with reduced basis is the repayment times (face amount - debt basis) ÷ face amount: \$5,000 × (\$10,000 - \$4,000) ÷ \$10,000 = \$3,000. The other \$2,000 recovers basis, leaving \$2,000 of basis in the remaining \$5,000 of advances. Because the advances are an open account rather than a loan evidenced by a written note, the gain is ordinary income, not capital gain.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00804">

Sarah owns all of the stock of Bear Co., an S corporation, and works for it full time. Bear paid her no salary in 2026, distributed \$100,000 to her, and reported \$200,000 of ordinary business income. On examination, the IRS successfully recharacterizes \$60,000 of the distributions as wages, which is reasonable compensation for her work. Ignoring the employer's share of payroll taxes, what are Bear's corrected 2026 ordinary business income and distributions to Sarah, respectively?

- [o] \$140,000; \$40,000
  > The \$60,000 becomes deductible wages, which reduces ordinary business income, and it is no longer a distribution.
- \$140,000; \$100,000
  > This deducts the wages but still counts the \$60,000 as a distribution. A payment recharacterized as wages is no longer a distribution.
- \$200,000; \$40,000
  > This reclassifies the payment but does not deduct it. Wages paid to a shareholder-employee are deductible like any other employee's.
- \$200,000; \$100,000
  > This treats the recharacterization as affecting only payroll taxes. The \$60,000 is now wages: deductible by Bear and taxed to Sarah as compensation rather than distributed.

A shareholder who works for an S corporation must be paid reasonable compensation before taking distributions. When the IRS recharacterizes distributions as wages, the corporation deducts them, so ordinary business income falls to \$200,000 - \$60,000 = \$140,000, and distributions fall to \$100,000 - \$60,000 = \$40,000. Sarah reports \$60,000 of wages and \$140,000 of pass-through income, the same \$200,000 in total, but the wages now bear Social Security and Medicare taxes.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00805">

Lin owns all of the stock of Panda Industries, an S corporation. For 2026, Panda's income before any pay to Lin is \$200,000. Panda pays Lin \$90,000 of wages, which is reasonable compensation, and distributes the remaining \$110,000 to him. Ignoring the employer's share of payroll taxes, what amount of Lin's income from Panda is subject to Social Security and Medicare taxes?

- \$0
  > This treats all of an S corporation's payments to its owner as free of employment taxes. Wages paid to a shareholder-employee are subject to Social Security and Medicare taxes like any employee's.
- [o] \$90,000
  > Only the wages bear employment taxes. The \$110,000 of ordinary business income that passes through to Lin does not.
- \$110,000
  > This taxes the pass-through income instead of the wages. Ordinary business income that passes through to a shareholder, and its distribution, are not subject to employment taxes.
- \$200,000
  > This treats Lin like a sole proprietor, whose entire net earnings are subject to self-employment tax. An S corporation's pass-through income is not self-employment income.

An S corporation's owner-employee pays Social Security and Medicare taxes only on wages. The rest of the income, \$200,000 - \$90,000 = \$110,000, passes through as ordinary business income, which is taxed to Lin but is not self-employment income, and its distribution is tax free to the extent of his stock basis. That difference is the payroll tax advantage that leads many closely held businesses to choose S status, and it is why the IRS insists on reasonable compensation.

</MultipleChoice>
