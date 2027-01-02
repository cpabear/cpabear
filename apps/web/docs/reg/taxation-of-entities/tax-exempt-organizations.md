---
uid: reg-tax-exempt-organizations
description: "Section 501(c)(3) and other exempt organizations, and Section 527 political organizations. Free REG chapter with practice questions."
---

# Tax-Exempt Organizations

<Picture name="town-fair" />

The Internal Revenue Code exempts many kinds of organizations from federal income tax, most of them under Section 501(c). The exemption usually covers income related to the organization's exempt purpose; income from an unrelated business can still be taxed. What separates the types, for exam purposes, is what each one does, what restrictions come with its exemption, and whether a donor can deduct a contribution to it.

The REG blueprint asks candidates to recall the different types of tax-exempt organizations, so this chapter is organized by type. It starts with the most important one, the Section 501(c)(3) charity and its split into public charities and private foundations, covers annual filing rules and unrelated business income tax (UBIT), and then turns to the other common Section 501(c) organizations and Section 527 political organizations. The detailed rules for obtaining exemption and computing UBTI are TCP topics.

:::info

Exempt status does not mean exempt from **every** tax. An exempt organization owes **unrelated business income tax (UBIT)** on net income from a trade or business it regularly carries on that is not substantially related to its exempt purpose, reported on **Form 990-T** when gross unrelated business income is \$1,000 or more. The full rules are covered in TCP's [Tax-Exempt Organizations](../../tcp/entity-tax-compliance/tax-exempt-organizations.md#unrelated-business-income).

:::

---

## Section 501(c)(3) Organizations {/* #section-501c3-organizations */}

### Exempt purposes {/* #exempt-purposes */}

A Section 501(c)(3) organization must be organized and operated **exclusively** for one or more of these purposes: religious, charitable, scientific, testing for public safety, literary, educational, fostering national or international amateur sports competition, or preventing cruelty to children or animals. Gifts to a group that tests for public safety are not deductible as charitable contributions, because the charitable deduction rules leave that purpose out of their list.

### Key characteristics {/* #key-characteristics */}

| Feature | Rule |
|---------|------|
| **Donor deductibility** | Contributions **are** deductible as charitable contributions, except to groups that test for public safety |
| **Political campaigns** | Participation in any political campaign for or against a candidate is **prohibited** |
| **Lobbying** | Allowed only if it is not a **substantial part** of the organization's activities |
| **Private benefit** | No part of net earnings may benefit any private individual (no private inurement) |
| **Annual filing** | Most public charities file **Form 990**; smaller ones file Form 990-EZ or the Form 990-N e-Postcard; churches are exempt from filing. Every private foundation files **Form 990-PF**, whatever its size |

These limits differ in how strictly they apply. The ban on campaign activity is absolute: endorsing or opposing a candidate, even once, can cost the organization its exemption, and the political spending is also subject to an excise tax. Lobbying is allowed as long as it stays an insubstantial part of the organization's activities. For public charities and social welfare organizations, the IRS can also impose **intermediate sanctions** (excise taxes on insiders who receive an excess benefit transaction, such as unreasonable pay, and on managers who approve it) instead of automatically revoking the organization's exempt status. Unrelated business income is taxed, but it threatens exemption only if the business grows so large that the organization is no longer operated primarily for its exempt purpose.

Every Section 501(c)(3) organization is either a **public charity** or a **private foundation**. Private foundation status is the default; an organization must show that it qualifies as a public charity to avoid it.

```drawing
id: FIG-REG-00271
# Two kinds of 501(c)(3) organization
text: Two groups. A public charity gets its money from many people or from the government, or does the charitable work itself, as a church, a school, or a hospital does. A private foundation usually gets its money from one person, family, or company, and mostly makes grants to other groups.
slide: reg/14.1/split
buckets h=200
- ![animal-rescue] Public charity
  - Many people, or the government, // support it
  - Or it does the work itself: // a church, a school, a hospital
- ![foundation-grant] Private foundation
  - One person, family, or company // usually pays for it
  - Mostly, it makes grants // to other groups
```

<MultipleChoice id="MCQ-REG-00846">

Bruin Community Foundation is a Section 501(c)(3) public charity. Which of the following activities would most likely cause it to lose its tax-exempt status?

- Lobbying for a state literacy bill as a small part of its work
  > Lobbying is allowed as long as it is not a substantial part of a Section 501(c)(3) organization's activities. A small amount does not threaten exemption.
- Earning a small amount of unrelated income from a gift shop
  > Unrelated business income is taxed and reported on Form 990-T, but a small business does not cost the organization its exemption.
- Paying its director a salary in line with similar charities
  > Reasonable pay for services is not private inurement. Inurement arises when net earnings benefit an insider beyond the fair value of what the insider provides.
- [o] Endorsing a candidate for mayor in a newsletter to the public
  > The ban on participating in political campaigns has no exception for small amounts. A single endorsement of a candidate can cost a Section 501(c)(3) organization its exemption.

A Section 501(c)(3) organization may not participate in any political campaign for or against a candidate, and the ban has no threshold: an endorsement can cost the organization its exemption and triggers an excise tax on the political spending. Lobbying, by contrast, is allowed if it is not substantial; unrelated business income is taxed but does not by itself end exemption; and reasonable pay is not private inurement.

</MultipleChoice>

### Public charities {/* #public-charities */}

<Picture name="donation" />

A **public charity** either receives broad support from the public or government, or directly carries on charitable activity. Churches, schools, hospitals and medical research organizations, organizations that support government units, and organizations that receive a substantial part of their support from the general public all qualify.

Compared with a private foundation, a public charity is **not** subject to the excise tax on net investment income, the minimum distribution requirement, or the strict self-dealing rules, and its donors get **higher deduction limits**.

<MultipleChoice id="MCQ-REG-00847">

Which of the following organizations, all exempt under Section 501(c)(3), is most likely a private foundation rather than a public charity?

- A church supported by weekly gifts from its many members
  > Churches qualify as public charities by the nature of their activity, whatever their sources of support.
- [o] A fund one family set up to make grants to schools
  > A fund controlled and financed by one family whose main activity is making grants to other organizations is the typical private foundation.
- A food bank supported by gifts from many donors
  > An organization that receives a substantial part of its support from the general public is a public charity.
- A university with a faculty and enrolled students
  > Schools that carry on their own educational activity qualify as public charities.

