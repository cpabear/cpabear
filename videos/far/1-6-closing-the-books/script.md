---
number: 1.6
title: Closing the books
subtitle: Contra accounts, normal balances, and resetting for a new year
bear: journal
voice: Brendon
spoken: shine
strip: Revenues and gains | Expenses | Net income | Dividends
links: Types of Accounts: the chapter and its practice questions
---

## Sales go back to zero (hook)

```screen
# Once a year, a company __@h1 closes its books__
[left 38]
image books-close 1:1 w=500
[right]
list plain
- @h2 It comes last, after // __@h2b every other entry of the year__
- @h3 Sales and expenses // go __@h3b* back to zero__
- @h4 Cash and debts // just __@h4b carry on__
--- @ch
# A bakery's sales start over, and __@c4 its retained earnings don't__
chart h=430 x=0..3.9 y=0..500:100 $ xt="0.5 Year 1, 1.5 Year 2, 2.5 Year 3"
- @c0 line gray 0,0 1,420 at=0.3,330 ;; Sales
- @c1 line gray 1,420 1,0
- @c2 line gray 1,0 2,470
- @c3 line gray 2,470 2,0 2.9,435
- @c4 line green 0,60 1,60
- @c5 line green 1,60 1,110 2,110 2,135 3,135 ;; Retained // earnings
small Amounts in thousands
--- @wh
# To close the books, you need to know __@ti3 three things__
[left 38]
image empty-page 1:1 w=480
[right]
list numbers
- @q1 __@q1b Which accounts__ to close
- @q2 __@q2b In what order__ to close them
- @q3 Which ones __@q3b=yellow to leave alone__
```

At the end of every year, a company [h1] closes its books. [h2] It's the last thing it does, [h2b] after every other entry for the year is in. [h3] It takes the accounts that measure one year, such as sales and expenses, and sets them [h3b] back to zero. [h4] The accounts that say what it has and what it owes, such as cash and debts, [h4b] just carry on. [ch] Here's a bakery, over three years. [c0] In Year 1, its sales build up. [c1] Then it closes the books, [c2] and Year 2 starts again from zero. [c3] The same happens a year later. [c4] Now look at its retained earnings, the profits that it has kept. They never start over. [c5] They take a step at each close, because that's where the year's income goes. [wh] So to close the books, you need to know [ti3] three things. [q1] [q1b] Which accounts to close, [q2] [q2b] in what order, [q3] and which ones [q3b] to leave alone. [title] In this video, we'll close the books of one bakery. We'll look at [kinds] the two kinds of accounts, and [sides] the side each one sits on. We'll make [summary retained] the four closing entries, and see [other] what a loss changes. Then we'll go through [stay] the accounts that stay open, [post] what's left at the end, and [next] why it all matters in January.

## Two kinds of accounts (kinds)

```screen
# Some accounts __@ti1 measure a year__, and some __@ti2 carry on__
buckets h=200
- @t0 ![calendar] __@t0b* Temporary accounts__
  - @t1 Revenues and gains
  - @t2 Expenses and losses
  - @t3 Dividends
- @p0 ![safe] __@p0b* Permanent accounts__
  - @p1 Assets
  - @p2 Liabilities
  - @p3 Equity
text @nr Their other names: __@nr1 nominal__ and __@nr2 real__ accounts
--- @gb
# Grizzly Bakery Co. has just ended Year 2
[left 38]
image bakery 1:1 w=500
[right]
list plain
- @g1 It sells bread __@g1b to cafes__
- @g2 Its adjusting entries __@g2b are all in__
- @g3 The list of every account and its balance // is its __@g3b* adjusted trial balance__
--- @six
# These six accounts __@ti4 belong to Year 2__
table From the adjusted trial balance | Debit | Credit
- @a1 Sales revenue | | @a1 $470,000
- @a2 Gain on the sale of an oven | | @a2 15,000
- @a3 Sales returns | @a3 $20,000 |
- @a4 Cost of goods sold | @a4 260,000 |
- @a5 Operating expenses | @a5 150,000 |
- @a6 Dividends | @a6 30,000 |
```

