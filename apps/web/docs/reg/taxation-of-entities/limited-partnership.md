---
uid: reg-limited-partnership
description: "Limited partnerships: general and limited partners, loss limits, and distributions. Free REG chapter with practice questions."
---

# Limited Partnership

<Picture name="signing" />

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

Formation, Form 1065 reporting, separately stated items, BASE outside-basis adjustments, and the excess business loss limit follow the same rules as in [General Partnership](./general-partnership.md#formation-and-basis-rules): contributing cash or property is generally tax free, and contributed property keeps its adjusted basis in the partnership's hands. This chapter focuses on the rules where a limited partner is treated differently from a general partner.

### Basis and liabilities {/* #basis-and-liabilities */}

Every partner's outside basis includes a share of partnership liabilities, but the two kinds of debt are shared differently. **Recourse** debt is allocated to the partners who bear the economic risk of loss, which usually means the general partners, because limited partners are not personally liable. **Nonrecourse** debt, which no partner is personally liable for, is generally shared by all partners, including limited partners, in proportion to their profit shares.

<Picture name="firehouse" />

Suppose that Walter, a general partner, and Rachel, a limited partner, buy an old fire station and rent it out as artists' studios. Walter puts in \$40,000 for a 40% interest, and Rachel puts in \$60,000 for a 60% interest. Their partnership owes \$50,000 on a recourse loan for the roof and \$300,000 on a nonrecourse mortgage. The roof loan is all Walter's, because only he would have to repay it. They share the mortgage 40% and 60%. Walter's outside basis is \$40,000 + \$50,000 + \$120,000 = \$210,000, and Rachel's is \$60,000 + \$180,000 = \$240,000.

```drawing
id: FIG-REG-00228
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

```drawing
id: FIG-REG-01016
# Pat shares only the loan that no one answers for
text: Bars to compare. Recourse loan: $100,000: $100,000 (Bear, the general partner). Nonrecourse mortgage: $200,000: $20,000 (Bear) and $180,000 (Pat, with 90% of the profits).
stack max=200000 Recourse loan: $100,000
- gray 100000 $100,000 ;; Bear, the general partner
stack max=200000 Nonrecourse mortgage: $200,000
- gray 20000 $20,000 ;; Bear
- green 180000 $180,000 ;; Pat, with 90% of the profits
```

</MultipleChoice>

#### Amount at risk {/* #amount-at-risk */}

A share of nonrecourse debt adds to a limited partner's basis, but it does not always let the partner deduct more loss. After the basis limit, a loss must clear the at-risk limit, and the amount at risk counts only what the partner could actually lose: cash and the adjusted basis of property contributed, plus the partner's share of income, less losses and distributions, plus any debt for which the partner is personally liable. Ordinary nonrecourse debt is not at risk.

<Picture name="seller-loan" />

The exception matters for limited partnerships, because so many of them hold real estate. **Qualified nonrecourse financing** counts as at risk: nonrecourse debt borrowed for the activity of holding real property, from a commercial lender or a government, secured by that real property, and not convertible into an equity interest. A loan from the seller of the property does not qualify. So a limited partner's share of a bank mortgage on the partnership's building is usually at risk, while a share of a nonrecourse equipment loan or of seller financing is not.

> **Example:** Pat contributed \$50,000 of cash to Kodiak Partners LP and has a \$180,000 share of its nonrecourse mortgage, so Pat's basis is \$230,000. If the mortgage is a bank loan secured by Kodiak's building, it is qualified nonrecourse financing, and Pat's amount at risk is also \$230,000. If it were a note to the seller of the building, Pat would have only \$50,000 at risk, and losses beyond that would be suspended until Pat's amount at risk grew.

```drawing
id: FIG-REG-00229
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

```drawing
id: FIG-REG-01017
# The seller's note is basis, but it is not at risk
text: A table. Cash, In basis: $40,000; At risk: $40,000. 25% of the bank's mortgage, In basis: 75,000; At risk: 75,000. 25% of the seller's note, In basis: 25,000; At risk: 0. Recourse loan, In basis: 0; At risk: 0. Total, In basis: $140,000; At risk: $115,000.
table Dana's | In basis | At risk
- Cash | $40,000 | $40,000
- 25% of the bank's mortgage | 75,000 | 75,000
- 25% of the seller's note | 25,000 | __0__
- Recourse loan | 0 | 0
- (total) Total | $140,000 | $115,000
```

</MultipleChoice>

#### When a partner's share of the debt changes {/* #when-a-partners-share-of-the-debt-changes */}

A partner's share of the debt is not settled when the loan is made. It is worked out again whenever something changes, and each change moves basis the way cash would. An increase in a partner's share is treated as money that the partner contributed, and a decrease as money that the partnership distributed, even though no money moves. So the question after every event is the same: who would have to pay each loan now?

| What happens | Whose basis moves |
|---|---|
| The partnership borrows | Up for the partners who share the new loan |
| A partner guarantees a nonrecourse loan | Up for that partner, down for the others |
| The partnership repays a loan | Down for the partners who had it |
| A partner contributes property with a loan on it | The partner's own debt leaves and a share of it comes back, and only the net change counts |
| A new partner joins | Up for the new partner and down for the others, on the loans that they all share |

<Picture name="balloons" />

Suppose that Floyd and Selma start Moon Bear Partners LP, a hot-air balloon business that breaks even every year. Floyd, the general partner, puts in \$20,000 of cash for 25% of profits and losses. Selma, a limited partner, puts in \$60,000 for 75%.

- **Two new loans (2026).** The partnership borrows \$40,000 on a recourse loan for balloons, which is all Floyd's, and \$80,000 on a nonrecourse mortgage for a field, which they share \$20,000 and \$60,000. Floyd's basis is \$20,000 + \$40,000 + \$20,000 = **\$80,000**, and Selma's is \$60,000 + \$60,000 = **\$120,000**.
- **A guarantee (2027).** Selma guarantees the mortgage, so all of it becomes hers. Floyd's share falls by \$20,000 and hers rises by \$20,000. His basis is **\$60,000**, and hers is **\$140,000**.
- **A repayment (2027).** The partnership pays off the \$40,000 balloon loan. It was all Floyd's, so only his basis falls, to **\$20,000**.
- **Property with a loan on it (2028).** Floyd contributes a barn worth \$120,000, with a basis of \$110,000 and a \$100,000 nonrecourse loan. The loan stops being his own, and 25% of it comes back as his share of the partnership's debt. The net decrease of \$75,000 counts as cash paid to him. His basis is \$20,000 + \$110,000 - \$75,000 = **\$55,000**.
- **Cash from the other partner (2028).** To keep her 75%, Selma contributes \$60,000 of cash, and her share of the barn's loan is \$75,000. Her basis is \$140,000 + \$60,000 + \$75,000 = **\$275,000**.

<Picture name="balloon-barn" />

Floyd has no gain on the barn, because the \$75,000 is less than the \$130,000 of basis that he has with the barn in it. Comparing the whole \$100,000 loan with his basis, before his share comes back, is the common mistake: when one transaction both raises and lowers a partner's share, only the net change is a contribution or a distribution.

Profit shares are the last of three steps for nonrecourse debt in the regulations. The first two give a partner a share of the gain that would arise if the property were given up for the loan alone, so they matter only when a property's basis is less than the loan on it. Neither of Moon Bear's properties is in that position, and an exam question that gives only profit shares wants you to use them.

<MultipleChoice id="MCQ-REG-01438">

Grizzly Partners LP has two partners: Lee, its general partner, with a 30% interest in profits, and Dana, a limited partner, with 70%. In 2026, it pays off a \$200,000 recourse bank loan, for which only Lee was liable, with a new \$200,000 nonrecourse mortgage, which it shares in proportion to profit shares. By what amounts does the refinancing decrease Lee's outside basis and increase Dana's, respectively?

- \$0; \$0
  > This looks only at the partnership's total debt, which is still \$200,000. Basis depends on each partner's share, and the shares change when a nonrecourse loan replaces a recourse one.
- \$140,000; \$0
  > Lee's net decrease is right, but this gives Dana no share of the new mortgage. Limited partners share nonrecourse debt in proportion to profits.
- [o] \$140,000; \$140,000
  > Lee loses the \$200,000 recourse loan and takes on 30% of the mortgage, \$60,000. Dana had no share of the old loan and has 70% of the new one.
- \$200,000; \$140,000
  > This counts the recourse loan that leaves Lee's share but not the \$60,000 of the new mortgage that comes in. When one transaction does both, only the net change counts.

The recourse loan was all Lee's, because only he would have had to repay it. No partner is liable for the mortgage, so the partners share it by profits: \$60,000 to Lee and \$140,000 to Dana. Lee's share falls from \$200,000 to \$60,000, and the net decrease of \$140,000 is treated as cash distributed to him. Dana's share rises from zero to \$140,000, which is treated as cash that she contributed. The two changes offset, because the partnership owes the same amount as before.

```drawing
id: FIG-REG-01018
# The new loan spreads Lee's debt to Dana
text: Bars to compare. Before: the recourse loan, $200,000: $200,000 (Lee, who had to pay it). After: the nonrecourse mortgage, $200,000: $60,000 (Lee, 30%) and $140,000 (Dana, 70%).
stack max=200000 Before: the recourse loan, $200,000
- gray 200000 $200,000 ;; Lee, who had to pay it
stack max=200000 After: the nonrecourse mortgage, $200,000
- gray 60000 $60,000 ;; Lee, 30%
- green 140000 $140,000 ;; Dana, 70%
```

</MultipleChoice>

#### When a partner guarantees a loan {/* #when-a-partner-guarantees-a-loan */}

A loan is recourse to a partner to the extent that the partner bears the economic risk of loss, whatever the bank calls it. So a partner who guarantees a nonrecourse loan turns the guaranteed part into recourse debt, and that part moves to the guarantor. The other partners lose their shares of it, although they signed nothing and may not know.

```drawing
id: FIG-REG-00230
# Selma signs, and the mortgage is all hers
text: Two bars of the $80,000 mortgage. Before Selma signs a guarantee, it is nonrecourse, and Floyd has $20,000 of it and Selma has $60,000. After she signs, it is recourse to her, and she has all $80,000.
slide: reg/12.6/sign/2
stack max=80000 Before she signs: $80,000, nonrecourse
- green 20000 $20,000 ;; Floyd
- gray 60000 $60,000 ;; Selma
stack max=80000 After she signs: $80,000, recourse
- gray 80000 $80,000 ;; Selma
```

Two kinds of guarantee move nothing:

- **A limited partner guarantees a loan that the general partner already owes.** If Selma had guaranteed the balloon loan and had to pay it, she could collect the money from Floyd, who is liable for it as the general partner. He would still bear the loss, so the loan would stay all his.
- **A partner promises to pay only the last part of a loan.** Since October 2016, such a "bottom dollar" guarantee is generally not counted, because the partner pays nothing until the lender has already lost the rest of the loan.

<RealExample logos="chicago-cubs" title="The 5% partner that guaranteed most of the debt">

<Picture name="stadium-seats" />

In 2009, Tribune put the Chicago Cubs into a new partnership and kept a 5% interest. It also guaranteed most of the debt. For that year, the partnership reported that Tribune had 5% of the debt that it had not guaranteed, about \$6.1 million, and all of the debt that it had guaranteed, about \$673.8 million. The IRS argued that the chance of ever having to pay was so remote that the guarantees should be ignored. In 2021, [the Tax Court held](https://tpcases.com/wp-content/uploads/US-Tax-Court-TC-MEMO-2021-122.htm) that a remote chance "is not sufficient to disregard" a real guarantee, so the \$425 million that banks had lent was Tribune's share. The other \$248.8 million, which came from a company related to the new owners, did not count, because the court found that it was really equity and not debt. Both sides [appealed](https://www.sec.gov/Archives/edgar/data/1142417/000119312526449939/R19.htm).

</RealExample>

<MultipleChoice id="MCQ-REG-01439">

Pat, a limited partner in Kodiak Partners LP, has a 40% interest in profits. Kodiak's only debt is a \$300,000 nonrecourse mortgage, which it shares in proportion to profit shares. In 2026, Pat signs a guarantee to pay the lender's first \$100,000 of loss on the mortgage, with no right to be repaid by anyone. Immediately afterward, what amount of the mortgage is included in Pat's outside basis?

- \$80,000
  > This gives the guaranteed \$100,000 to the general partner and Pat only 40% of the rest. The guaranteed part belongs to the partner who would have to pay it, which is Pat.
- \$100,000
  > This counts only the guaranteed part. The other \$200,000 is still nonrecourse debt, and Pat shares it with the other partners.
- \$120,000
  > This takes 40% of the whole mortgage, as if Pat had signed nothing. The guarantee turns \$100,000 of it into recourse debt that is all Pat's.
- [o] \$180,000
  > All of the guaranteed \$100,000 is Pat's, because Pat bears the risk of loss on it, and 40% of the other \$200,000 adds \$80,000.

A loan is recourse to a partner to the extent that the partner bears the economic risk of loss. Pat's guarantee splits the mortgage in two. The \$100,000 that Pat would have to pay is recourse to Pat, so all of it is in Pat's share. No partner is liable for the other \$200,000, so the partners still share it by profits, and Pat's part is 40% × \$200,000 = \$80,000. Pat's share is \$180,000, up from 40% × \$300,000 = \$120,000 before the guarantee, and the other partners' shares fall by the same \$60,000.

```drawing
id: FIG-REG-01019
# Pat's guarantee comes first, and then a share of the rest
text: A bar. The mortgage after Pat signs: $300,000: $100,000 (guaranteed: all Pat's), $80,000 (Pat's 40% of the rest) and $120,000 (the other partners' 60%).
stack max=300000 The mortgage after Pat signs: $300,000
- green 100000 $100,000 ;; Guaranteed: all Pat's
- green 80000 $80,000 ;; Pat's 40% of the rest
- gray 120000 $120,000 ;; The other partners' 60%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01440">

Dana is a limited partner in Sun Bear Partners LP. Its general partner is personally liable for all of its recourse debt and would have to reimburse any other partner who paid that debt. Which of the following, by itself, would increase Dana's share of Sun Bear's debt?

- Her guarantee of a bank loan that is recourse to the general partner
  > If Dana paid the bank, she could collect the money from the general partner, who would still bear the loss. The loan stays in the general partner's share.
- [o] Her guarantee of a nonrecourse mortgage on the partnership's building
  > No partner was liable for the mortgage before. Dana now bears the economic risk of loss on it, so all of it moves into her share.
- The general partner's guarantee of a nonrecourse mortgage on the building
  > This lowers Dana's share. The mortgage becomes recourse to the general partner, and she loses the part that she had through her interest in profits.
- Her promise to pay the last 10% of a nonrecourse mortgage if the lender loses the rest
  > This is a "bottom dollar" guarantee, which is generally not counted, because Dana pays nothing until the lender has already lost the other 90%.

Debt goes to the partner who would have to pay it in the end. A guarantee moves a loan to the guarantor only when the guarantor would bear the loss, with nobody to collect from. That is true of a nonrecourse mortgage, which no partner would otherwise have to pay. It is not true of a recourse loan, because the general partner would have to reimburse Dana, and a promise to pay only the last part of a loan is generally disregarded.

```drawing
id: FIG-REG-01020
# Who would pay in the end?
text: Questions in order. Could Dana collect from someone else? If yes: Recourse loan: no change. Does she promise only the last part? If yes: Generally disregarded. At the end: The mortgage: her share grows.
fork
- Could Dana collect from someone else? | Yes > Recourse loan: no change
- Does she promise only the last part? | Yes > Generally disregarded
- (end) The mortgage: her share grows
```

</MultipleChoice>

#### When a new partner joins {/* #when-a-new-partner-joins */}

A new partner takes over part of the debt that all the partners share, so the shares of the partners who were there before fall. Loans that belong to one partner, because of a guarantee or because that partner is personally liable, stay where they are.

Say that Pippa now joins Moon Bear as a limited partner, for \$40,000 of cash and a 20% interest. Floyd goes from 25% to 20%, and Selma from 75% to 60%. The \$80,000 mortgage is still all Selma's, because she guaranteed it. Only the barn's \$100,000 loan is divided again.

```drawing
id: FIG-REG-00231
# The barn's loan gets a third slice
text: Two bars of the barn's $100,000 nonrecourse loan. Before Pippa joins, Floyd has 25%, or $25,000, and Selma has 75%, or $75,000. After she joins, Floyd has 20%, or $20,000, Selma has 60%, or $60,000, and Pippa has 20%, or $20,000.
slide: reg/12.6/join/3
stack max=100000 Before Pippa joins
- green 25000 $25,000 ;; Floyd, 25%
- gray 75000 $75,000 ;; Selma, 75%
stack max=100000 After Pippa joins
- green 20000 $20,000 ;; Floyd, 20%
- gray 60000 $60,000 ;; Selma, 60%
- dark 20000 $20,000 ;; Pippa, 20%
```

| Basis | Before | Change | After |
|---|---:|---:|---:|
| Floyd | \$55,000 | (\$5,000) | \$50,000 |
| Selma | 275,000 | (15,000) | 260,000 |
| Pippa | 0 | 60,000 | 60,000 |

Pippa's basis is her \$40,000 of cash plus her \$20,000 share of the loan. Floyd and Selma are treated as if the partnership had paid them \$5,000 and \$15,000, though neither received anything.

<RealExample logos="enterprise-products" title="New units, and a payment that nobody receives">

Enterprise Products Partners, which runs pipelines, is a partnership whose units trade on an exchange, so it can take in new partners by issuing units. [Its 2026 registration statement](https://www.sec.gov/Archives/edgar/data/0001061219/000119312526361233/d150739ds3.htm) warns the owners it already has that a smaller percentage interest means a smaller share of its nonrecourse debt, and "thus will result in a corresponding deemed distribution of cash."

</RealExample>

<MultipleChoice id="MCQ-REG-01441">

Morgan, a limited partner in Polar Partners LP, has a 50% interest in profits. Polar owes \$200,000 on a nonrecourse mortgage, which it shares in proportion to profit shares, and \$90,000 on a bank loan that is allocated entirely to Morgan because he guaranteed it. In 2026, Riley contributes \$60,000 of cash for a 20% interest in profits, which lowers Morgan's to 40%. By what amount, if any, does Riley's admission decrease Morgan's outside basis?

- \$0
  > This looks only for cash that Morgan received. A decrease in his share of the partnership's debt is treated as a distribution of cash to him, even though no money moves.
- [o] \$20,000
  > Morgan's share of the mortgage falls from 50% to 40% of \$200,000, or by \$20,000. The loan that he guaranteed is still all his.
- \$29,000
  > This takes 10% of both loans. The loan that Morgan guaranteed is not shared by profits, so a new partner takes none of it.
- \$40,000
  > This is Riley's 20% share of the mortgage, as if all of it came from Morgan. The other partners give up part of it too, and Morgan's part is the 10% by which his interest fell.

A new partner takes over part of the debt that all the partners share. Morgan's share of the mortgage falls from 50% × \$200,000 = \$100,000 to 40% × \$200,000 = \$80,000, and the \$20,000 decrease is treated as cash distributed to him, which lowers his basis. The \$90,000 bank loan stays entirely in his share, because he still bears the risk of loss on it. Riley's own basis is \$60,000 of cash plus 20% × \$200,000 = \$40,000 of the mortgage, or \$100,000.

</MultipleChoice>

#### When a smaller share of the debt is taxed {/* #when-a-smaller-share-of-the-debt-is-taxed */}

<Picture name="cash" />

A deemed distribution is taxed like a real one: tax free up to the partner's basis, and gain beyond it. The gain is generally capital, but it is ordinary to the extent of the partner's share of unrealized receivables and inventory. Because basis includes the partner's share of the debt, a drop in that share can exceed basis only when the partner has taken out more, in losses and distributions, than the partner put in and earned.

> **Example:** Suppose instead that losses and distributions had already brought Floyd's basis down to \$2,000 when Pippa joined. His share of the barn's loan still falls by \$5,000. The first \$2,000 is tax free and takes his basis to zero, and the other \$3,000 is gain, although he received no cash.

```drawing
id: FIG-REG-00232
# The drop is more than Floyd's basis
text: One bar of $5,000, the drop in Floyd's share of the debt. The first $2,000 is tax free, because it is covered by his basis, and the other $3,000 is gain.
slide: reg/12.6/gain/3
stack max=5000 Floyd's share of the debt falls by $5,000
- gray 2000 $2,000 ;; Tax free: his basis
- green 3000 $3,000 ;; Gain
```

Schedule K-1 (Form 1065) shows the partner what to look for. It lists the partner's share of nonrecourse, qualified nonrecourse, and recourse liabilities at the beginning and at the end of the year, and it reports a decrease among the distributions, as a deemed distribution of money. The partnership does not compute the gain. The partner does, after adding the year's income to basis, and reports it on Form 8949 and Schedule D.

None of this carries over to an S corporation. A bank's loan to the corporation gives a shareholder no basis, and neither does guaranteeing it (see [Debt basis](/textbooks/reg/taxation-of-entities/s-corporation#debt-basis)).

<MultipleChoice id="MCQ-REG-01442">

In 2026, Polar Partners LP pays down its mortgage, and the share of its liabilities allocated to Sam, a limited partner, falls by \$30,000. Sam receives no cash. Sam's outside basis, after the year's income but before the decrease, is \$22,000. Polar has no receivables or inventory. How is the decrease reported for 2026?

- [o] Polar reports a \$30,000 distribution to Sam, and Sam reports an \$8,000 gain
  > The decrease is a deemed distribution of money, which Polar shows on Sam's Schedule K-1. Sam compares it with basis and reports the \$8,000 excess.
- Polar reports a \$30,000 distribution to Sam, and Sam reports a \$30,000 gain
  > This taxes the whole deemed distribution. It is tax free up to Sam's \$22,000 of basis, and only the rest is gain.
- Polar reports a capital gain of \$8,000 to Sam on Schedule K-1 as a separately stated item
  > The amount is right, but Polar does not compute it. The gain depends on Sam's outside basis, which is the partner's own record to keep.
- Neither Polar nor Sam reports anything, because Sam received no cash
  > A decrease in a partner's share of the partnership's liabilities is treated as a distribution of money, even though no money moves.

The \$30,000 decrease in Sam's share of the liabilities is treated as cash distributed to Sam. Polar reports it among the distributions on Sam's Schedule K-1, which also shows Sam's share of the liabilities at the beginning and at the end of the year. Like any cash distribution, it is tax free up to basis, so \$22,000 takes Sam's basis to zero and the other \$30,000 - \$22,000 = \$8,000 is gain. Sam computes that gain and reports it on Form 8949 and Schedule D.

</MultipleChoice>

### Passive activity treatment {/* #passive-activity-treatment */}

<Picture name="hourglass" />

A limited partner's share of losses is generally **passive**, because a limited partner can show material participation under only three of the seven tests (more than 500 hours, material participation in 5 of the prior 10 years, or a personal service activity in which the partner materially participated in 3 prior years). Passive losses can offset only passive income until the partner disposes of the interest.

> **Example:** Kodiak Partners LP allocates a \$20,000 ordinary loss to Pat, a limited partner who does not work in the business. Pat has enough basis and amount at risk to absorb it, but the loss is passive. If Pat has no passive income, the \$20,000 is suspended and carries forward.

Suppose that Kodiak then breaks even. The next year, Pat has \$6,000 of passive income from another partnership, so \$6,000 of the loss comes off, and \$14,000 keeps waiting. The year after that, Pat sells the whole interest in Kodiak to an unrelated buyer in a taxable sale. The last \$14,000 is then deductible in full, even against wages.

```drawing
id: FIG-REG-00233
# Pat's loss waits until it can be used
text: Three columns for the part of Pat's loss that is still suspended at the end of each year. In the year of the loss, $20,000. In the next year, after $6,000 of passive income, $14,000. In the year when Pat sells the interest, $0.
slide: reg/12.5/later
columns h=340 $
- (legend) gray Pat's suspended loss at the end of the year
- Year of the loss | 20000
- After $6,000 of // passive income | 14000
- Year of the sale | 0
```

The same hours can give a general partner and a limited partner different answers. Say that Walter and Rachel open a noodle bar, which is a business and not a rental. Each works there 300 hours during the year, and nobody works more. Walter, the general partner, passes a test that asks for more than 100 hours and at least as many as anyone else, so his share of a loss is not passive. Rachel, the limited partner, cannot use that test. Her 300 hours fall short of the more than 500 that the first of her three tests asks for, so her share is passive unless she meets one of the other two.

<RealExample logos="enterprise-products" title="Losses that wait until the units are sold">

<Picture name="pipeline" />

Enterprise Products, a pipeline partnership whose units trade on the New York Stock Exchange, tells its owners the same in a [2026 registration statement](https://www.sec.gov/Archives/edgar/data/0001061219/000119312526361233/d150739ds3.htm). Losses that they could not use "may be deducted in full" once they sell their entire investment to somebody unrelated in a taxable sale. Until then, the rule for a partnership that trades on an exchange is stricter: its passive losses can offset only later income from that same partnership, and not passive income from anywhere else.

</RealExample>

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

A limited partner's K-1 often shows more than an ordinary loss. Interest, dividends, and royalties that the partnership earns on its investments, and gains on selling investment property, are **portfolio income**. Portfolio income is not passive income, even when it comes from a partnership in which the partner is a passive investor. It is taxed in full, and it cannot absorb passive losses, whether from the same partnership or any other. That is one reason the partnership reports it as a separately stated item rather than netting it into ordinary business income.

> **Example:** Kodiak Partners LP allocates Pat a \$20,000 ordinary loss and \$6,000 of interest income from the bonds it holds. Pat has no other passive income. Pat reports the \$6,000 of interest as income and may deduct none of the loss, so the whole \$20,000 is suspended. Netting the two would have let Pat deduct \$6,000 of passive loss against portfolio income.

```drawing
id: FIG-REG-00234
# What can absorb a passive loss?
text: Three kinds of income. Wages cannot absorb a passive loss, and interest and dividends cannot. A share of income from a business that the partner does not work in can.
slide: reg/9.8/passive/2
cards h=220
- ![pay-stubs] Wages ;; No
- ![shares] Interest and dividends ;; No
- ![bakery] A business that the // partner does not work in ;; __Yes__
```

<MultipleChoice id="MCQ-REG-00722">

Pat, a limited partner in Kodiak Partners LP, does not work in its business. Pat's 2026 Schedule K-1 shows a \$15,000 ordinary business loss, \$4,000 of interest income, and \$3,000 of qualified dividends. Pat also has \$5,000 of passive net income from a rental house, \$110,000 of wages, and enough basis and amount at risk in Kodiak. What amount of the Kodiak loss is suspended under the passive activity rules for 2026?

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

<Picture name="keys" />

Rental activities are generally passive however much the owner works in them, though small landlords who own at least 10% and **actively participate** can deduct up to \$25,000 of rental losses against nonpassive income (phased out between \$100,000 and \$150,000 of modified AGI; see [Loss Limitations](../taxation-of-individuals/loss-limitations.md)).

A limited partner cannot use the allowance. The tax law treats no interest as a limited partner as one in which the partner actively participates, whatever the partner's income or involvement, so a limited partner's share of a rental real estate loss offsets only passive income. A general partner who owns at least 10% and takes part in management decisions can qualify.

```drawing
id: FIG-REG-00235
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

Dana, a 25% limited partner in Sun Bear Partners LP, which rents out an apartment building, reviews tenant applications each month. Her share of its 2026 rental loss is \$9,000. Her modified AGI of \$85,000 is all wages, and she has enough basis and amount at risk. Which of the following describes her share of the loss?

- It is deductible against her wages under the \$25,000 rental allowance.
  > The allowance requires active participation, and the tax law treats no interest as a limited partner as one in which the partner actively participates, so Dana cannot use it, whatever her income.
- It is deductible against her wages, because she materially participates.
  > Reviewing applications each month falls far short of the 500-hour test, and a rental activity is generally passive however much the owner works in it.
- It is never deductible, because rental losses are always passive losses.
  > Passive losses are not lost. A suspended loss offsets passive income in later years and is freed when Dana disposes of her entire interest in a taxable sale.
- [o] It is suspended until she has passive income or sells the interest.
  > As a limited partner, Dana cannot use the \$25,000 allowance, so the loss offsets only passive income. She has none this year, so the loss carries forward.

Rental real estate losses are passive. An individual who owns at least 10% and actively participates may deduct up to \$25,000 of them against nonpassive income, but the tax law treats no interest as a limited partner as one in which the partner actively participates. Dana's 25% interest, her work reviewing applications, and her modified AGI below \$100,000 therefore do not help. With no passive income, the \$9,000 is suspended and carries forward until she has passive income or disposes of her entire interest in a fully taxable sale to an unrelated party.

</MultipleChoice>

### Self-employment tax {/* #self-employment-tax */}

<Picture name="noodle-bar" />

A limited partner's distributive share of ordinary business income is generally **not** self-employment income, and neither is a guaranteed payment for the **use of capital**. Guaranteed payments to a limited partner for **services** actually performed **are** self-employment income. A general partner's distributive share of ordinary business income is self-employment income (see [General Partnership](./general-partnership.md#self-employment-tax)).

> **Example:** Norman is a limited partner in Black Bear Maple LP, which bottles maple syrup. It pays Norman \$4,000 for painting a new label. It also pays Norman \$6,000 a year, with or without a profit, on extra money left in the business. Both are guaranteed payments, and all \$10,000 is ordinary income. Only the **\$4,000** is self-employment income, because it is pay for work. Norman's share of the profit is not self-employment income either.

The exclusion is for a partner who is a limited partner in substance, not just in name. The Tax Court and two federal appeals courts, the Fifth Circuit and the Second Circuit, have held that a partner with state-law limited liability who plays a significant role in running the business is not a "limited partner" for this purpose, so that partner's distributive share can be self-employment income. On the exam, treat a limited partner as a passive investor unless the facts say otherwise.

<MultipleChoice id="MCQ-REG-00724">

Pat is a limited partner in Kodiak Partners LP and takes no part in managing it. Pat's 2026 Schedule K-1 shows a \$30,000 share of ordinary business income, a \$10,000 guaranteed payment for consulting services Pat actually performed for the partnership, and a \$4,000 share of long-term capital gain. What amount, if any, of Pat's income from Kodiak Partners is self-employment income?

- \$0
  > A limited partner's distributive share is excluded from self-employment income, but guaranteed payments for services actually performed are not. The \$10,000 is self-employment income.
- [o] \$10,000
  > Only the guaranteed payment for services counts. Pat's distributive share of ordinary income is excluded because Pat is a limited partner, and capital gains are never self-employment income.
- \$40,000
  > This treats Pat like a general partner, whose distributive share of ordinary business income is self-employment income. The tax law excludes a limited partner's distributive share from self-employment income.
- \$44,000
  > This also counts the capital gain. Capital gains are excluded from self-employment income for every partner, general or limited.

A limited partner's distributive share of partnership income is not self-employment income, but guaranteed payments for services actually rendered are. Pat's self-employment income is the \$10,000 guaranteed payment. The \$30,000 share of ordinary income is excluded because Pat is a limited partner in substance as well as in name, and the \$4,000 capital gain is excluded for any partner.

</MultipleChoice>

## Distributions {/* #distributions */}

Current and liquidating distributions follow the rules in [General Partnership](./general-partnership.md#distributions): no gain unless actual cash plus any deemed cash distribution from a drop in the partner's share of liabilities exceeds outside basis.

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | Limited Partnership |
| --- | --- |
| Tax regime | Pass-through taxation (Form 1065) |
| Liability protection | Strong for limited partners; none for general partners |
| Investor appeal | Useful for passive investors |
| Management | Controlled by the general partners |
| Complexity | More formal than a general partnership |

## REG quick hits {/* #reg-quick-hits */}

- An LP uses the partnership rules in [General Partnership](./general-partnership.md), with four LP-specific exam contrasts.
- Recourse debt goes to the partner bearing economic risk of loss (usually the general partner); nonrecourse debt is shared by all partners by profit shares.
- Nonrecourse debt adds to basis, but only **qualified nonrecourse financing** (real estate, commercial/government lender, not seller-financed) adds to amount at risk.
- A limited partner's losses are presumed passive (only 3 of 7 material participation tests apply) and do not qualify for the \$25,000 rental real estate allowance.
- A limited partner's distributive share of ordinary income and guaranteed payments for capital are not SE income; guaranteed payments for services are.

## Bottom line {/* #bottom-line */}

A limited partnership splits ownership into managers and passive capital. On the exam, focus on liability, how recourse and nonrecourse debt move basis and amount at risk, the passive loss limits, and the self-employment tax distinction.

## Summary {/* #summary */}

| Topic | General Partner | Limited Partner |
|---|---|---|
| **Personal liability** | Unlimited | Limited to investment |
| **Recourse debt (basis)** | Allocated to partner bearing economic risk of loss | None, unless personally guaranteed with no right of reimbursement |
| **Nonrecourse debt (basis)** | Shared by profit shares | Shared by profit shares |
| **Nonrecourse debt (at risk)** | Only qualified nonrecourse real estate financing | Only qualified nonrecourse real estate financing (no seller notes) |
| **Debt share changes** | Increase = deemed contribution; decrease = deemed cash distribution | Increase = deemed contribution; decrease = deemed cash distribution |
| **Material participation** | All 7 tests available | Only 3 tests (more than 500 hours, 5 of prior 10 years, or 3 prior years for personal services) |
| **\$25,000 rental allowance** | Eligible if at least 10% ownership and active participation | Ineligible (never treated as actively participating) |
| **Self-employment tax** | Distributive share of ordinary business income + guaranteed payments for services | Guaranteed payments for services only (distributive share and capital payments excluded) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00725">

Jordan contributes unencumbered land with an adjusted basis of \$30,000 and a fair market value of \$70,000 to Sun Bear Partners LP for a 20% interest as a limited partner. Sun Bear owes \$100,000 on a nonrecourse mortgage, which its partners share in proportion to profit shares, and \$50,000 on a recourse loan for which only its general partner is liable. What is Jordan's outside basis immediately after the contribution?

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

Lee, the general partner of Sun Bear Partners LP from 2016 through 2023, worked full time in its business, which is not a personal service activity. Since 2024, he has been a limited partner, working about 120 hours a year, less than another individual. Which of the following describes his share of its 2026 ordinary loss?

- It is passive, because a limited partner's losses are always passive.
  > A limited partner can show material participation under three tests, one of which is material participation in any 5 of the 10 preceding years. Lee meets that one.
- It is passive, because Lee worked fewer than 500 hours in 2026.
  > The 500-hour test is only one of the three tests open to a limited partner. Lee materially participated in 8 of the 10 years before 2026.
- It is not passive, because Lee worked more than 100 hours in 2026.
  > Working more than 100 hours is a test only when no one works more, and a limited partner cannot use that test in any case.
- [o] It is not passive, because of Lee's participation in earlier years.
  > Lee materially participated in Sun Bear's business in 2016 through 2023, at least 5 of the 10 years before 2026, a test a limited partner can use.

A limited partner materially participates only by working more than 500 hours in the year, by having materially participated in any 5 of the 10 preceding years, or, for a personal service activity, by having materially participated in any 3 prior years. The 10 years before 2026 are 2016 through 2025, and Lee worked full time in the business, and so materially participated, in 2016 through 2023, eight of them. He therefore materially participates in 2026 even though he is now a limited partner working 120 hours, and his share of the loss is not passive.

```drawing
id: FIG-REG-01021
# Eight working years still count in 2026
text: A timeline. A period: Worked full time: 8 years, and 5 are enough. A period: 120 hours.
timeline 2016..2027
- year gray 2016..2026 The 10 years before 2026
- year green 2026..2027 2026
- span green 2016..2024 Worked full time: 8 years, and 5 are enough
- span gray 2024..2026 120 hours
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00727">

Pat is a limited partner in Kodiak Partners LP and Sun Bear Partners LP and does no work for either. Pat's 2026 Schedules K-1 show \$25,000 of ordinary business income and \$7,000 of interest income from Kodiak and a \$40,000 ordinary loss from Sun Bear. Pat has \$95,000 of wages, no other passive activities, and enough basis and amount at risk. What are Pat's 2026 self-employment income from Kodiak and deductible Sun Bear loss, respectively?

- [o] \$0; \$25,000
  > A limited partner's distributive share is not self-employment income, and Pat's \$25,000 share of Kodiak's income is passive income that absorbs \$25,000 of the passive Sun Bear loss.
- \$0; \$32,000
  > This treats the interest as passive income. Interest earned on the partnership's investments is portfolio income, which cannot absorb passive losses.
- \$0; \$40,000
  > This deducts the whole passive loss against Pat's wages. A passive loss offsets only passive income; the other \$15,000 is suspended.
- \$25,000; \$25,000
  > This treats Pat's distributive share as self-employment income, the rule for a general partner. A limited partner's distributive share is excluded.

Pat does not materially participate in either partnership, so both are passive activities. Kodiak's \$25,000 of ordinary business income is passive income and absorbs \$25,000 of the Sun Bear loss; the other \$15,000 is suspended. The \$7,000 of interest is portfolio income, taxed in full but unable to absorb passive losses, and the wages are nonpassive. As a limited partner, Pat's distributive share is not self-employment income, and interest never is, so Pat has no self-employment income from Kodiak.

```drawing
id: FIG-REG-01022
# Interest cannot meet a passive loss
text: Bars to compare. Kodiak's K-1: $32,000 of income: $25,000 (passive business income) and $7,000 (interest). Sun Bear's K-1: a $40,000 loss: $25,000 (deducted) and $15,000 (suspended).
stack max=40000 Kodiak's K-1: $32,000 of income
- green 25000 $25,000 ;; Passive business income
- (hatch) 7000 $7,000 ;; Interest
stack max=40000 Sun Bear's K-1: a $40,000 loss
- green 25000 $25,000 ;; Deducted
- gray 15000 $15,000 ;; Suspended
```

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

```drawing
id: FIG-REG-01023
# Morgan got $10,000 of cash but is treated as getting $40,000
text: Bars to compare. What counts as cash: $40,000: $10,000 (cash) and $30,000 (debt that leaves his share). How it is taxed: $33,000 (covered by basis) and $7,000 (gain).
stack max=40000 What counts as cash: $40,000
- gray 10000 $10,000 ;; Cash
- dark 30000 $30,000 ;; Debt that leaves his share
stack max=40000 How it is taxed
- gray 33000 $33,000 ;; Covered by basis
- green 7000 $7,000 ;; Gain
```

</MultipleChoice>
