---
number: 1.3
title: How the financial // statements connect
subtitle: Five statements, one set of numbers
bear: painting
links: Financial Reporting Foundations: the chapter and its practice questions
---

## Coffee on the income statement (hook)

```screen
# Can you still find net income?
[left]
doc Sloth Security ;; Income statement, Year 2
- @is Revenues | :coffee:
- @is Expenses | :coffee:
- @is (total) Net income | :coffee:
[right]
doc Sloth Security ;; Statement of changes in equity
- @re Retained earnings, January 1 | $28,000
- @re Net income | :coffee:
- @re Dividends declared | (6,000)
- @re (total) Retained earnings, December 31 | $40,000
```

Sloth Security has just printed its financial statements. [is] Then somebody spilled coffee on the income statement, and you can't read a single number on it. Could you still find net income, [re] using what's left of this other page? You can, and it takes one line of arithmetic. [title] In this video, you'll see how the five statements connect, so that you can find a missing number, or catch a wrong one.

## Five statements, five questions (five)

```screen
# Each statement answers one question
svg h=460
<g data-at="is"><text x="0" y="36" font-weight="500">Income statement</text><line x1="0" y1="56" x2="480" y2="56" style="stroke:var(--text);stroke-width:3" />
<text class="ax" x="0" y="108">What did it earn?</text></g>
<g data-at="ci"><text x="600" y="36" font-weight="500">Comprehensive income</text><line x1="600" y1="56" x2="1080" y2="56" style="stroke:var(--text);stroke-width:3" />
<text class="ax" x="600" y="108">What bypassed net income?</text></g>
<g data-at="se"><text x="1200" y="36" font-weight="500">Changes in equity</text><line x1="1200" y1="56" x2="1680" y2="56" style="stroke:var(--text);stroke-width:3" />
<text class="ax" x="1200" y="108">How did equity change?</text></g>
<g data-at="cf"><text x="0" y="366" font-weight="500">Cash flows</text><line x1="0" y1="386" x2="480" y2="386" style="stroke:var(--text);stroke-width:3" />
<text class="ax" x="0" y="438">Where did cash come from?</text></g>
<g data-at="bs"><text x="1200" y="366" font-weight="500">Balance sheet</text><line x1="1200" y1="386" x2="1680" y2="386" style="stroke:var(--text);stroke-width:3" />
<text class="ax" x="1200" y="438">What does it own and owe?</text></g>
note @notes And the notes ;; They explain what the numbers can't.
```

Sloth installs alarms and watches over buildings at night. At the end of the year, it prepares five statements, and each one answers a different question. [is] The income statement: what did Sloth earn during the year? [ci] The statement of comprehensive income: did anything change its equity without going through net income? [se] The statement of changes in stockholders' equity: how did each part of equity change? [cf] The statement of cash flows: where did cash come from, and where did it go? [bs] And the balance sheet: what does Sloth own, and what does it owe? That one is different, because it's true on one day. The other four cover a whole year. [notes] The notes are part of the set too. All five are built from the same accounts, so the same numbers turn up on more than one page. There are three links to know.

## Link one: net income (income)

