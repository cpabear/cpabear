---
number: 2.1
title: The classified balance sheet: current or noncurrent?
subtitle: Where the line falls, and what moves across it
bear: scale
question: MCQ-FAR-00314
links: Balance Sheet: the chapter, practice questions, and a simulation
---

## Three items that look wrong (hook)

```screen
# Which of these are current?
table Panda Industries at December 31, Year 2 |
- @cash $50,000 of cash ;; In a bank account | @casha! **Noncurrent**
- @cust $80,000 owed by customers ;; Some of it due in almost two years | @custa! **Current**
- @loan $120,000 bank loan ;; Due in Year 7 | @loana! **Current**
```

Panda Industries makes furniture, and it's putting together its year-end balance sheet. Which of these three are current? [cash] There's $50,000 of cash in the bank. [casha] That one isn't. [cust] Customers owe Panda $80,000, and some of it won't come in for almost two years. [custa] All of it is current. [loan] And there's a bank loan that isn't due until Year 7. [loana] That's current, too. [title] In this video, you'll learn where the line between current and noncurrent falls, and what moves things across it.

## The line (line)

```screen
# Can it pay what is coming due?
table | Assets | Liabilities
- @two Current | @ca Turned into cash, sold, // or used up soon ;; Cash, receivables, inventory | @cl Settled soon ;; Accounts payable, wages
- @two Noncurrent | @nc Everything else ;; Land, buildings, patents | @nc Everything else ;; Bonds, long-term notes
small @banks Banks often leave out the split. Theirs is an unclassified balance sheet.
--- @soon
# The line is one year, or one operating cycle
text @cycle **Operating cycle:** cash to inventory to receivables to cash
stack max=5 Panda: its cycle is shorter than a year
- @panda green 1 Current ;; 1 year
- gray 4 Noncurrent
stack max=5 A winery: its cycle is four years
- @wine green 4 Current ;; 4 years
- gray 1 Noncurrent
```

A balance sheet is a snapshot of one day, but its readers are thinking about the year ahead. Will enough cash come in to cover what has to go out? So a classified balance sheet sorts assets and liabilities [two] into two groups. [ca] Current assets are the ones the company expects to turn into cash, sell, or use up soon. [cl] Current liabilities are the ones it has to settle soon. [nc] Everything else is noncurrent. [banks] Banks often leave out the split, and just list everything in order of liquidity. That's an unclassified balance sheet. [soon] Now, "soon" has an exact meaning: one year from the balance sheet date, or the operating cycle, whichever is longer. [cycle] The operating cycle is the time it takes to turn cash into inventory, inventory into receivables, and receivables back into cash. [panda] Panda's cycle is shorter than a year, so its line is December 31, Year 3. [wine] But picture a winery that ages its wine, with a cycle of four years. Its line is four years out. So wine that it won't sell for three more years is still a current asset.

## Assets (assets)

```screen
# Four assets that are easy to misplace
table Panda's assets | Current | Noncurrent
- @s1 Cash in a sinking fund ;; For bonds due in Year 9 | | @s1n! $50,000
- @s2 Installment receivables ;; @s2a $35,000 is due after Year 3 | @s2c! $80,000 |
- @s3 Loan to an officer ;; Due in Year 5 | | @s3n! $40,000
- @s4 Deferred tax asset | | @s4n! $20,000
--- @ins
# A prepayment can be some of each
cap @ins $36,000 for three years of insurance
blocks 36 pace=0.06 ;; January, Year 3 | December, Year 5
- @y1 green 12
eq @y1 **$12,000** current | @rest [q:**$24,000** noncurrent]
note @why Prepaid insurance never turns into cash ;; It is current because it saves cash that Panda would have spent.
```

Start with the assets. Inventory is easy, and so is cash in checking. They're current. These four are the ones to watch. [s1] First, that $50,000 of cash. It's in a sinking fund, set aside to pay off bonds in Year 9. Panda can't use it for next year's bills, so [s1n] it's a noncurrent investment, even though it's cash. [s2] Second, the installment receivables. Panda lets customers pay over 24 months, so [s2a] $35,000 comes in after Year 3. But those are its normal terms, and receivables on a company's normal trade terms [s2c] are current in full. [s3] Third, a loan to one of Panda's officers. That isn't ordinary business, so only the part due within 12 months would be current. [s3n] It's due in Year 5, so none of it is. [s4] And fourth, a deferred tax asset. [s4n] That's always noncurrent, and so is a deferred tax liability. There's no date to check. [ins] One more, and this one gets split. On December 31, Panda pays $36,000 for three years of insurance, starting the next day. [y1] Year 3 is inside the line, so $12,000 is current. [rest] The other two years are outside it, so $24,000 isn't. [why] Prepaid insurance will never turn into cash. But Panda has already paid for next year, so that's cash it won't have to spend.

