---
uid: tcp-passive-activity-and-at-risk-loss-limitations
description: "Basis, at-risk, passive activity, and excess business loss limits, in order, with examples. Free TCP chapter with practice questions."
---

# Passive Activity and At-Risk Loss Limitations

## Introduction {/* #introduction */}

<Picture name="loss-four-hurdles" />

A loss on a tax return is not always a deduction. When an individual is allocated a loss from a partnership, an S corporation, or a rental property, the loss must clear a series of hurdles before it can offset wages or investment income. Each hurdle asks a different question: does the owner have enough basis, is the owner's money truly at risk, did the owner participate in the activity, and is the year's total business loss too large? This chapter takes the hurdles in the order the Code applies them, then covers the release of suspended losses when an activity is sold. [How to Review Basis Schedules](../entity-tax-compliance/how-to-review-basis-schedules.md) and [Review Exercise: Basis Schedules](../entity-tax-compliance/reviewing-basis-schedules.md) show how to review a client's schedules to confirm that each dollar of loss landed in the right place.

TCP tests these rules more deeply than REG, mostly through calculations and schedule reviews; REG's [Loss Limitations](../../reg/taxation-of-individuals/loss-limitations.md) chapter covers the basics. The blueprint excludes tax credit implications from this topic, so the chapter covers losses only.

---

## The Order of the Limits {/* #the-order-of-the-limits */}

A loss that fails a hurdle stops there and is tracked separately. Only the amount that clears one hurdle moves on to the next.

| Order | Limit | Question It Asks | What Happens to the Disallowed Loss |
|---|---|---|---|
| 1 | **Basis** (§704(d) for partners, §1366(d) for S corporation shareholders) | Does the owner have enough basis in the entity? | Carried forward until basis is restored |
| 2 | **At-risk** (§465) | Could the owner actually lose this much? | Carried forward until the amount at risk increases |
| 3 | **Passive activity** (§469) | Did the owner materially participate? | Suspended until there is passive income or a disposition |
| 4 | **Excess business loss** (§461(l)) | Do total business losses exceed the annual threshold? | Carried forward as a net operating loss |

The basis rules for each entity type are covered in the [S Corporations](/textbook/tcp/entity-tax-compliance/s-corporations) and [Partnerships](/textbook/tcp/entity-tax-compliance/partnerships) chapters. This chapter starts with the second hurdle.

```drawing
id: FIG-TCP-00025
# A loss must get past four limits, in order
text: A loss passes four limits in order before it is deducted. First, basis: does the owner have enough basis in the entity? Second, at risk: could the owner actually lose this much? Third, passive activity: did the owner materially participate? Fourth, excess business loss: do total business losses exceed the annual threshold? What clears all four is deducted.
svg h=412
<picture name="wallet" x="168" y="160" width="160" height="160" /><picture name="clear" x="504" y="160" width="160" height="160" /><picture name="retired" x="840" y="160" width="160" height="160" /><picture name="height-bar" x="1176" y="160" width="160" height="160" /><picture name="tax-return" x="1512" y="160" width="160" height="160" />
<trail y="220" stops="168, 504, 840, 1176, 1512" />
<text x="168" y="308" text-anchor="middle" font-weight="500">Basis</text><text x="504" y="308" text-anchor="middle" font-weight="500">At risk</text><text x="840" y="308" text-anchor="middle" font-weight="500">Passive activity</text><text x="1176" y="308" text-anchor="middle" font-weight="500">Excess loss</text><text x="1512" y="308" text-anchor="middle" font-weight="500">Deducted</text>
<text x="168" y="354" text-anchor="middle" class="ax">Enough basis?</text><text x="504" y="354" text-anchor="middle" class="ax">Yours to lose?</text><text x="840" y="354" text-anchor="middle" class="ax">Did you take part?</text><text x="1176" y="354" text-anchor="middle" class="ax">Over the cap?</text>
[phone]
cards h=190
- ![wallet] Basis ;; Is there enough basis?
- ![clear] At risk ;; Could you lose this much?
- ![retired] Passive activity ;; Did you materially participate?
- ![height-bar] Excess business loss ;; Is the total over the cap?
```

---

## At-Risk Rules (IRC §465) {/* #at-risk-rules-irc-465 */}

<Picture name="own-money-on-the-table" />

The at-risk rules limit a deductible loss to the amount the taxpayer could actually lose in the activity: the cash and property the taxpayer has put in, plus debt the taxpayer is personally responsible for repaying. The rules apply activity by activity to individuals (and to closely held C corporations), and the amount at risk is measured at the end of the tax year.

| Increases the Amount at Risk | Decreases the Amount at Risk |
|---|---|
| Cash contributed to the activity | Cash and property distributed or withdrawn |
| Adjusted basis of property contributed | Losses that cleared the at-risk limit in earlier years |
| Debt for which the taxpayer is personally liable (recourse debt) | Repayment of recourse debt |
| Debt secured by the taxpayer's property not used in the activity (up to the property's FMV) | Amounts protected against loss by guarantees, stop-loss agreements, or similar arrangements |
| Qualified nonrecourse financing for real estate | |
| Income allocated from the activity | |

**Nonrecourse debt**, debt for which no one is personally liable, is generally **not** at risk. This is the key difference between basis and the amount at risk for a partner: basis includes the partner's share of all partnership liabilities, but the amount at risk includes only recourse debt and qualified nonrecourse financing.

<Picture name="bank-loan-on-the-building" />

**Qualified nonrecourse financing** is the major exception. It is nonrecourse debt secured by real property used in the activity and borrowed from an unrelated commercial lender (or a government, or guaranteed by one). Without this exception, most real estate investors would have little at risk, because real estate mortgages are often nonrecourse.

The loss allowed is the lesser of the loss that cleared the basis limit or the amount at risk at year end. Any excess is suspended and carried forward in the same activity until the amount at risk increases.

> **Example:** Jordan, a limited partner in Kodiak Partners, contributed \$40,000 of cash and was allocated a \$55,000 loss for the year. Jordan's share of the partnership's liabilities is \$20,000 of nonrecourse debt that is not qualified nonrecourse financing.
>
> - **Basis:** \$40,000 + \$20,000 = \$60,000, so the entire \$55,000 clears the basis limit.
> - **At risk:** only the \$40,000 of cash, so \$40,000 clears the at-risk limit.
>
> The remaining \$15,000 is suspended until Jordan's amount at risk increases, for example through more contributions or future income allocations. The \$40,000 that cleared moves on to the passive activity rules, and because Jordan is a limited partner, it is almost certainly passive.

```drawing
id: FIG-TCP-00026
# Jordan has the basis, but not enough at risk
text: Jordan's basis is $60,000: $40,000 of cash and $20,000 of nonrecourse debt. Only the $40,000 of cash is at risk. Of Jordan's $55,000 loss, $40,000 clears the at-risk limit and $15,000 is suspended.
stack max=60000 Jordan's basis: $60,000
- dark 40000 $40,000 ;; Cash, at risk
- gray 20000 $20,000 ;; Nonrecourse debt
stack max=60000 Jordan's loss: $55,000
- green 40000 $40,000 ;; Clears the limit
- (hatch) 15000 $15,000 ;; Suspended
```

For rental real estate, the source of the mortgage decides the amount at risk.

> **Example:** Morgan buys a rental duplex for \$400,000, paying \$40,000 in cash and borrowing \$360,000 from a bank on a nonrecourse mortgage secured by the duplex. Morgan actively participates in managing it. The bank loan is qualified nonrecourse financing, so Morgan's amount at risk is the full \$400,000, and a \$20,000 rental loss easily clears the at-risk limit. The loss then moves to the passive activity rules, where the \$25,000 allowance for active participation (explained below) may let Morgan deduct it. Had the seller financed the \$360,000 with a nonrecourse note instead, the loan would not be qualified nonrecourse financing, because a loan from the person who sold the property never is. Morgan would have only \$40,000 at risk, and losses beyond that amount would be suspended under §465.

```drawing
id: FIG-TCP-00027
# Who lends decides what Morgan has at risk
text: Two ways to finance Morgan's $400,000 duplex with $40,000 of cash and a $360,000 nonrecourse loan. If a bank lends the $360,000, the loan is qualified nonrecourse financing and the full $400,000 is at risk. If the seller lends it, the loan is not at risk, and Morgan has only the $40,000 of cash at risk.
stack max=400000 A bank lends: $400,000 at risk
- gray 40000 $40,000 ;; Cash
- green 360000 $360,000 ;; The loan counts
stack max=400000 The seller lends: $40,000 at risk
- gray 40000 $40,000 ;; Cash
- (hatch) 360000 $360,000 ;; The loan does not count
```

<MultipleChoice id="MCQ-TCP-00118">

At the start of the year, Casey becomes a limited partner in Kodiak Partners by contributing \$30,000 of cash and equipment with an adjusted basis of \$10,000 and a fair market value of \$15,000. At year end, Casey's share of the partnership's liabilities is \$25,000 of nonrecourse debt that is not qualified nonrecourse financing. Kodiak Partners allocates Casey a \$60,000 ordinary loss for the year. What amount of the loss is suspended under the at-risk rules?

- \$0
  > This tests the loss against Casey's \$65,000 basis, which includes the \$25,000 share of nonrecourse debt. The loss clears the basis limit, but nonrecourse debt that is not qualified nonrecourse financing is not at risk.
- \$15,000
  > This counts the equipment at its \$15,000 fair market value, for \$45,000 at risk. Contributed property adds its adjusted basis, \$10,000.
- [o] \$20,000
  > Casey has \$40,000 at risk: \$30,000 of cash plus the equipment's \$10,000 basis. Of the \$60,000 loss, \$40,000 is allowed under §465 and \$20,000 is suspended.
- \$30,000
  > This counts only the cash. The adjusted basis of property contributed to the activity is also at risk.

Casey's basis is \$30,000 + \$10,000 + \$25,000 = \$65,000, so the whole \$60,000 loss clears the basis limit. The amount at risk leaves out the nonrecourse debt: \$30,000 + \$10,000 = \$40,000. The \$20,000 excess is suspended under §465 until Casey's amount at risk increases. The \$40,000 that clears moves on to the passive activity rules, where a limited partner's loss is almost always passive.

