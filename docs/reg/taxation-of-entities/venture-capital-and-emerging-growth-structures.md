---
uid: reg-venture-capital-and-emerging-growth-structures
description: "How venture funds and startups are set up, and what that means for their taxes. Free REG chapter with practice questions."
---

# Venture Capital and Emerging-Growth Structures

**Venture capital** is a way of financing high-growth businesses, not a separate kind of tax entity. It involves two layers of entities: the **fund** that pools investors' money, and the **portfolio companies** the fund invests in. Each layer tends to use a particular structure for tax and practical reasons.

The REG blueprint does not name venture capital, so treat this short chapter as an application of the entity rules it does test: partnership pass-through treatment, S corporation eligibility, and the C corporation. It explains why funds are usually partnerships, why the startups they back are usually C corporations, and why S corporations rarely fit, drawing on the entity chapters that come before it.

## Venture capital fund structure {/* #venture-capital-fund-structure */}

Most venture capital funds are organized as a **limited partnership** or as an **LLC taxed as a partnership**. That structure gives the fund:

- Pass-through taxation, so fund income is taxed once, to the investors
- A clean split between active managers and passive investors
- Flexible allocations of profits among the partners

<MultipleChoice id="MCQ-REG-00884">

Kodiak Ventures is being organized to pool money from 40 individual investors, all U.S. citizens, and invest it in startups. Its sponsors want the fund's income taxed only once. They want the managers to run the fund while the investors stay passive and risk no more than they invest, and they want the managers to receive a larger share of profits than their own capital would earn. Which structure best fits these goals?

- A C corporation
  > A C corporation's income is taxed to the corporation and again to the investors when it is distributed as dividends, so the fund's income would not be taxed only once.
- A general partnership
  > Every general partner has a right to manage and is personally liable for the partnership's debts, so the investors would be neither passive nor protected.
- [o] A limited partnership
  > The fund's income passes through and is taxed once, the general partner manages while the limited partners stay passive with limited liability, and the partnership agreement can give the managers a larger profit share.
- An S corporation
  > An S corporation is taxed once, but it must have one class of stock and allocates its income to shareholders pro rata by shares, so it cannot give the managers a larger share of profits than their stock.

A limited partnership meets all three goals. As a partnership it pays no entity-level income tax, so fund income is taxed once, to the partners. The general partner manages the fund, while the limited partners supply most of the capital, take no part in management, and risk only what they invest. And partnership allocations are flexible, so the agreement can give the managers a share of profits larger than their share of the capital. An S corporation would also avoid the second tax, but its pro rata allocations rule out the managers' larger share.

</MultipleChoice>

### Roles inside the fund {/* #roles-inside-the-fund */}

- **General partner (GP):** manages the fund and makes the investment decisions.
- **Limited partners (LPs):** supply most of the capital and do not manage day-to-day operations; their losses are generally passive.
- **Management company:** often an affiliate of the GP that receives a management fee for running the fund.

### How fund income reaches the partners {/* #how-fund-income-reaches-the-partners */}

A venture fund taxed as a partnership pays no income tax. It files Form 1065 and gives each partner a Schedule K-1 showing the partner's share of each item, and the partners report those shares whether or not the fund distributes any cash. A venture fund's income comes almost entirely from investing, so most of its items are **separately stated**: gains and losses from selling portfolio company stock, dividends, and interest each keep their character on the partners' returns, so a gain on stock the fund held more than a year is a long-term capital gain to every partner.

The management fee is separately stated too, and that matters to individual investors. A fund that invests is not running a business, so the fee is an expense of producing investment income (a §212 expense), not a business expense. For an individual limited partner it would be a miscellaneous itemized deduction, which OBBBA permanently eliminated, so the investor's share of the fee is not deductible and does not reduce the investor's share of the fund's gains.

> **Example:** Kodiak Ventures LP sells stock it has held for three years at a \$4,000,000 gain and pays its manager a \$1,000,000 fee. It distributes nothing. Derek, a 10% limited partner, reports a \$400,000 long-term capital gain. His \$100,000 share of the fee appears on his K-1 but gives him no deduction.

