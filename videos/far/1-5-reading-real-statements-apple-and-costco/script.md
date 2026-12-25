---
number: 1.5
title: Reading real statements: // Apple and Costco
subtitle: Two income statements, side by side
bear: guest
links: Sample Financial Statements: the chapter and its practice questions
---

## Three dollars or twenty-eight (hook)

```screen
# Which one is better at business?
stack @a max=100 $100 of sales at Apple
- @a green 28 $28 ;; Profit
- @a gray 72 $72 ;; Costs and tax
stack @c max=100 $100 of sales at Costco
- @c green 3 $3 ;; Profit
- @c gray 97
```

You probably know both of these companies. [a] When Apple takes in $100 of sales, it ends up with about $28 of profit. [c] When Costco takes in $100, it ends up with about three. So is Costco a bad business? Not at all. And you can see why in the statements that each company publishes. [title] In this video, we'll open two real income statements, put them side by side, and work out how each company makes its money.

## Read the top first (head)

```screen
# Start with the heading, not the numbers
doc Apple Inc. ;; The heading of its income statement
- @h1 Consolidated
- @h2 Year ended September 26, 2026
- @h3 (hl@h3) In millions
note @k Where to find it ;; Form 10-K, free on the SEC's website
```

Anyone can read these. [k] A company that files with the SEC puts its audited statements in a yearly report, Form {10-K|ten K}, and it's free on the SEC's website. Before you look at a single number, read the heading. [h1] Consolidated means that it covers the parent company, and every company that it controls. [h2] Then the date. A company's year doesn't have to end in December. Apple's ends in late September, and Costco's near the end of August. [h3] And last, the units. In millions. So when Apple's sales say 478,834, that's about $479 billion.

## Put both on one scale (scale)

```screen
# Divide by sales, and size drops out
table In millions | Apple | Costco
- @s Sales | $478,834 | $303,154
- @n Net income | $132,175 | $9,226
- (double) @p Net income ÷ sales | @p1! 28% | @p2! 3%
small @src From each company's Form 10-K for its 2026 fiscal year. Costco's sales include membership fees.
```

Here's the top and the bottom of each statement. [s] Apple sold about $479 billion. [src] Costco took in about $303 billion, counting its membership fees. [n] At the bottom, Apple earned 132 billion, and Costco earned nine. It's hard to compare those, because one company is bigger than the other. [p] So divide each one by its own sales. [p1] For Apple, 132 over 479 is 28%. [p2] For Costco, nine over 303 is 3%. That's where the $28 and the $3 came from. And you can do the same to every line.

## Where each hundred goes (bars)

```screen
# Where $100 of sales goes
svg h=640
<g data-at="bars"><rect x="0" y="632" width="230" height="3" style="fill:var(--text)" /><rect x="900" y="632" width="230" height="3" style="fill:var(--text)" /></g>
<text x="0" y="34" font-weight="500" data-at="bars">Apple</text>
<g data-at="ac"><column x="0" y="66.0" width="230" height="286.7" class="gray" /><text x="258" y="222.3">$51</text><text x="348" y="222.3">Cost of what it sold</text></g>
<g data-at="ar"><column x="0" y="356.7" width="230" height="53.0" class="gray" /><text x="258" y="396.2">$10</text><text x="348" y="396.2">Research and development</text></g>
<g data-at="as"><column x="0" y="413.7" width="230" height="30.2" class="gray" /><text x="258" y="441.8">$6</text><text x="348" y="441.8">Selling and running it</text></g>
<g data-at="ao"><column x="0" y="447.9" width="230" height="184.1" class="green" /><text x="258" y="552.9" font-weight="500">$33</text><text x="348" y="552.9" font-weight="500">Operating income</text></g>
<text x="900" y="34" font-weight="500" data-at="bars">Costco</text>
<g data-at="cc"><column x="900" y="66.0" width="230" height="491.9" class="gray" /><text x="1158" y="325.0">$87</text><text x="1248" y="325.0">Cost of the goods</text></g>
<g data-at="cs"><column x="900" y="561.9" width="230" height="47.3" class="gray" /><text x="1158" y="592.6">$9</text><text x="1248" y="592.6">Selling and running it</text></g>
<g data-at="co"><column x="900" y="613.2" width="230" height="18.8" class="green" /><text x="1158" y="639.6" font-weight="500">$4</text><text x="1248" y="639.6" font-weight="500">Operating income</text></g>
<text class="ax" data-at="say1" x="348" y="270">It sells for about twice that</text><text class="ax" data-at="say2" x="1248" y="374">They sell for a little more</text>
```

[bars] Let's do that. Take $100 of sales at each company, and follow it down the statement. [ac] At Apple, $51 is the cost of what it sold. [ar] Ten goes to research and development, [as] and six goes to selling and running the company. [ao] That leaves $33 of operating income. Now Costco. [cc] The goods on its shelves take $87. [cs] Selling and running the company takes nine. [co] And that leaves four. Interest and tax come after this, and they take you down to the 28 and the three. [say1] But the bars already tell you a lot. Apple sells things for about twice what they cost. [say2] Costco sells them for only a little more than it paid.

## Apple has two businesses (apple)

```screen
# Apple's services keep much more of each sale
columns h=340 $ stacked
- (legend) gray Cost
- (legend) green Gross margin
- @pr $100 of products | 61 | 39
- @sv $100 of services | 24 | 76
note @share Services ;; About 26% of sales, and 40% of the gross margin
```

