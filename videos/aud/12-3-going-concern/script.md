---
number: 12.3
title: Going concern: // will it last another year?
subtitle: From a falling cash balance to the words in the report
bear: piggy
voice: Rob
links: Going Concern: the chapter, practice questions, and simulations
---

## What going concern means (hook)

```screen
# Can the company last another year?
[left 46]
image telescope 1:1 w=690
[right]
big Going concern
list plain
- @what A company that can stay in business, // and pay its debts as they come due
- @assume Its financial statements **assume** it
- @ask So somebody has to look ahead, and check: // management first, and then the auditor
--- @we
# WeWork, 2023
[left 44]
image coworking 5:4 w=640
[right]
table |
- @w1 Net loss, second quarter | $397 million
- @w2 Cash | $205 million
- @w3 August 8 | "Substantial doubt"
- @w4 November 6 | Files for bankruptcy
small @w1 From WeWork's second quarter results and its filing with the SEC
```

A going concern is [what] a company that can stay in business, and pay its debts as they come due. [assume] Financial statements assume that. It's why a delivery truck is on the balance sheet at its cost, less depreciation, and not at what it would bring in a quick sale. [ask] But sometimes that isn't a safe assumption, so somebody has to look ahead and check. Management does it first, and then the auditor does. [we] Here's what it looks like when the answer is bad. WeWork rents out shared offices, and it was once valued at $40 billion. [w1] In August 2023, it reported a loss of $397 million, for just one quarter. [w2] It had $205 million in cash. [w3] And it said that, quote, "substantial doubt exists about the company's ability to continue as a going concern." [w4] Three months later, it filed for bankruptcy. [title] In this video, we'll see how far ahead you look, which signs matter, and how you decide if a plan is good enough. Then we'll look at what goes in the notes, and in the auditor's report.

## Meet Koala Inc. (koala)

```screen
# Every number checks out
[left 48]
image store 1:1 w=660
[right]
table Koala Inc. |
- @cash Cash on March 15 | $900,000
- @loss Lost each month | $70,000
- @loan November loan | $400,000
text @say The numbers are right, and the company might not live through the year
```

We'll follow one company from start to finish. Koala Inc. sells tents and hiking boots, and it isn't a public company. We're its auditors, and every number checks out. [cash] Today is March 15, and it has $900,000 in the bank. But look a little longer. [loss] It loses about $70,000 a month. [loan] And in November, it has to pay back a loan of $400,000. [say] So the numbers are right, and the company still might not live through the year.

## How far ahead you look (window)

```screen
# One year, but from which day?
timeline 0..14.6 pad=130
- @ye 0 w=230 December 31 ;; Year 1
- @av 2.5 March 15 ;; Available
- @dec 12 w=230 December 31 ;; Year 2
- @mar 14.5 March 15 ;; Year 3
- @gs span green 2.5..14.5 Koala: one year from here
- @is span gray row=2 0..12 PCAOB: no more than one year from the balance sheet
note @gaap A public company's management counts the way Koala's does ;; Only its auditor's period is shorter
```

First, how far do you look ahead? Nobody can promise that a company will last forever, so there's a limit. [ye] The balance sheet date is December 31, Year 1. [av] Koala's statements will be available to be issued on March 15. [gs] Its management looks one year ahead from there, and so do we, [mar] to March 15 of Year 3. [is] For a public company, the PCAOB starts the auditor's clock at the balance sheet date, and it stops within one year. [dec] That's December 31, Year 2. [gaap] But the company's own management still uses the longer period, because that's GAAP. And what if Koala's management only looked as far as December? Then we ask it to keep going, to March 15. We don't do it for them. If it says no, we may not have enough evidence, and that can lead to a qualified opinion, or a disclaimer.

## The warning signs (signs)

```screen
# Four signs turned up in our other work
cards h=300
- @s1 ![trend] Three years of losses ;; A bad trend
- @s2 ![loan] A loan due in November ;; Money trouble
- @s3 ![strike] A strike at the warehouse ;; Inside
- @s4 ![truck] Its best brand is leaving ;; Outside
--- @more
# More signs of each kind
table tight Kind of sign | Look for
- @m1 A bad trend | Cash going out faster than it comes in, or weak ratios
- @m2 Money trouble | A missed loan payment, or suppliers who want cash on delivery
- @m3 Inside | A company that rides on one project
- @m4 Outside | A lost customer, license, or patent, or a big lawsuit
text @sum No single sign settles it. You weigh them **together**.
```

