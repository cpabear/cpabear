---
uid: reg-limited-partnership
description: "Limited partnerships: general and limited partners, loss limits, and distributions. Free REG chapter with practice questions."
---

# Limited Partnership

A **limited partnership (LP)** has at least one **general partner**, who manages the business and is personally liable for its debts, and at least one **limited partner**, who invests capital and risks only that investment. For tax purposes an LP is simply a partnership, so the rules in [General Partnership](./general-partnership.md) apply. What the exam adds is the contrast between the two kinds of partners: their liability, their share of partnership debt, whether their losses are passive, and whether their income is subject to self-employment tax.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** One or more general partners and one or more limited partners.
- **Liability:** General partners have unlimited liability; limited partners generally risk only their investment.
- **Federal return:** **Form 1065**.
- **Tax character:** Pass-through taxation with Schedule K-1 reporting.

## Why LPs are used {/* #why-lps-are-used */}

Limited partnerships suit ventures in which passive investors want liability protection without day-to-day management authority. They are common in real estate, investment funds, and private equity and venture capital.

## Tax rules the exam emphasizes {/* #tax-rules-the-exam-emphasizes */}

### Formation {/* #formation */}

As with any partnership, contributing cash or property is generally tax free, and contributed property keeps its adjusted basis in the partnership's hands.

### Basis and liabilities {/* #basis-and-liabilities */}

Every partner's outside basis includes a share of partnership liabilities, but the two kinds of debt are shared differently. **Recourse** debt is allocated to the partners who bear the economic risk of loss, which usually means the general partners, because limited partners are not personally liable. **Nonrecourse** debt, which no partner is personally liable for, is generally shared by all partners, including limited partners, in proportion to their profit shares.

Suppose that Walter, a general partner, and Rachel, a limited partner, buy an old fire station and rent it out as artists' studios. Walter puts in \$40,000 for a 40% interest, and Rachel puts in \$60,000 for a 60% interest. Their partnership owes \$50,000 on a recourse loan for the roof and \$300,000 on a nonrecourse mortgage. The roof loan is all Walter's, because only he would have to repay it. They share the mortgage 40% and 60%. Walter's outside basis is \$40,000 + \$50,000 + \$120,000 = \$210,000, and Rachel's is \$60,000 + \$180,000 = \$240,000.

```drawing
# Only one of the two loans is shared
text: Two loans on the left and two partners on the right. The $50,000 recourse roof loan goes only to Walter, the general partner. The $300,000 nonrecourse mortgage goes to both: 40%, or $120,000, to Walter, and 60%, or $180,000, to Rachel, the limited partner.
slide: reg/12.5/loans/3
svg w=1800 h=700
<g><picture name="builder" x="180" y="225" width="250" height="215" /><text x="180" y="277" text-anchor="middle" font-weight="500">Roof loan: $50,000</text><text class="ax" x="180" y="323" text-anchor="middle">Recourse</text></g>
<g><picture name="bank" x="180" y="590" width="250" height="195" /><text x="180" y="642" text-anchor="middle" font-weight="500">Mortgage: $300,000</text><text class="ax" x="180" y="688" text-anchor="middle">Nonrecourse</text></g>
<road y="110" from="380" to="980" />
<road curve="380 470 620 470 640 190 980 190" class="green" />
<road y="520" from="380" to="980" class="green" />
<g><picture name="walter" x="1110" y="255" width="220" height="240" /><text x="1250" y="104" font-weight="500">Walter, general partner</text></g><text class="ax" x="1250" y="154">All of the roof loan: $50,000</text><text class="ax" x="1250" y="204">40% of the mortgage: $120,000</text>
<g><picture name="rachel" x="1110" y="640" width="220" height="240" /><text x="1250" y="514" font-weight="500">Rachel, limited partner</text></g><text class="ax" x="1250" y="564">60% of the mortgage: $180,000</text>
[phone]
svg h=820 w=820
<g><picture name="builder" x="150" y="190" width="220" height="185" /><text x="0" y="244" font-weight="500">Roof loan</text><text x="0" y="290">$50,000</text><text class="ax" x="0" y="336">Recourse</text></g>
<road y="110" from="300" to="450" />
<g><picture name="walter" x="540" y="200" width="150" height="180" /><text x="640" y="104" font-weight="500">Walter</text><text x="640" y="154">$50,000</text></g>
<g><picture name="bank" x="150" y="650" width="220" height="175" /><text x="0" y="714" font-weight="500">Mortgage</text><text x="0" y="760">$300,000</text><text class="ax" x="0" y="806">Nonrecourse</text></g>
<road curve="300 560 380 560 370 490 450 490" class="green" />
<road curve="300 600 390 600 380 690 450 690" class="green" />
<g><picture name="walter" x="540" y="580" width="150" height="180" /><text x="640" y="484" font-weight="500">Walter</text><text x="640" y="534">$120,000</text></g>
<g><picture name="rachel" x="540" y="800" width="150" height="180" /><text x="640" y="704" font-weight="500">Rachel</text><text x="640" y="754">$180,000</text></g>
```