```drawing
id: FIG-TCP-00154
# Equipment counts at its basis, and the debt not at all
text: Bars to compare. What makes up Casey's basis: $30,000 (cash), $10,000 (equipment) and $25,000 (debt: not at risk). Casey's $60,000 loss: $40,000 (clears the limit) and $20,000 (suspended).
stack max=65000 What makes up Casey's basis
- gray 30000 $30,000 ;; Cash
- gray 10000 $10,000 ;; Equipment
- (hatch) 25000 $25,000 ;; Debt: not at risk
stack max=65000 Casey's $60,000 loss
- green 40000 $40,000 ;; Clears the limit
- (hatch) 20000 $20,000 ;; Suspended
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00119">

In 2026, Riley became a limited partner in Kodiak Partners by contributing \$40,000 of cash. Riley's \$20,000 share of its nonrecourse debt, which is not qualified nonrecourse financing, does not change. Of Riley's \$55,000 ordinary loss for 2026, \$15,000 was suspended by the at-risk limit. For 2027, Kodiak allocates Riley \$10,000 of ordinary income and distributes \$4,000 of cash. What amount of the suspended loss clears the at-risk limit in 2027?

- [o] \$6,000
  > Riley's amount at risk was zero at the end of 2026. The \$10,000 of income raises it and the \$4,000 distribution lowers it, leaving \$6,000 at the end of 2027.
- \$10,000
  > This counts the income allocation but not the \$4,000 cash distribution, which reduces the amount at risk.
- \$11,000
  > This is Riley's basis at the end of 2027 (\$5,000 + \$10,000 - \$4,000), which includes the \$20,000 share of nonrecourse debt. That debt is not at risk.
- \$15,000
  > This releases the whole carryforward. A loss suspended under §465 is allowed only as the amount at risk increases.

Riley's amount at risk was \$40,000 of cash less the \$40,000 of loss that cleared it, or \$0 at the end of 2026. In 2027 it rises by the \$10,000 of income and falls by the \$4,000 distribution, to \$6,000 at year end, so \$6,000 of the \$15,000 carryforward clears the at-risk limit and \$9,000 stays suspended. Basis does not bind: it was \$60,000 - \$55,000 = \$5,000 at the end of 2026 and is \$11,000 at the end of 2027. The \$6,000 then moves to the passive activity rules, where the \$10,000 of passive income from the same partnership absorbs it.

</MultipleChoice>

### Who Loses if the Debt Is Not Paid {/* #who-loses-if-the-debt-is-not-paid */}

One question sorts most debts: if the activity failed and the debt were never repaid, who would lose the money? Real estate is the exception, because a bank's mortgage counts even though the loss would be the bank's.

| The Debt | Who Would Lose | At Risk? |
|---|---|---|
| The owner is personally liable | The owner | Yes |
| The owner is not liable but pledged property that the activity does not use, such as stock | The owner, up to the property's value | Yes, up to that value |
| No one is liable, and it is secured by the activity's own equipment | The lender | No |
| No one is liable, and a bank holds a mortgage on real estate used in the activity | The bank | Yes, as qualified nonrecourse financing |
| No one is liable, and the seller of the real estate holds the note | The seller | No |

The question works in the other direction too. An owner who is protected against a loss is not at risk for that part, even if the money in the business is the owner's own.

> **Example:** Hugo is a partner in Brown Bear Fishing. He contributed \$30,000 of cash and a boat with an adjusted basis of \$20,000 and a value of \$35,000. His share of the partnership's debt is \$25,000 of a loan for which he is personally liable and \$45,000 of a loan secured only by the partnership's boats.
>
> - **Basis:** \$30,000 + \$20,000 + \$25,000 + \$45,000 = \$120,000.
> - **At risk:** \$30,000 + \$20,000 + \$25,000 = \$75,000.
>
> If his share of the year's loss is \$100,000, all of it clears basis, \$75,000 clears the at-risk limit, and \$25,000 is suspended. If a relative had agreed to cover the first \$10,000 of Hugo's losses, he would have only \$65,000 at risk, and \$35,000 would be suspended.

### When the Amount at Risk Falls Below Zero {/* #when-the-amount-at-risk-falls-below-zero */}

Losses allowed under §465 reduce the amount at risk, and so do distributions. A distribution can push the amount at risk below zero even when the owner still has basis, because basis includes the owner's share of nonrecourse debt and the amount at risk does not. Without a further rule, an investor could deduct losses funded by nonrecourse borrowing and then withdraw the borrowed cash tax-free.

Section 465(e) closes that gap with **recapture**. If the amount at risk in an activity is below zero at the end of a year, the taxpayer includes the negative amount in gross income. The inclusion cannot exceed the losses allowed from the activity in earlier years, less any amounts already recaptured. The recaptured amount is not lost: it is treated as a deduction from the activity in the next year, subject to the at-risk limit like any other carryforward, so it becomes deductible again as the amount at risk rises. Recapture is separate from the basis rules, so it can apply to a distribution that is tax-free because it does not exceed basis.

> **Example:** Ari contributed \$25,000 to Kodiak Partners as a limited partner, and \$25,000 of losses has cleared the at-risk limit, leaving Ari \$0 at risk. Ari's basis is still \$40,000, all from a share of nonrecourse debt that is not qualified nonrecourse financing. In 2026 the partnership breaks even and distributes \$6,000 to Ari. The distribution is tax-free under the basis rules and reduces basis to \$34,000, but it leaves Ari's amount at risk at negative \$6,000. Ari includes \$6,000 in 2026 income, and \$6,000 becomes a suspended at-risk deduction carried to 2027.

<MultipleChoice id="MCQ-TCP-00120">

Toni, a limited partner in Kodiak Partners, had nothing at risk at the end of 2025, after deducting \$20,000 of losses for 2024 and 2025. Toni's \$30,000 share of its nonrecourse debt, which is not qualified nonrecourse financing, does not change. For 2026, the partnership allocates Toni \$5,000 of income and distributes \$15,000 of cash to Toni. What amount must Toni include in gross income for 2026 under the at-risk recapture rule?

- \$0
  > This tests the distribution only against basis. Toni's \$35,000 of basis covers it, but recapture depends on the amount at risk, which the distribution pushes below zero.
- [o] \$10,000
  > The amount at risk is \$0 + \$5,000 - \$15,000 = negative \$10,000 at year end, within the \$20,000 of losses allowed earlier, so \$10,000 is recaptured.
- \$15,000
  > This recaptures the whole distribution. The \$5,000 of income allocated in 2026 raises the amount at risk, so it falls only to negative \$10,000.
- \$20,000
  > This recaptures all of the losses deducted earlier. Recapture equals the amount by which the amount at risk is below zero, here \$10,000, and those losses only cap it.

Toni's amount at risk was zero at the end of 2025. In 2026 it rises by the \$5,000 of income and falls by the \$15,000 distribution, to negative \$10,000 at year end, so Toni includes \$10,000 in gross income, well within the \$20,000 of losses allowed in earlier years. The distribution itself is tax-free under the basis rules, because Toni's basis of \$30,000 + \$5,000 = \$35,000 exceeds it. The \$10,000 recaptured is treated as a deduction from the partnership in 2027, allowed as Toni's amount at risk increases.

</MultipleChoice>

---

## Passive Activity Loss Rules (IRC §469) {/* #passive-activity-loss-rules-irc-469 */}

Money truly at risk may still not be deductible if the taxpayer is only an investor. The passive activity rules divide income into three baskets and let passive losses offset only passive income.

| Basket | What It Includes |
|---|---|
| **Active (nonpassive) income** | Wages, and income from a trade or business in which the taxpayer materially participates |
| **Portfolio income** | Interest, dividends, annuities, royalties, and gains on investment property |
| **Passive income** | Income from a trade or business in which the taxpayer does **not** materially participate, and from rental activities (with the exceptions below) |

<Picture name="hammock" />

A **passive activity** is a trade or business in which the taxpayer does not materially participate, or a rental activity regardless of participation. **Portfolio income is never passive.** A passive loss cannot offset dividends or interest, even though the taxpayer does nothing to earn them.

A few arrangements that look like rentals are not "rental activities" under the regulations, most often property whose average customer use is 7 days or less, such as a vacation home rented by the night. For those, the ordinary material participation tests decide whether the activity is passive.

<MultipleChoice id="MCQ-TCP-00121">

In 2026, Avery is a limited partner in Kodiak Partners and in Panda Industries LP and does not materially participate in either. Kodiak allocates Avery a \$30,000 ordinary loss, which clears the basis and at-risk limits, and Panda allocates Avery \$6,000 of ordinary income. Avery also has \$10,000 of dividends, \$12,000 of interest on a savings account, and \$95,000 of wages, and no other passive activities. What amount of the Kodiak loss can Avery deduct for 2026?

- \$0
  > This suspends the whole loss. A passive loss can offset passive income, and the Panda income is passive because Avery does not materially participate in that business.
- [o] \$6,000
  > The loss can offset only passive income, and the \$6,000 from Panda is Avery's only passive income. Dividends, interest, and wages are not passive.
- \$28,000
  > This lets the loss offset the dividends and interest as well. Portfolio income is never passive, even though Avery does nothing to earn it.
- \$30,000
  > This deducts the whole loss against wages and portfolio income. A loss from a business in which Avery does not materially participate is passive, and it offsets only passive income.

Both partnership interests are passive activities, because Avery does not materially participate in either business. Netting them leaves a \$24,000 net passive loss (\$30,000 - \$6,000), which is suspended, assigned to Kodiak, and carried forward. Avery deducts \$6,000 of the Kodiak loss, against the Panda income. The \$22,000 of dividends and interest is portfolio income and the \$95,000 of wages is active income, so neither can absorb a passive loss.

```drawing
id: FIG-TCP-00157
# Only passive income can absorb a passive loss
text: A table. Panda Industries LP, passive, Amount: $6,000; Kodiak loss it absorbs: $6,000. Dividends and interest, portfolio, Amount: 22,000; Kodiak loss it absorbs: 0. Wages, active, Amount: 95,000; Kodiak loss it absorbs: 0.
table Avery's income | Amount | Kodiak loss it absorbs
- Panda Industries LP, passive | $6,000 | __$6,000__
- Dividends and interest, portfolio | 22,000 | 0
- Wages, active | 95,000 | 0
[phone]
table Income | Amount | Absorbs
- Panda, passive | $6,000 | __$6,000__
- Portfolio | 22,000 | 0
- Wages | 95,000 | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00122">

Robin rents out a house under a one-year lease, approving tenants, rent, and repairs while a property manager runs it. A management company, whose staff work far more hours than Robin's 80, rents Robin's beach cottage to vacationers for an average of four days. Robin uses neither property personally. For 2026, the house loses \$10,000 and the cottage \$30,000, and Robin has MAGI of \$95,000 and no passive income. What amount of the losses can Robin deduct against nonpassive income?

- \$0
  > This denies the allowance on the house as well. Approving tenants, setting the rent, and approving repairs are active participation, even when a property manager runs the property day to day.
- [o] \$10,000
  > The house loss is covered by the \$25,000 allowance for active participation. The cottage is not a rental activity, so the allowance does not reach it, and Robin does not materially participate in it.
- \$25,000
  > This treats the cottage as rental real estate, so the allowance covers \$25,000 of the two losses. A property whose average customer use is 7 days or less is not a rental activity, and the allowance applies only to rental real estate activities.
- \$40,000
  > This treats the cottage loss as nonpassive because the cottage is not a rental activity. That only sends it to the material participation tests, and Robin meets none of them.

The house is a rental real estate activity in which Robin actively participates, so its \$10,000 loss is deductible under the \$25,000 allowance, which her \$95,000 of MAGI does not reduce. The cottage's average guest stay is 7 days or less, so it is not a rental activity at all. That takes it outside the allowance and sends it to the material participation tests, and Robin meets none: her 80 hours are not more than 100, and the management company's staff participate more than she does. The cottage loss is passive, and with no passive income, all \$30,000 is suspended.

```drawing
id: FIG-TCP-00158
# A four-day stay is not a rental
text: A table. Average stay, House: One year; Cottage: Four days. Tax rules see, House: A rental; Cottage: A business. Robin's part, House: Active: picks tenants; Cottage: 80 hours: too few. Deductible, House: $10,000; Cottage: $0.
table | House | Cottage
- Average stay | One year | Four days
- Tax rules see | A rental | A business
- Robin's part | Active: picks tenants | 80 hours: too few
- (total) Deductible | $10,000 | $0
[phone]
table | House | Cottage
- Stay | One year | Four days
- Seen as | A rental | A business
- Robin | Active | 80 hours
- (total) Deducted | $10,000 | $0
```

</MultipleChoice>

### Material Participation Tests {/* #material-participation-tests */}

**Material participation** means involvement in the operations on a regular, continuous, and substantial basis. A taxpayer materially participates if they meet **any one** of seven tests:

| Test | Description |
|---|---|
| 1 | Participated more than **500 hours** during the year |
| 2 | Participation was **substantially all** of the participation by all individuals |
| 3 | Participated more than **100 hours**, and no other individual participated more |
| 4 | Participated more than 100 hours in each of several **significant participation activities**, and total participation in all of them exceeds **500 hours** |
| 5 | Materially participated in the activity in any **5 of the prior 10 years** |
| 6 | The activity is a **personal service activity**, and the taxpayer materially participated in any **3 prior years** |
| 7 | Based on all facts and circumstances, participated on a regular, continuous, and substantial basis (and more than 100 hours) |

A limited partner can generally qualify only under tests 1, 5, or 6.

<Picture name="reading-is-not-working" />

Not every hour counts. Work done as an investor, such as reviewing financial statements or reports on operations, preparing summaries or analyses for the owner's own use, or monitoring the finances without a managing role, is not participation unless the owner is also directly involved in the day-to-day management or operations of the business (Temp. Reg. §1.469-5T(f)(2)(ii)).

<MultipleChoice id="MCQ-TCP-00123">

Each of the following individuals owns an interest in a trade or business that is neither a rental activity nor a personal service activity. Except as stated, none of them worked in the business before 2026. Which of them materially participates in the business for 2026?

- A limited partner who works 400 hours in his first year in the partnership
  > A limited partner can qualify only under tests 1, 5, and 6. He has no prior years of participation, and 400 hours is not more than 500.
- An investor who spends 90 hours reviewing reports while employees run the business
  > Reviewing financial reports as an investor does not count as participation unless the owner is involved in day-to-day management, and 90 hours is too few for any of the hours tests.
