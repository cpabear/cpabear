---
number: 6.1
title: Who may file // a consolidated return
subtitle: Six companies, and only some of them fit
bear: high-five
---

## Two returns, or one (hook)

```screen
[left 42]
image bakery 1:1 w=430
[right]
# One loss, and $63,000 of tax
table tight 2026 | Two returns | One return
- @k Koala Inc. | $500,000 | $500,000
- @b Bakery's loss | @b1 0 | @b2 (300,000)
- (total) @t1 Taxed now | $500,000 | @t2 $200,000
- @x1 Tax at 21% | $105,000 | @x2 ==@x2+0.8 $42,000==
```

[k] Koala Inc. makes $500,000 in 2026. It also owns a bakery, and the bakery is a separate corporation. [b] The bakery's new, and it loses $300,000. If they file two returns, [b1] that loss just sits there, waiting for a better year. [t1] So Koala pays tax on the full $500,000, [x1] and that's $105,000. But what if they file one return, together? [b2] Now the loss comes off right away. [t2] They're taxed on $200,000, [x2] and they owe $42,000. That's $63,000 less this year. It's called a consolidated return, and not every company can be on one. [title] In this video, we'll look at six companies in one family, and work out which ones belong. Then we'll see what they're signing up for, because it's hard to undo.

## The family (family)

```screen
# Six companies, and one person at the top
svg h=640
<path data-at="k" d="M840 126V152H560V178" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="c" d="M840 126V152H1510V178" fill="none" stroke="var(--quiet)" stroke-width="3" />
<g data-at="a"><icon name="user-round" x="840" y="0" size="60" /><text x="840" y="110" text-anchor="middle" font-weight="500">Ana</text></g>
<g data-at="k"><icon name="building-2" x="560" y="196" size="60" /><text x="560" y="306" text-anchor="middle" font-weight="500">Koala Inc.</text><text class="ax" x="536" y="176" text-anchor="end">100%</text></g>
<g data-at="c"><icon name="coffee" x="1510" y="196" size="60" /><text x="1510" y="306" text-anchor="middle" font-weight="500">The cafe</text><text class="ax" x="1534" y="176">100%</text></g>
<path data-at="b" d="M560 326V394H140V462" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="t" d="M560 326V462M192 510H508" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="s" d="M560 326V394H1000V462" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path data-at="n" d="M560 326V394H1510V462" fill="none" stroke="var(--quiet)" stroke-width="3" />
<g data-at="b"><icon name="croissant" x="140" y="480" size="60" /><text x="140" y="590" text-anchor="middle" font-weight="500">The bakery</text><text class="ax" x="164" y="444">100%</text></g>
<g data-at="t"><icon name="truck" x="560" y="480" size="60" /><text x="560" y="590" text-anchor="middle" font-weight="500">The trucks</text><text class="ax" x="584" y="444">50%</text><text class="ax" x="350" y="490" text-anchor="middle">40%</text></g>
<g data-at="s"><icon name="store" x="1000" y="480" size="60" /><text x="1000" y="590" text-anchor="middle" font-weight="500">The shops</text><text class="ax" x="1024" y="444">85% votes, 70% value</text></g>
<g data-at="n"><icon name="globe" x="1510" y="480" size="60" /><text x="1510" y="590" text-anchor="middle" font-weight="500">Koala Spain</text><text class="ax" x="1534" y="444">100%</text></g>
```

[a] Ana is at the top. She's a person. [k] She owns Koala Inc., [c] and she owns a cafe, which is its own corporation. Koala has a piece of four more. [b] It owns all of the bakery. [t] It owns 50% of a trucking company, and the bakery owns another 40% of it. [s] Then there's a chain of shops. Koala has 85% of the votes there, but only 70% of the value. [n] And last, there's Koala Spain. Koala owns all of that one, and it's a Spanish corporation. So who can be on Koala's return?

## The 80% test (rule)

