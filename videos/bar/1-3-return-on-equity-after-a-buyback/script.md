---
number: 1.3
title: Return on equity went up. // Is that good news?
subtitle: Five numbers multiply into one, so find the one that moved
bear: trophy
question: MCQ-BAR-00025
---

## The best year yet (hook)

```screen
# Cub's president calls it a record year
[left 42]
image letter 1:1 w=440
[right]
table | Last year | This year
- @roe Return on equity | 18% | @roe2 31.5%
- (hl@ni3) @ni Net income | $360,000 | @ni2 $315,000
```

Cub Entertainment owns movie theaters, and its president has news. [roe] Return on equity was 18% last year. This year, [roe2] it's 31.5%. A record. You own some of the stock, so should you be happy? Then you look at the next line. [ni] Net income was $360,000, [ni2] and now it's 315. [ni3] Cub earned less. It sold the same number of tickets, at the same prices. So how do you earn less, and get the best return you've ever had? [title] In this video, we'll break return on equity into five pieces, find the ones that moved, and decide whether this is good news.

## What Cub really did (swap)

```screen
# Cub borrowed $1 million, and gave it to its owners
[left 58]
columns h=470 $ stacked
- (legend) green Equity
- (legend) gray Liabilities
- @b1 Before | 2,000,000 | 2,000,000
- @b2 After | 1,000,000 | 3,000,000
[right]
list
- @s1 Borrowed $1,000,000 at 6%
- @s2 Bought back its own stock
- @s3 Total assets are the same
image capital-mix-scale 1:1 w=290
```

Here's what happened. [b1] Cub had $4 million of assets. Half came from lenders and suppliers, and half from the owners. [s1] At the start of the year, it borrowed another million, at 6%. [s2] And it used all of that money to buy back its own stock. [b2] So look at the balance sheet now. [s3] The total hasn't changed. It's the same theaters and the same seats. But now the owners have $1 million in the company, not two, and everybody else has three. Return on equity is net income divided by equity. The bottom of that fraction was just cut in half.

## Five pieces (five)

```screen
# Each piece answers one question
table tight Piece | It asks | Before
- @p1 Tax burden | How much is left after taxes? | @p1b 0.75
- @p2 Interest burden | How much is left after interest? | @p2b 0.80
- @p3 Operating margin | How much of each sale is profit? | @p3b 12%
- @p4 Asset turnover | How hard do the assets work? | @p4b 1.25
- @p5 Leverage | How many times equity are assets? | @p5b 2.0
- (total) @p6 Return on equity | | @p6b 18%
```

In FAR, we split return on equity into three pieces: margin, turnover, and leverage. BAR has a longer version, called the five-component DuPont model. It splits the margin again, so that you can see interest and taxes by themselves. Here's Cub before the loan. It had $5 million of revenue, and $600,000 of operating income. [p1] Out of what it earns before tax, it keeps three quarters. [p1b] 0.75. [p2] Out of its operating income, after it pays the lenders, it keeps [p2b] 0.80. [p3] Out of each dollar of revenue, [p3b] 12 cents is operating income. [p4] Each dollar of assets [p4b] brings in $1.25 of revenue. [p5] And the assets are [p5b] twice the equity. Multiply all five, [p6] and you get [p6b] 18%. Only two of these pieces are about running theaters. Those are the margin and the turnover.

## Which one moved? (moved)