```screen
# Net income travels the farthest
svg h=560
<rect class="hl" data-at="a" data-fx="sweep" data-hide="1" x="-5" y="199.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="a" data-fx="sweep" data-hide="1" x="363.5" y="199.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="b" data-fx="sweep" data-hide="1" x="595" y="91.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="b" data-fx="sweep" data-hide="1" x="963.5" y="91.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="c" data-fx="sweep" data-hide="1" x="1195" y="91.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="c" data-fx="sweep" data-hide="1" x="1563.5" y="91.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="d" data-fx="sweep" data-hide="1" x="-5" y="421.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="d" data-fx="sweep" data-hide="1" x="363.5" y="421.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="e" data-fx="sweep" data-hide="1" x="1195" y="475.4" width="310.7" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="e" data-fx="sweep" data-hide="1" x="1554.6" y="475.4" width="130.5" height="14.8" style="fill:var(--marker)" />
<path data-at="b" data-fx="fade" data-hide="1" d="M492 200H540V92H588" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="c" data-fx="fade" data-hide="1" d="M1092 92H1188" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="d" data-fx="fade" data-hide="1" d="M430 225V385" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="e" data-fx="fade" data-hide="1" d="M1650 238V385" style="fill:none;stroke:var(--green);stroke-width:4" />
<g><text x="0" y="36" font-weight="500">Income statement</text><line x1="0" y1="56" x2="480" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="104">Revenues</text><text x="480" y="104" text-anchor="end">120,000</text>
<text x="0" y="158">Expenses</text><text x="480" y="158" text-anchor="end">(102,000)</text>
<text x="0" y="212">Net income</text><text x="480" y="212" text-anchor="end">18,000</text>
</g>
<g><text x="600" y="36" font-weight="500">Comprehensive income</text><line x1="600" y1="56" x2="1080" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="600" y="104">Net income</text><text x="1080" y="104" text-anchor="end">18,000</text>
<text x="600" y="158">OCI</text><text x="1080" y="158" text-anchor="end">1,000</text>
<text x="600" y="212">Total</text><text x="1080" y="212" text-anchor="end">19,000</text>
</g>
<g><text x="1200" y="36" font-weight="500">Changes in equity</text><line x1="1200" y1="56" x2="1680" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="104">Net income</text><text x="1680" y="104" text-anchor="end">18,000</text>
<text x="1200" y="158">OCI</text><text x="1680" y="158" text-anchor="end">1,000</text>
<text x="1200" y="212">Dividends</text><text x="1680" y="212" text-anchor="end">(6,000)</text>
</g>
<g><text x="0" y="366" font-weight="500">Cash flows</text><line x1="0" y1="386" x2="480" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="434">Net income</text><text x="480" y="434" text-anchor="end">18,000</text>
<text x="0" y="488">Change in cash</text><text x="480" y="488" text-anchor="end">5,000</text>
<text x="0" y="542">Ending cash</text><text x="480" y="542" text-anchor="end">25,000</text>
</g>
<g><text x="1200" y="366" font-weight="500">Balance sheet</text><line x1="1200" y1="386" x2="1680" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="434">Cash</text><text x="1680" y="434" text-anchor="end">25,000</text>
<text x="1200" y="488">Retained earnings</text><text x="1680" y="488" text-anchor="end">40,000</text>
<text x="1200" y="542">AOCI</text><text x="1680" y="542" text-anchor="end">3,000</text>
</g>
--- @roll
# Net income goes in, dividends come out
bridge h=420 $
- (start) January 1 | 28,000
- @ni Net income | +18,000
- @dv Dividends declared | -6,000
- @end2 (total) December 31 | 40,000
note @paid Declared, not paid ;; Retained earnings drops on the day that Sloth declares the dividend.
```

The first link is net income. [a] Sloth earned $18,000. That's the last line of the income statement, [b] and it's the first line of the statement of comprehensive income. [c] It goes into equity, [d] and it's where the statement of cash flows usually starts. [e] And it ends up inside one line of the balance sheet, retained earnings. [roll] Here's that last step up close. Retained earnings holds the income that a company has kept over the years. Sloth starts the year with $28,000. [ni] Net income adds $18,000. [dv] Dividends take out $6,000. That isn't an expense, so it never touches the income statement. [end2] And that leaves $40,000. [paid] One detail to watch: retained earnings goes down when the dividend is declared, even if Sloth hasn't paid it yet. The cash flow statement waits until it's paid.

## Link two: OCI (oci)