How did we get worried about Koala? We didn't go looking. We were just doing the audit. [s1] The income statements show three years of losses. That's a bad trend. [s2] The loan agreement gives us the date in November. That's money trouble. [s3] The minutes talk about a strike at the warehouse, a problem inside the company. [s4] And in January, the brand that sells best told Koala that it's leaving. That one comes from outside. [more] Those are the four kinds of signs, and the exam has more of each. [m1] For trends, look for cash going out faster than it comes in. [m2] For money trouble, a missed loan payment, or suppliers that stop giving credit, and want cash on delivery. They're the ones who know if a company pays on time. [m3] Inside, a company that depends on one project. [m4] And outside, losing a big customer, a license, or a patent, or getting sued. [sum] No single one of them settles it. Plenty of healthy companies lose money for a year. You put them together, and ask one question: is it probable that the company won't be able to pay what it owes, when it's due, in the next year? If it is, there's substantial doubt.

## Follow the cash (cash)

```screen
# The cash runs out in November
chart h=640 x=0..12 y=-400000..1000000:200000 $ xt="0 March 15, 4 July 15, 8 November 15, 12 March 15"
- @zero hline gray 0
- @l1 line dark 0,900000 8,340000 dur=2.4
- @l2 line green 8,340000 8,-60000
- @l3 line green 8,-60000 12,-340000 dur=1.6
- @beg dot dark 0,900000 at=0.25,960000 ;; $900,000
- @due dot dark 8,340000 at=8.25,500000 ;; The loan comes due
- @short dot green 12,-340000 at=9.1,-370000 ;; $340,000 short
```

So we draw it. [beg] Koala has $900,000 on March 15, [l1] and it loses $70,000 a month. By November 15, eight months later, it's down to $340,000. [due] And that's the day that the loan comes due. [l2] Koala owes $400,000, and it doesn't have it. [zero] The line goes through zero. [l3] Four months after that, at the end of our year, [short] it would be $340,000 short. That's well inside the period, for us, and for the PCAOB. So the signs do raise substantial doubt. But we aren't finished, because Koala's management has some plans.

## Will the plans work? (plans)

```screen
# A plan has to be likely to happen, and to be enough
cards h=330
- @p1 ![bank] Extend the loan ;; The bank is thinking it over ;; @a1 It does not count
- @p2 ![sale] Sell a store ;; For sale a year, and no offers ;; @a2 It does not count
- @p3 ![owner] The owner pays in ;; A signed letter for $400,000 ;; @a3 ==@a3 It counts==
--- @done
# Two tests for the owner's promise
table The question | What we found
- @t1 Does she mean it? | A signed letter: $400,000, by October 15
- @t2 Can she do it? | $1,000,000 in shares, not pledged to anyone
eq @b1 -$340,000 | @b2 + $400,000 | @b3 = [g:**$60,000 left**]
```

A plan only helps if it passes two tests. It has to be probable that the plan will really happen. And it has to be probable that it's enough to get the company through the year. Koala's management has three plans. [p1] It'll ask the bank to extend the loan, and the bank is thinking it over. [a1] A talk isn't a commitment, so that doesn't count. If the bank had signed, it would. [p2] It'll sell one of its stores for $500,000. The store has been for sale for a year, and nobody has made an offer. [a2] With no buyer, you can't count on that, either. [p3] And the owner will put in $400,000. This one's different, [a3] and it's the only one that counts. [done] When an owner or a parent company promises support, look for two things. [t1] Do they mean it? She signed a letter that says she'll pay by October 15. [t2] And can they do it? She has a million dollars in shares, and she hasn't pledged them to anybody. Now, is it enough? [b1] Koala was going to be $340,000 short. [b2] With her $400,000, [b3] it has $60,000 left at the end. So this plan passes both tests.

## The same chart, twice (lift)

```screen
# Her money keeps the line above zero
chart h=640 x=0..12 y=-400000..1000000:200000 $ xt="0 March 15, 4 July 15, 8 November 15, 12 March 15"
- @old hline gray 0
- @old line gray 0,900000 8,340000 8,-60000 12,-340000 ;; Without her money
- @up line green 0,900000 7,410000 7,810000 8,740000 8,340000 12,60000 dur=3
- @left dot green 12,60000 at=10.2,330000 ;; $60,000 left
--- @but
# What if her shares were already pledged?
flow
- @w1 Does she mean it? ;; A signed letter | @w1+0.6 No > It does not count | Yes
- @w2 Can she do it? | @w3 No > It does not count | Yes
- @w4 (end) Koala makes it through the year
```

Here it is on the chart. [old] This is the cash without her money. [up] And this is the cash with it. In October, it jumps, in November, the loan is paid, [left] and at the end of our year, there's still $60,000. So her plan takes the doubt away. It's thin, but probable is the test, not comfortable. [but] Now change one fact. Say that her shares were already pledged for another loan. [w1] She still means it. [w2] But she can't sell those shares, [w3] so her letter doesn't count, and the substantial doubt is back. [w4] A promise only helps when there's money behind it. Whatever we decide, we get management's plans in writing, in the representation letter, and we tell the board what we found.

## Kodak, and the word "probable" (kodak)