```screen
# The theaters did nothing new
svg h=440
<path d="M0 331.5H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="tax" data-fx="fade"><column x="24" y="200" width="86" height="130" class="gray" /><text x="67" y="184" text-anchor="middle">0.75</text><text x="120" y="386" text-anchor="middle" font-weight="500">Tax</text><text x="120" y="430" text-anchor="middle" font-weight="500">burden</text></g>
<g data-at="tax2" data-fx="fade"><column x="130" y="200" width="86" height="130" class="gray" /><text x="173" y="184" text-anchor="middle">0.75</text></g>
<text x="263" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="int" data-fx="fade"><column x="310" y="200" width="86" height="130" class="gray" /><text x="353" y="184" text-anchor="middle">0.80</text><text x="406" y="386" text-anchor="middle" font-weight="500">Interest</text><text x="406" y="430" text-anchor="middle" font-weight="500">burden</text></g>
<g data-at="int2" data-fx="fade"><column x="416" y="216" width="86" height="114" class="green" /><text x="459" y="200" text-anchor="middle" font-weight="500">0.70</text></g>
<text x="549" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="op" data-fx="fade"><column x="596" y="200" width="86" height="130" class="gray" /><text x="639" y="184" text-anchor="middle">12%</text><text x="692" y="386" text-anchor="middle" font-weight="500">Operating</text><text x="692" y="430" text-anchor="middle" font-weight="500">margin</text></g>
<g data-at="op2" data-fx="fade"><column x="702" y="200" width="86" height="130" class="gray" /><text x="745" y="184" text-anchor="middle">12%</text></g>
<text x="835" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="turn" data-fx="fade"><column x="882" y="200" width="86" height="130" class="gray" /><text x="925" y="184" text-anchor="middle">1.25</text><text x="978" y="386" text-anchor="middle" font-weight="500">Asset</text><text x="978" y="430" text-anchor="middle" font-weight="500">turnover</text></g>
<g data-at="turn2" data-fx="fade"><column x="988" y="200" width="86" height="130" class="gray" /><text x="1031" y="184" text-anchor="middle">1.25</text></g>
<text x="1121" y="290" text-anchor="middle" class="ax">×</text>
<g data-at="lev" data-fx="fade"><column x="1168" y="200" width="86" height="130" class="gray" /><text x="1211" y="184" text-anchor="middle">2.0</text><text x="1264" y="386" text-anchor="middle" font-weight="500">Leverage</text></g>
<g data-at="lev2" data-fx="fade"><column x="1274" y="70" width="86" height="260" class="green" /><text x="1317" y="54" text-anchor="middle" font-weight="500">4.0</text></g>
<text x="1410" y="290" text-anchor="middle" class="ax">=</text>
<g data-at="roe" data-fx="fade"><column x="1460" y="200" width="86" height="130" class="gray" /><text x="1503" y="184" text-anchor="middle">18%</text><text x="1556" y="386" text-anchor="middle" font-weight="500">Return</text><text x="1556" y="430" text-anchor="middle" font-weight="500">on equity</text></g>
<g data-at="roe2" data-fx="fade"><column x="1566" y="102" width="86" height="228" class="green" /><text x="1609" y="86" text-anchor="middle" font-weight="500">31.5%</text></g>
list
- @same Margin and turnover did not change
- @debt Leverage doubled, and interest took back a little
```

Now put this year beside it. [tax] The tax rate [tax2] didn't change. [int] Interest did. Cub used to pay $120,000, and now it pays 180. So it keeps less of its operating income, [int2] 0.70. [op] The operating margin [op2] is the same. [turn] Turnover [turn2] is the same. [lev] And leverage. $4 million of assets, over $1 million of equity. [lev2] It went from 2 to 4. [roe] Multiply again, and 18% becomes [roe2] 31.5%. [same] So nothing about the business got better. [debt] The whole increase came from debt. On the exam, that's what this model is for. If the margin or the turnover moved, the company is running better, or worse. If leverage went up, it's taking on more risk.

## When borrowing helps (works)

```screen
# It worked because the loan is cheap
[left 66]
stack max=9 What $100 of Cub's assets earn in a year, after tax
- @earn green 9 $9.00
stack @cost max=9 What $100 of the new loan costs, after tax
- @cost gray 4.5 $4.50
[right]
image city-bond 1:1 w=380
--- @bad
# In a bad year, the loan still has to be paid
[left 68]
stack max=180 Interest for the year
- @i1 gray 120 $120,000 ;; Before the new loan
- @i2 green 60 $60,000 ;; On the new loan
- (mark) @line 150 Operating income
table If operating income is $150,000 | Before taxes
- @w1 Without the loan | @w1b $30,000
- (hl@w3) @w2 With the loan | @w2b ($30,000)
[right]
image bond 1:1 w=380
```

Why did it work at all? Compare two numbers. [earn] After tax, Cub's assets earned 9% before the new loan. That's $360,000 on $4 million. [cost] The loan is at 6%, but interest is deductible, and Cub's tax rate is 25%. So it costs 4.5%. When the assets earn more than the loan costs, the owners keep the difference, and there's less equity to divide it by. So return on equity goes up. But that works in both directions. [bad] Say that a bad year comes, and operating income drops from $600,000 [line] to 150. [i1] Before, interest was $120,000. [w1] Cub would still have made [w1b] $30,000. [i2] Now interest is 180. [w2] So with the loan, the same bad year [w2b] is a loss. [w3] That's the risk that the president didn't mention.

## And earnings per share? (eps)

