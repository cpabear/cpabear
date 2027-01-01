---
uid: reg-s-corporation
description: "S corporation tax: eligibility, the election, separately stated items, AAA, and shareholder basis. Free REG chapter with practice questions."
---

# S Corporation

<Picture name="shield" />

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

```drawing
id: FIG-REG-00391
# What ends Bear's election, and what does not
text: Ends it: A nonresident alien buys stock. Does not: Nonvoting common stock; A charity as a shareholder; Passive income, with no C corporation past.
buckets
- Ends it
  - __A nonresident alien buys stock__
- Does not
  - Nonvoting common stock
  - A charity as a shareholder
  - Passive income, with no C corporation past
```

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

```drawing
id: FIG-REG-00392
# A family of 12 counts as one shareholder
text: A table. Unrelated individuals, People: 90; Count: 90. The family, People: 12; Count: 1. The estate, People: 1; Count: 1. The charity, People: 1; Count: 1. Total, People: 104; Count: 93.
table Shareholders | People | Count
- Unrelated individuals | 90 | 90
- The family | 12 | __1__
- The estate | 1 | 1
- The charity | 1 | 1
- (total) Total | 104 | 93
```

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

<Picture name="will" />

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

```drawing
id: FIG-REG-00393
# What a trust needs to be a QSST
text: Questions in order. Is there one income beneficiary? If no: Needs an ESBT election. A U.S. citizen or resident? If no: Needs an ESBT election. Is all of the income paid out? If no: Needs an ESBT election. At the end: Can hold Bear's stock, once the beneficiary elects.
fork
- Is there one income beneficiary? | No > Needs an ESBT election
- A U.S. citizen or resident? | No > Needs an ESBT election
- Is all of the income paid out? | No > Needs an ESBT election
- (end) Can hold Bear's stock, once the beneficiary elects
[phone]
fork
- Is there one income beneficiary? | No > Needs an ESBT election
- A U.S. citizen or resident? | No > Needs an ESBT election
- Is all of the income paid out? | No > Needs an ESBT election
- (end) Can hold Bear's stock
```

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

```drawing
id: FIG-REG-00394
# An ESBT counts as everyone it can pay now
text: The ESBT's 10 people: 6 it may pay now: Count as 6; 4 who come later: Do not count yet. 90 + 1 + 1 + 6 = 98 shareholders.
tree
- The ESBT's 10 people
  - 6 it may pay now ;; Count as 6
  - 4 who come later ;; Do not count yet
small 90 + 1 + 1 + 6 = 98 shareholders
```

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
id: FIG-REG-00249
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

Kodiak Corp., a calendar-year corporation, is incorporated on January 10, 2027, first has shareholders and assets on February 1, 2027, and begins business on March 3, 2027. What is the last day on which it can file Form 2553 to be an S corporation for its first tax year?

- March 15, 2027
  > This is the deadline for an existing calendar-year corporation, 2 months and 15 days after January 1. A new corporation's window runs from the day its first tax year begins.
- March 24, 2027
  > This counts from the date of incorporation. Incorporating alone does not start the tax year; it starts when the corporation first has shareholders, acquires assets, or begins business.
- [o] April 15, 2027
  > Kodiak's first tax year began on February 1, when it first had shareholders and assets. Two months run through March 31, and 15 more days end on April 15.
- May 17, 2027
  > This counts from March 3, when Kodiak began business. The tax year starts on the earliest of the three events, and Kodiak had shareholders and assets a month earlier.

A new corporation's first tax year begins on the earliest of the dates it first has shareholders, acquires assets, or begins business. For Kodiak that is February 1, 2027, when it issued stock and acquired assets. The election is timely for that year if it is filed within 2 months and 15 days of that date: two months end on March 31, and 15 more days end on April 15, 2027. A later filing would make the election effective for 2028, unless the IRS grants relief for a late election.

```drawing
id: FIG-REG-00395
# The clock starts with the first stock or assets
text: A timeline. January 10: Incorporated. February 1: Stock and assets. March 3: Business begins. April 15: Last day to file. A period: 2 months and 15 days.
timeline 0..3.7 pad=40
- 0.3 w=330 January 10 ;; Incorporated
- 1 w=330 February 1 ;; Stock and assets
- 2.07 w=330 March 3 ;; Business begins
- 3.47 w=330 __April 15__ ;; Last day to file
- span green 1..3.47 2 months and 15 days
```

</MultipleChoice>

### Shareholder consent {/* #shareholder-consent */}

<Picture name="bella-refuses" />

**Every shareholder** who owns stock when the election is filed must consent. For an election filed during the year it is to take effect, anyone who owned stock earlier in that year and has since sold it must also consent; if any of them does not, or if the corporation was not eligible for the whole pre-election part of the year, the election starts the next year.

> **Example:** Sarah and Marcus each own 50% of Salmon Entertainment, a calendar-year C corporation. To be an S corporation for all of 2027, Salmon must file Form 2553 by **March 15, 2027**, and both Sarah and Marcus must consent.

<MultipleChoice id="MCQ-REG-00778">

On February 20, 2027, Grizzly Inc., a calendar-year C corporation, files Form 2553 to elect S status for 2027 and is otherwise eligible. Every shareholder on that date consents, but Tom, who sold all of his stock to Ann, another shareholder, on January 25, 2027, refuses. On what date does the S election take effect?

- January 1, 2027
  > This counts only the shareholders who own stock when the form is filed. For an election meant to cover the current year, anyone who held stock earlier in that year must also consent.
- January 26, 2027
  > This starts the S year the day after Tom sold his stock, as if his refusal mattered only for the days he owned shares. An election cannot start partway through a year this way.
- February 20, 2027
  > An S election does not take effect on the day the form is filed. It takes effect at the start of a tax year: this one, or the next if the election fails for this one.
- [o] January 1, 2028
  > Tom held stock earlier in 2027 and did not consent, so the election, although filed by March 15, is treated as made for the following tax year.

An election filed within the first 2 months and 15 days of the year is effective for that year only if every person who held stock at any time during the year before the election consents and the corporation was eligible for that whole period. Tom owned stock in January and refused, so the election is treated as made for 2028. Grizzly is a C corporation for all of 2027 and an S corporation from January 1, 2028.

```drawing
id: FIG-REG-00396
# One former owner's refusal costs Grizzly a year
text: A timeline. January 25, 2027: Tom sells. February 20: Form 2553, without Tom. January 1, 2028. A period: Still a C corporation. A period: S corporation.
timeline 0..15 pad=40
- 0.8 w=330 January 25, 2027 ;; Tom sells
- 1.7 ^ w=330 February 20 ;; Form 2553, without Tom
- 12 w=330 January 1, 2028
- span gray 0..12 Still a C corporation
- span green 12..15 S corporation
```

</MultipleChoice>

### Required tax year {/* #required-tax-year */}

An S corporation must generally use a **calendar year** (ending December 31). It may adopt or retain a fiscal year only if it establishes a valid **business purpose** (such as a natural business year, where at least 25% of gross receipts occur in the last two months of the selected year for three consecutive years) or makes a **fiscal-year election** (limiting deferral to three months or less and making required tax deposits to offset the deferral).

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

```drawing
id: FIG-REG-00397
# Nonvoting shares count toward the half
text: A bar. All 1,000 shares: 450 (consent), 250 (other voting), 300 (nonvoting) and Half: 500.
stack max=1000 All 1,000 shares
- green 450 450 ;; Consent
- gray 250 250 ;; Other voting
- gray 300 300 ;; Nonvoting
- (mark) 500 Half: 500
```

</MultipleChoice>

### 2. Ceasing to be eligible {/* #2-ceasing-to-be-eligible */}

If the corporation fails **any** eligibility requirement (for example, a nonresident alien or a partnership buys stock, or a 101st shareholder appears), the election ends on the **date of the disqualifying event**. The S corporation year ends the day before, and a C corporation year begins that day.

<RealExample logos="dominos" title="The deal that ended an S election">

<Picture name="reg/13.2/pizza" />

Domino's Pizza was an S corporation for not quite two years. It made the election on December 30, 1996. On December 21, 1998, investors that included funds of Bain Capital bought about 93% of its parent company's common stock and also received preferred stock, and Domino's was a C corporation again that same day. Its [annual report for 1999](https://www.sec.gov/Archives/edgar/data/1079458/000106731200000145/0001067312-00-000145.txt) names the deal as the reason but not the rule. As we read it, the new owners and the preferred stock did not fit the rules: partnerships and corporations cannot own S corporation stock, and preferred stock is a second class.

</RealExample>

### 3. Excess passive investment income (former C corporations only) {/* #3-excess-passive-investment-income-former-c-corporations-only */}

If an S corporation has **accumulated earnings and profits (E&P)** from years when it was a C corporation, and its **passive investment income** (interest, dividends, rents, royalties, and similar income) exceeds **25%** of gross receipts for **three consecutive tax years**, the election ends at the start of the **fourth** year. A corporation that has always been an S corporation has no C corporation E&P and cannot lose its election this way.

### Short years and the 5-year wait {/* #short-years-and-the-5-year-wait */}

When an election ends mid-year, the year's income is split between the short S year and the short C year either **pro rata by day** (the default) or by an **actual closing of the books**, which requires the consent of every affected shareholder. The books must be closed, with or without consent, when 50% or more of the stock is sold or exchanged during the year. After a termination or revocation, the corporation generally **cannot re-elect** S status for **five tax years** without IRS consent. The IRS can waive a termination that was inadvertent and promptly corrected.

<Picture name="gavin-sells" />

Suppose Sun Bear Co., a calendar-year S corporation, earns \$500,000 in 2027, and on May 27 one of its shareholders sells 2% of the stock to a partnership. The election ends that day for every shareholder, however small the sale. The S year has 146 of the 365 days, so by the day it gets \$200,000 of the income, which goes on the shareholders' returns. The C year gets the other \$300,000, which is taxed to Sun Bear at 21%.

