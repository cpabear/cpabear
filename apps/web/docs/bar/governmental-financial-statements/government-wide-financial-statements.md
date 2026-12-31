---
uid: bar-government-wide-financial-statements
description: "The statement of net position and statement of activities, prepared from trial balances. Free BAR chapter with practice questions."
---

# Government-Wide Financial Statements

<Picture name="government" />

Fund statements tell readers whether a government lived within this year's resources. They do not show whether the government as a whole is better or worse off: they leave out its roads and buildings, its long-term debt, and its pension liability. The **government-wide financial statements**, required by GASB Statement No. 34, fill that gap. They report the whole government, other than its fiduciary activities, on the **economic resources measurement focus** and the **full accrual basis of accounting**, much as a business would.

The BAR section tests the concepts behind these statements and asks you to prepare both of them from trial balances. This chapter explains what the statements include, how they are measured, the format of the statement of net position and the statement of activities, and then works through a preparation example.

---

## Overview and Purpose {/* #overview-and-purpose */}

| Feature | Government-Wide Statements | Governmental Fund Statements |
|---|---|---|
| Measurement focus | Economic resources | Current financial resources |
| Basis of accounting | Full accrual | Modified accrual |
| Capital assets | Reported and depreciated | Not reported |
| Long-term liabilities | Reported | Not reported |
| Scope | All activities except fiduciary | Individual funds |

There are two government-wide statements:

| Statement | Purpose |
|---|---|
| **Statement of Net Position** | Reports assets, deferred outflows of resources, liabilities, deferred inflows of resources, and net position at the end of the year |
| **Statement of Activities** | Reports expenses and program revenues by function, to show the net cost of each, and then the general revenues that cover those costs |

```mermaid
flowchart TD
    A["Government-wide<br/>financial statements"] --> B["Statement of<br/>Net Position"]
    A --> C["Statement of<br/>Activities"]
    B --> D["Assets + Deferred outflows<br/>- Liabilities - Deferred inflows<br/>= Net position"]
    C --> E["Expenses - Program revenues<br/>= Net (expense) revenue<br/>+ General revenues and other items<br/>= Change in net position"]
```

---

## Activities Reported {/* #activities-reported */}

The government-wide statements are organized in **columns** by type of activity:

| Column | Description | Included |
|---|---|---|
| **Governmental activities** | Financed mainly by taxes, intergovernmental revenues, and other nonexchange revenues | General, special revenue, debt service, capital projects, and permanent funds, plus most internal service funds |
| **Business-type activities** | Financed mainly by fees charged to external users | Enterprise funds |
| **Total primary government** | Governmental plus business-type activities | Required |
| **Discretely presented component units** | Legally separate entities reported apart from the primary government | Each major component unit in its own column, or a total column supported by combining statements (GASB 103) |

A total column for the entire reporting entity (primary government plus component units) may be added but is not required.

**Internal service funds** are usually reported with **governmental activities**, because they mainly serve governmental funds. Their assets and liabilities are folded into the governmental activities column when the fund statements are converted to the government-wide statements. An internal service fund that mainly serves enterprise funds is reported with business-type activities instead.

**Fiduciary activities** (pension trust, investment trust, private-purpose trust, and custodial funds, plus any fiduciary component units) are **never** included. Those resources belong to others and cannot be used for the government's own programs.

```drawing
# Government-wide column structure and internal service fund roll-up
text: Architectural flow showing how fund groups map into the columns of the government-wide statements. The five governmental fund types feed Governmental Activities. Enterprise funds feed Business-Type Activities. Internal service funds roll up into Governmental Activities by default (because they usually serve governmental departments), or into Business-Type Activities if they predominantly serve enterprise funds. Governmental Activities and Business-Type Activities sum to the required Total Primary Government column. Discretely presented component units appear to the right in separate columns (or a total column backed by combining statements under GASB 103). Fiduciary funds are excluded entirely.
svg h=480
<rect x="20" y="18" width="330" height="114" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="185" y="64" text-anchor="middle" class="sm" font-weight="600">Governmental Funds</text>
<text x="185" y="102" text-anchor="middle" class="ax sm">5 types (GRaSPP)</text>
<rect x="380" y="18" width="340" height="114" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="550" y="64" text-anchor="middle" class="g sm" fill="var(--green)" font-weight="600">Internal Service Funds</text>
<text x="550" y="102" text-anchor="middle" class="ax sm">Usually Gov. Act.</text>
<rect x="750" y="18" width="330" height="114" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="915" y="64" text-anchor="middle" class="sm" font-weight="600">Enterprise Funds</text>
<text x="915" y="102" text-anchor="middle" class="ax sm">External fee services</text>
<rect x="1296" y="18" width="364" height="114" rx="12" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="10 8" />
<text x="1478" y="64" text-anchor="middle" class="ax sm" font-weight="600">Fiduciary Funds</text>
<text x="1478" y="102" text-anchor="middle" class="ax sm">EXCLUDED (for others)</text>
<path d="M185 134V226M915 134V226" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M173 212L185 228L197 212M903 212L915 228L927 212" stroke="var(--text)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<path d="M500 134L330 226" stroke="var(--green)" stroke-width="3.5" fill="none" />
<path d="M348 228L328 228L338 208" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<path d="M600 134L770 226" stroke="var(--quiet)" stroke-width="2.5" stroke-dasharray="8 8" fill="none" />
<text x="748" y="168" class="ax sm">if BTA</text>
<rect x="20" y="236" width="1226" height="226" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="48" y="282" font-weight="600">Primary Government Columns</text>
<rect x="48" y="306" width="376" height="132" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="236" y="352" text-anchor="middle" class="sm" font-weight="600">Governmental</text>
<text x="236" y="388" text-anchor="middle" class="ax sm">Gov. funds + most ISFs</text>
<text x="236" y="422" text-anchor="middle" class="ax sm">Taxes &amp; grants</text>
<rect x="450" y="306" width="376" height="132" rx="10" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="638" y="352" text-anchor="middle" class="sm" font-weight="600">Business-Type</text>
<text x="638" y="388" text-anchor="middle" class="ax sm">Enterprise funds</text>
<text x="638" y="422" text-anchor="middle" class="ax sm">User charges</text>
<rect x="852" y="306" width="366" height="132" rx="10" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="1035" y="356" text-anchor="middle" class="sm" font-weight="600">Total Primary Govt.</text>
<text x="1035" y="396" text-anchor="middle" class="g sm" fill="var(--green)">Required total column</text>
<path d="M1270 240V460" stroke="var(--line)" stroke-width="3" stroke-dasharray="10 8" fill="none" />
<rect x="1296" y="236" width="364" height="226" rx="14" fill="none" stroke="var(--green)" stroke-width="3" />
<text x="1478" y="294" text-anchor="middle" class="g sm" fill="var(--green)" font-weight="600">Component Units</text>
<text x="1478" y="342" text-anchor="middle" class="sm">Discretely presented</text>
<text x="1478" y="388" text-anchor="middle" class="ax sm">Separate columns or</text>
<text x="1478" y="424" text-anchor="middle" class="ax sm">combining (GASB 103)</text>
[phone]
svg h=560 w=820
<rect x="16" y="14" width="788" height="134" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="40" y="54" class="g" fill="var(--green)" font-weight="600">1. Governmental Activities</text>
<text x="40" y="96" class="sm">5 Gov. fund types + most Internal Service Funds</text>
<text x="40" y="132" class="ax sm">Financed mainly by taxes and grants</text>
<rect x="16" y="166" width="788" height="118" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="40" y="206" font-weight="600">2. Business-Type Activities</text>
<text x="40" y="248" class="sm">Enterprise funds (+ ISFs mainly serving BTA)</text>
<rect x="16" y="302" width="788" height="110" rx="12" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="40" y="342" font-weight="600">3. Total Primary Govt. (Required)</text>
<text x="40" y="384" class="ax sm">Right side: Discretely Presented CUs (GASB 103)</text>
<rect x="16" y="430" width="788" height="112" rx="12" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="10 8" />
<text x="40" y="472" class="ax" font-weight="600">Fiduciary Funds: EXCLUDED</text>
<text x="40" y="514" class="ax sm">Reported only in fiduciary fund statements</text>
```

<MultipleChoice id="MCQ-BAR-00829">

Bear City's fleet maintenance fund, an internal service fund, bills the city's water and sewer enterprise funds for about 80% of its services and general fund departments for the rest. How should Bear City report the fleet fund's assets and liabilities in its government-wide statement of net position?

- [o] In the business-type activities column
  > An internal service fund goes with the activities it mainly serves. Enterprise funds are the predominant participants here, so the fund's assets and liabilities are reported with business-type activities.
- In the governmental activities column
  > Most internal service funds are reported with governmental activities because they mainly serve governmental departments. This one mainly serves enterprise funds.
