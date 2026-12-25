---
number: 11.8
title: The corporation's tax, // credits, and payments
subtitle: From one flat rate to the check in April
bear: calculator
links: C Corporation: the chapter, its practice questions, and a simulation
---

## Same tax, same payments, one penalty (hook)

```screen
[left 44]
image two-envelopes 4:3 ;; Two bears at a mail counter, each handing over an envelope, while the clerk hands a pink slip to one of them
[right]
# Why does only one get a penalty?
table 2026 | Grizzly | Kodiak
- @a Tax | $140,000 | $140,000
- @b Each payment | $30,000 | $30,000
- @c On time? | Yes | Yes
- @d Penalty? | @d1 No | @d2 Yes
```

Here are two corporations, Grizzly and Kodiak. [a] For 2026, they both owe $140,000 of tax. [b] During the year, they both sent in four payments of $30,000, [c] and every payment was on time. In April, they both paid the rest. [d] [d1] Grizzly is fine. [d2] Kodiak gets a penalty. So what's the difference? It's something that happened two years earlier. [title] In this video, we'll go from Grizzly's income to its tax, take off two credits, and make the four payments. Then you'll work out what Kodiak should have paid.

## One rate, and what a credit does (rate)

```screen
# One rate, on every dollar
eq @t $1,000,000 | @r of taxable income at 21% | @x **= $210,000**
stack @c max=10000 What $10,000 takes off the tax
- @c1 green 10000 $10,000 ;; As a credit
stack @c2 max=10000
- @c2 gray 2100 $2,100 ;; As a deduction
```

The first part is easy. [t] Grizzly has $1 million of taxable income, [r] and a corporation pays 21% on all of it. There aren't any brackets. [x] That's $210,000. Then come the credits. [c] A credit isn't the same as a deduction. [c1] A $10,000 credit takes $10,000 off the tax. [c2] A $10,000 deduction only takes $10,000 off the income, so it saves 21% of that, or $2,100. That's why it's worth getting the credits right. Grizzly has two of them.

## Tax it already paid abroad (foreign)

```screen
# It can credit only the U.S. tax on that income
table Grizzly's income from abroad | Amount
- @a Foreign income | $100,000
- @u U.S. tax on it, at 21% | $21,000
stack @p max=28000 Tax it paid there: $28,000
- @c green 21000 $21,000 ;; The credit
- @e gray 7000 $7,000 ;; Another year
```

First, the foreign tax credit. [a] Grizzly made $100,000 of its income in another country, [p] and that country took $28,000 of tax. The U.S. taxes the same income again, so it gives a credit. But it won't give back more than it charged. [u] A tenth of Grizzly's income is foreign, so a tenth of its U.S. tax is on that income. That's $21,000. [c] So the credit is $21,000. [e] The other $7,000 can go back one year, and then forward for ten.

## The research credit (research)

```screen
# What Grizzly spends on research
columns h=520 $
- @y3 2023 | 260,000
- @y4 2024 | 300,000
- @y5 2025 | 340,000
- @y6 green 2026 | 500,000
text @avg The three years before average **$300,000**
--- @h
# The credit is on what it spends over a base
table 2026 | Amount
- Spent on research | $500,000
- @h+0.6 Half of the average | (150,000)
- (total) @o Over that | $350,000
- @k 14% of it | $49,000
```

Next, the research credit. Most corporations use a shortcut that needs only four years of numbers. [y6] In 2026, Grizzly spent $500,000 on research that qualifies. Now look at the three years before. [y3] $260,000, [y4] $300,000, [y5] and $340,000. [avg] The average is $300,000. [h] Take half of that, $150,000. That's the base. [o] Grizzly spent $350,000 more than the base, [k] and the credit is 14% of that, $49,000. If a company had no research at all in one of those three years, forget the base. The credit is just 6% of what it spent this year.

## How much of the credit fits (limit)

```screen
# Business credits have a limit, too
table Grizzly | Amount
- @a Tax after the foreign credit | $189,000
- @b 25% of the part over $25,000 | (41,000)
- (total) @c Room for business credits | $148,000
- @d The research credit | $49,000
text @e **All of it fits**
```

The research credit belongs to a group called the general business credit, and the group has a limit. [a] Grizzly's tax is $189,000 after the foreign credit. [b] It still has to pay 25% of the part that's over $25,000. That's $41,000. [c] So business credits can use up to $148,000. [d] Grizzly has only $49,000, [e] so it takes all of it. If there were too much, the extra would go back one year, and then forward for 20.

## Four payments (dates)

```screen
# Pay a quarter of the smaller tax each time
timeline 3..13 pad=60
- @d1 4 April 15
- @d2 6 June 15
- @d3 9 September 15
- @d4 12 December 15
table Grizzly's tax | Amount | A quarter
- @t This year, 2026 | $140,000 | $35,000
- @l Last year, 2025 | $120,000 | $30,000
text @ok Each payment is ==@ok+0.6 $30,000==
```

