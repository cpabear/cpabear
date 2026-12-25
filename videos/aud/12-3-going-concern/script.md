---
number: 12.3
title: Going concern: // will it last another year?
subtitle: From a falling cash balance to the words in the report
bear: piggy
question: MCQ-AUD-00838
links: Going Concern: the chapter, practice questions, and simulations
---

## Nothing is wrong with the numbers (hook)

```screen
# Every number checks out
[left 54]
image store 4:3 ;; The owner of a small outdoor gear store switching off the lights at closing time, half the shelves empty, seen from the street at dusk
[right]
table tight Koala Inc. |
- @cash Cash today | $900,000
- @loss Lost each month | $70,000
- @loan November loan | $400,000
text @say What does our report say?
```

Koala Inc. sells tents and hiking boots. We've finished its audit, and every number checks out. [cash] Today is March 15, and it has $900,000 in the bank. But look a little longer. [loss] It loses about $70,000 a month. [loan] And in November, it has to pay back a loan of $400,000. The numbers are right, and the company might not live through the year. [say] So what does an auditor say about that? [title] In this video, we'll follow Koala's cash month by month, test the plans that are supposed to save it, and end with the words that go in the report.

## How far ahead we look (window)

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

First, how far do we look ahead? Statements assume that a company will stay in business, and pay its debts as they come due. That's what going concern means. Nobody can promise that forever, so there's a limit. [ye] The balance sheet date is December 31, Year 1. [av] Koala's statements will be available to be issued on March 15. [gs] Koala isn't a public company, so its management looks one year ahead from there, and so do we, [mar] to March 15 of Year 3. [is] For a public company, the PCAOB starts the auditor's clock at the balance sheet date, and it stops within one year. [dec] That's December 31, Year 2. [gaap] But the company's own management still uses the longer period, because that's GAAP. So on the exam, look for two things: is it public, and which day do you count from?

## What made us look (signs)

```screen
# The signs turned up in our other work
table Where we saw it | What it said | Kind of sign
- @s1 The income statements | Three years of losses | @k A bad trend
- @s2 The loan agreement | $400,000 due in November | @k+0.7 Money trouble
- @s3 The minutes | A strike at the warehouse | @k+1.6 Inside
- @s4 A letter in January | Its best brand is leaving | @k+2.6 Outside
text @sum No single sign settles it. We weigh them **together**.
```

How did we get worried about Koala? We were just doing the audit. [s1] The income statements show three years of losses. [s2] The loan agreement gives us the date in November. [s3] The minutes talk about a strike at the warehouse. [s4] And in January, the brand that sells best told Koala that it's leaving. [k] So that's a bad trend, money trouble, a problem inside, and a problem outside. Those are the four kinds of signs that you'll see on the exam. [sum] And no single one of them settles it. Plenty of companies lose money, or owe money. We put them together, and ask one question: is it probable that Koala won't be able to pay what it owes, when it's due, in the next year? If it is, there's substantial doubt.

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
# Which of these plans would you count?
[left 72]
table tight Plan | What we find
- @p1 Extend the loan | <The bank is thinking it over
- @p2 Sell a store | <No buyer in a year
- @p3 The owner pays in | <A signed letter for $400,000
- @p4 (quiet) What she has | <$1,000,000 in shares
[right]
countdown
--- @done
# It has to be likely to happen, and to be enough
table Plan | Will it happen? | Is it enough?
- @r1 Extend the loan | @a1 No agreement | 
- @r2 Sell a store | @a2 No buyer | 
- @r3 The owner's money | @a3 She has promised, and she can | @b3 $60,000 left in March
text @rule Both have to be **probable**
```

A plan only helps if it passes two tests. It has to be probable that the plan will really happen. And it has to be probable that it's enough to get Koala through the year. Management has three plans. [p1] It'll ask the bank to extend the loan, and the bank is thinking it over. [p2] It'll sell one of its stores for $500,000. The store has been for sale for a year, and nobody has made an offer. [p3] And the owner will put in $400,000. She signed a letter that says so, and she'll pay by October 15. [p4] We looked at her finances, too. She has a million dollars in shares, and she hasn't pledged them to anybody. Which of these would you count? [stop] Stop the video here, and work it out. [pause 8] [done] Let's see. [r1] The bank hasn't agreed to anything. [a1] A talk isn't a commitment. [r2] The store has no buyer, [a2] so we can't count on that, either. [r3] The owner is different. When somebody promises support, look for two things: that they mean it, and that they can do it. [a3] Her letter shows the first, and her shares show the second. [b3] Now, is it enough? Koala was going to be $340,000 short. With her $400,000, it has $60,000 left at the end. [rule] So this plan passes both tests.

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
--- @ends
# Four ways it can end
table What we conclude | Our opinion
- @e1 Doubt, and the note explains it | Unmodified, with this section
- @e2 Doubt, and the note does not | Qualified or adverse
- @e3 The plans take the doubt away | Unmodified, and no section
- @e4 It cannot stay in business | Adverse, if the statements say it can
```