<MultipleChoice id="MCQ-REG-00885">

Kodiak Ventures LP, a venture capital fund, sells stock of a portfolio company it has held for four years, for a \$10,000,000 long-term capital gain; the stock is not qualified small business stock. The fund also pays a \$2,000,000 management fee to its manager, an affiliate of the general partner. It makes no distributions during the year. Sarah, an individual, is a limited partner who is allocated 5% of every item. What amounts of long-term capital gain and deductible management fee does Sarah report for the year, respectively?

- \$0; \$0
  > This waits for a distribution. A partner reports her share of the partnership's items in the year the partnership earns them, whether or not it distributes cash.
- \$400,000; \$0
  > This nets the fee against the gain at the fund level, as if both were part of ordinary business income: 5% × (\$10,000,000 - \$2,000,000) = \$400,000. A venture fund's gain and its investment expenses are separately stated, so the fee cannot reduce the gain.
- [o] \$500,000; \$0
  > Sarah reports 5% of the \$10,000,000 gain as a long-term capital gain. Her \$100,000 share of the fee is an investment expense, which an individual cannot deduct.
- \$500,000; \$100,000
  > This deducts Sarah's share of the fee, 5% × \$2,000,000 = \$100,000, as if it were a business expense. A fund that invests is not in a trade or business, and individuals' investment expenses are not deductible.

The fund is a partnership, so it pays no tax, and Sarah reports 5% of each item in the year the fund earns it, distribution or not. The \$10,000,000 gain keeps its character, so she reports a \$500,000 long-term capital gain. The management fee is a separately stated §212 investment expense; for an individual it would be a miscellaneous itemized deduction, which is permanently eliminated, so her \$100,000 share is not deductible and does not reduce the gain.

</MultipleChoice>

## Portfolio company structure {/* #portfolio-company-structure */}

The startup that receives venture money is usually a **C corporation**, very often a Delaware corporation. Investors prefer C corporations because they can:

- Issue **preferred stock** alongside common stock
- Admit many investors of any type
- Offer stock options and other equity compensation easily
- Accept institutional, foreign, and tax-exempt investors without passing taxable business income through to them
- Qualify for the **qualified small business stock (QSBS)** exclusion of §1202, if its requirements are met. For stock acquired after July 4, 2025, the One Big Beautiful Bill Act (OBBBA, P.L. 119-21) allows a 50% exclusion after 3 years, 75% after 4 years, and 100% after 5 years, and it raised the per-company gain cap to \$15 million and the gross assets test to \$75 million (both indexed for inflation after 2026: \$15.48 million and \$77.39 million for 2027).

Stock acquired before July 5, 2025, keeps the earlier rule: it must be held **more than 5 years** to qualify for any exclusion, and stock acquired after September 27, 2010, then gets a 100% exclusion. Gain left in income only because the exclusion is 50% or 75% (stock acquired after July 4, 2025, and held three or four years) is taxed at a maximum rate of 28%. Gain above the per-company cap is taxed as regular long-term capital gain, at rates of up to 20%.

<MultipleChoice id="MCQ-REG-00886">

On September 2, 2025, Sarah buys newly issued common stock of Cub Robotics Inc. for \$1,000,000. The stock meets every requirement for qualified small business stock under Section 1202. On October 15, 2029, she sells it for \$9,000,000. What amount of the \$8,000,000 gain must Sarah include in gross income?

- \$0
  > This applies the 100% exclusion, which requires holding the stock for at least 5 years. Sarah held it for just over 4 years.
- [o] \$2,000,000
  > Stock acquired after July 4, 2025, and held at least 4 years qualifies for a 75% exclusion, so 25% of the \$8,000,000 gain, or \$2,000,000, is included.
- \$4,000,000
  > This applies the 50% exclusion for stock held at least 3 years and includes 50% × \$8,000,000 = \$4,000,000. Sarah held the stock for more than 4 years, which raises the exclusion to 75%.