## Liabilities (liabs)

```screen
# What does Panda have to settle in Year 3?
cards
- @ap :receipt-text: Accounts payable ;; $45,000
- @dep :sofa: Customer deposits ;; $15,000 for furniture not yet delivered
- @div :coins: Cash dividend ;; $5,000, declared but not yet paid
--- @term
# Only the next installment is current
stack max=90 A $90,000 loan, paid back in three installments
- @first green 30 $30,000 ;; June 30, Year 3
- @others gray 30 $30,000 ;; June 30, Year 4
- @others gray 30 $30,000 ;; June 30, Year 5
table On the balance sheet |
- @first+1 Current portion of long-term debt | $30,000
- @others+1 Long-term debt, net of current portion | $60,000
```

Now the liabilities. Here, you ask what Panda has to settle within the year. [ap] Accounts payable, of course. [dep] Customer deposits. People have paid for furniture that Panda will deliver in the spring. That's unearned revenue, and it's a liability until then. [div] And a cash dividend, declared in December and paid in January. Panda owes it from the day it's declared. [term] Then there's long-term debt. Panda has a $90,000 loan that it's paying back in three installments. [first] The first one, $30,000, is due on June 30, Year 3. That's inside the line, so it's current. [others] The other $60,000 is noncurrent. On the exam, expect two wrong answers here: the whole loan, and none of it.

## Refinancing (refi)

```screen
# A note due in February can be noncurrent
timeline 0..69
- 0 December 31 ;; Year-end
- @note 46 ^ February 15 ;; $100,000 note is due
- @new 32 w=560 February 1 ;; Five-year notes: $75,000
- @issue 69 March 10 ;; Statements issued
stack @split max=100 The $100,000 note at December 31
- @split green 75 $75,000 ;; Noncurrent
- gray 25 $25,000 ;; Current
small @agree A signed financing agreement can work too
--- @ask
# Ask what will pay the debt
table Debt due within a year | Paid with | Classified as
- @p1 $75,000 of the note | New long-term notes | **Noncurrent**
- @p2 $25,000 of the note | Cash | **Current**
- @p3 The whole note, if Panda pays first // and borrows later | Cash | **Current**
- @p4 Bonds with a sinking fund | A noncurrent asset | **Noncurrent**
```

So far, the dates have decided everything. With debt, two things can overrule them. The first is refinancing. [note] Panda owes $100,000 on a note that's due February 15, about six weeks after year-end. [new] But on February 1, it issues $75,000 of five-year notes to refinance it, and it pays the other $25,000 with its own cash. [issue] All of this happens before the financial statements are issued on March 10. So Panda has shown that it intends to refinance on a long-term basis, and that it can. [agree] A signed financing agreement can show that too, if the lender can't easily walk away from it. [split] $75,000 of the note is noncurrent. The $25,000 that wasn't refinanced stays current. [ask] The idea behind this is simple. Ask what will pay the debt. [p1] New long-term notes pay the $75,000, so that part won't use up current assets. [p2] Cash pays the rest. [p3] And the order matters. If Panda pays the whole note with cash, and only then borrows to build its cash back up, all $100,000 is current. [p4] It works the same way for bonds that a sinking fund will pay. Even if they're due next year, they stay noncurrent, because the fund isn't a current asset.

## Broken covenants (covenant)

```screen
# A broken covenant makes the whole loan current
[left 58]
doc Bank loan agreement ;; $120,000, due in Year 7
- @limit Debt-to-equity limit | 2.0
- @cur (hl@cur+1.5) Panda at December 31 | 2.3
- @call If broken | Bank can demand it all
[right]
big @all All $120,000 is current
text @all+1.5 [q:Two ways out: a waiver, // or a grace period]
--- @waive
# Only a long waiver keeps it noncurrent
timeline 0..18
- 0 December 31, Year 2 ;; Balance sheet date
- 12 December 31, Year 3 ;; One year later
- @short span gray 0..9 October 1: too short
- @long span row=2 green 0..15 April 1, Year 4: long enough
list
- @grace A grace period works too, if a cure is probable
- @right The lender's rights decide it, not the borrower's plans
- @demand So a note payable on demand is current
```

The second is a broken covenant. Here's the bank loan from the start of this video: $120,000, due in Year 7. [limit] The agreement has a covenant, which is a condition that Panda has to keep. This one is a maximum debt-to-equity ratio. [cur] On December 31, Panda is over it, [call] and that gives the bank the right to demand all of its money. [all] So the whole loan is current, unless one of two things saves it. [waive] The first is a waiver, signed before the statements are issued. The bank gives up that right for more than one year from the balance sheet date. [short] Panda's bank signed a waiver until October 1. That's only nine months, so the loan is current. [long] A waiver until April 1 of Year 4 would have worked. [grace] The second is a grace period in the agreement, if Panda will probably fix the problem in time. [right] So look at what the lender has the right to do, not at what the borrower expects. [demand] A note that's payable on demand is current for the same reason, even if the bank has never asked for the money.

