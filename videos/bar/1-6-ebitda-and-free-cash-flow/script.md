---
number: 1.6
title: From net income // to EBITDA to free cash flow
subtitle: One year, three numbers, and a very small one at the end
bear: coins
question: MCQ-BAR-00029
---

## Which one did it make? (hook)

```screen
# All three are the same company, in the same year
[left 68]
columns h=470 $
- @a Adjusted EBITDA | 500,000
- @n gray Net income | 100,000
- @f green Free cash flow | 30,000
[right]
image working-capital-pipes 1:1 w=380
```

Sun Bear Co. rents electric bikes in a big city. How much did it make last year? That depends on who you ask. [a] The president says half a million dollars, adjusted. [n] The income statement says $100,000. [f] And if you ask how much cash was left to spend, it's $30,000. Nobody's lying. All three numbers come from the same books. But if you were thinking about lending Sun Bear some money, you'd want to know where the other $470,000 went. [title] In this video, we'll climb from net income up to EBITDA, and then back down to the cash, one step at a time.

## Climb up to EBITDA (up)

```screen
# EBITDA adds back exactly what its letters say
bridge h=440 $
- @b1 (start) Net income | 100,000
- @b2 Interest | +40,000
- @b3 Taxes | +30,000
- @b4 Depreciation | +200,000
- @b5 Amortization | +30,000
- @b6 (total) EBITDA | 400,000
text @why It takes out ==@why2 how the company is paid for, where it is taxed, and how old its assets are==
```

EBITDA stands for earnings before interest, taxes, depreciation, and amortization. So start with earnings. [b1] That's $100,000 of net income. All four of those costs were subtracted on the way down to it, so add them back. [b2] $40,000 of interest. [b3] $30,000 of taxes. [b4] $200,000 of depreciation on the bikes. [b5] And $30,000 of amortization, on the app. [b6] That's $400,000. Why would anybody want this? [why] Because it lets you compare two companies, [why2] even if one has more loans, or a higher tax rate, or newer bikes. It's a rough picture of what the business itself earns. That's useful. Just remember that it isn't GAAP, and it isn't cash.

## A few more steps (adjusted)

```screen
# Then management adds what it wants to
[left 56]
bridge h=470 $
- @c1 (start) EBITDA | 400,000
- @c2 Closing a shop | +50,000
- @c3 Paid in stock | +50,000
- @c4 (total) Adjusted | 500,000
[right]
note @q1 Closing a shop ;; Did it happen last year, too?
note @q2 Paid in stock ;; It happens every year
text @who The letters do not decide these. ==@who2 Management does.==
image npv-cash-ladder 1:1 w=290
```

The president's number is higher than that. So keep climbing. [c1] From $400,000, [c2] Sun Bear adds back $50,000 that it spent to close a shop. [c3] And $50,000 of pay that it gave its employees in stock. [c4] Now it's at half a million, and it's called adjusted EBITDA. [who] The letters gave us the first number. [who2] Management picked these. So look at each one, and ask if it's really unusual. [q1] Closing a shop might be. If Sun Bear closes one every year, it isn't. [q2] Paying people in stock isn't unusual at all. It happens every year, and those people would want cash if they didn't get the stock. The number may still be useful. But read the list before you use it.

## Which one is in the loan? (loan)

```screen
# The same debt, measured three ways
[left 70]
table $1,200,000 of debt | Divided by | Leverage
- (hl@which) @l1 Debt to EBITDA | $400,000 | @l1b 3.0x
- @l2 Debt to adjusted EBITDA | 500,000 | @l2b 2.4x
- @l3 Net debt to EBITDA | 400,000 | @l3b 2.5x
note @lim The bank's limit is 2.75x ;; And its loan agreement says EBITDA, with no other adjustments
[right]
image city-bond 1:1 w=360
```

Here's one place where the choice really matters. Banks often set a limit on a company's debt, compared to its EBITDA. Sun Bear owes $1.2 million. [l1] Divide it by EBITDA, [l1b] and that's 3 times. [l2] Divide it by adjusted EBITDA, [l2b] and it's only 2.4. [l3] Or take off the $200,000 of cash that it has in the bank first. That's called net debt, [l3b] and it gives you 2.5. [lim] The bank's limit is 2.75. So is Sun Bear in trouble, or not? You can't tell until you read the loan agreement. This one says EBITDA, with no other adjustments. [which] So it's 3 times, and Sun Bear is over the limit, no matter what the president's number says. On the exam, use the definition that you're given.

## Climb down to the cash (down)