Every account is one of two kinds. Some [ti1] measure one year, and some [ti2] carry on from year to year. [t0] The ones that measure a year are [t0b] temporary accounts. [t1] They're revenues and gains, [t2] expenses and losses, [t3] and dividends. [p0] The others are [p0b] permanent accounts. [p1] They're assets, [p2] liabilities, [p3] and equity, everything on the balance sheet. [nr] You may also see [nr1] "nominal" for temporary, and [nr2] "real" for permanent. [gb] Let's close a real set. Grizzly Bakery Co. [g1] sells bread [g1b] to cafes, and it's December 31, Year 2. [g2] Its adjusting entries [g2b] are all in. [g3] So it has a list of every account with its balance, called [g3b] the adjusted trial balance. [six] Six accounts on that list [ti4] belong to this year alone. [a1] Sales were $470,000. [a2] The bakery also sold an old oven, at a gain of $15,000. [a3] Customers sent back $20,000 of bread. [a4] The bread it sold cost $260,000, [a5] and its other expenses were $150,000. [a6] And it declared dividends of $30,000.

## Which side each one sits on (sides)

```screen
# Each account has __@ti1 a normal balance__
big @n0 The side that makes it __@n0b* larger__. Remember __@dl DEALER__
buckets h=150
- @d0 ![scale] Debit: __@d0b DEA__
  - @d1 **D**ividends
  - @d2 **E**xpenses and losses
  - @d3 **A**ssets
- @l0 ![ledger] Credit: __@l0b LER__
  - @l1 **L**iabilities
  - @l2 **E**quity
  - @l3 **R**evenues and gains
--- @op
# To close an account, post __@ti2 to its other side__
tacct Sales revenue
- @s1 right Sales of the year | ((@s1b=black 470,000))
- @s2 left __@s2b* Closing entry__ | ((@s2c 470,000))
- @s3 right (total) Balance for January 1 | ((@s3b 0))
--- @co
# A contra account sits __@ti3 opposite the account it reduces__
table Contra account | What it reduces | Its side
- @x1 Allowance for credit losses | @x1b Accounts receivable | @x1c __@x1c Credit__
- @x2 Accumulated depreciation | @x2b Equipment | @x2c __@x2c Credit__
- @x3 Discount on bonds payable | @x3b Bonds payable | @x3c __@x3c Debit__
- @x4 Treasury stock | @x4b Equity | @x4c __@x4c Debit__
- @x5 Sales returns | @x5b Sales revenue | @x5c __@x5c Debit__
text @x6 Only __@x6b* sales returns__ measure one year, so only they close
```

Before you can close an account, you have to know [ti1] its normal balance. [n0] That's the side that makes it [n0b] larger. The word [dl] {DEALER|dealer} helps you remember. [d0] The first three letters [d0b] are debits: [d1] dividends, [d2] expenses, [d3] and assets. [l0] The last three [l0b] are credits: [l1] liabilities, [l2] equity, [l3] and revenues. [op] To close an account, you post the same amount [ti2] to its other side. [s1] Sales have a credit balance of [s1b] $470,000. [s2] So you debit sales [s2b] for the same [s2c] $470,000, [s3] and the account starts January with [s3b] nothing in it. [co] Watch the contra accounts here. A contra account reduces another account, so it sits [ti3] on the opposite side. [x1] The allowance for credit losses [x1b] reduces receivables, [x1c] with a credit. [x2] Accumulated depreciation [x2b] reduces equipment, [x2c] also with a credit. [x3] A discount on bonds payable [x3b] reduces a debt, [x3c] so it's a debit. [x4] Treasury stock, the company's own shares that it bought back, [x4b] reduces equity, [x4c] with a debit. [x5] And sales returns [x5b] reduce sales, [x5c] with a debit. [x6] Of these five, only [x6b] sales returns measure one year. So they close, and the other four stay open.

## Collecting the year's income (summary)

```screen
# One account __@ti1 collects the whole year__
[left 38]
image funnel 1:1 w=480
[right]
big @i1 It is called __@i1b* Income Summary__
list plain
- @i2 Revenues and gains go in __@i2b on the credit side__
- @i3 Expenses and losses go in __@i3b on the debit side__
- @i4 What is left over is __@i4b* net income__
--- @s1
strip 1
# First, close __@ti2 the credit balances__
journal December 31, Year 2
- @j1 Dr __@j1b Sales revenue__ | ((@j1c=black 470,000))
- @j2 Dr __@j2b Gain on sale of oven__ | ((@j2c=black 15,000))
- @j3 Cr __@j3b* Income Summary__ | ((@j3c 485,000))
--- @s2
strip done 1 @s2 $485,000
strip 2
# Second, close __@ti3 the debit balances__
journal December 31, Year 2
- @k4 Dr __@k4b* Income Summary__ | ((@k4c 430,000))
- @k1 Cr __@k1b Sales returns__ | ((@k1c=black 20,000))
- @k2 Cr __@k2b Cost of goods sold__ | ((@k2c=black 260,000))
- @k3 Cr __@k3b Operating expenses__ | ((@k3c=black 150,000))
--- @t
strip done 2 @t $430,000
# Income Summary now holds __@ti5 net income__
tacct Income Summary
- @t2 left Returns and expenses | ((@t2b=black 430,000))
- @t1 right Revenues and gains | ((@t1b=black 485,000))
- @t3 right (total) __@t3b* Net income__ | ((@t3c 55,000))
text @t4 On the income statement, the last line has to be __@t4b the same $55,000__
```

