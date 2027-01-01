---
uid: far-introduction
description: "The goal of financial reporting, a complete set of financial statements, and how the statements fit together. Free FAR chapter with practice questions."
---

# Financial Reporting Foundations

<Picture name="notes" />

Before you memorize a single rule, it helps to know what financial statements are for and how they fit together. Many Financial Accounting and Reporting (FAR) questions are not really about math. They test whether you can pick the right statement, the right element, and the right place to report an item under U.S. generally accepted accounting principles (GAAP). This chapter covers the goal of general-purpose reporting, the statements that make up a complete set, how one transaction flows through several of them, and the presentation ideas that come up again and again on the exam.

## The Goal of General-Purpose Financial Reporting {/* #the-goal-of-general-purpose-financial-reporting */}

General-purpose financial reporting helps investors, lenders, and other creditors decide whether to provide resources to an entity. To make that decision, users want to judge the entity's liquidity and solvency, its profitability and ability to generate cash, the timing and uncertainty of its future cash flows, and how well management has looked after the entity's resources.

Different users weigh these questions differently. Bear Co.'s bank may focus on current assets and current liabilities before renewing a line of credit. Kodiak Partners, thinking about an equity investment, might care more about earnings trends and the company's capacity to service its debt.

### Liquidity and Solvency {/* #liquidity-and-solvency */}

<Picture name="bond" />

Two of those judgments sound alike but are not the same. **Liquidity** is an entity's ability to meet its obligations as they come due in the near term, roughly the next year. It depends on how quickly assets turn into cash, so users look at current assets and current liabilities on the balance sheet and at cash flows from operations. **Solvency** is the ability to meet obligations over the long term, including paying interest and repaying debt as it matures. It depends on the entity's capital structure (how much of its assets are financed with debt rather than equity) and on its ability to generate cash year after year.

A company can be strong on one and weak on the other. Suppose Polar Co. has \$900,000 of current assets and \$300,000 of current liabilities, so it can cover its near-term obligations three times over. It also owes \$5,000,000 of long-term debt, against only \$500,000 of stockholders' equity. Polar looks liquid today, yet a lender considering a ten-year loan would worry about its solvency. The reverse happens too: a company with little debt can still run short of cash if its customers are slow to pay.

```drawing
id: FIG-FAR-00003
# Strong this year, weak in the long run
text: Two pairs of columns on one scale. For liquidity, Polar has $900,000 of current assets against $300,000 of current liabilities. For solvency, it has $5,000,000 of long-term debt against $500,000 of equity.
[left 50]
text Liquidity: the next year
columns h=230 max=5000000 $
- green Current // assets | 900,000
- gray Current // liabilities | 300,000
[right]
text Solvency: the long term
columns h=230 max=5000000 $
- gray Long-term // debt | 5,000,000
- green Equity | 500,000
```

The chapter on financial ratio analysis turns these ideas into measures, such as the current ratio for liquidity and the debt-to-equity ratio for solvency.

<MultipleChoice id="MCQ-FAR-00001">

Grizzly Inc.'s December 31, Year 2, balance sheet shows the following:

| Item | Amount |
|---|---:|
| Current assets | \$800,000 |
| Current liabilities | 200,000 |
| Long-term debt, due in Years 6 through 10 | 3,800,000 |
| Total stockholders' equity | 600,000 |

Grizzly's net income for Year 2 was \$90,000. Which of the following conclusions do these figures best support?

- [o] Grizzly appears liquid, but its heavy debt raises solvency concerns
  > Current assets cover current liabilities four times over, a sign of liquidity. But total liabilities of \$4,000,000 are more than six times equity, a concern for long-term debt service.
- Grizzly appears solvent, but it may not meet its near-term obligations
  > This reverses the two ideas. Grizzly's \$800,000 of current assets comfortably cover its \$200,000 of current liabilities; the weakness is its capital structure.
- Grizzly lacks liquidity, because its long-term debt exceeds its current assets
  > The long-term debt is not due until Years 6 through 10, so it does not draw on current assets in the near term. Liquidity compares current assets with current liabilities.
- Grizzly is liquid and solvent, because current assets far exceed current liabilities
  > A strong current position shows liquidity only. Solvency depends on the mix of debt and equity over the long term, and Grizzly's debt is heavy.

Liquidity is the ability to meet obligations in the near term, and solvency the ability to meet them over the long term. Grizzly's current assets are four times its current liabilities (\$800,000 / \$200,000), so it looks liquid. Its total liabilities, \$200,000 + \$3,800,000 = \$4,000,000, are more than six times its \$600,000 of equity, so a long-term lender would worry about its solvency. Grizzly's \$90,000 of net income does not change either conclusion.

```drawing
id: FIG-FAR-00979
# Enough for the coming year, but a lot of long-term debt
text: Bars to compare. Current assets: $800,000 (four times what is due within a year). Liabilities: $4,000,000: $3,800,000 (long-term debt) and $200,000 (current). Stockholders' equity: $600,000.
stack max=4000000 Current assets
- green 800000 $800,000 ;; Four times what is due within a year
stack max=4000000 Liabilities: $4,000,000
- dark 3800000 $3,800,000 ;; Long-term debt
- gray 200000 $200,000 ;; Current
stack max=4000000 Stockholders' equity
- green 600000 $600,000
```

</MultipleChoice>

## A Complete Set of Financial Statements {/* #a-complete-set-of-financial-statements */}

A complete set of GAAP financial statements includes the five statements below, plus the notes. (The income statement and the statement of comprehensive income may be combined into one continuous statement.)