```screen
# OCI goes to its own line
svg h=560
<rect class="hl" data-at="f" data-fx="sweep" data-hide="1" x="595" y="145.4" width="72.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="f" data-fx="sweep" data-hide="1" x="984.6" y="145.4" width="100.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="g" data-fx="sweep" data-hide="1" x="1195" y="145.4" width="72.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="g" data-fx="sweep" data-hide="1" x="1584.6" y="145.4" width="100.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="h" data-fx="sweep" data-hide="1" x="1195" y="529.4" width="95.7" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="h" data-fx="sweep" data-hide="1" x="1577.8" y="529.4" width="107.2" height="14.8" style="fill:var(--marker)" />
<path data-at="g" data-fx="fade" data-hide="1" d="M1092 146H1188" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="h" data-fx="fade" data-hide="1" d="M1650 238V385" style="fill:none;stroke:var(--green);stroke-width:4" />
<g><text x="0" y="36" font-weight="500">Income statement</text><line x1="0" y1="56" x2="480" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="104">Revenues</text><text x="480" y="104" text-anchor="end">120,000</text>
<text x="0" y="158">Expenses</text><text x="480" y="158" text-anchor="end">(102,000)</text>
<text x="0" y="212">Net income</text><text x="480" y="212" text-anchor="end">18,000</text>
</g>
<g><text x="600" y="36" font-weight="500">Comprehensive income</text><line x1="600" y1="56" x2="1080" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="600" y="104">Net income</text><text x="1080" y="104" text-anchor="end">18,000</text>
<text x="600" y="158">OCI</text><text x="1080" y="158" text-anchor="end">1,000</text>
<text x="600" y="212">Total</text><text x="1080" y="212" text-anchor="end">19,000</text>
</g>
<g><text x="1200" y="36" font-weight="500">Changes in equity</text><line x1="1200" y1="56" x2="1680" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="104">Net income</text><text x="1680" y="104" text-anchor="end">18,000</text>
<text x="1200" y="158">OCI</text><text x="1680" y="158" text-anchor="end">1,000</text>
<text x="1200" y="212">Dividends</text><text x="1680" y="212" text-anchor="end">(6,000)</text>
</g>
<g><text x="0" y="366" font-weight="500">Cash flows</text><line x1="0" y1="386" x2="480" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="434">Net income</text><text x="480" y="434" text-anchor="end">18,000</text>
<text x="0" y="488">Change in cash</text><text x="480" y="488" text-anchor="end">5,000</text>
<text x="0" y="542">Ending cash</text><text x="480" y="542" text-anchor="end">25,000</text>
</g>
<g><text x="1200" y="366" font-weight="500">Balance sheet</text><line x1="1200" y1="386" x2="1680" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="434">Cash</text><text x="1680" y="434" text-anchor="end">25,000</text>
<text x="1200" y="488">Retained earnings</text><text x="1680" y="488" text-anchor="end">40,000</text>
<text x="1200" y="542">AOCI</text><text x="1680" y="542" text-anchor="end">3,000</text>
</g>
--- @cols
# Two kinds of income, two columns
table Changes in equity | Common stock | Retained earnings | AOCI | Total
- @o1 January 1 | $20,000 | $28,000 | $2,000 | $50,000
- @o2 Net income | | 18,000 | | 18,000
- @o3 (hl@o3+0.6) OCI | | | 1,000 | 1,000
- @o4 Dividends | | (6,000) | | (6,000)
- @o5 (double) December 31 | $20,000 | $40,000 | $3,000 | $63,000
```

The second link is other comprehensive income, or OCI. A few gains and losses bypass net income. For Sloth, it's a $1,000 gain on some bonds that it holds as available for sale. [f] It's added after net income, to get comprehensive income. [g] Then it goes into equity. [h] But look at where it lands. Not in retained earnings. It has a line of its own, accumulated other comprehensive income, or AOCI. [cols] The statement of changes in equity shows this best, because each part of equity gets its own column. [o1] Here's where Sloth started. [o2] Net income goes in the retained earnings column. [o3] OCI goes in the AOCI column. [o4] Dividends come out of retained earnings. [o5] And the last row is the equity section of the balance sheet, line for line.

## Link three: cash (cash)