- An owner who works exactly 100 hours, as does the business's only employee
  > The 100-hour tests require more than 100 hours, and half of all the work is not substantially all of it.
- [o] A retired owner who worked there full time from 2018 until retiring in 2024
  > Test 5 looks back 10 years. The owner materially participated in seven of the years 2016 through 2025, more than the five the test requires, even with no hours in 2026.

A taxpayer materially participates by meeting any one of the seven tests. The retired owner meets test 5, material participation in any 5 of the 10 preceding years, so the business stays nonpassive for several years after retirement. The limited partner is held to tests 1, 5, and 6 and meets none. The investor's 90 hours fall short of the 100-hour tests, and investor-type work does not count anyway. The owner with exactly 100 hours fails test 3, which requires more than 100 hours, and test 2, because the employee did as much work. For the other three, income or loss from the business is passive.

```drawing
id: FIG-TCP-00159
# Earlier years of full-time work still count in 2026
text: A timeline. Retires. 2026: No hours. A period: Full time: more than 5 of the 10 years.
timeline 2016..2027
- year gray 2016..2026 The 10 years before 2026
- 2024 w=420 Retires
- 2026 w=300 __2026__ ;; No hours
- span green 2018..2024 Full time: more than 5 of the 10 years
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00124">

Lane worked full time in 2018, 2019, and 2020 for Honeycomb & Hollow, a partnership that provides accounting services. Lane has done no other work for the firm but is still a general partner. Which of the following describes Lane's share of the firm's income for 2026?

- Passive, because Lane worked no hours in the firm in 2026
  > Two of the tests look back to earlier years. A taxpayer can materially participate in a year without working in it.
- Passive, because Lane participated in fewer than 5 of the past 10 years
  > This applies only test 5, which Lane fails with 3 years. Because the firm performs personal services, test 6 also applies, and it needs only 3 prior years.
- Nonpassive, because Lane is a general partner, not a limited partner
  > Being a general partner does not establish material participation by itself. It only frees Lane from the rule that holds a limited partner to tests 1, 5, and 6.
- [o] Nonpassive, because Lane materially participated in 3 prior years
  > Accounting is a personal service activity, and under test 6 a taxpayer who materially participated in any 3 prior years materially participates in every later year.

A taxpayer materially participates by meeting any one of the seven tests, and two of them look back. Test 5 requires material participation in any 5 of the 10 preceding years, and Lane has only 3. Test 6 applies to a personal service activity, such as an accounting practice, and requires material participation in any 3 prior years, whether or not consecutive. Lane meets it, so Lane's share of the firm's 2026 income is nonpassive even though Lane did no work that year, and passive losses from Lane's other activities cannot offset it.

</MultipleChoice>

#### Whose Hours, and Which Years {/* #whose-hours-and-which-years */}

<Picture name="hardware-shop" />

The seven tests are short, but each one depends on which hours and which years go into it. Four points decide many close cases:

- **A spouse's hours count.** A married owner adds the spouse's participation to their own, even if the spouse owns none of the business and even if they file separate returns. An owner with 460 hours whose spouse works 50 has 510 and passes test 1.
- **Test 4 counts only activities over 100 hours.** An owner who works 360 hours in one business, 170 in a second, and 60 in a third adds up the first two: 360 + 170 = 530, so both are nonpassive. The third is under 100 hours, so it adds nothing and stays passive.
- **A limited partner needs a better reason.** Suppose an owner works 300 hours and no one else works more. A sole proprietor or general partner materially participates under test 3. A limited partner does not, because tests 2, 3, 4, and 7 are closed to limited partners.
- **The 10 years of test 5 move.** Only the 10 years just before the tax year count, so an owner who stops working does not pass forever. Years that passed only because of test 5 itself do not count toward the five.

> **Example:** Sandy ran a hardware store full time through 2021, then stopped working there but kept it. Test 5 keeps the store nonpassive for two more of the years below, and then it stops.
>
> | Tax Year | Years Looked At | Years That Count | Result |
> |---|---|---|---|
> | 2026 | 2016-2025 | 2016-2021: six | Nonpassive |
> | 2027 | 2017-2026 | 2017-2021: five | Nonpassive |
> | 2028 | 2018-2027 | 2018-2021: four | Passive |
>
> Had Sandy's business been an accounting practice, a personal service activity, any three earlier years would have been enough under test 6, however long ago they were.

#### Grouping Activities {/* #grouping-activities */}

The material participation tests are applied activity by activity, so what counts as one activity matters. Under Reg. §1.469-4, a taxpayer may treat two or more trade or business activities, or two or more rental activities, as a single activity if together they form an **appropriate economic unit** for measuring gain or loss. The factors are similarities and differences in the types of business, common control, common ownership, geographic location, and interdependencies such as shared customers, employees, suppliers, or accounting. Once activities are grouped, the taxpayer's hours in all of them count together, so an owner who splits 600 hours between two related businesses meets the 500-hour test for the combined activity.

Grouping has limits. A rental activity generally cannot be grouped with a trade or business unless one is insubstantial in relation to the other, or each owner of the business owns the same share of the rental, and rentals of real property generally cannot be grouped with rentals of personal property. A new grouping must be disclosed on the return, and once made it must be kept in later years unless it was clearly inappropriate or a material change in the facts makes it so.

<Picture name="bakery-and-coffee-shop" />

> **Example:** Blair owns a bakery and a coffee shop across the street that share a manager, suppliers, and payroll. Blair works 440 hours in the bakery and 90 in the coffee shop, and employees work more hours than Blair in each. Tested separately, Blair materially participates in neither: the bakery falls short of 500 hours, and the coffee shop's 90 hours are too few to make it a significant participation activity under test 4. Grouped as one appropriate economic unit, they give Blair 530 hours, and the combined activity is nonpassive.

<MultipleChoice id="MCQ-TCP-00125">

Shea owns two bakeries in the same town that share a manager, suppliers, and a payroll system, properly grouped and disclosed as one activity. In 2026, Shea works 420 hours in one and 95 in the other, fewer than the employees in each, and has never materially participated in either before. How are the bakeries treated for 2026?

- Two passive activities, because Shea works 500 hours or less in each
  > This tests each bakery separately. Shea has grouped them as one activity, so the hours in both count together.
- Two nonpassive activities, under the significant participation test
  > Once grouped, the bakeries are one activity, not two. Tested separately, they would fail test 4: the 95-hour bakery is not a significant participation activity, and 420 hours is not more than 500.
- One passive activity, because the employees work more hours than Shea
  > Other people's hours matter only under the tests that compare the owner's participation with theirs. Under test 1, more than 500 hours is enough on its own.
- [o] One nonpassive activity, because Shea's 515 hours exceed 500
  > The grouped bakeries are one activity, and Shea's 420 + 95 = 515 hours meet the 500-hour test.

Two businesses that form an appropriate economic unit, here bakeries with common ownership, a shared manager, shared suppliers, and one payroll system in the same town, may be grouped as one activity under Reg. §1.469-4 if the grouping is disclosed. The material participation tests then apply to the combined activity. Shea's 515 hours exceed 500, so the activity is nonpassive under test 1. Tested separately, neither bakery would qualify, and their income or loss would be passive.

</MultipleChoice>

### Netting Passive Gains and Losses {/* #netting-passive-gains-and-losses */}

Passive income and losses from all of a taxpayer's passive activities are netted each year. A net passive gain is taxed normally. A net passive loss is **suspended** and carried forward indefinitely. The suspended loss is allocated among the activities that produced losses, so it can be released later when a specific activity is sold.

<Picture name="three-folders" />

> **Example:** Pat has three passive activities: Activity A produced a \$25,000 gain, Activity B a \$40,000 loss, and Activity C a \$10,000 gain. Net passive result: \$25,000 + \$10,000 - \$40,000 = (\$5,000). The \$5,000 net passive loss is suspended and assigned to Activity B, the only loss activity. Pat cannot deduct it against wages or portfolio income.

When more than one activity has a loss, the suspended loss is split among the loss activities in proportion to their losses for the year (Reg. §1.469-1T(f)(2)). Activities with net income get none of it, even though their income absorbed part of the losses. If Activity B had lost \$60,000 and Activity C \$20,000, B would carry three-quarters of the suspended loss and C one-quarter, and each share would be released when that activity is sold.

<MultipleChoice id="MCQ-TCP-00126">

In 2026, Kerry has three passive activities and no other passive income or loss. Activity A produces \$20,000 of net income, Activity B a \$45,000 net loss, and Activity C a \$15,000 net loss. What amount of Kerry's suspended passive loss for 2026 is allocated to Activity B?

- \$25,000
  > This nets all of Activity A's income against Activity B's loss. The suspended loss is shared by both loss activities in proportion to their losses.
- [o] \$30,000
  > The \$40,000 net passive loss is allocated by each activity's share of the \$60,000 of losses: \$40,000 × \$45,000 / \$60,000.
- \$40,000
  > This assigns the whole net loss to the activity with the larger loss. Activity C's loss carries its proportionate share.
- \$45,000
  > This is Activity B's entire loss. Activity A's income absorbed part of the losses, so only the \$40,000 net loss is suspended.

The net passive loss is \$20,000 - \$45,000 - \$15,000 = (\$40,000), and Kerry cannot deduct it against nonpassive income. It is allocated among the loss activities in proportion to their losses: \$30,000 to Activity B (45/60) and \$10,000 to Activity C (15/60). If Kerry later sells her entire interest in Activity B to an unrelated buyer in a fully taxable sale, B's \$30,000 is released, while C's \$10,000 stays suspended until Kerry has passive income or disposes of C.

```drawing
id: FIG-TCP-00162
# B has three-fourths of the losses, so three-fourths waits
text: Bars to compare. Losses of 2026: $60,000: $45,000 (activity B) and $15,000 (activity C). Suspended, after A's $20,000 of income: $40,000: $30,000 (activity B) and $10,000 (activity C).
stack max=60000 Losses of 2026: $60,000
- green 45000 $45,000 ;; Activity B
- gray 15000 $15,000 ;; Activity C
stack max=60000 Suspended, after A's $20,000 of income: $40,000
- green 30000 $30,000 ;; Activity B
- gray 10000 $10,000 ;; Activity C
```

</MultipleChoice>

#### Suspended Losses in the Next Year {/* #suspended-losses-in-the-next-year */}

A suspended loss does not wait outside the computation. Each year it goes back in as a deduction of the activity it belongs to, next to that activity's income or loss for the new year, and everything is netted again. The split is then worked out from the new amounts.

> **Example:** In 2026, Vince's three passive activities are a car wash with \$30,000 of income, a storage business with a \$60,000 loss, and a brewery with a \$40,000 loss. In 2027, the car wash earns \$35,000, and the other two break even.
>
> | | Storage | Brewery | Total |
> |---|---:|---:|---:|
> | 2026 loss | \$60,000 | \$40,000 | \$100,000 |
> | Share of the losses | 60% | 40% | 100% |
> | Absorbed by the car wash in 2026 | (18,000) | (12,000) | (30,000) |
> | **Suspended at the end of 2026** | **\$42,000** | **\$28,000** | **\$70,000** |
> | Absorbed by the car wash in 2027 | (21,000) | (14,000) | (35,000) |
> | **Suspended at the end of 2027** | **\$21,000** | **\$14,000** | **\$35,000** |
>
> The car wash's income is not taxed in either year, and none of the suspended loss belongs to the car wash. If Vince then sells his interest in the brewery to an unrelated buyer, only the brewery's \$14,000 is released.

```drawing
id: FIG-TCP-01158
# Each loss gets its share of the car wash's income
text: Vince's two loss activities in 2026. The storage business lost $60,000: $18,000 is absorbed by the car wash's income and $42,000 is suspended. The brewery lost $40,000: $12,000 is absorbed and $28,000 is suspended.
stack max=60000 Storage: $60,000
- green 18000 $18,000 ;; Absorbed
- (hatch) 42000 $42,000 ;; Suspended
stack max=60000 Brewery: $40,000
- green 12000 $12,000 ;; Absorbed
- (hatch) 28000 $28,000 ;; Suspended
```

#### Property Rented to the Owner's Business {/* #property-rented-to-the-owners-business */}

<Picture name="rents-to-itself" />

A taxpayer with suspended passive losses might try to create passive income to absorb them by renting a building to a business the taxpayer runs: the business deducts the rent against nonpassive income, and the rent, as rental income, would be passive. The **self-rental rule** of Reg. §1.469-2(f)(6) blocks this. Net rental income from property rented for use in a trade or business in which the taxpayer materially participates is treated as **nonpassive** income. A net loss from the same rental stays passive, so the rule cuts only one way.

The rule applies whatever the form of the business: a sole proprietorship, a partnership, or a corporation. It reaches only the net income from that property; the taxpayer's other rentals and passive activities are netted as usual. A client who owns both an operating business and its building should not expect the rent to free suspended losses from other passive investments.

> **Example:** Quinn owns a warehouse and leases it to Polar Inc., an S corporation in which Quinn works full time. The lease produces \$40,000 of net rental income. Quinn also has a \$25,000 loss from a limited partnership interest in Kodiak Partners and no other passive activities. The rent is nonpassive, so it cannot absorb the partnership loss: Quinn reports the \$40,000 as nonpassive income, and the whole \$25,000 loss is suspended.

The tenant decides the answer, so look there first. If Quinn leased the same warehouse to an unrelated business in which Quinn does no work, the \$40,000 would be passive: it would absorb the whole \$25,000 loss, and Quinn would report \$15,000. If the lease to Polar lost money instead, that loss would be an ordinary passive rental loss, and it would be suspended with the other one. The rule does not make the lease a bad idea, because Polar deducts the rent that Quinn reports. It only means that the rent frees no passive losses.

<MultipleChoice id="MCQ-TCP-00127">

Hayden leases a warehouse to Panda Industries, an S corporation in which Hayden owns 60% and works full time, for \$36,000 of net rental income in 2026. As a limited partner who does not materially participate, Hayden is allocated a \$45,000 loss by Kodiak Partners, which clears the basis and at-risk limits, and \$5,000 of net income by another partnership. What amount of the Kodiak loss is suspended for 2026?

- \$0
  > This deducts the whole loss, as if it were nonpassive. A limited partner who does not materially participate has a passive loss, which offsets only passive income.
- \$4,000
  > This treats the warehouse rent as passive income. Net rental income from property rented to a business in which Hayden materially participates is nonpassive.
- [o] \$40,000
  > Only the \$5,000 from the other partnership is passive income. The rent is nonpassive under the self-rental rule, so \$40,000 of the loss is suspended.
- \$45,000
  > This suspends the whole loss. The \$5,000 of income from the other partnership is passive, so it absorbs part of the Kodiak loss.

The Kodiak loss is passive, so it can offset only passive income. The warehouse rent would ordinarily be passive rental income, but Hayden materially participates in Panda Industries, the business that uses the warehouse, so the self-rental rule makes the \$36,000 nonpassive. That leaves \$5,000 of passive income from the other partnership. Hayden deducts \$5,000 of the Kodiak loss, and \$40,000 is suspended and carried forward.

```drawing
id: FIG-TCP-00163
# Rent from Hayden's own company absorbs nothing
text: Bars to compare. Income that looks passive: $5,000 (passive) and $36,000 (self-rental: not passive). The Kodiak loss: $45,000: $5,000 (used) and $40,000 (suspended).
stack max=45000 Income that looks passive
- green 5000 $5,000 ;; Passive
- gray 36000 $36,000 ;; Self-rental: not passive
stack max=45000 The Kodiak loss: $45,000
- green 5000 $5,000 ;; Used
- (hatch) 40000 $40,000 ;; Suspended
```

</MultipleChoice>

### Rental Real Estate: Two Exceptions {/* #rental-real-estate-two-exceptions */}

Rental activities are passive by definition, but two exceptions let owners of rental real estate use losses against other income.

#### Exception 1: The \$25,000 Allowance for Active Participation {/* #exception-1-the-25000-allowance-for-active-participation */}

<Picture name="rental" />

An individual who **actively participates** in a rental real estate activity may deduct up to **\$25,000** a year of rental losses against nonpassive income. Active participation is a much lower standard than material participation. It requires bona fide involvement in management decisions, such as approving tenants, setting rents, and approving repairs, and it can be met even when a property manager handles daily operations.

| Requirement | Detail |
|---|---|
| **Ownership** | At least a 10% interest (by value) in the property |
| **Active participation** | Bona fide involvement in management decisions |
| **MAGI phase-out** | The allowance is reduced by 50% of MAGI (AGI before passive losses) above \$100,000 and is gone at \$150,000 |

These amounts are fixed in the statute and not indexed. A married taxpayer filing separately who lived apart from the spouse all year gets half the allowance and half the thresholds; one who lived with the spouse at any time during the year gets none.

> **Example:** Alex owns a rental house and actively participates in its management. Alex's rental loss for the year is \$30,000, and MAGI is \$120,000. The \$25,000 allowance is reduced by 50% × (\$120,000 - \$100,000) = \$10,000, leaving \$15,000. Alex deducts \$15,000 of the rental loss against nonpassive income, and the remaining \$15,000 is suspended.

```drawing
id: FIG-TCP-00028
# The allowance is gone at $150,000 of income
text: A line chart of the rental loss allowance by modified AGI. The allowance is $25,000 up to $100,000 of MAGI, falls by 50 cents for each dollar above it, and is gone at $150,000. Alex, at $120,000, has an allowance of $15,000.
chart h=440 x=70..170 y=0..30000:10000 $ xt="100 $100, 120 $120, 150 $150" right=30
- line green 70,25000 100,25000 150,0 170,0
- dot dark 120,15000 at=124,17500 ;; Alex can deduct $15,000
- note 72,26500 ;; $25,000
small Modified AGI, in thousands
[phone]
chart h=440 x=70..170 y=0..30000:10000 $ xt="100 $100, 120 $120, 150 $150" right=20
- line green 70,25000 100,25000 150,0 170,0
- dot dark 120,15000 at=123,18500 ;; Alex: $15,000
- note 72,26500 ;; $25,000
small Modified AGI, in thousands
```

<MultipleChoice id="MCQ-TCP-00128">

Sam, who is single, owns a rental house. Sam approves tenants, sets the rent, and approves repairs, and a property manager handles daily operations. Sam's rental loss for 2026 is \$28,000, Sam's MAGI before the loss is \$110,000, and Sam has no passive income. What amount of the rental loss can Sam deduct against nonpassive income in 2026?

- \$0
  > This treats the rental as passive with no exception. Sam actively participates, a lower standard than material participation, so the \$25,000 allowance is available.
- \$15,000
  > This reduces the \$25,000 allowance by the full \$10,000 of MAGI above \$100,000. The reduction is only 50% of the excess.
- [o] \$20,000
  > The allowance is \$25,000 - 50% × (\$110,000 - \$100,000) = \$20,000, and the \$28,000 loss is larger, so Sam deducts \$20,000.
- \$25,000
  > This ignores the phase-out. The allowance shrinks once MAGI exceeds \$100,000.

Sam actively participates, so up to \$25,000 of rental loss can offset nonpassive income, reduced by 50% of MAGI above \$100,000: \$25,000 - \$5,000 = \$20,000. Sam deducts \$20,000, and the other \$8,000 is suspended until Sam has passive income or sells the house. Using a property manager does not prevent active participation, because Sam still makes the management decisions.

```drawing
id: FIG-TCP-00164
# At $110,000 of MAGI, $5,000 of the allowance is gone
text: Bars to compare. The $25,000 allowance: $20,000 (left) and $5,000 (phased out). Sam's rental loss: $28,000: $20,000 (deducted) and $8,000 (suspended).
stack max=28000 The $25,000 allowance
- gray 20000 $20,000 ;; Left
- (hatch) 5000 $5,000 ;; Phased out
stack max=28000 Sam's rental loss: $28,000
- green 20000 $20,000 ;; Deducted
- (hatch) 8000 $8,000 ;; Suspended
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00129">