| Statement | Main question answered |
| --- | --- |
| Statement of financial position (balance sheet) | What does the entity own and owe at the reporting date? |
| Income statement | How much did the entity earn (net income) during the period? |
| Statement of comprehensive income | Which nonowner changes in equity bypassed net income? |
| Statement of cash flows | Where did cash come from, and where did it go? |
| Statement of changes in stockholders' equity | How did each equity account change during the period? |

<Picture name="linked-pages" />

Each statement answers a different kind of exam question. Classification questions (current or noncurrent, asset or expense) usually come back to the balance sheet. Questions about revenues, expenses, gains, and losses belong to the income statement, while other comprehensive income (OCI) for the period belongs to the statement of comprehensive income. The statement of cash flows sorts activity into operating, investing, and financing, and the statement of changes in stockholders' equity tracks stock issuances, dividends, treasury stock, and the rollforward of accumulated other comprehensive income (AOCI), the running total of OCI that sits in equity on the balance sheet.

The dates at the top of the statements differ, too. Four of them cover a whole period, and only the balance sheet is about a single day, so it takes two balance sheets to see what changed in between:

```drawing
id: FIG-FAR-00004
# Only the balance sheet is about a single day
text: A line for Year 2. One balance sheet is dated December 31, Year 1, and the next is dated December 31, Year 2. The other four statements cover all of Year 2, from one of those days to the other.
slide: far/1.3/five/3
timeline 0..12
- 0 w=460 December 31, Year 1 ;; A balance sheet
- 12 w=460 December 31, Year 2 ;; The next balance sheet
- span green 0..12 Four statements: all of Year 2
```

<MultipleChoice id="MCQ-FAR-00002">

During Year 2, Grizzly Inc. issued common stock for cash, bought treasury stock, and declared a cash dividend payable in January, Year 3. It also reported net income and an unrealized loss on available-for-sale (AFS) debt securities. In which of its Year 2 financial statements will a reader find how each of Grizzly's equity accounts changed during the year?

- Statement of financial position, equity section
  > The balance sheet shows each equity account's balance at the reporting date, not how it got there. Comparing two balance sheets gives the net change, but not the issuance, purchase, and dividend behind it.
- Statement of cash flows, financing activities
  > The financing section shows only the cash paid to and received from owners and creditors. The dividend, unpaid at year-end, is not there, and neither is the change in accumulated other comprehensive income.
- Statement of comprehensive income
  > This statement reports the period's other comprehensive income, such as the unrealized loss, but not transactions with owners, such as stock issuances, treasury stock, and dividends.
- [o] Statement of changes in stockholders' equity
  > This statement reconciles the beginning and ending balance of each equity account: the stock issued, the treasury stock bought, the dividend declared, net income, and the rollforward of accumulated other comprehensive income (AOCI).

Each statement answers a different question. The statement of changes in stockholders' equity shows how each equity account changed during the period, combining transactions with owners (stock issuances, treasury stock, and dividends) with net income and the rollforward of AOCI. The balance sheet gives only the balances, the statement of comprehensive income only the nonowner changes that bypass net income, and the statement of cash flows only the cash side of owner transactions.

```drawing
id: FIG-FAR-00980
# Only one statement has every change in equity
text: A table. Balance sheet: Ending balances only. Comprehensive income: No stock and no dividends. Cash flows: Only what was paid or collected. Changes in equity: All of them.
table Year 2 statement | What it shows of the changes
- Balance sheet | Ending balances only
- Comprehensive income | No stock and no dividends
- Cash flows | Only what was paid or collected
- Changes in equity | __All of them__
```

</MultipleChoice>

## The Financial Statements Work Together {/* #the-financial-statements-work-together */}

Because the statements are connected, a single transaction often appears in more than one of them. Suppose Sloth Security collects \$24,000 in advance for six months of security monitoring:

```journal
Dr. Cash[a]                      24,000
    Cr. Unearned revenue[l]          24,000
```

The balance sheet changes immediately: cash goes up, and so does a liability for services Sloth still owes. The statement of cash flows also shows the \$24,000 right away, as an operating inflow. The income statement is affected only later, as Sloth earns the revenue at \$4,000 per month.

```drawing
id: FIG-FAR-00005
# The cash comes at once, and the revenue comes by the month
text: Six months of security monitoring. Sloth collects all $24,000 on the first day, and then earns $4,000 of revenue in each month. By the end of the sixth month, all $24,000 is earned and the liability is gone.
slide: far/1.3/one/4
timeline 0..6
- 0 w=340 The first day ;; $24,000 of cash
- 6 w=340 Six months later ;; Nothing is owed
- span green 0..1 $4,000
- span green 1..2 $4,000
- span green 2..3 $4,000
- span green 3..4 $4,000
- span green 4..5 $4,000
- span green 5..6 $4,000
```

A good study habit follows from this. For every transaction you practice, ask two questions: what is the journal entry, and which statements change right now?

<MultipleChoice id="MCQ-FAR-00003">

On November 1, Year 1, Sloth Security collected \$36,000 in advance for 12 months of security monitoring beginning that day. What amounts should Sloth report for this contract as service revenue in its Year 1 income statement and as an operating cash inflow in its Year 1 statement of cash flows, respectively?

- \$0; \$36,000
  > This recognizes no revenue until the year of monitoring ends. Sloth earns \$3,000 a month as it provides the service, so two months are earned in Year 1.
- \$6,000; \$6,000
  > This reports only the earned portion as a cash flow. The statement of cash flows reports all \$36,000 when it is collected, however much has been earned.
- [o] \$6,000; \$36,000
  > Two months of service, November and December, are earned in Year 1 (\$36,000 × 2/12), while all \$36,000 of cash came in during Year 1.