## Why it matters (matters)

```screen
# Everything on Panda's current side
[left 48]
table tight Current assets |
- @ca Cash | $48,000
- Installment receivables | 80,000
- Inventory | 100,000
- Prepaid insurance | 12,000
- (double) Total | $240,000
[right]
table tight Current liabilities |
- @cl Accounts payable | $45,000
- Customer deposits | 15,000
- Dividends payable | 5,000
- Loan installment | 30,000
- Rest of the note | 25,000
- @hl ==@hl Bank loan== | 120,000
- (double) Total | $240,000
--- @bars
# One loan takes working capital to zero
stack max=240 Current assets
- @bars gray 240 $240,000
stack max=240 Current liabilities
- @base gray 120 $120,000 ;; Before the bank loan
- @add green 120 $120,000 ;; The bank loan
[left 60]
eq @wcb Working capital: ~~@wc $120,000~~ | @wc **$0**
[right]
eq @rb Current ratio: ~~@ratio 2.0~~ | @ratio **1.0**
```

Here's everything that landed on the current side. [ca] Current assets come to $240,000. [cl] Current liabilities come to $240,000 as well, [hl] and half of that is the bank loan. [bars] Look at what that one loan does. [base] Without it, current liabilities would be $120,000. That would leave [wcb] $120,000 of working capital. And with twice as many current assets as current liabilities, [rb] the current ratio would be 2. [add] Put the loan in, [wc] and working capital is zero, [ratio] and the ratio is 1. Panda didn't borrow another dollar. One liability just changed places. That's why lenders care so much about this line, and why the exam does, too.

## The whole thing on one screen (recap)

```screen
# Which side of the line?
recap
- @r1 The line | @r1 One year, or one cycle if longer
- @r2 Customer receivables | @r2 Current in full on normal trade terms
- @r3 Cash for long-term debt | @r3 Noncurrent
- @r4 Long-term debt | @r4 Next year's installments are current
- @r5 Refinanced in time | @r5 Noncurrent, up to that amount
- @r6 Callable by the lender | @r6 Current, all of it
```

Here's the whole thing on one screen. [r1] The line is one year from the balance sheet date, or the operating cycle if that's longer. [r2] Receivables from customers on normal terms are current in full. [r3] Cash set aside for long-term debt is noncurrent. [r4] For long-term debt, the next year's installments are current. [r5] Debt that's refinanced before the statements are issued is noncurrent, up to the amount refinanced. [r6] And debt that the lender can call is current, all of it.

## Your turn (question)

Now you try one. This question is from the book. Polar Co. sells three-year subscriptions, and customers pay for all three years up front. Take out what Polar has already earned, and then find the line. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar: $240,000 on each side of the line
[left 58]
eq @s1 2,000 × $360 | @s2 = $720,000
stack max=720 Three years of issues
- @y1 gray 240 $240,000 ;; Year 1
- @y2 green 240 $240,000 ;; Year 2
- @y3 gray 240 $240,000 ;; Year 3
table December 31, Year 1 |
- @t1 Earned in Year 1 | $240,000
- @t2 Current liability | 240,000
- @t3 Noncurrent liability | 240,000
[right]
answers
- @w1 $0; $0 ;; Treats it all as earned
- @w2 $0; $480,000 ;; All noncurrent
- @ok $240,000; $240,000
- @w3 $480,000; $0 ;; All current
```

Start with the cash. [s1] 2,000 subscriptions at $360 each [s2] is $720,000, and that pays for three years of issues. So each year is worth $240,000. [y1] Polar delivered Year 1's issues, [t1] so that part is revenue now, and it's gone from the balance sheet. The other two years are unearned revenue. Polar still owes them, so where does the line fall? The operating cycle is shorter than a year, so it's December 31, Year 2. [y2] Year 2's issues are inside the line, [t2] so $240,000 is current. [y3] Year 3's are outside it, [t3] so $240,000 is noncurrent. [ok] That's $240,000 and $240,000. Now the wrong answers. [w1] Zero and zero counts all the cash as revenue on day one. [w2] The next one makes everything noncurrent, because the subscriptions run for three years. But a year of those issues is coming right up. [w3] And the last one makes everything current, even the issues that are two years away.

## Where to go next (outro)

That's the line between current and noncurrent. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with five debts to classify. [next] In the next video, we'll move to the income statement, and build it two ways from the same trial balance. [date] See you there.