```drawing
id: FIG-REG-00250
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

```drawing
id: FIG-REG-00398
# Without a date, March 15 would decide
text: A table. Filed by March 15, no date: January 1, 2027. Filed later, no date: January 1, 2028. Names a later date: That date: July 1.
table The revocation | Takes effect
- Filed by March 15, no date | January 1, 2027
- Filed later, no date | January 1, 2028
- Names a later date | __That date: July 1__
[phone]
table Revocation | Takes effect
- No date, by March 15 | Jan 1, 2027
- No date, later | Jan 1, 2028
- Names a date | __July 1, 2027__
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00781">

On May 1, 2027, a shareholder of Polar Co., a calendar-year S corporation, sells 5% of its stock to a nonresident alien, and the S election terminates. No other shares are sold in 2027, and the shareholders do not elect to close the books. Polar's 2027 ordinary income is \$730,000, including \$300,000 earned from January 1 through April 30. What amount of ordinary income does Polar report on its short S corporation return for 2027?

- [o] \$240,000
  > The S short year runs from January 1 through April 30, 120 of the year's 365 days, so it gets 120/365 × \$730,000 = \$240,000.
- \$300,000
  > This uses the income the books show through April 30, the closing-of-the-books method. That method requires an election consented to by every affected shareholder, and none was made.
- \$490,000
  > This is the C short year's share, for the 245 days from May 1 through December 31. Polar is a C corporation from the day of the sale.
- \$730,000
  > This passes the whole year's income through, as if the election ended on December 31. A termination by an ineligible shareholder ends the S year on the day before the sale.

The election terminates on May 1, 2027, the date of the sale to an ineligible shareholder, so the S short year is January 1 through April 30 (120 days) and the C short year is May 1 through December 31 (245 days). Without an election to close the books, the year's income is allocated pro rata by day: \$730,000 ÷ 365 = \$2,000 a day. The S short year gets \$240,000, which passes through to the shareholders, and Polar pays corporate tax on the other \$490,000 on its short C corporation return.

```drawing
id: FIG-REG-00399
# The days split the year, not the books
text: Bars to compare. By days, at $2,000 a day: $240,000 (S corporation: 120 days) and $490,000 (C corporation: 245 days). By the books, which no one elected: $300,000 (to April 30) and $430,000 (from May 1).
stack max=730000 By days, at $2,000 a day
- green 240000 __$240,000__ ;; S corporation: 120 days
- gray 490000 $490,000 ;; C corporation: 245 days
stack max=730000 By the books, which no one elected
- (hatch) 300000 $300,000 ;; To April 30
- (hatch) 430000 $430,000 ;; From May 1
```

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

<Picture name="marked-return" />

When you review a draft Form 1120-S, look for three kinds of misclassification: an item with its own shareholder-level limit (a charitable contribution, a capital loss, §179 expense) netted into ordinary income; a nondeductible item (a penalty, the disallowed half of meals) deducted; and a distribution to shareholders deducted as if it were salary. Shareholder wages belong in ordinary income; distributions never do. For practice reviewing a draft Form 1120-S and resolving software diagnostics, work the [Review Exercise: Forms 1120-S and 1065](./reviewing-forms-1120-s-and-1065.md).

An S corporation usually pays no federal income tax. The exceptions apply to former C corporations: a **built-in gains tax** on appreciation that existed at conversion and is recognized within five years, and a tax on **excess net passive income** when C corporation E&P remains.

The built-in gains tax looks at what the property was worth on the day of the conversion. Say that Den Corp., until then a C corporation, became an S corporation on January 1, 2025, when land that had cost it \$60,000 was worth \$100,000, and that it sells the land in 2028 for \$130,000:

```drawing
id: FIG-REG-00251
# Only the gain from the C corporation years is taxed to Den Corp.
text: A bar of the $130,000 that Den Corp. gets for its land, in three parts. The first $60,000 is what the land cost. The next $40,000 is gain from before 2025, on which Den Corp. pays the built-in gains tax. The last $30,000 is gain since then, which only its shareholders are taxed on.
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

```drawing
id: FIG-REG-00400
# Lin's salary comes off, and Lin's distributions do not
text: A running total: Gross receipts, $800,000; cost of goods sold, minus $300,000; employees' salaries, minus $150,000; Lin's salary, minus $90,000; depreciation, minus $40,000; ordinary income, $220,000.
bridge h=400 $
- (start) Gross // receipts | 800000
- Cost of // goods sold | -300000
- Employees' // salaries | -150000
- Lin's // salary | -90000
- Depreciation | -40000
- (total) Ordinary // income | 220000
[phone]
table | Amount
- Gross receipts | $800,000
- Cost of goods sold | (300,000)
- Employees' salaries | (150,000)
- Lin's salary | (90,000)
- Depreciation | (40,000)
- (total) Ordinary income | $220,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00783">

In 2026, each calendar-year corporation below sells land at a gain. Each converted corporation was a C corporation until its S election took effect on January 1 of the year shown, when any land it owned was worth more than its basis. Which corporation owes federal income tax at the corporate level on its gain?

- Always an S corporation; sells land it bought in 2016
  > A corporation that has always been an S corporation has no appreciation from C corporation years. Its gain passes through to the shareholders, and it pays no tax.
- Converted in 2018; sells land it bought in 2010
  > The built-in gains tax reaches only gain recognized within five years after the conversion, a period that ended on December 31, 2022. The 2026 gain simply passes through.
- Converted in 2023; sells land it bought in 2024
  > Land bought after the conversion carries no appreciation from C corporation years, so the built-in gains tax does not reach it, even within the five-year period.
- [o] Converted in 2023; sells land it bought in 2010
  > The land had appreciated while the corporation was a C corporation, and 2026 falls within the five years that began on January 1, 2023, so the built-in gain is taxed at the corporate level.

An S corporation usually pays no federal income tax, but a former C corporation that recognizes gain within five years after converting pays the built-in gains tax on the appreciation that existed on the conversion date. That keeps a C corporation from escaping corporate tax on gains that arose in its C corporation years by electing S status just before a sale. Only the corporation that converted in 2023 and sells land it owned at conversion meets both conditions; the other three owe no corporate-level tax, and their gains pass through to the shareholders.

```drawing
id: FIG-REG-00401
# Three conditions for the built-in gains tax
text: Questions in order. Was it once a C corporation? If no: No tax. Did it own the land when it converted? If no: No tax. Is it still within five years of that? If no: No tax. At the end: Tax on the gain built up by then.
fork
- Was it once a C corporation? | No > No tax
- Did it own the land when it converted? | No > No tax
- Is it still within five years of that? | No > No tax
- (end) Tax on the gain built up by then
```

</MultipleChoice>

### QBI deduction {/* #qbi-deduction */}

Shareholders may claim the **§199A QBI deduction** of up to **20%** of the qualified business income that passes through, computed on their own returns. OBBBA made the deduction permanent. **Reasonable compensation** paid to a shareholder-employee is wages, not QBI. See [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md) for the computation.

<MultipleChoice id="MCQ-REG-00784">

In 2026, Panda Industries, an S corporation, pays its sole shareholder, Lin, \$90,000 of wages, which is reasonable compensation, and reports \$150,000 of ordinary business income after deducting them. Taxable income before the QBI deduction on Lin's joint return is \$260,000, with no capital gains, which is below the threshold for the SSTB and W-2 wage limits. What is Lin's QBI deduction for 2026?

- \$12,000
  > This subtracts Lin's wages from ordinary business income a second time: 20% × (\$150,000 - \$90,000). Panda already deducted the wages in arriving at \$150,000.
- [o] \$30,000
  > QBI is Panda's \$150,000 of ordinary business income, which already leaves out Lin's wages. Twenty percent of it is \$30,000, less than 20% of taxable income (\$52,000).
- \$48,000
  > This counts Lin's \$90,000 of wages as QBI: 20% × \$240,000. Reasonable compensation paid to a shareholder-employee is wages, not qualified business income.
- \$52,000
  > This is 20% of taxable income, which is only the ceiling on the deduction. The deduction starts from 20% of QBI, which is lower here.

The QBI deduction is the lesser of 20% of qualified business income or 20% of taxable income before the deduction (minus net capital gain), and Lin claims it on his own return. His QBI is Panda's \$150,000 of ordinary business income. The \$90,000 of reasonable compensation is wages, not QBI, and Panda has already deducted it. The deduction is the lesser of 20% × \$150,000 = \$30,000 or 20% × \$260,000 = \$52,000, so \$30,000.

```drawing
id: FIG-REG-00402
# The lesser amount is Lin's deduction
text: Columns. 20% of Panda's $150,000: $30,000. 20% of taxable income, $260,000: $52,000. The $90,000 of wages is not qualified business income.
columns h=360 $
- green 20% of Panda's // $150,000 | 30000
- 20% of taxable // income, $260,000 | 52000
small The $90,000 of wages is not qualified business income.
```

</MultipleChoice>

### Fringe benefits for more-than-2% shareholders {/* #fringe-benefits-for-more-than-2-shareholders */}

A shareholder who owns **more than 2%** of the stock is treated like a **partner** for fringe benefit purposes. Health insurance premiums the corporation pays for that shareholder are deductible by the S corporation as compensation and included in **Box 1** of the shareholder's Form W-2. When paid under a plan for employees generally (or a class of employees), the premiums are **exempt from Social Security and Medicare (FICA) taxes** (excluded from W-2 Boxes 3 and 5). The shareholder then claims an **above-the-line self-employed health insurance deduction** in computing AGI, provided the shareholder is not eligible for a subsidized plan from another employer or a spouse's employer. Other benefits, such as group-term life insurance and on-premises meals and lodging, are not tax free to a more-than-2% shareholder.

<MultipleChoice id="MCQ-REG-00785">

Maya, who owns 30% of the stock of Cub Entertainment, an S corporation, works for it at a salary of \$80,000. Cub pays \$12,000 of premiums for her coverage under its employee health insurance plan, and she is not eligible for any other employer's plan. What amount should Cub report as Maya's wages in box 1 of her Form W-2, and what amount may Maya deduct as self-employed health insurance, respectively?