<MultipleChoice id="MCQ-REG-00719">

Kodiak Partners LP has one general partner, Bear Co., with a 10% interest in profits and losses, and one limited partner, Pat, with a 90% interest. Kodiak owes \$100,000 on a recourse bank loan, which Pat has not guaranteed, and \$200,000 on a nonrecourse mortgage on its building. Kodiak shares nonrecourse liabilities in proportion to profit shares. What amount, if any, of Kodiak's liabilities is included in Pat's outside basis?

- \$0
  > Limited partners do not share recourse debt they have no risk on, but they do share nonrecourse debt. Pat's 90% share of the mortgage is part of Pat's basis.
- \$90,000
  > This takes 90% of the recourse loan and none of the mortgage, the reverse of the rules. Pat bears no risk on the recourse loan, while the nonrecourse mortgage is shared by profit shares.
- [o] \$180,000
  > Pat's share of the nonrecourse mortgage is 90% × \$200,000. The recourse loan goes entirely to Bear Co., the general partner, which bears the economic risk of loss.
- \$270,000
  > This takes 90% of both liabilities. Recourse debt is allocated to the partners who bear the economic risk of loss, and Pat, as a limited partner who did not guarantee the loan, bears none.

Recourse liabilities are allocated to the partners who would bear the loss if the partnership could not pay, which here is Bear Co., the general partner. Nonrecourse liabilities are shared by all partners in proportion to profit shares, because no partner bears the risk, so Pat's share is 90% × \$200,000 = \$180,000. That share adds to Pat's outside basis and can let Pat deduct losses beyond Pat's cash investment, subject to the at-risk and passive activity limits.

</MultipleChoice>

#### Amount at risk {/* #amount-at-risk */}

A share of nonrecourse debt adds to a limited partner's basis, but it does not always let the partner deduct more loss. After the basis limit, a loss must clear the at-risk limit (§465), and the amount at risk counts only what the partner could actually lose: cash and the adjusted basis of property contributed, plus the partner's share of income, less losses and distributions, plus any debt for which the partner is personally liable. Ordinary nonrecourse debt is not at risk.

The exception matters for limited partnerships, because so many of them hold real estate. **Qualified nonrecourse financing** counts as at risk: nonrecourse debt borrowed for the activity of holding real property, from a commercial lender or a government, secured by that real property, and not convertible into an equity interest. A loan from the seller of the property does not qualify. So a limited partner's share of a bank mortgage on the partnership's building is usually at risk, while a share of a nonrecourse equipment loan or of seller financing is not.

> **Example:** Pat contributed \$50,000 of cash to Kodiak Partners LP and has a \$180,000 share of its nonrecourse mortgage, so Pat's basis is \$230,000. If the mortgage is a bank loan secured by Kodiak's building, it is qualified nonrecourse financing, and Pat's amount at risk is also \$230,000. If it were a note to the seller of the building, Pat would have only \$50,000 at risk, and losses beyond that would be suspended until Pat's amount at risk grew.

```drawing
# The same basis, and two amounts at risk
text: Two bars of Pat's $230,000 basis. With a bank's mortgage, the $50,000 of cash and the $180,000 share of the loan are both at risk. With a note to the seller, only the $50,000 of cash is at risk.
slide: reg/12.5/risk/4
stack max=230000 The mortgage is from a bank
- green 50000 $50,000 ;; Cash
- green 180000 $180,000 ;; Share of the loan, at risk
stack max=230000 The note is to the seller
- green 50000 $50,000 ;; Cash
- (hatch) 180000 $180,000 ;; Share of the loan, not at risk
```