```screen
# Cash has to land on the balance sheet
svg h=560
<rect class="hl" data-at="i" data-fx="sweep" data-hide="1" x="-5" y="529.4" width="214.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="i" data-fx="sweep" data-hide="1" x="357.3" y="529.4" width="127.8" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="j" data-fx="sweep" data-hide="1" x="1195" y="421.4" width="95.4" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="j" data-fx="sweep" data-hide="1" x="1557.3" y="421.4" width="127.8" height="14.8" style="fill:var(--marker)" />
<path data-at="j" data-fx="fade" data-hide="1" d="M492 530H840V422H1188" style="fill:none;stroke:var(--green);stroke-width:4" />
<g><text x="0" y="36" font-weight="500">Income statement</text><line x1="0" y1="56" x2="480" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="104">Revenues</text><text x="480" y="104" text-anchor="end">120,000</text>
<text x="0" y="158">Expenses</text><text x="480" y="158" text-anchor="end">(102,000)</text>
<text x="0" y="212">Net income</text><text x="480" y="212" text-anchor="end">18,000</text>
</g>
<g><text x="600" y="36" font-weight="500">Comprehensive income</text><line x1="600" y1="56" x2="1080" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="600" y="104">Net income</text><text x="1080" y="104" text-anchor="end">18,000</text>
<text x="600" y="158">OCI</text><text x="1080" y="158" text-anchor="end">1,000</text>
<text x="600" y="212">Total</text><text x="1080" y="212" text-anchor="end">19,000</text>
</g>
<g><text x="1200" y="36" font-weight="500">Changes in equity</text><line x1="1200" y1="56" x2="1680" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="104">Net income</text><text x="1680" y="104" text-anchor="end">18,000</text>
<text x="1200" y="158">OCI</text><text x="1680" y="158" text-anchor="end">1,000</text>
<text x="1200" y="212">Dividends</text><text x="1680" y="212" text-anchor="end">(6,000)</text>
</g>
<g><text x="0" y="366" font-weight="500">Cash flows</text><line x1="0" y1="386" x2="480" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="434">Net income</text><text x="480" y="434" text-anchor="end">18,000</text>
<text x="0" y="488">Change in cash</text><text x="480" y="488" text-anchor="end">5,000</text>
<text x="0" y="542">Ending cash</text><text x="480" y="542" text-anchor="end">25,000</text>
</g>
<g><text x="1200" y="366" font-weight="500">Balance sheet</text><line x1="1200" y1="386" x2="1680" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="434">Cash</text><text x="1680" y="434" text-anchor="end">25,000</text>
<text x="1200" y="488">Retained earnings</text><text x="1680" y="488" text-anchor="end">40,000</text>
<text x="1200" y="542">AOCI</text><text x="1680" y="542" text-anchor="end">3,000</text>
</g>
--- @why
# The cash flow statement explains one change
bridge h=520 $
- (start) January 1 | 20,000
- @op Operating | +23,000
- @inv Investing | -7,000
- @fin Financing | -11,000
- @e2 (total) December 31 | 25,000
small @start2 Operating starts with the $18,000 of net income, then adjusts it to cash.
```

The third link is cash. [i] The statement of cash flows ends with the cash that Sloth has at year-end, $25,000. [j] And the first line of the balance sheet has to say the same thing. [why] The whole statement is there to explain one change. Cash was $20,000 a year ago, and it's $25,000 now. What happened? [op] Sloth's operations brought in $23,000. [inv] It spent $7,000 on equipment. [fin] And it paid $11,000 to its lender and its owners. [e2] That's $25,000. [start2] The $23,000 starts with net income, and then turns it into cash. That takes a video of its own, and it's in the next unit.

## One transaction, three statements (one)

```screen
# One payment reaches them at different times
table left $24,000 up front | The day it's paid | Each month after
- @c1 Balance sheet | @c1 Cash up, liability up | @m1 Liability down
- @c2 Cash flows | @c2 $24,000 comes in | @m2 Nothing
- @c3 Income statement | @c3 Nothing | @m3 $4,000 of revenue
```

The statements share transactions too, but not always on the same day. Say that a customer pays Sloth $24,000 up front, for six months of service. [c1] On the balance sheet, cash goes up right away, and so does a liability, unearned revenue. [c2] The statement of cash flows shows all $24,000 right away. [c3] And the income statement shows nothing, because Sloth hasn't done anything yet. Then each month, it earns some. [m1] The liability goes down, [m2] no cash moves, [m3] and the income statement finally shows $4,000 of revenue. So for any transaction, ask two questions. What's the entry? And which statements change right now?

