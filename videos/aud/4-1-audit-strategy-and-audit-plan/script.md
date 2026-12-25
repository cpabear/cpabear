---
number: 4.1
title: Audit strategy and audit plan: // fix last year's file
subtitle: What changed, and which paper does it go on?
bear: books
links: Planning the Audit: the chapter, practice questions, and a simulation
question: MCQ-AUD-00177
---

## Change the dates, and start? (hook)

```screen
# Last year's audit went fine. Use it again?
[left 46]
image handover 4:3 ;; A manager handing a thick binder to a young auditor, while movers behind them carry in new computers
[right]
doc Audit plan, Year 1 ;; Koala Inc.
- @cash Cash | Confirm two accounts
- @inv Inventory | Count on December 31
- (hl@bad) @cut Sales cutoff | Test 10 sales
```

It's October, and you've been put on the audit of Koala Inc., a company that makes wooden toys. Somebody hands you last year's file, and it's a good one. [cash] It says what to do about cash, [inv] about inventory, [cut] and about sales at the end of the year. So can you change the dates, and start? Look at that last line. [bad] It says to test 10 sales. What it doesn't say is that last year, 3 of those 10 were recorded in the wrong year. [title] In this video, we'll go through last year's file and fix what doesn't fit anymore. And we'll put each change on the right paper, because there are two of them, and the exam will ask you which is which.

## Two papers (papers)

```screen
# One paper sets the direction, and one lists the work
svg h=490
<rect x="0" y="0" width="800" height="470" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="880" y="0" width="800" height="470" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text data-at="strat" x="40" y="70" font-weight="500">Overall audit strategy</text><path class="gr" d="M40 104H760" />
<text data-at="plan" x="920" y="70" font-weight="500">Audit plan</text><path class="gr" d="M920 104H1640" />
<text data-at="s1" x="40" y="178">Scope</text><text data-at="s1" x="255" y="178">Koala</text>
<text data-at="s2" x="40" y="254">Dates</text><text data-at="s2" x="255" y="254">Report due March 15</text>
<text data-at="s3" x="40" y="330">Focus</text><text data-at="s3" x="255" y="330">Inventory</text>
<text data-at="s4" x="40" y="406">Team</text><text data-at="s4" x="255" y="406">Three people</text>
<text data-at="p1" x="920" y="178">Cash</text><text data-at="p1" x="1160" y="178">Confirm two accounts</text>
<text data-at="p2" x="920" y="254">Inventory</text><text data-at="p2" x="1160" y="254">Count on December 31</text>
<text data-at="p3" x="920" y="330">Sales cutoff</text><text data-at="p3" x="1160" y="330">Test 10 sales</text>
</g>
[left 50]
note @sdt Scope, timing, and direction ;; Of the whole audit
[right]
note @nte Nature, timing, and extent ;; Of each procedure
```

[strat] The first paper is the overall audit strategy. [s1] Which companies are we auditing? [s2] When is the report due? [s3] Where do we need to be careful? [s4] And who's on the team? [sdt] So it sets the scope, the timing, and the direction of the whole audit. [plan] The second is the audit plan, and that's the work itself. [p1] It says what to do, [p2] when to do it, [p3] and how much of it to do. Think of a road trip. The strategy is where you're going, when you have to be there, and who's driving. The plan is the directions, turn by turn. [nte] And the standards have three words for what's in the directions: the nature, the timing, and the extent of each procedure. The strategy comes first, since you can't write directions until you know where you're going.

## What is different? (changed)

```screen
# Ask what is different this year
timeline 0..12
- @last 1.5 February ;; We find 3 sales in the wrong year
- @sys 4.3 May 1 ;; Koala gets // a new system
- @cub 7.1 August 1 ;; Koala buys Cub Toys
- @now 9.9 October ;; You open the file
note @same And ask what did not change ;; Koala has the same bank, and the same two accounts.
```