- \$8,000,000
  > This applies the rule for stock acquired before July 5, 2025, which allows no exclusion unless the stock is held more than 5 years. Sarah bought after July 4, 2025.

For qualified small business stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4 years, and 100% after 5 years. Sarah held her stock from September 2, 2025, to October 15, 2029, just over 4 years, so she excludes 75% of the gain (\$6,000,000) and includes \$2,000,000. The gain is well under the \$15 million per-company cap, so the cap does not limit the exclusion.

</MultipleChoice>

### Qualifying for the QSBS exclusion {/* #qualifying-for-the-qsbs-exclusion */}

The §1202 exclusion is a large part of why venture investors accept a C corporation's second layer of tax, but the stock must qualify:

- **A C corporation's stock.** Stock issued while a company is an S corporation never qualifies, even after the company becomes a C corporation.
- **Original issuance.** The holder must acquire the stock from the corporation itself, for money, property, or services, not from another shareholder.
- **Small at issuance.** The corporation's gross assets cannot exceed \$50 million when the stock is issued (\$75 million for stock issued after July 4, 2025).
- **An active business.** At least 80% of the corporation's assets must be used in a qualified business. Professional services, such as health, law, accounting, engineering, and consulting, do not qualify, and neither do banking, investing, farming, or hotels and restaurants.
- **A noncorporate holder.** Corporations get no exclusion. When a venture fund sells qualifying stock, the exclusion passes through to its noncorporate partners, but only to those who held their fund interests when the fund bought the stock, and only to the extent of those interests.

The gain on each company's stock that is eligible for the exclusion is also capped, at the greater of a dollar cap, reduced by the eligible gain on that company's stock taken into account in earlier years, or **10 times the basis** of the shares sold during the year. The dollar cap is \$10 million for stock acquired before July 5, 2025, and \$15 million (indexed after 2026) for stock acquired later. The exclusion percentage then applies to the gain within the cap, so at the 50% or 75% tier a holder excludes at most half or three-quarters of the cap.

> **Example:** In 2016, Derek paid \$2,000,000 for newly issued shares of Cub Robotics Inc. that qualify as QSBS. In 2026 he sells them for \$32,000,000, a \$30,000,000 gain. His cap is the greater of \$10,000,000 or 10 × \$2,000,000 = \$20,000,000, so \$20,000,000 of the gain is eligible. His stock gets the 100% exclusion, so he excludes all \$20,000,000 and includes the other \$10,000,000 in gross income.

<MultipleChoice id="MCQ-REG-00887">

Each of the following investors buys stock after July 4, 2025, and plans to hold it for more than five years. Each issuing company is a domestic corporation whose gross assets have never exceeded \$40 million. Which investor holds qualified small business stock?

- Sarah, who buys shares of a robotics C corporation from one of its founders
  > Shares bought from another shareholder fail the original issuance requirement. Only stock acquired from the corporation itself can qualify.
- Marcus, who buys newly issued stock of a C corporation that runs an accounting practice
  > Accounting is one of the service fields that cannot be a qualified business, so the company's stock cannot qualify.
- Ava, who buys newly issued stock of an S corporation that makes robots
  > Stock issued by an S corporation never qualifies, even if the corporation later becomes a C corporation.
- [o] Priya, who buys newly issued stock of a C corporation that makes robots
  > Priya acquires the stock at original issuance from a small C corporation that runs a qualified business, so it is qualified small business stock.

Qualified small business stock must be stock of a C corporation, acquired at original issuance, from a corporation whose gross assets did not exceed the limit (\$75 million for stock issued after July 4, 2025) and that uses at least 80% of its assets in a qualified business. Priya's newly issued shares of the robotics C corporation meet every test. Buying from a founder fails original issuance, an accounting practice is an excluded service business, and an S corporation's stock never qualifies.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00888">

In 2015, Sarah paid \$1,200,000 for newly issued common stock of Cub Robotics Inc., a C corporation whose gross assets were \$30 million at the time. The stock is qualified small business stock, and Sarah has never sold any other Cub stock. In 2026 she sells all of it for \$21,200,000. What amount of her gain must Sarah include in gross income?