- Split between the two columns in proportion to billings
  > The fund's assets and liabilities go in one column, the one for the activities it predominantly serves. Billings matter for allocating its profit or loss back to the functions it charged, not for splitting its balances.
- In neither column, because internal service funds are eliminated
  > Only the internal billings are eliminated. The fund's own assets and liabilities, such as its vehicles and garage, are resources and obligations of the primary government and are reported.

Internal service funds are proprietary funds, but in the government-wide statements they are folded into the activities they mainly serve. When governmental departments are the main customers, which is the usual case, the fund's assets and liabilities go to governmental activities. When enterprise funds are the predominant participants, as here, they go to business-type activities. Fiduciary funds, not internal service funds, are the ones left out of the government-wide statements.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00830">

Grizzly County has three discretely presented component units, two of which are major: a library district and a housing authority. Under current GASB standards, how may Grizzly County present its major component units in its government-wide statements?

- Combined with the governmental activities column
  > Discretely presented component units are legally separate entities reported apart from the primary government. Combining them with governmental activities would treat them as part of it.
- Added into the total primary government column
  > The total primary government column adds only governmental and business-type activities. Component units go in their own columns, and a total column for the whole reporting entity is optional.
- In condensed financial statements in the notes
  > GASB 103 removed the option to present major component unit information in the notes.
- [o] In one column backed by combining statements
  > GASB 103 allows each major component unit in its own column or, if that would make the statements hard to read, one component units column supported by combining statements.

Discretely presented component units are reported to the right of the total primary government column. Under GASB 103, each major component unit gets its own column, or the statements show a single column for the component units and combining statements present each major one after the fund financial statements. The old option of presenting condensed statements in the notes is gone.

</MultipleChoice>

### Balances With Fiduciary Funds {/* #balances-with-fiduciary-funds */}

<Picture name="pension-nest-egg" />

Because fiduciary activities are left out of the government-wide statements, a balance between one of the government's own funds and a fiduciary fund has no partner inside those statements. The general fund may owe the pension trust fund employer contributions for the last month of the year, or a custodial fund may owe the general fund a fee for collecting taxes on behalf of other governments. In the fund statements, these appear as amounts due to or from other funds.

In the government-wide statement of net position, GASB 34 reports amounts receivable from or payable to fiduciary funds as receivables from and payables to **external parties**, not as internal balances. They are not eliminated, because the fiduciary fund on the other side is not in the statements.

For example, at June 30 Bear City's general fund owes its employees' pension trust fund \$300,000 of employer contributions for June. The general fund reports a \$300,000 liability due to the pension trust fund. In the government-wide statement of net position, governmental activities report the \$300,000 as a payable to an outside party, and nothing offsets it, because the pension trust fund's \$300,000 receivable appears only in the fiduciary fund statements. Compare a \$300,000 balance between the general fund and the water utility, an enterprise fund: that one is an internal balance, which offsets to zero in the total column.

<MultipleChoice id="MCQ-BAR-00831">

At June 30, Year 2, Bear City's general fund owes the city's employees' pension trust fund \$300,000 of employer contributions for June and owes the water utility, an enterprise fund, \$120,000 for water service. How should Bear City report the \$300,000 in its June 30, Year 2, government-wide statement of net position?

- As internal balances, offset by the trust fund's receivable
  > Internal balances are amounts owed between governmental and business-type activities, such as the \$120,000 owed to the water utility. The pension trust fund is not in the government-wide statements, so no receivable there offsets the payable.
- Eliminated, because both funds belong to Bear City
  > Elimination removes balances between funds that are both inside one activity column. The pension trust fund is a fiduciary fund, left out of the government-wide statements, so the payable is not internal.
- Reported only in the pension trust fund's statements
  > The receivable is reported only in the fiduciary fund statements, but the payable is the general fund's obligation, which governmental activities report.
- [o] As a liability to external parties
  > Balances with fiduciary funds are reported as receivables from and payables to external parties, because the fiduciary funds are outside the government-wide statements.

Fiduciary funds are left out of the government-wide statements, so amounts owed to or by them are treated as balances with external parties. Governmental activities report the \$300,000 as a payable, not as an internal balance, and it is not eliminated. The \$120,000 owed to the water utility, by contrast, is an internal balance between governmental and business-type activities.

</MultipleChoice>

---

## Measurement Focus and Basis of Accounting {/* #measurement-focus-and-basis-of-accounting */}

<Picture name="statehouse" />

FAR's [Governmental Accounting](../../far/specialized-reporting/governmental-accounting.md) chapter introduces the two measurement focuses and bases of accounting; this section shows what they mean for the government-wide statements. Under the economic resources measurement focus, the statements report all assets and liabilities, current and long-term. Under the full accrual basis, revenues are recognized when earned (or, for nonexchange revenues, when the recognition requirements are met) and expenses when incurred, regardless of when cash changes hands. The differences from the governmental funds are easiest to see transaction by transaction:

| Item | Government-Wide Treatment | Governmental Fund Treatment |
|---|---|---|
| Capital asset purchase | Capitalize and depreciate | Expenditure |
| Bond issuance | Liability | Other financing source |
| Bond principal payment | Reduces the liability | Expenditure |
| Accrued interest on long-term debt | Liability and expense | Generally not recorded until due |
| Net pension liability | Long-term liability | Not reported, except any amount currently due to the plan |

:::warning[Key Distinction]

The most common exam trap is mixing up modified accrual (fund level) and full accrual (government-wide). When a question asks about the **government-wide** statements, think like a business: capitalize assets, record depreciation, report all long-term debt, and recognize revenue without regard to whether it is available to pay this year's bills.

:::

<MultipleChoice id="MCQ-BAR-00832">

In Year 2, Bear City's capital projects fund issued \$6,000,000 of general obligation bonds at par to build a fire station, and it spent \$2,000,000 of the proceeds by year-end. How should Bear City report the bond issuance in its governmental fund statements and in its government-wide statements, respectively?

- [o] Other financing source; liability
  > The capital projects fund reports the proceeds as an other financing source, because governmental funds do not report long-term debt. The government-wide statements report the \$6,000,000 of bonds as a liability.
- Liability; liability
  > Governmental funds use the current financial resources focus and do not report long-term debt, so the fund reports the proceeds as an other financing source, not a liability.
- Revenue; liability
  > Bond proceeds are borrowed money, not revenue. In a governmental fund they are an other financing source, which changes fund balance without being a revenue.
- Other financing source; other financing source
  > The government-wide statements use the economic resources focus and full accrual basis, like a business. They have no other financing sources: borrowing creates a liability.

Governmental funds report only current financial resources, so a bond issue brings cash into the fund as an other financing source and the debt itself is left out. The government-wide statements report all long-term debt, so the same \$6,000,000 is a liability of governmental activities. The \$2,000,000 spent by year-end does not change either answer; it affects only how much of the debt reduces net investment in capital assets.

</MultipleChoice>

---

## Statement of Net Position {/* #statement-of-net-position */}

### Format {/* #format */}

GASB encourages the **net position format**:

$$
\text{Assets} + \text{Deferred Outflows of Resources} - \text{Liabilities} - \text{Deferred Inflows of Resources} = \text{Net Position}
$$

<Picture name="working-capital-pipes" />

A balance sheet format (assets plus deferred outflows equal liabilities plus deferred inflows plus net position) is also allowed. Assets and liabilities may be listed in order of liquidity or classified as current and noncurrent. Long-term liabilities show separately the amounts due within one year and the amounts due later.

<MultipleChoice id="MCQ-BAR-00833">

Grizzly County is preparing its government-wide statement of net position for Year 2. Which of the following presentations does GASB permit?

- Long-term liabilities reported as one total, not split by due date
  > Long-term liabilities must show separately the amounts due within one year and the amounts due in more than one year.
- Net position reported as one total, without its components
  > Net position is reported in three components: net investment in capital assets, restricted, and unrestricted.
- Fiduciary fund assets reported in a separate column
  > Fiduciary activities are never included in the government-wide statements, because those resources belong to others and cannot support the government's own programs.
- [o] Assets and liabilities listed in order of their liquidity
  > GASB allows assets and liabilities to be listed in order of liquidity or classified as current and noncurrent.

GASB encourages the net position format (assets plus deferred outflows, less liabilities and deferred inflows, equals net position) but also allows a balance sheet format. In either, assets and liabilities may be listed in order of liquidity or classified as current and noncurrent, as long as long-term liabilities show the amounts due within one year separately from those due later. Net position is always split into its three components, and fiduciary activities are left out entirely.

</MultipleChoice>

### Components of Net Position {/* #components-of-net-position */}

