---
number: 3.1
title: What counts as cash
subtitle: One list, and what has to come off it
bear: piggy
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## Two Treasury bills (hook)

```screen
[left 56]
doc Cash at December 31 ;; Bear Co., first draft
- @list Checking, First Bank | $52,500
- Petty cash | 500
- Money market fund | 10,000
- (hl@two) Treasury bill A, paid January 31 | 10,000
- (hl@two) Treasury bill B, paid January 31 | 14,000
- Savings, restricted by a loan | 15,000
- Customer's check, dated January 15 | 3,000
- Checking, Second Bank, overdrawn | (5,000)
- @total (total) Total | $100,000
[right]
big @q Which bill belongs on the list?
list
- @in One of them does
- @out The other does not
```

Here's Bear Co.'s [list] list of cash at the end of the year. [total] It adds up to $100,000. But that isn't the right number, because some of these things aren't cash. [q] Start with the two Treasury bills. [two] The government will pay both of them on the same day, January 31. [in] One of them belongs on this list. [out] The other one doesn't. [title] In this video, you'll learn the test that tells them apart, and we'll go down the rest of the list until the total is right.

## What cash is (cash)

```screen
# Two groups share one line
buckets
- @cash Cash ;; Bear can spend it today
  - @coins Currency and coins
  - @bank Bank balances it can withdraw
- @equiv Cash equivalents ;; Almost as good as cash
  - @known Easy to turn into a known amount
  - @near Paid so soon that rates hardly matter
note @line On the balance sheet ;; The two are added together: cash and cash equivalents.
```

[cash] Cash is what a company can spend today. [coins] That means currency and coins, [bank] and money in the bank that it can take out at any time, with no strings attached. So Bear's main checking account is cash. [equiv] Then there's a second group, called cash equivalents. These are investments, but they're almost as good as cash. [known] They're easy to turn into an amount you already know. [near] And they'll be paid so soon that a change in interest rates hardly matters. A money market fund usually counts. A Treasury bill counts if it passes one test. [line] The balance sheet adds the two groups together, on one line.

## The three-month test (test)

```screen
# The clock starts when Bear buys it
timeline 0..6
- @b 0 August 1 ;; Buys bill B
- @a 4 December 1 ;; Buys bill A
- @year 5 ^ December 31 ;; One month left on both
- @paid 6 January 31 ;; Both are paid
- @long span row=2 gray 0..6 Bill B: 6 months, so a short-term investment
- @short span row=1 green 4..6 Bill A: 2 months
text @rule A cash equivalent has an **original maturity of three months or less**, counted from the day the company buys it.
--- @wrong
# Two clocks that do not count
table | The wrong clock | From purchase to maturity
- @cp Commercial paper | < @cp ~~@cp2 Issued for nine months~~ | < @cp2 **Two months** ;; Cash equivalent
- @cd Certificate of deposit | < @cd ~~@cd2 One month left~~ | < @cd2 **Six months** ;; Short-term investment
```

The test is three months. [a] Bear bought bill A on December 1, [paid] and it's paid on January 31. [short] That's two months, so it's a cash equivalent. [b] Bill B was bought much earlier, on August 1. [long] That's six months, which is too long, so bill B is a short-term investment. [year] Now look at December 31. Each bill has just one month left, and it doesn't matter. [rule] The rule counts from the day that Bear buys it, and the clock never starts over. Bill B won't become a cash equivalent just by getting closer to January. [wrong] The exam has two ways to make you watch the wrong clock. [cp] One is to tell you when something was issued. Say Bear buys some commercial paper that was issued for nine months, but it buys it with two months to go. [cp2] That's a cash equivalent. The other seven months were somebody else's. [cd] The second is to tell you how much time is left at year-end. A certificate of deposit might have one month left. [cd2] But if Bear bought it for six months, it's a short-term investment.

## Checks, stamps, and the petty cash box (paper)

