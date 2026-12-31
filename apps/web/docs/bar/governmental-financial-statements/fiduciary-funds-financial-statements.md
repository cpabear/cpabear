---
uid: bar-fiduciary-funds-financial-statements
description: "Fiduciary funds: pension, investment, private-purpose, and custodial, with statements. Free BAR chapter with practice questions."
---

# Fiduciary Funds Financial Statements

<Picture name="locked-fund" />

Governments sometimes hold money that is not theirs to spend. A pension plan holds assets for retired employees. A county collects property taxes on behalf of school districts. A state holds unclaimed property in trust until its owners come forward. **Fiduciary funds** report these resources, which the government holds as a **trustee** or **custodian** for individuals, private organizations, or other governments.

Because these resources cannot be used for the government's own programs, they are left out of the government-wide financial statements entirely and reported in their own two statements. This chapter covers how to tell whether an activity is fiduciary, the four types of fiduciary funds, the two required statements, and how to prepare them from a trial balance.

---

## Identifying a Fiduciary Activity {/* #identifying-a-fiduciary-activity */}

GASB Statement No. 84, *Fiduciary Activities*, sets the test for when an activity is fiduciary. It turns on two questions: does the government **control** the assets, and are the assets really held for **someone else**?

1. **Control.** The government holds the assets or has the ability to direct how they are used.
2. **Held for others.** For pension and other postemployment benefit (OPEB) plans, the question is whether the plan is administered through a **qualifying trust** (contributions are irrevocable, the assets are dedicated to paying benefits, and they are legally protected from creditors). Controlled assets of such a plan are fiduciary. Assets a government sets aside for its own employees' benefits without such a trust are not fiduciary; they stay in the employer's own funds. For other activities, two conditions must both be met:
   - The assets are **not** derived from the government's own-source revenues or from its government-mandated or voluntary nonexchange transactions (such as grants). The one exception is a pass-through grant in which the government has no administrative or direct financial involvement.
   - The assets are held in a trust in which the government itself is not a beneficiary (dedicated to the beneficiaries and legally protected from the government's creditors), **or** they benefit individuals, organizations, or other governments outside the reporting entity, and the government has no **administrative involvement** (for example, monitoring eligibility or deciding how the money is spent) or **direct financial involvement** (for example, providing matching funds).

If the government uses the assets for its own programs, or is deeply involved in deciding how they are used, the activity is not fiduciary. It belongs in a governmental or proprietary fund instead.

```drawing
# GASB 84 fiduciary control-and-benefit test gate
text: Three-step decision gate under GASB Statement No. 84 to identify a fiduciary activity. Step 1 asks whether the government controls the assets (if no, the activity is not reported by this government). Step 2 asks whether the assets are held for others rather than derived from own-source revenues or own grants, except pass-through conduits (if no, report in a governmental or proprietary fund). Step 3 asks whether the assets are in a qualifying trust or benefit outsiders with no administrative or direct financial involvement (if no, report in a governmental or proprietary fund). Passing all three steps places the activity in a fiduciary fund (trust or custodial).
stairs
- Does the government // control the assets? | No > Not reported by // this government
- Held for others, not // own revenues or gifts? | No > Governmental or // proprietary fund
- Qualifying trust, or // no admin/fin. role? | No > Governmental or // proprietary fund
- (end) Fiduciary fund // (trust or custodial)
[phone]
fork branch=210
- Does the government control the assets? | No > Not reported
- Held for others (not own revenues or gifts)? | No > Gov. or prop. fund
- Qualifying trust, or no admin/financial role? | No > Gov. or prop. fund
- (end) Fiduciary fund (trust or custodial)
```

<MultipleChoice id="MCQ-BAR-00917">

Bear City deposits \$5,000,000 in a separate bank account to pay future retiree health benefits for its own employees. The account is not held in a trust: the city council can redirect the money to other uses by resolution, and the money is not protected from the city's creditors. How should Bear City report the account?

- [o] In the city's own governmental funds
  > Without a qualifying trust, resources a government sets aside for its own employees' benefits remain the government's own assets. They are not fiduciary.
- In an OPEB (employee benefit) trust fund
  > A trust fund is used only when the plan is administered through a qualifying trust: irrevocable contributions, assets dedicated to benefits, and protection from creditors. This account meets none of these.
- In a custodial fund for retiree benefits
  > A custodial fund reports assets held for someone else outside a trust. The city can spend this money on anything, so it is still the city's own.
- In a private-purpose trust fund
  > Private-purpose trust funds report trust arrangements that benefit individuals, organizations, or other governments. This money is neither in a trust nor held for others.

Under GASB Statement No. 84, pension and other postemployment benefit (OPEB) resources are fiduciary only when the plan is administered through a qualifying trust: contributions are irrevocable, the assets are dedicated to paying benefits, and they are legally protected from creditors. Bear City's account meets none of these conditions. The council can redirect the money, so the \$5,000,000 stays in the city's own funds and in its government-wide statements.

</MultipleChoice>

---

## Types of Fiduciary Funds {/* #types-of-fiduciary-funds */}

Fiduciary activities are reported in four fund types, which FAR's [Governmental Accounting](../../far/specialized-reporting/governmental-accounting.md) chapter also introduces. The first three are trust funds, used when the assets are held in a qualifying trust. Custodial funds take everything else.

| Fund Type | Purpose | Examples |
|---|---|---|
| **Pension (and other employee benefit) trust funds** | Resources held in trust for pension and OPEB plans | Defined benefit pension plans, retiree health plans |
| **Investment trust funds** | The external portion of an investment pool the government operates, held in trust | A county treasurer's pool that invests cash for school districts |
| **Private-purpose trust funds** | Other trust arrangements benefiting individuals, private organizations, or other governments | Escheat property held in trust for its owners |
| **Custodial funds** | Fiduciary activities not reported in one of the trust funds | Taxes collected for other governments; special assessment collections for debt the government is not obligated to repay |

Older materials often give a scholarship fund as the classic private-purpose trust. Under GASB 84, though, resources a government receives as donations come from voluntary nonexchange transactions, which the fiduciary activity test excludes. A scholarship fund built from gifts is therefore usually reported in a governmental fund instead: a special revenue fund, or a permanent fund when only the earnings may be spent.

Custodial funds replaced the old **agency funds** when GASB 84 took effect (fiscal years beginning after December 15, 2019). The change in name came with a change in reporting. Agency funds reported only assets and offsetting liabilities, with no net position and no operating statement. Custodial funds report net position and a statement of changes in fiduciary net position, like the trust funds.

```drawing
# Four fiduciary fund types: three qualifying trusts and custodial
text: Comparison of the four GASB 84 fiduciary fund types. Three require a qualifying trust: Pension and OPEB trust funds (employee retirement and retiree health plans), Investment trust funds (the external participants' portion of a government-operated trust investment pool), and Private-purpose trust funds (other trusts for outsiders such as escheat property, excluding donated scholarship funds). Custodial funds report all other fiduciary activities outside a trust, such as property taxes collected for school districts or conduit pass-through grants, and unlike old agency funds report net position and a statement of changes.
cards
- :shield: Pension and OPEB trust ;; Qualifying trust for employee pensions and retiree health plans
- :landmark: Investment trust ;; External participants' share of a trust investment pool
- :lock: Private-purpose trust ;; Other trusts for outsiders (such as escheat property; excludes donor gifts)
- green :wallet: Custodial funds ;; Fiduciary assets outside a trust (tax collections, conduit grants); reports net position
small All four use the economic resources focus, accrual basis, and fair value for investments
```

<MultipleChoice id="MCQ-BAR-00918">

Grizzly County's treasurer invests cash for the county and for several independent school districts in a single investment pool. The pool is administered through a trust agreement that dedicates each participant's share to that participant and protects it from the county's creditors. In which of the following funds should Grizzly County report the school districts' share of the pool?

- Custodial fund
  > A custodial fund reports fiduciary activities that are not held in a qualifying trust. This pool's external portion is held in a trust, so it goes in a trust fund.
- [o] Investment trust fund
  > The external portion of an investment pool that the government operates, held in a qualifying trust, is reported in an investment trust fund.
- Private-purpose trust fund
  > Private-purpose trust funds report other trust arrangements that benefit individuals, organizations, or other governments. The external portion of an investment pool has its own fund type.
- General fund
  > The county's own share of the pool stays in its own funds, such as the general fund, but the school districts' share belongs to them and is reported in a fiduciary fund.

The county controls the pooled assets, and the school districts' share is held for them, so the external portion is a fiduciary activity. Because it is the external portion of an investment pool held in a qualifying trust, it is reported in an investment trust fund; without such a trust, it would go in a custodial fund. The county's own share is not fiduciary and stays in its governmental or proprietary funds.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00919">

Bear City receives \$2,000,000 of gifts from residents to establish a scholarship fund. The donors require the city to keep the gifts invested permanently and to spend only the earnings, on scholarships for graduates of local high schools. City staff choose the recipients each year. In which fund should Bear City report the resources?

- Private-purpose trust fund
  > Older materials gave a scholarship fund as the classic private-purpose trust. Under GASB 84, resources a government receives as donations come from voluntary nonexchange transactions, which the fiduciary activity test excludes.
- Custodial fund
  > Custodial funds report fiduciary activities that are not held in a trust. Donated resources are not fiduciary at all, and city staff also decide who receives the earnings.
- Special revenue fund
  > A special revenue fund would fit if the donors allowed the gifts themselves to be spent on scholarships. Because only the earnings may be spent, the resources belong in a permanent fund.
- [o] Permanent fund
  > The gifts are restricted so that only the earnings may be spent, for a program that benefits the city's residents, which is what a permanent fund reports.

GASB 84 excludes from fiduciary activities the assets a government derives from its own voluntary nonexchange transactions, such as donations; the only exception is a pass-through grant in which the government has no administrative or direct financial involvement. Bear City's scholarship gifts therefore belong in a governmental fund. When the principal must be kept and only the earnings may be spent for the government's programs or its residents, that fund is a permanent fund; had the donors allowed the city to spend the gifts, it would be a special revenue fund.

</MultipleChoice>

---

## Measurement Focus and Basis of Accounting {/* #measurement-focus-and-basis-of-accounting */}

<Picture name="scale" />

All fiduciary funds use the **economic resources measurement focus** and the **accrual basis of accounting**, the same as proprietary funds and the government-wide statements. Additions are recognized when earned and deductions when incurred, and investments are generally reported at fair value.

:::warning[Critical Point]

Fiduciary funds are **never** included in the government-wide financial statements. They appear only in the fiduciary fund statements, which are a separate part of the basic financial statements. If a question asks about the government-wide statement of net position or statement of activities, fiduciary balances are excluded.

:::

```drawing
# Fiduciary funds stand completely outside the government-wide statements
text: Architectural diagram showing the boundary between primary government funds and fiduciary funds. Governmental funds (5 types) and proprietary funds (enterprise and internal service funds) roll into the government-wide Statement of Net Position and Statement of Activities. Separated by a hard reporting boundary, fiduciary funds (pension and OPEB trust, investment trust, private-purpose trust, and custodial funds) plus fiduciary component units report only in the two fiduciary fund statements (Statement of Fiduciary Net Position and Statement of Changes in Fiduciary Net Position) using the economic resources focus and accrual basis, and are excluded from the government-wide statements because their resources belong to others.
svg h=420
<rect x="20" y="20" width="864" height="380" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="48" y="66" font-weight="600">Primary Government (Own Programs)</text>
<rect x="48" y="96" width="388" height="106" rx="10" fill="none" stroke="var(--line)" stroke-width="2.5" />
<text x="242" y="140" text-anchor="middle" class="sm" font-weight="500">Gov. Funds (5)</text>
<text x="242" y="178" text-anchor="middle" class="ax sm">Modified accrual</text>
<rect x="464" y="96" width="392" height="106" rx="10" fill="none" stroke="var(--line)" stroke-width="2.5" />
<text x="660" y="140" text-anchor="middle" class="sm" font-weight="500">Proprietary Funds</text>
<text x="660" y="178" text-anchor="middle" class="ax sm">Full accrual</text>
<path d="M242 204V256M660 204V256" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M230 242L242 258L254 242M648 242L660 258L672 242" stroke="var(--text)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="48" y="264" width="808" height="110" rx="10" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="452" y="310" text-anchor="middle" font-weight="600">Government-Wide Statements</text>
<text x="452" y="350" text-anchor="middle" class="ax sm">Net Position &amp; Activities (full accrual)</text>
<path d="M920 20V400" stroke="var(--green)" stroke-width="3.5" stroke-dasharray="12 10" fill="none" />
<rect x="956" y="20" width="704" height="380" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="988" y="66" class="g" fill="var(--green)" font-weight="600">Fiduciary Activities (For Others)</text>
<text x="988" y="114" class="sm">4 Fund Types + Fiduciary CUs</text>
<text x="988" y="156" class="ax sm">Full accrual; fair value</text>
<path d="M1308 176V228" stroke="var(--green)" stroke-width="3.5" fill="none" />
<path d="M1296 214L1308 230L1320 214" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="988" y="236" width="640" height="138" rx="10" fill="none" stroke="var(--green)" stroke-width="2.5" />
<text x="1308" y="280" text-anchor="middle" class="sm" font-weight="600">Fiduciary Statements ONLY</text>
<text x="1308" y="318" text-anchor="middle" class="ax sm">Net Position &amp; Changes (Add./Ded.)</text>
<text x="1308" y="354" text-anchor="middle" class="g sm" fill="var(--green)">NEVER in Government-Wide</text>
[phone]
svg h=500 w=820
<rect x="16" y="14" width="788" height="200" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="40" y="56" font-weight="600">Primary Government Funds</text>
<text x="40" y="100" class="sm">Governmental (5) + Proprietary funds</text>
<text x="40" y="142" class="sm">Roll into Government-Wide Statements</text>
<text x="40" y="184" class="ax sm">Support the government's own programs</text>
<path d="M16 236H804" stroke="var(--green)" stroke-width="3" stroke-dasharray="10 8" fill="none" />
<rect x="16" y="260" width="788" height="224" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="40" y="302" class="g" fill="var(--green)" font-weight="600">Fiduciary Funds &amp; Fiduciary CUs</text>
<text x="40" y="346" class="sm">Full accrual; fair value</text>
<text x="40" y="388" class="sm">Net Position &amp; Changes (Add./Ded.)</text>
<text x="40" y="434" class="g sm" fill="var(--green)">Excluded from Government-Wide</text>
<text x="40" y="468" class="ax sm">Held for beneficiaries, not the govt.</text>
```

<MultipleChoice id="MCQ-BAR-00920">

Grizzly County reports a pension trust fund for its employees' retirement plan and a custodial fund for the property taxes it collects for school districts. Which basis of accounting do these funds use, and how are their balances reported in the county's government-wide statement of net position, respectively?

- [o] Accrual; excluded
  > All fiduciary funds use the economic resources measurement focus and the accrual basis, and their resources, which belong to others, are left out of the government-wide statements.
- Accrual; shown in a separate fiduciary column
  > The basis is right, but fiduciary balances never appear in the government-wide statements, not even in a column of their own. They are reported only in the fiduciary fund statements.
- Accrual; reported with business-type activities
  > Fiduciary funds share the accrual basis with proprietary funds, but they are not business-type activities. Their resources cannot be used for the county's own programs.
- Modified accrual; excluded
  > Modified accrual is the basis of governmental funds. Fiduciary funds use the accrual basis, recognizing additions when earned and deductions when incurred.

Fiduciary funds use the economic resources measurement focus and the accrual basis of accounting, the same as proprietary funds and the government-wide statements, and they generally report investments at fair value. Because their resources are held for individuals, organizations, or other governments, they are never included in the government-wide statements. They appear only in the statement of fiduciary net position and the statement of changes in fiduciary net position.

</MultipleChoice>

---

## Required Financial Statements {/* #required-financial-statements */}

Fiduciary funds present exactly **two** statements, with a column for each fiduciary fund type. Any **fiduciary component units**, such as a legally separate pension plan that is a component unit of the government, are reported in these statements together with the primary government's own fiduciary funds (see [Financial Reporting Entity](financial-reporting-entity.md)).

| Statement | What It Shows |
|---|---|
| **Statement of Fiduciary Net Position** | Assets, deferred outflows, liabilities, deferred inflows, and net position at the end of the period |
| **Statement of Changes in Fiduciary Net Position** | Additions to and deductions from net position during the period |

The statements use their own vocabulary. Inflows are **additions**, not revenues, and outflows are **deductions**, not expenses, because the resources belong to the beneficiaries.

| Statement | Section | Typical Line Items |
|---|---|---|
| Fiduciary net position | **Assets** | Cash, investments at fair value, receivables (contributions, interest), capital assets if any |
| Fiduciary net position | **Liabilities** | Accounts payable, benefits payable, refunds payable |
| Fiduciary net position | **Net position** | Restricted for pensions, restricted for OPEB, or restricted for individuals, organizations, and other governments |
| Changes in fiduciary net position | **Additions** | Employer and employee contributions, net investment income (including changes in fair value), other additions |
| Changes in fiduciary net position | **Deductions** | Benefit payments, refunds of contributions, administrative expenses |

<Picture name="four-envelopes" />

The statement of changes ends with the net increase (decrease) in fiduciary net position, then adds it to beginning net position to reach ending net position. Ending net position must equal net position on the statement of fiduciary net position.

<MultipleChoice id="MCQ-BAR-00921">

The Bear City Employees' Retirement System is a legally separate defined benefit pension plan administered through a qualifying trust. It is a fiduciary component unit of Bear City. How should Bear City report the retirement system in its basic financial statements?

- In its own column in the government-wide statements, as a discretely presented unit
  > Discrete presentation applies to component units that are not fiduciary. A fiduciary component unit is never included in the government-wide statements, because its resources belong to the plan's members.
- [o] In the fiduciary fund statements, with the city's own fiduciary funds
  > Fiduciary component units are reported in the statement of fiduciary net position and the statement of changes in fiduciary net position, together with the primary government's own fiduciary funds.
- In the governmental fund statements, as a blended component unit
  > Blending treats a component unit's resources as the primary government's own. The plan's resources are held for its members, so they are reported only in the fiduciary statements.
- In the notes only, because the plan is legally separate from the city
  > Legal separation does not keep a component unit out of the statements. The plan is part of the reporting entity, so it is reported in the statements, not just disclosed.

Fiduciary funds present two statements, a statement of fiduciary net position and a statement of changes in fiduciary net position, with a column for each fiduciary fund type. A fiduciary component unit, such as a legally separate pension plan, is reported in those statements together with the primary government's own fiduciary funds. Like the city's own fiduciary funds, it is left out of the government-wide statements entirely.

</MultipleChoice>

---

## Example: Pension Trust Fund {/* #example-pension-trust-fund */}

**Bear City Employees' Pension Trust Fund, Trial Balance, June 30, 20X7**

| Account | Debit | Credit |
|---|--:|--:|
| Cash | \$2,500,000 | |
| Investments (fair value) | 48,000,000 | |
| Accrued Interest Receivable | 350,000 | |
| Contributions Receivable (Employer) | 800,000 | |
| Accounts Payable | | \$120,000 |
| Benefits Payable | | 430,000 |
| Net Position Restricted for Pensions (July 1, 20X6) | | 44,900,000 |
| Employer Contributions | | 3,600,000 |
| Employee Contributions | | 1,800,000 |
| Net Investment Income | | 4,200,000 |
| Benefit Payments | 2,900,000 | |
| Refunds to Terminated Employees | 200,000 | |
| Administrative Expenses | 300,000 | |
| **Totals** | **\$55,050,000** | **\$55,050,000** |

To prepare the statements, sort the accounts: the asset and liability accounts go to the statement of fiduciary net position, and the addition and deduction accounts go to the statement of changes.

### Statement of Fiduciary Net Position {/* #statement-of-fiduciary-net-position */}

**Bear City Employees' Pension Trust Fund, Statement of Fiduciary Net Position, June 30, 20X7**

| | Amount |
|---|--:|
| **Assets** | |
| Cash | \$2,500,000 |
| Investments, at fair value | 48,000,000 |
| Accrued interest receivable | 350,000 |
| Contributions receivable (employer) | 800,000 |
| **Total assets** | **\$51,650,000** |
| **Liabilities** | |
| Accounts payable | \$120,000 |
| Benefits payable | 430,000 |
| **Total liabilities** | **\$550,000** |
| **Net position restricted for pensions** | **\$51,100,000** |

<MultipleChoice id="MCQ-BAR-00922">

Grizzly County administers its retiree health (OPEB) plan through a qualifying trust and reports it in an OPEB trust fund. At June 30, Year 2, the fund reports:

| Item | Amount |
|---|---:|
| Cash | \$450,000 |
| Investments, at fair value (cost, \$16,000,000) | 18,600,000 |
| Contributions receivable from the county | 700,000 |
| Accounts payable | 90,000 |
| Benefits payable | 310,000 |

What amount should the fund report as net position restricted for OPEB in its June 30, Year 2, statement of fiduciary net position?

- \$16,750,000
  > This reports the investments at cost. Fiduciary funds generally report investments at fair value, \$18,600,000.
- \$18,650,000
  > This leaves out the \$700,000 contribution receivable. Fiduciary funds use the accrual basis, so contributions legally due at year-end are assets.
- [o] \$19,350,000
  > Total assets of \$19,750,000 less total liabilities of \$400,000.
- \$19,750,000
  > This is total assets. Net position is what remains after the \$400,000 of accounts payable and benefits payable.

Net position is assets less liabilities. Assets are \$450,000 + \$18,600,000 + \$700,000 = \$19,750,000, with investments at fair value and the receivable included under the accrual basis. Liabilities are \$90,000 + \$310,000 = \$400,000. Net position restricted for OPEB is \$19,350,000, and it must equal ending net position on the statement of changes in fiduciary net position.

</MultipleChoice>

### Statement of Changes in Fiduciary Net Position {/* #statement-of-changes-in-fiduciary-net-position */}

**Bear City Employees' Pension Trust Fund, Statement of Changes in Fiduciary Net Position, Year Ended June 30, 20X7**

| | Amount |
|---|--:|
| **Additions:** | |
| Employer contributions | \$3,600,000 |
| Employee contributions | 1,800,000 |
| Net investment income | 4,200,000 |
| **Total additions** | **\$9,600,000** |
| **Deductions:** | |
| Benefit payments | \$2,900,000 |
| Refunds to terminated employees | 200,000 |
| Administrative expenses | 300,000 |
| **Total deductions** | **\$3,400,000** |
| **Net increase in fiduciary net position** | **\$6,200,000** |
| Net position restricted for pensions, beginning | 44,900,000 |
| **Net position restricted for pensions, ending** | **\$51,100,000** |

The two statements tie: \$44,900,000 + \$6,200,000 = \$51,100,000, which equals total assets of \$51,650,000 less total liabilities of \$550,000. Checking that tie is the fastest way to catch an error on an exam simulation.

```drawing
# Bear City Pension Trust Fund: $44.9M beginning to $51.1M ending net position
text: Waterfall bridge of Bear City Employees' Pension Trust Fund fiduciary net position for the year ended June 30, 20X7 (in thousands of dollars). Starting from $44,900k beginning net position, additions include $3,600k of employer contributions, $1,800k of employee contributions, and $4,200k of net investment income (total additions of $9,600k). Deductions remove $3,100k of benefit payments ($2,900k) and refunds ($200k) and $300k of administrative expenses (total deductions of $3,400k), leaving a $6,200k net increase and $51,100k ending net position restricted for pensions, tying to $51,650k assets minus $550k liabilities.
bridge h=440 $
- (start) Beginning // net position | 44,900
- green Employer // contrib. | +3,600
- green Employee // contrib. | +1,800
- green Net invest. // income | +4,200
- dark Benefits & // refunds | -3,100
- dark Admin. // expenses | -300
- (total) green Ending // net position | 51,100
small Amounts in thousands ($k); ties to Statement of Fiduciary Net Position ($51,650k assets - $550k liabilities)
[phone]
table Bear City Pension Trust Fund ($k) | Amount
- Beginning net position | $44,900
- Add: Employer contributions | +3,600
- Add: Employee contributions | +1,800
- Add: Net investment income | +4,200
- Less: Benefit payments & refunds | (3,100)
- Less: Administrative expenses | (300)
- (double) Ending net position restricted | $51,100
```

<MultipleChoice id="MCQ-BAR-00923">

Grizzly County's employees' pension trust fund reports the following for its fiscal year ended June 30, Year 2:

| Item | Amount |
|---|---:|
| Employer contributions (\$600,000 of it legally due but not yet received at June 30) | \$5,000,000 |
| Member contributions | 2,400,000 |
| Interest and dividends | 1,800,000 |
| Net increase in the fair value of investments | 2,700,000 |
| Benefit payments | 4,100,000 |
| Refunds of contributions to terminated members | 300,000 |
| Administrative expenses | 250,000 |
| Grizzly County's net pension liability, as employer, at June 30 | 12,000,000 |

What amount should the pension trust fund report as the net increase in fiduciary net position for the year?

- \$4,550,000
  > This leaves out the \$2,700,000 increase in fair value. Investments are reported at fair value, and the change is part of net investment income, an addition.
- \$6,650,000
  > This leaves out the \$600,000 of employer contributions still receivable. Fiduciary funds use the accrual basis, so contributions legally due by year-end are additions even before they are received.
- [o] \$7,250,000
  > Additions of \$11,900,000 (contributions of \$7,400,000 and net investment income of \$4,500,000) less deductions of \$4,650,000 (benefits, refunds, and administrative expenses).
- \$7,500,000
  > This leaves out the \$250,000 of administrative expenses. Administrative costs paid from the plan are deductions, like benefits and refunds.

Additions are \$5,000,000 + \$2,400,000 + \$1,800,000 + \$2,700,000 = \$11,900,000, and deductions are \$4,100,000 + \$300,000 + \$250,000 = \$4,650,000, so fiduciary net position increases by \$7,250,000. The county's \$12,000,000 net pension liability is its obligation as employer, reported in its own government-wide statements, not in the pension trust fund.

</MultipleChoice>

#### Investment Expense and Administrative Expense {/* #investment-expense-and-administrative-expense */}

<Picture name="pension-nest-egg" />

A pension plan pays two kinds of costs, and the statement of changes reports them in different places. **Investment expense** is the cost of earning investment income: fees paid to investment managers and custodians, and other investment costs that can be separated from the plan's other costs. It is not a deduction. GASB Statement No. 67 reports it within additions, as a separately displayed reduction of investment income, so net investment income is the change in the fair value of investments plus interest, dividends, and other investment income, less investment expense. **Administrative expense** covers the cost of running the plan itself, such as staff salaries, actuarial and audit fees, and office costs. It is a deduction, reported with benefit payments and refunds.

For example, Grizzly County's pension trust fund reports these investment results for a year:

| Net investment income | Amount |
|---|--:|
| Net increase in fair value of investments | \$2,000,000 |
| Interest and dividends | 1,500,000 |
| Less: investment expense (manager and custodial fees) | (300,000) |
| **Net investment income** | **\$3,200,000** |

The \$3,200,000 is the amount reported among additions. The fund also paid \$200,000 of staff and actuarial costs, which are reported among deductions as administrative expense. Reporting the \$300,000 of fees as a deduction instead would leave the net increase in fiduciary net position unchanged, but it would overstate both total additions and total deductions by \$300,000.

<MultipleChoice id="MCQ-BAR-00924">

Bear City's police and fire pension trust fund reports the following for its fiscal year ended June 30, Year 2:

| Item | Amount |
|---|---:|
| Employer contributions | \$4,000,000 |
| Member contributions | 1,500,000 |
| Interest and dividends | 1,200,000 |
| Net increase in the fair value of investments | 2,600,000 |
| Investment management and custodial fees | 350,000 |
| Actuarial, audit, and staff costs of administering the plan | 400,000 |
| Benefit payments | 3,800,000 |

What amount should the fund report as total additions in its statement of changes in fiduciary net position?

- \$4,750,000
  > This is the net increase in fiduciary net position: additions of \$8,950,000 less benefit payments of \$3,800,000 and administrative expense of \$400,000. The question asks for total additions.
- \$8,550,000
  > This also subtracts the \$400,000 of administrative costs from investment income. Only the costs of earning investment income are investment expense; the costs of running the plan are a deduction.
- [o] \$8,950,000
  > Contributions of \$5,500,000 plus net investment income of \$3,450,000 (\$1,200,000 + \$2,600,000 - \$350,000).
- \$9,300,000
  > This reports investment income gross, treating the \$350,000 of fees as a deduction. Investment expense is netted against investment income within additions.

Net investment income is the increase in fair value plus interest and dividends, less investment expense: \$2,600,000 + \$1,200,000 - \$350,000 = \$3,450,000. Total additions are \$4,000,000 + \$1,500,000 + \$3,450,000 = \$8,950,000. Deductions are benefit payments of \$3,800,000 and administrative expense of \$400,000, so fiduciary net position increases by \$8,950,000 - \$4,200,000 = \$4,750,000.

</MultipleChoice>

### Summary Journal Entries {/* #summary-journal-entries */}

The year's activity can be summarized in three entries. Contributions were received in cash except for \$800,000 still due from the employer:

```journal
Dr. Cash[a] 4,600,000
Dr. Contributions Receivable[a] 800,000
    Cr. Employer Contributions[add] 3,600,000
    Cr. Employee Contributions[add] 1,800,000
```

Net investment income includes interest and dividends plus the change in the fair value of investments. Assume \$1,600,000 was received in cash, \$350,000 of interest was accrued, and investments rose \$2,250,000 in fair value:

```journal
Dr. Cash[a] 1,600,000
Dr. Accrued Interest Receivable[a] 350,000
Dr. Investments[a] 2,250,000
    Cr. Net Investment Income[add] 4,200,000
```

Benefits, refunds, and administrative expenses were paid in cash except for the amounts still payable at year-end:

```journal
Dr. Benefit Payments[ded] 2,900,000
Dr. Refunds to Terminated Employees[ded] 200,000
Dr. Administrative Expenses[ded] 300,000
    Cr. Cash[a] 2,850,000
    Cr. Benefits Payable[l] 430,000
    Cr. Accounts Payable[l] 120,000
```

<MultipleChoice id="MCQ-BAR-00925">

Bear City's pension trust fund pays retirees their June benefits on the third business day of July. At June 30, Year 2, the end of the fund's fiscal year, it owed retirees \$250,000 of June benefits. What entry should the pension trust fund record at June 30, Year 2?

- Debit pension expense and credit net pension liability
  > These accounts belong to Bear City as the employer, in its government-wide statements. The pension trust fund reports the plan's own additions, deductions, assets, and liabilities.
- Debit net position and credit benefits payable
  > The liability is right, but benefits reduce net position through the statement of changes, where they are reported as deductions. Charging net position directly would leave them out of the year's deductions.
- No entry until the benefits are paid in July
  > This is the cash basis. Fiduciary funds use the accrual basis, so benefits owed at year-end are deductions of the year in which they are due.
- [o] Debit benefit payments and credit benefits payable
  > The fund owes the June benefits at June 30, so under the accrual basis it records a deduction for benefit payments and a liability for benefits payable.

Fiduciary funds use the accrual basis, so deductions are recognized when incurred. The June benefits are a deduction of the year ended June 30, Year 2, and a liability at that date:

```journal
Dr. Benefit Payments[ded] 250,000
    Cr. Benefits Payable[l] 250,000
```

When the fund pays in July, it debits benefits payable and credits cash, with no further deduction. Pension expense and the net pension liability are Bear City's accounts as employer, reported in its government-wide statements, not in the plan.

</MultipleChoice>

### The Plan's Net Pension Liability {/* #the-plans-net-pension-liability */}

<Picture name="retired" />

The pension trust fund's statements show what the plan owns and what it owes now, such as benefits already due. They do not show a liability for the benefits members have earned that will be paid in the future. That obligation is measured actuarially as the **total pension liability**: the present value of projected benefit payments attributable to members' past service. The plan's **fiduciary net position**, from its statement of fiduciary net position, is what it has set aside to pay those benefits. The total pension liability less the fiduciary net position is the **net pension liability**.

Under GASB Statement No. 67, a single-employer or cost-sharing plan reports the net pension liability in its notes, not on the face of its statements. The notes show the total pension liability, the fiduciary net position, the net pension liability, and the fiduciary net position as a percentage of the total pension liability. For example, if Bear City's plan, with fiduciary net position of \$51,100,000, has a total pension liability of \$70,000,000, the notes report a net pension liability of \$18,900,000, and fiduciary net position is 73% of the total pension liability (\$51,100,000 / \$70,000,000).

<Picture name="piggybank" />

A single-employer plan also presents 10-year schedules as RSI: changes in the net pension liability; its components and related ratios, including the net pension liability as a percentage of covered payroll; actual contributions compared with actuarially determined contributions, when those are calculated; and the annual money-weighted rate of return on plan investments, net of investment expense. The net pension liability itself is reported by Bear City as employer, in its government-wide statements.

<MultipleChoice id="MCQ-BAR-00926">

Grizzly County is the only employer in its employees' defined benefit pension plan, which it reports in a pension trust fund. At June 30, Year 2, the plan reports investments at fair value of \$72,000,000 (cost, \$66,000,000), other assets of \$4,500,000, and liabilities of \$1,500,000. The actuary measures the total pension liability at \$90,000,000, and covered payroll for the year was \$30,000,000. What amount should the plan disclose as the net pension liability in its notes?

- \$0
  > The plan's statements report no liability for benefits to be paid in the future, but its notes disclose the net pension liability, measured from the total pension liability.
- \$13,500,000
  > This subtracts total assets of \$76,500,000 rather than fiduciary net position. The plan's \$1,500,000 of liabilities reduce the resources available to pay benefits.
- [o] \$15,000,000
  > Total pension liability of \$90,000,000 less fiduciary net position of \$75,000,000.
- \$21,000,000
  > This measures fiduciary net position with investments at cost. The plan reports investments at fair value, so fiduciary net position is \$75,000,000, not \$69,000,000.

Fiduciary net position is assets less liabilities: \$72,000,000 + \$4,500,000 - \$1,500,000 = \$75,000,000, with investments at fair value. The net pension liability is the total pension liability less fiduciary net position: \$90,000,000 - \$75,000,000 = \$15,000,000. The notes also report fiduciary net position as 83.3% of the total pension liability, and the RSI shows the net pension liability as 50% of covered payroll (\$15,000,000 / \$30,000,000).

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00927">

Bear City's single-employer defined benefit pension plan is reported in a pension trust fund. Which of the following does the plan present as required supplementary information?

- A 10-year schedule of the employer's pension expense
  > Pension expense is the employer's measure, which Bear City reports in its own statements. The plan's RSI tracks the net pension liability, contributions, and investment returns.
- A budgetary comparison schedule for the pension trust fund
  > Budgetary comparisons are required only for the general fund and major special revenue funds with legally adopted annual budgets.
- A 10-year schedule of plan investments at historical cost
  > Plan investments are generally reported at fair value, and no RSI schedule reports them at cost.
- [o] A 10-year schedule of money-weighted investment returns
  > GASB Statement No. 67 requires a 10-year schedule of the annual money-weighted rate of return on plan investments, net of investment expense, as RSI.

A single-employer plan presents 10-year RSI schedules of changes in the net pension liability, of the components of the net pension liability and related ratios, of actual and actuarially determined contributions when those are calculated, and of the annual money-weighted rate of return on plan investments. Pension expense belongs to the employer, and budgetary comparisons cover only the general fund and major special revenue funds.

</MultipleChoice>

---

## Custodial Fund Example {/* #custodial-fund-example */}

**Bear County** collects property taxes for three school districts. During the year it collects \$12,000,000 and distributes \$11,500,000 to the districts.

```journal
Dr. Cash[a] 12,000,000
    Cr. Additions: Property Tax Collections for Other Governments[add] 12,000,000
```

```journal
Dr. Deductions: Payments of Property Tax to Other Governments[ded] 11,500,000
    Cr. Cash[a] 11,500,000
```

At year-end the fund holds \$500,000. How it is reported depends on whether the county is already obligated to pay it. Under GASB 84, a liability to the beneficiaries is recognized when an event has occurred that **compels** the government to disburse the resources, such as a demand for payment or the absence of any further condition the beneficiary must meet. If the districts are entitled to the \$500,000 now, the county reports a liability (due to other governments) and no net position. If the amount is not yet payable, it is reported as net position restricted for other governments.

Custodial funds that normally hold resources for three months or less may report their additions and deductions in total, as one line each, rather than in detail.

<MultipleChoice id="MCQ-BAR-00928">

Grizzly County's custodial fund, which held nothing at the start of the year, collected \$9,000,000 of property taxes for two independent school districts and remitted \$8,200,000. Of the \$800,000 held at year-end, the districts had requested \$500,000, which was due to them. The other \$300,000 will be released when they file disbursement requests. What amount, if any, should the fund report as net position restricted for other governments at year-end?

- \$0
  > This treats the custodial fund like the old agency fund, which reported only assets and offsetting liabilities. Under GASB 84, a liability arises only when an event compels the county to pay.
- [o] \$300,000
  > The \$300,000 will not be paid until the districts file requests, so nothing yet compels the county to pay it, and it is net position. The \$500,000 already requested is a liability.
- \$500,000
  > This reverses the two amounts. The districts' request for the \$500,000 is the event that makes it a liability; the \$300,000 still waits on their requests.
- \$800,000
  > This reports everything held as net position. The districts have demanded \$500,000, so the county must report it as a liability, due to other governments.

Under GASB 84, a fiduciary fund recognizes a liability to its beneficiaries when an event has occurred that compels the government to disburse the resources: a demand for payment, or the absence of any further action, approval, or condition the beneficiary must meet. The districts' request makes the \$500,000 a liability. The \$300,000 still depends on the districts filing requests, so it is net position restricted for other governments. The statement of changes in fiduciary net position reports additions of \$9,000,000 and deductions of \$8,700,000, the amounts paid plus the amount now due.

</MultipleChoice>

### Special Assessment Debt {/* #special-assessment-debt */}

<Picture name="government" />

Governments sometimes build improvements, such as sidewalks or sewer lines, that benefit a limited group of property owners, and finance them with **special assessment bonds** repaid from assessments levied on those owners. Under GASB Statement No. 6, how the debt is reported depends on whether the government is **obligated in some manner** for it.

A government is obligated in some manner unless one of two things is true: it is prohibited (by constitution, statute, ordinance, or contract) from assuming the debt if property owners default, or it is not legally liable for the debt and has given no indication that it will or may honor the debt in a default. When it is obligated in some manner, the debt is treated as its own: it reports the liability with its other long-term debt in the government-wide statements and accounts for the debt service in a debt service fund.

When the government is not obligated in any manner, it acts only as an agent for the property owners and the bondholders. It collects the assessments and pays the bondholders through a **custodial fund**, and it reports no liability for the debt. The notes disclose the amount of the debt and the fact that the government is not liable for it. The construction itself is reported like the government's other capital projects, usually in a capital projects fund, where the source of the money is described as a contribution from property owners rather than bond proceeds.

<Picture name="statehouse" />

For example, Bear City issues \$2,000,000 of special assessment bonds to pave streets in a new subdivision, and city law prohibits it from paying the bonds if owners default. The city reports no liability for the bonds, collects the assessments and pays the bondholders through a custodial fund, and reports the \$2,000,000 in a capital projects fund as a contribution from property owners.

<MultipleChoice id="MCQ-BAR-00929">

Grizzly County issues \$3,000,000 of special assessment bonds for sidewalks, payable only from assessments on the benefited property owners. The county is not legally liable for the bonds and has given no indication that it will pay if owners default. What amount of the debt should the county report as a liability in its government-wide statements, and in which fund should it report collecting the assessments and paying the bondholders, respectively?

- [o] \$0; custodial fund
  > The county is not obligated in any manner, so it reports no liability and acts as an agent, collecting and paying through a custodial fund.
- \$0; debt service fund
  > No liability is right, but a debt service fund reports the government's own debt service. When the government is not obligated in any manner, it collects and pays as an agent, in a custodial fund.
- \$3,000,000; custodial fund
  > The custodial fund is right, but the county reports no liability for debt it is not obligated in any manner to repay. The notes disclose the debt instead.
- \$3,000,000; debt service fund
  > This is the treatment when the government is obligated in some manner. Grizzly County is not legally liable and has given no indication that it will pay, so it is not obligated in any manner.

Under GASB Statement No. 6, a government that is not obligated in any manner for special assessment debt reports no liability for it. It collects the assessments and pays the bondholders through a custodial fund, and its notes disclose the \$3,000,000 of debt and the fact that the county is not liable for it. The sidewalk construction is reported in a capital projects fund, with the money described as a contribution from property owners rather than bond proceeds.

</MultipleChoice>

---

## What Fiduciary Funds Do Not Include {/* #what-fiduciary-funds-do-not-include */}

| Item | Correct Fund or Reporting |
|---|---|
| The government's own contributions to its employees' pension plan (the employer side) | Expenditure in the governmental fund; pension expense and net pension liability in the government-wide statements |
| Internal service fund resources | Proprietary funds |
| Taxes collected for the government's own use | General fund or a special revenue fund |
| Pass-through grants in which the government has administrative or direct financial involvement | Governmental fund, usually a special revenue fund |
| Resources held in trust for the government's own programs | Special revenue fund, or a permanent fund if only the earnings may be spent |

<MultipleChoice id="MCQ-BAR-00930">

Grizzly County's accountant has listed these resources as candidates for the county's fiduciary fund statements at year-end:

| Item | Net resources |
|---|---:|
| Pension plan for county employees, administered by the county through a qualifying trust | \$40,000,000 |
| School districts' share of the county's investment pool, held in a qualifying trust | 12,000,000 |
| The county's own share of the same investment pool | 8,000,000 |
| A federal grant the county passes to nonprofits that it selects and monitors | 2,000,000 |
| An endowment whose earnings, by the donor's terms, maintain county parks | 3,000,000 |

What total fiduciary net position should Grizzly County report?

- [o] \$52,000,000
  > Only the pension plan (\$40,000,000) and the school districts' share of the pool (\$12,000,000) are held for others in qualifying trusts.
- \$54,000,000
  > This adds the pass-through grant. Because the county selects and monitors the recipients, it has administrative involvement, so the grant belongs in a governmental fund.
- \$55,000,000
  > This adds the park endowment. Its earnings support the county's own program, so it is a permanent fund, not a fiduciary fund.
- \$60,000,000
  > This adds the county's own share of the investment pool. Only the external participants' share is fiduciary; the county's share stays in its own funds.

Fiduciary funds report resources a government holds for others. The pension plan belongs in a pension trust fund and the school districts' share of the pool in an investment trust fund, for a total of \$52,000,000. The county's own share of the pool stays in the funds that own it. A pass-through grant is fiduciary only when the government has no administrative or direct financial involvement, so this one goes in a governmental fund, usually a special revenue fund. Resources held for the government's own programs, where only the earnings may be spent, belong in a permanent fund.

</MultipleChoice>

### Pass-Through Grants {/* #pass-through-grants */}

<Picture name="city-safety-hub" />

A **pass-through grant** is one a government receives and then passes to, or spends on behalf of, a secondary recipient, such as a state grant that a city passes on to a library district. GASB Statement No. 24 decides how the city reports it by asking whether the city is involved in the program beyond handing over the cash.

| Type of involvement | Examples |
|---|---|
| **Administrative involvement** | Monitoring secondary recipients for compliance with program requirements; choosing eligible recipients or projects, even with criteria set by the grantor; having discretion over how the money is allocated |
| **Direct financial involvement** | Paying some program costs under a matching requirement; being liable for disallowed costs |

If the city has either kind of involvement, the grant is its own: it recognizes the grant as revenue and the payments to the secondary recipient as expenditures (expenses in a proprietary fund), usually in a special revenue fund. If it has neither, it is only a **cash conduit**. The grant is then a fiduciary activity, reported as additions and deductions in a custodial fund.

<Picture name="forecast-hedge-shield" />

For example, Bear City receives a \$1,000,000 state grant for the Bear Valley Library District, an independent government that the state has already selected. The city must forward the money within 30 days, does not monitor how the district spends it, and is not liable if the state later disallows any costs. The city is a cash conduit, so it reports \$1,000,000 of additions and \$1,000,000 of deductions in a custodial fund. Had the city chosen the district from several applicants, or been liable to the state for disallowed costs, it would report \$1,000,000 of grant revenue and \$1,000,000 of expenditures in a special revenue fund.

<MultipleChoice id="MCQ-BAR-00931">

Bear City receives a \$1,500,000 federal grant to pass to an independent transit district that the federal agency selected. The city does not monitor the district, match the grant, or have discretion over the money, but the grant agreement makes it liable for any costs later disallowed. How should Bear City report the grant?

- As additions and deductions in a custodial fund
  > This is the treatment for a cash conduit. Liability for disallowed costs is direct financial involvement, so the city is more than a conduit.
- As additions and deductions in a private-purpose trust fund
  > A grant with direct financial involvement is not a fiduciary activity at all. Even a cash conduit grant, which is not held in a trust, would go in a custodial fund.
- As a liability in the general fund, with no revenue
  > This treats the grant as money owed to the district. Once the city has direct financial involvement, the grant is its own revenue, and passing it on is an expenditure.
- [o] As revenue and expenditures in a governmental fund
  > Being liable for disallowed costs is direct financial involvement, so the grant is the city's own: grant revenue, and expenditures when the money is passed to the district.

Under GASB Statement No. 24, a pass-through grant is reported as revenue and expenditures unless the government is only a cash conduit, with neither administrative nor direct financial involvement. Direct financial involvement includes matching requirements and liability for disallowed costs. Bear City has no administrative involvement, but its liability for disallowed costs is direct financial involvement, so it reports \$1,500,000 of grant revenue and \$1,500,000 of expenditures, usually in a special revenue fund.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00932">

During the year, Grizzly County received the following resources that it passed on to others:

| Resource | Amount |
|---|---:|
| Property taxes collected for independent school districts | \$6,000,000 |
| State aid for the Grizzly Fire District, an independent government the state selected, forwarded within 10 days; the county has no monitoring duties, matching requirement, or liability for disallowed costs | 800,000 |
| Federal grant passed to nonprofit organizations that the county selects and monitors | 500,000 |

What total additions should Grizzly County report in its custodial fund for the year?

- \$6,000,000
  > This leaves out the state aid. The county is only a cash conduit for it, with no administrative or direct financial involvement, so it is a fiduciary activity reported in the custodial fund.
- \$6,500,000
  > This swaps the two grants. The county selects and monitors the nonprofits, so the federal grant is its own; the state aid, for which it is only a conduit, belongs in the custodial fund.
- [o] \$6,800,000
  > The property taxes collected for other governments plus the state aid for which the county is only a cash conduit: \$6,000,000 + \$800,000.
- \$7,300,000
  > This includes the federal grant. Selecting and monitoring the recipients is administrative involvement, so the county reports that grant as revenue and expenditures in a governmental fund.

Taxes collected for other governments are a typical custodial activity. A pass-through grant is fiduciary only when the government is a cash conduit, with neither administrative nor direct financial involvement, which describes the \$800,000 of state aid. The \$500,000 federal grant involves selecting and monitoring recipients, which is administrative involvement, so it is reported as revenue and expenditures in a governmental fund. Custodial fund additions are \$6,000,000 + \$800,000 = \$6,800,000.

</MultipleChoice>

---

## Summary {/* #summary */}

| Characteristic | Pension Trust | Investment Trust | Private-Purpose Trust | Custodial |
|---|---|---|---|---|
| **Beneficiary** | Plan members and their beneficiaries | External pool participants | Individuals, private organizations, other governments | Individuals, organizations, other governments |
| **Measurement focus** | Economic resources | Economic resources | Economic resources | Economic resources |
| **Basis of accounting** | Accrual | Accrual | Accrual | Accrual |
| **In government-wide statements?** | No | No | No | No |
| **Statement of fiduciary net position?** | Yes | Yes | Yes | Yes |
| **Statement of changes in fiduciary net position?** | Yes | Yes | Yes | Yes (since GASB 84) |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00933">

Bear City's employees participate in a cost-sharing multiple-employer pension plan that the state retirement system administers through a qualifying trust. The city contributes to the plan but does not hold its assets and cannot direct their use. How, if at all, should Bear City report the assets in its own fiduciary fund statements?

- In a pension trust fund, for its own employees' share
  > A qualifying trust is not enough by itself. A government reports plan assets in a pension trust fund only when it controls them, by holding them or directing their use.
- [o] Not at all, because the city does not control the assets
  > Control is the first test of a fiduciary activity. The state retirement system holds and directs the assets, so they are not a fiduciary activity of the city.
- In a custodial fund, because the plan is outside the city
  > A custodial fund also requires control of the assets. The city only pays contributions; it never holds or directs the plan's resources.
- In an investment trust fund, as a participant in a pooled plan
  > Investment trust funds report the external portion of an investment pool that the government itself operates. The city does not operate this plan.

GASB 84's first test is control: the government must hold the assets or be able to direct their use. Bear City does neither, so the plan's assets are not a fiduciary activity of the city, whatever its proportionate share; the state retirement system reports the plan. As an employer, Bear City reports its proportionate share of the plan's net pension liability in its government-wide statements, and the contributions it pays as expenditures in its governmental funds.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00934">

Grizzly County once reported the sales taxes it collects for the towns within the county in an agency fund. Under current GASB standards, it reports the activity in a custodial fund. Which of the following describes a change in how the activity is reported?

- It now appears in the government-wide statements
  > Fiduciary activities, including custodial funds, are never included in the government-wide statements.
- It now uses the modified accrual basis of accounting
  > Custodial funds, like all fiduciary funds, use the economic resources measurement focus and the accrual basis.
- [o] It now has a statement of changes in fiduciary net position
  > Agency funds had no operating statement. Custodial funds report net position and a statement of changes in fiduciary net position, like the trust funds.
- It now reports only assets and the liabilities that offset them
  > This describes the old agency fund. GASB 84 replaced that format with net position and a statement of changes.

GASB 84 replaced agency funds with custodial funds and changed their reporting. Agency funds reported only assets and offsetting liabilities, with no net position and no operating statement. Custodial funds report net position, restricted for the towns until an event compels the county to pay, and a statement of changes in fiduciary net position with additions and deductions. Like all fiduciary funds, they use the accrual basis and stay out of the government-wide statements.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00935">

Bear City's OPEB trust fund reports the following for its fiscal year ended June 30, Year 2:

| Item | Amount |
|---|---:|
| Total assets at June 30, Year 2, including investments at fair value of \$28,000,000 (cost, \$25,000,000) | \$30,000,000 |
| Total liabilities at June 30, Year 2 | 600,000 |
| Total additions for the year | 7,500,000 |
| Total deductions for the year | 4,100,000 |

What amount was the fund's net position restricted for OPEB at July 1, Year 1?

- \$21,900,000
  > This subtracts the year's additions from ending net position but does not add back the deductions. Beginning net position is ending net position less the net increase of \$3,400,000.
- [o] \$26,000,000
  > Ending net position of \$29,400,000 less the net increase of \$3,400,000.
- \$26,600,000
  > This starts from total assets. Ending net position is assets less the \$600,000 of liabilities, or \$29,400,000.
- \$32,800,000
  > This adds the net increase to ending net position instead of subtracting it.

The two statements tie: beginning net position plus the net increase equals ending net position on the statement of fiduciary net position. Ending net position is \$30,000,000 - \$600,000 = \$29,400,000, with investments already at fair value. The net increase is \$7,500,000 - \$4,100,000 = \$3,400,000. Beginning net position is \$29,400,000 - \$3,400,000 = \$26,000,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00936">

During the fiscal year ended June 30, Year 2, the fair value of the investments held by Bear City's pension trust fund fell by \$900,000. The fund sold no investments during the year, and it received \$1,100,000 of interest and dividends in cash. What entry should the fund record for the decline in fair value?

- Debit administrative expenses; credit investments
  > Administrative expenses are the costs of running the plan. A change in the fair value of investments is part of net investment income.
- Debit net position restricted for pensions; credit investments
  > The decline reduces net position, but through the statement of changes, as part of net investment income. Charging net position directly would leave it out of the year's additions.
- No entry until the investments are sold
  > This waits for a realized loss. Fiduciary funds report investments at fair value, so the decline is recognized now, whether or not the investments are sold.
- [o] Debit net investment income; credit investments
  > The change in fair value is part of net investment income. A decline reduces it and reduces the carrying amount of the investments.

Fiduciary funds generally report investments at fair value, and net investment income includes the net increase or decrease in fair value along with interest and dividends. The entry is:

```journal
Dr. Net Investment Income[add] 900,000
    Cr. Investments[a] 900,000
```

With the \$1,100,000 of interest and dividends, net investment income for the year is \$200,000, reported among additions.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00937">

Bear County's custodial fund reports the sales taxes it collects for the towns within the county. The county normally remits each month's collections to the towns within 15 days of receiving them. How may the county present the fund's additions and deductions in its statement of changes in fiduciary net position?

- [o] As one total for additions and one total for deductions
  > Custodial funds that normally hold resources for three months or less may report additions and deductions in total, as one line each.
- Only as assets and offsetting liabilities, with no such statement
  > This was the old agency fund format. Since GASB 84, custodial funds present a statement of changes in fiduciary net position.
- As revenues and expenditures in the county's general fund
  > The taxes belong to the towns, not the county, so they are a fiduciary activity reported in a custodial fund, not the county's own revenues.
- Only in the notes, without a statement of changes
  > Custodial funds present a statement of changes, like the trust funds. The short holding period affects only how much detail it shows.

Since GASB 84, custodial funds present a statement of changes in fiduciary net position. When the resources are normally held for three months or less, the fund may report its additions and deductions in total, as one line each, rather than in detail. The county's 15-day holding period qualifies.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00938">

Bear City's general fund pays the city's required employer contributions of \$3,000,000 for the year to the city's employees' pension trust fund. How should the general fund and the pension trust fund report the payment, respectively?

- Pension expense; addition
  > Pension expense is reported in the government-wide statements, measured under the employer standards. The general fund uses the modified accrual basis and reports an expenditure.
- Transfer out; transfer in
  > The contribution pays the city's pension cost as employer; it is not a transfer between the city's own funds. The plan reports it as employer contributions.
- Expenditure; revenue
  > The general fund side is right, but fiduciary funds report additions, not revenues, because the resources belong to the plan's members.
- [o] Expenditure; addition
  > The general fund reports the employer's contribution as an expenditure, and the pension trust fund reports it as employer contributions among additions.

The two sides of the same payment are reported in different places. As employer, Bear City's general fund reports the \$3,000,000 contribution as an expenditure; in the government-wide statements, the city's pension expense and net pension liability are measured under the employer standards. The pension trust fund reports the \$3,000,000 as employer contributions, an addition, because fiduciary funds report additions and deductions rather than revenues and expenses.

</MultipleChoice>