| Component | Definition | Example |
|---|---|---|
| **Net investment in capital assets** | Capital assets net of accumulated depreciation, less the outstanding debt used to acquire, build, or improve them (excluding debt whose proceeds are still unspent), adjusted for any deferred outflows and inflows related to those assets or that debt | Buildings and infrastructure, less the bonds that financed them |
| **Restricted** | Subject to constraints imposed externally (by creditors, grantors, contributors, or other governments' laws) or by the government's constitution or enabling legislation | Debt service reserves, unspent restricted grants |
| **Unrestricted** | Everything else; internal designations do not make it restricted | Available for any lawful purpose |

$$
\text{Net Investment in Capital Assets} = \text{Capital Assets (net)} - \text{Capital-Related Debt} + \text{Unspent Debt Proceeds}
$$

If bond proceeds have not yet been spent on capital assets, the debt related to them does not reduce net investment in capital assets. Only debt whose proceeds have been spent on capital assets does.

<MultipleChoice id="MCQ-BAR-00834">

At December 31, Year 2, the governmental activities of Grizzly County report capital assets of \$50,000,000, with accumulated depreciation of \$18,000,000. General obligation bonds of \$20,000,000 were issued to build capital assets, and \$4,000,000 of their proceeds is still unspent. Governmental activities also report compensated absences of \$1,500,000 and a net pension liability of \$9,000,000. What amount should Grizzly County report as net investment in capital assets for governmental activities?

- \$12,000,000
  > This subtracts all \$20,000,000 of bonds. Debt whose proceeds are still unspent has not yet been invested in capital assets, so it is left out of this component.
- [o] \$16,000,000
  > Net capital assets of \$32,000,000 less the \$16,000,000 of bonds whose proceeds have been spent on capital assets.
- \$20,000,000
  > This subtracts only the \$16,000,000 of debt whose proceeds were spent and then also adds the \$4,000,000 of unspent proceeds, counting the unspent amount twice.
- \$34,000,000
  > This starts from capital assets at cost and ignores accumulated depreciation. The component uses capital assets net of depreciation.

Net investment in capital assets is capital assets net of accumulated depreciation, less the outstanding debt used to acquire or build them. Debt whose proceeds are unspent is left out, because those proceeds are not yet in capital assets: \$50,000,000 - \$18,000,000 - (\$20,000,000 - \$4,000,000) = \$16,000,000. Compensated absences and the net pension liability are not capital-related debt, so they reduce unrestricted net position instead.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00835">

At December 31, Year 2, Grizzly County's governmental activities hold the following resources, with no related liabilities:

| Resource | Amount |
|---|---:|
| Unspent federal grant that the grantor restricted to housing programs | \$1,200,000 |
| Debt service reserve that the bond indenture requires the county to keep | 900,000 |
| Vehicle fees levied under enabling legislation that requires their use for road maintenance | 600,000 |
| Amount the county board committed by ordinance to a new park | 400,000 |

What amount should Grizzly County report as restricted net position for governmental activities?

- \$1,200,000
  > This counts only the grant. Constraints imposed by creditors, such as the bond indenture's reserve requirement, and by enabling legislation also make net position restricted.
- \$2,100,000
  > This leaves out the vehicle fees. A legally enforceable requirement in the enabling legislation that created a revenue makes the resulting net position restricted, even though the government itself passed it.
- [o] \$2,700,000
  > The grant (\$1,200,000), the debt service reserve (\$900,000), and the vehicle fees (\$600,000) are constrained by a grantor, creditors, and enabling legislation.
- \$3,100,000
  > This includes the park amount. A constraint the board places on its own resources, even by ordinance, can be removed by the board, so that amount is part of unrestricted net position.

Restricted net position is subject to constraints imposed externally, by creditors, grantors, contributors, or other governments' laws, or imposed by the government's constitution or enabling legislation. The housing grant, the bond indenture's reserve, and the vehicle fees meet that test: \$1,200,000 + \$900,000 + \$600,000 = \$2,700,000. The board's commitment to the park is internal, so the \$400,000 stays in unrestricted net position, even though the general fund would report it as committed fund balance.

</MultipleChoice>

#### Liabilities Related to Restricted Assets {/* #liabilities-related-to-restricted-assets */}

<Picture name="courthouse" />

Restricted net position is not simply the total of the restricted assets. Under GASB Statement No. 63, the restricted component is restricted assets **reduced by the liabilities and deferred inflows of resources related to those assets**. A liability relates to restricted assets if it arose from the same resource flow, or if it will be paid with those restricted assets.

For example, Grizzly County holds \$800,000 of unspent cash from a state grant restricted to public health. It owes vendors \$120,000 for public health supplies, which it will pay from the grant cash. Restricted net position for the grant is \$800,000 - \$120,000 = \$680,000. Liabilities that will be paid from other resources do not reduce restricted net position; they reduce unrestricted net position.

The same idea settles where debt goes when bond proceeds are still unspent. Debt whose proceeds have not yet been spent on capital assets is left out of net investment in capital assets, as the definition above says. Instead, that portion of the debt is included in the same component as the unspent proceeds. If \$4,000,000 of unspent bond proceeds is restricted by the bond covenants to construction, the \$4,000,000 of debt attributable to it is subtracted within restricted net position, so the two offset and add nothing to the component. If the proceeds were not restricted, both would fall in unrestricted net position.

<MultipleChoice id="MCQ-BAR-00836">

At December 31, Year 2, Bear City's governmental activities report the following:

| Item | Amount |
|---|---:|
| Unspent cash from a federal grant restricted to job training | \$900,000 |
| Accounts payable for job training costs, to be paid from the grant cash | 150,000 |
| Debt service reserve that a bond indenture requires | 600,000 |
| Accrued interest payable on the bonds, to be paid from the debt service reserve | 100,000 |
| Other accounts payable, to be paid from general resources | 400,000 |

What amount should Bear City report as restricted net position?

- \$750,000
  > This counts only the grant, net of its payable. A reserve that a bond indenture requires is restricted by creditors, and it too is reported net of the interest to be paid from it.
- \$850,000
  > This also subtracts the \$400,000 of other accounts payable. Only liabilities related to the restricted assets reduce restricted net position; the rest reduce unrestricted net position.
- [o] \$1,250,000
  > The grant cash less its payable (\$750,000) plus the reserve less the interest to be paid from it (\$500,000).
- \$1,500,000
  > This reports the restricted assets gross. Restricted net position is restricted assets reduced by the liabilities related to them.

Restricted net position is restricted assets less the liabilities related to them. The grant cash is restricted by the grantor and will pay the job training payables: \$900,000 - \$150,000 = \$750,000. The debt service reserve is restricted by creditors and will pay the accrued interest: \$600,000 - \$100,000 = \$500,000. Restricted net position is \$750,000 + \$500,000 = \$1,250,000. The \$400,000 of other payables will be paid from general resources, so it reduces unrestricted net position.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00837">

At December 31, Year 2, Grizzly County had spent none of the proceeds of \$3,000,000 of general obligation bonds issued to build a jail, and the bond covenants restrict the cash to construction. How do the unspent proceeds and the related debt affect the components of net position of governmental activities?

- [o] Both go in restricted net position, which they leave unchanged
  > Debt attributable to unspent proceeds goes in the same component as the proceeds. The restricted cash and the \$3,000,000 of debt offset, adding nothing to restricted net position.
- The proceeds are restricted, and the debt reduces net investment in capital assets
  > Debt whose proceeds are unspent is left out of net investment in capital assets, because nothing has yet been invested in capital assets.
- The proceeds are restricted, and the debt reduces unrestricted net position
  > This would overstate restricted net position by \$3,000,000 and understate unrestricted net position by the same amount. The debt goes in the same component as the restricted proceeds.
- Both go in net investment in capital assets, which they leave unchanged
  > Unspent proceeds are cash, not capital assets, so neither they nor the debt attributable to them belong in net investment in capital assets yet.

Debt whose proceeds have not been spent on capital assets is excluded from net investment in capital assets and included in the same component as the unspent proceeds. The covenants restrict the proceeds, so the \$3,000,000 of cash and the \$3,000,000 of debt both go in restricted net position and offset. As the proceeds are spent on the jail, the jail and the related debt move into net investment in capital assets.

</MultipleChoice>

### Example: Bear City Statement of Net Position {/* #example-bear-city-statement-of-net-position */}

| | Governmental Activities | Business-Type Activities | Total |
|---|---:|---:|---:|
| **Assets** | | | |
| Cash and investments | \$12,500,000 | \$4,200,000 | \$16,700,000 |
| Receivables (net) | 3,800,000 | 1,600,000 | 5,400,000 |
| Internal balances | 500,000 | (500,000) | 0 |
| Capital assets (net of depreciation) | 85,000,000 | 32,000,000 | 117,000,000 |
| **Total assets** | **101,800,000** | **37,300,000** | **139,100,000** |
| **Deferred outflows of resources** | 2,200,000 | 400,000 | 2,600,000 |
| **Liabilities** | | | |
| Accounts payable | 2,100,000 | 900,000 | 3,000,000 |
| Accrued liabilities | 1,400,000 | 300,000 | 1,700,000 |
| Long-term liabilities: | | | |
| &emsp;Due within one year | 4,500,000 | 1,200,000 | 5,700,000 |
| &emsp;Due in more than one year | 38,000,000 | 14,000,000 | 52,000,000 |
| **Total liabilities** | **46,000,000** | **16,400,000** | **62,400,000** |
| **Deferred inflows of resources** | 3,000,000 | 200,000 | 3,200,000 |
| **Net position** | | | |
| Net investment in capital assets | 42,500,000 | 16,800,000 | 59,300,000 |
| Restricted | 5,500,000 | 1,200,000 | 6,700,000 |
| Unrestricted | 7,000,000 | 3,100,000 | 10,100,000 |
| **Total net position** | **\$55,000,000** | **\$21,100,000** | **\$76,100,000** |

Notice the **internal balances** line. Amounts owed between governmental and business-type activities appear as an asset in one column and a liability in the other, and they offset to zero in the total column. Only the net amount owed between the two activity types is reported, so amounts that business-type activities owe governmental activities are netted against amounts owed the other way. Balances between two funds of the same activity type (for example, two governmental funds) are eliminated entirely and do not appear at all.

```drawing
# Bear City's $76.1M net position components and zero-netting internal balances
text: Breakdown of Bear City's $76,100,000 total primary government net position and its internal balances. Governmental activities ($55.0M) consist of $42.5M net investment in capital assets, $5.5M restricted, and $7.0M unrestricted. Business-type activities ($21.1M) consist of $16.8M net investment in capital assets, $1.2M restricted, and $3.1M unrestricted. On the internal balances line, the $500k receivable in governmental activities and the ($500k) payable in business-type activities offset to $0 in the Total Primary Government column, whereas balances within the same activity type are eliminated and balances with fiduciary funds stay external.
[left 54]
stack max=55.0 Governmental Activities: $55.0M net position
- dark 42.5 $42.5M ;; Net inv. in cap.
- green 5.5
- gray 7.0 $7.0M ;; Unrestricted
stack max=55.0 Business-Type Activities: $21.1M net position
- dark 16.8 $16.8M ;; Net inv.
- green 1.2
- gray 3.1 $3.1M ;; Unrestr.
small Restricted net position is $5.5M (Gov.) and $1.2M (BTA); Total Primary Government = $76.1M
[right]
table Bear City Interfund Treatment | Gov. Act. | BTA | Total
- Gov. vs. BTA (internal bal.) | +$500k | -$500k | $0
- Same activity (e.g., GF-SRF) | Elim. | -- | $0
- With fiduciary fund | External | -- | Stays
small Internal balances net to $0 across the primary government; fiduciary balances are never eliminated
[phone]
stack max=55.0 Governmental Activities: $55.0M
- dark 42.5 $42.5M Net inv. in capital assets
- green 5.5 $5.5M Restricted
- gray 7.0 $7.0M Unrestricted
stack max=55.0 Business-Type Activities: $21.1M
- dark 16.8 $16.8M Net inv. in capital assets
- green 1.2 $1.2M Restricted
- gray 3.1 $3.1M Unrestricted
small Internal balances (+$500k Gov. / -$500k BTA) net to $0 in Total Primary Government
```

<MultipleChoice id="MCQ-BAR-00838">

At December 31, Year 2, Bear City's funds report the following interfund balances:

| Balance | Amount |
|---|---:|
| Owed by the general fund to the water utility, an enterprise fund, for water service | \$300,000 |
| Owed by the water utility to the general fund for a short-term loan | 80,000 |
| Owed by a special revenue fund to the general fund for a short-term loan | 200,000 |

What amount should Bear City report as internal balances for business-type activities in its December 31, Year 2, government-wide statement of net position?

- \$0
  > This eliminates every interfund balance. Only balances between funds of the same activity type are eliminated; the net amount owed between governmental and business-type activities is reported as internal balances.
- [o] \$220,000
  > The water utility is owed \$300,000 by the general fund and owes it \$80,000, so business-type activities report a net internal balance of \$220,000 as an asset.
- \$300,000
  > This reports the utility's receivable without netting the \$80,000 it owes the general fund. Internal balances are the net amount owed between the two activity types.
- \$380,000
  > This adds the \$80,000 the utility owes to the \$300,000 it is owed. A payable to governmental activities reduces the business-type activities' internal balance.

The government-wide statements eliminate interfund balances within each activity type and report only the net amount owed between governmental and business-type activities, as internal balances. The \$200,000 that the special revenue fund owes the general fund is inside governmental activities, so it is eliminated. Between the two activity types, the general fund owes the water utility \$300,000 and the utility owes the general fund \$80,000, a net \$220,000 owed to business-type activities. Business-type activities report internal balances of \$220,000, governmental activities report (\$220,000), and the total column shows zero.

</MultipleChoice>

---

## Statement of Activities {/* #statement-of-activities */}

### Net (Expense) Revenue Format {/* #net-expense-revenue-format */}

<Picture name="city-bond" />

The statement of activities has a format found nowhere else in accounting. For each function or program, it subtracts the **program revenues** that the function generates from the function's **expenses**, giving its **net (expense) revenue**: the amount that must be covered by taxes and other general revenues. General revenues are then added at the bottom to reach the change in net position.

| Category | Definition | Examples |
|---|---|---|
| **Charges for services** (program) | Revenues from exchange transactions directly related to a function | Water fees, building permits, park admissions |
| **Operating grants and contributions** (program) | Restricted to the operating purposes of a function | Federal education grant, state highway maintenance grant |
| **Capital grants and contributions** (program) | Restricted to the capital purposes of a function | Federal grant for bridge construction |
| **General revenues** | Not tied to a specific function | Property taxes, sales taxes, unrestricted state aid, unrestricted investment earnings |

:::tip[Exam Tip]

**All taxes are general revenues**, even taxes dedicated to a specific program, such as a gasoline tax earmarked for roads. Program revenues come from the program's own charges or from grants and contributions restricted to it.

:::

Below the general revenues, the statement reports, in this order: contributions to term and permanent endowments and to permanent fund principal, **transfers** between governmental and business-type activities, and **unusual or infrequent items**. GASB 103 replaced the old categories of special items and extraordinary items with a single category: transactions and events that are **unusual in nature or infrequent in occurrence**. Each such item is shown separately, as the last flow before the change in net position, and its inflows and outflows are not netted. A flood that brings \$2,500,000 of state cleanup grants and \$10,000,000 of cleanup costs, for example, shows both amounts.

<MultipleChoice id="MCQ-BAR-00839">

Bear City's public works function reports the following for Year 2:

| Item | Amount |
|---|---:|
| Expenses, including \$2,000,000 of depreciation | \$9,000,000 |
| Charges for permits and inspections | 600,000 |
| State grant restricted to road maintenance | 1,500,000 |
| Federal grant restricted to bridge construction | 2,000,000 |
| Gasoline tax that state law dedicates to road maintenance | 1,800,000 |

What amount should Bear City report as the net expense of the public works function in its Year 2 statement of activities?

- \$2,900,000
  > This leaves out the \$2,000,000 of depreciation. The statement of activities is on the full accrual basis, so depreciation is part of the function's expenses.
- \$3,100,000
  > This treats the gasoline tax as program revenue. All taxes are general revenues, even a tax dedicated to one program.
- [o] \$4,900,000
  > Expenses of \$9,000,000 less program revenues of \$4,100,000: charges for services (\$600,000), the operating grant (\$1,500,000), and the capital grant (\$2,000,000).
- \$6,900,000
  > This leaves out the federal bridge grant. A capital grant restricted to a function is program revenue of that function, reported in its own column.

The statement of activities subtracts each function's program revenues (charges for services, operating grants and contributions, and capital grants and contributions) from its expenses. Public works has expenses of \$9,000,000 and program revenues of \$600,000 + \$1,500,000 + \$2,000,000 = \$4,100,000, so its net expense is \$4,900,000. The gasoline tax is reported with the other taxes as a general revenue, below the net (expense) revenue of the functions.

</MultipleChoice>

#### Classifying Program Revenues {/* #classifying-program-revenues */}

<Picture name="contract" />

Two rules decide which function a program revenue belongs to. Charges for services belong to the function that **generates** them. Grants and contributions belong to the function whose purposes they are **restricted** to.

**Charges for services** is broader than its name suggests. Besides fees for specific services, it includes licenses and permits, operating special assessments, fines and forfeitures (charged to those directly affected by a program, even though they receive no benefit from it), and payments from other governments for services, such as a neighboring county paying a city to house its prisoners.

**Grants and contributions** are program revenues only when they are restricted to a particular function or program. A grant restricted to several programs (a multipurpose grant) is program revenue only if the amount for each program is identified in the grant award or the grant application; otherwise it is a general revenue. A grant the government may use for any purpose is a general revenue, and so are investment earnings, unless they are legally restricted to a program.

For example, Bear City receives a \$900,000 state grant whose award specifies \$600,000 for police training and \$300,000 for road repairs. The city reports \$600,000 as an operating grant of public safety and \$300,000 as an operating grant of public works. A \$500,000 state grant that the city may spend as it chooses is reported with general revenues, below the functions.

<MultipleChoice id="MCQ-BAR-00840">

Grizzly County's public safety function, which includes the sheriff's office, the county jail, and ambulance service, reports the following inflows for Year 2:

| Inflow | Amount |
|---|---:|
| Ambulance fees | \$700,000 |
| Payments from Bear City for housing city prisoners in the county jail | 400,000 |
| Fines from traffic citations issued by sheriff's deputies | 300,000 |
| State grant restricted to jail operations | 500,000 |
| Property tax levy that voters approved for public safety | 2,000,000 |

What amount should Grizzly County report as charges for services of the public safety function in its Year 2 statement of activities?

- \$1,100,000
  > This leaves out the traffic fines. Fines and forfeitures are charges for services, because they are charged to those directly affected by a program, even though they receive no benefit from it.
- [o] \$1,400,000
  > Ambulance fees (\$700,000), payments from Bear City for housing its prisoners (\$400,000), and traffic fines (\$300,000).
- \$1,900,000
  > This adds the state grant. A grant restricted to jail operations is program revenue of public safety, but it goes in the operating grants and contributions column, not charges for services.
- \$3,400,000
  > This adds the property tax levy. All taxes are general revenues, even a levy that voters dedicated to public safety.

Charges for services include fees, payments from other governments for services, and fines and forfeitures: \$700,000 + \$400,000 + \$300,000 = \$1,400,000. The \$500,000 state grant is program revenue of public safety, reported in the operating grants and contributions column, and the \$2,000,000 property tax levy is a general revenue.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00841">

During Year 2, Bear City received three state grants:

| Grant | Amount | Terms |
|---|---:|---|
| Training and roads grant | \$1,000,000 | The award specifies \$700,000 for police training and \$300,000 for road repairs |
| General aid grant | 400,000 | May be used for any purpose |
| Health and parks grant | 600,000 | Restricted to health and parks programs, with no amount specified for either |

What total amount of these grants should Bear City report as general revenues in its Year 2 statement of activities?

- \$0
  > This treats every grant as program revenue. A grant the city may use for any purpose is not tied to a function, so it is a general revenue.
- \$400,000
  > This treats the health and parks grant as program revenue. A multipurpose grant is program revenue only if the award or application identifies the amount for each program.
- [o] \$1,000,000
  > The general aid grant (\$400,000) and the health and parks grant (\$600,000), whose amounts for each program are not identified.
- \$2,000,000
  > This also includes the training and roads grant. A multipurpose grant whose award identifies the amount for each program is program revenue of those functions.

A grant is program revenue only when it is restricted to a function or program. The training and roads grant is a multipurpose grant, but its award identifies the amounts, so \$700,000 is program revenue of public safety and \$300,000 of public works. The health and parks grant is restricted, but without amounts for each program it is reported as a general revenue, as is the general aid grant. General revenues from these grants are \$400,000 + \$600,000 = \$1,000,000.

</MultipleChoice>

#### Direct and Indirect Expenses {/* #direct-and-indirect-expenses */}

<Picture name="city-safety-hub" />

The expenses column of the statement of activities must show, at a minimum, each function's **direct expenses**: the expenses specifically associated with a service, program, or department, and so clearly identifiable to a particular function. The salaries, supplies, and contracted services of the police department are direct expenses of public safety. Depreciation takes more judgment:

| Capital asset | Where its depreciation goes |
|---|---|
| Used by one function, such as a fire station | A direct expense of that function |
| Shared by several functions, such as a building that houses the police department and the parks office | Divided ratably among the functions that use it |
| Serving all functions, such as city hall | Need not be spread among the functions: a separate line, or part of general government |
| General infrastructure, such as streets and bridges | Not allocated to the functions: a direct expense of the function that builds and maintains it (such as public works), or a separate line |

**Interest on general long-term debt** is generally an indirect expense, reported on its own line, as in Bear City's statement of activities below. It is included in a function's direct expenses only in the limited cases where borrowing is essential to creating or continuing the program and leaving the interest out would be misleading.

<Picture name="broken-bridge" />

A government may also allocate indirect expenses, such as the costs of central administration, to the functions. If it does, the allocated amounts appear in a column of their own, separate from direct expenses, so readers can still see each function's direct expenses.

<MultipleChoice id="MCQ-BAR-00842">

Bear City's public safety function reports the following for Year 2:

| Item | Amount |
|---|---:|
| Police and fire salaries, supplies, and contracted services | \$8,000,000 |
| Depreciation of fire stations and fire trucks | 600,000 |
| Depreciation of a building shared by the police department (70% of the space) and the parks office (30%) | 200,000 |
| Interest on general obligation bonds issued to build fire stations | 250,000 |
| Depreciation of city hall, reported in general government | 300,000 |

What amount should Bear City report as direct expenses of public safety in its Year 2 statement of activities?

- \$8,000,000
  > This leaves out depreciation. Depreciation of capital assets identified with a function is a direct expense of that function.
- \$8,600,000
  > This leaves out the shared building. Depreciation of a capital asset shared by several functions is divided ratably among them, so 70% belongs to public safety.
- [o] \$8,740,000
  > \$8,000,000 + \$600,000 of fire station and truck depreciation + 70% of the \$200,000 of shared building depreciation.
- \$8,990,000
  > This adds the bond interest. Interest on general long-term debt is generally an indirect expense, reported on its own line.

Direct expenses are those clearly identifiable to the function: \$8,000,000 of operating costs, \$600,000 of depreciation on assets used only by public safety, and 70% × \$200,000 = \$140,000 of depreciation on the shared building, for \$8,740,000. Interest on the general obligation bonds goes on the interest on long-term debt line, and city hall depreciation stays in general government.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00843">

Bear City reports \$1,500,000 of depreciation on its streets, sidewalks, and storm drains, general infrastructure assets that serve every function. How should Bear City report this depreciation in its statement of activities?

- Allocated among the functions that use the streets
  > General infrastructure depreciation is not allocated to the various functions, even though every function uses the streets.
- As part of general government's direct expenses
  > General government may include depreciation of assets such as city hall that serve all functions. Infrastructure depreciation goes with the function that builds and maintains the infrastructure, or on its own line.
- As an indirect expense in a separate allocation column
  > Infrastructure depreciation is not allocated, in a separate column or otherwise. It is a direct expense of the function associated with infrastructure, or a separate line.
- [o] In public works, or on a separate line
  > General infrastructure depreciation is a direct expense of the function that the government normally associates with building and maintaining infrastructure, such as public works, or it is reported on a separate line.

Depreciation of general infrastructure is not allocated among the functions. It is reported as a direct expense of the function that the government normally associates with capital outlays for and maintenance of infrastructure, such as public works or transportation, or as a separate line in the statement of activities.

</MultipleChoice>

### Example: Bear City Statement of Activities {/* #example-bear-city-statement-of-activities */}

| Functions/Programs | Expenses | Charges for Services | Operating Grants | Capital Grants | Net (Expense) Revenue |
|---|---:|---:|---:|---:|---:|
| **Governmental activities:** | | | | | |
| General government | \$4,200,000 | \$800,000 | \$100,000 | 0 | (\$3,300,000) |
| Public safety | 8,500,000 | 1,200,000 | 500,000 | 0 | (6,800,000) |
| Public works | 6,000,000 | 400,000 | 1,000,000 | \$2,500,000 | (2,100,000) |
| Culture and recreation | 2,800,000 | 600,000 | 200,000 | 0 | (2,000,000) |
| Interest on long-term debt | 1,500,000 | 0 | 0 | 0 | (1,500,000) |
| **Total governmental activities** | **23,000,000** | **3,000,000** | **1,800,000** | **2,500,000** | **(15,700,000)** |
| **Business-type activities:** | | | | | |
| Water utility | 3,800,000 | 4,500,000 | 0 | 1,000,000 | 1,700,000 |
| Parking facilities | 1,200,000 | 1,400,000 | 0 | 0 | 200,000 |
| **Total business-type activities** | **5,000,000** | **5,900,000** | **0** | **1,000,000** | **1,900,000** |
| **Total primary government** | **\$28,000,000** | **\$8,900,000** | **\$1,800,000** | **\$3,500,000** | **(\$13,800,000)** |

| | Governmental Activities | Business-Type Activities | Total |
|---|---:|---:|---:|
| **Net (expense) revenue** | (\$15,700,000) | \$1,900,000 | (\$13,800,000) |
| **General revenues:** | | | |
| Property taxes | 10,000,000 | 0 | 10,000,000 |
| Sales taxes | 4,500,000 | 0 | 4,500,000 |
| Unrestricted investment earnings | 800,000 | 200,000 | 1,000,000 |
| Transfers | (500,000) | 500,000 | 0 |
| **Total general revenues and transfers** | **14,800,000** | **700,000** | **15,500,000** |
| **Change in net position** | **(900,000)** | **2,600,000** | **1,700,000** |
| Net position, beginning | 55,900,000 | 18,500,000 | 74,400,000 |
| **Net position, ending** | **\$55,000,000** | **\$21,100,000** | **\$76,100,000** |

<Picture name="locked-fund" />

The ending net position ties to the statement of net position. Read the net (expense) revenue column as the burden each function places on general revenues. Negative amounts are functions supported by taxes, which is typical of governmental activities. Positive amounts are self-supporting, which is typical of business-type activities. Bear City had no unusual or infrequent items this year; if it had, they would appear after transfers.

```drawing
# Bear City governmental activities: $15.7M net expense vs. $14.8M general revenues
text: Two-part visual of Bear City's government-wide Statement of Activities for governmental activities (in millions of dollars). On the left, a waterfall bridge starts with $23.0M of total program expenses and subtracts $3.0M of charges for services, $1.8M of operating grants, and $2.5M of capital grants to arrive at $15.7M of net expense that must be covered by general revenues. On the right, a comparison shows $15.7M of net expense against $14.8M of net general revenues and transfers ($10.0M property taxes, $4.5M sales taxes, $0.8M unrestricted investment earnings, minus $0.5M transfer to business-type activities), leaving a ($0.9M) decrease in governmental net position ($55.9M to $55.0M).
[left 62]
bridge h=420 $
- (start) Program // costs | 23.0
- green Charges // services | -3.0
- green Operat. // grants | -1.8
- green Capital // grants | -2.5
- (total) dark Net // expense | 15.7
small Amounts in millions ($M); all taxes belong in general revenues, never program revenues
[right]
columns h=420 $
- dark Net // expense | 15.7
- green Gen. rev. // - trans. | 14.8
small $14.8M ($10.0M prop. + $4.5M sales + $0.8M inv. - $0.5M trans.) leaves a -$0.9M change in net position
[phone]
table Bear City Gov. Activities ($M) | Amount
- Total program expenses | $23.0
- Less: Charges for services | (3.0)
- Less: Operating grants | (1.8)
- Less: Capital grants | (2.5)
- (total) Net (expense) burden | ($15.7)
- General revenues (taxes & inv.) | +15.3
- Transfers out to BTA | (0.5)
- (double) Change in net position | ($0.9)
```

<MultipleChoice id="MCQ-BAR-00844">

In Year 2, a tornado, the first in Grizzly County's history, damaged several county buildings. The county incurred \$4,000,000 of cleanup costs and received a \$1,500,000 state disaster grant to help pay them. Under current GASB standards, how should Grizzly County report these amounts in its Year 2 government-wide statement of activities?

- As an extraordinary item of \$2,500,000, net of the grant, after transfers
  > Extraordinary items no longer exist. GASB 103 replaced them, and special items, with unusual or infrequent items, and it does not allow the grant to be netted against the costs.
- As function expenses and an operating grant, within net (expense) revenue
  > An event that is unusual in nature or infrequent in occurrence is reported separately, as the last flow before the change in net position, not mixed into the functions' ordinary results.
- As an unusual or infrequent item of \$2,500,000, net of the grant, before transfers
  > This uses the right category but nets the grant against the costs and places the item too early. Each item's inflows and outflows are shown separately, after transfers.
- [o] As an unusual or infrequent item, costs and grant shown gross, after transfers
  > The first tornado in the county's history is infrequent in occurrence. The \$4,000,000 of costs and the \$1,500,000 grant appear on separate lines as the last flows before the change in net position.

GASB 103 replaced extraordinary items and special items with one category: transactions and events that are unusual in nature or infrequent in occurrence. A tornado that has never struck the county before is infrequent in occurrence. Each such item is reported separately as the last flow before the change in net position, after transfers, and its inflows and outflows are not netted. So Grizzly County shows the \$4,000,000 of cleanup costs and the \$1,500,000 state grant as two lines at the bottom of the statement of activities.

</MultipleChoice>

### Interfund Eliminations {/* #interfund-eliminations */}

| Transaction Type | Treatment in the Government-Wide Statements |
|---|---|
| Interfund receivables and payables within the same activity type | Eliminated |
| Interfund receivables and payables between activity types | Reported as internal balances |
| Transfers within the same activity type | Eliminated |
| Transfers between activity types | Reported on one line, "Transfers," netting to zero in the total column |
| Interfund services provided and used (for example, the general fund buying water from the utility) | Not eliminated; reported as revenue and expense |
| Internal service fund activity | Folded into the activity it mainly serves, usually governmental activities |

<MultipleChoice id="MCQ-BAR-00845">

In Year 2, Bear City's general fund bought \$150,000 of water from the city's water utility, an enterprise fund, at the rates other customers pay. It also transferred \$400,000 to a capital projects fund. How should Bear City report the water purchase and the transfer, respectively, in its Year 2 government-wide statement of activities?

- Eliminated; eliminated
  > Interfund services provided and used are not eliminated. The water was a real service sold at regular rates, so it stays as an expense of governmental activities and revenue of business-type activities.
- Eliminated; reported as transfers
  > This reverses the two treatments. The water purchase is a service, so it is not eliminated, and the transfer between two governmental funds is eliminated because both funds are within governmental activities.
- [o] Expense and charges for services; eliminated
  > The water purchase is an interfund service provided and used: an expense of the function that used the water and charges for services of the water utility. The transfer is between two governmental funds, so it is eliminated.
- Expense and charges for services; reported as transfers
  > The transfers line reports only transfers between governmental and business-type activities. A transfer between two governmental funds stays inside governmental activities and is eliminated.

The government-wide statements eliminate activity inside each column but keep transactions that are real exchanges. Interfund services provided and used, such as a city department buying water from the city's utility at its regular rates, are not eliminated: the governmental function reports an expense and the water utility reports charges for services, just as if an outside customer had bought the water. Transfers are eliminated when both funds are in the same activity type, as the general fund and the capital projects fund are. Only transfers between governmental and business-type activities appear on the transfers line.

</MultipleChoice>

---

## Example: Preparing Government-Wide Statements from Trial Balances {/* #example-preparing-government-wide-statements-from-trial-balances */}

Bear County has the following year-end trial balance for its governmental funds (combined):

| Account | Debit | Credit |
|---|---:|---:|
| Cash | \$6,000,000 | |
| Taxes receivable (net) | 2,400,000 | |
| Expenditures: general government | 3,500,000 | |
| Expenditures: public safety | 5,000,000 | |
| Expenditures: capital outlay | 8,000,000 | |
| Expenditures: debt service principal | 2,000,000 | |
| Expenditures: debt service interest | 900,000 | |
| Revenues: property taxes | | \$14,000,000 |
| Revenues: charges for services (general government) | | 1,800,000 |
| Revenues: operating grants (public safety) | | 1,200,000 |
| Revenues: capital grants (public safety) | | 3,000,000 |
| Other financing sources: bond proceeds | | 5,000,000 |
| Fund balance, beginning | | 2,800,000 |
| **Totals** | **\$27,800,000** | **\$27,800,000** |

<Picture name="four-envelopes" />

Additional information:

- Capital assets at the beginning of the year were \$40,000,000, net of accumulated depreciation. Depreciation for the year is \$3,200,000: \$1,200,000 for general government and \$2,000,000 for public safety.
- Bonds payable at the beginning of the year were \$20,000,000. All bonds financed capital assets, and all proceeds have been spent.
- Accrued interest payable at year-end is \$150,000 (none at the beginning of the year).
- Property tax revenue is the same on both bases.

### Step 1: Convert to Full Accrual {/* #step-1-convert-to-full-accrual */}

Each adjustment below is a worksheet entry, not an entry in the fund ledgers.

Capitalize the capital outlay:

```journal
Dr. Capital Assets[a] 8,000,000
    Cr. Expenditures: Capital Outlay[xp] 8,000,000
```

Record depreciation:

```journal
Dr. Depreciation Expense[x] 3,200,000
    Cr. Accumulated Depreciation[ca] 3,200,000
```

Reclassify the bond proceeds as a liability:

```journal
Dr. Other Financing Sources: Bond Proceeds[ofs] 5,000,000
    Cr. Bonds Payable[l] 5,000,000
```

Reclassify the principal payment as a reduction of the liability:

```journal
Dr. Bonds Payable[l] 2,000,000
    Cr. Expenditures: Debt Service Principal[xp] 2,000,000
```

Accrue interest:

```journal
Dr. Interest Expense[x] 150,000
    Cr. Accrued Interest Payable[l] 150,000
```

<MultipleChoice id="MCQ-BAR-00846">

For Year 2, Grizzly County's governmental funds report the following:

| Item | Amount |
|---|---:|
| Expenditures: current (general government and public safety) | \$12,000,000 |
| Expenditures: capital outlay | 3,000,000 |
| Expenditures: debt service principal | 1,500,000 |
| Expenditures: debt service interest | 600,000 |
| Other financing sources: bond proceeds | 2,000,000 |

Depreciation on the capital assets of governmental activities is \$1,800,000, and interest accrued on the bonds rose from \$100,000 to \$140,000 during the year. There are no other differences between the fund amounts and the full accrual amounts. What amount should Grizzly County report as total expenses of governmental activities in its Year 2 statement of activities?

- \$12,640,000
  > This leaves out the \$1,800,000 of depreciation. On the full accrual basis, depreciation is an expense of the functions that use the assets.
- [o] \$14,440,000
  > Current expenditures (\$12,000,000), interest paid (\$600,000), the \$40,000 increase in accrued interest, and depreciation (\$1,800,000).
- \$15,640,000
  > This expenses the \$3,000,000 of capital outlay instead of recording depreciation. The outlay is capitalized, and only depreciation becomes an expense.
- \$15,940,000
  > This keeps the \$1,500,000 of principal as an expense. Government-wide, a principal payment reduces the bond liability.

Converting fund expenditures to full accrual expenses follows a checklist: capitalize the \$3,000,000 of capital outlay, remove the \$1,500,000 principal payment, add \$1,800,000 of depreciation, and accrue the \$40,000 increase in interest payable. \$12,000,000 + \$600,000 + \$40,000 + \$1,800,000 = \$14,440,000. The bond proceeds become a liability and never affect expenses.

</MultipleChoice>

### Step 2: Statement of Activities {/* #step-2-statement-of-activities */}

| Function | Fund Expenditures | Depreciation | Interest Accrual | Expense |
|---|---:|---:|---:|---:|
| General government | \$3,500,000 | \$1,200,000 | 0 | \$4,700,000 |
| Public safety | 5,000,000 | 2,000,000 | 0 | 7,000,000 |
| Interest on long-term debt | 900,000 | 0 | \$150,000 | 1,050,000 |
| **Total** | **\$9,400,000** | **\$3,200,000** | **\$150,000** | **\$12,750,000** |

The \$8,000,000 of capital outlay and the \$2,000,000 of principal are gone entirely: one became a capital asset and the other a reduction of debt.

```drawing
# Converting Bear County's $19.4M fund expenditures to $12.75M full-accrual expenses
text: A waterfall bridge showing Bear County's combined governmental fund expenditures of $19,400,000 converted to $12,750,000 of government-wide expenses by removing $8,000,000 of capital outlay and $2,000,000 of bond principal, then adding $3,200,000 of depreciation and $150,000 of accrued interest.
slide: bar/13.10/five/2
bridge h=440 $k
- (start) Total fund expenditures | 19,400
- green Capitalize capital outlay | -8,000
- green Remove bond principal | -2,000
- dark Add depreciation | +3,200
- dark Accrue year-end interest | +150
- (total) Government-wide expenses | 12,750
[phone]
svg h=480
<text x="0" y="34" font-weight="500">Total fund expenditures</text><text x="816" y="34" text-anchor="end" font-weight="500">$19,400k</text>
<bar x="0" y="48" width="620" class="dark" height="28" />
<text x="0" y="116">Capitalize capital outlay</text><text x="816" y="116" text-anchor="end">-$8,000k</text>
<bar x="364" y="130" width="256" class="green" height="28" />
<text x="0" y="196">Remove bond principal</text><text x="816" y="196" text-anchor="end">-$2,000k</text>
<bar x="300" y="210" width="64" class="green" height="28" />
<text x="0" y="276">Add depreciation</text><text x="816" y="276" text-anchor="end">+$3,200k</text>
<bar x="300" y="290" width="102" class="gray" height="28" />
<text x="0" y="356">Accrue year-end interest</text><text x="816" y="356" text-anchor="end">+$150k</text>
<bar x="402" y="370" width="10" class="gray" height="28" />
<text x="0" y="436" font-weight="500">Government-wide expenses</text><text x="816" y="436" text-anchor="end" font-weight="500">$12,750k</text>
<bar x="0" y="450" width="408" class="dark" height="28" />
```

| Function | Expenses | Charges for Services | Operating Grants | Capital Grants | Net (Expense) Revenue |
|---|---:|---:|---:|---:|---:|
| General government | \$4,700,000 | \$1,800,000 | 0 | 0 | (\$2,900,000) |
| Public safety | 7,000,000 | 0 | \$1,200,000 | \$3,000,000 | (2,800,000) |
| Interest on long-term debt | 1,050,000 | 0 | 0 | 0 | (1,050,000) |
| **Total governmental activities** | **\$12,750,000** | **\$1,800,000** | **\$1,200,000** | **\$3,000,000** | **(\$6,750,000)** |
| General revenues: property taxes | | | | | 14,000,000 |
| **Change in net position** | | | | | **7,250,000** |
| Net position, beginning | | | | | 22,800,000 |
| **Net position, ending** | | | | | **\$30,050,000** |

Beginning net position is the beginning fund balance plus the full accrual items the funds leave out: \$2,800,000 + \$40,000,000 of capital assets - \$20,000,000 of bonds = \$22,800,000.

### Step 3: Statement of Net Position {/* #step-3-statement-of-net-position */}

| Governmental Activities | Amount |
|---|---:|
| Cash | \$6,000,000 |
| Taxes receivable (net) | 2,400,000 |
| Capital assets, net (\$40,000,000 + \$8,000,000 - \$3,200,000) | 44,800,000 |
| **Total assets** | **\$53,200,000** |
| Accrued interest payable | \$150,000 |
| Bonds payable (\$20,000,000 + \$5,000,000 - \$2,000,000) | 23,000,000 |
| **Total liabilities** | **\$23,150,000** |
| Net investment in capital assets (\$44,800,000 - \$23,000,000) | \$21,800,000 |
| Unrestricted | 8,250,000 |
| **Total net position** | **\$30,050,000** |

The two statements tie at \$30,050,000.

:::tip[Exam Tip]

When converting governmental fund data to government-wide amounts, run through the same checklist every time: (1) capitalize capital outlay, (2) add depreciation by function, (3) remove debt principal payments, (4) accrue interest and other expenses, and (5) turn bond proceeds into a liability.

:::

<MultipleChoice id="MCQ-BAR-00847">

At December 31, Year 2, the governmental activities of Bear County report the following. There are no deferred outflows or inflows of resources.

| Item | Amount |
|---|---:|
| Cash and investments, including \$1,000,000 that the bond indenture requires be held for debt service | \$9,000,000 |
| Taxes receivable (net) | 2,000,000 |
| Capital assets, net of accumulated depreciation | 50,000,000 |
| Accounts payable | 500,000 |
| General obligation bonds payable, issued for capital assets, with all proceeds spent | 30,000,000 |
| Compensated absences | 700,000 |
| Net pension liability | 6,000,000 |

No liabilities are payable from the debt service reserve. What amount should Bear County report as unrestricted net position?

- [o] \$2,800,000
  > Total net position of \$23,800,000 less net investment in capital assets of \$20,000,000 and restricted net position of \$1,000,000.
- \$3,800,000
  > This leaves the debt service reserve in unrestricted. A reserve the bond indenture requires is constrained by creditors, so it is restricted.
- \$8,800,000
  > This leaves out the net pension liability, as the governmental funds do. The government-wide statements report it as a long-term liability, and it reduces unrestricted net position.
- \$9,500,000
  > This subtracts the compensated absences and the net pension liability in computing net investment in capital assets. Only debt used to acquire capital assets belongs there; other liabilities reduce unrestricted net position.

Total assets are \$9,000,000 + \$2,000,000 + \$50,000,000 = \$61,000,000, and total liabilities are \$500,000 + \$30,000,000 + \$700,000 + \$6,000,000 = \$37,200,000, so total net position is \$23,800,000. Net investment in capital assets is \$50,000,000 - \$30,000,000 = \$20,000,000, and restricted net position is the \$1,000,000 debt service reserve. Unrestricted net position is the residual: \$23,800,000 - \$20,000,000 - \$1,000,000 = \$2,800,000.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule | What the exam tests |
|---|---|---|
| **Measurement focus and basis** | **Economic resources** focus and **full accrual** basis (GASB 34), reporting capital assets, long-term debt, deferred outflows/inflows, and depreciation | Distinguishing government-wide accounting from governmental fund modified accrual |
| **Columns and scope** | Primary government split into **governmental activities** and **business-type activities**, plus a total column and **discretely presented component units**; **fiduciary funds are excluded** | Placing internal service funds (usually governmental activities) and excluding fiduciary funds |
| **Statement of net position** | Assets + Deferred outflows - Liabilities - Deferred inflows = Net position in three components: net investment in capital assets, restricted, and unrestricted | Computing net position components and avoiding double-counting unspent bond proceeds |
| **Statement of activities** | Net (expense) revenue format: Expenses minus Program revenues (charges for services, operating grants, capital grants) = Net cost to taxpayers, followed by general revenues and unusual or infrequent items (GASB 103) | Computing net program expense/revenue and classifying grants vs. general taxes |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00848">

Which of the following should Bear City include in its government-wide statement of net position?

- [o] The vehicles and garage of its fleet internal service fund
  > Internal service funds are proprietary funds of the primary government. Their assets and liabilities are folded into the activities they mainly serve, usually governmental activities.
- The assets of its employees' pension plan, a fiduciary component unit
  > A fiduciary component unit is reported only in the fiduciary fund statements. Its resources belong to the plan's members, so they are left out of the government-wide statements.
- Property taxes held in its custodial fund for school districts
  > Custodial funds are fiduciary funds. The taxes belong to the school districts, so they are never included in the government-wide statements.
- The school districts' share of its trust investment pool
  > The external portion of an investment pool held in trust is reported in an investment trust fund, a fiduciary fund, which is left out of the government-wide statements.

The government-wide statements report the primary government's governmental and business-type activities, including internal service funds, which are folded into the activities they mainly serve, and its discretely presented component units. Fiduciary activities, including custodial funds, investment trust funds, and fiduciary component units, are never included, because those resources belong to others.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00849">

On July 1, Year 2, Bear City's general fund paid \$600,000 for a fire truck with a 10-year useful life and no salvage value. Bear City's fiscal year ends December 31, and it uses straight-line depreciation, computed for the months an asset is in service. What amounts should Bear City report as general fund expenditures for the fire truck and as depreciation expense of public safety in its government-wide statement of activities for Year 2, respectively?

- \$30,000; \$30,000
  > This applies the government-wide treatment to the general fund. Under the current financial resources focus, the fund reports the whole purchase price as a capital outlay expenditure.
- [o] \$600,000; \$30,000
  > The general fund reports the \$600,000 purchase as an expenditure, and the government-wide statements capitalize it and report six months of depreciation.
- \$600,000; \$60,000
  > This takes a full year of depreciation. The truck was in service for only six months of Year 2.
- \$600,000; \$600,000
  > This carries the fund's expenditure into the government-wide statements. On the full accrual basis, the truck is capitalized, and only depreciation is an expense.

The general fund uses the current financial resources measurement focus, so the \$600,000 purchase is an expenditure (capital outlay). The government-wide statements use the economic resources focus: the truck is a capital asset, and depreciation for July through December is \$600,000 / 10 × 6/12 = \$30,000. Depreciation of an asset used only by the fire department is a direct expense of public safety.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00850">

At December 31, Year 2, Grizzly County's governmental activities report the following liabilities:

| Liability | Amount |
|---|---:|
| General obligation bonds payable, of which \$800,000 is due in Year 3 | \$10,000,000 |
| Compensated absences, of which \$300,000 is expected to be paid in Year 3 | 1,000,000 |
| Accrued interest payable on the bonds | 150,000 |

What amount should Grizzly County report as long-term liabilities due within one year in its December 31, Year 2, statement of net position?

- [o] \$1,100,000
  > The \$800,000 of bonds and the \$300,000 of compensated absences due in Year 3.
- \$1,250,000
  > This adds the accrued interest. Accrued interest payable is a current liability reported on its own line, not part of the long-term liabilities.
- \$1,800,000
  > This treats all of the compensated absences as due within one year. Only the \$300,000 expected to be paid in Year 3 is.
- \$9,900,000
  > This is the amount of long-term liabilities due in more than one year: \$9,200,000 of bonds and \$700,000 of compensated absences.

The statement of net position shows long-term liabilities in two parts, the amounts due within one year and the amounts due in more than one year. Due within one year: \$800,000 of bonds + \$300,000 of compensated absences = \$1,100,000. The remaining \$9,900,000 is due in more than one year, and the \$150,000 of accrued interest is reported with the other current liabilities.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00851">

At December 31, Year 2, Bear City's governmental activities report capital assets, net of accumulated depreciation, of \$60,000,000. Their \$25,000,000 of outstanding general obligation bonds were issued to refund bonds that had financed capital assets, and the refunding produced a deferred outflow of resources (a deferred loss on refunding) of \$500,000. Governmental activities also report \$2,000,000 of deferred outflows of resources related to pensions. What amount should Bear City report as net investment in capital assets?

- \$34,500,000
  > This subtracts the deferred loss on refunding. A deferred outflow increases net position, so a capital-related deferred outflow is added to this component.
- \$35,000,000
  > This leaves out the deferred loss on refunding. Deferred outflows related to capital assets or capital-related debt are included in this component.
- [o] \$35,500,000
  > Net capital assets of \$60,000,000, less the \$25,000,000 of capital-related bonds, plus the \$500,000 deferred outflow related to that debt.
- \$37,500,000
  > This also adds the pension deferred outflows. They do not relate to capital assets or capital-related debt, so they are part of unrestricted net position.

Net investment in capital assets is capital assets net of accumulated depreciation, less the outstanding debt used to acquire them, adjusted for deferred outflows and inflows related to those assets or that debt. The refunding bonds replaced capital-related debt, so they and the deferred loss on refunding belong here: \$60,000,000 - \$25,000,000 + \$500,000 = \$35,500,000. The pension deferred outflows are not capital-related.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00852">

During Year 2, a resident gave Bear City \$1,000,000 to create a permanent endowment. The gift must be kept intact, and its earnings must be used to buy library books. Bear City reports the endowment in a permanent fund. How should Bear City report the \$1,000,000 gift in its Year 2 government-wide statement of activities?

- As a general revenue, with property taxes
  > Contributions to permanent endowments are reported in the same manner as general revenues but separately from them, on their own line.
- As a capital grant of culture and recreation
  > The principal must be kept intact and can never be spent, so it is not a grant for the capital purposes of a function. Contributions to permanent endowments are reported on their own line.
- As an operating grant of culture and recreation
  > The principal is not available to the library program. Only the endowment's future earnings, which are restricted to buying books, will be program revenue.
- [o] On its own line, after general revenues
  > Contributions to permanent endowments are reported separately, below the general revenues, together with the other items the statement places there.

Below the general revenues, the statement of activities reports, in order, contributions to term and permanent endowments and to permanent fund principal, transfers, and unusual or infrequent items. The \$1,000,000 gift is a contribution to a permanent endowment, so it is reported on its own line after general revenues. The endowment's future earnings, restricted to buying library books, will be program revenue of culture and recreation.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00853">

For Year 2, the functions of Bear City's governmental activities report total net expense of \$14,000,000, and governmental activities report general revenues of \$15,500,000. During the year, the general fund transferred \$700,000 to the city's transit system, an enterprise fund, and \$400,000 to the debt service fund. There were no other items. What amount should Bear City report as the change in net position of governmental activities?

- \$400,000
  > This also subtracts the \$400,000 transfer to the debt service fund. Both funds are within governmental activities, so that transfer is eliminated.
- [o] \$800,000
  > General revenues of \$15,500,000, less net expense of \$14,000,000, less the \$700,000 transfer to business-type activities.
- \$1,500,000
  > This leaves out the transfer to the transit system. Transfers between governmental and business-type activities are reported on the transfers line, after general revenues.
- \$2,200,000
  > This adds the \$700,000 transfer instead of subtracting it. A transfer out of governmental activities reduces their change in net position.

The change in net position of governmental activities is net (expense) revenue plus general revenues plus or minus transfers: \$15,500,000 - \$14,000,000 - \$700,000 = \$800,000. The transfer to the transit system crosses activity types, so it appears on the transfers line, negative for governmental activities and positive for business-type activities. The transfer to the debt service fund is between two governmental funds and is eliminated.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00854">

At December 31, Year 2, Bear City's governmental funds report total fund balances of \$5,000,000. Governmental activities also have capital assets with a cost of \$55,000,000 and accumulated depreciation of \$15,000,000, general obligation bonds payable of \$18,000,000, and accrued interest payable on the bonds of \$200,000, none of which the governmental funds report. There are no other differences. What amount should Bear City report as total net position of governmental activities?

- [o] \$26,800,000
  > Fund balances of \$5,000,000, plus net capital assets of \$40,000,000, less bonds of \$18,000,000 and accrued interest of \$200,000.
- \$27,000,000
  > This leaves out the accrued interest. On the full accrual basis, interest owed at year-end is a liability even though it is not yet due.
- \$41,800,000
  > This adds capital assets at cost. Government-wide statements report capital assets net of accumulated depreciation.
- \$44,800,000
  > This leaves out the bonds. The government-wide statements report all long-term debt, which the governmental funds leave out.

Converting fund balances to net position adds the full accrual items that the funds leave out: \$5,000,000 + (\$55,000,000 - \$15,000,000) - \$18,000,000 - \$200,000 = \$26,800,000. Capital assets are reported net of depreciation, and the bonds and the accrued interest are liabilities of governmental activities.

</MultipleChoice>