Apple's statement doesn't give one number for sales. It gives two, products and services, and each one has its own cost. Look at the difference. [pr] When Apple sells $100 of products, such as iPhones and Macs, it keeps about $39 after their cost. [sv] When it sells $100 of services, such as the App Store and iCloud, it keeps about 76. [share] So services are only about a quarter of Apple's sales, but they bring in about 40% of its gross margin. You'd never see that from the total. And Apple can't leave it out. The SEC requires a separate line for each class of revenue, such as products or services, that's more than 10% of the total.

## Costco has a line that most stores don't (costco)

```screen
# Two percent of revenue does a lot of work
stack @oi max=11685 Costco's operating income
- @oi gray 11685 $11.7 billion
stack @fee max=11685 Its membership fees
- @fee green 5907 $5.9 billion ;; Only 2% of its revenue
--- @how
# A fee for a year is earned over a year
blocks 12 ;; Month 1 | Month 12
- @m4 green 4
eq @d2 $120 paid up front | @m5 = $40 earned | @owe + $80 still owed
note @line Deferred membership fees ;; A current liability. At Costco, about $3 billion
```

Costco has a line of its own, too. [oi] Its operating income was about $11.7 billion. [fee] And its membership fees were about 5.9. That's only 2% of its revenue, but it equals about half of its operating income. The goods earn very little, and the fees make a big difference. [how] So how do you record a fee like that? Members pay for the whole year up front. [d2] Say that a year costs $120. On the day you join, the store has your money, but it hasn't earned any of it yet. [m4] After four months, a third of the year has gone by. [m5] So $40 is revenue. [owe] The other $80 is a liability. The store still owes you eight months of shopping. [line] On Costco's balance sheet, it's called deferred membership fees, and at the end of the year, it was about $3 billion.

## Small profit, many times over (turn)

```screen
# How do you live on $3 in every $100?
columns h=350 $
- (legend) gray Total assets, in billions
- (legend) green Sales, in billions
- @ap Apple | 405 | 479
- @cw Costco | 89 | 303
note @both Two ways to do well ;; Earn more on each sale, or sell more for each dollar of assets
```

So how does Costco do well on $3 in every hundred? Put its sales next to a number from the balance sheet: total assets. [ap] Apple has about $405 billion of assets, and it sold about 479. So each dollar of assets brought in about a dollar twenty of sales. [cw] Costco has about 89 billion of assets, and it took in 303. That's about three dollars and forty cents for each dollar. [both] Apple earns a lot on each sale. Costco earns a little, and does it again and again. They both make billions of dollars a year. They just get there in different ways.

## Same words, different contents (trap)

```screen
# The same heading can hold different things
buckets
- @oa "Operating expenses" at Apple
  - @oa1 Research and development
  - @oa2 Selling and administrative
- @ob "Operating expenses" at Costco
  - @ob1 **The cost of the goods**
  - @ob2 Selling and administrative
note @gm No gross profit line at Costco ;; @sub Subtract it yourself: about 11% of net sales
```

Here's what to watch out for. Both statements have a heading that says operating expenses. [oa] Under Apple's, you'll find [oa1] research and development, [oa2] and selling and administrative costs. The cost of what it sold is higher up. [ob] Now look under Costco's. [ob1] The first thing there is the cost of the goods, [ob2] and then selling and administrative costs. So if you compared the two totals, you'd be comparing different things. [gm] It also means that Costco has no line for gross profit. Apple shows one, and calls it gross margin. [sub] For Costco, you take net sales, and subtract the merchandise costs. That leaves about 11%. So look at what's inside a line before you compare it.

## How to read any of them (recap)

```screen
# Five things to do with any set
recap
- @r1 Read the heading | @r1 Whose, when, and in what units
- @r2 Divide by sales | @r2 Now size doesn't matter
- @r3 Look for the unusual line | @r3 Services, or membership fees
- @r4 Set sales against assets | @r4 How hard the assets work
- @r5 Check what a line holds | @r5 The same words can differ
```

You can do this with any company's statements. [r1] Read the heading first. [r2] Divide by sales, so size doesn't matter. [r3] Look for the line that other companies don't have, because it often tells you about the business. [r4] Set sales against assets. [r5] And before you compare two lines, check that they hold the same things.

## Your turn (question)

Now you try one from the book. It's about membership fees, and it asks for two amounts: this year's revenue, and what's still a liability at the end. Watch the date that the members paid. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three months earned, nine still owed
[left 52]
table
- @t1 Fees, 20,000 × $60 | $1,200,000
- @t2 Months gone by | 3 of 12
- (total) @t3 Revenue in Year 2 | $300,000
- @t4 Months still owed | 9 of 12
- (total) @t5 Deferred fees | $900,000
[right]
answers
- @w0 $0; $1,200,000 ;; Waits until the year is over
- @ok $300,000; $900,000
- @w1 $900,000; $300,000 ;; The right amounts, reversed
- @w2 $1,200,000; $0 ;; Counts it all when it is paid
```

Start with the cash. [t1] 20,000 members paid $60 each, and that's $1,200,000. [t2] They paid on October 1, so by the end of the year, three months of the twelve have gone by. [t3] Three twelfths is $300,000, and that's revenue. [t4] Nine months are still to come. [t5] That's $900,000, and it's a liability called deferred membership fees. [ok] So the answer is 300,000 and 900,000. [w0] The first choice waits until the memberships run out, but Polar earns the fee as each month goes by. [w1] The third has the right amounts in the wrong places. [w2] And the last one counts the whole fee as revenue on the day it's paid.

## Where to go next (outro)

That's how you read a real income statement. [links] The full chapter is free on cpabear.com. It has more of Apple's and Costco's statements, along with a bank's and a utility's, and practice questions. [next] In the next video, we'll take the statements one at a time, starting with the balance sheet, and what makes something current. [date] See you there.
