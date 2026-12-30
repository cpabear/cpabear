---
uid: far-not-for-profit-accounting
description: "Not-for-profit accounting: net assets with and without donor restrictions, contributions, and the statements. Free FAR chapter with practice questions."
---

# Not-for-Profit Accounting

<Picture name="animal-rescue" />

Private colleges, museums, charities, and nongovernmental hospitals have no owners and no profit motive, but they still need financial statements. Their readers, mainly donors, grantors, creditors, and members, want to know what resources the organization has, what restrictions donors have placed on them, and how much of its spending goes to its mission. Nongovernmental not-for-profit entities (NFPs) follow generally accepted accounting principles (GAAP) set by the Financial Accounting Standards Board (FASB), mainly Topic 958 of the Accounting Standards Codification (ASC), and they use the **full accrual basis**. FAR tests the NFP financial statements, how contributions are recognized and classified, contributed services, and transfers through intermediaries. This chapter starts with the three statements, then covers contributions and the other revenue streams, and ends with a worked statement of activities.

---

## Financial Statements Overview {/* #financial-statements-overview */}

NFPs prepare three financial statements, where a business prepares four:

| NFP Statement | Commercial Equivalent |
|---|---|
| Statement of Financial Position | Balance Sheet |
| Statement of Activities | Income Statement (and statement of changes in equity) |
| Statement of Cash Flows | Statement of Cash Flows |

There is no statement of stockholders' equity, because an NFP has no owners. **Net assets** take the place of equity, and the statement of activities reports their changes.

Every NFP must also present an **analysis of expenses by both function and nature** in one location: on the face of the statement of activities, in a separate statement (often called a statement of functional expenses), or in the notes.

| Classification Type | Examples |
|---|---|
| **Functional** (what the money was spent for) | Program services, management and general, fundraising |
| **Natural** (what kind of cost it was) | Salaries, rent, depreciation, supplies |

<MultipleChoice id="MCQ-FAR-00712">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, is not a voluntary health and welfare entity. It reports its expenses by function (program services, management and general, and fundraising) on the face of its statement of activities. What must Bruin also report about the natural classification of its expenses, such as salaries, rent, and depreciation?

- Nothing, because only voluntary health and welfare entities report it
  > This was the former rule, which the FASB replaced. Every NFP now presents an analysis of expenses by both function and nature.
- A separate statement of functional expenses, which every NFP must present
  > A separate statement is one place to present the analysis, but not the only one. The analysis may also be on the face of the statement of activities or in the notes.
- Natural classes in place of the functional classes on its statement
  > Reporting by nature does not replace reporting by function. Every NFP reports expenses by function and also analyzes them by nature.
- [o] An analysis by function and nature, in a statement or the notes
  > The analysis must show expenses by function and by nature in one location, which may be the face of the statement of activities, a separate statement, or the notes.

Every NFP reports expenses by function and presents an analysis of expenses by both function and nature in one location: on the face of the statement of activities, in a separate statement of functional expenses, or in the notes. Bruin can meet the requirement with a table in its notes that splits each natural expense category among its functions.

</MultipleChoice>

---

## Statement of Financial Position {/* #statement-of-financial-position */}

<Picture name="payday-jars" />

The statement of financial position reports assets, liabilities, and net assets. Its purpose is to give donors, creditors, and others information about the NFP's **liquidity**, its **financial flexibility**, and the relationship between its assets and liabilities. Assets are presented in order of liquidity or classified as current and noncurrent. Net assets are divided into two classes. Think of two jars of money, one of them with a donor's tag on it:

```drawing
# Net assets come in two classes
text: Two jars of money, one for each class of net assets. The jar with no tag is net assets without donor restrictions, which are undesignated or board-designated. The jar with a donor's tag is net assets with donor restrictions, which are for a purpose, for a time, or perpetual, as in an endowment.
slide: far/15.1/classes
buckets h=250
- ![jar-plain] Without donor restrictions
  - Undesignated
  - Board-designated
- ![jar-tagged] With donor restrictions
  - For a purpose or a time
  - Perpetual (endowment)
```

### Net Assets Without Donor Restrictions {/* #net-assets-without-donor-restrictions */}

These are resources with **no donor-imposed restrictions**. The governing board may set some of them aside for a purpose, creating **board-designated** funds (a board-designated endowment is sometimes called a **quasi-endowment**). Board-designated funds stay in the **without donor restrictions** class, because the board can reverse its own designation at any time. They may be shown separately within that class or disclosed in the notes.

### Net Assets With Donor Restrictions {/* #net-assets-with-donor-restrictions */}

These are resources subject to **donor-imposed** stipulations of two kinds:

- **Purpose or time restrictions**: the donor specifies how or when the funds may be used (for example, "use for scholarships next year").
- **Perpetual restrictions**: the donor requires that the principal be maintained permanently, as in an endowment. Only the investment return may be spent, subject to any further restrictions.

<Picture name="notes" />

Notes to the statement of financial position describe the amounts and purposes of donor restrictions and board designations. NFPs also disclose information about **liquidity**: qualitative information on how they manage liquid resources to meet cash needs for general expenditures within one year, and quantitative information on the financial assets available for those expenditures within one year of the balance sheet date. [Worked Example: NFP Statement of Financial Position](./nfp-statement-of-financial-position.md) builds a complete statement and its liquidity note from a trial balance and supporting documents.

---

## Statement of Activities {/* #statement-of-activities */}

The statement of activities reports revenues, expenses, gains, and losses, and the change in each class of net assets and in total net assets.

| Line Item | Description |
|---|---|
| Change in net assets without donor restrictions | Unrestricted revenues and gains, plus net assets released from restrictions, minus expenses |
| Change in net assets with donor restrictions | Restricted contributions and investment returns, minus net assets released from restrictions |
| Change in total net assets | Sum of both classes |

**Expenses are always reported in the without donor restrictions column.** When the NFP spends restricted resources for their intended purpose, the restriction is satisfied, and the amount is **reclassified** from with donor restrictions to without donor restrictions:

```journal
Dr. Net assets with donor restrictions[e] 50,000
    Cr. Net assets without donor restrictions[e] 50,000
```

This reclassification appears in the statement of activities as **net assets released from restrictions**: a decrease in the with-restrictions column and an increase in the without-restrictions column, where the related expense is reported. A time restriction is released the same way when the time passes.

```drawing
# The release moves $50,000 over to meet its expense
text: Three steps. Net assets with donor restrictions go down by the $50,000 released. Net assets without donor restrictions go up by the same $50,000. The $50,000 expense is then taken from net assets without donor restrictions.
slide: far/15.5/year/4
svg w=1680 h=470
<g><picture name="jar-tagged" x="250" y="330" width="320" height="320" /><text x="250" y="398" text-anchor="middle">With donor restrictions</text><text class="ax" x="250" y="450" text-anchor="middle">Down $50,000</text></g>
<g><picture name="jar-plain" x="840" y="330" width="320" height="320" /><text x="840" y="398" text-anchor="middle">Without donor restrictions</text><text class="ax" x="840" y="450" text-anchor="middle">Up $50,000</text></g>
<g><picture name="receipts" x="1430" y="330" width="290" height="290" /><text x="1430" y="398" text-anchor="middle">The expense</text><text class="ax" x="1430" y="450" text-anchor="middle">$50,000</text></g>
<text x="545" y="140" text-anchor="middle">Released</text><road y="190" from="450" to="640" class="green" />
<text x="1135" y="140" text-anchor="middle">Spent</text><road y="190" from="1040" to="1230" class="green" />
[phone]
cards h=170
- ![jar-tagged] With donor restrictions ;; Down $50,000: the release
- ![jar-plain] Without donor restrictions ;; Up $50,000: the release
- ![receipts] Without donor restrictions ;; Down $50,000: the expense
```

If a contribution is received and its restriction is satisfied in the **same reporting period**, the NFP may elect to report it directly as without donor restrictions. The election is an accounting policy that must be applied consistently and disclosed.

<MultipleChoice id="MCQ-FAR-00713">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, has adopted and disclosed a policy of reporting donor-restricted contributions whose restrictions are met in the year they are received as contributions without donor restrictions. In Year 2:

| Item | Amount |
|---|---:|
| Gift received in Year 2 for the Year 2 summer reading camp, all spent on the camp in Year 2 | \$60,000 |
| Time-restricted pledge made in Year 1, collected when due in Year 2 | 25,000 |
| Spent in Year 2 from a \$40,000 gift received in Year 1 for the tutoring program | 30,000 |
| Gift received in Year 2 for a new building; construction has not begun | 50,000 |

What amount should Bruin report as net assets released from restrictions in Year 2?

- [o] \$55,000
  > The pledge's time restriction expired in Year 2 (\$25,000), and \$30,000 of the tutoring gift was spent for its purpose. Under its policy, Bruin reports the camp gift as without donor restrictions from the start.
- \$65,000
  > This releases the whole \$40,000 tutoring gift. A purpose restriction is released only as the money is spent for the purpose, so \$10,000 stays restricted.
- \$105,000
  > This also releases the building gift. Construction has not begun, so the donor's purpose has not been met and the gift stays restricted.
- \$115,000
  > This also runs the camp gift through net assets with donor restrictions. Bruin's policy reports a gift whose restriction is met in the year it is received as without donor restrictions, so there is nothing to release.

Net assets are released from restrictions when the donor's purpose is met or a time restriction expires: \$25,000 for the pledge that came due and \$30,000 spent on tutoring, \$55,000 in all. The building gift stays restricted until Bruin uses it for the building. The camp gift was received and spent in the same year, and Bruin's disclosed policy reports such gifts directly as without donor restrictions, so it never enters the restricted column.

</MultipleChoice>

### Program Services vs. Supporting Services {/* #program-services-vs-supporting-services */}

Expenses are reported by **function**:

| Category | Examples |
|---|---|
| **Program services** | Direct mission activities, such as education, patient care, and research |
| **Supporting services: management and general** | Accounting, human resources, the executive office |
| **Supporting services: fundraising** | Donor solicitation, special events, grant writing |

Many natural expenses, such as salaries, occupancy, and depreciation, benefit more than one function and must be allocated across program and supporting services on a reasonable and consistent basis (for example, salaries based on estimates of time and effort, and occupancy or depreciation based on square footage). Under **ASC 958-720-50-1(d)**, every NFP must disclose in its notes a description of the **methods used to allocate costs** among program and supporting functions.

<MultipleChoice id="MCQ-FAR-00714">

Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, rescues and cares for injured bears and teaches the public about them. Its Year 1 expenses included:

| Expense | Amount |
|---|---:|
| Salaries of animal care staff | \$420,000 |
| Depreciation of the animal hospital | 60,000 |
| Bear safety brochures mailed to hikers, with no request for donations | 20,000 |
| Salaries of the executive office | 110,000 |
| Annual audit | 30,000 |
| Salary of a grant writer | 45,000 |

What amount should Grizzly report as program services expense for Year 1?

- \$440,000
  > This leaves out the depreciation of the animal hospital, as if depreciation were an administrative cost. Depreciation is a natural classification; by function, it belongs to the activity that uses the asset, here animal care.
- \$480,000
  > This leaves out the bear safety brochures. Teaching the public is part of Grizzly's mission, and the brochures ask for nothing, so they are a program cost, not fundraising.
- [o] \$500,000
  > Animal care salaries (\$420,000), depreciation of the animal hospital (\$60,000), and the educational brochures (\$20,000) all carry out the mission directly.
- \$545,000
  > This adds the grant writer's salary. Grant writing raises money for the programs but is not itself a mission activity: it is fundraising, a supporting service.

Expenses are classified by function: program services carry out the mission, and supporting services are management and general and fundraising. Grizzly's program services are \$420,000 + \$60,000 + \$20,000 = \$500,000. The executive office and the audit (\$140,000) are management and general, and the grant writer (\$45,000) is fundraising. Salaries and depreciation are natural classes, assigned to whichever function they serve.

</MultipleChoice>

### Joint Cost Allocation {/* #joint-cost-allocation */}

<Picture name="heart-mailing" />

Some activities serve both program and fundraising functions, such as a mailing that educates the public and also asks for donations. The **joint costs** of such an activity may be allocated between functions only if all three criteria are met: **purpose**, **audience**, and **content**. If any criterion is not met, all costs of the activity are reported as fundraising. The purpose and content criteria require the activity to call for a specific action that helps accomplish the mission, such as "read to your child every day," rather than only asking for money. The audience criterion fails if the audience was chosen mainly for its ability or likelihood to give, such as a list of past donors, unless it was also chosen because it needs or can act on the program message.

Bruin Community Foundation mails 100,000 brochures about childhood literacy (a program purpose) that also include a donation envelope. Total cost is \$200,000. The foundation meets all three criteria and determines that 60% of the cost relates to the educational content, so it reports \$120,000 as program expense and \$80,000 as fundraising expense. Had the mailing failed even one criterion, all \$200,000 would be fundraising expense.

```drawing
# One failed criterion makes the whole cost fundraising
text: Two bars of the $200,000 cost of the mailing. When it meets all three criteria, $120,000 is program expense and $80,000 is fundraising expense. When it fails any one of them, all $200,000 is fundraising expense.
slide: far/15.5/wrong/2
stack max=200000 It meets the purpose, audience, and content criteria
- green 120000 $120,000 ;; Program
- gray 80000 $80,000 ;; Fundraising
stack max=200000 It fails any one of the three
- gray 200000 $200,000 ;; Fundraising
```

<MultipleChoice id="MCQ-FAR-00715">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, spent \$90,000 to mail a brochure that urges parents to read to their children for 20 minutes a day and includes a reply card asking for donations. The content is, by Bruin's estimate, 40% educational. Bruin chose the recipients only because they had given to similar charities in the past. What amount, if any, of the mailing's cost should Bruin report as program services expense?

- [o] \$0
  > The audience was chosen for its likelihood to give, not for its need for the reading message, so the audience criterion fails. All \$90,000 is fundraising expense.
- \$36,000
  > This allocates 40% of the cost to programs. Joint costs may be allocated only when the purpose, audience, and content criteria are all met, and the audience criterion fails here.
- \$54,000
  > This allocates 60% to programs, the share of the content that is not educational. Even the right percentage could not be used, because the audience criterion fails.
- \$90,000
  > This treats the whole mailing as a program activity. It asks for donations, and its audience was picked for its giving history, so it is a fundraising activity.

Joint costs of an activity with both program and fundraising elements may be allocated between functions only if the activity meets all three criteria: purpose, audience, and content. The brochure's call to action (read to your children every day) can satisfy the purpose and content criteria, but the audience was selected only for its likelihood to contribute, so the audience criterion is not met. When any criterion fails, all costs of the activity, including those of the educational content, are reported as fundraising expense: \$90,000.

</MultipleChoice>

---

## Statement of Cash Flows {/* #statement-of-cash-flows */}

NFPs follow the same **ASC 230** rules as businesses and classify cash flows as operating, investing, or financing. Either the direct or the indirect method may be used.

| Activity | Examples |
|---|---|
| **Operating** | Cash from service recipients, contributions without donor restrictions, contributions restricted for current operations, interest and dividends received |
| **Investing** | Purchases and sales of investments, purchases of equipment |
| **Financing** | Proceeds from borrowing, contributions (and investment income) **restricted by donors for long-term purposes** (acquiring long-lived assets or adding to endowments) |

:::tip[Exam rule]

Contributions that donors restrict for the **acquisition of long-lived assets** or for **endowment** are **financing** inflows, not operating. A contribution the **board** designates for construction, with no donor restriction, remains an **operating** inflow.

:::

<Picture name="library-site" />

Polar University receives a \$500,000 unrestricted donation, and the board votes to set it aside for a new library wing. The \$500,000 is an operating cash inflow, because the restriction is internal, not donor-imposed. Likewise, under ASU 2023-08, crypto assets received as a contribution and converted into cash nearly immediately produce an operating cash inflow, unless the donor restricted them for a long-term purpose (then the cash is a financing inflow).

For any gift of cash, then, ask who restricted it, and for what:

```drawing
# Two questions sort a gift of cash
text: Two questions, in order. Did the donor restrict the gift? If not, it is an operating inflow, even if the board has plans for it. Is it for a long-term purpose, such as long-lived assets or an endowment? If not, it is an operating inflow. With two yes answers, it is a financing inflow.
slide: far/15.9/rule
fork
- Did the donor restrict it? ;; A board's plans do not count | No > Operating
- Is it for a long-term purpose? ;; Long-lived assets, or an endowment | No > Operating
- (end) Financing
```

<MultipleChoice id="MCQ-FAR-00716">

Which of the following Year 1 cash receipts should Polar University, a nongovernmental, not-for-profit entity, report as a financing inflow in its statement of cash flows?

- Dividends earned on investments that no donor has restricted
  > Investment income without donor restrictions is an operating cash inflow, like the interest and dividends a business receives.
- Proceeds from selling investments held in the endowment
  > Sales of investments are investing activities, whether or not the investments are held in an endowment.
- A cash gift restricted to next year's tutoring program
  > A gift restricted to current operations, such as a program, is an operating inflow. Only a donor restriction to a long-term purpose moves a gift to financing.
- [o] Dividends a donor requires Polar to add to an endowment
  > Investment income that a donor restricts to increasing an endowment is restricted to a long-term purpose, so it is a financing inflow, like the endowment gift itself.

NFPs classify cash flows as businesses do, with one addition: contributions, and investment income, that donors restrict to long-term purposes (acquiring long-lived assets or establishing or adding to an endowment) are financing inflows. Dividends that must be added to an endowment are restricted to a long-term purpose. Unrestricted investment income and gifts for current programs are operating inflows, and proceeds from selling investments are investing inflows.

</MultipleChoice>

### Indirect Method {/* #indirect-method */}