```screen
# Kodak had a plan, and it still did not count
[left 42]
image film 6:5 w=620
[right]
table Kodak, 2025 |
- @k1 August 11 | Substantial doubt
- @k2 The plan | Pay off debt with extra pension money
- @k3 The problem | "Not solely within Kodak's control"
- @k4 November 6 | "Going Concern Fully Resolved"
small @k1 From Kodak's second and third quarter results
```

Here's how strict that word "probable" is, in real life. In August 2025, Kodak, the film and camera company, had $155 million in cash, and a lot of debt to deal with. [k2] It had a plan, too. There was extra money in its pension plan, and it would use that to pay off debt, and refinance the rest. [k3] But parts of that plan were up to other people. So Kodak said that its plans were, quote, "not solely within Kodak's control," and that meant they weren't probable under U.S. GAAP. [k1] It had to report substantial doubt. Management believed in the plan, and it still didn't count. [k4] And three months later, Kodak reported that the problem was fully resolved. So remember what this warning is. It isn't a prediction that the company will fail. WeWork did. Kodak didn't.

## What the notes have to say (notes)

```screen
# Management discloses it, either way
table The note covers | Plans fix it | Doubt remains
- @n1 What caused the doubt | Yes | Yes
- @n2 How serious management thinks it is | Yes | Yes
- @n3 Management's plans | Yes | Yes
- @n4 (hl@n5) A statement that there is **substantial doubt** | @n4 No | @n5 Yes
```

Now, who tells the readers? Management goes first, in the notes. And here's what people miss. Even when the plans take the doubt away, like the owner's money does for Koala, there's still something to disclose. [n1] The note says what caused the doubt, [n2] how serious management thinks it is, [n3] and what the plans are. [n4] If the plans fix the problem, that's all. The note doesn't say there's substantial doubt, because there isn't any now. [n5] If the plans don't fix it, the note has to say so, in those words.

## What the report says (report)

```screen
# If the doubt remains, the report says so
[left 62]
doc Substantial Doubt About the Company's Ability to Continue as a Going Concern
- @d2 (hl@words) ...substantial doubt exists about the
- @d2+0.2 (hl@words+0.4) Company's ability to continue as a
- @d2+0.4 (hl@words+0.7) going concern...
- @d3 Our opinion is not modified with respect
- @d3+0.2 to this matter.
[right]
note @clean The opinion is clean ;; This is a separate section
note @must Two phrases it must use ;; And no "may" or "if"
```

Then comes the auditor's report. Say that the doubt is still there. [clean] Here's the surprise. If the note explains the problem properly, [d3] our opinion isn't modified. The numbers are right, and the readers have been told. We add a separate section, with its own heading, that points to the note. [d2] And it has to use two phrases: [words] "substantial doubt," and "going concern." [must] No softer words, like "it may be unable to continue if it doesn't find a lender." For a public company, it's a paragraph right after the opinion, and the opinion is just as clean.

## Other ways it can end (ends)

```screen
# Five more endings
table tight What we conclude | Our report
- @e2 Doubt, and the note does not say so | Qualified or adverse
- @e3 The plans take the doubt away | Unmodified, and no section
- @e4 It cannot stay in business, but its statements say it can | Adverse
- @e5 We cannot get enough evidence | Qualified, or a disclaimer
- @e6 Last year's doubt is gone | Last year's section is not repeated
note @liq When a company is about to close ;; Its statements move to the liquidation basis, and this section no longer applies
```

That was one ending. There are others, and the exam likes them. [e2] If the doubt is real, and the note doesn't say so, that breaks GAAP, and the opinion is qualified or adverse. [e3] If the plans take the doubt away, there's no section. But we still check the note. [e4] If Koala can't stay in business at all, but its statements act as if it can, that's adverse. [e5] If we can't get enough evidence, it's a limit on our work, so it's qualified, or a disclaimer. [e6] And if there was doubt last year, and it's gone this year, last year's section isn't repeated, even when both years are in the report. [liq] There's one more. When a company is about to close for good, it stops using the going concern basis, and its statements show what it expects to collect and pay as it shuts down.

## The whole thing on one screen (recap)

```screen
# From the signs to the report
recap
- @r1 The signs | Weigh them together
- @r2 The period | A year from the date they are available
- @r3 The doubt | It probably cannot pay its debts
- @r4 The plans | Likely to happen, and enough
- @r5 The notes | The cause and the plans, either way
- @r6 The report | A clean opinion, and one more section
```

So, for a company like Koala. [r1] Weigh the signs together. [r2] Look one year ahead from the day that the statements are available. For a public company, the auditor's year starts at the balance sheet. [r3] There's substantial doubt if it's probable that the company can't pay its debts as they come due. [r4] A plan only counts if it's likely to happen, and likely to be enough. [r5] The notes explain the cause and the plans, either way. [r6] And if the doubt is still there, and the notes say so, the opinion stays clean, with one more section.

## Where to go next (outro)

So the numbers can all be right, and there can still be something that you have to say. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, it's management's turn to put something in writing, and our letter comes back with changes. [date] See you there.