## Using the links (use)

```screen
# Work back from retained earnings
table Retained earnings, Year 2 |
- @k1 January 1 | $28,000
- @k2 Net income | @k5! **$18,000**
- @k3 Dividends declared | (6,000)
- @k4 (double) December 31 | $40,000
eq @k5! $40,000 + $6,000 - $28,000 = **$18,000**
--- @wrong
# This draft balances, and it's still wrong
table Equity in a draft | Draft | Correct
- @wrong Common stock | $20,000 | $20,000
- @d2 Retained earnings | 41,000 | @d2r! 40,000
- @d3 AOCI | 2,000 | @d3r! 3,000
- @wrong+0.4 (total) Total equity | $63,000 | $63,000
note @fix When a set will not tie ;; Roll forward retained earnings and AOCI first.
```

Now you can clean up the coffee. [k1] Retained earnings started at $28,000. [k2] Add net income, whatever it was. [k3] Take away the dividends, [k4] and you have to get $40,000. [k5] So net income had to be $18,000, and you never needed the income statement. The links catch mistakes, too. [wrong] Here's a draft of Sloth's equity. The total is right, so the balance sheet balances. But something's off. Can you see it? [pause 1.5] [d2] Retained earnings should be 28 plus 18, minus 6. [d2r] That's $40,000, not 41. [d3] And AOCI should be $2,000 plus the $1,000 of OCI. [d3r] That's $3,000. Somebody put the OCI in retained earnings. The mistake hides, because the total didn't change. [fix] So when a set of statements won't tie, roll those two accounts forward first, from the opening balance to the closing one. Most errors land there.

## The whole thing on one screen (recap)

```screen
# Three links hold the set together
svg h=560
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="-5" y="199.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="363.5" y="199.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="595" y="91.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="963.5" y="91.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="1195" y="91.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="1563.5" y="91.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="-5" y="421.4" width="201" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="363.5" y="421.4" width="121.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="1195" y="475.4" width="310.7" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l1" data-fx="sweep" data-hide="1" x="1554.6" y="475.4" width="130.5" height="14.8" style="fill:var(--marker)" />
<path data-at="l1" data-fx="fade" data-hide="1" d="M492 200H540V92H588" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="l1" data-fx="fade" data-hide="1" d="M1092 92H1188" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="l1" data-fx="fade" data-hide="1" d="M430 225V385" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="l1" data-fx="fade" data-hide="1" d="M1650 238V385" style="fill:none;stroke:var(--green);stroke-width:4" />
<rect class="hl" data-at="l2" data-fx="sweep" data-hide="1" x="595" y="145.4" width="72.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l2" data-fx="sweep" data-hide="1" x="984.6" y="145.4" width="100.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l2" data-fx="sweep" data-hide="1" x="1195" y="145.4" width="72.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l2" data-fx="sweep" data-hide="1" x="1584.6" y="145.4" width="100.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l2" data-fx="sweep" data-hide="1" x="1195" y="529.4" width="95.7" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l2" data-fx="sweep" data-hide="1" x="1577.8" y="529.4" width="107.2" height="14.8" style="fill:var(--marker)" />
<path data-at="l2" data-fx="fade" data-hide="1" d="M1092 146H1188" style="fill:none;stroke:var(--green);stroke-width:4" />
<path data-at="l2" data-fx="fade" data-hide="1" d="M1650 238V385" style="fill:none;stroke:var(--green);stroke-width:4" />
<rect class="hl" data-at="l3" data-fx="sweep" data-hide="1" x="-5" y="529.4" width="214.5" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l3" data-fx="sweep" data-hide="1" x="357.3" y="529.4" width="127.8" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l3" data-fx="sweep" data-hide="1" x="1195" y="421.4" width="95.4" height="14.8" style="fill:var(--marker)" />
<rect class="hl" data-at="l3" data-fx="sweep" data-hide="1" x="1557.3" y="421.4" width="127.8" height="14.8" style="fill:var(--marker)" />
<path data-at="l3" data-fx="fade" data-hide="1" d="M492 530H840V422H1188" style="fill:none;stroke:var(--green);stroke-width:4" />
<g><text x="0" y="36" font-weight="500">Income statement</text><line x1="0" y1="56" x2="480" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="104">Revenues</text><text x="480" y="104" text-anchor="end">120,000</text>
<text x="0" y="158">Expenses</text><text x="480" y="158" text-anchor="end">(102,000)</text>
<text x="0" y="212">Net income</text><text x="480" y="212" text-anchor="end">18,000</text>
</g>
<g><text x="600" y="36" font-weight="500">Comprehensive income</text><line x1="600" y1="56" x2="1080" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="600" y="104">Net income</text><text x="1080" y="104" text-anchor="end">18,000</text>
<text x="600" y="158">OCI</text><text x="1080" y="158" text-anchor="end">1,000</text>
<text x="600" y="212">Total</text><text x="1080" y="212" text-anchor="end">19,000</text>
</g>
<g><text x="1200" y="36" font-weight="500">Changes in equity</text><line x1="1200" y1="56" x2="1680" y2="56" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="104">Net income</text><text x="1680" y="104" text-anchor="end">18,000</text>
<text x="1200" y="158">OCI</text><text x="1680" y="158" text-anchor="end">1,000</text>
<text x="1200" y="212">Dividends</text><text x="1680" y="212" text-anchor="end">(6,000)</text>
</g>
<g><text x="0" y="366" font-weight="500">Cash flows</text><line x1="0" y1="386" x2="480" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="0" y="434">Net income</text><text x="480" y="434" text-anchor="end">18,000</text>
<text x="0" y="488">Change in cash</text><text x="480" y="488" text-anchor="end">5,000</text>
<text x="0" y="542">Ending cash</text><text x="480" y="542" text-anchor="end">25,000</text>
</g>
<g><text x="1200" y="366" font-weight="500">Balance sheet</text><line x1="1200" y1="386" x2="1680" y2="386" style="stroke:var(--text);stroke-width:3" />
<text x="1200" y="434">Cash</text><text x="1680" y="434" text-anchor="end">25,000</text>
<text x="1200" y="488">Retained earnings</text><text x="1680" y="488" text-anchor="end">40,000</text>
<text x="1200" y="542">AOCI</text><text x="1680" y="542" text-anchor="end">3,000</text>
</g>
```