```screen
# If Bear cannot spend it yet, it is not cash
cards
- @check :calendar-clock: Post-dated check ;; A receivable
- @nsf :undo-2: Returned check ;; A receivable
- @stamps :mail: Postage stamps ;; A prepaid expense
--- @box
# Only the currency in the box is cash
stack max=500 Bear's $500 petty cash fund, before it is refilled
- @currency green 120 $120 ;; Currency
- @receipts gray 340 $340 ;; Receipts for money already spent
- @short (hatch) 40 $40
list
- @refill A check for **$380** brings the currency back to $500
- @expense The missing $40 is charged to **cash over and short**
```

Next, the other things in the drawer. [check] There's a customer's check for $3,000, but it's dated January 15. Until then, the customer still owes Bear the money, so it's a receivable. [nsf] A check that the bank sends back for insufficient funds is a receivable, too. [stamps] And if there are postage stamps in the drawer, they're a prepaid expense. They'll mail a letter, but they won't pay a supplier. [box] Petty cash does count, but be careful with it. Bear keeps $500 in a box for small bills. By late December, [currency] there's only $120 of currency in there. [receipts] There are receipts for $340, but that money is gone. [short] And $40 is simply missing. Only the currency is cash. [refill] So at year-end, Bear writes a check for $380, and the box really does hold $500. [expense] That's also when it records the expenses from the receipts, and charges the $40 to an account called cash over and short.

## Money with strings attached (strings)

```screen
# Two banks, and three different answers
buckets
- @first :landmark: First Bank
  - Checking, $52,500 ;; Cash
  - @loan Savings held for the loan, $15,000 ;; @loan2 Restricted cash
- @second :landmark: Second Bank
  - @over Checking, overdrawn by $5,000 ;; @over2 A current liability
note @same When an overdraft can be netted ;; Only against another account at the same bank
```

[first] Now the bank accounts. Checking at First Bank is cash, so that one's easy. [loan] But Bear also has $15,000 in a savings account there. Its loan agreement says that the money has to stay put, so Bear can't use it. [loan2] That's restricted cash. If it's material, it goes on a line of its own, current or noncurrent, depending on what it's for and when it'll be used. [second] Then there's Second Bank. [over] Bear's account there is overdrawn by $5,000, and the list subtracts that from the money at First Bank. But Second Bank doesn't care what Bear keeps somewhere else. [over2] Bear owes it $5,000, and that's a current liability. [same] An overdraft can be netted only against another account at the same bank.

## The right total (total)

```screen
# From $100,000 to $73,000
bridge h=430 max=100 min=40 $
- @draft (start) First draft | 100
- @m1 Bill B | -14
- @m2 Restricted savings | -15
- @m3 Customer's check | -3
- @m5 Overdraft | +5
- @right (total) Cash and equivalents | 73
small @draft In thousands of dollars. The bars start at $40.
--- @flows
# The cash flow statement puts one thing back
stack max=90 Balance sheet: cash and cash equivalents
- @flows gray 73 $73,000
stack @scf max=90 Statement of cash flows: cash at the end of the year
- @scf gray 73 $73,000
- @back green 15 $15,000 ;; Restricted
eq @sum $73,000 + $15,000 | **= $88,000**
```

Now fix the list. [draft] Start with $100,000. [m1] Take out bill B, [m2] the restricted savings, [m3] and the customer's check. [m5] And then something goes up. The draft subtracted the overdraft, so add that $5,000 back. [right] Cash and cash equivalents are $73,000. [flows] That's what the balance sheet shows. [scf] But the statement of cash flows is different, and the exam likes to check that you know it. Its beginning and ending totals [back] include restricted cash. [sum] So the ending balance there is $88,000.

## The policy (policy)