- \$36,000; \$36,000
  > This treats the cash receipt as revenue. Until Sloth performs, the \$30,000 for later months is unearned revenue, a liability.

The same transaction reaches three statements at different times. The statement of cash flows reports the \$36,000 operating inflow when Sloth collects it. The income statement reports revenue as Sloth earns it, \$3,000 a month, so \$6,000 in Year 1. The December 31, Year 1, balance sheet shows the other \$30,000 as unearned revenue, a liability for monitoring Sloth still owes. At year-end Sloth records the two months earned:

```journal
Dec 31, Year 1
Dr. Unearned revenue[l] 6,000
    Cr. Service revenue[r] 6,000
```

```drawing
id: FIG-FAR-00981
# All the cash in Year 1, and most of the revenue in Year 2
text: A table. Operating cash inflow, Year 1: $36,000; Year 2: $0. Service revenue, Year 1: 6,000; Year 2: 30,000. Months of service, Year 1: 2; Year 2: 10.
table | Year 1 | Year 2
- Operating cash inflow | __$36,000__ | $0
- Service revenue | __6,000__ | 30,000
- Months of service | 2 | 10
```

</MultipleChoice>

### How the Statements Articulate {/* #how-the-statements-articulate */}

The statements share numbers as well as transactions. Accountants say they **articulate**, and three links come up again and again. First, net income from the income statement flows into retained earnings: in the statement of changes in stockholders' equity, beginning retained earnings plus net income, less dividends declared, equals the ending retained earnings shown on the balance sheet. Second, other comprehensive income flows into accumulated other comprehensive income (AOCI), not into retained earnings. Third, the statement of cash flows explains the change in cash and cash equivalents (including any restricted cash) between the beginning and ending balance sheets.

Here are the five statements of Sloth Security for one year, cut down to the lines that tie together. Follow the green lines from one statement to the next:

```drawing
id: FIG-FAR-00006
# Each green line joins the same amount on two statements
text: Sloth Security's five statements, with lines between the amounts they share. Net income of $18,000 goes from the income statement to retained earnings in the statement of changes in equity, where $28,000 plus $18,000 less $6,000 of dividends is $40,000, the retained earnings on the balance sheet. OCI of $1,000 goes from the statement of comprehensive income to AOCI, which rises from $2,000 to $3,000, the AOCI on the balance sheet. The statement of cash flows takes cash from $20,000 to $25,000, the cash on the balance sheet.
slide: far/1.3/income
svg h=850
<path d="M455 187H555" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M455 455H555" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M1025 287H1125" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M1025 507H1075V335H1125" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M455 827H1675V239H1645" style="fill:none;stroke:var(--green);stroke-width:4" />
<text x="0" y="34" font-weight="500">Income statement</text><line x1="0" y1="52" x2="440" y2="52" style="stroke:var(--text);stroke-width:3" /><text x="0" y="100">Revenues</text><text x="440" y="100" text-anchor="end">120,000</text><text x="0" y="148">Expenses</text><text x="440" y="148" text-anchor="end">(102,000)</text><line x1="290" y1="162" x2="440" y2="162" style="stroke:var(--quiet);stroke-width:2" /><text x="0" y="200">Net income</text><text x="440" y="200" text-anchor="end">18,000</text>
<text x="0" y="354" font-weight="500">Comprehensive income</text><line x1="0" y1="372" x2="440" y2="372" style="stroke:var(--text);stroke-width:3" /><text x="0" y="420">Net income</text><text x="440" y="420" text-anchor="end">18,000</text><text x="0" y="468">OCI</text><text x="440" y="468" text-anchor="end">1,000</text><line x1="290" y1="482" x2="440" y2="482" style="stroke:var(--quiet);stroke-width:2" /><text x="0" y="520">Total</text><text x="440" y="520" text-anchor="end">19,000</text>
<text x="0" y="674" font-weight="500">Cash flows</text><line x1="0" y1="692" x2="440" y2="692" style="stroke:var(--text);stroke-width:3" /><text x="0" y="740">Beginning cash</text><text x="440" y="740" text-anchor="end">20,000</text><text x="0" y="788">Change in cash</text><text x="440" y="788" text-anchor="end">5,000</text><line x1="290" y1="802" x2="440" y2="802" style="stroke:var(--quiet);stroke-width:2" /><text x="0" y="840">Ending cash</text><text x="440" y="840" text-anchor="end">25,000</text>
<text x="570" y="34" font-weight="500">Changes in equity</text><line x1="570" y1="52" x2="1010" y2="52" style="stroke:var(--text);stroke-width:3" /><text class="ax" x="570" y="100">Retained earnings</text><text x="570" y="148">Beginning</text><text x="1010" y="148" text-anchor="end">28,000</text><text x="570" y="200">Net income</text><text x="1010" y="200" text-anchor="end">18,000</text><text x="570" y="248">Dividends</text><text x="1010" y="248" text-anchor="end">(6,000)</text><line x1="860" y1="262" x2="1010" y2="262" style="stroke:var(--quiet);stroke-width:2" /><text x="570" y="300">Ending</text><text x="1010" y="300" text-anchor="end">40,000</text><text class="ax" x="570" y="372">AOCI</text><text x="570" y="420">Beginning</text><text x="1010" y="420" text-anchor="end">2,000</text><text x="570" y="468">OCI</text><text x="1010" y="468" text-anchor="end">1,000</text><line x1="860" y1="482" x2="1010" y2="482" style="stroke:var(--quiet);stroke-width:2" /><text x="570" y="520">Ending</text><text x="1010" y="520" text-anchor="end">3,000</text>
<text x="1140" y="186" font-weight="500">Balance sheet</text><line x1="1140" y1="204" x2="1630" y2="204" style="stroke:var(--text);stroke-width:3" /><text x="1140" y="252">Cash</text><text x="1630" y="252" text-anchor="end">25,000</text><text x="1140" y="300">Retained earnings</text><text x="1630" y="300" text-anchor="end">40,000</text><text x="1140" y="348">AOCI</text><text x="1630" y="348" text-anchor="end">3,000</text>
[phone]
svg w=760 h=1610
<path d="M700 187H746V727H700" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M36 405H14V995H36" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M700 827H746V1535H700" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M36 1047H14V1583H36" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M700 1317H723V1487H700" style="fill:none;stroke:var(--green);stroke-width:4" />
<text x="50" y="34" font-weight="500">Income statement</text><line x1="50" y1="52" x2="686" y2="52" style="stroke:var(--text);stroke-width:3" /><text x="50" y="100">Revenues</text><text x="686" y="100" text-anchor="end">120,000</text><text x="50" y="148">Expenses</text><text x="686" y="148" text-anchor="end">(102,000)</text><line x1="536" y1="162" x2="686" y2="162" style="stroke:var(--quiet);stroke-width:2" /><text x="50" y="200">Net income</text><text x="686" y="200" text-anchor="end">18,000</text>
<text x="50" y="304" font-weight="500">Comprehensive income</text><line x1="50" y1="322" x2="686" y2="322" style="stroke:var(--text);stroke-width:3" /><text x="50" y="370">Net income</text><text x="686" y="370" text-anchor="end">18,000</text><text x="50" y="418">OCI</text><text x="686" y="418" text-anchor="end">1,000</text><line x1="536" y1="432" x2="686" y2="432" style="stroke:var(--quiet);stroke-width:2" /><text x="50" y="470">Total</text><text x="686" y="470" text-anchor="end">19,000</text>
<text x="50" y="574" font-weight="500">Changes in equity</text><line x1="50" y1="592" x2="686" y2="592" style="stroke:var(--text);stroke-width:3" /><text class="ax" x="50" y="640">Retained earnings</text><text x="50" y="688">Beginning</text><text x="686" y="688" text-anchor="end">28,000</text><text x="50" y="740">Net income</text><text x="686" y="740" text-anchor="end">18,000</text><text x="50" y="788">Dividends</text><text x="686" y="788" text-anchor="end">(6,000)</text><line x1="536" y1="802" x2="686" y2="802" style="stroke:var(--quiet);stroke-width:2" /><text x="50" y="840">Ending</text><text x="686" y="840" text-anchor="end">40,000</text><text class="ax" x="50" y="912">AOCI</text><text x="50" y="960">Beginning</text><text x="686" y="960" text-anchor="end">2,000</text><text x="50" y="1008">OCI</text><text x="686" y="1008" text-anchor="end">1,000</text><line x1="536" y1="1022" x2="686" y2="1022" style="stroke:var(--quiet);stroke-width:2" /><text x="50" y="1060">Ending</text><text x="686" y="1060" text-anchor="end">3,000</text>
<text x="50" y="1164" font-weight="500">Cash flows</text><line x1="50" y1="1182" x2="686" y2="1182" style="stroke:var(--text);stroke-width:3" /><text x="50" y="1230">Beginning cash</text><text x="686" y="1230" text-anchor="end">20,000</text><text x="50" y="1278">Change in cash</text><text x="686" y="1278" text-anchor="end">5,000</text><line x1="536" y1="1292" x2="686" y2="1292" style="stroke:var(--quiet);stroke-width:2" /><text x="50" y="1330">Ending cash</text><text x="686" y="1330" text-anchor="end">25,000</text>
<text x="50" y="1434" font-weight="500">Balance sheet</text><line x1="50" y1="1452" x2="686" y2="1452" style="stroke:var(--text);stroke-width:3" /><text x="50" y="1500">Cash</text><text x="686" y="1500" text-anchor="end">25,000</text><text x="50" y="1548">Retained earnings</text><text x="686" y="1548" text-anchor="end">40,000</text><text x="50" y="1596">AOCI</text><text x="686" y="1596" text-anchor="end">3,000</text>
```

<RealExample logos="mattel" title="The same numbers in more than one statement">

<Picture name="toys" />

You can check the same links in any company's report. Mattel, the maker of Barbie and Hot Wheels, earned about \$398 million in 2025. That net income is also the first line of its statement of cash flows. And because Mattel declared no dividends, it is the whole change in retained earnings, which went from about \$3.6 billion to \$4.0 billion. The cash at the end of its statement of cash flows, about \$1,243 million, is the cash on its balance sheet ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/63276/000162828026010716/R3.htm)).

</RealExample>

Because the statements tie together, you can work backward from one to another. Suppose Bear Co.'s retained earnings rose from \$500,000 to \$560,000 during the year, and Bear declared \$40,000 of dividends. If nothing else affected retained earnings, net income must have been \$100,000:

$$\$500{,}000 + \text{Net income} - \$40{,}000 = \$560{,}000$$

Notice that retained earnings fall by the dividends declared, whether or not they have been paid; the payments appear in the statement of cash flows. Simulations use these links both ways: to fill in a missing amount, and to find an error when one statement does not tie to another.

```drawing
id: FIG-FAR-00007
# When does a dividend count?
text: Two statements, two dates. Retained earnings fall when the dividend is declared. The statement of cash flows shows the payment when the dividend is paid.
slide: far/1.3/income/3
buckets h=190
- ![board] Retained earnings
  - They fall when // the dividend is __declared__
- ![cash] Cash flows
  - The payment shows when // the dividend is __paid__
```

<MultipleChoice id="MCQ-FAR-00004">