Here's the whole set, with all three links. [l1] Net income goes from the income statement into comprehensive income, equity, and cash flows, and it ends up in retained earnings. [l2] OCI goes to AOCI, and never to retained earnings. [l3] And the cash at the bottom of the cash flow statement is the cash on the balance sheet.

## Your turn (question)

Now you try one from the book. You have Grizzly's retained earnings at the start and the end of the year. In between, three things happened. Decide which of them belong in retained earnings, and work back to net income. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly: $120,000
[left 52]
table
- @s1 Ending retained earnings | $375,000
- @s2 Beginning retained earnings | (300,000)
- @s3 (total) Increase | $75,000
- @s4 Add back the dividends | 45,000
- @s5 (quiet) Stock issued | Not here
- @s6 (quiet) OCI | Not here
- @s7 (double) Net income | $120,000
[right]
answers
- @w1 $30,000 ;; Subtracts the dividends
- @w2 $75,000 ;; Only the increase
- @w3 $112,000 ;; Takes out the OCI
- @ok $120,000
```

Start with the change. [s1] Retained earnings ended at $375,000, [s2] and it began at $300,000, [s3] so it went up by $75,000. [s4] But that's after the dividends came out, so add the $45,000 back. [s5] The new stock goes to common stock and paid-in capital, not here. [s6] And the OCI goes to AOCI, so it isn't here either. [s7] Net income was [ok] $120,000. [w1] $30,000 subtracts the dividends instead of adding them back. [w2] $75,000 stops at the increase. [w3] And $112,000 takes out the $8,000 of OCI, as if it had been in retained earnings all along.

## Where to go next (outro)

That's how the statements connect. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll step back and ask what makes any of this information useful in the first place. [date] See you there.