<MultipleChoice id="MCQ-REG-00720">

Dana is a limited partner in Sun Bear Partners LP, which owns and rents out an apartment building. Dana contributed \$40,000 of cash for a 25% interest, and Sun Bear has had no income or loss yet. Its liabilities are as follows:

| Liability | Amount |
|---|---:|
| Nonrecourse mortgage from a commercial bank, secured by the building | \$300,000 |
| Nonrecourse note to the former owner who sold Sun Bear the building | 100,000 |
| Recourse loan for which only the general partner is liable | 60,000 |

Dana's share of each nonrecourse liability is 25%. What is Dana's amount at risk in Sun Bear?

- [o] \$115,000
  > Her \$40,000 of cash plus her 25% share of the bank mortgage, \$75,000, which is qualified nonrecourse financing. The seller's note and the recourse loan add nothing.
- \$130,000
  > This adds 25% of the recourse loan. Only the general partner is liable for it, so it is allocated entirely to the general partner and is not part of Dana's basis or amount at risk.
- \$140,000
  > This is Dana's basis, which includes her \$25,000 share of the note to the seller. Nonrecourse financing from the seller of the property is not qualified, so it is not at risk.
- \$340,000
  > This adds the whole bank mortgage. Dana is at risk only for her 25% share of it, \$75,000.

Dana's amount at risk starts with her \$40,000 of cash. The bank mortgage is qualified nonrecourse financing, borrowed from a commercial lender for the activity of holding real property and secured by that property, so her 25% share, \$75,000, is at risk. The note to the seller is nonrecourse debt owed to the person who sold the property, which does not qualify, so her \$25,000 share of it adds to basis but not to the amount at risk. The recourse loan belongs to the general partner. Dana's amount at risk is \$40,000 + \$75,000 = \$115,000, while her basis is \$140,000.

</MultipleChoice>

### Passive activity treatment {/* #passive-activity-treatment */}

A limited partner's share of losses is generally **passive**, because a limited partner can show material participation under only three of the seven tests (more than 500 hours, material participation in 5 of the prior 10 years, or a personal service activity in which the partner materially participated in 3 prior years). Passive losses can offset only passive income until the partner disposes of the interest.

> **Example:** Kodiak Partners LP allocates a \$20,000 ordinary loss to Pat, a limited partner who does not work in the business. Pat has enough basis and amount at risk to absorb it, but the loss is passive. If Pat has no passive income, the \$20,000 is suspended and carries forward.

Suppose that Kodiak then breaks even. The next year, Pat has \$6,000 of passive income from another partnership, so \$6,000 of the loss comes off, and \$14,000 keeps waiting. The year after that, Pat sells the whole interest in Kodiak to an unrelated buyer in a taxable sale. The last \$14,000 is then deductible in full, even against wages.

```drawing
# Pat's loss waits until it can be used
text: Three columns for the part of Pat's loss that is still suspended at the end of each year. In the year of the loss, $20,000. In the next year, after $6,000 of passive income, $14,000. In the year when Pat sells the interest, $0.
slide: reg/12.5/later
columns h=340 $
- (legend) gray Pat's suspended loss at the end of the year
- Year of the loss | 20000
- After $6,000 of // passive income | 14000
- Year of the sale | 0
```

<Logos of="enterprise-products" />