- \$80,000; \$0
  > This treats the premiums as a tax-free fringe benefit, as they would be for an employee who owns 2% or less. A more-than-2% shareholder is treated like a partner, so the premiums are wages.
- \$80,000; \$12,000
  > This leaves the premiums out of wages but still deducts them. The deduction is available because the premiums are included in Maya's wages first; she cannot both exclude and deduct them.
- \$92,000; \$0
  > This includes the premiums in wages but denies the offsetting deduction. A more-than-2% shareholder whose premiums are included in wages may deduct them as self-employed health insurance.
- [o] \$92,000; \$12,000
  > The premiums are added to Maya's W-2 wages, and because she is not eligible for another employer's plan, she deducts them as an adjustment to income.

Because Maya owns more than 2% of the stock, she is treated like a partner for fringe benefit purposes. Cub deducts the premiums as compensation and includes them in her box 1 wages: \$80,000 + \$12,000 = \$92,000. Maya then deducts the \$12,000 as self-employed health insurance on her own return, so the two entries offset for income tax. An employee who owns 2% or less would simply exclude the premiums.

```drawing
id: FIG-REG-00403
# The $12,000 goes into her income and comes out again
text: A running total: Salary, $80,000; premiums, plus $12,000; box 1 wages, $92,000; Maya's own deduction, minus $12,000; left in income, $80,000.
bridge h=360 $
- (start) Salary | 80000
- Premiums | +12000
- (total) Box 1 // wages | 92000
- Maya's own // deduction | -12000
- (total) Left in // income | 80000
[phone]
table | Amount
- Salary | $80,000
- Premiums | 12,000
- (total) Box 1 wages | $92,000
- Maya's own deduction | (12,000)
- (total) Left in income | $80,000
```

</MultipleChoice>

#### Who is a more-than-2% shareholder {/* #who-is-a-more-than-2-shareholder */}

<Picture name="family-staff" />

The 2% test looks through the family and across the whole year. A person is a more-than-2% shareholder if he or she owns, or is treated as owning under the family attribution (constructive ownership) rules, more than 2% of the stock on any day of the year. Those attribution rules treat an individual as owning the stock owned by his or her spouse, children, grandchildren, and parents, but not by siblings or grandparents. So the son of a 40% shareholder who works for the corporation is a more-than-2% shareholder even though he owns no stock himself, and the health insurance premiums the corporation pays for him go into his W-2 wages. A shareholder who sold down to 1% in June is still a more-than-2% shareholder for that whole year. An employee who owns exactly 2%, with no relatives who own stock, is not, because the test is more than 2%; his premiums remain a tax-free fringe benefit.

```drawing
id: FIG-REG-00252
# Whose stock counts as yours
text: Two groups of relatives. Stock owned by your spouse, your children and grandchildren, and your parents counts as yours. Stock owned by your brothers and sisters or your grandparents does not.
slide: reg/13.9/two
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

A more-than-2% shareholder is anyone who owns, directly or through family attribution, more than 2% of the stock on any day of the year. Ana owns 40%. Ben, her son, is treated as owning her shares. Nora, her sister, is not, because family attribution does not reach siblings, and Lee's 2% is not more than 2%. Polar includes Ana's and Ben's premiums, \$16,000, in their W-2 wages; Nora's and Lee's premiums are tax-free fringe benefits.

```drawing
id: FIG-REG-00404
# Ben counts as owning what his mother owns
text: A table. Ana, Counts as owning: 40%; Into wages: $9,000. Ben, her son, Counts as owning: 40%; Into wages: 7,000. Nora, her sister, Counts as owning: 0%; Into wages: 0. Lee, Counts as owning: 2%, not more; Into wages: 0. Total, Into wages: $16,000.
table Employee | Counts as owning | Into wages
- Ana | 40% | $9,000
- Ben, her son | 40% | __7,000__
- Nora, her sister | 0% | 0
- Lee | 2%, not more | 0
- (total) Total | | $16,000
[phone]
table Employee | Stock | Into wages
- Ana | 40% | $9,000
- Ben, her son | 40% | __7,000__
- Nora, her sister | 0% | 0
- Lee | 2% | 0
- (total) Total | | $16,000
```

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

<Picture name="safe" />

One timing rule matters in a year when losses and deductions (other than distributions) exceed the items that increase AAA. In applying that year's distributions, AAA is measured before the year's **net negative adjustment**, the amount of that excess, so a distribution can come out of AAA as it stood before the loss. The loss is then subtracted after the distribution and can take AAA below zero. With AAA of \$40,000 at the start of a year, a \$50,000 loss, and a \$30,000 distribution, the whole distribution comes out of AAA, and AAA ends the year at \$40,000 - \$30,000 - \$50,000 = (\$40,000).

```drawing
id: FIG-REG-00253
# The distribution goes first, and the loss can take AAA below zero
text: AAA during a year with a loss. It starts at $40,000. The $30,000 distribution comes out first, and then the $50,000 loss, which takes AAA to negative $40,000 at the end of the year.
slide: reg/13.8/lossy/2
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

```drawing
id: FIG-REG-00405
# AAA may go below zero, and basis may not
text: A table. January 1, AAA: $10,000; Derek's basis: $30,000. Tax-exempt interest, AAA: 0; Derek's basis: 3,000. Ordinary loss, AAA: (25,000); Derek's basis: (25,000). December 31, AAA: ($15,000); Derek's basis: $8,000.
table Kodiak's 2026 | AAA | Derek's basis
- January 1 | $10,000 | $30,000
- Tax-exempt interest | 0 | 3,000
- Ordinary loss | (25,000) | (25,000)
- (total) December 31 | ($15,000) | $8,000
[phone]
table Kodiak's 2026 | AAA | Basis
- January 1 | $10,000 | $30,000
- Exempt interest | 0 | 3,000
- Loss | (25,000) | (25,000)
- (total) December 31 | ($15,000) | $8,000
```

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
id: FIG-REG-00254
# Bear's $120,000 comes out in three layers
text: A bar of the $120,000 distribution in the order it comes out. The first $60,000 is AAA, tax free. The next $40,000 is accumulated E&P, a dividend. The last $20,000 is remaining stock basis, tax free.
slide: reg/13.8/deep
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

```drawing
id: FIG-REG-00406
# What AAA does not cover is a dividend
text: A running total: Distribution, $100,000; AAA on January 1, minus $30,000; 2026 income in AAA, minus $50,000; dividend from E&P, $20,000. The $6,000 of tax-exempt interest never enters AAA.
bridge h=380 $
- (start) Distribution | 100000
- AAA on // January 1 | -30000
- 2026 income // in AAA | -50000
- (total) Dividend // from E&P | 20000
small The $6,000 of tax-exempt interest never enters AAA.
[phone]
table | Amount
- Distribution | $100,000
- AAA on January 1 | (30,000)
- 2026 income in AAA | (50,000)
- (total) Dividend from E&P | $20,000
small The $6,000 of tax-exempt interest never enters AAA.
```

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

```drawing
id: FIG-REG-00407
# The distribution comes before the capital loss
text: Bars to compare. Nora's basis by then: $50,000: $20,000 (January 1) and $30,000 (2026 income). The distribution: $65,000: $50,000 (tax free) and $15,000 (capital gain). The $5,000 capital loss finds no basis left, and waits.
stack max=65000 Nora's basis by then: $50,000
- gray 20000 $20,000 ;; January 1
- gray 30000 $30,000 ;; 2026 income
stack max=65000 The distribution: $65,000
- gray 50000 $50,000 ;; Tax free
- green 15000 __$15,000__ ;; Capital gain
small The $5,000 capital loss finds no basis left, and waits.
```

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

<Picture name="jar-pour" />

Because distributions come off **before** losses, a large distribution can use up basis and leave no room to deduct the year's losses.

Suppose a shareholder starts the year with \$30,000 of stock basis, receives \$18,000 of distributions, and has a \$20,000 share of the year's loss. Together that is \$8,000 more than the basis. In the law's order, it is the loss that runs out of basis, not the distribution:

```drawing
id: FIG-REG-00255
# The order protects the distribution
text: Two bars, each of the $18,000 distribution and the $20,000 loss, against $30,000 of basis. In the law's order, the $18,000 distribution is tax free, $12,000 of the loss is deducted, and $8,000 of the loss is suspended. In the wrong order, the $20,000 loss is deducted, $10,000 of the distribution is tax free, and $8,000 of it is taxed as a capital gain.
slide: reg/13.5/orders/2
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

Ana owns all of the stock of Bear Co., which has always been an S corporation. Her stock basis on January 1, 2026, is \$50,000. For 2026, Bear reports \$30,000 of ordinary business income (after \$60,000 of wages to Ana), \$2,000 of tax-exempt interest, and \$4,000 of cash charitable contributions. It distributes \$10,000 to Ana, who sells all of her stock for \$90,000 on December 31, 2026. What amount of gain does Ana recognize on the sale?

- \$18,000
  > This leaves the charitable contributions out of the basis adjustments. Separately stated deductions passed through to Ana reduce her stock basis, so her basis is \$68,000, not \$72,000.
- [o] \$22,000
  > Ana's basis is adjusted for the year's items before the sale: \$50,000 + \$30,000 + \$2,000 - \$10,000 - \$4,000 = \$68,000, and \$90,000 - \$68,000 = \$22,000.
- \$24,000
  > This leaves the tax-exempt interest out of basis. Tax-exempt income increases stock basis, so it is not taxed again when Ana sells the stock.
- \$40,000
  > This uses Ana's basis at the start of the year. Stock basis is adjusted for the year's income, deductions, and distributions before the gain on a sale at year end is measured.

Ana's stock basis increases for the \$30,000 of ordinary business income and the \$2,000 of tax-exempt interest (\$82,000), decreases for the \$10,000 distribution (\$72,000), and decreases for her \$4,000 share of the charitable contributions (\$68,000). Her gain is \$90,000 - \$68,000 = \$22,000. The \$60,000 of wages is taxed to her as compensation and does not affect her stock basis; Bear has already deducted it in arriving at ordinary business income.

```drawing
id: FIG-REG-00408
# Ana's basis on the day she sells
text: A running total: January 1, $50,000; ordinary income, plus $30,000; exempt interest, plus $2,000; distribution, minus $10,000; charitable gifts, minus $4,000; basis, $68,000. $90,000 - $68,000 = a $22,000 gain.
bridge h=400 $
- (start) January 1 | 50000
- Ordinary // income | +30000
- Exempt // interest | +2000
- Distribution | -10000
- Charitable // gifts | -4000
- (total) Basis | 68000
small $90,000 - $68,000 = a $22,000 gain
[phone]
table | Amount
- January 1 | $50,000
- Ordinary income | 30,000
- Exempt interest | 2,000
- Distribution | (10,000)
- Charitable gifts | (4,000)
- (total) Basis | $68,000
small $90,000 - $68,000 = a $22,000 gain
```

</MultipleChoice>

### Debt basis {/* #debt-basis */}

An S corporation shareholder gets **debt basis** only from **loans the shareholder makes directly to the corporation**. Debt the corporation owes to a bank or other third party never creates basis for a shareholder, **even if the shareholder guarantees it**.

| Source of Debt | Creates Shareholder Basis? |
|---------------|-----------------|
| Shareholder's direct loan to the S corporation | Yes |
| Bank loan to the corporation guaranteed by the shareholder | No |
| Other third-party loans to the corporation | No |

<Picture name="courthouse" />

The guarantee rule can cost an owner a lot of money. In one case, the owner of several S corporations wanted to deduct their losses. In 1993, his companies had borrowed \$4 million from a bank, and he had signed for the loan with them, guaranteed it, and pledged his stock and a life insurance policy. But the bank never asked him to pay, and he never did. In 2006, a [federal appeals court](https://www.opn.ca6.uscourts.gov/opinions.pdf/06a0278p-06.pdf) ruled that the loan gave him no basis, and it upheld more than \$3 million of tax.

:::caution[S Corporation vs. Partnership Debt]

This is one of the most tested distinctions in REG. A **partner's** share of partnership liabilities increases outside basis. An **S corporation shareholder** gets basis only from his or her own direct loans to the corporation.

:::

<MultipleChoice id="MCQ-REG-00791">

Lee owns 50% of the stock of Grizzly Inc., an S corporation, and is one of two equal partners in Polar Partners, a general partnership. In 2026, Lee guarantees a \$100,000 bank loan to Grizzly and lends it \$20,000, and Polar Partners borrows \$100,000 on a recourse bank loan that no partner guarantees. By what amounts do these loans increase Lee's combined stock and debt basis in Grizzly and his outside basis in Polar Partners, respectively?

- \$0; \$50,000
  > This gets the partnership right but gives no basis for the \$20,000 Lee lent Grizzly himself. A shareholder's direct loan to the S corporation creates debt basis.
- \$20,000; \$0
  > This applies the S corporation rule to the partnership. A partner's share of partnership liabilities increases outside basis, whether or not he guarantees them.
- [o] \$20,000; \$50,000
  > Only Lee's direct loan gives him basis in Grizzly, and his 50% share of the partnership's \$100,000 loan increases his outside basis in Polar Partners.
- \$120,000; \$50,000
  > This gives Lee basis for the bank loan he guaranteed. Debt an S corporation owes to a bank never creates shareholder basis, even with a guarantee.

For an S corporation shareholder, only a loan the shareholder makes directly to the corporation creates debt basis, so Lee's basis in Grizzly increases by \$20,000; the guaranteed bank loan adds nothing. For a partner, the share of partnership liabilities is treated as a contribution of money, so Lee's outside basis in Polar Partners increases by 50% × \$100,000 = \$50,000, even though he signed nothing.

```drawing
id: FIG-REG-00409
# A partner shares the debt, and a shareholder does not
text: Bars to compare. What Grizzly borrows: $120,000: $20,000 (Lee's own loan) and $100,000 (the bank loan he guarantees: no basis). What Polar Partners borrows: $100,000: $50,000 (Lee's half) and $50,000 (the other partner's).
stack max=120000 What Grizzly borrows: $120,000
- green 20000 __$20,000__ ;; Lee's own loan
- (hatch) 100000 $100,000 ;; The bank loan he guarantees: no basis
stack max=120000 What Polar Partners borrows: $100,000
- green 50000 __$50,000__ ;; Lee's half
- (hatch) 50000 $50,000 ;; The other partner's
```

</MultipleChoice>

#### Payments on a guarantee and back-to-back loans {/* #payments-on-a-guarantee-and-back-to-back-loans */}

Two refinements of the guarantee rule come up often. First, a shareholder who actually pays on a guarantee, with his or her own money, gets debt basis for the amount paid. Signing the guarantee creates nothing, but once the shareholder pays the lender, the corporation owes the shareholder, who now stands in the lender's place as its creditor. The part of the loan the shareholder has not paid still adds nothing.

<Picture name="offer" />

Second, what matters is to whom the corporation owes the money, not where the money came from. If a shareholder borrows from a bank personally and lends the proceeds to the corporation, the corporation's debt runs to the shareholder, so the loan creates debt basis even though a bank supplied the cash. The reverse arrangement, a bank loan to the corporation that the shareholder guarantees, does not. A loan to the corporation from anyone else, such as a relative of the shareholder or another company the shareholder owns, creates no basis for the shareholder either.

```drawing
id: FIG-REG-00256
# The same bank's money, with two results
text: Two ways for a bank's money to reach the corporation. When the bank lends to the corporation and the shareholder guarantees the loan, the corporation owes the bank, and there is no debt basis. When the bank lends to the shareholder, who lends the money to the corporation, the corporation owes the shareholder, and the loan is debt basis.
slide: reg/13.6/owe/4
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

1. Grizzly defaults on a \$100,000 bank loan that Lee had guaranteed, and Lee pays the bank \$30,000.
2. Lee borrows \$40,000 from his own bank and lends it to Grizzly for its note.
3. Lee's brother lends Grizzly \$25,000 for its note.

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

```drawing
id: FIG-REG-00410
# Only what Grizzly owes to Lee counts
text: A bar. Whom Grizzly owes: $40,000 (Lee, for a loan), $30,000 (Lee's payment), $70,000 (the bank) and $25,000 (his brother). Lee's payment is on his guarantee. $40,000 + $30,000 = $70,000.
stack max=165000 Whom Grizzly owes
- green 40000 $40,000 ;; Lee, for a loan
- green 30000 $30,000 ;; Lee's payment
- (hatch) 70000 $70,000 ;; The bank
- (hatch) 25000 $25,000 ;; His brother
small Lee's payment is on his guarantee. $40,000 + $30,000 = $70,000
```

</MultipleChoice>

### Losses limited to stock and debt basis {/* #losses-limited-to-stock-and-debt-basis */}

<Picture name="basis-two-way-tanks" />

A shareholder can deduct passed-through losses only up to **stock basis plus debt basis**. Going down, losses reduce **stock basis first** to zero and then reduce **debt basis**. Any excess is **suspended** and carries forward indefinitely until basis is restored. Going back up, once debt basis has been reduced, a later year's **net increase** (the year's income items less losses, deductions, nondeductible expenses, and distributions) restores **debt basis first**, up to the loan's face amount, before any remainder increases stock basis.

**Shareholder debt basis never makes cash distributions tax free.** Distributions reduce stock basis only. If an S corporation with no accumulated E&P distributes cash that exceeds the shareholder's stock basis, the excess is capital gain even if the shareholder still has debt basis from a direct loan to the corporation.

Clearing the stock and debt basis limit is only the first of four loss hurdles. A passed-through loss must clear all four limits in strict order: **1. basis** (stock plus debt), **2. at-risk**, **3. passive activity**, and **4. excess business loss** (\$256,000 single / \$512,000 MFJ for 2026; \$264,000 / \$528,000 for 2027, made permanent by OBBBA). See [Loss Limitations](../taxation-of-individuals/loss-limitations.md).

> **Example:** Marcus owns 100% of Cub Entertainment, an S corporation. His stock basis is \$10,000, and he has lent the corporation \$15,000, so his debt basis is \$15,000. Cub Entertainment passes through a \$35,000 ordinary loss. Marcus deducts **\$25,000** (his total basis), stock and debt basis both fall to zero, and the remaining **\$10,000** is suspended.

<MultipleChoice id="MCQ-REG-00793">

Derek owns 100% of Kodiak Corp., an S corporation. At January 1, 2026, his stock basis is \$20,000, he has lent Kodiak \$8,000 for its note, and he has guaranteed a \$5,000 bank loan to it. For 2026, Kodiak reports a \$30,000 ordinary loss, \$4,000 of tax-exempt interest, and \$1,000 of nondeductible penalties, and it distributes \$10,000 to Derek. Before the at-risk and passive activity limits, what amount of the ordinary loss may Derek deduct?

- \$13,000
  > This is Derek's stock basis after the income, distribution, and nondeductible items. It leaves out his \$8,000 of debt basis from the loan he made directly to Kodiak.
- [o] \$21,000
  > Stock basis is \$20,000 + \$4,000 - \$10,000 - \$1,000 = \$13,000, and debt basis is \$8,000. The loss is deductible up to \$21,000, and \$9,000 is suspended.
- \$26,000
  > This counts the \$5,000 bank loan Derek guaranteed. A guarantee does not give an S corporation shareholder debt basis; only a loan he makes directly to the corporation does.
- \$30,000
  > This applies the loss before the distribution. Stock basis is reduced by distributions before losses, so the \$10,000 distribution uses up basis that would otherwise absorb the loss.

Stock basis is adjusted in order: increase for the \$4,000 of tax-exempt interest (\$24,000), decrease for the \$10,000 distribution (\$14,000), decrease for the \$1,000 of nondeductible penalties (\$13,000), and then the loss. The loss uses the \$13,000 of stock basis and then the \$8,000 of debt basis from Derek's direct loan, so he deducts \$21,000. The other \$9,000 is suspended and carries forward indefinitely. The guaranteed bank loan adds nothing.