You could close each account straight into retained earnings. But most textbooks use one more account, [ti1] to collect the year first. [i1] It's called [i1b] Income Summary, and you use it only for closing. [i2] Revenues and gains go in [i2b] on the credit side. [i3] Expenses and losses go in [i3b] on the debit side. [i4] And what's left over is [i4b] the year's net income. [s1] So here's the first entry. You close [ti2] the accounts with credit balances. [j1] Debit [j1b] sales for [j1c] $470,000. [j2] Debit [j2b] the gain for [j2c] $15,000. That leaves nothing in either one. [j3] And credit [j3b] Income Summary for both, [j3c] $485,000. [s2] The second entry closes [ti3] the income accounts with debit balances. [k1] Credit [k1b] sales returns for [k1c] $20,000, [k2] [k2b] the cost of goods sold for [k2c] $260,000, [k3] and [k3b] operating expenses for [k3c] $150,000. [k4] And debit [k4b] Income Summary for the total, [k4c] $430,000. [t] Now look inside Income Summary. [t1] On the right, [t1b] $485,000 came in. [t2] On the left, [t2b] $430,000 went out. [t3] So it has a credit balance of [t3c] $55,000, [t3b] and that's [ti5] net income. [t4] You can check it, because the income statement has to end with [t4b] the same $55,000.

## Into retained earnings (retained)

```screen
strip 3
# Third, move net income __@ti1 into retained earnings__
journal December 31, Year 2
- @m1 Dr __@m1b Income Summary__ | ((@m1c=black 55,000))
- @m2 Cr __@m2b* Retained earnings__ | ((@m2c 55,000))
text @m3 Income Summary is __@m3b empty__ again, until next year
--- @dv
strip done 3 @dv $55,000
strip 4
# Fourth, close dividends __@ti2 directly__
journal December 31, Year 2
- @n1 Dr __@n1b* Retained earnings__ | ((@n1c 30,000))
- @n2 Cr __@n2b Dividends__ | ((@n2c=black 30,000))
text @n3 Dividends are paid to owners. They are __@n3b=yellow not an expense__, // so they never go through Income Summary
--- @rf
strip done 4 @rf $30,000
# Retained earnings __@ti3 are now up to date__
bridge h=340 $
- @r0 (start) January 1, // Year 2 | 110,000
- @r1 (green) Net // income | +55,000
- @r2 Dividends | -30,000
- @r3 (total) December 31, // Year 2 | 135,000
```

The third entry moves that income [ti1] into retained earnings. [m1] Debit [m1b] Income Summary for [m1c] $55,000, [m2] and credit [m2b] retained earnings for [m2c] the same amount. [m3] Income Summary [m3b] is empty again, and you won't need it until next year. [dv] One temporary account is left, and that's dividends. You close them [ti2] directly. [n1] Debit [n1b] retained earnings for [n1c] $30,000, [n2] and credit [n2b] dividends for [n2c] $30,000. [n3] Why don't they go through Income Summary? Because a dividend is paid to the owners. It's [n3b] not an expense, so it's no part of net income. [rf] Now [ti3] retained earnings are up to date. [r0] They began the year at $110,000. [r1] Net income added $55,000, [r2] dividends took out $30,000, [r3] and they end the year at $135,000.

## A loss, and a shortcut (other)

```screen
strip off
# What if the year had __@ti1=yellow a net loss__?
[left 34]
image worried 1:1 w=420
[right]
list plain
- @l1 Say sales had been $75,000 lower
- @l2 Income Summary: __@l2b=yellow a debit balance of $20,000__
journal The third entry
- @l3 Dr __@l3b* Retained earnings__ | 20,000
- @l4 Cr __@l4b Income Summary__ | 20,000
--- @sc
# You can also do it __@ti2 in one entry__
journal December 31, Year 2
- @o1 Dr Sales revenue | 470,000
- @o2 Dr Gain on sale of oven | 15,000
- @o3 Cr Sales returns | 20,000
- @o4 Cr Cost of goods sold | 260,000
- @o5 Cr Operating expenses | 150,000
- @o6 Cr __@o6b* Retained earnings__ | ((@o6c 55,000))
```