Grizzly Inc.'s retained earnings were \$300,000 at January 1, Year 2, and \$375,000 at December 31, Year 2. During Year 2, Grizzly declared cash dividends of \$45,000, issued common stock for \$100,000, and reported other comprehensive income of \$8,000. No other items affected retained earnings. What was Grizzly's net income for Year 2?

- \$30,000
  > This subtracts the dividends from the increase in retained earnings (\$75,000 - \$45,000). Dividends reduced retained earnings, so net income must have exceeded the increase by the amount of the dividends.
- \$75,000
  > This is the increase in retained earnings alone. Net income also covered the \$45,000 of dividends declared during the year.
- \$112,000
  > This treats the \$8,000 of other comprehensive income as part of the increase in retained earnings and backs it out: \$75,000 + \$45,000 - \$8,000. OCI flows into AOCI, a separate component of equity, so it does not explain any of the change in retained earnings.
- [o] \$120,000
  > The \$75,000 increase in retained earnings plus the \$45,000 of dividends declared.

Beginning retained earnings plus net income less dividends declared equals ending retained earnings: \$300,000 + Net income - \$45,000 = \$375,000, so net income is \$120,000. The stock issuance increases contributed capital, and the other comprehensive income increases AOCI; neither passes through retained earnings.

```drawing
id: FIG-FAR-00982
# Net income is the missing line of retained earnings
text: A T account of Retained earnings: credit side, January 1, $300,000; credit side, Net income, $120,000; debit side, Dividends declared, $45,000; credit side, December 31, $375,000.
tacct Retained earnings
- right January 1 | 300,000
- right __Net income__ | 120,000
- left Dividends declared | 45,000
- right (total) December 31 | 375,000
```

</MultipleChoice>

## Core Presentation Ideas Tested in FAR {/* #core-presentation-ideas-tested-in-far */}

**Classification matters.** The exam often tests where an item belongs rather than whether it exists. A short-term investment may be a cash equivalent or a marketable security, depending on its maturity. A liability may be current or noncurrent, depending on when it will be settled. A gain may belong in net income or in OCI, depending on the topic.

<Picture name="guard-payment" />

**Accrual accounting drives the statements.** Under accrual accounting, an entity recognizes economic events when they occur, not when cash changes hands. That is why deferred revenue, accrued expenses, prepaid items, and receivables appear so often in FAR. It is also why a common mistake is treating every cash receipt as revenue and every cash payment as an expense.

**Disclosure is part of reporting.** The notes are part of the financial statements, and some information appears only there. If Polar Co. depends heavily on one customer, or uses the last-in, first-out (LIFO) method for inventory, a reader learns that from the notes rather than from the face of the statements.

<MultipleChoice id="MCQ-FAR-00005">

Kodiak Partners began operations on December 1, Year 1. During December it had the following transactions:

| Transaction | Amount |
|---|---:|
| Cash collected from a customer for services to be performed in January, Year 2 | \$20,000 |
| Services performed and billed in December, to be collected in January, Year 2 | 15,000 |
| Cash paid for an insurance policy covering Year 2 | 6,000 |
| Utilities used in December, billed and paid in January, Year 2 | 4,000 |

What amount should Kodiak report as net income for December, Year 1, under accrual accounting?

- \$5,000
  > This expenses the insurance paid in December: \$15,000 - \$4,000 - \$6,000. The policy covers Year 2, so the \$6,000 is a prepaid asset at year-end, not a December expense.
- [o] \$11,000
  > Revenue earned in December (\$15,000) less the utilities used in December (\$4,000), whatever the timing of the cash.
- \$14,000
  > This is the cash basis: \$20,000 collected less \$6,000 paid. Accrual accounting recognizes revenue when earned and expenses when incurred, not when cash changes hands.
- \$31,000
  > This counts the \$20,000 advance as revenue: \$20,000 + \$15,000 - \$4,000. Kodiak has not yet performed those services, so the cash is unearned revenue, a liability.

Under accrual accounting, Kodiak recognizes the \$15,000 of services it performed in December, although it collects in January, and the \$4,000 of utilities it used in December, although it pays in January: \$15,000 - \$4,000 = \$11,000. The \$20,000 advance is unearned revenue and the \$6,000 insurance payment is a prepaid asset; both affect income only in Year 2.

```drawing
id: FIG-FAR-00983
# December's income is not December's cash
text: A table. Advance for January, December cash: $20,000. December services, December income: $15,000. Year 2 insurance, December cash: (6,000). December utilities, December income: (4,000). Total, December cash: $14,000; December income: $11,000.
table Transaction | December cash | December income
- Advance for January | $20,000 |
- December services | | $15,000
- Year 2 insurance | (6,000) |
- December utilities | | (4,000)
- (total) Total | $14,000 | __$11,000__
[phone]
table | Cash | Income
- Advance for January | $20,000 |
- December services | | $15,000
- Year 2 insurance | (6,000) |
- December utilities | | (4,000)
- (total) Total | $14,000 | __$11,000__
```

</MultipleChoice>

### Offsetting Assets and Liabilities {/* #offsetting-assets-and-liabilities */}

A related presentation rule is that assets and liabilities are generally reported **gross**. Netting an asset against a liability hides both: a reader who sees only the net amount cannot tell how much the entity owns or how much it owes. So offsetting is improper unless a **right of setoff** exists, and under GAAP that requires all four of these conditions:

1. Each of two parties owes the other determinable amounts.
2. The reporting entity has the right to set off what it owes against what the other party owes it.
3. The reporting entity intends to set off.
4. The right of setoff is enforceable at law.