So say that the doubt is still there. What goes in the report? [clean] Here's the surprise. If Koala's note explains the problem properly, [d3] our opinion isn't modified. The numbers are right, and the readers have been told. We add a separate section, with its own heading, that points to the note. [d2] And it has to use two phrases: [words] "substantial doubt," and "going concern." [must] No softer words, like "it may be unable to continue if it doesn't find a lender." For a public company, it's a paragraph right after the opinion, and the opinion is just as clean. [ends] Then there are the other endings. [e1] That was the first one. [e2] If the doubt is real, and the note doesn't say so, that breaks GAAP, and the opinion is qualified or adverse. [e3] If the plans take the doubt away, there's no section. But we still check the note, because it has to describe the problem, and the plan that solved it. [e4] And if Koala can't stay in business at all, but its statements act as if it can, that's adverse.

## The whole thing (recap)

```screen
# From the signs to the report
recap
- @r1 The signs | Weigh them together
- @r2 The period | A year from the date they are available
- @r3 The doubt | It probably cannot pay its debts
- @r4 The plans | Likely to happen, and enough
- @r5 The report | A clean opinion, and one more section
```

So, for a company like Koala. [r1] Weigh the signs together. [r2] Look one year ahead from the day that the statements are available. For a public company, our year starts at the balance sheet. [r3] There's substantial doubt if it's probable that the company can't pay its debts as they come due. [r4] A plan only counts if it's likely to happen, and likely to be enough. [r5] And if the doubt is still there, and the note says so, the opinion stays clean, with one more section.

## One from the book (question)

Now one from the book. It's about signs. Four things happened at Polar Inc., and three of them can happen at a healthy company. Look for the one that says Polar may not be able to pay its bills. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who has stopped trusting Polar?
[left 44]
table What happened | Trouble?
- @x1 A stock dividend | No
- @x2 Related party sales | No
- @x3 Research can wait | No
- @ok Suppliers want cash | [g:Yes]
[right]
answers
- @x1 Polar paid its annual dividend... ;; It uses no cash
- @x2 Polar has significant related party... ;; Normal, and disclosed
- @x3 Polar postponed a research... ;; Careful, not desperate
- @ok Polar's major suppliers...
```

[x1] A dividend paid in stock doesn't use any cash, and it doesn't mean that Polar has none. A dividend that it owes and can't pay would be a sign. [x2] Related party sales are something that we audit carefully, but they're disclosed, and they don't say that Polar can't pay its bills. [x3] Putting off a research project saves cash, and healthy companies do that every year. [ok] But look at the suppliers. They used to send the goods first, and wait for the money. Now they want cash at the door. They're the ones who know if Polar pays on time, and they've stopped giving it credit. That's the sign.

## Where to go next (outro)

So the numbers can all be right, and there can still be something that you have to say. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, it's management's turn to put something in writing, and our letter comes back with changes. [date] See you there.