Every Section 501(c)(3) organization is a private foundation unless it shows that it qualifies as a public charity. Churches, schools, hospitals, and organizations with broad public support all qualify, because the public either funds them or benefits directly from programs they run. A grant-making fund financed and controlled by one family has neither feature, so it is a private foundation, subject to the excise tax on net investment income and the other private foundation rules.

</MultipleChoice>

#### Donor-advised funds {/* #donor-advised-funds */}

A **donor-advised fund (DAF)** gives a donor some of the flexibility of a private foundation without the cost of creating one. The donor contributes cash or property to a fund held by a **sponsoring organization**, usually a community foundation or a charity set up by a financial firm, which is a public charity. The sponsoring organization owns the assets and has legal control over them; the donor keeps only the right to **advise** it on which charities should receive grants and when.

Because the gift is complete when it is made, the donor deducts it in that year, under the higher limits for gifts to public charities, even if the fund makes its grants in later years. The trade-off is control. A donor who wants to direct the grants, not just recommend them, needs a private foundation, with its lower deduction limits, excise taxes, and minimum distributions. Gifts to a DAF also do not count toward the deduction for taxpayers who take the standard deduction (see [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md#charitable-contributions)).

> **Example:** In December 2026, Marcus, whose AGI is \$400,000, gives \$100,000 of cash to a donor-advised fund at Bruin Community Foundation. At his advice, the fund makes \$20,000 of grants in 2027 and the rest in later years. Marcus deducts the gift in 2026, within the 60% limit for cash given to a public charity: \$100,000 less the 0.5%-of-AGI floor of \$2,000, or \$98,000.

```drawing
id: FIG-REG-00272
# The deduction comes with the gift, not with the grants
text: A timeline from 2026 to 2028 and later. In December 2026, Marcus gives $100,000 to the fund and has a $98,000 deduction for 2026. In 2027 the fund grants $20,000 to charities, and later the other $80,000. Neither grant gives him a deduction.
timeline pad=0 0..36
- year gray 0..12 2026
- year gray 12..24 2027
- year gray 24..36 2028 and later
- 11.5 w=440 $100,000 to the fund ;; $98,000 deducted for 2026
- 19.5 w=330 $20,000 in grants ;; No deduction
- 30 w=330 $80,000 in grants ;; No deduction
```

<MultipleChoice id="MCQ-REG-00848">

In December 2026, Sarah, whose AGI is \$150,000, contributes \$50,000 of cash to a donor-advised fund held by Bruin Community Foundation, a public charity. At her advice, the fund grants \$10,000 to a food bank in December 2026 and \$40,000 to Ursa University in 2027. Sarah itemizes her deductions and makes no other gifts in 2026. What is Sarah's charitable contribution deduction for 2026?

- \$9,250
  > This deducts only the grant the fund made in 2026, less the floor. Sarah's gift was complete when she made it, so she deducts all \$50,000 in 2026, whenever the fund makes its grants.
- \$44,250
  > This applies the 30% limit for cash given to a private nonoperating foundation: \$45,000 less the \$750 floor. The sponsoring organization is a public charity, so the 60% limit applies.
- [o] \$49,250
  > The \$50,000 gift is deductible in 2026, well within 60% of AGI (\$90,000), less the 0.5%-of-AGI floor of \$750.
- \$50,000
  > This omits the floor. Starting in 2026, itemized charitable deductions are allowed only to the extent they exceed 0.5% of AGI, here \$750.

A gift to a donor-advised fund is a completed gift to the sponsoring organization, a public charity, so Sarah deducts it in 2026 even though the fund spreads its grants over two years. Cash given to a public charity is deductible up to 60% of AGI, or \$90,000, which the \$50,000 gift does not reach. After the floor of 0.5% × \$150,000 = \$750, her deduction is \$50,000 - \$750 = \$49,250.

</MultipleChoice>

### Private foundations {/* #private-foundations */}

A **private foundation** is a Section 501(c)(3) organization that is not a public charity. It is typically funded by one individual, family, or company, and its main activity is **making grants** to other organizations rather than running programs itself. Because a small group controls it, tax law surrounds it with excise taxes that police how it uses its money:

| Rule | Description |
|------|-------------|
| **Excise tax on net investment income** | **1.39%** of net investment income |
| **Self-dealing** | Most transactions between the foundation and disqualified persons (substantial contributors, managers, and their families) are prohibited |
| **Minimum distributions** | Must distribute about **5%** of the value of its investment assets each year for charitable purposes |
| **Excess business holdings** | Limits on how much of a business the foundation and its insiders can own |
| **Jeopardizing investments** | Investments may not jeopardize the foundation's exempt purposes |
| **Taxable expenditures** | Lobbying, political spending, and certain grants are penalized |

The Gates Foundation calls itself a private foundation. Each year it has to pay out an amount for charity that is based on the size of its assets, and it owes the 1.39% excise tax on its net investment income. Beside it is Gates Philanthropy Partners, which uses donors' gifts to fund grants that fit the foundation's mission. That one is a public charity, with neither the payout nor the tax ([2025 guide to its tax returns](https://docs.gatesfoundation.org/documents/9.0_guide_to_financials%20and%20tax%20returns_may%202025.pdf)).

> **Example:** Marcus and his family run the Bear Family Foundation, which has \$3,000,000 of investments. This year it receives \$200,000 from Marcus, earns \$80,000 of interest and dividends and \$50,000 of net capital gains, pays \$30,000 to have its investments managed, and makes grants to local schools.
>
> - **Tax on net investment income:** Net investment income is \$80,000 + \$50,000 - \$30,000 = \$100,000, and the tax is 1.39% × \$100,000 = **\$1,390**. Marcus's gift is not investment income, and the grants are not a cost of investing, so neither changes the base.
> - **Minimum distribution:** It must pay out about 5% × \$3,000,000 = **\$150,000** a year. Most of that goes out as grants, and the rest of its money can stay invested.
> - **Self-dealing:** Marcus is a substantial contributor, so the foundation cannot buy a building from him, **even at a fair price**. The sale itself is the violation, whoever gains from it.

A public charity has none of these three rules. If it pays an insider too much, the intermediate sanctions described above fall on the insider, and the charity usually keeps its exemption.

<Picture name="gift" />

Donors to a private nonoperating foundation face **lower deduction limits**: generally **30%** of AGI for cash (versus 60% for a public charity) and **20%** for capital gain property (versus 30%), and gifts of appreciated property other than publicly traded stock are generally deductible only at basis.

> **Example:** Marcus gives \$500,000 of cash to the Bear Family Foundation, a private foundation he created to make grants to local schools, in a year when his AGI is \$1,000,000. Under the AGI limits alone, his deduction is limited to 30% of AGI, or \$300,000, and the \$200,000 excess carries forward 5 years. Had he given the same cash to Ursa University, a public charity, the 60% limit (\$600,000) would have let him deduct all \$500,000 that year. Starting in 2026, each result is also reduced by the floor on itemized charitable deductions, 0.5% of AGI or \$5,000 here: Marcus would deduct \$295,000 and carry forward \$205,000 from the foundation gift (the floor amount carries forward because the 30% limit was exceeded), or deduct \$495,000 from the university gift and lose the \$5,000. See [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md#charitable-contributions).

```drawing
id: FIG-REG-00273
# The same $500,000, under two limits
text: Two bars of Marcus's $500,000 cash gift, before the 0.5% floor. If it goes to his foundation, $300,000 is within the limit of 30% of AGI, and $200,000 carries forward. If it goes to the university, all $500,000 is within the limit of 60% of AGI.
stack max=500000 To his foundation: up to 30% of AGI
- green 300000 $300,000 ;; Within the limit
- (hatch) 200000 $200,000 ;; Carried forward
stack max=500000 To the university: up to 60% of AGI
- green 500000 $500,000 ;; Within the limit
small Before the floor of 0.5% of AGI
```

<MultipleChoice id="MCQ-REG-00849">

Which of the following requirements applies to a private foundation but not to a public charity?

- An annual information return filed with the IRS
  > Both file one. Most public charities file Form 990, 990-EZ, or 990-N (churches are excused), and every private foundation files Form 990-PF.
- A tax on its unrelated business taxable income
  > Every exempt organization, public charity or private foundation, is subject to the tax on unrelated business taxable income and reports it on Form 990-T.
- A ban on intervening in political campaigns
  > The ban on campaign activity applies to every Section 501(c)(3) organization, so public charities are bound by it too.
- [o] A minimum annual charitable distribution
  > Tax law requires a private foundation to distribute about 5% of the value of its investment assets each year. Public charities have no payout requirement.

Every Section 501(c)(3) organization must stay out of political campaigns, is taxed on unrelated business income, and, with few exceptions, files an annual return. Because a private foundation is controlled by a small group, tax law adds excise taxes that public charities do not face: the tax on net investment income, the self-dealing rules, the minimum distribution requirement, and the rules on excess business holdings, jeopardizing investments, and taxable expenditures.

```drawing
id: FIG-REG-01187
# A private foundation has every rule, and then some
text: Every 501(c)(3) organization: No political campaigns; Tax on unrelated business income; An annual return, with few exceptions. Private foundations, too: A yearly minimum to give away; Tax on investment income; No deals with insiders.
buckets
- Every 501(c)(3) organization
  - No political campaigns
  - Tax on unrelated business income
  - An annual return, with few exceptions
- Private foundations, too
  - __A yearly minimum to give away__
  - Tax on investment income
  - No deals with insiders
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00850">

The Bear Family Foundation, a private nonoperating foundation, reports the following for 2026:

| Item | Amount |
|---|---:|
| Contributions received from the Bear family | \$500,000 |
| Interest and dividends | 300,000 |
| Net capital gains on sales of investments | 100,000 |
| Expenses of managing its investments | 40,000 |
| Grants paid to local schools | 250,000 |

What is the foundation's excise tax on net investment income for 2026?

- [o] \$5,004
  > Net investment income is \$300,000 + \$100,000 - \$40,000 = \$360,000, and the tax is 1.39% of it.
- \$5,560
  > This leaves out the investment expenses. Net investment income is gross investment income and capital gains less the expenses of producing them, so the base is \$360,000, not \$400,000.
- \$11,954
  > This counts the contributions as investment income. Gifts the foundation receives are not investment income, so they are not part of the \$360,000 base.
- \$75,600
  > This applies the 21% corporate rate. The excise tax on a private foundation's net investment income is 1.39%.

Net investment income is the foundation's interest, dividends, and net capital gains from investments, less the expenses of producing that income: \$300,000 + \$100,000 - \$40,000 = \$360,000. Contributions received are not investment income, and grants paid are charitable distributions, not investment expenses, so neither affects the base. The tax is 1.39% × \$360,000 = \$5,004.

```drawing
id: FIG-REG-01188
# Gifts in and grants out stay off the tax base
text: A running total: Interest and dividends, $300,000; net capital gains, plus $100,000; costs of investing, minus $40,000; net investment income, $360,000. The tax is 1.39% of $360,000, or $5,004.
bridge h=360 $
- (start) Interest and // dividends | 300000
- Net capital // gains | +100000
- Costs of // investing | -40000
- (total) Net investment // income | 360000
small The tax is 1.39% of $360,000, or $5,004.
[phone]
table | Amount
- Interest and dividends | $300,000
- Net capital gains | 100,000
- Costs of investing | (40,000)
- (total) Net investment income | $360,000
small The tax is 1.39% of $360,000, or $5,004.
```

</MultipleChoice>

#### Private operating foundations {/* #private-operating-foundations */}

Not every private foundation makes grants. A **private operating foundation** is a private foundation that spends its income running its own charitable programs, such as a museum, library, research center, or historic site. To qualify, it must spend substantially all (85%) of its adjusted net income, or of its minimum investment return if that is less, directly on the active conduct of those programs, and it must also meet one of three tests based on its assets, endowment, or support. A foundation that mostly writes checks to other charities is a **nonoperating** foundation, the kind described above.

The label matters most to donors. Gifts to a private operating foundation are deductible under the same rules as gifts to a public charity: up to 60% of AGI for cash, and long-term capital gain property at its fair market value, up to 30% of AGI, rather than at its basis. The foundation itself is still a private foundation, so most of the rules in the table above, such as the self-dealing rules, still apply. The minimum distribution requirement does not, because the 85% spending test takes its place.

> **Example:** Marcus gives land he has held for ten years, with a basis of \$40,000 and a fair market value of \$100,000, to the Kodiak Wildlife Museum, a private operating foundation that runs a museum open to the public. Before the 0.5%-of-AGI floor, he may deduct the land's \$100,000 value, subject to the 30% limit. Had he given the land to the Bear Family Foundation, a nonoperating foundation, his deduction would be limited to the \$40,000 basis.

<MultipleChoice id="MCQ-REG-00851">

Which of the following Section 501(c)(3) organizations, each funded and controlled by one family, is most likely a private operating foundation?

- [o] A foundation that owns and runs a public art museum with its own staff
  > Spending its income directly on a program it runs itself, the museum, is what makes a private foundation an operating foundation.
- A foundation that makes grants each year to local food banks and shelters
  > Making grants to other charities is the typical activity of a nonoperating foundation, even when the grantees run worthy programs.
- A foundation that funds scholarships through grants to a state university
  > The university runs the scholarship program; the foundation only pays for it, so it conducts no charitable activity itself and is a nonoperating foundation.
- A foundation that invests its endowment and pays 5% of it to other charities
  > Paying out about 5% of its investment assets to other charities is the minimum distribution of a nonoperating foundation, not the direct spending of an operating one.

Every private foundation is funded and controlled by a small group, so its funding cannot tell the two kinds apart. What makes a private foundation an operating foundation is that it spends substantially all of its income directly on charitable programs it runs itself. The museum foundation does. The other three fund other organizations' work, which makes them nonoperating foundations, and their donors face the lower deduction limits.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00852">

In 2026, Sarah, whose AGI is \$500,000, gives shares of a closely held corporation to the Kodiak Wildlife Museum, a private operating foundation. She has held the shares for six years. Her basis in them is \$30,000, and their fair market value is \$120,000; they are not publicly traded. Sarah itemizes and makes no other gifts in 2026. What is Sarah's charitable contribution deduction for 2026?

- \$27,500
  > This values the shares at their \$30,000 basis, the rule for appreciated property other than publicly traded stock given to a nonoperating foundation. Donors to an operating foundation deduct fair market value.
- \$97,500
  > This applies the 20% limit for capital gain property given to a nonoperating foundation: \$100,000 less the \$2,500 floor. Gifts to an operating foundation follow the 30% limit, which does not bind here.
- [o] \$117,500
  > The shares count at their \$120,000 fair market value, within 30% of AGI (\$150,000), less the 0.5%-of-AGI floor of \$2,500.
- \$120,000
  > This omits the floor. Starting in 2026, itemized charitable deductions are allowed only to the extent they exceed 0.5% of AGI, here \$2,500.

Donors to a private operating foundation are treated as if they gave to a public charity. Long-term capital gain property is deductible at its fair market value, up to 30% of AGI, and \$120,000 is less than 30% × \$500,000 = \$150,000. The floor of 0.5% × \$500,000 = \$2,500 leaves \$117,500. Had Sarah given the shares to a nonoperating foundation, they would count only at their \$30,000 basis, because they are not publicly traded.

```drawing
id: FIG-REG-01189
# Who receives the shares decides what they count for
text: Bars to compare. To the museum: fair market value: $117,500 (deducted) and $2,500 (floor). To a foundation that only makes grants: basis: $30,000 (counts, before the floor) and $90,000 (does not count).
stack max=120000 To the museum: fair market value
- green 117500 __$117,500__ ;; Deducted
- (hatch) 2500 $2,500 ;; Floor
stack max=120000 To a foundation that only makes grants: basis
- gray 30000 $30,000 ;; Counts, before the floor
- (hatch) 90000 $90,000 ;; Does not count
```

</MultipleChoice>

### Excise taxes on large organizations {/* #excise-taxes-on-large-organizations */}

Two excise taxes changed under the One Big Beautiful Bill Act (OBBBA) starting in 2026:

- **Excess compensation.** An exempt organization pays a 21% excise tax on compensation above \$1,000,000 paid to a covered employee. Pay to a licensed medical professional, such as a doctor, nurse, or veterinarian, for medical or veterinary services does not count. Before 2026, a covered employee was one of the organization's five highest-paid employees for the year or anyone who had been a covered employee in an earlier year after 2016. A covered employee now includes **any** current employee, and any former employee who was employed in a year after 2016.
- **College endowments.** Private colleges with at least 3,000 tuition-paying students (up from 500; more than half of them in the U.S.) and an endowment of at least \$500,000 per student pay a tiered tax on net investment income: 1.4%, 4%, or 8%, rising with endowment per student.

<MultipleChoice id="MCQ-REG-00853">

At each of four private colleges, more than half of the tuition-paying students are in the United States unless stated otherwise. Which of the following colleges is subject to the excise tax on the net investment income of private colleges and universities for 2026?

- 2,000 tuition-paying students and \$1,000,000 of endowment per student
  > This applies the threshold before 2026, when 500 tuition-paying students was enough. A college now needs at least 3,000.
- 4,000 tuition-paying students and \$400,000 of endowment per student
  > This overlooks the endowment test. A college is covered only if its endowment is at least \$500,000 per student.
- [o] 5,000 tuition-paying students and \$600,000 of endowment per student
  > The college has at least 3,000 tuition-paying students, most of them in the U.S., and at least \$500,000 of endowment per student, so it meets every test.
- 8,000 tuition-paying students, 70% of them abroad, and \$900,000 of endowment per student
  > This overlooks the location test. More than half of a college's tuition-paying students must be in the United States for the tax to apply.

Starting in 2026, the endowment excise tax applies to a private college with at least 3,000 tuition-paying students, more than half of them in the United States, and an endowment of at least \$500,000 per student. Only the college with 5,000 students and \$600,000 per student meets all three tests. The rate it pays, 1.4%, 4%, or 8%, depends on how large its endowment is per student.

```drawing
id: FIG-REG-01190
# Three tests for the tax on a college's investments
text: Questions in order. At least 3,000 students who pay tuition? If no: The college with 2,000. Are most of them in the United States? If no: 8,000 students, 70% of them abroad. At least $500,000 of endowment for each? If no: 4,000 students, $400,000 each. At the end: 5,000 students, $600,000 each.
fork
- At least 3,000 students who pay tuition? | No > The college with 2,000
- Are most of them in the United States? | No > 8,000 students, 70% of them abroad
- At least $500,000 of endowment for each? | No > 4,000 students, $400,000 each
- (end) 5,000 students, $600,000 each
```

</MultipleChoice>

### Annual Filing Requirements and Automatic Revocation {/* #annual-filing-and-revocation */}

Most tax-exempt organizations (public charities and other Section 501(c) organizations alike) must file an annual information return or electronic notice with the IRS. Which form is required depends on the organization's type and size:

| Form | Who Files It |
|---|---|
| **Form 990** | Exempt organizations (other than private foundations) with gross receipts of **\$200,000 or more** OR total assets of **\$500,000 or more** at year end |
| **Form 990-EZ** | Exempt organizations (other than private foundations) with gross receipts **under \$200,000** AND total assets **under \$500,000** at year end (may file Form 990 instead) |
| **Form 990-N (e-Postcard)** | Small exempt organizations (other than private foundations) whose annual gross receipts are **normally \$50,000 or less** (for organizations at least 3 years old, the 3-year average including the current year is \$50,000 or less) |
| **Form 990-PF** | **All private foundations**, regardless of gross receipts or total assets |
| **Not required to file** | **Churches** and their integrated auxiliaries |

- **Due date and extension:** Form 990-series returns are due on the **15th day of the 5th month** after the close of the organization's tax year (**May 15** for a calendar-year organization). An automatic **6-month extension** is available.
- **Automatic revocation:** If an exempt organization fails to file its required Form 990, Form 990-EZ, Form 990-PF, or Form 990-N for **3 consecutive years**, its tax-exempt status is **automatically revoked** as of the filing due date of the third year, and it must reapply to the IRS to be reinstated.

### Unrelated Business Income Tax (UBIT) {/* #unrelated-business-income-tax */}

Tax-exempt status does not shield an organization from tax on an unrelated business. **Unrelated business income tax (UBIT)** applies to net income from a trade or business that is **regularly carried on** and **not substantially related** to the organization's exempt purpose.

- **Threshold, deduction, and rate:** An organization with **\$1,000 or more** of gross unrelated business income must file **Form 990-T**. It deducts directly connected business expenses plus a **\$1,000 specific deduction**, and pays tax on the remaining unrelated business taxable income (UBTI) at the regular **21% corporate rate** (or trust rates if organized as a trust).
- **Core exclusions:** Several common activities are excluded from UBIT:
  - Businesses in which **substantially all** of the work is performed by **unpaid volunteers**
  - Activities carried on primarily for the **convenience** of the organization's members, students, patients, officers, or employees (such as a hospital cafeteria or university laundry)
  - Selling **donated merchandise** (such as a charity thrift shop or donated used-book sale)
  - Passive investment income, including **dividends, interest, royalties, and rents from real property**, unless the income comes from **debt-financed property**

> **Example:** Bruin Animal Rescue, a public charity, opens a cafe for the public. The cafe is a business, it runs all year, and selling lunch has nothing to do with rescuing animals, so its profit is unrelated business income, even though the rescue spends all of it on the animals. What counts is how the money is earned, not how it is spent. The cafe sells \$60,000 of food and has \$39,000 of costs. Because its gross income is at least \$1,000, the rescue files Form 990-T.

```drawing
id: FIG-REG-01414
# The profit is taxed, less $1,000
text: A running total: cafe sales, $60,000; the cafe's costs, minus $39,000; the specific deduction, minus $1,000; unrelated business taxable income, $20,000. The tax is 21% of $20,000, or $4,200.
slide: reg/14.5/side/2
bridge h=370 $
- (start) Cafe sales | 60000
- Its costs | -39000
- Specific // deduction | -1000
- (total) Taxed | 20000
eq $20,000 × 21% | = __$4,200__
[phone]
table Bruin Animal Rescue's cafe | Amount
- Cafe sales | $60,000
- Its costs | (39,000)
- Specific deduction | (1,000)
- (total) Taxed | $20,000
eq $20,000 × 21% | = __$4,200__
```

The exception for debt-financed property matters most for rent. Suppose that the rescue also rents out an office. The rent is normally excluded, but if the rescue still owes half of what it paid for the building, about half of the net rent is taxed. The rule keeps exempt organizations from buying businesses and buildings with borrowed money and paying the loans off with untaxed income.

---

## Other Section 501(c) Organizations {/* #other-section-501c-organizations */}

| Organization Type | Code Reference | Examples |
|---|---|---|
| **Civic leagues and social welfare organizations** | Section 501(c)(4) | Community associations, social welfare advocacy groups |
| **Labor, agricultural, and horticultural organizations** | Section 501(c)(5) | Labor unions, farm bureaus |
| **Business leagues** | Section 501(c)(6) | Chambers of commerce, trade and professional associations |
| **Social and recreational clubs** | Section 501(c)(7) | Country clubs, hobby clubs |
| **Corporations organized under an Act of Congress** | Other Section 501(c) | Federal credit unions |
| **Title-holding corporations** | Other Section 501(c) | Corporations that hold title to property for an exempt organization |
| **Veterans' organizations** | Other Section 501(c) | Veterans' posts |

Unlike a Section 501(c)(3) charity, a social welfare organization may lobby without limit as long as its primary activity is promoting social welfare.

<RealExample logos="aarp" title="A social welfare organization that lobbies">

AARP, the large membership group for older Americans, [says that it is](https://www.aarp.org/about-aarp/irs-definition/) a social welfare organization rather than a charity. It lobbies Congress and the states, and it says that such an organization may do so when the lobbying fits its social mission.

</RealExample>

A question to ask about any of these groups is whom it serves. A charity serves the public. The others mostly serve a community, or their own members:

```drawing
id: FIG-REG-00274
# Whom each kind of group serves
text: Four pictures. A civic league serves its community. A labor union serves its workers. A chamber of commerce serves local business. A rowing club serves its own members.
slide: reg/14.1/club
cards h=250
- ![civic-league] Civic league ;; Its community
- ![strike] Labor union ;; Its workers
- ![shops] Chamber of commerce ;; Local business
- ![rowing-club] Rowing club ;; Its own members
```

:::warning[Donor Deductibility]

Contributions to social welfare organizations, labor unions, business leagues, and social clubs are generally **not** deductible as charitable contributions. The charitable deduction is available for gifts to Section 501(c)(3) organizations and to a few others, such as governmental units and veterans' organizations.

:::

> **Example:** Polar Co. pays \$15,000 of annual dues to the National Association of Widget Manufacturers, a tax-exempt business league. The dues are not a charitable contribution, but they are deductible as an **ordinary and necessary business expense**, except for any part the association spends on lobbying.

<RealExample logos="nfl" title="A tax-exempt office, and 32 teams that paid">

So exempt does not mean charitable. The National Football League's office was exempt from income tax from 1942 until 2015, when [it gave the exemption up](https://www.pbs.org/newshour/nation/national-football-league-surrenders-tax-exempt-status). The [business-league exemption](https://www.law.cornell.edu/uscode/text/26/501) names "professional football leagues" beside business leagues and chambers of commerce, all of which serve their members. The exemption never covered the league's 32 teams, which paid tax on their income.

</RealExample>

<MultipleChoice id="MCQ-REG-00854">

Grizzly Inc. pays \$20,000 of annual dues to a state manufacturers' association, a tax-exempt business league. The association tells its members that 25% of their dues pays for lobbying. Grizzly also contributes \$5,000 to a political action committee that supports candidates for state office. What total amount may Grizzly deduct for these two payments?

- \$0
  > This treats both payments as nondeductible because neither recipient is a Section 501(c)(3) charity. That rule governs charitable contributions; dues to a business league can still be a business expense.
- [o] \$15,000
  > The dues are an ordinary and necessary business expense except for the 25% spent on lobbying: 75% × \$20,000 = \$15,000. The political contribution is not deductible.
- \$20,000
  > This deducts all of the dues. The part of business league dues that pays for lobbying is not deductible.
- \$25,000
  > This also deducts the contribution to the political action committee. Political contributions are never deductible, as a charitable contribution or as a business expense.

Dues to a business league are not charitable contributions, but they are deductible as a business expense, except for the share the league spends on lobbying: \$20,000 - \$5,000 = \$15,000. A contribution to a Section 527 political organization is not deductible at all. Grizzly deducts \$15,000.

```drawing
id: FIG-REG-01191
# Grizzly's money for politics is never deductible
text: Bars to compare. Dues to the business league: $20,000: $15,000 (business expense) and $5,000 (lobbying). To the political action committee: $5,000: $5,000 (no deduction).
stack max=20000 Dues to the business league: $20,000
- green 15000 __$15,000__ ;; Business expense
- (hatch) 5000 $5,000 ;; Lobbying
stack max=20000 To the political action committee: $5,000
- (hatch) 5000 $5,000 ;; No deduction
```

</MultipleChoice>

### Other recipients of deductible gifts {/* #other-recipients-of-deductible-gifts */}

<Picture name="statehouse" />

The charitable contribution rules have their own list of eligible recipients, so the organizations that can receive deductible gifts are not identical to the list of tax-exempt organizations. Besides Section 501(c)(3) organizations, the tax law allows a deduction for gifts to:

- The United States, a state, or a political subdivision, such as a city or school district, if the gift is for exclusively public purposes
- Veterans' organizations
- Domestic fraternal societies operating under the lodge system, but only for gifts to be used for charitable, religious, educational, scientific, or literary purposes
- Nonprofit cemetery companies

Two limits catch candidates. The organization must be domestic: a gift made directly to a foreign charity is generally not deductible, even if the charity would qualify had it been organized in the United States. And the gift must go to the organization rather than benefit a particular person: a payment for the care of one's own family's burial plot, or a gift earmarked for one needy family, is not a charitable contribution.

> **Example:** Derek gives \$5,000 to Bear City for a new wing of its public library and \$1,000 to the local lodge of a fraternal society for its scholarship fund. Both gifts are deductible. A \$1,000 payment to the same lodge for its members' annual dinner would not be.

<MultipleChoice id="MCQ-REG-00855">

Sarah itemizes her deductions for 2026. Which of the following payments is deductible as a charitable contribution?

- A gift to a children's hospital organized and operating in France
  > A gift made directly to a foreign organization is generally not deductible, even if the organization would qualify had it been organized in the United States.
- A gift to a fraternal lodge to pay for its members' annual banquet
  > Gifts to a fraternal lodge are deductible only if they are used for charitable or similar purposes. A members' banquet is a social expense.
- A payment to a nonprofit cemetery for the care of her family's plot
  > A payment for the care of a particular plot benefits Sarah's family, not the cemetery as a whole, so it is not a charitable contribution.
- [o] A gift to her city for building a public playground in a park
  > Gifts to a state or local government are deductible when they are made for exclusively public purposes, such as a public park.

The charitable deduction covers gifts to Section 501(c)(3) organizations, governmental units for public purposes, veterans' organizations, fraternal lodges for charitable uses, and nonprofit cemetery companies. The playground gift serves a public purpose of Sarah's city, so it qualifies. The French hospital is not a domestic organization, a banquet is not a charitable use of a gift to a lodge, and care of one family's plot benefits that family.

</MultipleChoice>

---

## Section 527 Political Organizations {/* #section-527-political-organizations */}

<Picture name="campaign-stage" />

A **Section 527 political organization** is a party, committee, fund, or similar group operated primarily to influence the selection, nomination, election, or appointment of individuals to public office.

- Its **exempt function** income (contributions, membership dues, and political fundraising proceeds) is not taxed.
- Its other income, such as investment income, **is** taxed at the highest corporate rate, after the costs of earning it and a \$100 specific deduction.
- Contributions to it are **not** deductible as charitable contributions, and they are not subject to gift tax.

> **Example:** Derek contributes \$10,000 to the Ursa Political Action Committee, a Section 527 organization supporting candidates for local office. Derek cannot deduct the contribution. The PAC pays no tax on the \$10,000, but if it earns \$2,500 of interest on its bank account, that interest is taxable.

<MultipleChoice id="MCQ-REG-00856">

The Ursa Political Action Committee is a political organization that supports candidates for local office. During the current year, it receives the following:

| Item | Amount |
|---|---:|
| Contributions from individuals | \$150,000 |
| Membership dues | 12,000 |
| Proceeds from a political fundraising dinner | 20,000 |
| Interest on its bank account | 4,000 |
| Dividends on stock it holds | 2,000 |

Before any deductions, what amount of these receipts is subject to federal income tax?

- [o] \$6,000
  > Only the interest and dividends are taxable. Contributions, membership dues, and proceeds from political fundraising events are exempt function income.
- \$26,000
  > This also taxes the fundraising dinner proceeds. Proceeds from a political fundraising event are exempt function income, like contributions.
- \$38,000
  > This also taxes the membership dues and the dinner proceeds, exempting only contributions. Dues are exempt function income too.
- \$188,000
  > This taxes every receipt, as if Ursa were an ordinary corporation. A Section 527 organization is taxed only on income other than exempt function income.

A political organization pays no tax on its exempt function income: contributions, membership dues, and proceeds from political fundraising events, here \$182,000. Its other income, such as the \$4,000 of interest and \$2,000 of dividends, is taxed at the highest corporate rate, so \$6,000 is subject to tax before deductions. The individuals who contributed cannot deduct their gifts.

</MultipleChoice>

### Political spending by other exempt organizations {/* #political-spending-by-other-exempt-organizations */}

A Section 501(c)(3) organization may not intervene in political campaigns at all, but other exempt organizations, such as a social welfare organization, a labor union, or a business league, may spend some of their money supporting or opposing candidates without losing their exemption, as long as that is not their primary activity. The spending carries a tax, though. An exempt organization that spends money to influence the selection or election of candidates for public office includes in income the **lesser** of those political expenditures or its net investment income for the year, and that amount is taxed at the highest corporate rate, 21%. Lobbying for or against legislation is not a political expenditure for this purpose. The rule keeps an exempt organization from paying for campaigns with investment income that would have been taxed had a Section 527 organization earned it.

> **Example:** The Bear Valley Civic League, a social welfare organization whose primary activity is promoting social welfare, spends \$40,000 on advertisements supporting a candidate for mayor. Its net investment income for the year is \$25,000. It includes \$25,000, the lesser of the two amounts, in income taxed at 21%, and it keeps its exemption.

<MultipleChoice id="MCQ-REG-00857">

During the current year, the Ursa Valley Taxpayers Association, a tax-exempt social welfare organization, receives \$200,000 of membership dues and has \$50,000 of net investment income. It spends \$30,000 on advertisements supporting a candidate for governor and \$15,000 on lobbying the legislature for a state tax bill. Promoting social welfare remains its primary activity. What amount must the association include in taxable income for the current year?

- \$0
  > This treats the political spending as untaxed because the association keeps its exemption. An exempt organization that spends on campaigns is taxed on the lesser of that spending or its net investment income.
- [o] \$30,000
  > The political expenditures of \$30,000 are less than the \$50,000 of net investment income, so \$30,000 is included and taxed at 21%.
- \$45,000
  > This counts the lobbying as a political expenditure. Lobbying for a bill does not try to influence the election of a candidate, so it is not part of the base.
- \$50,000
  > This uses the net investment income. The amount included is the lesser of the political expenditures or the net investment income.

An exempt organization that spends money on political campaigns includes in income the lesser of its political expenditures or its net investment income, taxed at 21%. The association's political expenditures are the \$30,000 of advertisements supporting a candidate; the \$15,000 spent lobbying for a bill is not campaign activity. The lesser of \$30,000 and \$50,000 is \$30,000. The membership dues are not investment income, and the association keeps its exemption because social welfare remains its primary activity.

```drawing
id: FIG-REG-01192
# The smaller amount is taxed, and lobbying is not in it
text: Bars to compare. Net investment income: $50,000: $50,000. Spent on a campaign and on lobbying: $45,000: $30,000 (advertisements for a candidate) and $15,000 (lobbying).
stack max=50000 Net investment income: $50,000
- gray 50000 $50,000
stack max=50000 Spent on a campaign and on lobbying: $45,000
- green 30000 __$30,000__ ;; Advertisements for a candidate
- (hatch) 15000 $15,000 ;; Lobbying
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Organization Type | Exempt From Income Tax? | Contributions Deductible by Donor? |
|---|---|---|
| Section 501(c)(3) public charity | Yes, except on UBTI | **Yes** (60% of AGI for cash) |
| Section 501(c)(3) private foundation | Yes, except on UBTI; pays excise taxes | **Yes**, with lower limits (30% of AGI for cash) |
| Social welfare organization | Yes, except on UBTI | **No** (generally) |
| Business league | Yes, except on UBTI | **No**, but dues may be a business expense |
| Social and recreational club | Yes, on member income | **No** |
| Section 527 political organization | Yes, on exempt-function income | **No** |

:::tip[CPA Exam Takeaway]

The most tested distinction is **donor deductibility**. Only contributions to Section 501(c)(3) organizations (and a few others, such as governmental units and veterans' organizations) are charitable contributions. Payments to other exempt organizations may be deductible as business expenses if they are ordinary and necessary, but they are never charitable contributions.

:::

<MultipleChoice id="MCQ-REG-00858">

Sarah itemizes her deductions. Which of the following payments, each made to an organization that is exempt from federal income tax, is deductible as a charitable contribution?

- A gift to a social welfare organization
  > A social welfare organization may lobby without limit, and contributions to it are generally not deductible as charitable contributions.
- A gift to a political action committee
  > Contributions to political organizations are never deductible, as charitable contributions or otherwise.
- [o] A gift to a qualifying veterans' post
  > Gifts to qualifying veterans' organizations are one of the few exceptions to the rule that only Section 501(c)(3) organizations receive deductible contributions.
- Dues paid to a private country club
  > Social clubs are exempt on income from their members, but dues paid to them are personal expenses, not charitable contributions.

Exempt status and donor deductibility are separate questions. Contributions are deductible when made to Section 501(c)(3) organizations and to a few other recipients listed in tax law, such as governmental units and veterans' organizations. Payments to social welfare organizations, social clubs, and political organizations are not charitable contributions, and dues to a business league are at most a business expense.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00859">

Which of the following organizations most likely qualifies for exemption under Section 501(c)(3)?

- [o] A group that tests consumer products for public safety
  > Testing for public safety is one of the purposes listed in Section 501(c)(3), along with religious, charitable, scientific, literary, and educational purposes.
- A trade association that promotes its members' industry
  > A trade association serves its members' business interests. It is a business league rather than a charity, and gifts to it are not charitable contributions.
- A civic group whose main activity is lobbying on local issues
  > Lobbying may be only an insubstantial part of a Section 501(c)(3) organization's activities. A group whose main activity is lobbying can qualify as a social welfare organization instead.
- A country club that provides golf and dining to its members
  > A club that provides recreation for its own members is a social club, not a charity.

A Section 501(c)(3) organization must be organized and operated exclusively for a listed purpose: religious, charitable, scientific, testing for public safety, literary, educational, fostering amateur sports competition, or preventing cruelty to children or animals. Product safety testing is on the list. The other three organizations are exempt under other categories (business league, social welfare organization, and social club), and gifts to them are not charitable contributions.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00860">

Bruin Food Pantry, a Section 501(c)(3) public charity, normally has gross receipts of about \$30,000 a year, small enough to file the Form 990-N e-postcard. The Cub Family Foundation, a Section 501(c)(3) private foundation, also has gross receipts of about \$30,000 a year. Neither organization has unrelated business income. Which annual information returns must Bruin and Cub file, respectively?

- Form 990-N; Form 990-N
  > This applies the small-organization rule to the foundation. Every private foundation files Form 990-PF, whatever its size.
- [o] Form 990-N; Form 990-PF
  > A small public charity may file the e-postcard, but a private foundation files Form 990-PF regardless of its receipts.
- Form 990; Form 990-PF
  > This requires the full Form 990 of every public charity. Smaller public charities may file Form 990-EZ or, like Bruin, the Form 990-N e-postcard.
- Form 990-T; Form 990-PF
  > Form 990-T reports unrelated business taxable income, which Bruin does not have. It is not the annual information return.

Public charities file an annual information return whose form depends on their size: Form 990, Form 990-EZ, or, for the smallest, the Form 990-N e-postcard. Private foundations have no size exception, so every one files Form 990-PF. Bruin files the e-postcard, and Cub files Form 990-PF. Form 990-T is needed only by an organization with gross unrelated business income of \$1,000 or more, and neither has any.

```drawing
id: FIG-REG-01193
# Being small helps a charity, and not a foundation
text: Questions in order. Is it a private foundation? If yes: Cub: Form 990-PF, at any size. Is it a church? If yes: No return. Is it small enough for the e-postcard? If no: Form 990 or 990-EZ. At the end: Bruin: Form 990-N.
fork
- Is it a private foundation? | Yes > Cub: Form 990-PF, at any size
- Is it a church? | Yes > No return
- Is it small enough for the e-postcard? | No > Form 990 or 990-EZ
- (end) Bruin: Form 990-N
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00861">

Marcus founded the Bear Family Foundation, a private nonoperating foundation, and is its largest contributor. Which of the following transactions is an act of self-dealing?

- The foundation buys publicly traded stock through a broker
  > Buying stock on the market from unrelated sellers is an ordinary investment. No disqualified person is a party to it.
- The foundation grants \$50,000 to Ursa University, a public charity
  > Grants to public charities are how a nonoperating foundation carries out its purpose and meets its minimum distribution requirement.
- The foundation rents office space from an unrelated landlord
  > A lease with an unrelated party is not self-dealing. The rules reach transactions with disqualified persons, such as substantial contributors and their families.
- [o] The foundation buys land from Marcus's daughter at full value
  > Marcus's daughter is a disqualified person as a family member of a substantial contributor, so a sale between her and the foundation is self-dealing even at a fair price.

Self-dealing is a transaction between a private foundation and a disqualified person: a substantial contributor, a foundation manager, or a member of their families. Marcus is a substantial contributor, so his daughter is a disqualified person, and a sale of land between her and the foundation is prohibited whatever the price. The other transactions are with unrelated parties or a public charity, so the self-dealing rules do not reach them.

```drawing
id: FIG-REG-01194
# How the rule reaches Marcus's daughter
text: Insiders of the foundation: Marcus: Its largest contributor; His daughter: Her land sale is self-dealing; Its managers; Their families.
tree
- Insiders of the foundation
  - Marcus ;; Its largest contributor
    - His daughter ;; __Her land sale is self-dealing__
  - Its managers
    - Their families
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00862">

Polar University, a private university exempt under Section 501(c)(3), pays the following compensation for 2026 to its seven highest-paid employees. None of the pay is for medical services.

| Employee | Compensation |
|---|---:|
| President | \$1,500,000 |
| Football coach | 1,400,000 |
| Chief investment officer | 1,300,000 |
| Basketball coach | 1,200,000 |
| Provost | 1,200,000 |
| General counsel | 1,100,000 |
| Dean of the business school | 1,100,000 |

What is Polar's excise tax on excess executive compensation for 2026?

- \$336,000
  > This taxes only this year's five highest-paid employees, as the rule before 2026 did for anyone not covered in an earlier year: 21% × \$1,600,000. Starting in 2026, a covered employee includes any employee.
- [o] \$378,000
  > Pay above \$1,000,000 totals \$1,800,000 across all seven employees, and 21% of it is \$378,000.
- \$1,638,000
  > This treats \$1,000,000 as a single threshold for the whole group: 21% × (\$8,800,000 - \$1,000,000). The threshold applies to each employee's pay.
- \$1,848,000
  > This applies the 21% tax to all of the pay. The tax reaches only the part of each employee's pay above \$1,000,000.

Starting in 2026, every employee is a covered employee for the exempt-organization excess compensation excise tax, so the 21% tax applies to each employee's pay above \$1,000,000, not just to the five highest-paid and those covered in earlier years. The excess pay is \$500,000 + \$400,000 + \$300,000 + \$200,000 + \$200,000 + \$100,000 + \$100,000 = \$1,800,000, and 21% × \$1,800,000 = \$378,000. The university, not the employees, owes the tax.

```drawing
id: FIG-REG-01195
# From 2026, the sixth and seventh salaries count too
text: Columns. President: $500. Football coach: $400. Investment officer: $300. Basketball coach: $200. Provost: $200. General counsel: $100. Dean: $100. Pay above $1,000,000, in thousands. The total is $1,800,000.
columns h=360 $
- gray President | 500
- gray Football // coach | 400
- gray Investment // officer | 300
- gray Basketball // coach | 200
- gray Provost | 200
- green General // counsel | 100
- green Dean | 100
small Pay above $1,000,000, in thousands. The total is $1,800,000.
[phone]
table Employee | Over $1,000,000
- President | $500,000
- Football coach | 400,000
- Investment officer | 300,000
- Basketball coach | 200,000
- Provost | 200,000
- General counsel | __100,000__
- Dean | __100,000__
- (total) Taxed at 21% | $1,800,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00863">

Four organizations each earn \$5,000 of interest on a bank account during the current year. None of them carries on an unrelated business, and none except the political action committee spends money on political campaigns. Which of the following owes federal income tax on the interest?

- A Section 501(c)(3) public charity
  > Interest is investment income, not income from an unrelated trade or business, so a charity owes no tax on it.
- A social welfare organization
  > Interest is not unrelated business income, and because the organization spends nothing on campaigns, the campaign-spending tax on investment income does not apply either.
- A trade association or business league
  > A business league is taxed only on unrelated business income, and interest on its bank account is not unrelated business income.
- [o] A political action committee
  > A political organization is exempt only on its exempt function income, such as contributions and dues. Its investment income is taxed at the highest corporate rate.

Most exempt organizations are taxed only on unrelated business taxable income, and interest on a bank account is investment income rather than income from a trade or business, so the charity, the social welfare organization, and the business league owe nothing on it. A Section 527 political organization is different: only its exempt function income is exempt, so its interest is taxed at the highest corporate rate. The social welfare organization would be taxed on its investment income too, up to the amount of its political expenditures, if it spent money on campaigns.

</MultipleChoice>