Before we copy anything, we ask one question. What's different this year? [last] Well, there's what we found in February, those 3 sales in the wrong year. [sys] In May, Koala moved to a new accounting system. [cub] In August, it bought another toy company, called Cub Toys. [now] And last year's file doesn't know about any of it. So those are the things to look for: old mistakes, new systems, and companies that were bought or sold. Add new accounting standards, and key people who came or left. [same] And some things stayed the same. Koala still has one bank and two accounts, so that part of the plan can stay just as it is.

## The new system (system)

```screen
# One change, and four additions
svg h=550
<rect x="0" y="0" width="800" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="880" y="0" width="800" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">Overall audit strategy</text><path class="gr" d="M40 104H760" />
<text x="920" y="70" font-weight="500">Audit plan</text><path class="gr" d="M920 104H1640" />
<text class="ax" x="40" y="178">Scope</text><text class="ax" x="255" y="178">Koala</text>
<text class="ax" x="40" y="254">Dates</text><text class="ax" x="255" y="254">Report due March 15</text>
<text class="ax" x="40" y="330">Focus</text><text class="ax" x="255" y="330">Inventory</text><text data-at="foc" x="421" y="330">, new system</text>
<text class="ax" x="40" y="406">Team</text><text class="ax" x="255" y="406">Three people</text><text data-at="ppl" x="474" y="406">, an IT specialist</text>
<text class="ax" x="920" y="178">Cash</text><text class="ax" x="1160" y="178">Confirm two accounts</text>
<text class="ax" x="920" y="254">Inventory</text><text class="ax" x="1160" y="254">Count</text><text class="ax" x="1269" y="254">on December 31</text>
<text class="ax" x="920" y="330">Sales cutoff</text><text class="ax" x="1160" y="330">Test</text><text class="ax" x="1236" y="330">10</text><text class="ax" x="1282" y="330">sales</text>
<text data-at="cmp" x="920" y="406">New system</text><text data-at="cmp" x="1160" y="406">Match old and new balances</text>
<text data-at="walk" x="920" y="482">Purchasing</text><text data-at="walk" x="1160" y="482">Walk one purchase through</text>
</g>
[left 50]
note @dec Two decisions ;; About the whole audit
[right]
note @pro Two procedures ;; For somebody to do
```

Let's take the new system first. A lot can go wrong when a company moves its books, [foc] so it goes on the strategy, under focus. And nobody on our team is an expert in systems, [ppl] so we'll bring in an IT specialist. [dec] Those are two decisions about the audit. But they don't tell anybody what to do on Monday morning. That's the plan's job. [cmp] Somebody has to match the balances in the old system with the ones that landed in the new one. [walk] And somebody has to walk one purchase through the new system, to see how it works now. [pro] So those are procedures, and they go in the plan. One change, and it touched both papers.

## Cub Toys and the sales (rest)

```screen
# Black is new, and gray can stay
svg h=550
<rect x="0" y="0" width="800" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="880" y="0" width="800" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">Overall audit strategy</text><path class="gr" d="M40 104H760" />
<text x="920" y="70" font-weight="500">Audit plan</text><path class="gr" d="M920 104H1640" />
<text class="ax" x="40" y="178">Scope</text><text class="ax" x="255" y="178">Koala</text><text data-at="sco" x="357" y="178">and Cub Toys</text>
<text class="ax" x="40" y="254">Dates</text><text class="ax" x="255" y="254">Report due March 15</text>
<text class="ax" x="40" y="330">Focus</text><text class="ax" x="255" y="330">Inventory</text><text class="ax" x="421" y="330">, new system</text><text data-at="foc2" x="633" y="330">, cutoff</text>
<text class="ax" x="40" y="406">Team</text><text class="ax" x="255" y="406">Three people</text><text class="ax" x="474" y="406">, an IT specialist</text>
<text class="ax" x="920" y="178">Cash</text><text class="ax" x="1160" y="178">Confirm two accounts</text>
<text class="ax" x="920" y="254">Inventory</text><text class="ax" x="1160" y="254">Count</text><text data-at="cnt" x="1269" y="254">at two warehouses</text>
<text class="ax" x="920" y="330">Sales cutoff</text><text class="ax" x="1160" y="330">Test</text><text class="ax" x="1236" y="330">10</text><text data-at="thirty" x="1292" y="330">30 sales</text>
<text class="ax" x="920" y="406">New system</text><text class="ax" x="1160" y="406">Match old and new balances</text>
<text class="ax" x="920" y="482">Purchasing</text><text class="ax" x="1160" y="482">Walk one purchase through</text>
<path data-at="ten" data-fx="fade" data-hide="1" d="M1232 319H1278" stroke="var(--text)" stroke-width="4" />
</g>
```