```screen
# It takes 80% of the votes, and 80% of the value
[left 66]
stack max=100 Koala's votes in the shops
- @v1 gray 85 85%
- (mark) @v 80 80%
stack max=100 Koala's share of their value
- @w1 green 70 70%
- (mark) @w 80 80%
[right]
image oven 1:1 w=370
--- @add
# Shares held inside the group add up
[left 66]
stack max=100 Who owns the trucking company?
- @j1 gray 50 50% ;; Koala Inc.
- @j2 green 40 40% ;; The bakery
- @j3 (hatch) 10 10% ;; Outsiders
- (mark) @j4 80 80%
text @pre Plain preferred stock that can't vote ==@pre+1.2 doesn't count at all==
[right]
image two-books 1:1 w=370
```

Here's the test. You need a parent at the top, and it has to be a corporation. For each company below it, the group needs [v] at least 80% of the votes, [w] and at least 80% of the value. Both. So try it on the shops. [v1] 85% of the votes is plenty. [w1] But 70% of the value isn't enough, so the shops don't pass. [add] The trucking company looks worse at first. Nobody owns 80% of it. [j1] Koala has half. [j2] But the bakery has 40%, and the bakery's already in the group. So its shares count, too. [j4] Together, that's 90%, [j3] and it doesn't matter that outsiders have the rest. [pre] One more thing. Some companies have plain preferred stock, with a fixed dividend and payoff, no vote, and no way to turn it into common. Leave that out when you count.

## Who is in (sort)

```screen
# Three of the six can file together
svg h=640
<path d="M840 126V152H560V178" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path d="M840 126V152H1510V178" fill="none" stroke="var(--quiet)" stroke-width="3" />
<g><icon name="user-round" x="840" y="0" size="60" /><text x="840" y="110" text-anchor="middle" font-weight="500">Ana</text></g>
<g><icon name="building-2" x="560" y="196" size="60" /><text x="560" y="306" text-anchor="middle" font-weight="500">Koala Inc.</text><text class="ax" x="536" y="176" text-anchor="end">100%</text></g>
<g><icon name="coffee" x="1510" y="196" size="60" /><text x="1510" y="306" text-anchor="middle" font-weight="500">The cafe</text><text class="ax" x="1534" y="176">100%</text></g>
<path d="M560 326V394H140V462" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path d="M560 326V462M192 510H508" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path d="M560 326V394H1000V462" fill="none" stroke="var(--quiet)" stroke-width="3" />
<path d="M560 326V394H1510V462" fill="none" stroke="var(--quiet)" stroke-width="3" />
<g><icon name="croissant" x="140" y="480" size="60" /><text x="140" y="590" text-anchor="middle" font-weight="500">The bakery</text><text class="ax" x="164" y="444">100%</text></g>
<g><icon name="truck" x="560" y="480" size="60" /><text x="560" y="590" text-anchor="middle" font-weight="500">The trucks</text><text class="ax" x="584" y="444">50%</text><text class="ax" x="350" y="490" text-anchor="middle">40%</text></g>
<g><icon name="store" x="1000" y="480" size="60" /><text x="1000" y="590" text-anchor="middle" font-weight="500">The shops</text><text class="ax" x="1024" y="444">85% votes, 70% value</text></g>
<g><icon name="globe" x="1510" y="480" size="60" /><text x="1510" y="590" text-anchor="middle" font-weight="500">Koala Spain</text><text class="ax" x="1534" y="444">100%</text></g>
<g data-at="kk!" data-fx="fade"><icon name="building-2" x="560" y="196" size="60" class="green" /></g>
<g data-at="bb!" data-fx="fade"><icon name="croissant" x="140" y="480" size="60" class="green" /><text class="ax" x="140" y="638" text-anchor="middle">In</text></g>
<g data-at="tt!" data-fx="fade"><icon name="truck" x="560" y="480" size="60" class="green" /><text class="ax" x="560" y="638" text-anchor="middle">In, at 90%</text></g>
<g data-at="ss!" data-fx="fade"><text class="ax" x="1000" y="638" text-anchor="middle">Out, for now</text></g>
<g data-at="nn!" data-fx="fade"><text class="ax" x="1510" y="638" text-anchor="middle">Out: foreign</text></g>
<g data-at="pp!" data-fx="fade"><text class="ax" x="888" y="46">A person, not a parent</text></g>
<g data-at="cc!" data-fx="fade"><text class="ax" x="1510" y="354" text-anchor="middle">Out</text></g>
```