Because the first condition requires the same two parties, a receivable from one customer cannot be netted against a payable to a different supplier. Nor can an asset be netted against a liability just because the two are related: cash set aside in a sinking fund to repay bonds does not reduce bonds payable, and a building is not reported net of the mortgage loan secured by it. A few other topics allow specific exceptions, but these conditions are the general rule.

For example, Bear Co. sells to Polar Co. and also buys supplies from it. At year-end, Polar owes Bear \$80,000 and Bear owes Polar \$30,000. Their contract gives each company a legally enforceable right to settle net, and Bear intends to do so. Bear may report a single \$50,000 receivable from Polar. Without the intent to settle net, it would report the \$80,000 receivable and the \$30,000 payable separately.

```drawing
id: FIG-FAR-00008
# With a right of setoff, two amounts can become one
text: Bear's balance sheet, two ways. Reported separately, it has an $80,000 receivable from Polar and a $30,000 payable to Polar. Offset, the $30,000 comes off the receivable, and Bear reports only a $50,000 receivable.
[left 50]
stack max=80000 Reported separately: the receivable
- gray 80000 $80,000 ;; Polar owes Bear
stack max=80000 And the payable
- gray 30000 $30,000 ;; Bear owes Polar
[right]
stack max=80000 Offset: one receivable
- green 50000 $50,000 ;; Reported
- (hatch) 30000 $30,000 ;; Set off
```

<MultipleChoice id="MCQ-FAR-00006">

At December 31, Year 2, Panda Industries has the following balances with three other companies:

| Company | Owed to Panda | Owed by Panda |
|---|---:|---:|
| Polar Co. | \$120,000 | \$45,000 |
| Grizzly Inc. | 60,000 | 20,000 |
| Kodiak Corp. | 0 | 25,000 |

Panda has a legally enforceable right to set off the amounts it owes to and is owed by Polar, and the same right with Grizzly. It intends to settle with Polar on a net basis, but it will collect from and pay Grizzly separately. Panda reports amounts net whenever GAAP permits. What amounts should Panda report as receivables and payables for these balances, respectively?

- \$90,000; \$0
  > This nets all receivables against all payables: \$180,000 - \$90,000 = \$90,000. A right of setoff exists only between two parties that owe each other, and only when every condition is met, so the Kodiak payable cannot be offset and the Grizzly balances fail the intent condition.
- \$115,000; \$25,000
  > This also nets the Grizzly balances, giving receivables of \$75,000 + \$40,000. Panda has the right to set them off but does not intend to, and intent is one of the four conditions.
- [o] \$135,000; \$45,000
  > The Polar balances are netted to a \$75,000 receivable. The Grizzly balances stay gross because Panda does not intend to set them off, and the Kodiak payable has nothing to offset.
- \$180,000; \$90,000
  > This reports every balance gross. All four conditions are met for the Polar balances, and Panda reports net whenever GAAP permits.

A right of setoff requires that two parties owe each other determinable amounts, that Panda has the right to set off, that it intends to, and that the right is enforceable at law. All four are met for Polar, so Panda reports a net receivable of \$120,000 - \$45,000 = \$75,000. With Grizzly, Panda has the right but not the intent, so the \$60,000 receivable and \$20,000 payable stay gross. Receivables are \$75,000 + \$60,000 = \$135,000, and payables are \$20,000 + \$25,000 = \$45,000.