Next, Cub Toys. [sco] Last year, we audited one company. This year, there are two, and that's the scope. [cnt] Cub also has its own warehouse, so the plan needs a second count. And then there are the sales. [foc2] Cutoff goes on the strategy, as a place to be careful. [ten] And in the plan, 10 sales isn't enough anymore. [thirty] We'll test 30. Now look at everything that's still gray. The report is due on the same day, and the cash is in the same bank. You don't have to rewrite the whole file. You just can't roll it forward without looking.

## The word on both papers (timing)

```screen
# "Timing" is on both papers
table  | Strategy | Plan
- @a Timing | @a1 The report is due March 15 | @a2 Count on December 31
- @b Risk | @b1 Sales cutoff is a higher risk | @b2 Test 30 sales, not 10
flow
- @f1 Does it describe one procedure? | @f1y Yes > Audit plan
- @f2 (end) Overall audit strategy
```

Here's where people get caught. [a] The word "timing" is on both papers. [a1] In the strategy, it's the calendar for the whole audit. When is the report due? When do we meet with the audit committee? [a2] In the plan, it's about one procedure. When do we count the inventory? [b] Risk works the same way. [b1] The strategy says where it is, [b2] and the plan says what we do about it. So don't go by the word. [f1] Ask if it describes one procedure. [f1y] If it does, it's in the plan. [f2] If it's about the whole audit, it's strategy. And what about using a specialist? That sounds like a small detail. But it's a decision about who does the work, so it's strategy.

## You sort them (sort)

```screen
# Which paper does each one go on?
[left 62]
table tight  | For Koala's audit
- @t1 1 | <Set materiality
- @t2 2 | <Finish interim work by November 20
- @t3 3 | <Recount 15 items at Cub's warehouse
- @t4 4 | <Ask the warehouse manager about returns
[right]
countdown Strategy, or plan?
--- @done
# Asking a question is a procedure, too
table  | Why | Paper
- @a1 Set materiality | @b1 For the whole audit | @d1 Strategy
- @a2 Interim work by November 20 | @b2 A key date | @d2 Strategy
- @a3 Recount 15 items | @b3 The extent of one test | @d3 Plan
- @a4 Ask about returns | @b4 Risk assessment procedure | @d4 Plan
```

You try it. Here are four notes for Koala's file. [t1] Set materiality. [t2] Finish the interim work by November 20. [t3] Recount 15 items at Cub's warehouse. [t4] And ask the warehouse manager how returns are handled. Which ones go on the strategy, and which ones in the plan? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] Materiality [b1] is one number for all of the statements, [d1] so it's strategy. [a2] The interim date [b2] is part of the calendar, [d2] so that's strategy, too. [a3] 15 items [b3] is how much of one test to do. [d3] That's the plan. [a4] The last one is harder, since asking a question doesn't feel like a test. But it's how we learn about the business, and where the risks are. [b4] That's called a risk assessment procedure, [d4] and those go in the plan, right beside the tests.

## Count the hours (hours)