Dana is married, files a separate return for 2026, and lived apart from her spouse for all of 2026. Dana owns a rental house and actively participates in managing it. Her rental loss for 2026 is \$16,000, her MAGI is \$60,000, and she has no passive income. What amount of the rental loss can Dana deduct against nonpassive income in 2026?

- \$0
  > A married taxpayer filing separately gets no allowance only if she lived with her spouse at some time during the year. Dana lived apart all year.
- \$2,500
  > This reduces the \$12,500 allowance by the full \$10,000 of MAGI above \$50,000. The reduction is 50% of the excess.
- [o] \$7,500
  > A separate filer who lived apart all year gets half the allowance and half the thresholds: \$12,500 - 50% × (\$60,000 - \$50,000).
- \$12,500
  > This halves the allowance but not the threshold. For a separate filer who lived apart, the phase-out starts at \$50,000 of MAGI, so Dana's allowance is already reduced.

A married taxpayer filing separately who lived apart from the spouse for the whole year gets a \$12,500 allowance, reduced by 50% of MAGI above \$50,000 and gone at \$75,000. Dana's allowance is \$12,500 - \$5,000 = \$7,500, so she deducts \$7,500 of the \$16,000 loss and \$8,500 is suspended. Had Dana lived with her spouse at any time in 2026, the allowance would have been zero.

```drawing
id: FIG-TCP-00165
# Filing separately cuts the allowance in half
text: A line chart of the rental loss allowance by modified AGI, for a married taxpayer who files separately and lived apart all year. The allowance is $12,500 up to $50,000 of MAGI, falls by 50 cents for each dollar above it, and is gone at $75,000. Dana, at $60,000, has an allowance of $7,500.
chart h=400 x=35..85 y=0..15000:5000 $ xt="50 $50, 60 $60, 75 $75" right=30
- line green 35,12500 50,12500 75,0 85,0
- dot dark 60,7500 at=62,9200 ;; Dana can deduct $7,500
- note 36,13300 ;; $12,500
small Modified AGI, in thousands
[phone]
chart h=420 x=35..85 y=0..15000:5000 $ xt="50 $50, 60 $60, 75 $75" right=20
- line green 35,12500 50,12500 75,0 85,0
- dot dark 60,7500 at=61.5,9600 ;; Dana: $7,500
- note 36,13300 ;; $12,500
small Modified AGI, in thousands
```

</MultipleChoice>

#### Exception 2: Real Estate Professionals {/* #exception-2-real-estate-professionals */}

<Picture name="full-time-realtor" />

A taxpayer who qualifies as a **real estate professional** under §469(c)(7) is not automatically passive in rental real estate. To qualify for the year, the taxpayer must:

1. Spend more than **750 hours** in real property trades or businesses in which the taxpayer materially participates, **and**
2. Spend **more than half** of all personal services performed during the year in those real property trades or businesses.

On a joint return, one spouse must meet both tests alone. Hours worked as an employee count as real property hours only if the taxpayer owns more than 5% of the employer.

Qualifying is only the first step: each rental is nonpassive only if the taxpayer also materially participates in it. Because meeting a material participation test for each property separately is hard, most real estate professionals elect to treat all of their rental real estate as a single activity and test material participation for the combined activity. A spouse's hours count toward material participation, even though they do not count toward the two qualifying tests.