Under the indirect method, an NFP reconciles the **change in total net assets** (its counterpart to net income) to net cash from operating activities. The reconciliation adds back noncash expenses, adjusts for changes in operating assets and liabilities, and **subtracts contributions restricted for long-term purposes**, because those cash receipts belong in financing activities.

Polar University reports a \$900,000 increase in total net assets. That change includes a \$400,000 cash contribution restricted by the donor for a new laboratory building and \$150,000 of depreciation. Accounts receivable increased by \$50,000, and accounts payable increased by \$20,000.

| | Amount |
|---|---:|
| Change in net assets | \$900,000 |
| Add: depreciation | 150,000 |
| Less: increase in accounts receivable | (50,000) |
| Add: increase in accounts payable | 20,000 |
| Less: contributions restricted for long-term purposes | (400,000) |
| **Net cash provided by operating activities** | **\$620,000** |

The \$400,000 appears instead in financing activities as "proceeds from contributions restricted for the acquisition of long-lived assets."

<MultipleChoice id="MCQ-FAR-00717">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, prepares its statement of cash flows using the indirect method. For Year 1 it reports:

| Item | Amount |
|---|---:|
| Increase in total net assets | \$600,000 |
| Depreciation expense | 80,000 |
| Increase in accounts payable | 15,000 |
| Cash gift the donor restricted to a permanent endowment | 250,000 |
| Unrestricted cash gifts the board designated for a new building | 100,000 |

Both gifts were received in cash during Year 1 and are included in the increase in net assets. What amount should Bruin report as net cash provided by operating activities for Year 1?

- \$345,000
  > This also subtracts the board-designated gifts. A board designation is an internal decision, not a donor restriction, so those gifts remain operating cash inflows.
- \$415,000
  > This subtracts the increase in accounts payable. A larger payables balance means some expenses were not yet paid in cash, so the increase is added back.
- [o] \$445,000
  > Start with the \$600,000 change in net assets, add back depreciation (\$80,000) and the increase in payables (\$15,000), and subtract the endowment gift (\$250,000), which belongs in financing activities.
- \$695,000
  > This leaves the endowment gift in operating activities. Contributions that donors restrict to endowment or to buying long-lived assets are financing inflows, so the indirect method subtracts them.

\$600,000 + \$80,000 + \$15,000 - \$250,000 = \$445,000. The \$250,000 appears in financing activities as proceeds from contributions restricted for endowment. The \$100,000 the board set aside for a building stays in operating activities, because only a donor's restriction to a long-term purpose moves a contribution to financing.

</MultipleChoice>

#### Noncash Contributions and Investment Gains {/* #noncash-contributions-and-investment-gains */}

The change in net assets also includes revenues and gains that brought in no operating cash, and the reconciliation takes them out. **Realized and unrealized gains on investments** are subtracted, and losses added back: an unrealized gain brings in no cash, and the full proceeds of a sale are reported as an investing inflow, so leaving a realized gain in operating activities would count it twice. **Contributions of noncash assets**, such as donated equipment or donated securities the NFP keeps, are subtracted too, because the contribution revenue came with no cash. A gift of land, a building, or equipment is reported instead as a **noncash investing and financing activity**, disclosed with the statement.

<Picture name="giving" />

Donated securities have one more rule. If the NFP had no limitations of its own on selling them and converts them to cash nearly immediately after receiving them, the proceeds are classified as if the donor had given cash: an operating inflow, or a financing inflow if the donor restricted the gift to a long-term purpose. If instead the NFP holds the securities as investments and sells them later, the proceeds are an investing inflow.

Polar University's total net assets increased by \$700,000 in Year 1. The change includes \$60,000 of unrealized gains on investments, a \$20,000 gain on investments sold for \$220,000, and laboratory equipment donated at a fair value of \$90,000; depreciation was \$100,000. Net cash provided by operating activities is \$700,000 + \$100,000 - \$60,000 - \$20,000 - \$90,000 = \$630,000. The \$220,000 from the sale is an investing inflow, and the equipment gift is disclosed as a noncash investing and financing activity.

```drawing
# From the change in net assets to operating cash
text: A running total. The change in total net assets is $700,000. Adding back $100,000 of depreciation, and taking out $60,000 of unrealized gains, a $20,000 gain on a sale, and $90,000 of donated equipment, leaves $630,000 of net cash provided by operating activities.
slide: far/15.9/take/3
bridge h=420 $
- (start) Change in // net assets | 700000
- Depreciation | +100000
- Unrealized // gains | -60000
- Gain on // the sale | -20000
- Donated // equipment | -90000
- (total) Operating // cash | 630000
[phone]
table Year 1 | In thousands
- Change in net assets | $700
- Depreciation | 100
- Unrealized gains | (60)
- Gain on the sale | (20)
- Donated equipment | (90)
- (total) Operating cash | $630
```

<MultipleChoice id="MCQ-FAR-00718">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, prepares its statement of cash flows using the indirect method. For Year 2 it reports:

| Item | Amount |
|---|---:|
| Increase in total net assets | \$500,000 |
| Depreciation expense | 40,000 |
| Unrealized gains on investments held at year-end | 70,000 |
| Realized loss on investments sold during Year 2 for \$150,000 | 10,000 |
| Office equipment donated by a local business, at fair value | 25,000 |
| Decrease in accounts payable | 5,000 |

No contributions were restricted by donors to long-term purposes. What amount should Bruin report as net cash provided by operating activities for Year 2?

- [o] \$450,000
  > Add depreciation (\$40,000) and the realized loss (\$10,000) to the \$500,000 change in net assets, then subtract the unrealized gains (\$70,000), the donated equipment (\$25,000), and the decrease in payables (\$5,000).
- \$460,000
  > This adds the decrease in accounts payable. Paying down payables used more cash than the expenses recorded, so a decrease is subtracted.
- \$475,000
  > This leaves the donated equipment in operating activities. The gift is included in the change in net assets but brought in no cash, so it is subtracted and disclosed as a noncash investing and financing activity.
- \$520,000
  > This leaves the unrealized gains in. They raised the change in net assets but brought in no cash, so the reconciliation subtracts them.

\$500,000 + \$40,000 - \$70,000 + \$10,000 - \$25,000 - \$5,000 = \$450,000. The realized loss is added back because the full \$150,000 of sale proceeds is reported as an investing inflow, and the unrealized gains and the donated equipment are subtracted because they increased net assets without bringing in cash.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00719">

On March 1, Year 1, Polar University, a nongovernmental, not-for-profit entity, received an unrestricted gift of shares of stock with a fair value of \$80,000. Its investment committee added the shares to its investment portfolio, and Polar sold them on November 15, Year 1, for \$86,000. How should Polar classify the \$86,000 in its Year 1 statement of cash flows?

- An operating inflow, as for a gift of cash
  > Proceeds from donated securities are classified like a gift of cash only when the NFP converts them to cash nearly immediately after receiving them. Polar held these shares as an investment for more than eight months.
- A financing inflow, as for a gift to an endowment
  > Financing classification is for gifts the donor restricts to a long-term purpose, such as an endowment. This gift had no restrictions.
- A noncash activity, disclosed in a separate schedule
  > The gift of the shares brought in no cash, but their sale did. The \$86,000 is a cash receipt and is reported in the statement itself.
- [o] An investing inflow from a sale of investments
  > Polar held the donated shares in its portfolio and sold them months later, so the proceeds come from a sale of investments.

Proceeds from selling donated financial assets are classified as if the donor had given cash (an operating inflow, or a financing inflow if the gift is restricted to a long-term purpose) only when the NFP had no limitations of its own on selling them and converted them to cash nearly immediately. Otherwise, the proceeds are investing inflows. In the indirect-method reconciliation, Polar subtracts both the \$80,000 noncash contribution and the \$6,000 realized gain, because the whole \$86,000 is reported in investing activities.

</MultipleChoice>

---

## Revenue Recognition for NFPs {/* #revenue-recognition-for-nfps */}

NFP revenue falls into two broad groups: **exchange transactions** and **contributions**.

```mermaid
graph TD
    A[NFP Revenue] --> B[Exchange Transactions]
    A --> C[Contributions]
    B --> D[Apply ASC 606, Revenue from Contracts]
    C --> E[Apply ASC 958, Contribution Accounting]
    E --> F{Conditional?}
    F -->|No, unconditional| G[Recognize when received/pledged]
    F -->|Yes, conditional| H[Recognize when condition is met]
```

### Exchange Transactions {/* #exchange-transactions */}

<Picture name="museum-cafe" />

In an exchange transaction, each party receives and gives up approximately **equal value**. Tuition, patient fees, and membership dues that provide substantial benefits to members are examples. Exchange transactions follow ASC 606, the same revenue rules businesses use: revenue is recognized when (or as) the NFP satisfies a performance obligation. Exchange revenue is classified as **without donor restrictions**.

Receivables from exchange transactions are measured like any business's receivables, using the current expected credit loss (CECL) model. ASU 2025-12, eligible for testing January 1, 2027, makes that explicit for NFPs. Under ASU 2025-05, any entity may elect a practical expedient for current receivables that assumes conditions at the balance sheet date do not change. An entity that elects it and is not a public business entity, which includes every NFP, may also consider collections after the balance sheet date. Pledges (promises to give) are outside CECL's scope; Topic 958 measures them, as shown below.

### Contributions: General Rules {/* #contributions-general-rules */}

A **contribution** is an unconditional, voluntary, nonreciprocal transfer of assets (or settlement of liabilities) in which the resource provider does not receive equal value in return.

| Concept | Rule |
|---|---|
| Unconditional promise (pledge) | Recognize a receivable and **revenue** when the promise is made, net of estimated uncollectible amounts |
| Conditional promise | Do **not** recognize until the condition is met |
| Cash contributions | Recognize at the amount received |
| Noncash contributions | Recognize at **fair value** on the date of the gift |

<Picture name="foundation-grant" />

A promise is **conditional** only if it contains both a **barrier** (something the NFP must achieve, or that must happen, before it is entitled to the assets) and a **right of return** of assets transferred or a **right of release** from the promise if the barrier is not overcome. A restriction on how the money may be used is **not** a condition. A gift "for scholarships" is unconditional and restricted; a gift "if you raise a matching \$500,000" is conditional.

```drawing
# "If" decides when, and "for" decides which class
text: Two gifts. "If you raise a matching $500,000" is a condition, so there is no revenue until the money is raised. "For scholarships" is a restriction, so the gift is revenue now, with donor restrictions.
slide: far/15.2/condition/4
cards h=240
- ![hurdles] "If you raise a matching $500,000" ;; A condition: no revenue until it is met
- ![jar-tagged] "For scholarships" ;; A restriction: revenue now, with donor restrictions
```

Grants to NFPs from governments are judged by these same rules. A benefit to the general public is not value received by the government, so most such grants are contributions, often conditional ones. A common example is a cost-reimbursement grant, which pays the NFP only for the allowable costs it incurs, so the government owes nothing for amounts the NFP does not spend. Incurring the allowable costs is the barrier, so the NFP recognizes revenue as it incurs them, with a receivable for any reimbursement not yet received. ASU 2025-10, which creates a separate model for government grants, applies only to business entities and excludes NFPs.

<MultipleChoice id="MCQ-FAR-00720">

On July 1, Year 1, a state agency awarded Bruin Community Foundation, a nongovernmental, not-for-profit entity, a \$300,000 grant for a job-training program for local residents. The state reimburses allowable costs as Bruin incurs them and owes nothing for amounts not spent on them. In Year 1, Bruin incurred \$120,000 of allowable costs, of which the state paid \$90,000 by December 31 and the rest in January, Year 2. What amount should Bruin report as grant revenue for Year 1?

- \$0
  > This waits until the whole program is finished. Each allowable cost Bruin incurs overcomes part of the barrier, so revenue is recognized as the costs are incurred.
- \$90,000
  > This is the cash received. Bruin earned its right to reimbursement for all \$120,000 of costs incurred in Year 1; the \$30,000 not yet paid is a receivable.
- [o] \$120,000
  > The grant is a conditional contribution whose barrier is incurring allowable costs. Bruin overcame \$120,000 of it in Year 1.
- \$300,000
  > This recognizes the whole award when it is made. Bruin is entitled to the money only as it incurs allowable costs, so the other \$180,000 is not yet revenue.

The state receives nothing of commensurate value in return, because the training benefits the public, so the grant is a contribution. It is conditional, because it has a barrier (incurring allowable costs) and releases the state from paying amounts Bruin does not spend. Revenue is recognized as the barrier is overcome: \$120,000 in Year 1, with a \$30,000 receivable at year-end. Bruin discloses the remaining \$180,000 as a conditional promise.

</MultipleChoice>

### Unconditional Promises to Give (Pledges) {/* #unconditional-promises-to-give-pledges */}

When a donor makes an unconditional pledge, the NFP records a receivable and revenue immediately, even though the cash comes later.

On November 15, a donor pledges \$100,000 to Bruin Community Foundation, payable in full on March 1 of the following year. The foundation estimates that 3% will be uncollectible. Because the cash is due in a later period, the pledge carries an **implied time restriction**, so the revenue is reported as with donor restrictions:

```journal
Nov 15
Dr. Pledges receivable[a] 100,000
    Cr. Allowance for uncollectible pledges[ca] 3,000
    Cr. Contribution revenue (with donor restrictions)[r] 97,000
```

Pledges due in more than one year are recorded at the **present value** of the estimated future cash flows. The discount is later accreted as additional **contribution revenue**, not interest income.

<MultipleChoice id="MCQ-FAR-00721">

In Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, received the following:

| Item | Amount |
|---|---:|
| Unconditional pledge made November 15, Year 1, with no stipulation about its use, payable March 1, Year 2; Bruin expects 5% to be uncollectible | \$80,000 |
| Promise to give if Bruin raises \$100,000 of matching gifts by June 30, Year 2 (the donor is released if it does not) | 50,000 |
| Cash gift with no donor restrictions | 30,000 |

What amount should Bruin report as contribution revenue with donor restrictions for Year 1?

- \$0
  > This treats the pledge as without donor restrictions because the donor named no purpose. A pledge payable in a later period carries an implied time restriction, so it is revenue with donor restrictions.
- [o] \$76,000
  > The pledge is recognized when made, net of the 5% Bruin expects not to collect (\$80,000 × 95%), and its cash is due in Year 2, so it is with donor restrictions.
- \$80,000
  > This records the pledge at its face amount. An unconditional pledge is recognized net of the amount Bruin does not expect to collect, here \$4,000.
- \$126,000
  > This also counts the matching promise. A promise with a barrier and a right of release is conditional and is not recognized until Bruin raises the matching gifts.

An unconditional promise to give is recognized as a receivable and revenue when it is made, net of estimated uncollectible amounts: \$80,000 - \$4,000 = \$76,000. Because its cash is due in a later period, the pledge carries an implied time restriction and is reported with donor restrictions, even though the donor named no purpose. The matching promise is conditional and is not recognized, and the \$30,000 cash gift is revenue without donor restrictions.

</MultipleChoice>

#### Intentions to Give and Bequests {/* #intentions-to-give-and-bequests */}

<Picture name="will" />

Not every statement about future giving is a promise. A promise to give, written or oral, is recognized only when there is sufficient verifiable evidence that the donor made it and the NFP received it. An **intention to give** is not a promise and is not recognized. The common example is a will. A donor who tells Bruin Community Foundation that she has named it in her will can change the will at any time while she is alive, so Bruin records nothing.

A **bequest** becomes an unconditional promise to give after the donor dies, when the probate court declares the will valid. The NFP then recognizes a receivable and contribution revenue for the fair value of what it will receive, even though the estate may not pay for months.

Suppose a donor tells Bruin in Year 1 that she has left it \$100,000 in her will. She dies in Year 3, and in December, Year 3, the probate court declares the will valid; the estate pays in Year 4. Bruin records nothing in Year 1 or Year 2 and recognizes the bequest in Year 3:

```journal
Dr. Bequest receivable[a] 100,000
    Cr. Contribution revenue[r] 100,000
```

```drawing
# The court's decision makes it revenue, not the will or the cash
text: A timeline of four years. In Year 1, the donor tells Bruin about her will, and until the court acts, Bruin has only an intention to give and records nothing. In December, Year 3, the court declares the will valid, and Bruin has $100,000 of revenue. In Year 4, the estate pays, which is only cash.
slide: far/15.2/wills
timeline 0..48 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- year gray 24..36 Year 3
- year gray 36..48 Year 4
- span gray 4..35 An intention to give: no entry
- 4 w=380 She tells Bruin ;; It is in her will
- 35 w=420 The will is valid ;; __$100,000 of revenue__
- 45 w=300 The estate pays ;; Only cash
```

<MultipleChoice id="MCQ-FAR-00722">

During Year 2, Bruin Community Foundation, a nongovernmental, not-for-profit entity, had the following:

| Item | Amount |
|---|---:|
| Letter from a living donor saying she has named Bruin in her will | \$200,000 |
| Bequest from a donor who died in Year 1; the probate court declared the will valid in November, Year 2, and the estate will pay in March, Year 3 | 120,000 |
| Signed, unconditional pledge from another donor in December, Year 2, payable in June, Year 3 | 30,000 |

Bruin expects to collect the bequest and the pledge in full. What amount, if any, should Bruin report as contribution revenue from these items for Year 2?

- \$0
  > This waits for cash. Unconditional promises to give, including a bequest under a will the court has declared valid, are recognized when Bruin's right to them arises, even if payment comes later.
- \$30,000
  > This leaves out the bequest until the estate pays. Once the probate court declares the will valid, the bequest is an unconditional promise to give and is recognized then.
- [o] \$150,000
  > The bequest (\$120,000) became an unconditional promise when the will was declared valid in Year 2, and the signed pledge (\$30,000) is recognized when it is made.
- \$350,000
  > This also counts the letter about the living donor's will. She can change her will at any time, so the letter is an intention to give, not a promise, and is not recognized.