- \$5,000,000
  > This applies the \$15 million dollar cap, which covers only stock acquired after July 4, 2025: \$20,000,000 - \$15,000,000 = \$5,000,000. For Sarah's stock, the dollar cap is \$10 million.
- [o] \$8,000,000
  > The cap is the greater of \$10,000,000 or 10 × \$1,200,000 = \$12,000,000, so \$12,000,000 of the \$20,000,000 gain is excluded and \$8,000,000 is included.
- \$10,000,000
  > This applies the \$10 million dollar cap alone: \$20,000,000 - \$10,000,000 = \$10,000,000. The cap is the greater of that amount or 10 times Sarah's basis, which is \$12,000,000.
- \$20,000,000
  > This denies the exclusion because the gain exceeds the cap. The cap limits how much gain is excluded; gain up to the cap is still excluded.

Sarah's gain is \$21,200,000 - \$1,200,000 = \$20,000,000. She bought the stock after September 27, 2010, and before July 5, 2025, and held it more than 5 years, so the gain qualifies for a 100% exclusion, up to the per-company cap. That cap is the greater of \$10,000,000 or 10 times the basis of the shares sold, \$12,000,000. Sarah excludes \$12,000,000 and includes the remaining \$8,000,000 in gross income.

</MultipleChoice>

## Why S corporations and LLCs are less common in VC-backed companies {/* #why-s-corporations-and-llcs-are-less-common-in-vc-backed-companies */}

### S corporation limits {/* #s-corporation-limits */}

An S corporation is usually a poor fit for venture capital because it cannot have ineligible shareholders (such as the fund itself, if it is a partnership, or a corporate investor), more than 100 shareholders, or more than one class of stock. Venture deals almost always involve a partnership investor and preferred stock, so the election would terminate.

<MultipleChoice id="MCQ-REG-00889">

Cub Robotics Inc. is a calendar-year S corporation owned by its three founders, all U.S. citizens. On June 1, 2027, it sells convertible preferred stock to Kodiak Ventures LP, a venture capital fund organized as a limited partnership. What is the effect on Cub Robotics' S election?

- [o] It ends on June 1, 2027, the date of the sale
  > A partnership is not an eligible shareholder, and preferred stock is a second class of stock. Either one ends the election on the date of the sale.
- It ends on January 1, 2028, the start of the next tax year
  > A start-of-next-year date applies to a revocation filed after the 15th day of the 3rd month. Ceasing to be eligible ends the election on the date of the disqualifying event.
- It continues, because preferred stock may be nonvoting
  > Differences in voting rights alone are allowed, but preferred stock also has different rights to distributions and liquidation proceeds, which makes it a second class.
- It continues, because the fund's partners are individuals
  > A partnership cannot hold S corporation stock, whoever its partners are. The rules do not look through the fund to its investors.

An S corporation may have only eligible shareholders and one class of stock. The sale to Kodiak Ventures breaks both rules: the fund is a partnership, and convertible preferred stock carries preferred rights to distributions and liquidation proceeds. The election ends on June 1, 2027, so Cub Robotics files a short S corporation return through May 31 and is a C corporation from June 1, which is the structure venture investors usually expect.

</MultipleChoice>

### LLC limits {/* #llc-limits */}

An LLC taxed as a partnership can work at an early stage, but it becomes less attractive once investors want preferred equity, standardized exit terms, or corporate-style stock options. Tax-exempt and foreign investors also generally avoid partnerships that run operating businesses, because the business income would flow through to them.

<MultipleChoice id="MCQ-REG-00890">

Cub Robotics is being formed to build warehouse robots. Its first outside investors will be a university endowment that is exempt from federal income tax and a foreign pension fund, and both want convertible preferred stock. Cub expects operating losses for several years and plans to grant stock options to its employees. Which structure best fits Cub Robotics?

- A limited partnership
  > A partnership passes its operating income through to its partners, giving a tax-exempt investor unrelated business income and a foreign investor income effectively connected with a U.S. business.
- An LLC taxed as a partnership
  > An LLC taxed as a partnership has the same pass-through problem for exempt and foreign investors, and it does not handle preferred stock and stock options as easily.