```screen
# Earnings per share depends on the price Cub paid
table | Before | At $40 a share | At $80 a share
- @n Net income | $360,000 | @n2 $315,000 | @n3 $315,000
- @sh Shares | 120,000 | @sh2 95,000 | @sh3 107,500
- (total) @e Earnings per share | $3.00 | @e2 $3.32 | @e3 $2.93
note @rule It rises only if the loan costs less than the shares earn ;; $3.00 is 7.5% of $40, but only 3.75% of $80. The loan costs 4.5%.
```

A buyback can move earnings per share, too, but that isn't automatic. [n] Cub earned $360,000, [sh] on 120,000 shares. [e] So that's $3.00 each. At $40 a share, $1 million buys back 25,000 of them. [n2] Lower income, [sh2] but fewer shares, [e2] and it's $3.32. Now say that the stock costs $80. [n3] Same income. [sh3] But the million only buys half as many shares, [e3] and earnings per share falls, to $2.93. [rule] So here's the test. Divide earnings per share by the price you pay. That's called the earnings yield. If the loan costs less than that, after tax, earnings per share goes up.

## When it stops meaning anything (mcd)

```screen
# At McDonald's, equity is below zero
[left 68]
bridge h=430 $
- @m1 (start) Retained earnings | 66,834
- @m2 gray Everything else | +6,744
- @m3 Treasury stock, at cost | -77,375
- @m4 (total) green Total equity | -3,797
small In millions, at December 31, 2024
[right]
image npv-cash-ladder 1:1 w=380
```

If you take this far enough, the number stops meaning anything. Here's a real balance sheet, from McDonald's, at the end of 2024. [m1] It had $66.8 billion of retained earnings. [m2] Everything else in equity added almost seven. [m3] And it had $77.4 billion of treasury stock, which is what it paid for its own shares. [m4] So its equity was below zero, by $3.8 billion. If you divide income by a negative number, you get a negative return, for a company with $66.8 billion of past profits. That doesn't tell you anything. So when equity is tiny, or negative, don't use return on equity. Look at the margin, or at the return on assets.

## Is it good news? (recap)

```screen
# When return on equity goes up, ask these
recap
- @r1 Which piece moved? | @r1b Margin and turnover are the business
- @r2 Was it leverage? | @r2b Then there is more risk, too
- @r3 Why did it work? | @r3b Assets earn more than debt costs
- @r4 How big is equity now? | @r4b Near zero, the ratio means little
```

So, was Cub's record good news? Ask four things. [r1] Which piece moved? [r1b] Margin and turnover are about the business. [r2] Was it leverage? [r2b] Then the owners earn more on what they have left, and they carry more risk. [r3] Why did it work? [r3b] The assets earned more than the debt cost. That can change. [r4] And how much equity is left? [r4b] Close to zero, the ratio doesn't mean much. So Cub had a good year for its loan, not for its theaters.

## One from the book (question)

Now try one from the book. Bear buys back stock, but it doesn't borrow for it. It uses its own cash. Income, revenue, and total liabilities all stay the same. You need the direction of two ratios, in order: return on average equity, and then debt-to-equity. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Both ratios divide by equity
[left 50]
table tight | Change
- @t1 Cash | -$200,000
- @t2 Equity | @t2b -$200,000
- @t3 Net income | No change
- @t3 Liabilities | No change
eq @t4 Income ÷ equity | @t4b **increases**
eq @t5 Liabilities ÷ equity | @t5b **increases**
[right]
answers
- @ok Increase; increase
- @x1 Increase; no effect ;; Forgot what debt is compared to
- @x2 No effect; increase ;; Average equity fell, too
- @x3 Decrease; no effect ;; A buyback is not an expense
```

Start with the entry. [t1] Cash goes down by $200,000, [t2] and treasury stock takes equity [t2b] down by the same amount. [t3] Income and liabilities don't move. [t4] Now, return on equity has equity on the bottom. The bottom gets smaller, [t4b] so the ratio goes up. [t5] Debt-to-equity has it on the bottom, too. [t5b] So that goes up as well, [ok] and Bear never borrowed a dollar. [x1] If you said that debt-to-equity doesn't change, you looked at the debt, and forgot the equity. [x2] If you said that the return doesn't change, remember that average equity fell. [x3] And paying cash to shareholders isn't an expense, so the return can't go down for that reason.

## Where to go next (outro)

A higher return can come from a better business, or from a bigger loan. Now you can tell which. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you compare two companies that somebody wants to buy. [next] In the next video, a division turns down a project that would make the company richer, and the reason is how we grade its manager. [date] See you there.