Now go back to the family. [kk] Koala Inc. is the parent. [bb] The bakery is in, at 100%. [tt] The trucks are in, at 90%. [ss] The shops are out, for now. What about Koala Spain? Koala owns every share. [nn] But a foreign corporation can't be on the return, no matter how much of it you own. The same goes for S corporations, tax-exempt organizations, and real estate investment trusts. And then the cafe. Ana owns all of it, and she owns all of Koala. [pp] But Ana is a person, not a corporation, so what she owns doesn't count. [cc] The cafe files by itself. The exam likes that one. Two companies with the same owner are brother and sister, and there's no parent. So it's three: Koala, the bakery, and the trucks.

## Two forms (forms)

```screen
# One form every year, and one form once
[left 50]
doc Form 851 ;; Who is in the group
- @f1 Koala Inc. | Parent
- @f2 The bakery | 100%
- @f3 The trucks | 90%
[right]
doc Form 1122 ;; A subsidiary's consent
- @g1 The bakery | Signed
- @g2 The trucks | Signed
--- @next
# Only the list goes in again
[left 70]
table Attached to Form 1120 | 2026, the first year | 2027
- @h1 Form 851 | Yes | Yes
- @h2 Form 1122 | One for each subsidiary | @h3 None
[right]
image foreign-tax-baskets 1:1 w=340
```

How do they elect it? They just do it. Koala files one Form 1120 for everybody, by its own due date, with extensions. After that date, they can't take it back. Two forms go with it. [f1] Form 851 is the list of who's in the group, [f2] and how much of each one [f3] the group owns. [g1] The other is Form 1122, and that's a consent. [g2] Each subsidiary signs one. Does Koala sign one, too? No. The parent consents by filing the return. [next] Now jump ahead a year. [h1] The list goes in again, because Form 851 goes with the return every year. [h2] But a consent is only for the first year. [h3] In 2027, nobody signs one, not even a company that joins that year.

## What they signed up for (commit)

```screen
# It is easy to get in, and hard to get out
[left 64]
list numbers
- @c1 Keep filing together ;; Until the IRS lets them stop
- @c2 Nobody is left out ;; Every company that fits is in
- @c3 One tax year ;; The parent's
- @c4 One voice with the IRS ;; The parent's, too
[right]
image globe 1:1 w=380
--- @irs
# How much can the IRS take from the trucks?
[left 66]
stack max=90 The group owes $90,000 more for 2026
- @o2 gray 81 $81,000 ;; Everybody else
- @o1 green 9 $9,000 ;; The trucks
text @all! ==@all+0.6 All $90,000==, because each member owes the whole tax
[right]
image passport 1:1 w=370
```

So what have they agreed to? [c1] They have to keep filing together, until the IRS gives them permission to stop, and it needs a good reason. [c2] Nobody can be left out. If a company passes the test, it's on the return, even if it would rather save its loss for itself. [c3] Everyone uses the parent's tax year, [c4] and the parent does all of the talking with the IRS. Then there's the big one. [irs] Say that the IRS looks at 2026, and the group owes $90,000 more. [o2] The members have an agreement among themselves, [o1] and the trucking company only pays 10% of any tax. So how much can the IRS collect from the trucking company? [pause 1.5] [all] All of it. Every company that was a member at any time in the year owes the entire tax. Their agreement only matters between themselves.

## The shops join (join)

```screen
# On June 30, 2027, the shops pass the test
timeline 0..12
- @s1 span gray 0..6 Its own return
- @j 6 June 30 ;; Koala buys more stock
- @s2 span green 6..12 The group's return
table tight The shops' 2027 income | Its own | The group's
- @r1 What it really earned | $46,000 | $100,000
- @r2 Or spread it, at $400 a day | 72,400 | 73,600
small @r3 A gain on selling a building is never spread
```

