---
number: 8.7
title: Debt covenants
subtitle: How to default without missing a payment
bear: checklist
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## Never late, and still in default (hook)

```screen
# Bear pays on time, and still defaults
table Bear's bank loan | December 31, Year 1
- @bal Balance | $1,200,000
- @due Due | Year 6
- @late Payments missed | None
- (total) @call The bank can demand | @all $1,200,000
big @q What did Bear do wrong?
```

Bear Co. has a bank loan. [bal] It owes $1,200,000, [due] and the loan isn't due until Year 6. [late] Bear has never been late, not even once. [call] And still, on December 31, its bank has the right to demand [all] every dollar. [q] So what did Bear do wrong? It broke a promise, and that promise had nothing to do with a payment. [title] In this video, you'll check Bear's promises the way the exam asks you to, one ratio at a time, and you'll see what one broken promise does to a balance sheet.

## What the bank asks for (promises)

```screen
# A covenant is a promise inside the loan
buckets
- @can Limits ;; What Bear may do
  - @can2 No dividends above a set amount
- @must Ratios ;; What Bear must keep up
  - @must2 A minimum current ratio
  - @must3 A maximum debt-to-equity ratio
note @tech Technical default ;; Breaking a covenant, even with every payment made on time
```

When a bank lends money for years, it can't just wait and hope. So it writes conditions into the loan, to protect itself. Those are called covenants. [can] Some of them limit what Bear can do. [can2] It might not be allowed to pay dividends above a certain amount. [must] Others are ratios that Bear has to keep up, [must2] such as a minimum current ratio, [must3] or a maximum debt-to-equity ratio. [tech] If Bear breaks any of them, that's called a technical default. It counts, even if every payment was made on time.

## The certificate (certificate)

```screen
# Three promises to check
[left 54]
doc Loan agreement ;; Tested every December 31
- @c1 Current ratio | 1.5 or more
- @c2 Debt-to-equity | 2.0 or less
- @c3 Times interest earned | 3.0 or more
[right]
table Bear Co., Year 1 | Amount
- @n1 Current assets | $900,000
- @n1 Current liabilities | 500,000
- @n2 Total liabilities | 1,800,000
- @n2 Total equity | 1,000,000
- @n3 EBIT | 300,000
- @n3 Interest expense | 120,000
--- @work
# Two passes, and one fail
table Covenant | Calculation | Bear | Limit | Pass?
- @w1 Current ratio | $900,000 ÷ $500,000 | @w1n 1.8 | 1.5 or more | @p1 Yes
- @w2 Debt-to-equity | $1,800,000 ÷ $1,000,000 | @w2n 1.8 | 2.0 or less | @p2 Yes
- @w3 Times interest earned | $300,000 ÷ $120,000 | @w3n 2.5 | 3.0 or more | @p3 **No**
```

Every year, Bear has to show its bank that it kept its promises. This agreement has three. [c1] A current ratio of at least 1.5. [c2] Debt-to-equity of no more than 2. [c3] And times interest earned of at least 3. That one asks how many times over Bear's earnings could pay its interest. On the right are the numbers that you need: [n1] two for the current ratio, [n2] two for debt-to-equity, [n3] and two for interest. {EBIT|E B I T} is earnings before interest and taxes. [work] Now check them, one line at a time. [w1] Current assets, divided by current liabilities, [w1n] is 1.8. It has to be at least 1.5, [p1] so Bear passes. [w2] Total liabilities, divided by equity, [w2n] is also 1.8. This limit is a maximum, so lower is better, [p2] and Bear passes again. [w3] Then $300,000 of earnings, divided by $120,000 of interest, [w3n] is 2.5. It has to be at least 3. [p3] Bear fails. Two out of three isn't good enough. One broken covenant is all it takes.

## Where did EBIT come from? (ebit)

```screen
# Before interest means that you add it back
bridge h=520 $
- @b1 (start) Net income | 135
- @b2 Income tax | +45
- @b3 Interest | +120
- @b4 (total) EBIT | 300
small @b1 In thousands of dollars
```

Look at that $300,000 again, because a question may not hand it to you. It may give you net income instead. [b1] Bear's net income is $135,000. That's after interest, and after taxes. You want earnings before both of them, so add them back. [b2] $45,000 of income tax. [b3] $120,000 of interest. [b4] And you're at $300,000. If you add back only one of them, or neither one, you get a lower ratio, and you might fail a company that passed.

## Read the definitions (definitions)

```screen
# The agreement decides what counts
table Current ratio | The usual way | This agreement
- @d1 Current assets | $900,000 | $900,000
- @d2 Owed to Bear by its officers | | (180,000)
- @d3 Counted | $900,000 | $720,000
- @d4 Current liabilities | $500,000 | $500,000
- (total) @d5 Ratio, at least 1.5 | 1.8 | @d6 **1.44**
--- @debt
# Debt can mean what the balance sheet shows
stack @debt max=100000 Bonds with a face value of $100,000
- @net gray 94000 $94,000 ;; Counts as debt, if the agreement uses the balance sheet
- @off (hatch) 6000
text @off The other $6,000 is unamortized discount and issue costs
```