```drawing
id: FIG-REG-00411
# What Derek's loss can use
text: A running total: Stock basis, $20,000; exempt interest, plus $4,000; distribution, minus $10,000; penalties, minus $1,000; his loan, plus $8,000; loss deducted, $21,000. The other $9,000 of the loss waits.
bridge h=400 $
- (start) Stock // basis | 20000
- Exempt // interest | +4000
- Distribution | -10000
- Penalties | -1000
- His loan | +8000
- (total) Loss // deducted | 21000
small The other $9,000 of the loss waits.
[phone]
table | Amount
- Stock basis | $20,000
- Exempt interest | 4,000
- Distribution | (10,000)
- Penalties | (1,000)
- His loan | 8,000
- (total) Loss deducted | $21,000
small The other $9,000 of the loss waits.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00794">

Marcus owns 100% of Cub Entertainment, an S corporation, and has lent it \$15,000 for a written note. By December 31, 2026, losses had reduced his stock and note basis to zero, and no losses are suspended. For 2027, Cub reports \$40,000 of ordinary business income and \$3,000 of tax-exempt interest, makes no distributions, and repays none of the loan. What are Marcus's basis in the note and his stock basis on December 31, 2027, respectively?

- \$0; \$43,000
  > This adds all of the year's income to stock basis. When losses have reduced debt basis, the next net increase restores debt basis first.
- \$15,000; \$25,000
  > This restores debt basis correctly but leaves the tax-exempt interest out of the increase. Tax-exempt income is part of the net increase that restores basis.
- [o] \$15,000; \$28,000
  > The \$43,000 net increase first restores the \$15,000 of debt basis that losses took, and the remaining \$28,000 increases stock basis.
- \$43,000; \$0
  > This puts the whole increase into debt basis. Debt basis is restored only up to the \$15,000 that losses took away, and the rest goes to stock basis.

Cub's income items for 2027 total \$40,000 + \$3,000 = \$43,000, with nothing to subtract, so the net increase is \$43,000. Because losses reduced Marcus's debt basis, the net increase restores debt basis first, but only to its \$15,000 face amount. The remaining \$43,000 - \$15,000 = \$28,000 increases his stock basis. With his debt basis fully restored, a later repayment of the note would be a tax-free return of basis.

```drawing
id: FIG-REG-00412
# The note is made whole before the stock gets anything
text: A bar. Cub's 2027 income items: $43,000: $15,000 (1. The note, up to its face) and $28,000 (2. Marcus's stock).
stack max=43000 Cub's 2027 income items: $43,000
- green 15000 __$15,000__ ;; 1. The note, up to its face
- gray 28000 $28,000 ;; 2. Marcus's stock
```

</MultipleChoice>

#### Allocating a loss that exceeds basis {/* #allocating-a-loss-that-exceeds-basis */}

<Picture name="waiting-cloud" />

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

```drawing
id: FIG-REG-00413
# Basis for half, so half of each item
text: Columns. Ordinary loss: $18,000 (Allowed), $18,000 (Suspended). Section 1231 loss: $6,000 (Allowed), $6,000 (Suspended). Charitable gifts: $6,000 (Allowed), $6,000 (Suspended). $30,000 of basis against $60,000 of losses and deductions.
columns h=380 $ stacked
- (legend) green Allowed
- (legend) gray Suspended
- Ordinary // loss | 18000 | 18000
- Section 1231 // loss | 6000 | 6000
- Charitable // gifts | 6000 | 6000
small $30,000 of basis against $60,000 of losses and deductions
```

</MultipleChoice>

#### Suspended losses after a sale or termination {/* #suspended-losses-after-a-sale-or-termination */}

A suspended loss belongs to the shareholder personally and carries forward only while he or she still owns stock in the corporation. If the shareholder sells or gives away all of the stock, any loss still suspended is lost for good: it does not pass to the buyer or the donee, and it neither increases the seller's basis nor reduces the gain on the sale. The one exception is a transfer to a spouse, or to a former spouse incident to a divorce, where the suspended loss moves with the stock to the new owner.

<Picture name="hourglass" />

When the S election ends, the shareholder gets one last chance. Losses still suspended at the end of the last S year are treated as incurred on the last day of the **post-termination transition period**, which generally ends one year after the last day of the S year or, if later, on the due date (with extensions) of the last Form 1120-S. They are deductible then, but only up to the shareholder's **stock** basis on that day. Debt basis does not count, so a shareholder who wants the deduction contributes capital during the period rather than lending money.

> **Example:** Derek's stock and debt basis in Kodiak Inc. are zero, and \$15,000 of his losses are suspended, when Kodiak's S election ends at the close of 2026. If he contributes \$10,000 to Kodiak's capital during 2027, he deducts \$10,000 of the suspended losses on December 31, 2027, the end of the period. The other \$5,000 is lost.

<MultipleChoice id="MCQ-REG-00796">

On January 2, 2027, Derek sells all of the stock of Kodiak Inc., an S corporation, to Nora, an unrelated individual, for \$40,000. He had bought it for \$50,000, but losses have reduced his stock and debt basis to zero, and another \$15,000 of losses are suspended. Kodiak has no 2027 income or loss before the sale. What are Derek's recognized gain (loss) on the sale and the suspended losses he may deduct for 2027, respectively?

- (\$10,000); \$0
  > This measures the gain from Derek's original \$50,000 cost. Losses passed through over the years reduced his basis to zero, so the whole \$40,000 is gain.
- \$25,000; \$0
  > This adds the suspended losses back to basis, or nets them against the gain. Suspended losses do not increase basis; they are simply lost when the stock is sold.
- [o] \$40,000; \$0
  > Derek's basis is zero, so the \$40,000 price is all gain, and the suspended losses disappear with the sale.
- \$40,000; \$15,000
  > This frees the suspended losses on the sale, as a fully taxable disposition frees suspended passive activity losses. Losses suspended for lack of basis are personal to the shareholder and are lost when the stock is sold.

Derek's stock basis is zero, so he recognizes a \$40,000 gain. Losses suspended under the basis limit carry forward only while the shareholder still owns stock. They do not transfer to Nora, they do not increase Derek's basis, and they are not freed by the sale. Only a transfer to a spouse, or to a former spouse incident to a divorce, would have carried them over to the new owner.

```drawing
id: FIG-REG-00414
# The suspended losses end with the sale
text: Bars to compare. The price: $40,000: $40,000 (all gain, since the stock's basis is zero). The suspended losses: $15,000: Lost, and not passed on to Nora.
stack max=40000 The price: $40,000
- green 40000 __$40,000__ ;; All gain, since the stock's basis is zero
stack max=40000 The suspended losses: $15,000
- (hatch) 15000 Lost, and not passed on to Nora
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00797">

On December 31, 2026, Ana, the sole shareholder of Polar Co., a calendar-year S corporation, has zero stock and debt basis and \$30,000 of suspended losses. Polar's S election is revoked effective January 1, 2027, and it files its 2026 Form 1120-S by the original due date. During 2027, Ana contributes \$20,000 of cash to Polar's capital and lends it \$8,000. What amount of the suspended losses may Ana deduct?

- \$0
  > This treats the suspended losses as lost when the election ends. They are treated as incurred on the last day of the post-termination transition period and are deductible up to stock basis on that day.
- [o] \$20,000
  > On December 31, 2027, the end of the post-termination transition period, Ana's stock basis is the \$20,000 she contributed, so \$20,000 of the losses is deductible.
- \$28,000
  > This counts the \$8,000 loan. After the election ends, suspended losses are deductible only up to stock basis; debt basis does not count.
- \$30,000
  > This deducts all of the suspended losses. They are deductible only up to Ana's stock basis at the end of the period, and the other \$10,000 is lost.

Polar's last S year ended December 31, 2026. The post-termination transition period runs to the later of one year after that day (December 31, 2027) or the due date of the last S return (March 15, 2027), so it ends December 31, 2027. Ana's suspended losses are treated as incurred on that day, and she may deduct them up to her stock basis then: the \$20,000 she contributed. The \$8,000 loan does not help, because after the election ends the limit is stock basis alone, and the remaining \$10,000 of losses is lost.

```drawing
id: FIG-REG-00415
# One more year to put in basis
text: A timeline. December 31, 2026: Last S corporation day. March 15, 2027: Return due. December 31, 2027: Losses meet stock basis. A period: The later date ends the period. Stock basis then is $20,000. The $8,000 loan does not count.
timeline 0..13 pad=40
- 0 w=400 December 31, 2026 ;; Last S corporation day
- 2.5 ^ w=330 March 15, 2027 ;; Return due
- 12 w=400 December 31, 2027 ;; Losses meet stock basis
- span green 0..12 The later date ends the period
small Stock basis then is $20,000. The $8,000 loan does not count.
```

</MultipleChoice>

### Repayment of a shareholder loan with reduced basis {/* #repayment-of-a-shareholder-loan-with-reduced-basis */}

<Picture name="contract" />

If the corporation repays a shareholder loan whose debt basis was reduced by losses, part of each repayment is **gain**. The gain is the repayment times the ratio of the gain built into the loan (face amount minus debt basis) to the face amount. The gain is capital if the loan is evidenced by a written note, and ordinary if it is an open account.

> **Example:** Continue with Marcus. The next year, Cub Entertainment has no net income to restore his debt basis, and it repays \$6,000 of the \$15,000 loan, which is evidenced by a note.
>
> - **His debt basis is \$0:** the entire \$6,000 repayment is capital gain.
> - **If losses had reduced it only to \$5,000:** the gain would be \$6,000 × (\$10,000 ÷ \$15,000) = \$4,000. The other \$2,000 would recover basis, leaving \$5,000 - \$2,000 = \$3,000.

```drawing
id: FIG-REG-00257
# With $5,000 of debt basis, two thirds of the repayment is gain
text: Two bars. The $15,000 loan has $5,000 of debt basis and $10,000 that losses used up, two thirds of it. The $6,000 repayment splits the same way: $2,000 is tax free and $4,000 is gain.
slide: reg/13.6/early/3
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

```drawing
id: FIG-REG-00416
# Every dollar repaid is 60 cents of basis
text: A table. Basis, 60%, Before: $12,000; Repaid: $3,000; After: $9,000. Gain, 40%, Before: 8,000; Repaid: 2,000; After: 6,000. Principal, Before: $20,000; Repaid: $5,000; After: $15,000.
table Sarah's note | Before | Repaid | After
- Basis, 60% | $12,000 | $3,000 | __$9,000__
- Gain, 40% | 8,000 | __2,000__ | 6,000
- (total) Principal | $20,000 | $5,000 | $15,000
[phone]
table Note | Before | Repaid | After
- Basis | $12,000 | $3,000 | __$9,000__
- Gain | 8,000 | __2,000__ | 6,000
- (total) Total | $20,000 | $5,000 | $15,000
```

</MultipleChoice>

#### Income and distributions in the year of a repayment {/* #income-and-distributions-in-the-year-of-a-repayment */}

Income restores a reduced debt basis before it adds to stock basis, but not all of the year's income counts. What restores debt basis is the **net increase**: the year's income items, less its losses, deductions, and nondeductible expenses, and less its distributions. Form 7203 also takes off losses carried over from earlier years, which the new income lets in. The net increase goes to the debt until its basis is back up to what the corporation owes, and only the rest stays in stock basis.

<Picture name="calendar" />

The timing helps the shareholder. The net increase for the whole year is added just before the year's first repayment, even if the corporation repays in March and earns the income in December. If it owes the shareholder on several loans and repays one of them, the increase goes to that loan first.

> **Example:** Ramona owns all of Polar Inc., an S corporation, which owes her \$30,000 on a written note. At the start of 2028, her stock basis is zero and her basis in the note is \$20,000. During 2028, Polar earns \$12,000 and repays \$10,000 of the note. The gain depends on whether it also pays her a distribution:

| 2028 | \$8,000 distribution | No distribution |
|---|---:|---:|
| Net increase | \$4,000 | \$12,000 |
| Basis in the note before the repayment | 24,000 | 30,000 |
| Part of the note that has basis | 80% | 100% |
| Tax-free part of the \$10,000 | 8,000 | 10,000 |
| **Gain** | **\$2,000** | **\$0** |

The distribution itself is tax free, because income raises her stock basis before the distribution is taken off. But it uses up \$8,000 of the net increase that would have restored the note. Without it, the note needs only \$10,000 to be whole, and the other \$2,000 of income stays in her stock basis.

```drawing
id: FIG-REG-00258
# With the distribution, a fifth of the repayment is gain
text: Two bars, for the year with the $8,000 distribution. The $30,000 note has $24,000 of basis, or 80%, and $6,000 that losses used up. The $10,000 repayment splits the same way: $8,000 is tax free and $2,000 is gain.
slide: reg/13.7/third/3
stack max=30000 Ramona's note: $30,000
- gray 24000 $24,000 ;; Debt basis
- (hatch) 6000 $6,000 ;; Used up
stack max=30000 The repayment: $10,000
- gray 8000 $8,000 ;; Tax free
- dark 2000 $2,000 ;; Gain
```

<MultipleChoice id="MCQ-REG-01443">

Kodiak Inc., which has always been an S corporation, owes Nora, its sole shareholder, \$40,000 on a written note. On January 1, 2026, after losses in earlier years, her stock basis is zero and her basis in the note is \$20,000, and no losses are suspended. In March, Kodiak repays \$10,000 of the note. For all of 2026, it earns \$18,000 of ordinary business income and distributes \$6,000 to Nora. What gain does she recognize on the repayment?

- \$0
  > This treats the repayment as a return of basis because it is less than the basis of the note. While that basis is less than the amount owed, each repayment is part basis and part gain.
- \$500
  > This restores the note's basis by all \$18,000 of income, to \$38,000, or 95% of what Nora is owed. The \$6,000 distribution comes off first, because only the net increase restores debt basis.
- [o] \$2,000
  > The net increase is \$18,000 - \$6,000 = \$12,000, which raises the note's basis to \$32,000, or 80% of the \$40,000. The other 20% of the repayment is gain.
- \$5,000
  > This uses the note's basis on January 1, half of what Nora is owed. The year's net increase is added just before the first repayment, even one made in March.

Debt basis is restored by the year's net increase: its income items less its losses, deductions, and distributions. Kodiak's is \$18,000 - \$6,000 = \$12,000, and it counts just before the March repayment, although most of the income came later. The note's basis is then \$20,000 + \$12,000 = \$32,000, or 80% of the \$40,000 owed. The repayment recovers 80% × \$10,000 = \$8,000 of basis, and the other \$2,000 is capital gain, because there is a written note.

```drawing
id: FIG-REG-00417
# The whole year's income counts before the repayment
text: A running total: Note's basis, $20,000; 2026 income, plus $18,000; distribution, minus $6,000; basis by March, $32,000. $32,000 is 80% of $40,000, so 20% of the repayment is gain.
bridge h=380 $
- (start) Note's // basis | 20000
- 2026 // income | +18000
- Distribution | -6000
- (total) Basis by // March | 32000
small $32,000 is 80% of $40,000, so 20% of the repayment is gain.
[phone]
table | Amount
- Note's basis | $20,000
- 2026 income | 18,000
- Distribution | (6,000)
- (total) Basis by March | $32,000
small $32,000 is 80% of $40,000, so 20% of the repayment is gain.
```

</MultipleChoice>

#### Loans without a written note {/* #loans-without-a-written-note */}

Shareholders often lend by simply moving money to the corporation, with nothing but an entry in the books. Such advances, and the repayments on them, are **open account debt**. The difference from a written note is more than the kind of gain:

| | Written note | Open account |
|---|---|---|
| Repayments | Each one counts by itself | Netted with the year's new advances at year-end |
| Gain | Capital: Form 8949 and Schedule D | Ordinary: Form 4797 |

<Picture name="gavel" />

Netting has a limit. If the balance is more than \$25,000 at the end of a year, then from the next year on the debt is treated like a written note when basis is adjusted, so each repayment counts by itself and a new advance no longer covers it. The gain is still ordinary.

The limit comes from a case. In 1997, each of the two owners of an S corporation in Alabama lent it \$500,000 without a note, and two years of losses used up that basis. The corporation repaid the loans in January 1999, but on the last day of that year each owner lent it \$800,000. It repaid that three days later, and in December 2000 each owner lent \$1.1 million. The IRS taxed the repayments. In [Brooks v. Commissioner](https://law.onecle.com/tax/2005/br2ooks.tcm.wpd01.html) (2005), the Tax Court ruled for the owners: with no note, a year's advances and repayments are netted at year-end, so the new advances "shielded petitioners from the realization of gain upon the repayments during those years." In 2008, the Treasury [changed the regulations](https://www.govinfo.gov/content/pkg/FR-2008-10-20/pdf/E8-24926.pdf) in response, and added the \$25,000 limit.

```drawing
id: FIG-REG-00259
# Each new loan covered that year's repayment
text: A timeline of one owner's loans in the Brooks case. January 1999: $500,000 is repaid. December 31, 1999: $800,000 is lent. January 3, 2000: $800,000 is repaid. December 29, 2000: $1.1 million is lent.
slide: reg/13.7/kind/2
timeline 0..12
- 0.6 Jan 1999 ;; $500,000 repaid
- 5 Dec 31, 1999 ;; $800,000 lent
- 6.4 ^ Jan 3, 2000 ;; $800,000 repaid
- 11 Dec 29, 2000 ;; $1.1 million lent
```

<MultipleChoice id="MCQ-REG-01444">

Lin owns all of the stock of Panda Industries, an S corporation, and lends it money on open account, with no written note. On January 1, 2026, it owes him \$20,000, the most it ever has, and losses have reduced his stock basis to zero and his basis in the advances to \$8,000. In 2026, Panda has no income or loss. It repays Lin \$15,000 in March, and he advances it \$10,000 in November. What amount of ordinary income does Lin recognize?

- \$0
  > This treats the net repayment of \$5,000 as a return of basis because it is less than Lin's \$8,000. Basis is only 40% of what he is owed, so only 40% of the net repayment is tax free.
- [o] \$3,000
  > The year's repayment and new advance are netted to a \$5,000 repayment, and 60% of it (\$12,000 ÷ \$20,000) is income.
- \$5,000
  > This taxes the whole net repayment, which is right only when the advances have no basis left. Lin's basis covers 40% of it.
- \$9,000
  > This taxes the March repayment by itself, 60% × \$15,000, as if there were a written note. On an open account of \$25,000 or less, the November advance is netted against it.

Advances with no written note are open account debt. As long as the balance was not more than \$25,000 at the end of an earlier year, the year's repayments and new advances are netted at year-end, so Lin has a net repayment of \$15,000 - \$10,000 = \$5,000. Losses used up \$20,000 - \$8,000 = \$12,000 of his basis, or 60% of what he is owed, so 60% × \$5,000 = \$3,000 is income. It is ordinary, because there is no note. The other \$2,000 recovers basis, which leaves \$6,000 of basis in the \$15,000 that Panda still owes.

```drawing
id: FIG-REG-00418
# The new advance comes off the repayment first
text: A running total: Repaid in March, $15,000; advanced in November, minus $10,000; basis recovered, minus $2,000; ordinary income, $3,000.
bridge h=380 $
- (start) Repaid in // March | 15000
- Advanced in // November | -10000
- Basis // recovered | -2000
- (total) Ordinary // income | 3000
[phone]
table | Amount
- Repaid in March | $15,000
- Advanced in November | (10,000)
- Basis recovered | (2,000)
- (total) Ordinary income | $3,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01445">

On December 31, 2025, Grizzly Inc., an S corporation, owes Lee, its sole shareholder, \$40,000 on open account, with no written note, and losses have reduced his basis in the advances to \$10,000. In 2026, Grizzly has no income or loss, repays \$15,000 in March, and receives a new \$15,000 advance from Lee in October. How is the March repayment treated?

- Netted with the October advance, so none of it is income
  > Netting stops once the balance is more than \$25,000 at the end of a year. Grizzly owed \$40,000 at the end of 2025, so in 2026 the repayment counts by itself.
- By itself, as a return of basis, so none of it is income
  > Lee's basis is only a quarter of what he is owed, so only a quarter of each dollar repaid is a return of basis. The rest is income.
- By itself, with a capital gain on part of it
  > The repayment does count by itself, but the gain is not capital. Going over \$25,000 changes how repayments are counted, and only a written note makes the gain capital.
- [o] By itself, with ordinary income on part of it
  > The balance was more than \$25,000 at the end of 2025, so the new advance does not cover the repayment, and with no written note, the gain is ordinary.

The \$25,000 limit on open account debt is tested at the end of each year. Once the balance is over it, then from the next year on the debt is treated like a written note when basis is adjusted, and each repayment counts by itself. Lee's basis is \$10,000 ÷ \$40,000 = 25% of what he is owed, so 75% × \$15,000 = \$11,250 of the March repayment is income, and the October advance does not reduce it. There is still no written note, so the income is ordinary.

```drawing
id: FIG-REG-00419
# Over $25,000, the October advance does not help
text: A table. March repayment, If netted: $15,000; By itself: $15,000. October advance, If netted: (15,000); By itself: 0. Counts, If netted: $0; By itself: $15,000. Income: 75%, If netted: $0; By itself: $11,250.
table Open account | If netted | By itself
- March repayment | $15,000 | $15,000
- October advance | (15,000) | 0
- (total) Counts | $0 | $15,000
- Income: 75% | $0 | __$11,250__
```

</MultipleChoice>

### A shareholder's basis over three years {/* #a-shareholders-basis-over-three-years */}

<Picture name="sled-hill" />

Questions about basis often run over more than one year, and the order matters in each. Keep two columns, stock and debt, and finish one year before you start the next. Here is how Ramona's accounts came to be where the 2028 example found them. She owns all of Polar Inc., which runs a sledding hill, and works there full time, so the passive activity rules do not limit her losses. At the start of 2026, her stock basis is \$10,000, and her basis in the \$30,000 note is \$30,000.

- **2026: losses greater than both accounts.** Polar passes through a \$60,000 ordinary loss and a \$20,000 §1231 loss. Her \$40,000 of basis is half of the \$80,000, so half of each is allowed: \$30,000 and \$10,000. The other \$30,000 and \$10,000 are suspended. Both accounts are at zero, although Polar still owes her \$30,000.
- **2027: income returns.** Polar earns \$60,000 and pays no distribution. The income makes room for all \$40,000 of suspended losses, which she deducts in 2027. The net increase is \$60,000 - \$40,000 = \$20,000, and all of it goes to the note.
- **2028: a distribution and a repayment.** Polar earns \$12,000, distributes \$8,000, and repays \$10,000 of the note. The net increase of \$4,000 brings the note's basis to \$24,000, or 80% of what she is owed. The repayment recovers \$8,000 of basis, and the other **\$2,000** is capital gain.

| | Stock basis | Debt basis |
|---|---:|---:|
| Start of 2026 | \$10,000 | \$30,000 |
| Losses allowed | (10,000) | (30,000) |
| End of 2026 | 0 | 0 |
| Net increase | 0 | 20,000 |
| End of 2027 | 0 | 20,000 |
| Net increase | 0 | 4,000 |
| Repayment | 0 | (8,000) |
| **End of 2028** | **\$0** | **\$16,000** |

```drawing
id: FIG-REG-00260
# Ramona's two accounts over three years
text: Columns for stock basis and debt basis at four dates. Start of 2026: $10,000 and $30,000. End of 2026: both zero. End of 2027: stock zero and debt $20,000. End of 2028: stock zero and debt $16,000.
slide: reg/13.7/form/2
columns h=430 $
- (legend) gray Stock basis
- (legend) green Debt basis
- Start of 2026 | 10000 | 30000
- End of 2026 | 0 | 0
- End of 2027 | 0 | 20000
- End of 2028 | 0 | 16000
[phone]
columns h=200 $
- (legend) gray Stock basis at year-end
- (gray) Start | 10000
- (gray) 2026 | 0
- (gray) 2027 | 0
- (gray) 2028 | 0
columns h=300 $
- (legend) green Debt basis at year-end
- (green) Start | 30000
- (green) 2026 | 0
- (green) 2027 | 20000
- (green) 2028 | 16000
```

<Picture name="bare-hill" />

Two changes to the facts of 2026 show what the losses depend on:

- **She pays on a guarantee.** If Ramona had guaranteed a bank's loan to Polar, the guarantee would give her no basis. If she then paid the bank \$8,000 before the end of 2026, she would have \$48,000 of basis against \$80,000 of losses. That is 60%, so she would deduct \$36,000 of the ordinary loss and \$12,000 of the §1231 loss.
- **She sells.** If she had sold all of her stock at the end of 2026, the \$40,000 of suspended losses would be gone. The buyer would not get them, and they would not lower her gain.

Ramona works all of this out on **Form 7203**, S Corporation Shareholder Stock and Debt Basis Limitations. She files it with her own return for any year in which she deducts a loss from the corporation, receives a distribution other than a dividend, disposes of stock, or receives a repayment of a loan. The form follows stock basis, then debt basis and any gain on a repayment, and then the losses that are allowed and the ones carried over.

<MultipleChoice id="MCQ-REG-01446">

On January 1, 2026, Sarah has a basis of \$20,000 in the stock of Bear Co., her wholly owned S corporation, and of \$30,000 in its written note to her, the full amount that it owes. Bear passes through a \$70,000 ordinary loss for 2026 and \$45,000 of ordinary business income for 2027. It makes no distributions and repays none of the note. What are her stock basis and her basis in the note on December 31, 2027, respectively?

- [o] \$0; \$25,000
  > The 2026 loss takes both to zero, with \$20,000 suspended. The 2027 net increase is \$45,000 less those \$20,000 of losses, and all \$25,000 goes to the note.
- \$15,000; \$30,000
  > This leaves the \$20,000 of suspended losses out of 2027. The year's income makes room for them, so they come off before anything is left to restore basis.
- \$25,000; \$0
  > This computes the net increase correctly but adds it to stock basis. After losses have reduced debt basis, a net increase restores debt basis first.
- \$45,000; \$0
  > This adds all of the income to stock basis. The suspended losses that the income lets in come off first, and the net increase then goes to the note.

Take one year at a time. In 2026, Sarah has \$20,000 + \$30,000 = \$50,000 of basis against a \$70,000 loss, so the basis limit allows \$50,000, both accounts fall to zero, and \$20,000 is suspended. In 2027, the \$45,000 of income lets her deduct the suspended \$20,000, so the net increase is \$45,000 - \$20,000 = \$25,000. It goes to the note first, and since the note needs \$30,000 to be whole, nothing is left for the stock.

```drawing
id: FIG-REG-00420
# What the two years do to Sarah's basis
text: Bars to compare. The 2026 loss: $70,000: $20,000 (uses up the stock), $30,000 (uses up the note) and $20,000 (suspended). The 2027 income: $45,000: $20,000 (frees that loss) and $25,000 (back to the note).
stack max=70000 The 2026 loss: $70,000
- gray 20000 $20,000 ;; Uses up the stock
- gray 30000 $30,000 ;; Uses up the note
- (hatch) 20000 $20,000 ;; Suspended
stack max=70000 The 2027 income: $45,000
- (hatch) 20000 $20,000 ;; Frees that loss
- green 25000 __$25,000__ ;; Back to the note
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01447">

Ana, an individual, owns 40% of the stock of Polar Co., an S corporation that has some accumulated earnings and profits and has never had a loss. Which of the following 2026 events, by itself, would require Ana to file Form 7203 with her own return?

- Polar allocates ordinary business income to her
  > Income raises Ana's stock basis, and she should keep track of it, but it does not require the form. A deducted loss would.
- She guarantees a bank's new loan to Polar
  > A guarantee gives a shareholder no basis and is not one of the events that require the form. A repayment of her own loan is.
- [o] Polar repays part of a loan that she made to it
  > A loan repayment is one of the four events that require Form 7203, because part of it is gain if losses have reduced debt basis.
- Polar pays her a dividend out of its earnings and profits
  > Only a distribution other than a dividend requires the form. A dividend is taxed in full, so it does not depend on Ana's stock basis or change it.

A shareholder files Form 7203 for a year in which he or she deducts a loss from the S corporation, receives a distribution other than a dividend, disposes of stock, or receives a repayment of a loan. In each of them, the tax result depends on stock basis or debt basis, so the form shows the IRS how the basis was figured. The repayment requires it even if Ana's debt basis is whole and she has no gain. In other years, she should still keep the same computation in her own records.

```drawing
id: FIG-REG-00421
# When Ana files Form 7203
text: She files: Her loan is repaid; She deducts a loss; She sells stock; A distribution that is not a dividend. She does not: Income passes through; She guarantees a loan; A dividend.
buckets
- She files
  - __Her loan is repaid__
  - She deducts a loss
  - She sells stock
  - A distribution that is not a dividend
- She does not
  - Income passes through
  - She guarantees a loan
  - A dividend
```

</MultipleChoice>

---

## Compensation issues {/* #compensation-issues */}

<Picture name="small-pay" />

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

- File **Form 1120-S** (generally calendar year, due March 15); generally no entity-level income tax.
- Eligibility: domestic corporation, no more than 100 eligible shareholders, one class of stock (voting differences allowed).
- Elect on **Form 2553** within 2 months and 15 days of the start of the year; **all shareholders** consent.
- The election ends by revocation (more than 50% of shares), by losing eligibility, or by excess passive income for 3 years with C corporation E&P.
- A **5-year wait** applies before re-electing.
- More-than-2% shareholders (including family attribution) are treated as partners for fringe benefits: health insurance premiums go in W-2 Box 1 (exempt from FICA under a plan for employees generally) and are deductible above the line if eligible.
- AAA ignores tax-exempt income and can go negative from losses, but not from distributions.
- With accumulated E&P, distributions come from AAA, then E&P (dividend), then remaining stock basis, then capital gain.
- Stock basis order: income, then distributions, then nondeductible expenses, then losses.
- Debt basis comes **only** from direct shareholder loans (guarantees do not count), is restored **before** stock basis, and **never** makes cash distributions tax free.
- Losses face four limits in order: basis (stock + debt), at-risk, passive activity, and excess business loss.
- Repayment of a loan with reduced debt basis produces gain (capital with a written note, ordinary on open account).
- Shareholders claim the QBI deduction on their own returns; reasonable compensation is W-2 wages, not QBI.

## Bottom line {/* #bottom-line */}

An S corporation gives owners corporate liability protection without corporate-level income tax, but the election comes with strict eligibility limits. On REG, know the qualification and election rules, the termination triggers, the AAA computation and distribution ordering, the stock and debt basis rules (especially the direct-loan-only rule and the rule that debt basis never shelters cash distributions), and the line between wages and distributions.

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| **Eligibility** | Domestic corp; max 100 eligible shareholders (U.S. citizens/residents, estates, qualifying trusts, §501(c)(3)/retirement trusts; no partnerships, corps, or nonresident aliens); 1 class of stock (voting differences OK) |
| **Election & tax year** | **Form 2553** by 15th day of 3rd month (March 15 for calendar year); unanimous consent; generally calendar year unless valid business purpose or fiscal-year election |
| **Termination** | Revocation (>50% of all shares), disqualifying event (ends that day), or passive investment income >25% of gross receipts for 3 consecutive years with AE&P (ends start of 4th year); 5-year wait to re-elect |
| **Return & allocations** | **Form 1120-S** (due March 15); items pass through per share, per day (unless closing-of-books election); reasonable W-2 wages for working shareholders; flow-through income not SE income |
| **>2% shareholder benefits** | Family attribution applies (spouse, children, grandchildren, parents; not siblings/grandparents); health insurance in W-2 Box 1, **exempt from FICA** under a general employee plan, deductible above the line |
| **Corporate-level taxes** | Former C corps only: **built-in gains tax** (5-year recognition period) and **excess net passive income tax** (with AE&P) |
| **AAA & distributions** | AAA tracks taxed S earnings (no tax-exempt income; losses can make AAA negative, distributions cannot); with AE&P: 1. AAA, 2. AE&P (dividend), 3. stock basis, 4. capital gain |
| **Stock basis order** | 1. Add income (including tax-exempt) and contributions; 2. Subtract distributions; 3. Subtract nondeductible expenses; 4. Subtract losses/deductions (never below zero) |
| **Debt basis & losses** | Direct shareholder loans only (bank guarantees = \$0 until paid); losses reduce stock then debt; net increases restore debt first; **debt basis never shelters distributions**; 4 hurdles: basis, at-risk, passive, excess business loss (\$256k/\$512k for 2026; \$264k/\$528k for 2027) |
| **Loan repayment & Form 7203** | Reduced-basis repayment triggers gain (capital if written note; ordinary if open account; \$25k year-end open-account netting limit); report basis on **Form 7203** |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00799">

Bear Co., a calendar-year S corporation, begins 2027 with 99 unrelated shareholders, all U.S. citizens. One of them, Jamie, dies on March 1, 2027. On August 1, 2027, her estate distributes her shares to three friends, unrelated to one another, who own no other Bear stock. On what date does Bear's C corporation year begin?

- January 1, 2027
  > This reaches back to the start of the year, as a revocation filed by the 15th day of the 3rd month does. A disqualifying event ends the election on the day it occurs.
- March 1, 2027
  > This treats Jamie's death, or her estate, as disqualifying. An estate is an eligible shareholder and counts as one, so Bear still has 99 shareholders.
- July 31, 2027
  > This is the last day of Bear's S short year. The C corporation year begins the next day, the date of the disqualifying event.
- [o] August 1, 2027
  > The distribution replaces one shareholder, the estate, with three, giving Bear 101. The election ends that day, and the C corporation year begins.

An estate is an eligible shareholder, so Jamie's death changes nothing: her estate takes her place, and Bear still has 99 shareholders. The estate's distribution to three unrelated friends replaces one shareholder with three, for 101, which breaks the 100-shareholder limit. The election terminates on the date of the disqualifying event, August 1, 2027. Bear's S short year runs from January 1 through July 31, its C short year from August 1 through December 31, and it generally cannot elect S status again for five years without IRS consent.

```drawing
id: FIG-REG-00422
# The estate changes nothing, and three friends do
text: A timeline. March 1, 2027: The estate takes Jamie's place. August 1, 2027: Three friends replace it. A period: S corporation: 99 shareholders. A period: C corporation: 101.
timeline 0..12 pad=40
- 2 w=440 March 1, 2027 ;; The estate takes Jamie's place
- 7 w=440 __August 1, 2027__ ;; Three friends replace it
- span green 0..7 S corporation: 99 shareholders
- span gray 7..12 C corporation: 101
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00800">

Polar Co., an S corporation since 2020, has accumulated E&P from its earlier years as a C corporation. Its passive investment income exceeded 25% of its gross receipts in 2024, 2025, and 2026, and it expects the same in 2027. Which of the following describes Polar's S election?

- [o] The election ends on January 1, 2027
  > After three consecutive years of excess passive investment income with C corporation E&P, the election ends at the start of the fourth year.
- The election ends on December 31, 2026
  > This ends the election on the last day of the third year. It ends at the start of the following year, the fourth.
- The election ends on January 1, 2028
  > This waits for a fourth year of excess passive income. Three consecutive years are enough, and the election ends as the fourth begins.
- The election continues, with a tax due
  > The tax on excess net passive income can apply in each year the test is failed, but it does not replace termination. After three consecutive years, the election ends.

An S corporation with accumulated E&P from C corporation years loses its election if its passive investment income exceeds 25% of gross receipts for three consecutive tax years. Polar's third such year is 2026, so the election ends at the start of the fourth, January 1, 2027, and Polar is a C corporation for 2027. In each of the three years it was also subject to the corporate tax on any excess net passive income. A corporation that has always been an S corporation has no C corporation E&P and cannot lose its election this way.

```drawing
id: FIG-REG-00423
# The third bad year ends it, from the next day
text: A timeline. January 1, 2024. January 1, 2027: Election ends. A period: S corporation: three years over 25%. A period: C corporation.
timeline 2024..2028 pad=40
- 2024 w=380 January 1, 2024
- 2027 w=380 __January 1, 2027__ ;; Election ends
- span green 2024..2027 S corporation: three years over 25%
- span gray 2027..2028 C corporation
```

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

```drawing
id: FIG-REG-00424
# The premiums come off too, and Jamie's are also wages
text: A running total: Gross profit, $400,000; others' wages, minus $120,000; Jamie's salary, minus $90,000; all the premiums, minus $30,000; depreciation, minus $30,000; ordinary income, $130,000. Jamie's box 1: $90,000 + $12,000 = $102,000.
bridge h=400 $
- (start) Gross // profit | 400000
- Others' // wages | -120000
- Jamie's // salary | -90000
- All the // premiums | -30000
- Depreciation | -30000
- (total) Ordinary // income | 130000
small Jamie's box 1: $90,000 + $12,000 = $102,000
[phone]
table | Amount
- Gross profit | $400,000
- Others' wages | (120,000)
- Jamie's salary | (90,000)
- All the premiums | (30,000)
- Depreciation | (30,000)
- (total) Ordinary income | $130,000
small Jamie's box 1: $90,000 + $12,000 = $102,000
```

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

```drawing
id: FIG-REG-00425
# Two of the four layers are taxed
text: A table. 1. AAA, Amount: $20,000; Tax: None; Basis left: $25,000. 2. E&P, Amount: 10,000; Tax: Dividend; Basis left: 25,000. 3. Stock basis, Amount: 25,000; Tax: None; Basis left: 0. 4. The rest, Amount: 15,000; Tax: Capital gain; Basis left: 0. Total, Amount: $70,000.
table Layer | Amount | Tax | Basis left
- 1. AAA | $20,000 | None | $25,000
- 2. E&P | 10,000 | __Dividend__ | 25,000
- 3. Stock basis | 25,000 | None | 0
- 4. The rest | 15,000 | __Capital gain__ | 0
- (total) Total | $70,000 | |
[phone]
table Layer | Amount | Tax
- AAA | $20,000 | None
- E&P | 10,000 | __Dividend__
- Stock basis | 25,000 | None
- The rest | 15,000 | __Capital gain__
- (total) Total | $70,000 |
```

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

```drawing
id: FIG-REG-00426
# With no note, the gain is ordinary income
text: Bars to compare. Nora's advances: $10,000: $4,000 (basis) and $6,000 (used up by losses). The repayment: $5,000: $2,000 (basis) and $3,000 (ordinary income).
stack max=10000 Nora's advances: $10,000
- gray 4000 $4,000 ;; Basis
- (hatch) 6000 $6,000 ;; Used up by losses
stack max=10000 The repayment: $5,000
- gray 2000 $2,000 ;; Basis
- green 3000 __$3,000__ ;; Ordinary income
```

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

```drawing
id: FIG-REG-00427
# The $60,000 moves, and Sarah's total stays
text: A table. Wages, Reported: $0; Corrected: $60,000. Ordinary income, Reported: 200,000; Corrected: 140,000. Taxed to Sarah, Reported: $200,000; Corrected: $200,000. Distributions, Reported: $100,000; Corrected: $40,000.
table Bear's 2026 | Reported | Corrected
- Wages | $0 | $60,000
- Ordinary income | 200,000 | __140,000__
- (total) Taxed to Sarah | $200,000 | $200,000
- Distributions | $100,000 | __$40,000__
```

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

```drawing
id: FIG-REG-00428
# Payroll taxes stop at the wages
text: A bar. Lin's income from Panda: $200,000: $90,000 (wages: payroll taxes too) and $110,000 (passes through: income tax only).
stack max=200000 Lin's income from Panda: $200,000
- green 90000 __$90,000__ ;; Wages: payroll taxes too
- gray 110000 $110,000 ;; Passes through: income tax only
```

</MultipleChoice>