```screen
# Now take out what EBITDA never mentioned
bridge h=440 $
- @d1 (start) Adjusted EBITDA | 500,000
- @d2 Closing the shop | -50,000
- @d3 Interest, taxes | -70,000
- @d4 Bills not collected | -80,000
- @d5 (total) Cash from operations | 300,000
- @d6 New bikes | -270,000
- @d7 (total) green Free cash flow | 30,000
```

In FAR, you went from net income to cash from operations. We're making the same trip, but we start higher up. [d1] Half a million. [d2] The money to close the shop was real, and it's gone. [d3] So are the interest and the taxes. The bank and the government want theirs in cash. The stock pay didn't use any cash, so it can stay. [d4] Now this one isn't on the income statement at all. Sun Bear rents bikes to companies, and they were billed $80,000 more than they've paid. That's in revenue, so it's in EBITDA, but it isn't in the bank. [d5] That leaves $300,000 of cash from operations, which is the GAAP number. Then there's one more. [d6] Sun Bear spent $270,000 on new bikes. Buying equipment is an investment, so it never shows up in EBITDA, and it isn't in cash from operations. [d7] Take it off, and you have $30,000. That's free cash flow: cash from operations, minus capital expenditures.

## Can it pay a dividend? (use)

```screen
# Is there enough for a $100,000 dividend?
[left 44]
image tagged-bikes 1:1 w=440
[right]
list
- (x@frx) @capx EBITDA of $400,000 says yes
- (v@frx+0.6) @frx Free cash flow of $30,000 says no
note @out Dividends and loan payments ;; They come out of free cash flow. Do not subtract them to get it.
```

So Sun Bear's owners would like a $100,000 dividend. Can it afford one? [capx] If you look at EBITDA, it's easy. [frx] If you look at free cash flow, this year didn't bring in enough. Sun Bear would have to borrow, or use up some of the cash it has in the bank. And which one is right? Well, think about the bikes. EBITDA adds back depreciation, as if the bikes would last forever. They don't. People leave them out in the rain. If Sun Bear stops buying new ones, in a few years it has nothing to rent. [out] One trap, though. Free cash flow is what's available to pay the lenders and the owners. So loan payments and dividends come out of it. When a question gives you those, don't subtract them to get free cash flow.

## Up, and back down (recap)

```screen
# What each number leaves out
recap
- @r1 EBITDA | @r1b The four costs in its name
- @r2 Adjusted EBITDA | @r2b And whatever management picks
- @r3 Cash from operations | @r3b What was not collected or paid in cash
- @r4 Free cash flow | @r4b New equipment, too
- @r5 For a loan | @r5b Use the agreement's definition
```

Here's the trip on one screen. [r1] EBITDA is net income, before [r1b] the four costs in its name. [r2] Adjusted EBITDA [r2b] also leaves out whatever management picks. [r3] Cash from operations [r3b] only counts what was really collected and paid. [r4] Free cash flow [r4b] takes off the new equipment, too. [r5] And for a loan, [r5b] use the definition in the agreement.

## One from the book (question)

Now try one from the book. A lender treats Bear's EBITDA as if it were the cash from Bear's operations. You're looking for the one thing that brings down operating cash flow, and doesn't bring down EBITDA. So give each choice two checks. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Check each choice twice
[left 54]
table tight | EBITDA | Operating cash
- (hl@ok) @c1 Receivables | @c1b Same | @c1c Down
- @c2 Equipment | @c2b Same | @c2c Same
- @c3 Ads | @c3b Down | @c3c Down
- @c4 Loan | @c4b Same | @c4c Same
[right]
answers
- @ok An increase in accounts receivable
- @x1 A cash purchase of factory... ;; Investing
- @x2 A cash payment for advertising ;; An expense, so both fall
- @x3 A repayment of bank loan... ;; Financing
```

Take them one at a time. [c1] If receivables go up, the sale is already in revenue, [c1b] so EBITDA doesn't notice. [c1c] But the cash hasn't come in, so operating cash flow is lower. [c2] Buying equipment isn't an expense, [c2b] so EBITDA is the same. [c2c] And it's an investing activity, so it isn't in operating cash flow, either. [c3] Advertising is an expense that's paid in cash, [c3b] [c3c] so both go down. [c4] And paying back a loan [c4b] isn't an expense, [c4c] and it's a financing activity. [ok] So it's the receivables. [x1] The equipment would bring down free cash flow, [x2] the ads bring down both, [x3] and the loan brings down neither one.

## Where to go next (outro)

So when somebody tells you a big number, ask what's been taken out of it, and then go and find the cash. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that builds all three of these numbers. [next] In the next video, we'll look at the rules for showing them to the public. The SEC once went after a company over a headline, and the problem wasn't the number. It was what they left out of it. [date] See you there.