That leaves $140,000 of tax. But Grizzly can't just wait and pay it all in April. If a corporation expects to owe $500 or more, it has to pay as it goes, in four payments. [d1] For a calendar year, they're due on April 15, [d2] June 15, [d3] September 15, [d4] and December 15. How much? A quarter each time, but a quarter of what? [t] It's either this year's tax [l] or last year's, whichever is less. Last year has to be a full year, and it has to have some tax. Grizzly's tax for 2025 was $120,000, [ok] so it can pay $30,000 each time, with no penalty.

## From the tax to the check (bridge)

```screen
# In April, Grizzly owes $20,000
small @a In thousands of dollars
bridge h=520 min=0 max=210 $
- @a (start) Tax | 210
- @b Foreign | -21
- @c Research | -49
- @d (total) Owed | 140
- @e April | -30
- @f June | -30
- @g Sept. | -30
- @h Dec. | -30
- @i (total) Due | 20
```

So here's the whole year. [a] $210,000 of tax. [b] The foreign credit takes it down by $21,000, [c] and the research credit by $49,000. [d] That's $140,000. [e] Then the payments. April, [f] June, [g] September, [h] and December. [i] And $20,000 is left, which Grizzly pays with its return, by April 15, 2027. It paid less than this year's tax all year long, and that's fine, because last year's tax was smaller.

## Now do Kodiak (try)

```screen
# What should Kodiak have paid each time?
[left 60]
table Kodiak
- @a Taxable income in 2024 | $1,300,000
- @b Tax for 2025 | $120,000
- @c Tax for 2026 | $140,000
[right]
countdown
--- @go
# A large corporation gets one small payment
columns h=430 $
- @p1 April | 30,000
- @p2 green June | 40,000
- @p3 September | 35,000
- @p4 December | 35,000
text @x June is $35,000, plus the ==@x+3.4 $5,000 saved in April==
```

Now for Kodiak. [a] It made $1.3 million in 2024. If a corporation had $1 million or more of taxable income in any of the three years before this one, it's a large corporation. A large corporation can use last year's tax for the first payment only. After that, it's a quarter of this year's tax. And whatever it saved on the first payment gets added to the second. [b] Its tax was $120,000 last year, [c] and it's $140,000 this year. What should the four payments be? [stop] Stop the video here, and work it out. [pause 8] [go] [p1] In April, it can still use last year, so $30,000 is fine. [p2] In June, it owes [x] a quarter of this year's tax, $35,000, and the $5,000 that it saved in April. That's $40,000. [p3] Then $35,000 in September, [p4] and $35,000 in December. Kodiak paid $30,000 in June, so it was already behind. And Grizzly should be careful, too. It just made $1 million, so next year, it's a large corporation.

## The whole path (recap)

```screen
# From income to the balance due
recap
- @r1 Tax | @r1b 21% of taxable income
- @r2 Foreign tax credit | @r2b Up to the U.S. tax on that income
- @r3 Business credits | @r3b Up to the limit
- @r4 Four payments | @r4b A quarter of the smaller tax
- @r5 A large corporation | @r5b Last year's tax only for April
```

So here's the path. [r1] The tax [r1b] is 21% of taxable income. [r2] The foreign tax credit comes off first, [r2b] but never more than the U.S. tax on that income. [r3] Then the business credits, like the one for research, [r3b] up to their limit. [r4] Then four payments, [r4b] each a quarter of this year's tax or last year's, whichever is less. [r5] Unless it's a large corporation. [r5b] Then last year only works for the first one.

## Your turn (question)

Now you try one from the book. Bear Co. wants to pay as little as it can during the year, and still have no penalty. Before you pick a tax to divide by four, look at the first sentence. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear can use last year's tax
[left 54]
table Bear | Tax | A quarter
- @a 2026 | $100,000 | $25,000
- @b 2025 | $60,000 | $15,000
text @c No year of $1 million: **not large**
[right]
answers
- @ok $15,000
- @x1 $16,500 ;; 110% is for individuals
- @x2 $22,500 ;; 90% is for individuals
- @x3 $25,000 ;; This year's tax
```

[c] Bear has never had $1 million of taxable income, so it isn't a large corporation. That means it can use the smaller tax for all four payments. [a] This year's tax is $100,000. [b] Last year's is $60,000, and it was a full year. A quarter of that is $15,000, [ok] and that's the answer. Now look at the others. [x1] $16,500 uses 110% of last year's tax. That's a rule for individuals with high incomes. [x2] $22,500 uses 90% of this year's tax, and that's for individuals, too. A corporation uses 100% of one or the other. [x3] $25,000 is a quarter of this year's tax. It would avoid a penalty, but it's more than Bear has to pay.

## Where to go next (outro)

So before you use last year's tax, check whether the company is large. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you go from taxable income to the balance due. [next] In the next video, we'll start on partnerships, with what happens when a partner puts in property. [date] See you there.