Here's a trap to watch for. The agreement can define its own terms, and its definition beats the one in your textbook. [d1] Take the current ratio. Bear's current assets are $900,000. [d2] But say that $180,000 of that is money that Bear's own officers owe it, and the agreement tells you to leave it out. [d3] Now only $720,000 counts. [d4] Divide by the same $500,000, [d5] [d6] and the ratio is 1.44. That's a fail, where you had a pass a minute ago. [debt] It works the same way for debt. Say that Bear has some bonds, too, with a face value of $100,000. If the agreement says debt is total liabilities on the balance sheet, then use what the balance sheet shows. [net] Bonds are on there at $94,000, [off] after their discount and issue costs. So read the definitions first, and then calculate.

## What one fail does (current)

```screen
# The whole loan turns current
stack @before max=1800 Bear's liabilities, before
- @before green 500 $500,000 ;; Current
- @before gray 1300 $1,300,000 ;; Noncurrent
stack @after max=1800 Bear's liabilities, after
- @after green 1700 $1,700,000 ;; Current
- @after gray 100
eq @r1 Current ratio: $900,000 ÷ $1,700,000 | @r2 **= 0.53**
```

Back to our certificate, and the covenant that Bear broke. In this agreement, that gives the bank the right to demand its money. So the loan can't stay where it is. [before] Before, Bear had $500,000 of current liabilities, and $1,300,000 that was noncurrent. The loan was in that second part. [after] Now all $1,200,000 of it is current. Not only next year's payment, but the entire loan. Bear owes the same total. It's just due a lot sooner, if the bank asks. [r1] And look at the current ratio. $900,000, divided by $1,700,000, [r2] is 0.53. A minute ago, it was 1.8. That's why this matters so much to anyone who reads Bear's balance sheet.

## Two ways to stay noncurrent (waiver)

```screen
# The waiver has to last more than a year
timeline 0..18 w=330
- 0 December 31, Year 1 ;; Balance sheet date
- @issue 2.5 ^ March 15 ;; Statements issued
- 12 December 31, Year 2 ;; One year later
- @short span gray row=1 0..11 Until December 1: too short
- @long span green row=2 0..15 Until April 1, Year 3: long enough
list
- @sign Signed **before** the statements are issued
- @grace Or a grace period, if a cure within it is **probable**
```

There are two ways to keep the loan noncurrent. The first is a waiver, where the bank agrees not to demand its money. But it has to pass two tests. [issue] First, the date it's signed. Bear issues its statements on March 15, [sign] so it needs the waiver before then. A waiver signed in April is too late. Second, how long it lasts. It has to cover more than one year from the balance sheet date. [short] A waiver until December 1 of Year 2 is only eleven months, so the loan is still current. [long] A waiver until April 1 of Year 3 is fifteen months, and that works. [grace] The second way is a grace period in the agreement, which gives Bear time to fix the problem. That works only if it's probable that Bear will fix it in time. Hoping isn't enough.

## The whole thing on one screen (recap)

```screen
# Read, calculate, compare, classify
recap
- @r1 Read | @r1b The agreement's definitions
- @r2 Calculate | @r2b Each ratio, with those definitions
- @r3 Compare | @r3b Minimum or maximum?
- @r4 If the bank can call the loan | @r4b All of it is current
- @r5 Unless | @r5b A long waiver, or a likely cure
```

Here it is on one screen. [r1] Read [r1b] the agreement's definitions first. [r2] Calculate [r2b] each ratio their way. [r3] Compare it with the limit, [r3b] and check whether that's a minimum or a maximum. [r4] If one fails, and the bank can demand its money, [r4b] the whole loan is current. [r5] Unless Bear has [r5b] a waiver that's signed in time and lasts more than a year, or a grace period in which it'll probably fix the problem.

## Your turn (question)

Now you try one from the book. Kodiak's agreement asks for times interest earned of at least 3, and it tells you how to define it. The question gives you more numbers than you need, so choose carefully. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Kodiak passes, at 4.00
[left 54]
table Earnings before interest and taxes | Year 1
- @n Net income | $180,000
- @t Income tax expense | 60,000
- @i Interest expense | 80,000
- (total) @e EBIT | $320,000
- @i2 ÷ Interest expense | $80,000
- (total) @ok Times interest earned | 4.00
[right]
answers
- @x1 2.25 ;; Uses net income
- @x2 3.00 ;; Leaves out the interest
- @x3 3.25 ;; Leaves out the tax
- @ok 4.00
```

The agreement says earnings before interest and taxes, and the question gives you net income. So build it. [n] Net income is $180,000. [t] Add back the income tax, $60,000. [i] Add back the interest, $80,000. [e] That's $320,000. [i2] Divide by the interest, [ok] and you get 4. The minimum is 3, so Kodiak passes. Now the wrong answers. [x1] 2.25 uses net income as it is, and Kodiak would look like it failed. [x2] 3 adds back the tax, but not the interest. [x3] And 3.25 adds back the interest, but not the tax. The dividends and the current ratio are only there to distract you. This covenant doesn't use them.

## Where to go next (outro)

That's debt covenants, and that's the end of the unit on long-term debt. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a whole credit agreement to check. [next] In the next video, we'll move from lenders to owners, and issue some stock. [date] See you there.