> **Example:** Kai owns a real estate brokerage and works in it 1,600 hours a year. Kai also spends 550 hours managing three rental buildings and has elected to treat them as one activity. Kai qualifies as a real estate professional (more than 750 hours, and all of Kai's personal services are in real property businesses, which include brokerage) and materially participates in the combined rental activity (more than 500 hours). A \$60,000 rental loss is therefore nonpassive and can offset Kai's brokerage income, subject to the excess business loss limit. Kai's spouse, a full-time teacher who also works on the rentals, cannot qualify, because most of the spouse's working hours are spent teaching.

```drawing
id: FIG-TCP-00029
# Kai passes all three tests
text: Three tests for Kai. Hours in real property businesses must be more than 750, and Kai has 2,150: 1,600 in the brokerage and 550 on the rentals. More than half of all work must be in real property, and all of Kai's is. Hours on the rentals must be more than 500 to materially participate, and Kai has 550.
table Test | Needed | Kai
- Real property hours | Over 750 | __2,150__
- Share of all work | Over half | __All of it__
- Hours on rentals | Over 500 | __550__
```

<MultipleChoice id="MCQ-TCP-00130">

Which of the following taxpayers qualifies as a real estate professional for the year?

- [o] A retiree who spends 800 hours a year managing his own apartment buildings
  > He spends more than 750 hours in a real property business in which he materially participates, and that work is all of his personal services, so he meets both tests.
- A full-time accountant who spends 900 hours a year managing her rentals
  > She has more than 750 hours in real property, but her accounting practice takes most of her working time. More than half of all her personal services must be in real property businesses.
- A leasing agent who owns no stock in her employer and works 2,000 hours a year
  > Hours worked as an employee count as real property hours only if the employee owns more than 5% of the employer. She has no qualifying hours.
- A spouse who spends 400 hours on rentals while the other spouse spends 500 hours
  > On a joint return, one spouse must meet both tests alone. Neither spouse has more than 750 hours, and their hours cannot be combined to qualify.

A real estate professional must spend more than 750 hours during the year in real property trades or businesses in which the taxpayer materially participates, and those hours must be more than half of all the personal services the taxpayer performs. Only the retiree meets both: 800 hours, and no other work. Employee hours count only for a more-than-5% owner, and spouses cannot combine hours to qualify, although a spouse's hours do count toward material participation in the rentals.

</MultipleChoice>

#### Limits on the \$25,000 Allowance {/* #limits-on-the-25000-allowance */}

Two limits on the allowance are easy to miss. First, the allowance applies to the net passive loss, after passive income has absorbed what it can, not to the rental loss before netting. The year's passive income and losses are netted first, and the allowance covers what is left of the losses from rentals in which the taxpayer actively participates, up to the phased-out amount. Passive income therefore uses up rental losses before the allowance does, but it does not reduce the allowance itself.

Second, some owners can never actively participate. A limited partner is treated by statute as not actively participating in the partnership's rental real estate, however involved the partner is, and an owner of less than 10% of the property by value cannot actively participate either.

<Picture name="rental-house-repair" />

> **Example:** Rory has MAGI of \$120,000, so the allowance is \$25,000 - \$10,000 = \$15,000. Rory's rental house, which Rory actively manages, produces a \$30,000 loss, and a limited partnership interest produces \$10,000 of passive income. The passive income absorbs \$10,000 of the rental loss, leaving a \$20,000 net passive loss. The allowance covers \$15,000 of it, and \$5,000 is suspended. In all, Rory uses \$25,000 of the rental loss: \$10,000 against passive income and \$15,000 against nonpassive income.

```drawing
id: FIG-TCP-00030
# Passive income goes first, then the allowance
text: A bar of Rory's $30,000 rental loss. Passive income from a limited partnership absorbs $10,000. The allowance, $15,000 at Rory's MAGI, covers $15,000 more. The last $5,000 is suspended.
stack max=30000 Rory's rental loss: $30,000
- gray 10000 $10,000 ;; Against // passive income
- green 15000 $15,000 ;; Under the allowance
- (hatch) 5000 $5,000 ;; Suspended
```

<MultipleChoice id="MCQ-TCP-00131">

Reese's MAGI for 2026 is \$130,000. Reese owns a rental house, actively participates in managing it, and has a \$26,000 rental loss. Reese is also a limited partner in Kodiak Partners, which allocates Reese \$8,000 of income, and Reese has no other passive activities. What amount of the rental loss can Reese deduct against nonpassive income for 2026?

- \$0
  > This assumes the allowance is lost when there is passive income. Passive income is netted first, and the allowance applies to the net loss that remains.
- \$2,000
  > This reduces the \$10,000 allowance by the \$8,000 of passive income. Passive income absorbs part of the loss, but it does not reduce the allowance.
- \$8,000
  > This is the part of the loss that offsets the Kodiak income, which is passive income. The allowance then lets more of the loss offset nonpassive income.
- [o] \$10,000
  > The \$8,000 of passive income absorbs part of the loss, and the \$10,000 allowance covers \$10,000 of the \$18,000 that remains.

Passive income and losses are netted first: \$26,000 - \$8,000 = \$18,000 of net passive loss, all from the rental. At \$130,000 of MAGI, the allowance is \$25,000 - 50% × \$30,000 = \$10,000, so Reese deducts \$10,000 against nonpassive income and \$8,000 stays suspended. In all, \$18,000 of the rental loss is used in 2026: \$8,000 against the partnership income and \$10,000 against wages and other nonpassive income.

```drawing
id: FIG-TCP-00167
# The partnership's income goes first, then the allowance
text: A running total: Rental loss, $26,000; Kodiak's income, minus $8,000; allowance, minus $10,000; suspended, $8,000. The allowance is $25,000 less half of the $30,000 of MAGI above $100,000.
bridge h=360 $
- (start) Rental loss | 26000
- Kodiak's // income | -8000
- Allowance | -10000
- (total) Suspended | 8000
small The allowance is $25,000 less half of the $30,000 of MAGI above $100,000.
[phone]
table | Amount
- Rental loss | $26,000
- Kodiak's income | (8,000)
- Allowance | (10,000)
- (total) Suspended | $8,000
small The allowance is $25,000 less half of the $30,000 of MAGI above $100,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00132">

Each of the following people owns an interest in rental real estate, has MAGI of \$80,000, has a rental loss, and has no passive income. Which of them can deduct part of the loss under the \$25,000 allowance?

- [o] A 50% co-owner who approves tenants while a manager collects the rent
  > Owning at least 10% and making management decisions, such as approving tenants, is active participation, even when a manager handles daily operations.
- A 20% limited partner who approves tenants for the partnership's apartments
  > A limited partner is treated by statute as not actively participating in the partnership's rental real estate, whatever the partner does.
- A 5% co-owner of a rental house who helps set the rent
  > Active participation requires owning at least 10% of the property by value, so a 5% owner cannot actively participate.
- A married owner filing separately who lived with the spouse in March
  > A married taxpayer filing separately who lived with the spouse at any time during the year gets no allowance.

The allowance requires active participation, which in turn requires at least a 10% interest in the property and bona fide involvement in management decisions. A limited partner is treated as not actively participating, even with a large stake and real involvement, and a married taxpayer filing separately who lived with the spouse during the year gets no allowance. The 50% co-owner meets both requirements, and at \$80,000 of MAGI the full \$25,000 allowance is available.

```drawing
id: FIG-TCP-00168
# Who can use the $25,000 allowance
text: Questions in order. Do you own at least 10%? If no: The 5% co-owner: none. Are you more than a limited partner? If no: The 20% partner: none. Filing separately, did you live apart all year? If no: Lived together in March: none. At the end: The 50% co-owner: up to $25,000.
fork
- Do you own at least 10%? | No > The 5% co-owner: none
- Are you more than a limited partner? | No > The 20% partner: none
- Filing separately, did you live apart all year? | No > Lived together in March: none
- (end) The 50% co-owner: up to $25,000
```

</MultipleChoice>

### When an Activity Stops Being Passive {/* #when-an-activity-stops-being-passive */}

An owner who starts materially participating in a business, or a rental owner who becomes a real estate professional and materially participates, turns a passive activity into a nonpassive one. The losses suspended while it was passive do not become nonpassive. Under §469(f), a suspended loss from a **former passive activity** can offset the activity's own income for the current year, even though that income is now nonpassive. Any suspended loss left after that keeps its passive character: it offsets passive income from other activities, and the rest stays suspended until the activity produces more income or is sold in a fully taxable disposition. It cannot offset wages, portfolio income, or income from other nonpassive activities.

<Picture name="shopkeeper" />

So a client who begins working full time in a business with years of suspended losses uses them only as fast as the business earns income, plus any other passive income, not all at once.

> **Example:** Sky owns 40% of Grizzly Outfitters LLC and had \$50,000 of suspended passive losses from it at the end of 2025. In 2026 Sky works 1,200 hours in the business, so it is nonpassive, and Sky's share of its income is \$18,000. The suspended loss offsets that \$18,000, and the other \$32,000 remains a passive loss: it can offset passive income from Sky's other activities, but not Sky's wages.

<MultipleChoice id="MCQ-TCP-00133">

At the end of 2025, Ellis had \$36,000 of suspended passive losses from Sun Bear Sporting LLC. In 2026, Ellis works 700 hours in the business, materially participating for the first time, and Ellis's share of its income is \$20,000. Ellis also has \$8,000 of net income from a limited partnership in which Ellis does not materially participate, and \$90,000 of wages. What amount of the suspended loss can Ellis deduct for 2026?

- \$8,000
  > This lets the suspended loss offset only the other passive income. A loss from a former passive activity first offsets that activity's own income, even though the income is now nonpassive.
- \$20,000
  > This stops after the activity's own income. The \$16,000 left keeps its passive character, so it can offset the \$8,000 of passive income from the partnership.
- [o] \$28,000
  > The suspended loss offsets the \$20,000 of income from the former passive activity and then the \$8,000 of other passive income.
- \$36,000
  > This treats the suspended loss as nonpassive now that Ellis materially participates. What is left after the activity's income and other passive income cannot offset wages.

Sun Bear Sporting LLC is a former passive activity in 2026. Its suspended losses can offset its own income for the year, \$20,000, even though Ellis now materially participates. The \$16,000 left is still a passive loss, so it offsets the \$8,000 of net income from the partnership, and the last \$8,000 stays suspended. It cannot offset Ellis's wages until Sun Bear Sporting produces more income or Ellis sells the interest.

```drawing
id: FIG-TCP-00169
# The old losses meet the LLC's own income first
text: A bar. Ellis's suspended losses: $36,000: $20,000 (the LLC's income), $8,000 (partnership income) and $8,000 (suspended).
stack max=36000 Ellis's suspended losses: $36,000
- green 20000 $20,000 ;; The LLC's income
- green 8000 $8,000 ;; Partnership // income
- (hatch) 8000 $8,000 ;; Suspended
```

</MultipleChoice>

---

## Excess Business Loss Limitation (IRC §461(l)) {/* #excess-business-loss-limitation-irc-461l */}

The last hurdle applies to noncorporate taxpayers with large business losses. After the other limits, the taxpayer's total deductions from all trades or businesses may exceed total business income and gains by no more than an annual threshold, which is indexed: \$256,000 (\$512,000 for joint filers) for 2026, and \$264,000 (\$528,000 for joint filers) for 2027. The **excess business loss** is not lost. It is carried forward as part of the taxpayer's net operating loss (NOL) in the next year. Wages are not business income for this purpose, so a large business loss cannot offset a spouse's salary without limit.

OBBBA made this limit permanent (it had been scheduled to end after 2028) and reset the threshold's base, which is why the 2026 threshold is lower than the 2025 threshold of \$313,000 (\$626,000 joint).

<Picture name="empty-cafe" />

> **Example:** Sam and Robin file jointly for 2026. Sam's sole proprietorship, in which Sam materially participates, has a \$700,000 loss that clears the at-risk and passive hurdles. They have no other business income, and Robin earns \$900,000 of wages. Only \$512,000 of the loss offsets the wages. The \$188,000 excess business loss becomes an NOL carryforward to 2027.

Because the limit comes last, it sees only losses that the earlier hurdles allowed: a passive loss suspended under §469 stays out of the computation until a later year in which it is allowed. On a joint return, both spouses' business income and losses are combined. Interest, dividends, and other portfolio income are not business income, any more than wages are.

<MultipleChoice id="MCQ-TCP-00134">

Kai and Lee file jointly for 2026. Kai's sole proprietorship, in which Kai materially participates, has a \$750,000 loss that clears the basis and at-risk limits. Lee has \$600,000 of wages and a \$60,000 limited partnership loss suspended under the passive activity rules, and the couple has \$50,000 of interest income. The excess business loss threshold for joint filers is \$512,000. What is the couple's excess business loss for 2026?

- \$0
  > This lets the wages absorb the loss. Wages are not business income for §461(l), so they cannot reduce the excess business loss.
- \$188,000
  > This treats the \$50,000 of interest as business income. Interest is portfolio income, not income from a trade or business.
- [o] \$238,000
  > Kai's \$750,000 loss exceeds the \$512,000 threshold by \$238,000. Lee's passive loss is suspended under §469 before the limit applies.
- \$298,000
  > This adds Lee's \$60,000 passive loss. The excess business loss limit applies after the passive activity rules, and that loss is still suspended.

The excess business loss limit is the last hurdle, so it counts only business losses that cleared the basis, at-risk, and passive activity limits. Kai's \$750,000 loss qualifies, Lee's suspended \$60,000 does not, and the couple has no business income: wages and interest do not count. The excess over the \$512,000 threshold, \$238,000, becomes part of their NOL carryforward to 2027, and \$512,000 of the loss offsets their wages and interest in 2026.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00135">

Drew and Jesse file jointly for 2026. Drew's sole proprietorship has an \$800,000 loss that clears the basis, at-risk, and passive activity limits. Jesse has \$120,000 of ordinary business income from Polar Inc., an S corporation in which Jesse materially participates. The couple also has \$600,000 of wages and \$40,000 of qualified dividends. The excess business loss threshold is \$512,000 for joint filers and \$256,000 for others. What is the couple's excess business loss for 2026?

- \$128,000
  > This treats the \$40,000 of dividends as business income. Dividends are portfolio income, not income from a trade or business.
- [o] \$168,000
  > Drew's \$800,000 loss exceeds Jesse's \$120,000 of S corporation income plus the \$512,000 joint threshold by \$168,000.
- \$288,000
  > This leaves out Jesse's S corporation income. On a joint return, both spouses' business income and losses are combined.
- \$424,000
  > This uses the \$256,000 threshold for other filers. A married couple filing jointly uses the \$512,000 threshold.

The limit compares the couple's combined business deductions with their combined business income plus the threshold. Drew's \$800,000 loss exceeds Jesse's \$120,000 of S corporation income by \$680,000, and \$680,000 - \$512,000 = \$168,000 is the excess business loss, carried to 2027 as part of the couple's NOL. The other \$632,000 of the loss is allowed in 2026: \$120,000 offsets the S corporation income and \$512,000 offsets the wages and dividends, which are not business income and so do not reduce the excess.

</MultipleChoice>

### The Carryforward as a Net Operating Loss {/* #the-carryforward-as-a-net-operating-loss */}

An excess business loss does not carry forward as a business loss. It becomes part of the taxpayer's net operating loss, and the NOL rules of §172 take over. An NOL arising after 2020 generally cannot be carried back (farming losses are the main exception), but it carries forward indefinitely. In each later year, the NOL deduction is limited to 80% of taxable income computed without the NOL deduction and without the QBI deduction. Whatever the limit blocks carries forward again.

Two consequences follow. The NOL deduction is not counted when the next year's excess business loss is figured, so the carryforward can offset wages and investment income, subject only to the 80% limit. And because of that limit, a taxpayer with a large carryforward still reports some taxable income each year until the NOL is used up.

> **Example:** Sam and Robin's \$188,000 excess business loss from 2026 becomes an NOL carryforward to 2027. If their 2027 taxable income before the NOL deduction is \$200,000, all from Robin's wages, the deduction is limited to 80% × \$200,000 = \$160,000. They report \$40,000 of taxable income, and the other \$28,000 of NOL carries forward to 2028.

<MultipleChoice id="MCQ-TCP-00136">

Kai and Lee's \$238,000 excess business loss for 2026 became part of their NOL carryforward to 2027, and they have no other NOL. In 2027, Kai's sole proprietorship breaks even, and the couple's taxable income before any NOL deduction is \$250,000, from Lee's wages and their interest income. They have no QBI deduction. What amount of the NOL carries forward to 2028?

- [o] \$38,000
  > The 2027 NOL deduction is limited to 80% of \$250,000, or \$200,000, so \$238,000 - \$200,000 carries forward.
- \$47,600
  > This limits the deduction to 80% of the NOL, \$190,400. The 80% limit applies to taxable income computed without the NOL deduction.
- \$50,000
  > This is the couple's 2027 taxable income after the NOL deduction, not the NOL left over.
- \$238,000
  > This treats the carryforward as still limited to business income, which the couple does not have in 2027. Once it is an NOL, it can offset wages and interest, up to the 80% limit.

An excess business loss becomes part of the NOL, which carries forward indefinitely but generally cannot be carried back. The NOL deduction is limited to 80% of taxable income computed without it: 80% × \$250,000 = \$200,000. The couple deducts \$200,000, reports \$50,000 of taxable income, and carries \$38,000 to 2028. The NOL deduction is not a business deduction for §461(l), so the excess business loss limit does not apply to it again.

```drawing
id: FIG-TCP-00172
# The NOL can cover only 80% of the 2027 income
text: Bars to compare. Taxable income before the NOL: $250,000: $200,000 (covered by the NOL) and $50,000 (still taxed). The NOL: $238,000: $200,000 (used in 2027) and $38,000 (to 2028).
stack max=250000 Taxable income before the NOL: $250,000
- green 200000 $200,000 ;; Covered by the NOL
- gray 50000 $50,000 ;; Still taxed
stack max=250000 The NOL: $238,000
- green 200000 $200,000 ;; Used in 2027
- dark 38000 $38,000 ;; To 2028
```

</MultipleChoice>

### One Loss Through All Four Limits {/* #one-loss-through-all-four-limits */}

<Picture name="camp-gear" />

One loss can be stopped more than once, and each part that is stopped waits under its own limit. This example takes a single partner's loss all the way through, and then into the next year.

> **Example:** Maya, who is single, is a partner in Timberline Outfitters and works 600 hours a year in its store. Her share of its 2026 loss is \$440,000, and she also has \$400,000 of wages and \$30,000 of dividends. She contributed \$160,000 of cash and equipment with an adjusted basis of \$100,000 and a value of \$150,000. Her share of the partnership's debt is \$80,000 of a bank loan that she would have to repay and \$60,000 of an equipment loan for which no one is liable.
>
> 1. **Basis:** \$160,000 + \$100,000 + \$80,000 + \$60,000 = \$400,000, so **\$40,000** is suspended.
> 2. **At risk:** the same amounts without the equipment loan, or \$340,000, so **\$60,000** more is suspended.
> 3. **Passive activity:** Maya works more than 500 hours, so nothing is suspended.
> 4. **Excess business loss:** \$340,000 - \$256,000 = **\$84,000**, which becomes an NOL. Her wages and dividends are not business income, so they do not raise the limit.
>
> Maya deducts \$256,000, which leaves \$400,000 + \$30,000 - \$256,000 = \$174,000 of income before her other deductions.

```drawing
id: FIG-TCP-01159
# Three of the four limits stop part of Maya's loss
slide: tcp/3.6/total
text: A running total. Maya's loss is $440,000. Basis stops $40,000, the at-risk rules stop $60,000, and the excess business loss limit stops $84,000. She deducts $256,000. The passive activity rules stop nothing.
bridge h=400 $
- (start) Her loss | 440000
- Basis | -40000
- At risk | -60000
- Excess // business | -84000
- (total) green Deducted | 256000
[phone]
table Maya's loss | Amount
- Her loss | $440,000
- Stopped by basis | (40,000)
- Stopped by at risk | (60,000)
- Excess business loss | (84,000)
- (total) Deducted | $256,000
```

Clearing an early limit does not always raise the deduction. Had Maya contributed \$40,000 more in December, all \$440,000 would have cleared basis and \$380,000 would have cleared the at-risk limit. The excess business loss would then have been \$380,000 - \$256,000 = \$124,000, and she would still have deducted \$256,000.

The same is true in later years: a loss that gets past one limit meets the next.

> **Example, continued:** In 2027, Maya's share of Timberline's income is \$50,000, and nothing is distributed. Her other taxable income is \$90,000.
>
> - **Basis** rises to \$50,000, so the \$40,000 clears it.
> - **The amount at risk** also rises to \$50,000, but \$60,000 + \$40,000 = \$100,000 is now waiting there. \$50,000 clears and offsets the year's income, and \$50,000 stays suspended.
> - **The NOL** of \$84,000 offsets up to 80% × \$90,000 = \$72,000 of her other income, and \$12,000 carries to 2028.

---

## Disposition of a Passive Activity {/* #disposition-of-a-passive-activity */}

<Picture name="suitcase-opens-at-last" />

Suspended passive losses are not lost. When a taxpayer makes a **fully taxable disposition** of the **entire interest** in a passive activity to an **unrelated** party, all suspended losses from that activity are released. They first offset any gain on the sale and other passive income; the rest is treated as a nonpassive loss, deductible against any type of income.

| Type of Disposition | Treatment of Suspended Losses |
|---|---|
| **Fully taxable sale** to an unrelated party | All released and deductible against any type of income |
| **Sale to a related party** | Stay suspended until the related buyer disposes of the interest to an unrelated party |
| **Gift** | Not deductible by anyone; added to the basis of the interest the donee receives |
| **Death** | Deductible on the decedent's final return only to the extent they exceed the step-up in basis |
| **Installment sale** | Released each year in proportion to the gain recognized that year |

> **Example:** Casey has \$80,000 of suspended passive losses from a limited partnership interest in Panda Industries LP. Casey sells the entire interest to an unrelated buyer at a \$30,000 gain. The \$80,000 of losses is released: \$30,000 offsets the gain, and the remaining \$50,000 is a nonpassive loss Casey can deduct against wages, interest, or any other income.

```drawing
id: FIG-TCP-00031
# Three yeses set the suspended losses free
text: Three questions about a sale of a passive activity. Is the entire interest sold? Is the sale fully taxable? Is the buyer unrelated? If any answer is no, suspended losses stay suspended. If all are yes, all of them are released, as Casey's $80,000 was.
stairs
- Is the entire // interest sold? | No > Not released
- Is the sale // fully taxable? | No > Not released
- Is the buyer // unrelated? | No > Not released
- (end) Every suspended // loss is released
```

<MultipleChoice id="MCQ-TCP-00137">

Taylor has \$70,000 of suspended passive losses from a limited partnership interest in Kodiak Partners. In 2026, Taylor sells the entire interest to an unrelated buyer at a \$25,000 gain. For 2026, Taylor also has \$15,000 of net income from another passive activity, along with wages and interest. What amount of the released losses is treated as a nonpassive loss that offsets Taylor's wages and interest?

- [o] \$30,000
  > The \$70,000 of losses first offsets the \$25,000 gain on the sale and then the \$15,000 of income from the other passive activity. The \$30,000 left is nonpassive.
- \$45,000
  > This offsets the gain on the sale but skips the \$15,000 of income from Taylor's other passive activity, which the released losses offset before any nonpassive income.
- \$55,000
  > This offsets the other passive income but skips the \$25,000 gain on the sale, which the activity's own losses offset first.
- \$70,000
  > This treats all of the suspended losses as nonpassive. They first offset the gain on the sale and the other passive income.

A fully taxable sale of the entire interest to an unrelated party releases all \$70,000 of suspended losses. The activity's losses net with the \$25,000 gain on the sale, leaving a \$45,000 loss, which then offsets the \$15,000 of net income from Taylor's other passive activity. The remaining \$30,000 is a nonpassive loss, deductible against wages, interest, or any other income. All \$70,000 is used in 2026; the order decides only which income it offsets.

```drawing
id: FIG-TCP-00173
# Released losses meet passive income first
text: A bar. Taylor's released losses: $70,000: $25,000 (gain on the sale), $15,000 (other passive income) and $30,000 (wages and interest).
stack max=70000 Taylor's released losses: $70,000
- gray 25000 $25,000 ;; Gain on the sale
- gray 15000 $15,000 ;; Other // passive income
- green 30000 $30,000 ;; Wages and interest
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00138">