The next summer, Koala buys more stock in the shops. [j] On June 30, 2027, it gets past 80% on both tests. So now they're in. A company joins at the end of the day, and that splits its year in two. [s1] The first half goes on its own return. [s2] From July 1, it's on the group's return. But how much income goes on each one? [r1] Normally you close the books that day, and use the real numbers. [r2] Since the shops already use the calendar year, there's another choice. They can spread the year's ordinary income evenly, by the day. [r3] Some things never get spread, though. If they sell a building, that gain belongs to the day of the sale.

## The old loss (old)

```screen
# An old loss can't roam the group
stack max=700 The group's 2027 income: $700,000
- @g gray 600 $600,000 ;; Everybody else
- @s green 100 $100,000 ;; The shops
stack @z max=700 The shops' loss from 2024: $250,000
- @q2 green 80 $80,000 ;; Used
- @w (hatch) 170 $170,000 ;; Waits
--- @lim
# Only one of the two limits applies
table How the shops joined | The limit on the old loss
- @l1 Koala went from 70% to 85% | @l1b SRLY
- @l2 If Koala bought them all at once | @l2b Section 382
```

The shops bring something else with them. [z] They still have $250,000 left from a loss in 2024. Can the group use that? If it could, everybody would go shopping for companies with old losses. So there's a limit. [g] The group makes $700,000 this year, [s] but only $100,000 of that comes from the shops, and that's the only income that the old loss can touch. The usual 80% limit applies to it, too. [q2] So the group deducts $80,000, [w] and the other $170,000 waits for the shops to earn more. It's called the {SRLY|surly} rule, because the loss is from a separate return limitation year. [lim] And what about the limit from the last video, {Section 382|Section three eighty-two}? That one needs the ownership to move by more than 50 points, [l1] and Koala only went from 70% to 85%. [l1b] So here, it's just {SRLY|surly}. [l2] If Koala had bought all of the shops at once, [l2b] it'd be the other way around. {Section 382|Section three eighty-two} would apply, and {SRLY|surly} wouldn't.

## The whole thing (recap)

```screen
# Who is in, and what comes with it
recap
- @r1 The parent | @r1b A corporation, never a person
- @r2 Every other member | @r2b 80% of the votes and the value
- @r3 Never in | @r3b Foreign and S corporations
- @r4 The forms | @r4b 851 every year, and 1122 once
- @r5 The tax | @r5b Each member owes all of it
- @r6 An old loss | @r6b Its own income, or Section 382
```

So let's put it together. [r1] [r1b] The parent is a corporation, not a person. [r2] [r2b] Everyone else needs 80% of the votes and 80% of the value, held inside the group. [r3] [r3b] Foreign corporations and S corporations are never in. [r4] [r4b] Form 851 goes in every year, and Form 1122 only once. [r5] [r5b] Each member owes the whole tax. [r6] [r6b] And unless {Section 382|Section three eighty-two} takes over, an old loss only comes off its own company's income.

## One from the book (question)

Here's one from the chapter. It's a parent with two subsidiaries, and it's their first year together. You just have to pick the forms. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The first year needs both
[left 46]
table Form | Who it's for
- @a1 851 | The whole group
- @a2 1122 | Cub Supply
- @a3 1122 | Kodiak Realty
[right]
answers
- @ok Form 851, plus Form 1122 for each subsidiary
- @x1 Form 851 only ;; Leaves out the consents
- @x2 Form 1122 for each subsidiary only ;; Leaves out the list of members
- @x3 Form 851, plus Form 1122 for each of the three corporations ;; The parent never signs one
```

[a1] Form 851 goes with every consolidated return, so it's here. [a2] And it's the first year, so each subsidiary has to consent. That's one Form 1122 for Cub Supply, [a3] and one for Kodiak Realty. [ok] So it's Form 851, plus Form 1122 for each subsidiary. [x1] Form 851 by itself would be right next year, but not this year. [x2] The two consents by themselves leave out the list of members. [x3] And three consents is one too many, because Bear Co. is the parent. It consents when it files the return.

## Where to go next (outro)

So before you add up anybody's income, draw the chart, and count the shares. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where a company joins in the middle of the year. [next] In the next video, Koala sells some land to one of its own subsidiaries. There's a gain, and nobody pays tax on it, at least for a while. [date] See you there.