- An S corporation
  > A foreign investor is not an eligible shareholder, and convertible preferred stock would be a second class of stock, so the election would terminate.
- [o] A C corporation
  > A C corporation can issue preferred stock and options and can admit exempt and foreign investors without passing its business income through to them.

The investors decide the structure. Tax-exempt and foreign investors generally avoid partnerships that run operating businesses, because the business income would flow through to them, and an S corporation can have neither a foreign shareholder nor preferred stock. A C corporation keeps the business income at the corporate level and supports preferred stock and stock options. The expected early losses would pass through to owners of a partnership, but that benefit does not outweigh these problems, which is why venture-backed startups are usually C corporations.

</MultipleChoice>

## CPA exam connections {/* #cpa-exam-connections */}

Venture capital itself is not a REG blueprint topic, but the entity rules behind these choices are, so a question about them can use a venture-backed business as its setting:

- Venture funds commonly use partnership-style entities.
- Operating companies seeking institutional growth capital commonly use C corporations.
- Preferred stock and broad investor bases fit a C corporation, not an S corporation.

## Quick comparison {/* #quick-comparison */}

| Structure | Typical VC Use |
| --- | --- |
| Limited partnership | Common for the investment fund |
| LLC taxed as a partnership | Also common for the fund or the manager |
| C corporation | Common for the portfolio company |
| S corporation | Usually a poor fit for VC financing |
| Sole proprietorship | Not practical for venture-backed growth |

## REG quick hits {/* #reg-quick-hits */}

- Venture capital is a financing approach, not an entity type.
- VC funds are commonly LPs or LLCs taxed as partnerships.
- Venture-backed startups are commonly C corporations.
- S corporation eligibility limits conflict with venture financing.

## Bottom line {/* #bottom-line */}

When a question mentions venture capital, match the investors to the structure: passive investors pool their money in a partnership-style fund, and the high-growth operating business is usually a C corporation.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00891">

On March 1, 2022, Derek buys newly issued common stock of Cub Robotics Inc. for \$1,000,000. The stock meets every requirement for qualified small business stock under Section 1202 except, possibly, the holding period. On June 1, 2026, he sells it for \$5,000,000. What amount of the \$4,000,000 gain may Derek exclude from gross income?

- [o] \$0
  > Derek acquired the stock before July 5, 2025, so he must hold it more than 5 years for any exclusion. He held it just over 4 years.
- \$2,000,000
  > This applies the 50% exclusion after 3 years (50% × \$4,000,000 = \$2,000,000), which is available only for stock acquired after July 4, 2025.
- \$3,000,000
  > This applies the 75% exclusion after 4 years (75% × \$4,000,000 = \$3,000,000), which is available only for stock acquired after July 4, 2025.
- \$4,000,000
  > This gives the full exclusion that stock acquired before July 5, 2025, earns only after more than 5 years.

The OBBBA's tiered exclusion (50% after 3 years, 75% after 4, and 100% after 5) applies only to stock acquired after July 4, 2025. Derek's stock was acquired in 2022, so the earlier rule applies: it must be held more than 5 years to qualify for any exclusion. He held it from March 1, 2022, to June 1, 2026, about 4 years and 3 months, so he excludes nothing and reports the whole \$4,000,000 as a long-term capital gain.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00892">

In 2018, Kodiak Ventures LP, a venture capital fund taxed as a partnership, bought newly issued common stock of Cub Robotics Inc. for \$2,000,000. The stock meets every requirement for qualified small business stock. In 2026 the fund sells it for \$12,000,000 and allocates the \$10,000,000 gain to its partners in proportion to their interests. Three of the partners are Sarah, an individual who has held a 10% interest since 2017; Polar Inc., a C corporation that has held a 20% interest since 2017; and Marcus, an individual who bought a 5% interest from another partner in 2022. What total amount of gain do Sarah, Polar, and Marcus exclude from gross income?

- \$0
  > This treats stock held through a partnership as ineligible. The exclusion passes through to the fund's noncorporate partners who meet the holding requirement.