Morgan dies in 2026 owning a limited partnership interest in Panda Industries LP, with \$50,000 of suspended passive losses from the partnership. Morgan's adjusted basis in the interest is \$150,000, and its fair market value at Morgan's death is \$180,000. Morgan had no passive income in 2026. What amount of the suspended losses is deductible on Morgan's final income tax return?

- \$0
  > This treats death like a gift, where the suspended losses are added to basis and never deducted. At death, losses in excess of the basis step-up are deductible.
- [o] \$20,000
  > The suspended losses are deductible to the extent they exceed the \$30,000 step-up in basis (\$180,000 - \$150,000): \$50,000 - \$30,000.
- \$30,000
  > This is the step-up in basis, the part of the losses that is lost. The deductible part is the excess of the losses over the step-up.
- \$50,000
  > This treats death as a fully taxable sale that releases every suspended loss. The heir's stepped-up basis replaces part of them.

When a passive activity passes at death, the heir's basis steps up to the \$180,000 fair market value, \$30,000 more than Morgan's basis. That \$30,000 of suspended losses is never deducted, because the step-up already gives its benefit to the heir. The other \$20,000 is deductible on Morgan's final return against any type of income.

```drawing
id: FIG-TCP-00174
# The step-up uses up $30,000 of Morgan's losses
text: A bar. Suspended losses: $50,000: $30,000 (lost: the heir gets the step-up) and $20,000 (on the final return). The basis rises from $150,000 to $180,000 at death.
stack max=50000 Suspended losses: $50,000
- (hatch) 30000 $30,000 ;; Lost: the heir gets the step-up
- green 20000 $20,000 ;; On the final return
small The basis rises from $150,000 to $180,000 at death.
```