```drawing
id: FIG-FAR-00984
# The right to set off is not enough without the intent
text: A table. Polar: right and intent, Receivable: $75,000. Grizzly: right, no intent, Receivable: 60,000; Payable: $20,000. Kodiak: Panda owes it, Payable: 25,000. Reported, Receivable: $135,000; Payable: $45,000.
table Company | Receivable | Payable
- Polar: right and intent | __$75,000__ |
- Grizzly: right, no intent | 60,000 | $20,000
- Kodiak: Panda owes it | | 25,000
- (total) Reported | $135,000 | $45,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00007">

At December 31, Year 2, Grizzly Inc.'s records include the following:

| Item | Amount |
|---|---:|
| Bonds payable, due in Year 9 | \$1,000,000 |
| Bond sinking fund held by a trustee to repay the bonds | 300,000 |
| Mortgage note payable, due in Year 7, secured by Grizzly's factory | 400,000 |
| Factory building, net of accumulated depreciation | 900,000 |

What total amount should Grizzly report as noncurrent liabilities for these items in its December 31, Year 2, balance sheet?

- \$700,000
  > This nets both liabilities against the assets related to them: the bonds become \$700,000 (\$1,000,000 - \$300,000), and the mortgage disappears into the larger factory balance. Neither the bondholders nor the mortgage lender owes Grizzly anything, so no right of setoff exists.
- \$1,000,000
  > This nets the mortgage against the factory that secures it. Pledging an asset as collateral does not create a right of setoff, so the mortgage is reported in full.
- \$1,100,000
  > This nets the sinking fund against the bonds: \$700,000 + \$400,000. The fund is an asset set aside to repay the bonds, not an amount the bondholders owe Grizzly, so the bonds are reported in full.
- [o] \$1,400,000
  > The bonds (\$1,000,000) and the mortgage note (\$400,000), each reported gross.

Offsetting is improper unless a right of setoff exists, and that requires two parties that owe each other. The sinking fund is an asset held to repay the bondholders, and the factory is an asset pledged to the mortgage lender; neither the bondholders nor the lender owes Grizzly anything. Grizzly reports both liabilities in full: \$1,000,000 + \$400,000 = \$1,400,000. The sinking fund appears among its noncurrent assets as an investment, and the factory in property, plant, and equipment.

```drawing
id: FIG-FAR-00985
# The lenders owe Grizzly nothing, so nothing is set off
text: Bars to compare. Noncurrent liabilities: $1,400,000: $1,000,000 (bonds) and $400,000 (mortgage note). Assets, reported apart: $300,000 (sinking fund) and $900,000 (factory).
stack max=1400000 Noncurrent liabilities: $1,400,000
- green 1000000 $1,000,000 ;; Bonds
- green 400000 $400,000 ;; Mortgage note
stack max=1400000 Assets, reported apart
- gray 300000 $300,000 ;; Sinking fund
- gray 900000 $900,000 ;; Factory
```

</MultipleChoice>

## A Short Illustration {/* #a-short-illustration */}

<Picture name="buy-back" />

Two other common mistakes are confusing net income with comprehensive income and mixing up transactions with owners with other changes in equity. One example shows the difference. Panda Industries reports the following for the year:

- net income of \$180,000
- an unrealized gain on available-for-sale (AFS) debt securities of \$12,000, net of tax
- a cash dividend declaration of \$40,000

Each item affects equity in a different way:

| Item | Statement effect |
| --- | --- |
| Net income | Increases retained earnings through the income statement |
| Unrealized gain on AFS debt securities | Increases OCI and AOCI, not net income |
| Cash dividend | Reduces retained earnings as a distribution to owners |

Comprehensive income for the year is \$192,000 (\$180,000 + \$12,000). The dividend is not part of comprehensive income because it is a transaction with owners.

<MultipleChoice id="MCQ-FAR-00008">

Panda Industries reports the following for Year 2:

| Item | Amount |
|---|---:|
| Net income, including a \$20,000 gain on the sale of equipment | \$250,000 |
| Unrealized loss on available-for-sale (AFS) debt securities, net of tax | 15,000 |
| Cash dividends declared | 50,000 |
| Proceeds from issuing common stock | 100,000 |

What amount should Panda report as comprehensive income for Year 2?

- [o] \$235,000
  > Net income of \$250,000 less the \$15,000 unrealized loss on AFS debt securities, which is other comprehensive income (OCI).
- \$250,000
  > This is net income alone. Comprehensive income also includes OCI, here the \$15,000 unrealized loss.
- \$265,000
  > This adds the unrealized loss as if it were a gain: \$250,000 + \$15,000. An unrealized loss on AFS debt securities reduces OCI, and so reduces comprehensive income.
- \$335,000
  > This adds the stock issuance: \$235,000 + \$100,000. Investments by owners increase equity, but as transactions with owners they are not part of comprehensive income.

Comprehensive income is net income plus OCI: \$250,000 - \$15,000 = \$235,000. The \$20,000 gain on the equipment is already in net income and is not added again. The dividend and the stock issuance are transactions with owners: they change retained earnings and contributed capital, but they are not part of comprehensive income.

```drawing
id: FIG-FAR-00986
# Stock and dividends are dealings with the owners
text: A table. Net income, Comprehensive income: $250,000. Unrealized loss, Comprehensive income: (15,000). Stock issued, With owners: $100,000. Dividends, With owners: (50,000). Reported, Comprehensive income: $235,000.
table | Comprehensive income | With owners
- Net income | $250,000 |
- Unrealized loss | (15,000) |
- Stock issued | | $100,000
- Dividends | | (50,000)
- (total) Reported | __$235,000__ |
[phone]
table | Income | With owners
- Net income | $250,000 |
- Unrealized loss | (15,000) |
- Stock issued | | $100,000
- Dividends | | (50,000)
- (total) Comprehensive | __$235,000__ |
```

</MultipleChoice>

## Looking Ahead {/* #looking-ahead */}

The conceptual framework, covered in the next chapter, supplies the logic behind classifications like these. It explains why GAAP emphasizes relevance, faithful representation, comparability, and the other qualities of useful information. If you can name the purpose of each statement and the kind of item that belongs on it, many later FAR topics become much easier.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00009">

Panda Industries bought available-for-sale (AFS) debt securities in Year 1. At December 31, Year 2, their fair value is \$20,000 below amortized cost, net of tax, because market interest rates rose. Of that decline, \$8,000 occurred during Year 2. In which of Panda's Year 2 financial statements will a reader find the \$20,000 cumulative decline?

- Income statement, as a loss in net income
  > Unrealized gains and losses on AFS debt securities like these bypass net income. They are other comprehensive income (OCI).
- [o] Balance sheet, within accumulated other comprehensive income
  > AOCI is the running total of OCI, and it sits in stockholders' equity on the balance sheet. The \$20,000 cumulative decline is part of Panda's AOCI.
- Statement of comprehensive income, as other comprehensive income
  > This statement shows only the period's OCI, the \$8,000 decline during Year 2, not the running total since the securities were bought.
- Statement of cash flows, as an operating activity
  > A change in fair value involves no cash, so it does not appear among the cash flows.

OCI for the period appears in the statement of comprehensive income, and its running total, accumulated other comprehensive income, appears in the equity section of the balance sheet (and in the AOCI column of the statement of changes in stockholders' equity). Panda's statement of comprehensive income shows the \$8,000 Year 2 decline; its balance sheet carries the \$20,000 cumulative decline in AOCI. Neither amount is part of net income or the statement of cash flows.

```drawing
id: FIG-FAR-00987
# One statement has the year's decline, the other the total
text: Bars to compare. In AOCI on the balance sheet: $20,000: $12,000 (in Year 1) and $8,000 (in Year 2). In the Year 2 statement of comprehensive income: $8,000 (in Year 2).
stack max=20000 In AOCI on the balance sheet: $20,000
- green 12000 $12,000 ;; In Year 1
- green 8000 $8,000 ;; In Year 2
stack max=20000 In the Year 2 statement of comprehensive income
- gray 8000 $8,000 ;; In Year 2
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00010">