What if the bakery had lost money? [ti1] [l1] Say its sales had been $75,000 lower. [l2] Then more goes into Income Summary on the left than on the right, and it ends up with [l2b] a debit balance of $20,000. That's a net loss. So the third entry turns around. [l3] You debit [l3b] retained earnings, because the loss makes them smaller, [l4] and you credit [l4b] Income Summary, to empty it. [sc] There's a shortcut, too. You can skip Income Summary, and close everything [ti2] in one entry. [o1] Debit the sales, [o2] and the gain. [o3] Credit the returns, [o4] the cost of goods sold, [o5] and the operating expenses. [o6] What you need to make the two sides equal goes to [o6b] retained earnings, and it's [o6c] the same $55,000. Dividends still get an entry of their own.

## The accounts that stay open (stay)

```screen
# Treasury stock __@ti1=yellow does not close__
[left 38]
image buy-back 1:1 w=480
[right]
list plain
- @u1 It is __@u1b* permanent__: a contra account in equity
- @u2 Its $20,000 carries on into Year 3
- @u3 Close it, and retained earnings // would be __@u3b=yellow $115,000__, not $135,000
--- @dp
# Dividends close. __@ti2 Dividends payable do not__
cards h=220
- @e1 ![shareholders] __@e1b Dividends__ ;; What was declared this year // __@e1c* Closes to zero__
- @e2 ![bills] __@e2b Dividends payable__ ;; What is still owed: $10,000 // __@e2c* Stays until it is paid__
--- @ao
# Some gains close __@ti3 to another account__
[left 38]
image bond 1:1 w=440
[right]
list plain
- @o1 Other comprehensive income (OCI) // __@o1b skips net income__
- @o2 So the year's OCI closes to __@o2b* accumulated OCI__, // not to retained earnings
- @o3 The bakery has __@o3b $10,000__ there, and it carries on
--- @fk
# If you are not sure, __@ti4 ask two questions__
stairs
- @f1 Does it measure // one year? | @f1n No > Leave it open
- @f2 Is it part of // net income? | @f2n No > Close it directly
- @f3 (end) Income Summary
```

Now for the accounts that are easy to close by mistake. The first is [ti1] treasury stock. [u1] It's a contra account in equity, so it's [u1b] permanent. [u2] The bakery's $20,000 carries on into Year 3. [u3] If you closed it, retained earnings would come out at [u3b] $115,000, which is $20,000 too low. [dp] Next, two names that look alike: dividends, and [ti2] dividends payable. [e1] [e1b] Dividends are what the bakery declared this year, and that account [e1c] closes. [e2] [e2b] Dividends payable are what it still has to pay, here $10,000. That's a debt, [e2c] and it stays until it's paid. [ao] And some gains close [ti3] to another account. [o1] Other comprehensive income, or OCI, holds a few gains and losses that [o1b] skip net income. [o2] So at year-end, OCI doesn't close to retained earnings. It closes to [o2b] accumulated OCI, which is an equity account of its own. [o3] The bakery has [o3b] $10,000 there, and it carries on. [fk] If you're ever not sure, [ti4] ask two questions. [f1] Does the account measure one year? [f1n] If not, leave it open. [f2] If it does, is it part of net income? [f2n] If not, close it directly. Dividends go to retained earnings, and OCI goes to accumulated OCI. [f3] If it is, it goes through Income Summary.

## What is left at the end (post)

```screen
# Only __@ti1 permanent accounts__ are left
table Post-closing trial balance | Debit
- @p1 Cash | $90,000
- @p2 Accounts receivable | 95,000
- @p3 Equipment | 240,000
- @p4 Discount on bonds payable | 5,000
- @p5 Treasury stock | 20,000
- @p6 (double) Total debits | ((@p6b $450,000))
--- @cr
# Retained earnings have __@ti2 the new balance__
table Post-closing trial balance | Credit
- @v1 Allowance and accumulated depreciation | $70,000
- @v2 Accounts and dividends payable | 55,000
- @v3 Bonds payable | 100,000
- @v4 Common stock | 80,000
- @v5 __@v5b* Retained earnings__ | ((@v5c=black 135,000))
- @v6 Accumulated OCI | 10,000
- @v7 (double) Total credits | ((@v7b $450,000))
--- @ta
# That total __@ti3=yellow is not total assets__
statement Grizzly Bakery Co. ;; Assets, December 31, Year 2 | Amount
- @w1 Cash | $90,000
- @w2 Accounts receivable, __@w2b $95,000 - $5,000__ | 90,000
- @w3 Equipment, __@w3b $240,000 - $65,000__ | 175,000
- @w4 (double) Total assets | ((@w4b $355,000))
text @w5 On the balance sheet, each contra account __@w5b* is subtracted__
```