</MultipleChoice>

### The Same Losses, Four Ways Out {/* #the-same-losses-four-ways-out */}

<Picture name="storage-units" />

What an owner gets from suspended losses depends on who receives the interest. The facts below stay the same in every case, and only the way out changes, so the amounts can be compared.

> **Example:** Vince owns a limited partnership interest in a storage business. The interest is worth \$62,000, its adjusted basis is \$50,000, and \$42,000 of passive losses from it are suspended. The partnership has no liabilities, and Vince has no other passive income.
>
> | What Vince Does | What Happens to the \$42,000 |
> |---|---|
> | **Sells to a stranger** for \$62,000 | All of it is released: \$12,000 offsets the gain, and \$30,000 offsets any other income |
> | **Sells to his sister** for \$62,000 | \$12,000 offsets the gain, which is passive income; \$30,000 stays suspended, and it is still Vince's |
> | **Gives it to his daughter** | No one deducts it; it raises her basis to \$92,000 for a gain, but her basis for a loss is the \$62,000 value |
> | **Dies holding it** | The \$12,000 step-up in basis uses up that much; the other \$30,000 is deductible on his final return |

```drawing
id: FIG-TCP-01160
# Who gets the interest decides what Vince can deduct
text: Vince's $42,000 of suspended losses in three cases. Sold to a stranger, $12,000 covers the gain and $30,000 offsets any income. Sold to his sister, $12,000 covers the gain and $30,000 waits. If he dies holding the interest, $12,000 is lost to the step-up and $30,000 is deducted on his final return.
stack max=42000 Sold to a stranger
- gray 12000 $12,000 ;; Covers the gain
- green 30000 $30,000 ;; Offsets any income
stack max=42000 Sold to his sister
- gray 12000 $12,000 ;; Covers the gain
- (hatch) 30000 $30,000 ;; Waits
stack max=42000 Kept until he dies
- (hatch) 12000 $12,000 ;; Lost
- green 30000 $30,000 ;; On his final return
```

Each of the last three has a catch:

- **The sister.** A related party, for this rule, includes a brother or sister, a spouse, a parent or child, and a company that the seller owns more than half of. Vince deducts the \$30,000 in the year his sister sells the interest to someone who is not related to him.
- **The gift.** If the daughter sells for \$62,000, she has neither a gain nor a loss. The added basis saved her from a \$12,000 gain, and the other \$30,000 of losses helps no one. Vince would do better to sell to the stranger, deduct the losses, and give her the cash.
- **The death.** The more the interest has gained, the less is left to deduct. At a value of \$80,000, the step-up is \$30,000 and only \$12,000 is deductible. At \$100,000, the step-up is \$50,000, more than all of the losses, so nothing is.

An owner can also be only partly out:

- **Selling half to a stranger.** The gain is \$31,000 - \$25,000 = \$6,000. Vince has not sold his entire interest, so the losses are not released. The gain is passive income, though, so \$6,000 of the losses offsets it, and \$36,000 stays suspended.
- **Selling all of it for payments over several years.** If Vince reports one-third of the \$12,000 gain this year, \$4,000, then one-third of the losses is released with it: \$42,000 × 1/3 = \$14,000.

### The Donee's Basis After a Gift {/* #the-donees-basis-after-a-gift */}

<Picture name="gift-with-baggage" />

When an owner gives away an interest in a passive activity, no one deducts the suspended losses. Instead, §469(j)(6) adds them to the basis of the interest immediately before the gift, so the donee starts from the donor's adjusted basis plus the suspended losses. The losses come back as extra basis, which reduces the donee's gain on a later sale.

The general gift rules of §1015 still apply, and they cap that benefit. If the interest is worth less than the increased basis at the time of the gift, the donee's basis for figuring a **loss** is the fair market value at that date, while the basis for figuring a gain stays at the increased amount. A donee who later sells at a price between the two has neither gain nor loss. So when an activity has lost value, a gift can waste suspended losses that a fully taxable sale to an unrelated buyer would have released.

> **Example:** Jody gives a limited partnership interest with an adjusted basis of \$30,000 and \$20,000 of suspended losses to a child when the interest is worth \$60,000 and the partnership has no liabilities. The child's basis is \$30,000 + \$20,000 = \$50,000, so a later sale for \$60,000 produces a \$10,000 gain rather than \$30,000.

<MultipleChoice id="MCQ-TCP-00139">

Parker gives a limited partnership interest in Kodiak Partners to a niece. Just before the gift, Parker's adjusted basis in the interest is \$30,000, Parker has \$20,000 of suspended passive losses from it, and the interest is worth \$42,000. The partnership has no liabilities, and no gift tax is paid. What are the niece's basis in the interest for figuring a gain and her basis for figuring a loss, respectively?

- \$30,000; \$30,000
  > This ignores the suspended losses. A gift adds them to the basis of the interest, so Parker's basis is \$50,000 just before the gift.
- \$42,000; \$42,000
  > This uses fair market value for both, the rule for inherited property. A donee takes the donor's basis, limited to fair market value only for figuring a loss.
- [o] \$50,000; \$42,000
  > The suspended losses raise the basis to \$50,000, which carries over for figuring a gain. For a loss, basis is limited to the \$42,000 value at the time of the gift.
- \$50,000; \$50,000
  > This ignores the loss rule for gifts. When the value at the time of the gift is less than the donor's basis, the donee's basis for figuring a loss is that value.

Suspended passive losses on a gifted interest are not deducted by anyone. They are added to the basis of the interest immediately before the transfer: \$30,000 + \$20,000 = \$50,000, and the niece takes that basis for figuring a gain. Because the interest's \$42,000 value is less than \$50,000, her basis for figuring a loss is \$42,000. If she later sells for \$36,000, she has a \$6,000 loss, and \$8,000 of Parker's suspended losses never produces a deduction for anyone.

```drawing
id: FIG-TCP-00175
# The losses go into the niece's basis for a gain
text: A timeline. $30,000: Parker's basis. $42,000: Value: basis for a loss. $50,000: Basis for a gain. A period: $20,000 of suspended losses added.
timeline 25..55
- 30 w=420 $30,000 ;; Parker's basis
- 42 w=420 __$42,000__ ;; Value: basis for a loss
- 50 w=420 __$50,000__ ;; Basis for a gain
- span gray 30..50 $20,000 of suspended losses added
```

</MultipleChoice>

---

## Reviewing Basis Schedules and Supporting Documentation {/* #reviewing-basis-schedules-and-supporting-documentation */}

<Picture name="magnifier" />

The blueprint asks you to review an owner's basis schedules and the source documents behind them, and to confirm how a loss was split among the amounts suspended under the at-risk rules, the amounts suspended under the passive rules, and the amount allowed. Work the hurdles in the order above, carry each suspended amount under the limit that suspended it, and remember that basis and the amount at risk fall by the loss that cleared them even when a later limit suspends it. [Review Exercise: Basis Schedules](../entity-tax-compliance/reviewing-basis-schedules.md) works through a full allocation for an S corporation owner who is also a limited partner, with errors planted in the draft.

<MultipleChoice id="MCQ-TCP-00140">

Harper, a limited partner in Kodiak Partners, does not materially participate. Before the 2026 loss, Harper's outside basis is \$50,000: \$20,000 of cash contributed and a \$30,000 share of nonrecourse debt that is not qualified nonrecourse financing. For 2026, Harper has a \$65,000 ordinary loss from Kodiak and \$8,000 of net income from another passive activity. What amounts of the loss are suspended under the at-risk rules and under the passive activity rules, respectively?

- \$0; \$42,000
  > This counts the nonrecourse debt as at risk, so all \$50,000 that cleared basis would clear the at-risk limit. Nonrecourse debt that is not qualified nonrecourse financing is not at risk.
- \$15,000; \$12,000
  > This reports the \$15,000 suspended under the basis limit as the at-risk suspension. Of the \$50,000 that cleared basis, \$30,000 is suspended under §465.
- [o] \$30,000; \$12,000
  > Basis allows \$50,000, the amount at risk allows \$20,000, and the passive rules allow \$8,000 against passive income, so \$30,000 and \$12,000 are suspended.
- \$30,000; \$20,000
  > This ignores Harper's \$8,000 of income from another passive activity, which the passive loss offsets.

Work the hurdles in order. The basis limit allows \$50,000 of the \$65,000 loss and suspends \$15,000 under §704(d). The at-risk limit allows \$20,000 of that \$50,000 and suspends \$30,000 under §465. The passive activity rules let the \$20,000 offset the \$8,000 of passive income and suspend \$12,000 under §469. Harper deducts \$8,000. Basis and the amount at risk both end the year at zero, because each falls by the loss that cleared it, even though the passive rules suspended part of that loss.

```drawing
id: FIG-TCP-00176
# Three limits take their share of the $65,000 loss
text: A running total: Harper's loss, $65,000; no basis, minus $15,000; not at risk, minus $30,000; passive, minus $12,000; deducted, $8,000. Basis is $50,000, the amount at risk $20,000, and passive income $8,000.
bridge h=360 $
- (start) Harper's // loss | 65000
- No basis | -15000
- Not at risk | -30000
- Passive | -12000
- (total) Deducted | 8000
small Basis is $50,000, the amount at risk $20,000, and passive income $8,000.
[phone]
table | Amount
- Harper's loss | $65,000
- No basis | (15,000)
- Not at risk | (30,000)
- Passive | (12,000)
- (total) Deducted | $8,000
small Basis is $50,000, the amount at risk $20,000, and passive income $8,000.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| Order of limits | Basis, then at-risk, then passive activity, then excess business loss |
| Amount at risk | Cash, basis of property contributed, recourse debt, and qualified nonrecourse financing for real estate, adjusted for income, losses, and distributions |
| At-risk limitation | Loss limited to the amount at risk at year end; excess carried forward in the same activity |
| Passive activity | A business without material participation, or a rental activity (with exceptions) |
| Material participation | Any one of seven tests; the 500-hour test is the most common |
| Passive netting | Passive losses offset only passive income; a net loss is suspended and assigned to the loss activities |
| \$25,000 rental allowance | Active participation and 10% ownership; phased out between \$100,000 and \$150,000 of MAGI |
| Real estate professional | More than 750 hours and more than half of personal services in real property businesses, plus material participation in the rental |
| Excess business loss | Business losses above an indexed threshold become an NOL carryforward; permanent after OBBBA |
| Disposition | A fully taxable sale of the entire interest to an unrelated party releases all suspended losses |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00141">

In 2026, Lennon buys a rental house for \$300,000, paying \$15,000 in cash and giving the seller a \$285,000 nonrecourse note secured by the house. Lennon actively participates in managing the house, has MAGI of \$110,000, and has no passive income. The house produces a \$22,000 loss for 2026. What amount of the loss can Lennon deduct against nonpassive income, and what amount is suspended under the at-risk rules, respectively?

- \$0; \$7,000
  > This applies the at-risk limit correctly but gives no allowance. Lennon actively participates, so up to \$20,000 of rental loss can offset nonpassive income at Lennon's MAGI.
- \$15,000; \$0
  > This treats the \$7,000 as suspended under the passive rules. It never reaches them: the at-risk limit suspends it first, because Lennon has only \$15,000 at risk.
- [o] \$15,000; \$7,000
  > Only the \$15,000 of cash is at risk, so \$7,000 is suspended under §465. The \$15,000 that clears is within Lennon's \$20,000 allowance.
- \$20,000; \$0
  > This treats the seller's note as qualified nonrecourse financing. A loan from the seller never is, so it adds nothing to the amount at risk.

Qualified nonrecourse financing cannot come from the seller, so the \$285,000 note is not at risk, and Lennon's amount at risk is the \$15,000 of cash. The at-risk limit allows \$15,000 of the \$22,000 loss and suspends \$7,000 under §465. The \$15,000 then meets the passive rules: Lennon actively participates, and at \$110,000 of MAGI the allowance is \$25,000 - 50% × \$10,000 = \$20,000, so all \$15,000 offsets nonpassive income. The \$7,000 waits until Lennon's amount at risk increases.

```drawing
id: FIG-TCP-00177
# The seller's note leaves only the cash at risk
text: Bars to compare. At-risk limit on the $22,000 loss: $15,000 (the cash paid) and $7,000 (suspended). Allowance at $110,000 of MAGI: $20,000: $15,000 (deducted) and $5,000 (unused).
stack max=22000 At-risk limit on the $22,000 loss
- green 15000 $15,000 ;; The cash paid
- (hatch) 7000 $7,000 ;; Suspended
stack max=22000 Allowance at $110,000 of MAGI: $20,000
- green 15000 $15,000 ;; Deducted
- gray 5000 $5,000 ;; Unused
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00142">