On December 20, Year 1, Polar Co.'s board declared a cash dividend of \$30,000, payable on January 15, Year 2, to stockholders of record on January 5, Year 2. Polar's net income for Year 1 was \$210,000. What amounts should Polar report for this dividend as a reduction of retained earnings in its Year 1 statement of changes in stockholders' equity and as a financing cash outflow in its Year 1 statement of cash flows, respectively?

- \$0; \$0
  > This waits for the payment to reduce retained earnings. A cash dividend becomes a liability, and reduces retained earnings, when the board declares it.
- \$0; \$30,000
  > This reverses the timing of the two effects. Retained earnings fall at the declaration in Year 1, but the cash leaves only in Year 2.
- [o] \$30,000; \$0
  > The declaration in Year 1 reduces retained earnings and creates dividends payable. No cash is paid until January 15, Year 2, so the Year 1 statement of cash flows shows no outflow.
- \$30,000; \$30,000
  > This reports the cash outflow when the dividend is declared. The statement of cash flows reports it when it is paid, in Year 2.

A dividend is a distribution to owners, not an expense, so it does not affect net income. Declaring it on December 20, Year 1, reduces retained earnings by \$30,000 and creates a \$30,000 liability, dividends payable, on the December 31, Year 1, balance sheet. The payment on January 15, Year 2, is a Year 2 financing outflow. The record date does not affect either amount.

```drawing
id: FIG-FAR-00988
# Declared in Year 1, and paid in Year 2
text: A timeline. Declared, December 20: Retained earnings: down $30,000. Record date, January 5: No effect. Paid, January 15: Financing outflow: $30,000.
timeline -6..30 pad=0
- year gray -6..11 Year 1
- year gray 11..30 Year 2
- 0 w=440 Declared, December 20 ;; Retained earnings: down $30,000
- 16 ^ w=440 Record date, January 5 ;; No effect
- 26 w=440 Paid, January 15 ;; Financing outflow: $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00011">

Polar Co. sells 70% of its products to one retailer, which always pays on time but can cancel its contract on 90 days' notice. Management believes it is reasonably possible that the retailer will cancel within a year, with a severe effect on Polar. How should Polar's financial statements inform readers of this dependence?

- Accrue a liability for the sales it would lose if the contract ended
  > Losing the customer is a future possibility, not a present obligation. No liability exists, and sales that might be lost are not accrued.
- [o] Describe the dependence in the notes to the financial statements
  > The notes are part of the financial statements, and information about a concentration like this one appears there rather than on the face of the statements.
- Reduce reported revenue to the amount earned from other customers
  > The sales to the retailer were earned and are revenue. The dependence changes what readers need to know, not the amounts recognized.
- Make no disclosure, because the retailer has always paid on time
  > The risk is that Polar could lose most of its business on short notice, whatever the retailer's payment record. Readers need to know that.

The notes are an integral part of the financial statements, and some information, such as heavy dependence on one customer, appears only there. Polar's revenue and receivables are correctly recognized, and the possible loss of the customer is not a present obligation, so nothing on the face of the statements changes. Polar describes the concentration in the notes so that readers can judge the risk to its future cash flows.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00012">

Bear Co.'s total stockholders' equity was \$900,000 at January 1, Year 2. During Year 2, Bear had the following:

| Item | Amount |
|---|---:|
| Net income, including a \$25,000 gain on the sale of equipment | \$240,000 |
| Unrealized loss on available-for-sale (AFS) debt securities, net of tax | 18,000 |
| Proceeds from issuing common stock | 60,000 |
| Cash dividends declared and paid | 50,000 |

What amount should Bear report as total stockholders' equity at December 31, Year 2?

- [o] \$1,132,000
  > Beginning equity plus net income, less the unrealized loss (other comprehensive income), plus the stock issued, less the dividends: \$900,000 + \$240,000 - \$18,000 + \$60,000 - \$50,000.
- \$1,150,000
  > This leaves out the unrealized loss. It is not part of net income, but as other comprehensive income it reduces accumulated other comprehensive income, and so total equity.
- \$1,157,000
  > This adds the \$25,000 gain on the equipment again: \$1,132,000 + \$25,000. The gain is already included in net income.
- \$1,168,000
  > This adds the unrealized loss as if it were a gain: \$900,000 + \$240,000 + \$18,000 + \$60,000 - \$50,000. A loss on AFS debt securities reduces other comprehensive income and therefore equity.

Equity changes through comprehensive income and through transactions with owners. Comprehensive income is net income plus OCI: \$240,000 - \$18,000 = \$222,000. The owner transactions add the \$60,000 stock issuance and subtract the \$50,000 of dividends. Ending equity is \$900,000 + \$222,000 + \$60,000 - \$50,000 = \$1,132,000.

```drawing
id: FIG-FAR-00989
# The gain is in net income already, so it adds nothing more
text: A running total: January 1, $900,000; net income, plus $240,000; unrealized loss, minus $18,000; stock issued, plus $60,000; dividends, minus $50,000; December 31, $1,132,000.
bridge h=360 min=800000 $
- (start) January 1 | 900000
- Net // income | +240000
- Unrealized // loss | -18000
- Stock // issued | +60000
- Dividends | -50000
- (total) December 31 | 1132000
small The columns start at $800,000.
[phone]
table | Amount
- January 1 | $900,000
- Net income | 240,000
- Unrealized loss | (18,000)
- Stock issued | 60,000
- Dividends | (50,000)
- (total) December 31 | $1,132,000
```

</MultipleChoice>