```screen
# A policy can narrow the group, but never widen it
svg h=430
<ellipse data-at="limit" cx="640" cy="215" rx="620" ry="205" style="fill:none;stroke:var(--text);stroke-width:4" />
<text data-at="limit" x="640" y="100" text-anchor="middle">Bought with three months or less to go</text>
<ellipse data-at="own" cx="455" cy="255" rx="350" ry="110" style="fill:var(--tint)" />
<text data-at="own" x="455" y="250" text-anchor="middle" font-weight="600">What Bear's policy calls</text>
<text data-at="own" x="455" y="294" text-anchor="middle" font-weight="600">a cash equivalent</text>
<g data-at="narrow"><circle cx="880" cy="255" r="13" style="fill:var(--text)" /><text x="915" y="250" font-weight="600">Bill A</text><text x="915" y="294" style="fill:var(--quiet)">Can be left out</text></g>
<g data-at="never"><circle cx="1360" cy="255" r="13" style="fill:var(--text)" /><text x="1395" y="250" font-weight="600">Bill B</text><text x="1395" y="294" style="fill:var(--quiet)">Always out</text></g>
note @change A new policy is a change in accounting principle ;; It has to be preferable, and the earlier years shown are restated.
```

One last thing about that three-month test. [limit] It's a limit, not an order. [own] Each company sets its own policy for which of these investments it calls cash equivalents, and it tells its readers what the policy is. [narrow] Bear could decide to report every Treasury bill as a short-term investment, even bill A. That's allowed, because it makes the group smaller. [never] But no policy can bring in bill B. [change] And if Bear changes its policy later, that's a change in accounting principle. It has to be preferable, and it's applied retrospectively, so the earlier years it shows are restated to match.

## The whole thing on one screen (recap)

```screen
# In or out?
recap
- @r1 Free to spend today | @r1 Cash
- @r2 Three months or less from purchase | @r2b Cash equivalent
- @r3 Post-dated or returned check | @r3b Receivable
- @r4 Restricted cash | @r4b Separate, but in the cash flow totals
- @r5 Overdraft | @r5b A current liability
```

Here it is on one screen. [r1] If the company can spend it today, it's cash. [r2] If it was bought with three months or less to go, [r2b] it can be a cash equivalent. [r3] A check that can't be cashed yet, or that came back, [r3b] is a receivable. [r4] Restricted cash [r4b] is reported separately, but it's part of the totals in the statement of cash flows. [r5] And an overdraft [r5b] is a liability, unless there's another account at the same bank to net it against.

## Your turn (question)

Now you try one from the book. Polar Co. has six things that might be cash. Two of them come with dates, so be sure to start the clock on the right day. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar: $90,400
[left 58]
table tight | In | Out
- @s1 Checking account | $62,000 |
- @s2 Petty cash | 400 |
- @s3 Commercial paper, 2 months | 20,000 |
- @s4 Money market fund | 8,000 |
- @s5 Compensating balance | | $10,000
- @s6 6-month certificate of deposit | | 25,000
- @ok (double) Cash and cash equivalents | $90,400 |
[right]
answers
- @x1 $70,400 ;; Leaves out the commercial paper
- @ok $90,400
- @x2 $100,400 ;; Adds the restricted savings
- @x3 $115,400 ;; Adds the certificate of deposit
```

Go down the list. [s1] Checking is cash, at the balance after the bank reconciliation. [s2] So is petty cash. [s3] The commercial paper was issued for nine months, but Polar bought it on December 15, and it's paid on February 15. That's two months, so it's in. [s4] The money market fund is in, because Polar's policy says so. [s5] The compensating balance is restricted by a loan, so it's out. [s6] And Polar bought the certificate of deposit for six months, so that's out too. [ok] That leaves $90,400. Now the wrong answers. [x1] $70,400 starts the clock when the commercial paper was issued. [x2] $100,400 adds the restricted savings. [x3] And $115,400 adds the certificate of deposit, because it has only three months left at year-end. That's the wrong clock again.

## Where to go next (outro)

That's what counts as cash. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a whole schedule of cash to sort out. [next] In the next video, we'll check that checking account against the bank's own records. [date] See you there.