```screen
# The changes take 130 more hours
[left 60]
bridge h=520
- @h0 (start) Year 1 | 320
- @h1 System | +50
- @h2 Cub Toys | +60
- @h3 Sales | +20
- @h4 (total) Year 2 | 450
[right]
note @act Start from the real hours ;; Not from last year's budget
note @req Ask Koala for more ;; A list of what it will prepare, with a name and a due date
```

Every one of those changes takes somebody's time, so we need a time budget. [h0] Start with the hours that last year really took. For Koala, that was 320. [act] Use the real hours, not what somebody hoped for in last year's budget. [h1] Then add 50 for the new system, [h2] 60 for Cub Toys, [h3] and 20 for the sales. [h4] That's 450. [req] We also send Koala a list of what we need, with a name and a due date on every line. You'll hear people call it the {PBC|P B C} list, for "prepared by client." This year it needs something new, a schedule that shows how the balances moved from the old system to the new one.

## November (revise)

```screen
# The new system doesn't make anybody check
buckets
- @st Overall audit strategy
  - @st1 ~~@st2 Rely on Koala's check of each bill~~
  - @st3! Rely on our own tests
- @pl Audit plan
  - @pl1 ~~@pl2 Look at 20 bills~~
  - @pl3! Look at 60 bills
note @both! Neither paper is finished until the audit is ;; Update both, and keep them in the file
```

It's November now. We walk that purchase through the new system, and there's a problem. [st] Koala is supposed to check every bill before it pays. [st1] We were going to rely on that. But the new system doesn't make anybody do it. So which paper do we fix? [pause 1.5] [st2] The strategy, because we can't rely on that check anymore. [st3] We'll have to get there with our own tests. [pl] And that means the plan, too. [pl1] We were going to look at 20 bills, [pl2] and that won't be enough. [pl3] Let's say 60. [both] Planning doesn't end when the testing starts. Whenever you learn something that changes the risks, you go back and update both.

## Before you copy a file (recap)

```screen
# Fix last year's file in four steps
recap
- @r1 What is different this year? | Mistakes, systems, companies, people, rules
- @r2 Is it about the whole audit? | Overall audit strategy
- @r3 Is it about one procedure? | Audit plan: nature, timing, and extent
- @r4 Did something new come up? | Update both papers
```

So when somebody hands you last year's file, [r1] ask what's different: old mistakes, new systems, new companies, new people, new rules. [r2] If it's about the whole audit, it goes on the strategy. [r3] If it's about one procedure, it goes in the plan, with its nature, timing, and extent. [r4] And when something new comes up, even in the middle of the audit, go back to both.

## Sort one from the book (question)

Here's one from the book, about an audit of Polar Inc. You get four decisions. Three of them belong on one paper, and you want the one that belongs on the other. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one is about a single procedure
[left 42]
table Decision | What it sets
- @a Dates | Reporting objectives
- @b Specialist | Resources
- @c Locations | Scope
- (hl@d2) @d Sample size | Extent of one test
[right]
answers
- @x1 The dates for communicating... ;; A key date, so strategy
- @ok The sample size...
- @x2 The decision to use... ;; Who does the work, so strategy
- @x3 The locations and subsidiaries... ;; Scope, so strategy
```

The question wants the audit plan, so look for the one that describes a single procedure. [a] The dates for talking to the audit committee [x1] are part of the calendar for the whole audit. That's strategy. [b] Using a valuation specialist is a decision about who does the work, [x2] so that's strategy, too, even though it's only for goodwill. [c] The locations [x3] are the scope. [d] And that leaves the sample size. [d2] It's how many receivables to confirm, so it's the extent of one test. [ok] That goes in the plan.

## Where to go next (outro)

So last year's file is a good place to start. It just isn't this year's audit. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you sort the decisions for another audit. [next] In the next video, we'll look outside the company, at prices, paychecks, and recessions, and what they do to a client's numbers. [date] See you there.