An unconditional promise to give is recognized when it is made, even when the cash comes in a later year. A will can be changed while its maker lives, so a donor's statement that she has named Bruin in her will is only an intention to give. After a donor dies and the probate court declares the will valid, the bequest is an unconditional promise. Both promises are due within a year, so Bruin records them at the amounts it expects to collect, with no discount to present value. Contribution revenue for Year 2 is \$120,000 + \$30,000 = \$150,000.

</MultipleChoice>

#### A Pledge Paid Over Five Years {/* #a-pledge-paid-over-five-years */}

<Picture name="three-signers" />

On December 31, Year 1, the 100 workers at Polar Inc. sign one letter to Bear Haven, a nongovernmental, not-for-profit animal shelter. Each of them will give \$1,000 on December 31 of each of the next five years, Years 2 through 6, so the letter promises \$100,000 a year and \$500,000 in all. It has no conditions and names no purpose. From earlier pledges like this one, Bear Haven expects 10% of each payment not to come, and it discounts pledges at 5%. The present value factor at 5% for an ordinary annuity of five payments is 4.329477.

The promise is unconditional, so all of it is revenue in Year 1, at what it is worth on that day:

- **Expected cash:** \$100,000 × 90% = \$90,000 a year, or \$450,000 in all. The other \$50,000 is the allowance.
- **Present value:** \$90,000 × 4.329477 = **\$389,653**. This is the revenue. Each payment is worth less than the one before it, from \$85,714 for the first (which would grow to \$90,000 in one year at 5%) down to \$70,517 for the last.
- **Discount:** \$450,000 - \$389,653 = \$60,347.

```journal
Dec 31, Year 1
Dr. Pledges receivable[a] 500,000
    Cr. Allowance for uncollectible pledges[ca] 50,000
    Cr. Discount on pledges receivable[ca] 60,347
    Cr. Contributions with donor restrictions[r] 389,653
```

<Picture name="jars-away" />

Take the 10% off the payments, not off the answer. The full \$100,000 a year is worth \$432,948 today. Subtracting \$50,000 from that leaves \$382,948, which is too low. The \$50,000 would have come over five years, so it is worth only \$43,295 today.

One year later, on December 31, Year 2, three things happen:

- **The discount shrinks.** One year of it is 5% of the \$389,653 carrying amount, or \$19,483. It is contribution revenue, in the pledge's own class.
- **The cash comes in.** Ninety workers pay \$90,000, which collects part of the receivable and is not new revenue. The \$10,000 that the other ten do not pay is written off against the allowance. There is no loss, because Bear Haven expected it.
- **The time restriction on that year's payment ends.** The \$90,000 is released, and Bear Haven can spend it.

```journal
Dec 31, Year 2
Dr. Discount on pledges receivable[ca] 19,483
    Cr. Contributions with donor restrictions[r] 19,483
```

```journal
Dec 31, Year 2
Dr. Cash[a] 90,000
Dr. Allowance for uncollectible pledges[ca] 10,000
    Cr. Pledges receivable[a] 100,000
```

```journal
Dec 31, Year 2
Dr. Net assets with donor restrictions[e] 90,000
    Cr. Net assets without donor restrictions[e] 90,000
```

So a year that brings in \$90,000 of cash has only \$19,483 of revenue. The usual mistake is to record the \$90,000 as a contribution again when it arrives:

| Statement of activities, Year 2 | Without donor restrictions | With donor restrictions | Total |
|---|---:|---:|---:|
| Contributions (one year of the discount) | \$0 | \$19,483 | \$19,483 |
| Net assets released from restrictions | 90,000 | (90,000) | 0 |
| **Change in net assets, before expenses** | **\$90,000** | **(\$70,517)** | **\$19,483** |

The same three things happen every year until nothing is left. The balance of net assets with donor restrictions equals the net receivable on every December 31, and the revenue of the six years adds up to the cash:

| Year | Contribution revenue | Cash collected | Pledges receivable, net, December 31 |
|---|---:|---:|---:|
| Year 1 | \$389,653 | \$0 | \$389,653 |
| Year 2 | 19,483 | 90,000 | 319,136 |
| Year 3 | 15,957 | 90,000 | 245,093 |
| Year 4 | 12,255 | 90,000 | 167,348 |
| Year 5 | 8,367 | 90,000 | 85,715 |
| Year 6 | 4,285 | 90,000 | 0 |
| **In all** | **\$450,000** | **\$450,000** | |

Each year's revenue after Year 1 is 5% of the balance before it, and Year 6 takes up \$1 of rounding.

```drawing
# What is left of the pledge, year by year
text: Five stacked columns, one for each December 31 from Year 1 to Year 5. Each column is the amount promised and not yet collected. In Year 1, $389,653 of the $500,000 is the net receivable, and the other $110,347 is the discount and the allowance together. In Year 2, $319,136 is left with $80,864 over it, in Year 3, $245,093 with $54,907, in Year 4, $167,348 with $32,652, and in Year 5, $85,715 with $14,285. The last payment, in Year 6, brings all of it to zero.
slide: far/15.3/years/2
columns h=440 $ stacked
- (legend) green Pledges receivable, net
- (legend) gray Discount and allowance
- Year 1 | 389653 | 110347
- Year 2 | 319136 | 80864
- Year 3 | 245093 | 54907
- Year 4 | 167348 | 32652
- Year 5 | 85715 | 14285
[phone]
table | Net | Discount and // allowance
- Year 1 | $389,653 | $110,347
- Year 2 | 319,136 | 80,864
- Year 3 | 245,093 | 54,907
- Year 4 | 167,348 | 32,652
- Year 5 | 85,715 | 14,285
```

The discount rate is set when the promise is first recorded, and it is not changed later, even if market rates move (ASC 958-605-30-5), unless the NFP has elected to report the pledge at fair value.

<RealExample logos="american-heart-association" title="The discount comes back as contributions">

<Picture name="hourglass" />