Enterprise Products, a pipeline partnership whose units trade on the New York Stock Exchange, tells its owners the same in a [2026 registration statement](https://www.sec.gov/Archives/edgar/data/0001061219/000119312526361233/d150739ds3.htm). Losses that they could not use "may be deducted in full" once they sell their entire investment to somebody unrelated in a taxable sale. Until then, the rule for a partnership that trades on an exchange is stricter: its passive losses can offset only later income from that same partnership, and not passive income from anywhere else.

<MultipleChoice id="MCQ-REG-00721">

Kodiak Partners LP is not a personal service activity. Riley, one of its limited partners, took no part in its business before 2026. Which of the following, if true, would show that Riley materially participated in the business in 2026, so that Riley's share of Kodiak's loss is not passive?

- Riley worked 150 hours, more than any other individual.
  > Participating more than 100 hours and at least as much as anyone else is a material participation test, but not one a limited partner can use.
- [o] Riley worked 520 hours in the business during the year.
  > Working more than 500 hours is one of the three tests available to a limited partner, so Riley would materially participate.
- Riley worked 400 hours on a regular, continuous, and substantial basis.
  > The facts-and-circumstances test is not available to a limited partner. Only the 500-hour, 5-of-10-years, and personal service tests are.
- Riley worked 90 hours, which was substantially all the work done.
  > Doing substantially all the participation in an activity is a material participation test, but a limited partner cannot use it.

A limited partner can establish material participation under only three of the seven tests: more than 500 hours in the year, material participation in any 5 of the prior 10 years, or material participation in a personal service activity in any 3 prior years. Kodiak is not a personal service activity, and Riley has no history with the business, so only the 500-hour test is open. With 520 hours, Riley materially participates and may deduct the loss against nonpassive income. The other three facts would meet tests that a limited partner cannot use, so the loss would stay passive.

</MultipleChoice>

#### Portfolio income is not passive income {/* #portfolio-income-is-not-passive-income */}

A limited partner's K-1 often shows more than an ordinary loss. Interest, dividends, and royalties that the partnership earns on its investments, and gains on selling investment property, are **portfolio income** (§469(e)(1)). Portfolio income is not passive income, even when it comes from a partnership in which the partner is a passive investor. It is taxed in full, and it cannot absorb passive losses, whether from the same partnership or any other. That is one reason the partnership reports it as a separately stated item rather than netting it into ordinary business income.

> **Example:** Kodiak Partners LP allocates Pat a \$20,000 ordinary loss and \$6,000 of interest income from the bonds it holds. Pat has no other passive income. Pat reports the \$6,000 of interest as income and may deduct none of the loss, so the whole \$20,000 is suspended. Netting the two would have let Pat deduct \$6,000 of passive loss against portfolio income.

```drawing
# What can absorb a passive loss?
text: Three kinds of income. Wages cannot absorb a passive loss, and interest and dividends cannot. A share of income from a business that the partner does not work in can.
slide: reg/9.8/passive/2
cards h=220
- ![pay-stubs] Wages ;; No
- ![shares] Interest and dividends ;; No
- ![bakery] A business that the // partner does not work in ;; __Yes__
```

<MultipleChoice id="MCQ-REG-00722">

Pat is a limited partner in Kodiak Partners LP and does not work in its business. Pat's 2026 Schedule K-1 shows a \$15,000 share of ordinary business loss, a \$4,000 share of interest income, and a \$3,000 share of qualified dividends. Pat also has \$5,000 of net income from a rental house, which is passive income, and \$110,000 of wages. Pat has enough basis and amount at risk in Kodiak. What amount of Pat's share of the Kodiak loss is suspended under the passive activity rules for 2026?

- \$0
  > This deducts the whole loss against Pat's wages. Pat does not materially participate in Kodiak, so the loss is passive and offsets only passive income.
- \$3,000
  > This treats the interest and dividends as passive income. They are portfolio income, which cannot absorb passive losses even when it comes from the same partnership.
- [o] \$10,000
  > The \$5,000 of rental income is passive and absorbs \$5,000 of the loss. The other \$10,000 is suspended; the interest, dividends, and wages cannot absorb it.
- \$15,000
  > This lets the Kodiak loss offset only income from Kodiak. A passive loss offsets passive income from any passive activity, including the rental house.

Pat does not materially participate in Kodiak, so the \$15,000 loss is passive. Passive losses offset passive income from any passive activity, and the \$5,000 of net rental income qualifies, so \$5,000 of the loss is deductible. The \$7,000 of interest and dividends is portfolio income, not passive income, even though it comes from Kodiak, and the wages are nonpassive. The remaining \$10,000 of loss is suspended and carries forward.

</MultipleChoice>

#### Rental real estate and the \$25,000 allowance {/* #rental-real-estate-and-the-25000-allowance */}

Rental activities are generally passive however much the owner works in them, but the Code softens that rule for small landlords. An individual who owns at least 10% of a rental real estate activity and **actively participates** in it, for example by approving tenants and setting rents, may deduct up to \$25,000 of rental losses a year against nonpassive income such as wages. The allowance phases out as modified AGI rises from \$100,000 to \$150,000. These amounts are fixed by statute.

A limited partner cannot use the allowance. The Code treats no interest as a limited partner as one in which the partner actively participates (§469(i)(6)(C)), whatever the partner's income or involvement, so a limited partner's share of a rental real estate loss offsets only passive income. A general partner who owns at least 10% and takes part in management decisions can qualify.

```drawing
# Can a partner use the $25,000 allowance?
text: Three questions, in order, about a partner's share of a rental real estate loss. Is it a general partner's interest? Does the partner own at least 10% and help make the decisions? Is modified AGI under $150,000? A no to any of them means no allowance. With three yes answers, up to $25,000 is deductible against nonpassive income.
slide: reg/12.5/allow/2
fork
- Is it a general partner's interest? | No > No allowance
- Does the partner own at least 10%, // and help make the decisions? | No > No allowance
- Is modified AGI under $150,000? | No > No allowance
- (end) Up to $25,000
small It shrinks as modified AGI goes over $100,000
```

> **Example:** Sun Bear Partners LP owns an apartment building and allocates a \$12,000 rental loss to Dana, a limited partner whose modified AGI is \$80,000 and who has no passive income. Had Dana owned a 20% interest in the building directly and approved its tenants, she could have deducted all \$12,000 against her wages. As a limited partner, she deducts nothing, and the loss is suspended.

<MultipleChoice id="MCQ-REG-00723">

Sun Bear Partners LP owns and rents out an apartment building. Dana, a limited partner with a 25% interest, reviews the applications of prospective tenants each month, and her share of Sun Bear's 2026 rental loss is \$9,000. Her modified AGI is \$85,000, all from wages, she has no passive income, and she has enough basis and amount at risk. Which of the following describes Dana's \$9,000 share of the loss for 2026?

- It is deductible against her wages under the \$25,000 rental allowance.
  > The allowance requires active participation, and the Code treats no interest as a limited partner as one in which the partner actively participates, so Dana cannot use it, whatever her income.
- It is deductible against her wages, because she materially participates.
  > Reviewing applications each month falls far short of the 500-hour test, and a rental activity is generally passive however much the owner works in it.
- It is never deductible, because rental losses are always passive losses.
  > Passive losses are not lost. A suspended loss offsets passive income in later years and is freed when Dana disposes of her entire interest in a taxable sale.
- [o] It is suspended until she has passive income or sells the interest.
  > As a limited partner, Dana cannot use the \$25,000 allowance, so the loss offsets only passive income. She has none this year, so the loss carries forward.

Rental real estate losses are passive. An individual who owns at least 10% and actively participates may deduct up to \$25,000 of them against nonpassive income, but §469(i)(6)(C) treats no interest as a limited partner as one in which the partner actively participates. Dana's 25% interest, her work reviewing applications, and her modified AGI below \$100,000 therefore do not help. With no passive income, the \$9,000 is suspended and carries forward until she has passive income or disposes of her entire interest in a fully taxable sale to an unrelated party.

</MultipleChoice>

### Self-employment tax {/* #self-employment-tax */}

A limited partner's distributive share of ordinary business income is generally **not** self-employment income (§1402(a)(13)). Guaranteed payments to a limited partner for services actually performed **are** self-employment income. A general partner's distributive share is self-employment income.

The exception is for a partner who is a limited partner in substance, not just in name. The Tax Court and the Fifth Circuit have both held that a partner with state-law limited liability who plays a significant role in running the business is not a "limited partner" for this purpose, so that partner's distributive share can be self-employment income. On the exam, treat a limited partner as a passive investor unless the facts say otherwise.

<MultipleChoice id="MCQ-REG-00724">

Pat is a limited partner in Kodiak Partners LP and takes no part in managing it. Pat's 2026 Schedule K-1 shows a \$30,000 share of ordinary business income, a \$10,000 guaranteed payment for consulting services Pat actually performed for the partnership, and a \$4,000 share of long-term capital gain. What amount, if any, of Pat's income from Kodiak Partners is self-employment income?

- \$0
  > A limited partner's distributive share is excluded from self-employment income, but guaranteed payments for services actually performed are not. The \$10,000 is self-employment income.
- [o] \$10,000
  > Only the guaranteed payment for services counts. Pat's distributive share of ordinary income is excluded because Pat is a limited partner, and capital gains are never self-employment income.
- \$40,000
  > This treats Pat like a general partner, whose distributive share of ordinary business income is self-employment income. Section 1402(a)(13) excludes a limited partner's distributive share.
- \$44,000
  > This also counts the capital gain. Capital gains are excluded from self-employment income for every partner, general or limited.

Under §1402(a)(13), a limited partner's distributive share of partnership income is not self-employment income, but guaranteed payments for services actually rendered are. Pat's self-employment income is the \$10,000 guaranteed payment. The \$30,000 share of ordinary income is excluded because Pat is a limited partner in substance as well as in name, and the \$4,000 capital gain is excluded for any partner.

</MultipleChoice>

## Distributions {/* #distributions */}

Current and liquidating distributions follow the general partnership rules: no gain unless cash (including a deemed distribution from a drop in the partner's share of liabilities) exceeds outside basis, and basis shifts from the partnership interest to the property distributed.

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | Limited Partnership |
| --- | --- |
| Tax regime | Pass-through taxation |
| Liability protection | Strong for limited partners; none for general partners |
| Investor appeal | Useful for passive investors |
| Management | Controlled by the general partners |
| Complexity | More formal than a general partnership |

## REG quick hits {/* #reg-quick-hits */}

- An LP uses the ordinary partnership tax rules.
- General partners usually absorb recourse debt; nonrecourse debt is shared by all partners.
- A limited partner's losses are generally passive.
- A limited partner's distributive share is generally not subject to SE tax; guaranteed payments for services are.

## Bottom line {/* #bottom-line */}

A limited partnership splits ownership into managers and passive capital. On the exam, focus on liability, how partnership debt adds to each partner's basis, the passive loss limits, and the self-employment tax distinction.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00725">

Jordan contributes land with an adjusted basis of \$30,000 and a fair market value of \$70,000 to Sun Bear Partners LP for a 20% interest as a limited partner. The land is not subject to any debt. Sun Bear owes \$100,000 on a nonrecourse mortgage on its building and \$50,000 on a recourse bank loan for which only its general partner is liable, and it shares nonrecourse liabilities in proportion to profit shares. What is Jordan's outside basis immediately after the contribution?

- \$30,000
  > This leaves out partnership liabilities. Every partner's outside basis includes a share of them, and a limited partner shares the nonrecourse mortgage.
- \$40,000
  > This takes 20% of the recourse loan and none of the mortgage, the reverse of the rules. Jordan bears no risk on the recourse loan, while the nonrecourse mortgage is shared by profit shares.
- [o] \$50,000
  > The land's \$30,000 adjusted basis plus Jordan's 20% share of the nonrecourse mortgage, \$20,000. The recourse loan goes entirely to the general partner.
- \$60,000
  > This takes 20% of both liabilities. Recourse debt is allocated to the partners who bear the economic risk of loss, and Jordan, as a limited partner, bears none.

The contribution is tax free, and Jordan's basis starts with the land's \$30,000 adjusted basis, not its \$70,000 fair market value; Sun Bear's basis in the land is also \$30,000. Jordan then adds his share of partnership liabilities. The recourse loan is allocated entirely to the general partner, who bears the economic risk of loss, and the nonrecourse mortgage is shared by profit shares, so Jordan's share is 20% × \$100,000 = \$20,000. His outside basis is \$30,000 + \$20,000 = \$50,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00726">

Lee was the general partner of Sun Bear Partners LP from 2016 through 2023 and worked full time in its business, which is not a personal service activity. On January 1, 2024, Lee became a limited partner instead, and since then he has worked about 120 hours a year in the business, less than another individual. Which of the following describes Lee's 2026 share of Sun Bear's ordinary loss?

- It is passive, because a limited partner's losses are always passive.
  > A limited partner can show material participation under three tests, one of which is material participation in any 5 of the 10 preceding years. Lee meets that one.
- It is passive, because Lee worked fewer than 500 hours in 2026.
  > The 500-hour test is only one of the three tests open to a limited partner. Lee materially participated in 8 of the 10 years before 2026.
- It is not passive, because Lee worked more than 100 hours in 2026.
  > Working more than 100 hours is a test only when no one works more, and a limited partner cannot use that test in any case.
- [o] It is not passive, because of Lee's participation in earlier years.
  > Lee materially participated in Sun Bear's business in 2016 through 2023, at least 5 of the 10 years before 2026, a test a limited partner can use.

A limited partner materially participates only by working more than 500 hours in the year, by having materially participated in any 5 of the 10 preceding years, or, for a personal service activity, by having materially participated in any 3 prior years. The 10 years before 2026 are 2016 through 2025, and Lee worked full time in the business, and so materially participated, in 2016 through 2023, eight of them. He therefore materially participates in 2026 even though he is now a limited partner working 120 hours, and his share of the loss is not passive.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00727">

Pat is a limited partner in Kodiak Partners LP and does no work for it. Pat's 2026 Schedule K-1 from Kodiak shows a \$25,000 share of ordinary business income and a \$7,000 share of interest income. Pat is also a limited partner in Sun Bear Partners LP, does no work for it, and is allocated a \$40,000 ordinary loss from it. Pat has no other passive activities, \$95,000 of wages, and enough basis and amount at risk in both partnerships. What are Pat's 2026 self-employment income from Kodiak and the amount of the Sun Bear loss Pat may deduct, respectively?

- [o] \$0; \$25,000
  > A limited partner's distributive share is not self-employment income, and Pat's \$25,000 share of Kodiak's income is passive income that absorbs \$25,000 of the passive Sun Bear loss.
- \$0; \$32,000
  > This treats the interest as passive income. Interest earned on the partnership's investments is portfolio income, which cannot absorb passive losses.
- \$0; \$40,000
  > This deducts the whole passive loss against Pat's wages. A passive loss offsets only passive income; the other \$15,000 is suspended.
- \$25,000; \$25,000
  > This treats Pat's distributive share as self-employment income, the rule for a general partner. A limited partner's distributive share is excluded.

Pat does not materially participate in either partnership, so both are passive activities. Kodiak's \$25,000 of ordinary business income is passive income and absorbs \$25,000 of the Sun Bear loss; the other \$15,000 is suspended. The \$7,000 of interest is portfolio income, taxed in full but unable to absorb passive losses, and the wages are nonpassive. As a limited partner, Pat's distributive share is not self-employment income under §1402(a)(13), and interest never is, so Pat has no self-employment income from Kodiak.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00728">

Morgan is a limited partner in Polar Partners LP. At January 1, 2026, his outside basis is \$28,000, reflecting losses he deducted in earlier years and his \$50,000 share of Polar's nonrecourse mortgage. During 2026, Polar pays down the mortgage, and Morgan's share of it falls to \$20,000. His 2026 Schedule K-1 shows a \$5,000 share of ordinary business income and a \$10,000 cash distribution. Polar has no other liabilities. What gain, if any, does Morgan recognize for 2026?

- \$0
  > This ignores the paydown. The \$30,000 decrease in Morgan's share of the mortgage is a deemed cash distribution, added to the \$10,000 he actually received.
- [o] \$7,000
  > Basis of \$28,000 plus \$5,000 of income is \$33,000, and actual and deemed cash distributions of \$10,000 + \$30,000 = \$40,000 exceed it by \$7,000.
- \$12,000
  > This applies the distributions before increasing basis for Morgan's share of the year's income. Income items increase basis first.
- \$30,000
  > This treats the whole decrease in Morgan's share of the mortgage as gain. It is a deemed cash distribution, which is gain only to the extent it exceeds his basis.

Morgan's basis is first increased by his \$5,000 share of ordinary business income, to \$33,000. His share of the nonrecourse mortgage falls from \$50,000 to \$20,000, and that \$30,000 decrease is treated as a cash distribution, so his distributions total \$10,000 + \$30,000 = \$40,000. Cash distributed in excess of basis is gain, so Morgan recognizes \$7,000, treated as gain from the sale of his partnership interest, and his basis falls to zero.

</MultipleChoice>