After closing, you make the list once more. It's called the post-closing trial balance, and [ti1] only permanent accounts are on it. [p1] On the debit side, there's cash, [p2] receivables, [p3] and equipment. [p4] Then there are two contra accounts, the discount on the bonds [p5] and treasury stock. [p6] Together, that's [p6b] $450,000. [cr] On the credit side, [v1] you have two more contra accounts, the allowance and accumulated depreciation. [v2] Then what it owes its suppliers and its owners, [v3] the bonds, [v4] and the common stock. [v5] [v5b] Retained earnings have [ti2] their new balance, [v5c] $135,000. [v6] Last comes accumulated OCI. [v7] And the credits are [v7b] $450,000, too. So debits still equal credits. [ta] But don't take that total for [ti3] total assets. [w1] On the balance sheet, cash is $90,000. [w2] Receivables are $95,000 [w2b] less the $5,000 allowance. [w3] Equipment is $240,000 [w3b] less $65,000 of depreciation. [w4] So total assets are only [w4b] $355,000. [w5] A trial balance lists a contra account on its own side. A balance sheet [w5b] subtracts it.

## Why it matters in January (next)

```screen
# In January, sales __@ti1 start from zero__
[left 50]
columns h=340 max=500000 $
- @y1 green Books // closed | ((@y1b 9000))
- @y2 Books // not closed | ((@y2b=black 479000))
[right]
list plain
- @y0 In the first week of Year 3, // the bakery sells __@y0b $9,000__ of bread
- @y3 Without closing, Year 3 would // __@y3b=yellow count Year 2's sales again__
--- @be
# Before closing, retained earnings are __@ti2=yellow a year old__
table Retained earnings | Amount
- @b1 On the adjusted trial balance | ((@b1b=black $110,000))
- @b2 On the balance sheet | ((@b2b $135,000))
text @b3 The balance sheet needs the figure __@b3b* after__ income and dividends
```

So why go to all this trouble? Look at January. [y0] In the first week of Year 3, the bakery sells [y0b] $9,000 of bread. [y1] If it closed its books, sales [ti1] started from zero, and the account says [y1b] $9,000. [y2] If it didn't, the account says [y2b] $479,000. [y3] Year 3 would [y3b] count all of Year 2's sales again. [be] There's one more thing to watch. On the adjusted trial balance, before closing, retained earnings are [ti2] a year old. [b1] They still say [b1b] $110,000, the balance from January 1. [b2] The balance sheet has to say [b2b] $135,000. [b3] So if all you have is a trial balance from before closing, add net income and take out dividends [b3b] yourself.

## The whole thing on one screen (recap)

```screen
# Closing the books, on one screen
recap
- @z1 :calendar: Temporary accounts | @z1 This year's income and dividends: __@zz1* they close__
- @z2 :lock: Permanent accounts | @z2 The balance sheet: __@zz2* they stay open__
- @z3 :funnel: Income Summary | @z3 Collects the year and leaves __@zz3* net income__
- @z4 :hand-coins: Dividends | @z4 Go __@zz4* straight to retained earnings__
- @z5 :arrow-left-right: Contra accounts | @z5 Only __@zz5* contra-revenues__ close
- @z6 :list-checks: Afterward | @z6 Retained earnings have __@zz6* the new balance__
```

Here's closing the books on one screen. [z1] Revenues, expenses, and dividends are temporary, so [zz1] they close. [z2] Everything on the balance sheet is permanent, so [zz2] it stays open. [z3] Income Summary collects the revenues and the expenses, and what's left is [zz3] net income. [z4] Dividends skip it, and go [zz4] straight to retained earnings. [z5] Of the contra accounts, only the ones that reduce revenue, [zz5] the contra-revenues, close. [z6] And when it's done, retained earnings have [zz6] their new balance.

## Where to go next (outro)

[links] That's closing the books. [next] In the next video, we'll find an entry that was made wrong, and see how to fix it, before and after the books are closed. [date] Look over the recap once more before you go.