On June 30, 2026, the American Heart Association had been promised about \$517 million that it had not received yet, and it reported \$440 million of it, after a discount of about \$74 million and an allowance of about \$3 million. Its [audited statements](https://www.heart.org/-/media/Annual-Report/2025-2026-Annual-Report-Files/FY_25_26_American_Heart_Association_Audited_Financial_Statements.pdf?sc_lang=en) say what happens to the discount later: "Accretion of the discounts is recognized as contribution revenue using the effective-interest method."

</RealExample>

<MultipleChoice id="MCQ-FAR-01516">

On December 31, Year 1, a donor unconditionally promised Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$100,000 on each December 31 of Years 2, 3, and 4, with no stipulation about its use. Bruin expects to collect every payment and recorded the pledge at \$272,325, its present value at 5%. It received the Year 2 payment on time. What amount should Bruin report as the change in net assets with donor restrictions from the pledge for Year 2?

- (\$100,000)
  > This is the release alone. The pledge also earns one year of its discount, \$13,616, which is contribution revenue with donor restrictions.
- [o] (\$86,384)
  > One year of the discount adds \$13,616 (\$272,325 × 5%), and the payment that came due releases \$100,000.
- \$13,616
  > This is the discount alone. The time restriction on the \$100,000 payment ended when it came due, so that amount is released from this class.
- \$113,616
  > This counts the \$100,000 as a new contribution. It was part of the revenue recorded in Year 1, so the cash only collects a receivable.

The discount is accreted at the original rate and reported as contribution revenue in the pledge's own class: \$272,325 × 5% = \$13,616. The \$100,000 payment collects a receivable, and its time restriction ends when it is due, so \$100,000 is released to net assets without donor restrictions. The class with donor restrictions changes by \$13,616 - \$100,000 = (\$86,384). It ends the year at \$185,941, the same as the net receivable.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01517">

On December 31, Year 1, Koala College, a nongovernmental, not-for-profit entity, recorded an unconditional promise of \$400,000, due in five years, at its present value, using a 4% rate. It has not elected to report pledges at fair value. One year later, market rates have risen to 6%, and Koala still expects the full amount. How should Koala measure the pledge on that date?

- [o] At present value, discounted at the original 4%
  > The rate is set when the promise is first recorded, and a later change in market rates does not change it.
- At present value, discounted at the current 6%
  > This remeasures the pledge as if Koala reported it at fair value. Without that election, the original rate stays for the life of the pledge.
- At the amount recorded in Year 1, with no accretion
  > The payment is now a year closer, so the pledge is worth more. One year of the discount is added to the receivable and to contribution revenue.
- At the \$400,000 that Koala expects to collect
  > An NFP may skip the discount only for a pledge due within one year. This one is still due in four years.

A pledge due in more than one year is recorded at the present value of the cash that the NFP expects. The discount rate is set on that day and not changed later, unless the NFP has elected to report the pledge at fair value. So Koala keeps the 4% rate: it adds one year of the discount to the receivable and reports that amount as contribution revenue. The rise in market rates has no effect.

</MultipleChoice>

#### When the Time Restriction on a Pledge Ends {/* #when-the-time-restriction-on-a-pledge-ends */}

The implied time restriction on a pledge generally ends when a payment is **due**, not when it is collected. Suppose that the workers' Year 3 payment, due December 31, reaches Bear Haven on January 20, Year 4. The release still belongs to Year 3. Until the cash arrives, the payment is a receivable like any other, without donor restrictions.

The restriction is only implied, so it gives way to what the donor says. If the letter, or the circumstances around it, make clear that the gift is meant to support the current year's activities, the pledge has no time restriction, even though the cash comes later.

<Picture name="dog-shot" />

A pledge can also have a purpose. A donor who promises money in later years for a vaccination program has set two restrictions, a date and a purpose, and the release waits until **the last one** has ended (ASC 958-205-45-9). The date comes first, because Bear Haven cannot spend money on a purpose before the money is available. Suppose a donor promises \$60,000 on December 31, Year 1, for vaccinations, payable on December 31, Year 2 (a future period, which creates an implied time restriction under ASC 958-605-45-5), and Bear Haven spends \$80,000 of its own cash on vaccinations during Year 2 before December 31. That spending releases nothing: the pledge was not yet due. On December 31, Year 2, the time restriction expires, and if Bear Haven spends at least \$60,000 on vaccinations in Year 3, the \$60,000 is released in Year 3.

A pledge to buy or build a long-lived asset is an exception. The donor's own words count for more than an implied date, so the pledge is generally released when the asset is placed in service, even if some payments are not due yet (ASC 958-205-45-10A).

```drawing
# The release waits for the last restriction
text: A timeline of Year 2 and Year 3 for a $60,000 pledge made on December 31, Year 1, for vaccinations. The $80,000 spent during Year 2 is too early, so it releases nothing. The pledge is due on December 31, Year 2, which meets the time restriction. The $60,000 spent during Year 3 meets the purpose, and the pledge is released.
slide: far/15.3/change/4
timeline 0..12 pad=0
- year gray 0..6 Year 2
- year gray 6..12 Year 3
- 3 $80,000 spent ;; Too early: __=yellow no release__
- 6 ^ The pledge is due ;; Time is met
- 9 $60,000 spent ;; __Released__
```

<MultipleChoice id="MCQ-FAR-01518">

In December, Year 1, Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, received two unconditional pledges, which it expected to collect in full:

| Pledge | Due | Collected |
|---|---|---|
| \$40,000, with no stated purpose | December 15, Year 2 | January 12, Year 3 |
| \$60,000 for its ranger program | December 31, Year 2 | December 31, Year 2 |

From February to October, Year 2, Grizzly spent \$75,000 of its other cash on the ranger program. What amount should Grizzly report as net assets released from restrictions for Year 2?

- \$0
  > This waits for the cash from the first pledge. An implied time restriction ends when a pledge is due, so the \$40,000 is released in Year 2.
- [o] \$40,000
  > The first pledge came due in Year 2, which ended its only restriction. The second still has to be spent on the ranger program after its due date.
- \$60,000
  > This releases each pledge as its cash arrives. The first pledge is released when it is due, and the second when both its date and its purpose have been met.
- \$100,000
  > This lets the earlier spending release the second pledge. Money that is not yet available cannot be spent on a purpose, so spending before the due date does not count.

A pledge with no stated purpose has only an implied time restriction, which generally ends when the payment is due, not when it is collected: \$40,000 is released in Year 2. The ranger pledge has two restrictions, a date and a purpose, and is released when the last one ends. The \$75,000 was spent before the pledge was due, so it does not meet the purpose. The \$60,000 is released once Grizzly spends that much on the program after December 31, Year 2.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01519">

In January, Year 1, a donor unconditionally promised Bear Valley Hospital, a nongovernmental, not-for-profit entity, \$500,000 to build a clinic, payable in five equal installments on December 31 of Years 1 through 5. The donor set no period of use. The clinic was placed in service on July 1, Year 2, with a 20-year useful life. When should the hospital release the donor's restriction?

- As each payment comes due, in Years 1 through 5
  > This applies the implied time restriction of a pledge with no stated purpose. Here the donor's purpose, building the clinic, counts for more than the payment dates.
- In Year 5, when the last payment has been collected
  > Collection does not decide a release. The donor's purpose was met in Year 2, even though the hospital still had payments to receive.
- Over the clinic's 20-year useful life, from Year 2
  > The restriction would run on only if the donor had said how long the clinic must be used. The clinic is depreciated over 20 years, but the release is not spread with it.
- [o] In Year 2, when the clinic is placed in service
  > The donor's purpose was to build the clinic, and it is met once the clinic is ready for use, even with payments still to come.

A pledge to buy or build a long-lived asset is generally released when the asset is placed in service, even if some payments are not due yet, because the donor's stated purpose counts for more than an implied time restriction. With no stipulation about how long the clinic must be used, the whole restriction ends at once, on July 1, Year 2. Depreciation is an expense of later years in the without donor restrictions column, and it releases nothing.

</MultipleChoice>

#### When Less of a Pledge Will Come {/* #when-less-of-a-pledge-will-come */}

<Picture name="closed-office" />

An allowance recorded on the day of the promise only makes the revenue smaller. A drop in what the NFP expects to collect **after** that day is different: it is a loss. Expenses are reported only in the without donor restrictions column, so a drop in a pledge that is still with donor restrictions is reported as a **loss**, not an expense, in the with donor restrictions column (ASC 958-310-45-3).

Suppose that after the payment on December 31, Year 3, Polar Inc. closes, and Bear Haven now expects only half of the \$90,000 a year that it was counting on. At the same 5%, the pledge is worth half as much, \$122,547 in place of \$245,093:

```journal
Dec 31, Year 3
Dr. Loss on uncollectible pledges (with donor restrictions)[lo] 122,546
Dr. Discount on pledges receivable[ca] 12,454
    Cr. Allowance for uncollectible pledges[ca] 135,000
```

The allowance rises by the \$135,000 that will not come (\$45,000 a year for three years), and the discount falls by the part that belonged to it.

<MultipleChoice id="MCQ-FAR-01520">

At December 31, Year 2, Koala College, a nongovernmental, not-for-profit entity, has a donor's pledge for scholarships with a net carrying amount of \$91,670: the present value, at its original 6% rate, of \$50,000 payments due on December 31 of Years 3 and 4. That day, Koala learns that the donor is insolvent, and it now expects only 40% of each payment. What amount should Koala report as a loss, and in which class of net assets, respectively?

- \$36,668; with donor restrictions
  > This is the 40% that Koala still expects. The loss is the other 60% of the carrying amount.
- \$55,002; without donor restrictions
  > This puts the loss where expenses go. The pledge is still with donor restrictions, so its decrease is a loss in that class.
- [o] \$55,002; with donor restrictions
  > The pledge is worth 60% less than its carrying amount, and the scholarship pledge is still in net assets with donor restrictions.
- \$60,000; with donor restrictions
  > This is 60% of the \$100,000 of future payments. The pledge is carried at present value, so the loss is measured at present value too.

A drop in what an NFP expects to collect on a pledge after the day it was recorded is a loss, not less contribution revenue. At the original 6%, the payments still expected are worth \$91,670 × 40% = \$36,668, so the loss is \$91,670 - \$36,668 = \$55,002. Expenses are reported only in the without donor restrictions column, so the decrease in a pledge that is still with donor restrictions is reported as a loss in the with donor restrictions column.

</MultipleChoice>

#### The Note on Pledges {/* #the-note-on-pledges */}

The statement of financial position shows one net amount, so the notes explain it. An NFP discloses how much of its unconditional promises is due **within one year**, in **one to five years**, and in **more than five years**, along with the allowance (ASC 958-310-50-1), and it shows the discount there or on the face of the statement (ASC 958-310-45-1). Strictly, the allowance that the standard asks for holds only what the NFP found uncollectible after it recorded the promise. This chapter puts the first day's estimate in it too, and the net amount is the same either way. So the amounts by due date below are what donors promised, before either deduction. Bear Haven's last payment is due exactly five years after the first balance sheet date, so nothing is in the third group:

```statement
Bear Haven
Note: Pledges receivable
December 31, Year 1

| Amount
Due within one year | $100,000
Due in one to five years | 400,000
---
  Promised in all | 500,000
Less: allowance for uncollectible pledges | (50,000)
Less: discount to present value | (60,347)
---
Pledges receivable, net | $389,653
===
```

<Picture name="dinosaur-box" />

Conditional promises are left out of these amounts and disclosed on their own, because none of them is a receivable yet.

A real note has the same steps. On June 30, 2026, donors had promised the American Museum of Natural History, in New York, \$41.6 million that it had not received yet: \$11.3 million due within one year, \$18.9 million in one to five years, and \$11.4 million after that. The museum's balance sheet shows \$34.5 million, after a discount of \$6.5 million and an allowance of \$0.6 million. The note in its [audited statements](https://www.amnh.org/content/download/434105/6315256/file/consolidated-financial-statements-for-fiscal-years-ended-june-30-2026-and-2025.pdf) adds that its discount factors are set in the fiscal year in which each contribution begins and "are not subsequently adjusted".

<MultipleChoice id="MCQ-FAR-01521">

At December 31, Year 1, Polar University, a nongovernmental, not-for-profit entity, has an unconditional pledge of \$200,000 due on June 30 of each of Years 2 through 8. It has recorded an allowance of \$70,000 and a discount of \$203,000 on the pledge. Another donor promised \$300,000, payable in Year 4 only if Polar raises the same amount from others. What amount should Polar disclose in its notes as unconditional promises due in one to five years?

- \$527,000
  > This subtracts the allowance and the discount. The amounts by due date are what donors promised, and the note shows the two deductions apart from them.
- [o] \$800,000
  > The payments of Years 3, 4, 5, and 6 are due more than one year and no more than five years after the balance sheet date: 4 × \$200,000.
- \$1,000,000
  > This also counts the payment of June 30, Year 2. It is due within one year, which is a group of its own.
- \$1,100,000
  > This adds the matching promise. A conditional promise is not a receivable yet, so it is disclosed apart from the unconditional ones.

The note groups unconditional promises by when they are due, counted from the balance sheet date: within one year (June 30, Year 2, \$200,000), in one to five years (June 30 of Years 3 through 6, \$800,000), and in more than five years (June 30 of Years 7 and 8, \$400,000). From the total of \$1,400,000, it subtracts the allowance and the discount to reach the net receivable of \$1,127,000. The conditional promise is disclosed on its own, with the amount and its condition.

</MultipleChoice>

### Conditional Promises {/* #conditional-promises */}

A conditional promise is **not** recognized as revenue or a receivable until the condition is met. Kodiak Partners pledges \$200,000 to Bear Valley Hospital on the condition that the hospital raises \$500,000 in matching funds by December 31. Until the hospital reaches the \$500,000 threshold, it records nothing. Once the condition is met:

```journal
Dr. Pledges receivable[a] 200,000
    Cr. Contribution revenue[r] 200,000
```

<Picture name="lab" />

In 2013, Nike co-founder Phil Knight and his wife, Penny, pledged \$500 million to a cancer institute in Oregon, which had to raise another \$500 million within two years. "If the campaign raises \$499 million, we are relieved of our pledge," Knight said, [as OPB reported](https://www.opb.org/news/article/cure-cancer-oregon-knight-institute-quest/). In June 2015, the institute's university [announced](https://news.ohsu.edu/2015/06/25/ohsu-sets-fundraising-record-by-meeting-1-billion-challenge-from-nike-co-founder-and-wife) that the money had been raised. We have not seen how the pledge was recorded. Under the rule above, though, a nongovernmental, not-for-profit organization that is promised money on such terms faces a barrier, and its donor has a right of release, so it has no revenue until the money is raised.

#### Conditional Gifts Received in Advance {/* #conditional-gifts-received-in-advance */}

Donors sometimes pay part of a conditional promise before the condition is met. The NFP holds the cash, but it has no right to keep it until it overcomes the barrier, so it records a liability, a **refundable advance**, not revenue. When the barrier is overcome, the advance becomes contribution revenue, along with any unpaid part of the promise, which is now an unconditional promise to give. Until then, the unpaid part is not recorded at all; the NFP discloses its conditional promises in the notes, with the amounts promised and a description of the conditions.

Panda Industries promises Bear Valley Hospital \$300,000 if the hospital obtains a state license for a new clinic by December 31, and it pays \$150,000 in advance on March 1. If the hospital fails, it must return the advance, and Panda owes nothing more.

```journal
Mar 1
Dr. Cash[a] 150,000
    Cr. Refundable advance[l] 150,000
```

The license is granted on October 15, so the condition is met:

```journal
Oct 15
Dr. Refundable advance[l] 150,000
Dr. Pledges receivable[a] 150,000
    Cr. Contribution revenue[r] 300,000
```

Meeting a condition and satisfying a restriction are different events. If Panda had also required the money to be spent on the clinic, the \$300,000 would be revenue with donor restrictions in October, released as the hospital spends it.

<MultipleChoice id="MCQ-FAR-00723">

In October, Year 1, Kodiak Corp. promised Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$200,000 only if it enrolls 500 children in its literacy program by June 30, Year 2. If Bruin falls short, it must return any amount advanced. Kodiak advanced \$80,000 in November, Year 1, and Bruin had enrolled 320 children by year-end. What amounts should Bruin report as contribution revenue for Year 1 and as a refundable advance at December 31, Year 1, respectively?

- [o] \$0; \$80,000
  > The barrier (500 children) has not been overcome, so nothing is revenue yet. The cash Bruin holds is a refundable advance, a liability.
- \$0; \$200,000
  > This records the whole promise as a receivable and a liability. The unpaid \$120,000 of a conditional promise is not recorded; Bruin discloses it in the notes.
- \$80,000; \$0
  > This treats the cash as earned when received. Cash paid on a conditional promise before the barrier is overcome must be returned if Bruin fails, so it is a liability.
- \$200,000; \$0
  > This treats the enrollment target as a restriction on how the money is used. A barrier with a right of release and a right of return makes the promise conditional, so it is not recognized until the barrier is overcome.

Kodiak's promise has a barrier (enrolling 500 children by a set date) and a right of release and return if Bruin fails, so it is a conditional promise. Enrolling 320 children is progress, but the barrier is overcome only at 500. Until then, the \$80,000 received is a refundable advance, and the other \$120,000 is disclosed as a conditional promise. When Bruin reaches 500 children, it moves the advance to contribution revenue and records the rest of the promise as a receivable and revenue.

</MultipleChoice>

### Contributed Services {/* #contributed-services */}

<Picture name="builder" />

Volunteers give NFPs enormous amounts of time, but most of it is not recorded. Contributed services are recognized as contribution revenue only if **either** of these criteria is met:

1. The services **create or enhance a nonfinancial asset** (for example, a contractor builds a wall for a charity), **or**
2. **All three** of the following are true: the services require **specialized skills**, the person providing them **possesses those skills**, and the services would typically need to be **purchased** if not donated (for example, an attorney donates legal work).

When a service qualifies, the NFP records contribution revenue and an equal expense (or an asset, if the service created or enhanced a nonfinancial asset), measured at fair value.

A licensed CPA donates 40 hours of accounting services to Polar University. The CPA's normal billing rate is \$250 per hour, so the services are worth \$10,000 (40 × \$250). The services require specialized skills that the university would otherwise purchase:

```journal
Dr. Accounting expense[x] 10,000
    Cr. Contribution revenue (donated services)[r] 10,000
```

By contrast, fifteen volunteers who spend 200 hours sorting donations at Bruin Community Foundation's warehouse provide valuable help, but the work requires no specialized skills and does not enhance a nonfinancial asset. **No entry** is recorded. The same is true of general volunteers at a soup kitchen or gift shop.

<RealExample logos="wikipedia" title="Volunteers' time, and lawyers' time">

<Picture name="laptop" />

Wikipedia shows both sides of the rule. Volunteers all over the world do most of the work on it, and [the statements](https://upload.wikimedia.org/wikipedia/foundation/b/b3/Wikimedia_Foundation_FY26_Audit_Report_Final.pdf) of the nonprofit behind it, the Wikimedia Foundation, put no value on their time, because it does not meet the criteria. The same statements, for the year ended June 30, 2026, do record about \$461,000 of donated legal services, skilled work that the foundation would otherwise have to pay for.

</RealExample>

<MultipleChoice id="MCQ-FAR-00724">

Bear Haven, a nongovernmental, not-for-profit animal shelter, relies on volunteers. Which of the following donated services should Bear Haven recognize as contribution revenue?

- Local high school students who walk and feed the animals on weekends
  > This work needs no specialized skills and creates no nonfinancial asset, so it is not recognized, however valuable it is to the shelter.
- A practicing attorney who spends Saturdays answering the shelter's phones
  > The attorney has specialized skills, but answering phones does not require them. The test looks at the service provided, not at who provides it.
- Board members who attend monthly meetings and approve the annual budget
  > Governance by volunteer board members is not a specialized service the shelter would otherwise purchase, and it creates no nonfinancial asset.
- [o] A licensed electrician who rewires the kennel building at no charge
  > The rewiring enhances a nonfinancial asset, the building. It would also qualify under the second test: it requires specialized skills, the electrician has them, and the shelter would otherwise pay for the work.

An NFP recognizes contributed services, at fair value, only if they create or enhance a nonfinancial asset, or if they require specialized skills, are provided by people who have those skills, and would typically be purchased if not donated. The electrician's work meets both tests. The other three, though useful, meet neither, so Bear Haven records no entry for them and may describe them in the notes.

</MultipleChoice>

### Contributed Collection Items {/* #contributed-collection-items */}

Works of art, historical treasures, and similar items **need not be capitalized** if all three conditions are met:

1. The items are **held for public exhibition, education, or research** in furtherance of public service, not for financial gain.
2. The items are **protected, kept unencumbered, cared for, and preserved**.
3. The NFP's policy requires proceeds from sales of collection items to be used to acquire **other collection items** or for the **direct care** of existing collections.

If the NFP elects not to capitalize, it records neither an asset nor revenue. The policy must be applied consistently and disclosed.

<RealExample logos="moma" title="A museum with no art on its balance sheet">

<Picture name="painting" />

The Museum of Modern Art in New York has made that choice. It owns Van Gogh's *The Starry Night*, but on [its statement of financial position](https://production-gcp.moma.org/docs/about/MoMAFY_26.pdf) for June 30, 2026, the line for its collections has only a dash, and none of its \$2.8 billion of assets is art. When the museum buys a work, its net assets go down, and no asset takes the place of the cash: it spent about \$20 million on art in fiscal 2026. Another museum may choose to capitalize its collection.

</RealExample>

### Contributed Materials and Supplies {/* #contributed-materials-and-supplies */}

Significant contributed materials are recognized at **fair value** as both an asset (or an expense, if used immediately) and contribution revenue:

```journal
Dr. Inventory (donated supplies)[a] 15,000
    Cr. Contribution revenue (donated materials)[r] 15,000
```

Contributed nonfinancial assets (gifts in kind) are presented as a **separate line item** in the statement of activities, apart from contributions of cash and other financial assets. Under **ASU 2020-07** (ASC 958-605-50-1A), the notes must also provide three mandatory disclosures:

1. **Disaggregation by category and use:** Break down contributed nonfinancial assets by category (such as food, medicines, clothing, services, or use of facilities) and state qualitatively whether each category was **monetized** (sold) or **utilized** during the period. For categories that were utilized, describe the **programs or other activities** in which the assets were used.
2. **Monetization policy:** State the NFP's **policy (if any)** about monetizing rather than utilizing contributed nonfinancial assets.
3. **Donor restrictions, valuation techniques, and principal market:** Describe any **donor-imposed restrictions** on the contributed nonfinancial assets, the **valuation techniques and inputs** used to determine fair value at initial recognition, and the **principal market** (or most advantageous market) used to measure fair value if a donor-imposed restriction prohibits the NFP from selling or using the assets in that market.

Fair value has to come from the right **market**, one where the goods can be sold. In the example in ASU 2020-07 (ASC 958-605-55-70V), an NFP values donated food, clothing, and household goods at wholesale prices for similar products in the United States. It also receives medicines that cannot legally be sold in the United States, and it values those at wholesale prices in the countries where they can be sold, not at U.S. prices.

```drawing
# The price comes from a market where the goods can be sold
text: Two gifts and their markets. Canned food is valued at wholesale prices in the United States. Medicine that cannot be sold in the United States is valued at wholesale prices where it can be sold.
slide: far/15.8/food/3
cards h=240
- ![grocery-aisle] Canned food ;; Wholesale prices // in the United States
- ![medicine] Medicine that cannot be sold in the U.S. ;; Wholesale prices // where it can be sold
```

The choice of market can matter more than anything else about the gift. In January 2019, California's attorney general [announced a settlement](https://oag.ca.gov/news/press-releases/attorney-general-becerra-announces-410000-settlement-giving-children-hope-after) with a charity called Giving Children Hope. Two of its affiliates had bought medicines from a wholesaler in the Netherlands for less than \$225,000 and donated them to the charity, which reported them as gifts worth more than \$34.9 million, using U.S. prices. "GCH should not have reported \$34.9 million in revenue and donations when the pharmaceuticals cost less than \$225,000," the attorney general said. The charity agreed to pay \$400,000 and to end its program of donated medicines. When you check a gift in kind, look at where the price came from, and look twice at a gift from the NFP's own affiliate.

<MultipleChoice id="MCQ-FAR-00725">

In Year 1, Polar University, a nongovernmental, not-for-profit entity, received the following gifts:

| Gift | Fair value |
|---|---:|
| A painting added to the collection of its art museum | \$250,000 |
| Laboratory supplies, used in Year 1 | 15,000 |
| Time of volunteer museum guides, who need no special skills | 40,000 |

The museum holds its collection for public exhibition, protects and preserves it, and must use any proceeds from selling collection items to buy other collection items. Polar's policy is not to capitalize collections. What amount should Polar report as contribution revenue from these gifts for Year 1?

- [o] \$15,000
  > Only the laboratory supplies are recognized, at fair value, as contribution revenue, with an equal expense because they were used in Year 1.
- \$55,000
  > This also recognizes the volunteer guides. Contributed services that need no specialized skills and do not create or enhance a nonfinancial asset are not recognized.
- \$265,000
  > This also recognizes the painting. The collection meets all three conditions, and Polar's policy is not to capitalize, so it records neither an asset nor revenue for collection items.
- \$305,000
  > This recognizes all three gifts. The painting falls under Polar's policy of not capitalizing collections, and the volunteers' services meet neither recognition test.

Contributed materials are recognized at fair value: the supplies are \$15,000 of contribution revenue and, because they were used, \$15,000 of expense. A collection item need not be capitalized when it is held for public exhibition, education, or research, is protected and preserved, and its sale proceeds must go to other collection items or the direct care of the collection; with a policy of not capitalizing, Polar records no asset and no revenue for the painting. The guides' time is not recognized, because the work needs no specialized skills and creates no nonfinancial asset.

</MultipleChoice>

#### Contributed Use of Facilities {/* #contributed-use-of-facilities */}

<Picture name="warehouse" />

A donor can give the use of an asset instead of the asset itself, as when a company lets an NFP occupy space rent-free. The NFP receives something it would otherwise pay for, so it recognizes contribution revenue at the **fair rental value** of what it uses (the rent it would pay for the same space in an arm's-length lease) and an equal rent expense, assigned to the functions that use the space. The donor's own costs of the space, such as its depreciation and property taxes, do not measure the gift. Like supplies, the use of facilities is a contributed nonfinancial asset, so it is part of the separate line for gifts in kind and the notes that describe them.

Kodiak Corp. lets Bruin Community Foundation use a floor of its office building rent-free for all of Year 1. Similar space rents for \$4,000 a month, and Kodiak's depreciation and taxes on the floor are \$18,000 a year. Bruin uses 75% of the space for its programs and 25% for administration:

```journal
Dr. Rent expense[x] 48,000
    Cr. Contribution revenue (contributed use of facilities)[r] 48,000
```

Bruin reports \$36,000 of the rent in program services and \$12,000 in management and general. Kodiak's \$18,000 of costs plays no part.

<MultipleChoice id="MCQ-FAR-00726">

From April 1 through December 31, Year 1, Panda Industries let Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, use a warehouse rent-free. Comparable space rents for \$3,000 a month, and Panda's depreciation on the warehouse is \$20,000 a year. Grizzly also received and used donated veterinary supplies with a fair value of \$10,000, and volunteers with no special skills spent 1,500 hours feeding animals, time it values at \$8 an hour. What amount should Grizzly report as contribution revenue for Year 1?

- \$25,000
  > This measures the use of the warehouse at Panda's depreciation for nine months (\$15,000). A contribution is measured at the fair value of what the NFP receives, here the rent it would otherwise pay.
- [o] \$37,000
  > Nine months of free rent at its \$3,000 monthly fair value (\$27,000) plus the \$10,000 of supplies.
- \$46,000
  > This recognizes a full year of rent. Grizzly used the warehouse only from April 1, so it received nine months of use in Year 1.
- \$49,000
  > This adds the volunteers' time (\$12,000). Services that need no specialized skills and do not create or enhance a nonfinancial asset are not recognized.

The use of facilities is a contributed nonfinancial asset, recognized at its fair value, 9 × \$3,000 = \$27,000, with an equal rent expense. The supplies are recognized at their \$10,000 fair value, as revenue and, because they were used, as expense. The volunteers' time is not recognized. Contribution revenue is \$27,000 + \$10,000 = \$37,000; Panda's depreciation does not measure the gift.

</MultipleChoice>

### Timing of Restricted Contributions {/* #timing-of-restricted-contributions */}

A restriction affects **classification**, not **timing**. Contributions with donor restrictions are recognized as revenue with donor restrictions in the period they are received or unconditionally pledged. They are not deferred until the restriction is met. When the restriction is later satisfied, the release moves the amount to without donor restrictions.

<MultipleChoice id="MCQ-FAR-00727">

In December, Year 1, a donor gave Polar University, a nongovernmental, not-for-profit entity, \$300,000 in cash to fund scholarships for students who enroll in Year 2. The gift has no conditions. How should Polar report the gift in its Year 1 financial statements?

- As a liability, deferred until the scholarships are awarded
  > A restriction on how or when money may be used does not delay recognition. Only a conditional gift received in advance, with a barrier and a right of return, is a liability.
- As a contribution without donor restrictions
  > The donor limited the gift to scholarships for Year 2 students, so it belongs in net assets with donor restrictions until Polar awards them.
- [o] As a contribution with donor restrictions
  > The gift is unconditional, so it is revenue in Year 1, when it is received. The donor's restriction puts it in net assets with donor restrictions.
- In the notes only, until the scholarships are awarded
  > Disclosure without recognition is for conditional promises not yet met. This gift has no conditions and has been received in cash, so Polar recognizes it.

A restriction affects classification, not timing. Polar recognizes the \$300,000 as contribution revenue with donor restrictions when it receives the gift in Year 1. When it awards the scholarships in Year 2, it releases \$300,000 from restriction to the without donor restrictions column, where the scholarships are reported. Scholarships that require no service from students are a scholarship allowance, a reduction of tuition revenue, not an expense.

</MultipleChoice>

#### Gifts of Long-Lived Assets {/* #gifts-of-long-lived-assets */}

<Picture name="gift-microscope" />

Gifts of buildings and equipment, and gifts of cash to buy them, follow the same principle, with one rule about when a restriction ends. A long-lived asset given with **no donor stipulations** is a contribution without donor restrictions, even though the NFP will use it for many years; the NFP may not imply a time restriction over its useful life. Cash that a donor restricts to buying or building a long-lived asset is with donor restrictions until the NFP **places the asset in service**. At that point the whole restriction expires at once, and the release is reported then, not spread over the asset's useful life. Only an explicit donor stipulation about how long the asset must be used keeps a restriction in place after that, and the restriction then expires over the stipulated period.

In Year 1, a donor gives Bear Haven \$90,000 restricted to buying an animal transport van. Bear Haven buys a van for \$100,000, paying the other \$10,000 from unrestricted cash, and places it in service on April 1, Year 2. It reports \$90,000 of net assets released from restrictions in Year 2. The van's depreciation is an expense in the without donor restrictions column, like every expense, and nothing more is released in later years.

<MultipleChoice id="MCQ-FAR-00728">

In November, Year 1, a donor gave Bear Valley Hospital, a nongovernmental, not-for-profit entity, \$400,000 restricted to buying an MRI unit, without saying how long it must be used. The hospital bought the unit for \$500,000, using \$100,000 of its own unrestricted cash, and placed it in service on July 1, Year 2. The unit is depreciated straight-line over 10 years with no salvage value. What amount, if any, should Bear Valley report as net assets released from restrictions for this gift in Year 2?

- \$0
  > This keeps the gift restricted while the unit is in use, as if the donor had required the hospital to keep it for a set period. With no such stipulation, the restriction expires when the unit is placed in service.
- \$20,000
  > This releases the gift as the unit is depreciated (\$400,000 ÷ 10 × 6/12). Unless the donor says how long the asset must be used, the whole restriction expires when the asset is placed in service.
- [o] \$400,000
  > The donor's purpose was met when the hospital placed the MRI unit in service on July 1, Year 2, so the whole restricted gift is released then.
- \$500,000
  > This releases the full cost of the unit. Only the \$400,000 gift was restricted; the hospital's own \$100,000 was never in net assets with donor restrictions.

Absent a donor stipulation about how long a long-lived asset must be used, a restriction on a gift for acquiring the asset expires when the asset is placed in service. Bear Valley releases the full \$400,000 in Year 2. Depreciation of \$25,000 (\$500,000 ÷ 10 × 6/12) is an expense in the without donor restrictions column, and nothing further is released in later years.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00729">

In Year 1, Polar University, a nongovernmental, not-for-profit entity, received the following gifts:

| Gift | Amount |
|---|---:|
| Building, with no donor stipulations | \$2,000,000 |
| Laboratory equipment the donor requires Polar to use in its chemistry program for at least five years | 300,000 |
| Cash restricted to buying a telescope, not yet bought at December 31, Year 1 | 500,000 |

What amount should Polar report as contributions without donor restrictions for Year 1?

- \$0
  > This implies a time restriction on the building over its useful life. A long-lived asset given without donor stipulations is a contribution without donor restrictions.
- [o] \$2,000,000
  > Only the building came with no donor stipulations. The equipment carries an explicit five-year use requirement, and the telescope cash is restricted until the telescope is placed in service.
- \$2,300,000
  > This also includes the laboratory equipment. The donor explicitly stipulated how long the equipment must be used, so it is with donor restrictions, released over the five years.
- \$2,500,000
  > This also includes the telescope cash. A gift restricted to buying a long-lived asset stays with donor restrictions until the asset is bought and placed in service.

Restrictions come only from donors, and an NFP may not imply a time restriction of its own on a gift of a long-lived asset. The building, given with no stipulations, is \$2,000,000 of contributions without donor restrictions. The equipment (\$300,000) and the telescope cash (\$500,000) are contributions with donor restrictions: the first until its five-year use period runs, the second until Polar places the telescope in service.

</MultipleChoice>

---

## Fundraising Events {/* #fundraising-events */}

When an NFP holds a fundraising event that gives donors something of value in return, such as a dinner or concert, the donor's payment is part exchange and part contribution:

| Component | Treatment |
|---|---|
| Fair value of the benefit the donor receives | **Exchange (special event) revenue** |
| Payment in excess of that fair value | **Contribution revenue** |
| Cost of the benefit provided | **Expense**, reported as **costs of direct benefits to donors**, not as fundraising |

Grizzly Wildlife Fund, an NFP, holds a gala dinner. Tickets cost \$500 each, and the fair value of the dinner is \$120. For each ticket sold, contribution revenue is \$380 (\$500 - \$120) and special event revenue is \$120:

```journal
Dr. Cash[a] 500
    Cr. Contribution revenue[r] 380
    Cr. Special event revenue[r] 120
```

The cost of the dinner, \$80 per plate, is recorded as an expense. It is the cost of what the donor bought, not a cost of raising contributions; the costs of promoting the gala, such as printed invitations, are fundraising expenses.

```journal
Dr. Costs of direct benefits to donors[x] 80
    Cr. Cash[a] 80
```

```drawing
# Only what the guest pays above the dinner's value is a gift
text: Two bars on the same scale. The $500 ticket is $120 of special event revenue, the fair value of the dinner, and $380 of contribution revenue. The $80 that the dinner costs Grizzly is an expense, costs of direct benefits to donors.
slide: far/15.5/gala
[left 32]
image charity-dinner 1:1 w=440
[right]
stack max=500 The ticket: $500
- gray 120 $120 ;; Special event // revenue
- green 380 $380 ;; Contribution revenue
stack max=500 What the dinner costs Grizzly
- dark 80 $80 ;; Costs of direct benefits to donors
```

<MultipleChoice id="MCQ-FAR-00730">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, held a benefit concert in Year 1 and sold 400 tickets at \$250 each. The fair value of the concert and reception each ticket holder received was \$90, and Bruin's cost to provide them was \$60 per ticket. What amount should Bruin report as contribution revenue from the ticket sales?

- \$36,000
  > This is the exchange part of the payments, 400 × \$90, which Bruin reports as special event revenue. The contribution is what donors paid above the value they received.
- [o] \$64,000
  > Each ticket holder paid \$160 more than the \$90 fair value of the benefits, so contribution revenue is 400 × \$160.
- \$76,000
  > This subtracts Bruin's \$60 cost instead of the \$90 fair value. The split depends on the value of what the donor receives; Bruin's cost is reported separately as costs of direct benefits to donors.
- \$100,000
  > This treats the whole ticket price as a contribution. Part of each payment buys the concert and reception, an exchange transaction.

A payment for a special event is part exchange and part contribution. The exchange part is the fair value of the benefits the donor receives; the rest is a contribution: 400 × (\$250 - \$90) = \$64,000. Bruin's \$24,000 cost of the concert (400 × \$60) is an expense, reported as costs of direct benefits to donors, not as a reduction of revenue.

```journal
Dr. Cash[a] 100,000
    Cr. Contribution revenue[r] 64,000
    Cr. Special event revenue[r] 36,000
```

</MultipleChoice>

---

## Transfers Through Intermediaries {/* #transfers-through-intermediaries */}

Sometimes a donor gives assets to one organization (the **recipient**, such as a community foundation) for the benefit of another (the **specified beneficiary**). Whether the recipient has received a contribution or is simply acting as an agent depends on two factors:

```mermaid
graph TD
    A[Donor transfers assets to Recipient Entity] --> B{Does the recipient have variance power?}
    B -->|Yes| C[Recipient records contribution revenue]
    B -->|No| D{Is the recipient financially interrelated with the beneficiary?}
    D -->|Yes| E[Recipient records contribution revenue]
    D -->|No| F[Recipient records a liability to the specified beneficiary]
```

| Term | Meaning |
|---|---|
| **Variance power** | The donor has explicitly given the recipient the unilateral power to redirect the assets to a beneficiary other than the one specified |
| **Financially interrelated** | (1) One entity has the ability to **influence the operating and financial decisions** of the other, **and** (2) one entity has an **ongoing economic interest** in the other's net assets |
| **Specified beneficiary** | The entity the donor intends to receive the assets ultimately |

Panda Industries donates \$300,000 to Bruin Community Foundation, specifying Bear Valley Hospital as the beneficiary. The foundation's entry depends on the facts:

| Facts | Foundation Records |
|---|---|
| The foundation has **variance power** | Dr. Cash \$300,000; Cr. Contribution revenue \$300,000 |
| No variance power, but the foundation and hospital are **financially interrelated** | Dr. Cash \$300,000; Cr. Contribution revenue \$300,000 |
| **Neither** | Dr. Cash \$300,000; Cr. Liability to Bear Valley Hospital \$300,000 |

In the last case the foundation is only an agent or intermediary, so the transfer is **not** its contribution.

The specified beneficiary, Bear Valley Hospital, recognizes its **right to the assets** held by the recipient **unless** the donor explicitly granted the recipient variance power. If the two entities are financially interrelated, the hospital reports an **interest in the net assets** of the foundation. Otherwise, it reports a receivable (or a beneficial interest) and contribution revenue.

```drawing
# When the foundation is only an agent, the revenue is the hospital's
text: Money on its way from Panda Industries through Bruin Community Foundation to Bear Valley Hospital. Panda gives $300,000. The foundation has the cash and an equal liability to the hospital. The hospital has a $300,000 receivable and $300,000 of contribution revenue.
slide: far/15.4/pass
svg w=1680 h=500
<g><picture name="check" x="250" y="320" width="310" height="310" /><text x="250" y="390" text-anchor="middle" font-weight="500">Panda Industries</text><text x="250" y="444" text-anchor="middle">Gives $300,000</text></g>
<road y="180" from="450" to="650" />
<g><picture name="office" x="840" y="320" width="310" height="310" /><text x="840" y="390" text-anchor="middle" font-weight="500">Bruin Community Foundation</text><text x="840" y="444" text-anchor="middle">Cash, and a liability</text></g>
<road y="180" from="1030" to="1230" />
<g><picture name="hospital" x="1430" y="320" width="310" height="310" /><text x="1430" y="390" text-anchor="middle" font-weight="500">Bear Valley Hospital</text><text x="1430" y="444" text-anchor="middle">A receivable, and revenue</text></g>
[phone]
cards h=170
- ![check] Panda Industries ;; Gives $300,000
- ![office] Bruin Community Foundation ;; Cash, and a liability
- ![hospital] Bear Valley Hospital ;; A receivable, and revenue
```

<RealExample logos="feeding-america" title="Donated food that it has the power to redirect">

<Picture name="donated-food" />

Variance power can bring in a great deal of revenue. Feeding America, a network of food banks, recorded about \$4.7 billion of donated food in the year ended June 30, 2026. Its national donors send most of that food straight to local food banks, but its contracts let Feeding America redirect it. So the food is Feeding America's contribution revenue, and then its expense. Money that it passes on without that power is not its revenue ([audited statements](https://www.feedingamerica.org/sites/default/files/2026-10/Feeding_America_26_FS_Final.pdf), Note 2).

</RealExample>

<MultipleChoice id="MCQ-FAR-00731">

Kodiak Corp. gives \$150,000 in cash to Bruin Community Foundation, a nongovernmental, not-for-profit entity, and instructs the foundation to pass it to Polar University for scholarships. Kodiak did not give the foundation the power to redirect the gift, and the foundation and the university are not financially interrelated. How should the foundation report the \$150,000 it receives?

- [o] As a liability to Polar University
  > With no variance power and no financial interrelationship, the foundation is only an agent. It records the cash it holds and an equal liability to the university.
- As contribution revenue with donor restrictions
  > A recipient reports contribution revenue only if it has variance power or is financially interrelated with the beneficiary. The foundation has neither, so the gift is not its contribution, restricted or not.
- As contribution revenue without donor restrictions
  > This treats the cash as the foundation's to spend as it chooses. The foundation must pass the money to the university and has no power to keep or redirect it.
- In the notes only, with no amounts recognized
  > The foundation holds the cash, so it must record it, along with its obligation to pass it on. Recording nothing would leave an asset and a liability off its statement of financial position.

A recipient that receives assets for a specified beneficiary reports a contribution only if the donor granted it variance power or the two entities are financially interrelated. Otherwise it is an agent: Bruin debits cash and credits a liability to Polar University for \$150,000, and the liability is settled when the foundation pays the university. Polar University, as the specified beneficiary, recognizes its right to the assets and contribution revenue.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00732">

Bruin Community Foundation raises money for Polar University, and both are nongovernmental, not-for-profit entities. The university appoints the foundation's board and has an ongoing economic interest in its net assets. Kodiak Corp. gives the foundation \$150,000 for the university's scholarships, without the power to redirect the gift. How should Polar University report the gift before the foundation transfers the cash?

- As a receivable from the foundation and contribution revenue
  > A beneficiary reports a receivable and contribution revenue when it is not financially interrelated with the recipient. Polar and the foundation are interrelated, so Polar reports its interest in the foundation's net assets instead.
- Not at all until the foundation transfers the cash to it
  > A beneficiary recognizes nothing only when the donor explicitly gave the recipient variance power. Kodiak did not, so Polar recognizes its right to the gift now.
- As a conditional promise to give, disclosed in the notes
  > The gift has no barrier and no right of return or release. It is an unconditional gift that the foundation holds for Polar, so Polar recognizes its right to it.
- [o] As a change in its interest in the foundation's net assets
  > Polar can influence the foundation's decisions and has an ongoing economic interest in its net assets, so the two are financially interrelated. Polar reports its interest in the foundation's net assets, which the gift increases.

Because the university appoints the foundation's board and has an ongoing economic interest in its net assets, the two are financially interrelated. The foundation therefore records the \$150,000 as its own contribution revenue, and the university, as the specified beneficiary, reports an interest in the foundation's net assets and adjusts it for its share of the change in them, here an increase of \$150,000. Without the interrelationship, the foundation would record a liability, and the university a receivable and contribution revenue.

</MultipleChoice>

### Other Transfers That Are Not Contributions {/* #other-transfers-that-are-not-contributions */}

Variance power and financial interrelationship decide how a recipient reports a gift it holds for a beneficiary the donor named. Some transfers are not contributions at all, whoever the beneficiary is, because the resource provider has not really given the assets away. The recipient reports the assets it holds and an equal liability, and the resource provider keeps an asset, when any of the following is true:

- The resource provider keeps the unilateral right to redirect the assets to another beneficiary.
- The transfer is revocable or repayable, for example because it comes with the resource provider's conditional promise.
- The resource provider controls the recipient and names an unaffiliated beneficiary.
- The resource provider names itself or its affiliate as the beneficiary, unless the two entities are financially interrelated and the transfer is an equity transaction.

<Picture name="signpost" />

Do not confuse the first case with variance power. Variance power is the **recipient's** power to redirect the gift, granted by the donor, and it makes the gift the recipient's contribution. A right to redirect that the **donor** keeps means the donor has not yet given anything away, so neither the recipient nor the named beneficiary has a contribution.

The last case is common at community foundations. Bear Haven, an animal shelter, transfers \$500,000 to Bruin Community Foundation, with which it is not financially interrelated, to create a fund whose investment income Bruin will pay to Bear Haven, and it grants Bruin no variance power. Bruin reports the \$500,000 as a liability to Bear Haven, not as contribution revenue, and Bear Haven reports its beneficial interest in the fund as an asset, not as an expense.

<MultipleChoice id="MCQ-FAR-00733">

Grizzly Health Foundation raises money for Bear Valley Hospital, and both are nongovernmental, not-for-profit entities. The hospital appoints the foundation's board and has an ongoing economic interest in its net assets. In Year 1, Panda Industries gave the foundation \$200,000 for the hospital but reserved the right, until the money is paid out, to redirect it to another hospital. How should the foundation and the hospital report the \$200,000 at December 31, Year 1, respectively?

- As contribution revenue; not at all
  > This treats Panda's right to redirect the gift as if it were variance power. Variance power is granted by the donor to the recipient and makes the gift the recipient's; a right the donor keeps means no gift has been made yet.
- As contribution revenue; as an increase in its interest in the foundation
  > This applies the rule for financially interrelated entities. That rule decides how a contribution is reported, but Panda's right to redirect the money means the transfer is not a contribution at all.
- As a liability; as an increase in its interest in the foundation
  > The hospital's interest follows the foundation's net assets, which do not change when the foundation records a liability. The hospital has no right to the money while Panda can redirect it.
- [o] As a liability; not at all
  > Because Panda kept the unilateral right to redirect the money, the transfer is not a contribution. The foundation holds the cash with an equal liability, and the hospital has nothing to recognize yet.

A transfer is not a contribution, whatever the relationship between the recipient and the beneficiary, if the resource provider keeps the unilateral right to redirect the assets to another beneficiary. The foundation records the cash and a liability, and Panda, not the hospital, still has a claim to the money. If Panda later gives up that right, the transfer becomes a contribution, and because the foundation and the hospital are financially interrelated, the foundation would then report contribution revenue and the hospital an increase in its interest in the foundation's net assets.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00734">

Bear Haven, a nongovernmental, not-for-profit animal shelter, transferred \$400,000 to Bruin Community Foundation, also a nongovernmental, not-for-profit entity, to establish a fund whose investment income Bruin will pay to Bear Haven each year. Bear Haven did not grant Bruin variance power, and the two entities are not financially interrelated. How should Bruin and Bear Haven report the transfer, respectively?

- As contribution revenue; as contribution expense
  > This treats the transfer as a gift from Bear Haven to the foundation. Bear Haven named itself as the beneficiary, so it has kept the benefit of the assets and given nothing away.
- As contribution revenue; as an asset, its beneficial interest
  > Bear Haven's side is right, but the foundation has received no contribution. It holds the assets for the entity that transferred them, so it reports a liability.
- As a liability; as contribution expense
  > The foundation's side is right, but Bear Haven still benefits from the assets. A resource provider that names itself as the beneficiary reports an asset, not an expense.
- [o] As a liability; as an asset, its beneficial interest
  > A transfer in which the resource provider names itself as the beneficiary is not a contribution unless it is an equity transaction between financially interrelated entities. The foundation reports a liability, and Bear Haven an asset.

When a resource provider transfers assets to a recipient and names itself or its affiliate as the beneficiary, the transfer is not a contribution, unless the two are financially interrelated and the transfer is an equity transaction. Bruin is holding the \$400,000 for Bear Haven, so it records the cash and a liability to Bear Haven, and Bear Haven reports its beneficial interest in the fund as an asset. Community foundations often call such funds agency endowments.

</MultipleChoice>

---

## Investments {/* #investments */}

NFPs report investments in **debt securities** and in **equity securities with readily determinable fair values** at **fair value**, with limited exceptions such as equity method investments. NFPs have no other comprehensive income, so both **realized and unrealized gains and losses** are reported in the **statement of activities**. Investment return is reported **net of external and direct internal investment expenses**, and it is classified as without donor restrictions unless a donor or the law restricts it.

<MultipleChoice id="MCQ-FAR-00735">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, holds investments that no donor has restricted. For Year 1, they produced the following:

| Item | Amount |
|---|---:|
| Interest and dividends | \$40,000 |
| Realized gains on securities sold | 15,000 |
| Unrealized gains on securities held | 25,000 |
| Fees paid to an outside investment adviser | 6,000 |
| Salary of the staff member whose only job is managing the investments | 4,000 |

What amount should Bruin report as investment return in its Year 1 statement of activities?

- \$45,000
  > This leaves out the \$25,000 of unrealized gains, as if they went to other comprehensive income. An NFP has no other comprehensive income, so unrealized gains are part of investment return.
- [o] \$70,000
  > Interest, dividends, and realized and unrealized gains total \$80,000. Subtracting the outside fees (\$6,000) and the direct internal cost of managing the investments (\$4,000) leaves \$70,000.
- \$74,000
  > This nets only the outside adviser's fees. Investment return is also net of direct internal investment expenses, such as the salary of staff who manage the investments.
- \$80,000
  > This reports investment return gross. An NFP reports investment return net of external and direct internal investment expenses.

NFPs measure these investments at fair value and report realized and unrealized gains and losses in the statement of activities. Investment return is reported net of external and direct internal investment expenses: \$40,000 + \$15,000 + \$25,000 - \$6,000 - \$4,000 = \$70,000. It is without donor restrictions because no donor or law restricted it.

</MultipleChoice>

### Underwater Endowments {/* #underwater-endowments */}

An endowment is **underwater** when its fair value falls below the original gift amount or the amount the donor or law requires to be maintained.

A donor gave \$1,000,000 to Bruin Community Foundation as a permanent endowment. After market declines, the endowment's fair value drops to \$920,000:

```journal
Dr. Unrealized loss on endowment investments[lo] 80,000
    Cr. Investment in endowment[a] 80,000
```

The \$80,000 loss is reported in **net assets with donor restrictions**, and the endowment stays in that class even though it is underwater. NFPs disclose the fair value of underwater endowment funds, the original gift amounts (or the amounts required to be maintained), the aggregate amount by which the funds are underwater, and the governing board's policy on spending from underwater endowments.

<MultipleChoice id="MCQ-FAR-00736">

On January 2, Year 1, a donor gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$1,000,000 to hold as a permanent endowment. The endowment's fair value was \$1,060,000 at December 31, Year 1, and none of the \$60,000 gain had been appropriated for spending. During Year 2, the fair value fell to \$950,000, and Bruin appropriated nothing. What amount, if any, of the Year 2 decline should Bruin report as a decrease in net assets without donor restrictions?

- [o] \$0
  > The whole \$110,000 decline is reported in net assets with donor restrictions, including the \$50,000 by which the endowment is now underwater.
- \$50,000
  > This charges the underwater amount to net assets without donor restrictions, as the FASB's former rule required. Losses on an underwater endowment now reduce net assets with donor restrictions.
- \$60,000
  > This treats the unappropriated Year 1 gain as without donor restrictions and reverses it there. Return on a donor-restricted endowment stays with donor restrictions until it is appropriated for spending.
- \$110,000
  > This charges the whole decline to net assets without donor restrictions. The endowment and its return are donor-restricted, so the loss stays in that class.

The \$60,000 Year 1 gain was never appropriated, so it remained in net assets with donor restrictions. The Year 2 decline of \$1,060,000 - \$950,000 = \$110,000 first eliminates that gain and then puts the fund \$50,000 underwater, and all of it is reported in net assets with donor restrictions. Bruin discloses the fund's fair value of \$950,000, the original gift of \$1,000,000, the \$50,000 deficiency, and its policy on spending from underwater endowments.

</MultipleChoice>

### Where an Endowment's Return Goes {/* #where-an-endowments-return-goes */}

<Picture name="apple-fence" />

A gift to be kept forever does its work through its return. On a donor-restricted endowment, the return belongs to the fund: the gift, any later gifts to it, and all of the investment return stay in **net assets with donor restrictions** until two things have happened (ASC 958-205-45-13D and 45-13E):

1. The governing board **appropriates** an amount, which means that it approves it for spending.
2. The **purpose** that the donor gave the return, if there is one, has been met.

Only then is the amount released to net assets without donor restrictions. If the donor named no purpose, the appropriation alone releases it. This holds even when the gift agreement says nothing about gains. Most U.S. endowments are subject to a state's version of the **Uniform Prudent Management of Institutional Funds Act (UPMIFA)**, which extends the donor's restriction to the return until the board appropriates it, unless the gift agreement says otherwise.

```drawing
# The return has two steps to go
text: Two questions, in order. Has the board appropriated the return? If not, it stays with donor restrictions. Has it met the donor's purpose, if there is one? If not, it stays. With two yes answers, it is released.
slide: far/15.7/spend
stairs
- Has the board // appropriated it? | No > It stays
- Has it met // the purpose? | No > It stays
- (end) It is released
```

<Picture name="board" />

An approval for a later period counts when that period begins. If the board approves \$40,000 in November, Year 1, as part of the Year 2 budget, the \$40,000 is appropriated in Year 2.

A board that took out the whole return every year would leave a fund that buys less and less as prices rise. So many boards set a spending rate, below the return that they expect.

<RealExample logos="yale, moma" title="Two boards, and two spending rates">

In their statements for the year ended June 30, 2026, [Yale University](https://your.yale.edu/media/4641/download?inline) sets a target spending rate of 5.25% over the long term, and the [Museum of Modern Art](https://production-gcp.moma.org/docs/about/MoMAFY_26.pdf) limits its draw to a maximum of 5.75% of market value (basing 25% of each year's draw on 5% of market value and 75% on the prior year's draw adjusted for inflation).

</RealExample>

A few NFPs follow **trust law** instead. There, the gift and its gains are typically not available for spending, while ordinary income, such as interest and dividends, generally is. That income is without donor restrictions unless the donor limited its use.

<MultipleChoice id="MCQ-FAR-01522">

A donor gave Bear Valley Hospital, a nongovernmental, not-for-profit entity, a permanent endowment and named no purpose for its return. In November, Year 1, the board approved \$60,000 of the return for Year 2 operations, and in November, Year 2, it approved \$40,000 for Year 3. The endowment earned \$120,000 in Year 2, and the hospital spent \$45,000 of the \$60,000 by year-end. What amount should the hospital report as net assets released from restrictions for Year 2?

- \$40,000
  > This goes by the year of the board's vote. An approval for a later period counts as an appropriation when that period begins, so the \$40,000 is released in Year 3.
- \$45,000
  > This waits for the money to be spent. Spending matters only when the donor named a purpose for the return, and this donor did not.
- [o] \$60,000
  > The \$60,000 approved for Year 2 is appropriated when Year 2 begins, and with no donor purpose to meet, the appropriation alone releases it.
- \$120,000
  > This releases the return as it is earned. The return stays with donor restrictions until the board appropriates it.

The return on a donor-restricted endowment stays in net assets with donor restrictions until the board appropriates it for spending and any purpose that the donor gave it has been met. This donor named none, so the appropriation is the only step. An approval for a later period counts when that period is reached: \$60,000 is released in Year 2, and the \$40,000 will be released in Year 3.

</MultipleChoice>

#### A Donor's Endowment Beside the Board's {/* #a-donors-endowment-beside-the-boards */}

<Picture name="new-library" />

Bear Valley Library is a nongovernmental, not-for-profit library. On January 1, Year 1, a retired teacher gives it \$1,000,000 in cash, to be kept forever, with the return to be spent on free tutoring for children. On the same day, the library's board sets aside \$200,000 of the library's own money as an endowment for general use. Both funds are invested together and earn the same return:

- **Year 1:** the investments return 8%, net of investment expenses. In September, the board appropriates \$40,000 from the donor's fund. The library spends it on tutoring by December 31, and takes the cash out of the investments on that day.
- **Year 2:** the investments lose 10%. In September, with the donor's fund already worth less than the gift, the board appropriates only \$26,000 from it, and takes the other \$14,000 of that year's \$40,000 tutoring cost from its own fund. The cash again comes out on December 31.

The teacher's gift is unconditional, so it is revenue on the day it arrives. On the statement of cash flows, it is a financing inflow, since it adds to an endowment:

```journal
Jan 1, Year 1
Dr. Cash[a] 1,000,000
    Cr. Contributions, with donor restrictions[r] 1,000,000
```

The entries for Year 1's return and release:

```journal
Dec 31, Year 1
Dr. Investments[a] 96,000
    Cr. Investment return, with donor restrictions[r] 80,000
    Cr. Investment return, without donor restrictions[r] 16,000
```

```journal
Dec 31, Year 1
Dr. Net assets with donor restrictions[e] 40,000
    Cr. Net assets without donor restrictions[e] 40,000
```

<Picture name="two-shelves" />

The two funds earn the same 8%, and the return goes to two classes. The **board-designated** fund and all of its return are without donor restrictions, so nothing in it ever needs a release. (In rare cases, a board also puts donor-restricted gifts that it cannot spend soon into such a fund, and those keep their restriction.) On the Year 1 statement of activities, the two funds add these lines:

```statement
Bear Valley Library
Statement of Activities (endowments and tutoring only)
Year Ended December 31, Year 1

| Without donor restrictions | With donor restrictions | Total
Contributions | - | $1,000,000 | $1,000,000
Investment return, net | $16,000 | 80,000 | 96,000
Net assets released from restrictions | 40,000 | (40,000) | -
Tutoring expense | (40,000) | - | (40,000)
---
Change in net assets | $16,000 | $1,040,000 | $1,056,000
===
```

On the statement of financial position at December 31, Year 1, both funds are in investments, \$1,256,000. Their net assets have three parts, which that statement or its notes describe:

- **Without donor restrictions, board-designated:** \$216,000.
- **With donor restrictions, to be kept forever:** the \$1,000,000 gift.
- **With donor restrictions, for tutoring:** \$40,000, the return that the board has not appropriated yet.

If the library had appropriated \$40,000 but spent only \$25,000 on tutoring, only \$25,000 would be released. The other \$15,000 would stay with donor restrictions until it, too, was spent on tutoring.

At the end of Year 2, the donor's fund is worth less than the gift:

- **Loss:** \$1,040,000 × 10% = \$104,000, which leaves \$936,000.
- **Appropriated and spent on tutoring:** \$936,000 - \$26,000 = **\$910,000**.
- **Underwater by:** \$1,000,000 - \$910,000 = **\$90,000**.

```drawing
# The donor's fund against the gift
text: A line chart of the donor's fund from the start of Year 1 to the end of Year 3, with a flat line at the $1,000,000 gift. The fund rises to $1,080,000 with the Year 1 return and drops to $1,040,000 when $40,000 is spent. In Year 2, it falls to $936,000, and to $910,000 after $26,000 is spent, $90,000 under the gift. In Year 3, a 10 percent return brings it to $1,001,000, just over the gift.
slide: far/15.7/under/5
chart h=520 x=0..37 y=900000..1100000:50000 $ xt="6 Year 1, 18 Year 2, 30 Year 3" right=120
- line gray 0,1000000 36,1000000 at=31,1027000 to=28.5 ;; The gift
- line green 0,1000000 12,1080000 12,1040000 24,936000 24,910000 36,1001000 at=17,1080000 to=14 ;; The fund
- arrow 16,925000 23.5,911000 ;; $90,000 short
[phone]
chart h=520 x=0..37 y=900000..1100000:50000 $ xt="6 Year 1, 18 Year 2, 30 Year 3"
- line gray 0,1000000 36,1000000
- line green 0,1000000 12,1080000 12,1040000 24,936000 24,910000 36,1001000
- note 14,1070000 ;; The fund
- note 24,1015000 ;; The gift
```

<Picture name="pond-jar" />

All of the loss and all of the \$90,000 are in net assets with donor restrictions. Nothing moves to the other class to cover the shortfall, as the FASB's former rule required. If the investments then return 10% in Year 3 and the board appropriates nothing, the fund ends that year at \$910,000 × 1.10 = \$1,001,000, and it is no longer underwater. That \$91,000 return is with donor restrictions too, like every other year's.

The board's own fund cannot be underwater in this sense. No donor set an amount that it has to keep, so it is simply worth less.

<MultipleChoice id="MCQ-FAR-01523">

On January 1, Year 1, a donor gave Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, \$800,000 to hold forever, with the return for ranger training, and the board set aside \$250,000 of unrestricted cash as an endowment. Both funds returned 8% in Year 1. The board appropriated \$50,000 from the donor's fund, of which \$35,000 was spent on ranger training by year-end. What amounts should Grizzly report as investment return with donor restrictions and as net assets released from restrictions for Year 1, respectively?

- [o] \$64,000; \$35,000
  > Only the donor's fund has a restricted return (\$800,000 × 8%), and only the part spent on ranger training has met the donor's purpose.
- \$64,000; \$50,000
  > This releases all that the board appropriated. The donor named a purpose for the return, so the \$15,000 not yet spent on it stays with donor restrictions.
- \$64,000; \$64,000
  > This releases the return as it is earned. It takes the board's appropriation and spending on the donor's purpose to release it.
- \$84,000; \$35,000
  > This adds the return on the board's fund. The board can undo its own designation, so that fund and its \$20,000 return are without donor restrictions.

The class of an endowment's return follows the fund. The donor's fund earns \$800,000 × 8% = \$64,000, which is with donor restrictions. The board-designated fund earns \$250,000 × 8% = \$20,000, which is without donor restrictions and never needs a release. The donor's return is released once it has been appropriated and has met the donor's purpose: \$35,000. The other \$15,000 that was appropriated stays with donor restrictions until it is spent on ranger training.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01524">

At December 31, Year 2, a donor's permanent endowment at Polar University, a nongovernmental, not-for-profit entity, had a fair value of \$940,000, against an original gift of \$1,000,000. In Year 3, it earned a net return of \$90,000, which raised its fair value to \$1,030,000. The board appropriated nothing. How should Polar report the Year 3 return by class of net assets?

- \$60,000 without and \$30,000 with donor restrictions
  > This follows the FASB's former rule, which charged a shortfall to the unrestricted class and put the recovery back there. Now both stay with donor restrictions.
- \$60,000 with and \$30,000 without donor restrictions
  > This treats whatever is above the original gift as free to spend. Return above the gift stays with donor restrictions until the board appropriates it.
- All \$90,000 without donor restrictions
  > This treats the return as the university's own. It belongs to the donor's fund, and the board has not appropriated any of it.
- [o] All \$90,000 with donor restrictions
  > The return on a donor's endowment stays in that class until it is appropriated, whether the fund is below the gift or above it.

The loss that put the endowment \$60,000 underwater was reported in net assets with donor restrictions, and so is the return that brings it back. Nothing moves between the classes when a fund falls below the original gift or rises above it again. The board appropriated nothing in Year 3, so all \$90,000 is with donor restrictions, and the fund is no longer underwater.

</MultipleChoice>

#### Spending From an Underwater Endowment {/* #spending-from-an-underwater-endowment */}

Falling below the gift does not by itself stop the spending. Many boards read UPMIFA to permit spending from an underwater fund as long as it is prudent. The act lists what a board weighs: how long the fund is meant to last and its preservation, the purposes of the organization and of the fund, general economic conditions, inflation and deflation, the expected total return, the organization's other resources, and its investment policy. A donor may set a stricter rule in the gift agreement.

So the policy is the NFP's own, and the notes have to state it, along with what the NFP did under it that year.

<RealExample logos="yale, american-heart-association" title="May an underwater fund still be spent?">

<Picture name="board-jar" />

Yale University and the American Heart Association answer that question in opposite ways. Yale's policy is to go on spending from a fund as long as it is worth more than 70% of its historical dollar value ([financial statements for the year ended June 30, 2026](https://your.yale.edu/media/4641/download?inline)). The American Heart Association's policy "does not permit spending from underwater endowment funds unless otherwise required by donor intent or relevant laws and regulations" ([financial statements for the same year](https://www.heart.org/-/media/Annual-Report/2025-2026-Annual-Report-Files/FY_25_26_American_Heart_Association_Audited_Financial_Statements.pdf?sc_lang=en)). It had no underwater funds on that date.

The American Museum of Natural History takes a third way. If a donor's fund fell below its required level, the museum would stop appropriating from it and appropriate from its board-designated endowment instead, as Bear Valley Library did for part of its cost. It had no such shortfall at June 30, 2026 ([audited statements](https://www.amnh.org/content/download/434105/6315256/file/consolidated-financial-statements-for-fiscal-years-ended-june-30-2026-and-2025.pdf)).

</RealExample>

<MultipleChoice id="MCQ-FAR-01525">

A donor gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$500,000 as a permanent endowment for scholarships. Its fair value is now \$470,000, and the gift agreement says nothing about spending in that case. The state has adopted the Uniform Prudent Management of Institutional Funds Act. Which of the following statements about spending from the endowment is correct?

- It must stop until the fair value is back to \$500,000.
  > The act has no rule that a fund must be worth the original gift before it can be spent. A donor's agreement could say so, but this one does not.
- It is limited to the interest and dividends earned.
  > This is how trust law typically works. Under this act, the board looks at the fund as a whole, not only at its ordinary income.
- It requires the board to replace the \$30,000 shortfall first.
  > Neither the act nor U.S. GAAP makes the foundation fill the gap from its own resources. The shortfall stays in net assets with donor restrictions.
- [o] It may continue in amounts that the board finds prudent.
  > The act asks what is prudent, given the fund's purposes, how long it is meant to last, the economy, and the foundation's other resources.

Falling below the original gift does not by itself stop the spending. The act tells the board to decide what is prudent after weighing the purposes of the fund and of the organization, the fund's duration and preservation, economic conditions, inflation, the expected return, other resources, and the investment policy. A donor may set a stricter rule in the gift agreement. Bruin's notes state its policy on spending from underwater endowments and what it did under that policy during the year.

</MultipleChoice>

#### The Note on Endowments {/* #the-note-on-endowments */}

On the statement of financial position, an endowment is part of investments, and its net assets are part of one class or the other. The note brings each fund's story together (ASC 958-205-50-1B and 50-2). For the donor's funds and the board's funds, it gives:

- **What the endowment is made of** at year-end: donor-restricted funds apart from board-designated funds, by class of net assets.
- **How it changed:** the beginning balance, investment return (net), contributions, amounts appropriated for spending, other changes, and the ending balance, in total and by class.
- **The policies:** how the board reads the law, how it decides what to spend, including from underwater funds, and how it invests.
- **The underwater funds,** added together: their fair value, the original gifts (or the level that has to be kept), and the difference.

```statement
Bear Valley Library
Note: Changes in endowment net assets

| Without donor restrictions | With donor restrictions | Total
January 1, Year 1 | $200,000 | - | $200,000
  Contributions | - | $1,000,000 | 1,000,000
  Investment return, net | 16,000 | 80,000 | 96,000
  Appropriated for spending | - | (40,000) | (40,000)
---
December 31, Year 1 | 216,000 | 1,040,000 | 1,256,000
  Investment return, net | (21,600) | (104,000) | (125,600)
  Appropriated for spending | (14,000) | (26,000) | (40,000)
---
December 31, Year 2 | $180,400 | $910,000 | $1,090,400
===
```

For Year 2, the note also says that one fund is underwater: a fair value of \$910,000, an original gift of \$1,000,000, and a deficiency of \$90,000.

<RealExample logos="moma" title="One fund, $18,000 short">

<Picture name="far/15.9/art-museum" />

The Museum of Modern Art started its year ended June 30, 2026, with \$808.9 million in donor-restricted endowment funds. Investment return added \$73.9 million and new gifts \$13.4 million, the museum appropriated \$38.4 million for spending, and the year ended at \$857.8 million. Another \$200.5 million was the board's own, without donor restrictions. One fund in the first group was underwater, by \$18,000, on gifts of \$1,389,000. Its [audited statements](https://production-gcp.moma.org/docs/about/MoMAFY_26.pdf) say that such a deficit is "classified as a reduction of net assets with donor restrictions".

</RealExample>

<MultipleChoice id="MCQ-FAR-01526">

At December 31, Year 2, Koala College, a nongovernmental, not-for-profit entity, has four endowment funds:

| Fund | Original amount | Fair value |
|---|---:|---:|
| Scholarships, from a donor | \$500,000 | \$460,000 |
| Library, from a donor | 300,000 | 345,000 |
| Music, from a donor who requires \$210,000 to be kept | 200,000 | 185,000 |
| General, set aside by the board | 400,000 | 370,000 |

What amount should Koala disclose as the total by which its endowment funds are underwater?

- \$20,000
  > This lets the Library fund's \$45,000 excess offset the other two. Only the funds that are underwater are added together, and one donor's gain does not cover another's shortfall.
- \$55,000
  > This measures the Music fund against its \$200,000 gift. When the donor requires a different level to be kept, that level is the measure: \$210,000 - \$185,000.
- [o] \$65,000
  > The Scholarships fund is short by \$40,000 and the Music fund by \$25,000. They are the only donor funds worth less than the amount that has to be kept.
- \$95,000
  > This adds the General fund's \$30,000 decline. No donor set an amount that a board-designated fund has to keep, so it cannot be underwater in this sense.

An endowment is underwater when its fair value is below the original gift or the level that the donor or the law requires to be kept. The note gives three totals for the underwater funds: their fair value (\$460,000 + \$185,000 = \$645,000), the amounts to be kept (\$500,000 + \$210,000 = \$710,000), and the difference, \$65,000. The Library fund is above its gift, so it is left out, and the General fund is the board's own.

</MultipleChoice>

---

## Industry Notes: Colleges and Health Care {/* #industry-notes-colleges-and-health-care */}

**Colleges and universities.** Tuition revenue is reported net of scholarships that require no service from the student, which are shown as a **scholarship allowance** (a reduction of gross tuition). Payments to students who perform services, such as teaching assistantships, are **expenses**. If Polar University bills \$10,000,000 of tuition, awards \$1,500,000 of merit scholarships, and pays \$400,000 of assistantship stipends, it reports net tuition revenue of \$8,500,000 and \$400,000 of compensation expense.

<Picture name="heart-screening" />

**Health care.** NFP hospitals follow ASC 606 for patient revenue, reported at the amount the provider expects to be entitled to: gross charges less contractual adjustments with insurers, discounts, and **implicit price concessions** (amounts the provider does not expect to collect at the time of service). **Charity care**, service provided to patients who are not expected to pay, is **never recognized as revenue**; the notes disclose the charity care policy and its cost. **Bad debt expense** arises only when a patient's ability to pay declines after the service.

Bear Valley Hospital has gross charges of \$5,000,000, contractual adjustments of \$1,200,000, and \$150,000 it expects not to collect from self-pay patients at the time of service. Charity care at standard rates would have been \$300,000.

| Line | Amount |
|---|--:|
| Gross patient charges | \$5,000,000 |
| Less: contractual adjustments | (\$1,200,000) |
| Less: implicit price concessions | (\$150,000) |
| Net patient service revenue | \$3,650,000 |

The charity care is excluded from revenue entirely. The notes disclose it at the hospital's cost of providing the care, not at the \$300,000 of standard charges.

<MultipleChoice id="MCQ-FAR-00737">

Bear Valley Hospital, a nongovernmental, not-for-profit entity, reports the following for Year 1:

| Item | Amount |
|---|---:|
| Gross charges at standard rates, including charity care | \$8,000,000 |
| Charges for charity care patients, included above | 400,000 |
| Contractual adjustments with insurers | 1,500,000 |
| Implicit price concessions to self-pay patients, estimated at the time of service | 200,000 |
| Account written off after a patient lost a job following treatment | 50,000 |

What amount should Bear Valley report as net patient service revenue for Year 1?

- \$5,850,000
  > This also subtracts the \$50,000 write-off. The patient was expected to pay when treated and later could not, so the loss is bad debt expense, not a reduction of revenue.
- [o] \$5,900,000
  > Gross charges of \$8,000,000, less \$400,000 of charity care, \$1,500,000 of contractual adjustments, and \$200,000 of implicit price concessions.
- \$6,100,000
  > This does not subtract the implicit price concessions. Amounts the hospital did not expect to collect when it provided the service reduce the transaction price, so they never become revenue.
- \$6,300,000
  > This leaves the charity care charges in revenue. Charity care is never recognized as revenue, because the hospital never expected to collect for it.

Under ASC 606, patient service revenue is the amount the hospital expects to be entitled to: gross charges less contractual adjustments and implicit price concessions. Charity care is excluded from revenue entirely and disclosed at cost. A decline in a patient's ability to pay after the service is a credit loss, reported as bad debt expense. \$8,000,000 - \$400,000 - \$1,500,000 - \$200,000 = \$5,900,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00738">

Polar University, a nongovernmental, not-for-profit entity, reports the following for Year 1:

| Item | Amount |
|---|---:|
| Tuition billed at standard rates | \$12,000,000 |
| Merit and need-based scholarships, requiring no service from students | 1,800,000 |
| Stipends paid to graduate students for working as teaching assistants | 500,000 |
| Contributions received and restricted by donors to scholarships | 700,000 |

What amount should Polar report as net tuition revenue for Year 1?

- \$9,700,000
  > This also subtracts the teaching assistants' stipends. Students who perform services are paid for those services, so the stipends are compensation expense, not a reduction of tuition.
- [o] \$10,200,000
  > Gross tuition of \$12,000,000, less the \$1,800,000 scholarship allowance for scholarships that require no service.
- \$11,500,000
  > This subtracts the stipends instead of the scholarships. Scholarships that require no service reduce tuition revenue, and the stipends are an expense.
- \$12,000,000
  > This reports tuition gross, as if the scholarships were an expense. Scholarships that require no service are a scholarship allowance, a reduction of gross tuition.

Tuition revenue is reported net of scholarships that require no service from the student, shown as a scholarship allowance: \$12,000,000 - \$1,800,000 = \$10,200,000. The teaching assistants' \$500,000 of stipends is compensation expense, because the students perform services for it. The donors' gifts for scholarships are contribution revenue with donor restrictions, released as Polar awards the scholarships; they do not change net tuition.

</MultipleChoice>

---

## Putting It Together: Statement of Activities {/* #putting-it-together-statement-of-activities */}

Bruin Community Foundation reports the following activity for the year ended December 31:

| Transaction | Amount | Classification |
|---|--:|---|
| Unrestricted contributions received | \$800,000 | Without donor restrictions |
| Donor-restricted contribution for scholarships | \$200,000 | With donor restrictions |
| Scholarships awarded (satisfying the restriction; expense included in program services) | \$120,000 | Release from restrictions |
| Unrestricted investment return, net of fees | \$45,000 | Without donor restrictions |
| Unrealized loss on endowment (underwater) | \$30,000 | With donor restrictions |
| Program services expense | \$600,000 | Without donor restrictions |
| Management and general expense | \$110,000 | Without donor restrictions |
| Fundraising expense | \$55,000 | Without donor restrictions |

**Bruin Community Foundation: Statement of Activities (simplified)**

| | Without Donor Restrictions | With Donor Restrictions | Total |
|---|--:|--:|--:|
| Contributions | \$800,000 | \$200,000 | \$1,000,000 |
| Investment return | 45,000 | (30,000) | 15,000 |
| Net assets released from restrictions | 120,000 | (120,000) | 0 |
| **Total revenues, gains, and other support** | **965,000** | **50,000** | **1,015,000** |
| Program services | (600,000) | 0 | (600,000) |
| Management and general | (110,000) | 0 | (110,000) |
| Fundraising | (55,000) | 0 | (55,000) |
| **Change in net assets** | **\$200,000** | **\$50,000** | **\$250,000** |

<Picture name="ledger" />

Notice the pattern that makes NFP statements balance: all expenses sit in the without donor restrictions column, the release of restrictions moves resources into that column to cover the scholarships, and the two columns together explain the \$250,000 change in total net assets.

The statement of activities shows expenses by function only, so Bruin must also analyze the same \$765,000 by nature. It presents the analysis in its notes (it could instead use a separate statement of functional expenses or the face of the statement of activities):

| Natural classification | Program services | Management and general | Fundraising | Total |
|---|--:|--:|--:|--:|
| Salaries and benefits | \$380,000 | \$70,000 | \$35,000 | \$485,000 |
| Scholarships | 120,000 | 0 | 0 | 120,000 |
| Occupancy | 60,000 | 25,000 | 10,000 | 95,000 |
| Depreciation | 40,000 | 15,000 | 10,000 | 65,000 |
| **Total expenses** | **\$600,000** | **\$110,000** | **\$55,000** | **\$765,000** |

The column totals must agree with the functional expenses on the statement of activities, which makes this table a quick check on both.

<MultipleChoice id="MCQ-FAR-00739">

Polar University, a nongovernmental, not-for-profit entity, reports the following for Year 1:

| Item | Amount |
|---|---:|
| Contributions without donor restrictions | \$500,000 |
| Contributions restricted by donors for a public lecture series | 150,000 |
| Lecture series costs paid from the restricted gifts, included in program services | 90,000 |
| Investment return on investments without donor restrictions | 30,000 |
| Unrealized gain on a permanent endowment, not appropriated | 20,000 |
| Board designation of unrestricted cash for a future building | 100,000 |
| Program services expense | 420,000 |
| Management and general expense | 80,000 |
| Fundraising expense | 40,000 |

What amount should Polar report as the change in net assets without donor restrictions for Year 1?

- (\$20,000)
  > This also subtracts the \$100,000 board designation. A designation earmarks net assets within the without donor restrictions class; it is not an expense and does not move them to the other class.
- (\$10,000)
  > This leaves out the \$90,000 released from restriction when Polar spent the gifts on the lecture series. The lecture series costs sit in the without donor restrictions column with every other expense, so the release must be added there to cover them.
- [o] \$80,000
  > Contributions of \$500,000, investment return of \$30,000, and \$90,000 released from restrictions, less total expenses of \$540,000.
- \$100,000
  > This adds the \$20,000 endowment gain. Unappropriated return on a donor-restricted endowment stays in net assets with donor restrictions.

All expenses are reported in the without donor restrictions column, so the release of restrictions for the lecture series is added there: \$500,000 + \$30,000 + \$90,000 - \$420,000 - \$80,000 - \$40,000 = \$80,000. Net assets with donor restrictions change by \$150,000 + \$20,000 - \$90,000 = \$80,000, so total net assets increase by \$160,000. The board designation changes neither figure.

</MultipleChoice>

---

## Reviewing and Correcting a Draft Statement of Activities {/* #reviewing-and-correcting-a-draft-statement-of-activities */}

On FAR, you may receive a draft Statement of Activities beside supporting documents and be asked to correct line items, net asset classifications, and totals. Work through each supporting item to see whether it changes total net assets, shifts amounts between net asset classes, or only reclassifies lines within the same class.

**Grizzly Wildlife Fund** (a nongovernmental NFP) prepared the following draft Statement of Activities for the year ended December 31, Year 2:

```statement
Grizzly Wildlife Fund
Draft Statement of Activities
Year Ended December 31, Year 2

| Without donor restrictions | With donor restrictions | Total
Revenues, gains, and other support:
  Contributions | $600,000 | $350,000 | $950,000
  Special event revenue | 80,000 | - | 80,000
  Investment return | 50,000 | 25,000 | 75,000
  Net assets released from restrictions | - | - | -
---
    Total revenues, gains, and other support | 730,000 | 375,000 | 1,105,000

Expenses:
  Program services | (490,000) | - | (490,000)
  Management and general | (110,000) | - | (110,000)
  Fundraising | (95,000) | - | (95,000)
  Costs of direct benefits to donors | - | - | -
---
    Total expenses | (695,000) | - | (695,000)
---
Change in net assets | $35,000 | $375,000 | $410,000
===
```

A review of four supporting files reveals four errors in the draft:

1. **Conditional grant advance in revenue:** In December, Year 2, a foundation advanced \$70,000 under a grant requiring Grizzly to rehabilitate 50 injured bears in Year 3, with any unspent amount returned if the target is not met. No bears were rehabilitated under the grant in Year 2. The draft included the \$70,000 in contributions with donor restrictions. Because the grant has both a barrier and a right of return, it is a conditional contribution and must be reported as a refundable advance liability until the barrier is overcome:

```journal
Dr. Contributions (with donor restrictions)[r] 70,000
    Cr. Refundable advance[l] 70,000
```

2. **External investment fees reported as an expense:** Grizzly paid \$12,000 to an outside investment adviser for its unrestricted portfolio. The draft reported investment return gross at \$50,000 and included the \$12,000 fee in management and general expense. Under ASC 958-220-45-14, investment return must be reported net of external and direct internal investment expenses (\$50,000 - \$12,000 = \$38,000), which leaves the change in net assets unchanged:

```journal
Dr. Investment return (without donor restrictions)[r] 12,000
    Cr. Management and general expense[x] 12,000
```

3. **Missing release from restrictions:** During Year 2, Grizzly spent \$90,000 on bear rescue activities (already included in program services expense) that satisfied a donor-restricted gift received in Year 1. The draft omitted the reclassification between columns. Releasing the restriction increases net assets without donor restrictions by \$90,000 and decreases net assets with donor restrictions by \$90,000, leaving total net assets unchanged:

```journal
Dr. Net assets with donor restrictions[e] 90,000
    Cr. Net assets without donor restrictions[e] 90,000
```

4. **Fundraising gala revenue and direct donor benefits misclassified:** Grizzly sold 400 gala tickets at \$200 each (\$80,000) and recorded all \$80,000 as special event revenue. The dinner each guest received had a fair value of \$60 per ticket (\$24,000) and cost Grizzly \$50 per plate (\$20,000), which the draft included in fundraising expense. Only the \$24,000 fair value of the dinner is exchange (special event) revenue; the remaining \$56,000 (400 × \$140) is contribution revenue without donor restrictions. The \$20,000 catering cost is reported as costs of direct benefits to donors rather than fundraising expense:

```journal
Dr. Special event revenue[r] 56,000
    Cr. Contributions (without donor restrictions)[r] 56,000
```

```journal
Dr. Costs of direct benefits to donors[x] 20,000
    Cr. Fundraising expense[x] 20,000
```

Posting these entries produces the corrected Statement of Activities:

```statement
Grizzly Wildlife Fund
Corrected Statement of Activities
Year Ended December 31, Year 2

| Without donor restrictions | With donor restrictions | Total
Revenues, gains, and other support:
  Contributions | $656,000 | $280,000 | $936,000
  Special event revenue | 24,000 | - | 24,000
  Investment return, net | 38,000 | 25,000 | 63,000
  Net assets released from restrictions | 90,000 | (90,000) | -
---
    Total revenues, gains, and other support | 808,000 | 215,000 | 1,023,000

Expenses:
  Program services | (490,000) | - | (490,000)
  Management and general | (98,000) | - | (98,000)
  Fundraising | (75,000) | - | (75,000)
  Costs of direct benefits to donors | (20,000) | - | (20,000)
---
    Total expenses | (683,000) | - | (683,000)
---
Change in net assets | $125,000 | $215,000 | $340,000
===
```

Only item 1 (removing the conditional advance) changes total net assets, reducing it by \$70,000 from \$410,000 to \$340,000. Item 3 shifts \$90,000 from with donor restrictions to without donor restrictions, and items 2 and 4 correct line-item presentation without changing either column's bottom line.

---

## Reviewing and Adjusting NFP Notes {/* #reviewing-and-adjusting-nfp-notes */}

FAR also tests reviewing draft NFP footnotes against supporting schedules to spot omitted or misstated disclosures. Below are three draft note excerpts for **Grizzly Wildlife Fund** at December 31, Year 2, alongside what the supporting schedules show.

| Note Topic | Draft Note Excerpt | Supporting Schedule Facts | Required Correction |
|---|---|---|---|
| **Liquidity and availability** (ASC 958-210-50-1A) | "Grizzly holds \$450,000 of cash and receivables at December 31, Year 2." | Financial assets of \$450,000 include \$280,000 cash, \$110,000 pledges due within one year, and \$60,000 pledges due in 2-3 years. Of the cash, \$90,000 is donor-restricted for a new animal clinic and \$50,000 is a board-designated operating reserve. Grizzly also holds a \$100,000 committed bank line of credit. | Add a **quantitative reconciliation** showing financial assets available for general expenditures within one year: \$450,000 - \$60,000 (due after one year) - \$90,000 (donor-restricted for capital) - \$50,000 (board-designated) = **\$250,000**. Add a **qualitative disclosure** explaining how Grizzly manages liquidity, including the \$100,000 line of credit and the board's power to undesignate the \$50,000 reserve if needed. |
| **Underwater endowments** (ASC 958-205-50-2) | "Grizzly's two donor-restricted endowments have a combined fair value of \$1,020,000 against combined original gifts of \$1,000,000, so no underwater disclosure is required." | Research Fund: original gift \$600,000, fair value \$540,000 (deficiency of \$60,000). Habitat Fund: original gift \$400,000, fair value \$480,000. Board policy prohibits spending from underwater funds unless required by the donor. | Remove the netting. Gains in the Habitat Fund cannot offset the Research Fund's deficiency. Disclose in aggregate for underwater funds: **fair value (\$540,000)**, **original gift amount (\$600,000)**, **aggregate deficiency (\$60,000)** reported in net assets with donor restrictions, and the board's **spending policy** for underwater funds. |
| **Contributed nonfinancial assets (GIK)** (ASU 2020-07 / ASC 958-605-50-1A) | "Grizzly received \$85,000 of donated goods and space during Year 2, recorded at fair value." | Veterinary medicines (\$45,000, unrestricted, utilized in Wildlife Rescue, valued at U.S. wholesale prices) and donated warehouse space (\$40,000, donor-restricted for rescue equipment storage, utilized in Wildlife Rescue, valued at local market rents per square foot). Grizzly's policy is to utilize rather than monetize gifts in kind. | Add all three mandatory ASU 2020-07 disclosures: (1) **disaggregation by category** (\$45,000 veterinary medicines and \$40,000 warehouse space), stating that both were **utilized** in the Wildlife Rescue program; (2) Grizzly's **monetization policy** (utilizes rather than sells); and (3) **donor restrictions** (unrestricted medicines; equipment storage restriction on space), **valuation techniques and inputs** (U.S. wholesale prices; local market rents per square foot), and principal market where applicable. |

If the draft notes also omitted how shared costs (such as salaries, occupancy, and depreciation) were split across program services, management and general, and fundraising, add the **functional expense allocation method disclosure** required by ASC 958-720-50-1(d).

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00740">

At December 31, Year 2, Bruin Community Foundation, a nongovernmental, not-for-profit entity, has no liabilities. Its net assets consist of the following:

| Item | Amount |
|---|---:|
| Resources with no donor restrictions and no board designation | \$500,000 |
| Quasi-endowment the board created from unrestricted gifts | 300,000 |
| Endowment the donor requires Bruin to maintain permanently | 1,000,000 |
| Unspent part of a \$130,000 gift restricted to the literacy program | 80,000 |
| Gift received in Year 2 that the donor said may be spent only in Year 3 | 40,000 |

What amount should Bruin report as net assets without donor restrictions in its December 31, Year 2, statement of financial position?

- \$500,000
  > This treats the quasi-endowment as restricted. The board created it and can undo it, so it stays in net assets without donor restrictions.
- [o] \$800,000
  > The undesignated resources (\$500,000) and the board-designated quasi-endowment (\$300,000). Only donors create restrictions.
- \$840,000
  > This adds the gift that may be spent only in Year 3. A donor's time restriction is a donor restriction, just as a purpose restriction is.
- \$880,000
  > This releases the rest of the literacy gift because Bruin has started spending it. A purpose restriction is released only as the money is spent for the purpose.

Net assets without donor restrictions include board-designated amounts, because only donor-imposed stipulations create restrictions: \$500,000 + \$300,000 = \$800,000. The permanent endowment (\$1,000,000), the unspent literacy gift (\$80,000), and the time-restricted gift (\$40,000) are net assets with donor restrictions, \$1,120,000 in all.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00741">

Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, reports the following for Year 1:

| Item | Amount |
|---|---:|
| Mailing that teaches hikers how to avoid bear encounters and asks for donations; it meets the purpose, audience, and content criteria, and 70% of its cost relates to the educational content | \$60,000 |
| Printing and mailing invitations to its annual gala | 8,000 |
| Cost of the dinner and entertainment provided to gala guests | 30,000 |
| Salary of its development director, who spends all her time soliciting gifts | 70,000 |

What amount should Grizzly report as fundraising expense for Year 1?

- [o] \$96,000
  > The fundraising share of the mailing (30% of \$60,000, or \$18,000), the invitations (\$8,000), and the development director (\$70,000).
- \$120,000
  > This assigns 70% of the mailing to fundraising. The 70% that relates to educational content is program expense, leaving 30% for fundraising.
- \$126,000
  > This adds the cost of the gala dinner and entertainment. That is the cost of what guests bought, reported as costs of direct benefits to donors, not as fundraising.
- \$138,000
  > This charges the whole mailing to fundraising. Because the mailing meets all three criteria, its joint costs are allocated, and \$42,000 is program expense.

Joint costs of an activity that meets the purpose, audience, and content criteria are allocated between program services and fundraising: \$42,000 and \$18,000. The gala invitations promote the event, so they are fundraising, but the dinner and entertainment are costs of direct benefits to donors. Fundraising expense is \$18,000 + \$8,000 + \$70,000 = \$96,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00742">

Polar University, a nongovernmental, not-for-profit entity, had the following in Year 2:

| Item | Amount |
|---|---:|
| Cash collected on pledges that donors restricted to its endowment | \$300,000 |
| New pledges restricted to its endowment, made in Year 2 and not yet collected | 200,000 |
| Cash gift restricted by the donor to a building addition | 150,000 |
| Proceeds from a bank loan | 250,000 |
| Repayment of principal on an older loan | 100,000 |
| Cash paid for laboratory equipment | 120,000 |

What amount should Polar report as net cash provided by financing activities for Year 2?

- \$450,000
  > This leaves out the building gift. A donor's restriction to acquiring or building long-lived assets makes a cash gift a financing inflow.
- \$480,000
  > This subtracts the equipment purchase. Buying equipment is an investing activity, even when a restricted gift pays for it.
- [o] \$600,000
  > Endowment pledge collections (\$300,000), the building gift (\$150,000), and the loan proceeds (\$250,000), less the loan repayment (\$100,000).
- \$800,000
  > This adds the new pledges. They are recognized as contribution revenue and receivables, but no cash has come in, so there is nothing to report in the statement of cash flows yet.

Cash contributions that donors restrict to endowment or to long-lived assets are financing inflows, along with borrowing, and repayments of principal are financing outflows: \$300,000 + \$150,000 + \$250,000 - \$100,000 = \$600,000. The equipment purchase is an investing outflow, and the uncollected pledges bring in no cash until they are paid.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00743">

On December 31, Year 1, a donor made an unconditional promise to give Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$100,000 on December 31, Year 3, with no stipulation about its use. Bruin expects to collect the full amount and measured the promise at its present value using a 5% discount rate. Present value factors at 5% are:

| Factor | Value |
|---|---:|
| Present value of \$1, one period | 0.952381 |
| Present value of \$1, two periods | 0.907029 |

What amount should Bruin report as contribution revenue from this promise for Year 2?

- \$0
  > This reports the accretion of the discount as interest income. For a promise to give, the accretion is additional contribution revenue.
- [o] \$4,535
  > The promise was recorded at \$90,703 (\$100,000 × 0.907029), and 5% accretion on that amount for Year 2 is \$4,535, reported as contribution revenue.
- \$4,762
  > This applies 5% to the carrying amount at the end of Year 2 (\$95,238), which gives the accretion for Year 3. Year 2's accretion is based on the \$90,703 carried at the start of Year 2.
- \$5,000
  > This applies 5% to the \$100,000 face amount. Accretion is based on the present value carried for the promise, which starts below face.

Bruin recognized the promise in Year 1 at its present value, \$100,000 × 0.907029 = \$90,703, as contribution revenue with donor restrictions, because the cash is due in a later period. In Year 2 the discount is accreted by \$90,703 × 5% = \$4,535, which is reported as contribution revenue, not interest income. The receivable reaches \$95,238 at the end of Year 2 and \$100,000 when the cash is due.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00744">

In Year 1, Bear Haven, a nongovernmental, not-for-profit animal shelter, received the following:

| Item | Amount |
|---|---:|
| Cash gift with no donor restrictions | \$50,000 |
| Unconditional pledge restricted to building new kennels, due in Year 2 | 30,000 |
| Promise payable only if Bear Haven raises \$40,000 of new gifts by March 31, Year 2; otherwise the donor owes nothing | 40,000 |
| Surgery performed free by a licensed veterinarian, at her normal fees | 12,000 |
| Time of volunteers who clean kennels, at the minimum wage | 18,000 |
| Time of a practicing attorney who answers the shelter's phones, at her legal billing rate | 8,000 |

Bear Haven expects to collect the pledge in full. What amount should Bear Haven report as contribution revenue for Year 1?

- [o] \$92,000
  > The cash gift (\$50,000), the unconditional pledge (\$30,000), and the veterinarian's surgery (\$12,000), a specialized service the shelter would otherwise buy.
- \$100,000
  > This adds the attorney's time. Answering phones does not require her legal skills, so the service is not recognized, whatever her billing rate.
- \$110,000
  > This adds the kennel volunteers. Their work requires no specialized skills and creates no nonfinancial asset, so it is not recognized.
- \$132,000
  > This adds the matching promise. A promise with a barrier and a right of release is conditional and is not recognized until Bear Haven raises the new gifts.

Unconditional gifts and pledges are recognized when received or made, whatever their restrictions: \$50,000 + \$30,000. Contributed services are recognized only if they create or enhance a nonfinancial asset or require specialized skills that the provider has and that would otherwise be purchased, and only the veterinarian's \$12,000 qualifies. The conditional promise waits for its barrier. Total contribution revenue is \$92,000, of which the \$30,000 pledge is with donor restrictions.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00745">

Panda Industries gave \$250,000 to Bruin Community Foundation for the benefit of Polar University, explicitly giving Bruin the unilateral power to redirect the gift. Bruin and Polar are nongovernmental, not-for-profit entities that are not financially interrelated. Bruin has not yet distributed or promised anything to Polar. How should Polar report the gift in its financial statements for the year?

- As a receivable and contribution revenue
  > A specified beneficiary recognizes its right to assets held by a recipient only if the donor did not grant the recipient variance power. Panda did.
- As an increase in its interest in Bruin's net assets
  > That method applies when the recipient and the beneficiary are financially interrelated. Bruin and Polar are not.
- As a conditional promise to give, in the notes only
  > Nothing has been promised to Polar. With variance power, the gift is Bruin's to direct, and Bruin has made no promise, conditional or otherwise.
- [o] Not at all, until Bruin distributes or promises it
  > Variance power makes the gift Bruin's contribution. Polar has a contribution only when Bruin gives it the money or promises it unconditionally.

Variance power is the unilateral power, explicitly granted by the donor, to redirect a gift to a beneficiary other than the one the donor named. When the recipient has it, the recipient reports contribution revenue, and the specified beneficiary recognizes nothing until the recipient distributes the assets or unconditionally promises them. Polar records nothing for the year.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00746">

Polar University, a nongovernmental, not-for-profit entity, has an endowment that donors require it to maintain permanently, and the donors restricted the endowment's return to scholarships. For Year 2, Polar reports the following for the endowment, which is not underwater:

| Item | Amount |
|---|---:|
| New cash gifts to the endowment | \$400,000 |
| Interest and dividends | 60,000 |
| Realized gains on investments sold | 30,000 |
| Unrealized gains on investments held | 60,000 |
| Fees of the outside investment manager | 10,000 |
| Endowment return appropriated and spent on scholarships | 70,000 |

What amount should Polar report as the increase in net assets with donor restrictions from the endowment for Year 2?

- \$400,000
  > This reports the investment return in net assets without donor restrictions. The donors restricted the return to scholarships, so it is with donor restrictions until spent for them.
- \$410,000
  > This leaves out the unrealized gains. An NFP has no other comprehensive income, so unrealized gains are part of investment return in the statement of activities.
- [o] \$470,000
  > Gifts of \$400,000, plus investment return of \$140,000 net of the \$10,000 fee, less the \$70,000 released when the return was spent on scholarships.
- \$540,000
  > This leaves out the release. Spending \$70,000 of restricted return on scholarships satisfies that much of the restriction and moves it to net assets without donor restrictions, where the scholarships themselves are reported.

Investment return is reported net of external investment expenses: \$60,000 + \$30,000 + \$60,000 - \$10,000 = \$140,000, all with donor restrictions because the donors restricted it to scholarships. The \$70,000 spent on scholarships is released. The increase in net assets with donor restrictions is \$400,000 + \$140,000 - \$70,000 = \$470,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00747">

Bear Valley Hospital, a nongovernmental, not-for-profit entity, provided care in Year 1 to patients who qualified under its charity care policy. Its standard charges for that care were \$600,000, and its cost of providing it was \$350,000. How should Bear Valley report the charity care in its Year 1 financial statements?

- Revenue of \$600,000 and bad debt expense of \$600,000
  > Bad debt expense arises when a patient who was expected to pay later cannot. Charity care patients were never expected to pay, so there is no revenue to write off.
- Revenue of \$600,000 less a \$600,000 price concession
  > Charity care is not part of revenue at all, not even as a gross amount offset by a concession. It is excluded from revenue and disclosed.
- No revenue, and its \$600,000 of charges in the notes
  > Charity care is excluded from revenue, but the notes measure it at the hospital's cost, not at its standard charges.
- [o] No revenue, and its \$350,000 cost in the notes
  > Charity care is never recognized as revenue, and the notes disclose the policy and the level of care provided, measured at cost.

Health care NFPs do not recognize revenue or receivables for charity care, because they never expect to collect for it. They disclose their charity care policy and the amount of care provided, measured at the cost of providing it: \$350,000 for Bear Valley. Implicit price concessions apply to patients from whom some payment is expected, and bad debt expense to patients whose ability to pay declines after the service.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00748">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Contributions without donor restrictions | \$600,000 |
| Contributions restricted by donors to the literacy program | 120,000 |
| Literacy program expenses paid from the restricted gifts | 90,000 |
| All other expenses | 480,000 |
| Accounting services donated by a CPA, which Bruin would otherwise have purchased, at fair value | 15,000 |
| Board designation of net assets without donor restrictions as a quasi-endowment | 200,000 |
| Unrealized loss on investments of a permanent endowment | 40,000 |

What amount should Bruin report as the change in total net assets for Year 2?

- (\$90,000)
  > This subtracts the board designation. A designation sets aside net assets within the without donor restrictions class; it is neither an expense nor a change in total net assets.
- \$20,000
  > This subtracts the \$90,000 released from restriction on top of the literacy expenses. A release moves net assets between the two classes and leaves the total unchanged.
- [o] \$110,000
  > Contributions of \$735,000, including \$15,000 of donated services, less expenses of \$585,000, including the same \$15,000, and the \$40,000 endowment loss.
- \$150,000
  > This leaves out the endowment loss. Unrealized losses on an NFP's investments are reported in its statement of activities, here as a decrease in net assets with donor restrictions.

The donated accounting services are recognized as both revenue and expense, so they have no net effect. Releases and board designations move amounts within net assets and do not change the total. The change in total net assets is \$600,000 + \$120,000 + \$15,000 - \$90,000 - \$480,000 - \$15,000 - \$40,000 = \$110,000.

</MultipleChoice>