- [o] \$1,000,000
  > Only Sarah qualifies: she is not a corporation, and she held her interest when the fund bought the stock. She excludes her full \$1,000,000 share.
- \$1,500,000
  > This also excludes Marcus's \$500,000 share. He bought his interest after the fund acquired the stock, so his share of the gain does not qualify.
- \$3,000,000
  > This also excludes Polar's \$2,000,000 share. The §1202 exclusion is available only to noncorporate taxpayers, so a C corporation partner cannot use it.

The fund is a partnership, so the gain passes through to the partners and keeps its character: Sarah's share is \$1,000,000, Polar's is \$2,000,000, and Marcus's is \$500,000. The stock was acquired after September 27, 2010, and before July 5, 2025, and held about 8 years, so qualifying gain is 100% excluded. A partner's share qualifies only if the partner is not a corporation and held its interest when the fund acquired the stock. Sarah meets both tests and excludes \$1,000,000, well under the per-company cap. Polar is a corporation, and Marcus joined the fund in 2022, after it bought the stock, so both report their shares as long-term capital gain. The total excluded is \$1,000,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00893">

Cub Robotics Inc. is an S corporation owned by its three founders, all U.S. citizens. It needs to raise money and wants to keep its S election. Which of the following sales of stock lets it do so?

- [o] Nonvoting common stock sold to an individual who is a U.S. citizen
  > Shares that differ only in voting rights are not a second class of stock, and a U.S. citizen is an eligible shareholder, so the election continues.
- Convertible preferred stock sold to an individual who is a U.S. citizen
  > The buyer is eligible, but preferred stock has different rights to distributions and liquidation proceeds, so it is a second class of stock and ends the election.
- Voting common stock sold to Polar Inc., a C corporation
  > A corporation is not an eligible S corporation shareholder, so the sale ends the election.
- Voting common stock sold to an individual who is a nonresident alien
  > A nonresident alien is not an eligible S corporation shareholder, so the sale ends the election, even though the stock is common.

An S corporation may have no more than 100 shareholders, only eligible shareholders (individuals who are U.S. citizens or residents, estates, and certain trusts and exempt organizations), and one class of stock. Differences in voting rights alone are allowed, so nonvoting common stock sold to a U.S. citizen keeps the election. Preferred stock is a second class, and a C corporation and a nonresident alien are ineligible shareholders, so each of the other sales would end it. These limits are why venture-backed companies are rarely S corporations.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00894">

Ursa University, a private university exempt under Section 501(c)(3), earns the following items from its endowment's investments. None of the investments is debt-financed, and the university does not make or sell robots itself. Which item is unrelated business taxable income to the university?

- Its share of the gain when Kodiak Ventures LP sells portfolio company stock
  > Gains from selling property other than inventory are excluded from unrelated business taxable income, and a partnership's gain keeps that character when it passes through.
- Dividends it receives on its common stock of Cub Robotics Inc., a C corporation
  > Dividends are passive investment income, which is excluded from unrelated business taxable income. The C corporation keeps its business income at the corporate level.
- Gain on its own sale of preferred stock of Cub Robotics Inc.
  > Gain on selling stock held as an investment is excluded from unrelated business taxable income.
- [o] Its share of the income of an LLC taxed as a partnership that sells robots
  > The LLC's business income passes through to its members, and making robots is unrelated to the university's exempt purpose, so the university's share is unrelated business taxable income.

Unrelated business taxable income is income from a trade or business that an exempt organization regularly carries on and that is not substantially related to its exempt purpose. An exempt organization's investment income (dividends, interest, and gains on investment property) is generally excluded from it unless the investment is debt-financed. A partnership's items keep their character when they pass through, so the university's share of Kodiak Ventures' gain on portfolio stock is still an excluded gain. But when a partnership or LLC runs a business, the business income passes through too, and a business unrelated to the university's exempt purpose produces unrelated business taxable income. That is why tax-exempt investors prefer that the companies they back be C corporations, which keep business income at the corporate level.

</MultipleChoice>