None of the following owners is a real estate professional. Which of the following is passive income to its owner?

- Dividends on Panda Industries stock held in a brokerage account
  > Dividends are portfolio income, which is never passive, even though the owner does nothing to earn them.
- Income from a cottage rented by the night, where the owner works 600 hours
  > A property whose average customer use is 7 days or less is not a rental activity, so the material participation tests apply, and 600 hours meets the 500-hour test.
- Net rent from a building leased to an S corporation where the owner works full time
  > Net rental income from property rented to a business in which the owner materially participates is nonpassive under the self-rental rule.
- [o] Net rent from a house leased for a year to a tenant the owner chose
  > A rental activity is passive regardless of participation, so the rent is passive even though the owner chose the tenant.

A rental activity is passive whatever the owner's participation, unless the owner is a real estate professional who materially participates, so the year-long lease of the house produces passive income. Dividends are portfolio income. A property rented by the night is not a rental activity, so the owner's 600 hours make it nonpassive under the 500-hour test. And the self-rental rule makes net rent from property used in the owner's own business nonpassive, so it cannot absorb passive losses.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00143">

Corey owns a restaurant, a bakery, and a car wash and has not grouped them. In 2026, Corey works 300, 220, and 90 hours in them, respectively, fewer than the employees in each, and has never materially participated in any before. In which businesses does Corey materially participate for 2026?

- None of them, because Corey works 500 hours or less in each
  > This applies only the 500-hour test to each business. Under the significant participation test, hours in businesses where Corey works more than 100 hours are added together.
- Only the restaurant, where Corey works the most hours
  > Working 300 hours, fewer than the employees, meets no test by itself. The restaurant qualifies only by adding the bakery's hours under the significant participation test.
- All three, because Corey's hours total more than 500
  > Only businesses with more than 100 hours count toward the significant participation test. The car wash, at 90 hours, is not one, so it stays passive.
- [o] The restaurant and the bakery, but not the car wash
  > The restaurant and the bakery are significant participation activities, with more than 100 hours each, and together they exceed 500 hours.

A significant participation activity is a trade or business in which the taxpayer participates more than 100 hours but does not otherwise materially participate. If the hours in all of them exceed 500, the taxpayer materially participates in each (test 4). The restaurant (300 hours) and the bakery (220 hours) qualify and total 520, so both are nonpassive. The car wash, at 90 hours, is not a significant participation activity and meets no other test, so it is passive.

```drawing
id: FIG-TCP-00179
# Only businesses with over 100 hours are added up
text: Bars to compare. Together: 520 hours: 300 hours (restaurant), 220 hours (bakery) and 500 hours. Alone, and under 100 hours: 90 hours (car wash: left out).
stack max=600 Together: 520 hours
- green 300 300 hours ;; Restaurant
- green 220 220 hours ;; Bakery
- (mark) 500 500 hours
stack max=600 Alone, and under 100 hours
- gray 90 90 hours ;; Car wash: left out
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00144">

For 2026, Finley's only passive activities are Activity A, with \$10,000 of net income, Activity B, with a \$30,000 net loss, and Activity C, with a \$10,000 net loss. In 2027, Activities A and C break even, and Finley sells the entire interest in B, which has no other income or loss, to an unrelated buyer in a fully taxable sale at a \$5,000 gain. What amount of B's suspended loss is a nonpassive loss in 2027?

- \$15,000
  > This nets all of Activity A's income against Activity B's loss, leaving B \$20,000 of suspended loss. The 2026 net loss is shared by both loss activities in proportion to their losses.
- [o] \$17,500
  > Activity B carries \$22,500 of the 2026 suspended loss (\$30,000 × 30/40). The sale releases it, \$5,000 offsets the gain, and \$17,500 is nonpassive.
- \$22,500
  > This skips the gain on the sale. Released losses first offset the gain from the activity sold and other passive income, and only the rest is nonpassive.
- \$25,000
  > This assigns the whole \$30,000 suspended loss to Activity B. Activity C's loss carries its proportionate share, \$7,500, which the sale of B does not release.

The 2026 net passive loss is \$10,000 - \$30,000 - \$10,000 = (\$30,000), suspended and allocated to the loss activities in proportion to their losses: \$22,500 to B (30/40) and \$7,500 to C (10/40). The fully taxable sale of all of B to an unrelated buyer in 2027 releases B's \$22,500. It first offsets the \$5,000 gain on the sale, and Finley has no other passive income, so the remaining \$17,500 is nonpassive. C's \$7,500 stays suspended.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00145">

Sasha's only job is 1,800 hours a year as a real estate agent in a brokerage Sasha owns. Sasha also actively participates in three rental houses, each for 80 hours, fewer than a property manager, and has not elected to treat them as one activity. For 2026, the houses have a \$45,000 net loss, and Sasha has MAGI of \$130,000 and no passive income. What amount of the loss can Sasha deduct against nonpassive income?

- \$0
  > This treats the rentals as passive with no exception. Sasha actively participates, so the \$25,000 allowance, reduced for MAGI, still applies.
- [o] \$10,000
  > Sasha qualifies as a real estate professional but does not materially participate in the rentals, so they stay passive; the allowance, \$25,000 - \$15,000, covers \$10,000.
- \$25,000
  > This ignores the phase-out. At \$130,000 of MAGI, the allowance falls by 50% × \$30,000 = \$15,000.
- \$45,000
  > This treats the rentals as nonpassive because Sasha is a real estate professional. Each rental is nonpassive only if Sasha also materially participates in it, and 80 hours, less than the manager's, meets no test.

Sasha meets both real estate professional tests through the brokerage: more than 750 hours, and all of Sasha's personal services in real property businesses. That only removes the rule that rentals are passive per se. Sasha must still materially participate in each rental, and 80 hours a house, or 240 for all three even if they were combined, meets no test. The rentals stay passive, and the \$25,000 allowance for active participation, reduced by 50% of MAGI over \$100,000, lets Sasha deduct \$10,000. The other \$35,000 is suspended.

```drawing
id: FIG-TCP-00181
# Sasha passes two tests and fails the third
text: Questions in order. Over 750 hours in real property? (1,800 hours). If no: Passive. More than half of all work? (Sasha's only job). If no: Passive. Material participation in the houses? (80 hours each). If no: Passive: $10,000 allowed. At the end: Nonpassive.
fork
- Over 750 hours in real property? ;; 1,800 hours | No > Passive
- More than half of all work? ;; Sasha's only job | No > Passive
- Material participation in the houses? ;; 80 hours each | No > __Passive: $10,000 allowed__
- (end) Nonpassive
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00146">

Kendall and Ari file jointly for 2026. Kendall's sole proprietorship, in which Kendall materially participates, has a \$600,000 loss for 2026, and Kendall's amount at risk in it at year end is \$540,000. Ari earns \$700,000 of wages, and the couple has no other business income or loss. The 2026 excess business loss threshold is \$512,000 for joint filers and \$256,000 for other filers. What is the couple's excess business loss for 2026?

- [o] \$28,000
  > The at-risk limit allows \$540,000 of the loss, which exceeds the \$512,000 threshold by \$28,000.
- \$60,000
  > This is the part of the loss suspended under the at-risk rules. That amount never reaches the excess business loss limit, which applies only to losses the earlier hurdles allowed.
- \$88,000
  > This applies the excess business loss limit to the whole \$600,000 loss. The at-risk limit comes first and suspends \$60,000 before §461(l) applies.
- \$284,000
  > This uses the \$256,000 threshold for other filers. A married couple filing jointly uses the \$512,000 threshold.

The limits apply in order. Kendall has \$540,000 at risk, so \$540,000 of the \$600,000 loss clears §465 and \$60,000 is suspended in the activity until the amount at risk increases. The excess business loss is the amount by which the allowed \$540,000 exceeds business income (none) plus the \$512,000 joint threshold: \$28,000. It becomes part of the NOL carried to 2027, and \$512,000 of the loss offsets Ari's wages in 2026.

```drawing
id: FIG-TCP-00182
# The at-risk limit comes before the cap
text: A bar. Kendall's loss: $600,000: $60,000 (not at risk), $512,000 (against Ari's wages in 2026) and $28,000 (excess: to 2027).
stack max=600000 Kendall's loss: $600,000
- (hatch) 60000 $60,000 ;; Not // at risk
- gray 512000 $512,000 ;; Against Ari's wages in 2026
- green 28000 $28,000 ;; Excess: to 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00147">

In 2026, Ellery sells Ellery's entire limited partnership interest in Polar Ventures LP, which holds only land, to an unrelated buyer for payments over four years and reports the sale on the installment method. The gross profit on the sale is \$100,000, of which \$25,000 is recognized in 2026. Ellery has \$60,000 of suspended passive losses from the partnership. How much of the suspended losses is released in 2026?

- [o] \$15,000
  > On an installment sale, losses are released in the ratio of the gain recognized to the gross profit: \$60,000 × \$25,000 ÷ \$100,000.
- \$25,000
  > This releases an amount equal to the gain recognized in 2026. The release follows the ratio of the gain recognized to the gross profit, not the dollar amount of gain.
- \$45,000
  > This is the share that stays suspended. The 25% of the gross profit recognized in 2026 releases 25% of the losses, and the other 75% waits for later payments.
- \$60,000
  > This releases all the losses, as in a sale for cash. On an installment sale, they are released year by year as the gain is recognized.

An installment sale of the entire interest to an unrelated party is a qualifying disposition, but the suspended losses are released over the years the gain is recognized. The release follows the ratio of each year's recognized gain to the total gross profit. In 2026, Ellery recognizes 25% of the \$100,000 gross profit, so 25% of the \$60,000, or \$15,000, is released. The other \$45,000 is released in later years as the payments bring in the rest of the gain.

```drawing
id: FIG-TCP-00183
# A quarter of the gain frees a quarter of the losses
text: Bars to compare. Gross profit: $100,000: $25,000 (in 2026) and $75,000 (later years). Suspended losses: $60,000: $15,000 (released) and $45,000 (released later).
stack max=100000 Gross profit: $100,000
- green 25000 $25,000 ;; In 2026
- gray 75000 $75,000 ;; Later years
stack max=100000 Suspended losses: $60,000
- green 15000 $15,000 ;; Released
- gray 45000 $45,000 ;; Released later
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00148">

In 2026, Skyler sells Skyler's entire limited partnership interest in Kodiak Partners to Skyler's brother for its \$60,000 fair market value, a \$10,000 gain. Skyler has \$40,000 of suspended passive losses from the partnership and no other passive income. What amount of the suspended losses can Skyler deduct against nonpassive income for 2026?

- [o] \$0
  > A sale to a related party, such as a brother, does not release suspended losses, so they can offset only passive income, here the \$10,000 gain on the sale.
- \$10,000
  > This is the part of the suspended losses that offsets the \$10,000 gain, which is passive income. None of the losses offsets nonpassive income.
- \$30,000
  > This treats the sale as a disposition that releases the losses. A sale to a related party does not; the losses stay suspended until the brother disposes of the interest to an unrelated party.
- \$40,000
  > This releases all the losses and ignores the gain. The sale to a brother releases nothing, and even a release would first offset the \$10,000 gain.

A disposition releases suspended losses only if it is a fully taxable disposition of the entire interest to an unrelated party. A brother is a related party, so the losses are not released. The \$10,000 gain on the sale is passive income, which the suspended losses offset in the ordinary netting, and the other \$30,000 stays suspended. Skyler can use it against passive income until the brother sells the interest to an unrelated party, which releases the rest.

</MultipleChoice>
