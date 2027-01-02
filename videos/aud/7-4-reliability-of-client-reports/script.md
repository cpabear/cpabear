---
number: 7.4
title: Can you rely // on this report?
subtitle: Four checks on a schedule that a computer made
bear: questions
voice: Reece
spoken: shine
links: Reliability of Data and Information: the chapter, practice questions, and simulations
---

## Is it good enough to use? (hook)

```screen
# Before you use a report, __@ti1 test the report__
[left 38]
image report 1:1 w=460
[right]
list plain
- @o1 A client gives you __@o1b lists, schedules, and spreadsheets__
- @o2 None of them is evidence // until you know that __@o2b* it is reliable__
--- @jp
# In 2021, JPMorgan Chase wanted __@ti2 to buy Frank__
logo jpmorgan-chase
[left 38]
image form 1:1 w=450
[right]
list plain
- @j1 A startup that helped students // __@j1b with aid forms__
- @j2 It said that it had // __@j2b more than 4 million customers__
--- @cnt
# An outside firm __@ti3 checked the list__
logo jpmorgan-chase
[left 38]
image checklist 1:1 w=450
[right]
list
- (v@c1) @c1 The rows: __@c1b about 4.3 million__
- (v@c2) @c2 The boxes: __@c2b all filled in__
eq @c3 So in 2021, it paid [g:__@c3b $175 million__]
--- @fk
# But were they __@ti4=yellow real people__?
logo jpmorgan-chase
[left 38]
image same-faces 1:1 w=480
[right]
columns h=300
- @f1 gray On the list | 4.3
- @f2 green Real: fewer // than 300,000 | ((@f2b=black 0.3))
small @f1 In millions, rounded. SEC press release 2023-74, April 4, 2023; U.S. sentencing memorandum, September 15, 2025
```

When a client gives you a report, you can't use it as evidence until [ti1] you've tested the report. [o1] It may be [o1b] a list, a schedule, or a spreadsheet. [o2] Before you rely on it, you have to know that [o2b] it's reliable. [jp] In 2021, JPMorgan Chase wanted [ti2] to buy Frank, [j1] a startup that helped students [j1b] fill in aid forms. [j2] Frank said that it had [j2b] more than 4 million customers. [cnt] The bank wanted proof, so an outside firm [ti3] checked the customer list. [c1] It counted the rows, and there were [c1b] about 4.3 million. [c2] It checked that the boxes were [c2b] filled in, and they were. That's what it was asked to do. [c3] So the bank paid [c3b] $175 million. [fk] But were they [ti4] real people? [f1] Most of the people on that list had been made up, with a computer. A jury found that it was fraud. [f2] The real number of customers, the SEC said, was [f2b] fewer than 300,000. So the count was right, and the list was still no good. [title] In this video, we'll ask [four] four questions about a report that an {AI|A I} tool made. We'll see [comp] if anything's missing, [acc] if anything's wrong, [auth] if it's really what the tool made, and [bias] if somebody pushed it one way. Then we'll look at [tool] the tool itself, [out] information from outside, and [query] what a filter can hide.

## Four questions to ask (four)

```screen
# Ask these about __@ti1 any report__
cards
- @q1 :list-checks: __@q1b Complete?__ ;; Is anything missing?
- @q2 :target: __@q2b Accurate?__ ;; Is anything wrong?
- @q3 :fingerprint-pattern: __@q3b Authentic?__ ;; Is it what it says it is?
- @q4 :scale: __@q4b Biased?__ ;; Did somebody shape it?
text @q4c The exam's words for the last one: // __@q4d* susceptibility to management bias__
--- @fr
# Which one did Frank's list __@ti4=yellow fail__?
table The question | Frank's list
- @u1 Complete? | __@u1b Yes__, the count agreed
- @u2 Authentic? | __@u2b=yellow* No__, most of the people // were made up
--- @pan
# Panda Industries __@ti2 runs 40 cafes__
[left 38]
image robot-reader 1:1 w=500
[right]
list plain
- @p1 It __@p1b rents__ the space for all of them
- @p2 An AI tool __@p2b read the leases__, // and made a lease schedule
- @p3 You want to use that schedule // __@p3b* as evidence__
--- @agr
# It agrees with the ledger, __@ti3 to the dollar__
[left 45]
doc Lease schedule ;; Made by the AI tool
- @g1 Leases | 40
- (hl@g2b) @g2 Lease liability | $9,000,000
[right]
doc General ledger ;; December 31, Year 2
- (hl@g3b) @g3 Lease liability | $9,000,000
[full]
text @g4 The entry __@g4b=yellow was made from the schedule__
```

It doesn't matter if a report comes from a person, a system, or an {AI|A I} tool. You ask [ti1] the same four questions. [q1] Is it [q1b] complete, or is something missing? [q2] Is it [q2b] accurate, or is something wrong? [q3] Is it [q3b] authentic, so is it really what it says it is? [q4] And is it [q4b] biased, so did somebody shape it? [q4c] The exam calls that one [q4d] susceptibility to management bias. [fr] So which one did Frank's list [ti4] fail? [u1] It was complete, [u1b] because the count agreed. [u2] But it wasn't authentic, because [u2b] most of the people on it were made up. So one good answer isn't enough. You need all four. [pan] So let's try them on a company that we made up. Panda Industries [ti2] runs 40 cafes, [p1] and it [p1b] rents the space for all of them. [p2] An {AI|A I} tool [p2b] read the leases, and put them all in one schedule. [p3] And you want to use it [p3b] as evidence. [agr] It looks good. [g1] It has 40 leases, [g2] and a lease liability of [g2b] $9 million. [g3] The ledger says [g3b] $9 million, too. It agrees [ti3] to the dollar. [g4] But somebody made that entry [g4b] from this schedule. So of course they agree. You've only checked the schedule against itself.

## Is anything missing? (comp)

```screen
# How many leases did the tool __@ti1 read__?
stack max=40 40 signed leases on file
- @s1 gray 38 __@s1b 38__ ;; Read by the tool
- @s2 green 2 __@s2b 2__ ;; Not read
list plain
- @s3 You count the contracts on file, // and compare them with __@s3b* the tool's own log__
--- @why
# Why did it __@ti2=yellow skip two__?
[left 38]
image waiting-contracts 1:1 w=490
[right]
list plain
- @w1 One was __@w1b a bad scan__
- @w2 One had __@w2b changes written by hand__
- @w3 Somebody typed those two in, // so __@w3b* all 40 are there__
--- @nev
# What if a lease was __@ti3 never on file__?
[left 38]
image bills 1:1 w=470
[right]
list
- (x@n1) @n1 The tool __@n1b=yellow can't tell you__
- (v@n2) @n2 But somebody __@n2b pays the rent__
- (v@n3) @n3 Panda Industries pays 40 landlords, // and __@n3b* all 40 are on the schedule__
```

First, is anything missing? [s3] You count the signed contracts, and compare them with [s3b] the tool's own log. A log is the tool's list of what it read, and what it couldn't. [s1] There are 40 on file, and the tool [ti1] read [s1b] 38 of them. [s2] So it skipped [s2b] 2. [why] An {AI|A I} tool can [ti2] skip a contract, and the schedule still looks finished. [w1] One of these was [w1b] a bad scan, [w2] and one had [w2b] changes written on it by hand. [w3] Here, somebody noticed, and typed them in, so [w3b] all 40 are there. [nev] But what about a lease that was [ti3] never on file? [n1] The tool [n1b] can't tell you about that one. [n2] But if there's a cafe, somebody [n2b] pays the rent. [n3] So you look at who Panda pays every month. You find 40 landlords, and [n3b] all 40 are on the schedule. So it's complete.

## Is anything wrong? (acc)

```screen
# It can look right, and __@ti1=yellow be wrong__
[left 40]
list plain
- @m1 __@m1b Misread__ a number
- @m2 __@m2b=yellow Make up__ a term: // a __@m2c=yellow* hallucination__
[right]
svg h=330
<many name="file-text" count="40" across="8" x="60" y="10" size="44" step="62" green="3 8 12 14 19 23 26 30 35 38" data-at="smp" />
[full]
text @smp So you __@smp2* pick a sample__, and go back to the signed leases
--- @doc
# Store 14, __@ti2 line by line__
[left 45]
doc Signed lease ;; Store 14
- @r1 Rent | $100,000 a year
- @t1 First term | 5 years
- @k1 Option to renew | 5 years
[right]
doc The schedule ;; Store 14
- (hl@r2b) @r2 Rent | $100,000 a year
- (hl@t2b) @t2 First term | 5 years
- (hl@k2b) @k2 Option to renew | 5 years
[full]
text @ten 10 leases checked, and __@ten2* all 10 agree__
```

Next, is it accurate? An {AI|A I} tool's work can look right, and [ti1] be wrong. [m1] It can [m1b] misread a number. [m2] It can even [m2b] make up a term that isn't in the contract at all. People call that a [m2c] hallucination. [smp] So you [smp2] pick a sample, and go back to the signed leases. [doc] Here's store 14. You go [ti2] line by line, through the terms that drive the liability. [r1] The rent is $100,000 a year, [r2] and [r2b] it agrees. [t1] The first term is 5 years, [t2] and [t2b] that agrees. [k1] And Panda can renew for 5 more years. [k2] [k2b] That agrees, too. [ten] You check 10 leases, and [ten2] all 10 are right. A lot of people would stop here.

## Is it really what the tool made? (auth)

```screen
# How did the schedule __@ti1 get to you__?
svg h=320
<trail y="180" stops="t1 230, t2 790, t3 1350" />
<g data-at="t1"><icon name="bot" x="230" y="92" size="54" /><text x="230" y="248" text-anchor="middle" font-weight="500">The AI tool</text></g>
<text x="230" y="298" text-anchor="middle" data-at="t1w" hl="t1w">Its own log</text>
<g data-at="t2"><icon name="user" x="790" y="92" size="54" /><text x="790" y="248" text-anchor="middle" font-weight="500">The controller</text></g>
<text x="790" y="298" text-anchor="middle" data-at="t2w" hl="t2w">An Excel file</text>
<g data-at="t3"><icon name="file-text" x="1350" y="92" size="54" /><text x="1350" y="248" text-anchor="middle" font-weight="500">You</text></g>
<text x="1350" y="298" text-anchor="middle" data-at="t3w" hl="t3w">Your copy</text>
text @t4 So ask for __@t4b* the tool's own log__, and compare
--- @log
# How many years of rent __@ti2 did each one count__?
table | The tool's log | The schedule
- @l1 Store 7 | 10 years | @x1 __@x1b=yellow 5 years__
- @l2 Store 14 | 10 years | @x2 __@x2b=yellow 5 years__
- @l3 Store 22 | 5 years | @x3 5 years
- @l4 Store 31 | 10 years | @x4 __@x4b=yellow 5 years__
--- @dif
# Somebody changed it __@ti3 after the tool was done__
svg h=270
<many name="file-text" count="40" across="20" x="0" y="14" size="54" step="78" green="7 9 11 14 18 21 25 28 31 33 36 39" data-at="dif2" />
<text x="0" y="238" data-at="dif2" hl="dif3*">12 of the 40 leases were changed</text>
list plain
- @d1 The file's history shows who did it: // __@d1b=yellow* the chief financial officer (CFO)__
- @d2 Your sample missed it: // it checked the terms, __@d2b not the years counted__
```

Third, is this [ti1] really what the tool made? Think about how it got to you. [t1] The tool wrote [t1w] its own log. [t2] The controller put that in [t2w] an Excel file. [t3] And you got [t3w] a copy of it. Anybody could have changed it on the way. [t4] So ask for [t4b] the tool's own log, and compare. [log] The tool counted the first term, and the option to renew, because Panda has always renewed. [l1] So for store 7, how many years [ti2] did it count? 10. [x1] But the schedule says [x1b] 5. [l2] Store 14, 10 years, [x2] and now [x2b] 5. The schedule still lists its option to renew, but it doesn't count it anymore. [l3] [x3] Store 22 is the same. [l4] And store 31 [x4] went from 10 [x4b] to 5. [dif] In all, [dif2] [dif3] 12 of the 40 leases were changed [ti3] after the tool was done. [d1] And the Excel file's history shows who changed them: [d1b] the {CFO|C F O}. [d2] So why did your sample look fine? Because you checked the terms of each lease, and those were right. [d2b] The years that went into the liability were not.

## Which way do the changes go? (bias)

```screen
# One change __@ti1 can be right__
[left 38]
image lastday 1:1 w=480
[right]
list plain
- @y1 If Panda Industries __@y1b is leaving__ store 7, // then 5 years is right
- @y2 So look at __@y2b all 12 together__
- @y3 Every one __@y3b=yellow* leaves out the option to renew__
--- @lia
# What do the 12 changes do __@ti2 to the liability__?
svg h=570
<column x="60" y="173" width="300" height="267" class="gray" data-at="sc" />
<text x="210" y="498" text-anchor="middle" data-at="sc">The schedule</text><text x="210" y="546" text-anchor="middle" font-weight="500" data-at="sc" hl="sc2">$9.0 million</text>
<g data-at="op"><column x="540" y="173" width="300" height="267" class="gray" /><bar x="540" y="60" width="300" height="113" class="hatch" />
<text x="690" y="498" text-anchor="middle">Options put back</text></g><text x="690" y="546" text-anchor="middle" font-weight="500" data-at="op" hl="op2=yellow">$12.8 million</text>
<path d="M20 143H960" stroke="var(--text)" stroke-width="4" stroke-linecap="round" data-at="lim" data-fx="left" data-hide="1" />
<text x="1000" y="137" data-at="lim">The bank's limit</text><text x="1000" y="187" font-weight="500" data-at="lim" hl="lim2=yellow*">$10 million</text>
<text class="sm" x="1000" y="290" data-at="op1">12 leases, and 5 more years</text><text class="sm" x="1000" y="340" data-at="op3">$100,000 a year each, at 6%</text><text class="sm" x="1000" y="390" data-at="op4" hl="op4b">Worth $3.8 million today</text>
--- @mot
# The CFO had __@ti3 a way, and a reason__
[left 38]
image crossed-out 1:1 w=490
[right]
note @z1 __@z1b Opportunity__ ;; @z1c The CFO can change the schedule
note @z2 __@z2b Incentive__ ;; @z2c The real amount is over // the bank's limit
text @z3 That __@z3b=yellow does not prove__ // that anybody did anything wrong
text @z4 But you __@z4b* can't rely on it__ yet
--- @nxt
# So what do you __@ti4 do now__?
list numbers
- @a1 Take the 12 leases __@a1b one at a time__
- @a2 Ask what shows that Panda Industries __@a2b is leaving__
- @a3 No proof? __@a3b* Ask for a correction__
```

So the last question is about bias. [y1] A change like this [ti1] can be right. If Panda really [y1b] is leaving store 7, then it's 5 years. [y2] So don't look at one change. Look at [y2b] all 12, and ask which way they go. [y3] Every one of them [y3b] leaves out the option to renew. [lia] So what does that do [ti2] to the liability? [sc] On the schedule, it's [sc2] $9 million. [op] Put the options back, [op1] and that's 5 more years of rent for 12 leases, [op3] at $100,000 a year each. [op4] At 6%, all of that is worth about [op4b] $3.8 million today. So the liability is really about [op2] $12.8 million. [lim] And Panda's bank says that it can't go over [lim2] $10 million. [mot] So the {CFO|C F O} had [ti3] a way to change it, and a reason. When you ask about bias, look for both. [z1] The [z1b] opportunity is the way: [z1c] the {CFO|C F O} can open the file, and change it. [z2] The [z2b] incentive is the reason: [z2c] the real amount is over the bank's limit. [z3] That [z3b] doesn't prove that anybody did anything wrong. [z4] But you [z4b] can't rely on this schedule the way it is. [nxt] So what do you [ti4] do now? [a1] You take those 12 leases [a1b] one at a time. [a2] You ask what shows that Panda [a2b] is leaving, like a letter to the landlord. [a3] And if nothing does, [a3b] you ask Panda to put the option back.

## Can you trust the tool? (tool)

```screen
# Who looks after __@ti1 the tool__?
[left 38]
image ai-black-box 1:1 w=470
[right]
list numbers
- @b1 Who can change __@b1b its prompts and settings__?
- @b2 Was it tested after __@b2b the model changed__?
- @b3 Does anybody __@b3b* check what it makes__?
text @b4 The first two are // __@b4b* IT general controls__
--- @wk
# Weak controls mean __@ti2 more work for you__
table What you find | What you do
- @g1 __@g1b Good controls__ | @g1c Test some of its work
- @g2 __@g2b=yellow Weak controls__ | @g2d __@g2c Test a lot more__
- @g3 __@g3b=yellow Nobody can explain it__ | @g3d Use __@g3c* the signed leases__
--- @own
# Does this go for __@ti3 your own firm's AI__, too?
[left 38]
image team 4:3 w=560
[right]
big @y1 Yes, __@y1b* the same rules__
text @y2 Your firm may have approved it. // You still __@y2b check it against the leases__.
```

There's one more thing to ask about, and that's [ti1] the tool itself. [b1] Who can change [b1b] its prompts and its settings? [b2] Did the company test it again after [b2b] the model changed? [b3] And does anybody [b3b] check what it makes, before it goes in the ledger? [b4] The first two are part of the [b4b] {IT|I T} general controls, and they matter for every system that makes a report, not only for {AI|A I}. [wk] So what you find decides [ti2] how much you do. [g1] If those controls [g1b] are good, [g1c] you can test some of the tool's work. [g2] If they're [g2b] weak, [g2d] you test [g2c] a lot more of it. [g3] And if [g3b] nobody can explain how the tool got its answer, [g3d] you leave it alone, and work from [g3c] the signed leases. [own] What if [ti3] your own firm has an {AI|A I} tool, and it reads the leases for you? [y1] Then [y1b] the same rules go for you. [y2] The firm may have approved the tool, but you still [y2b] check it against the leases, like you'd check the work of a new staff member.

## What about information from outside? (out)

```screen
# Outside does not __@ti1=yellow always mean reliable__
buckets h=230
- @b1 ![bank] A rate from the central bank
  - @b2 Independent, and used by everybody
  - @b3 __@b3b* Needs little checking__
- @b4 ![consultant] A study that the company paid for
  - @b5 The company read the draft first
  - @b6 __@b6b=yellow* Needs a lot more checking__
--- @via
# What if it comes __@ti2 through the company__?
[left 38]
image envelope 1:1 w=450
[right]
list plain
- @v1 A bank statement comes from outside, // but __@v1b=yellow the client sends it to you__
- @v2 Ask how the company __@v2b got it, and kept it__
- @v3 Test the controls over it, // or __@v3b* compare it with the bank's copy__
small @v2 For public companies, under PCAOB standards
```

You ask the same questions about information from outside, because outside doesn't [ti1] always mean reliable. [b1] A rate from the central bank [b2] is independent, and everybody uses it. [b3] So it [b3b] needs little checking. [b4] But what about a study that the company paid for? [b5] If its managers read the draft before it was finished, they could have changed it. [b6] So that one needs [b6b] a lot more checking. [via] And some things come from outside, but [ti2] through the company, [v1] like a bank statement that [v1b] the client sends you. [v2] For public companies, the PCAOB says to understand how the company [v2b] got it, and what it did with it. [v3] Then you test the controls over it, or you test if it was changed. For example, you [v3b] get the same statement from the bank, and compare.

## What can a filter hide? (query)

```screen
# You ask for __@ti1 what customers owe__
code Panda Industries, December 31, Year 2
- @i1 SELECT customer, balance
- @i2 FROM   receivables
- @i3 (hl@i3b) WHERE  invoice_date > 'Jan 1, Year 2'
- @i4 (hl@i4b) > AND  status = 'Active'
text @f0 A query has __@f0b a filter__, and somebody wrote it
--- @hid
# What did it __@ti2=yellow leave out__?
table The filter | What is missing
- @h1 After January 1, Year 2 | @h1b __@h1c=yellow Old bills__ that nobody has paid
- @h2 Active customers only | @h2b Customers __@h2c=yellow in a dispute__
text @h3 Read the filter, __@h4 test its edges__, and __@h3b* run it yourself__
--- @xl
# The total was __@ti3=yellow typed in__
[left 52]
doc Bonus spreadsheet ;; Panda Industries
- @e1 Managers | $500,000
- @e2 Baristas | $260,000
- @e3 Office staff | $150,000
- (hl@e4b) @e4 Total | $840,000
[right]
text @e5 The lines add up to __@e5b $910,000__
text @e6 It agrees with the ledger, // and is __@e6b=yellow $70,000 too low__
big @e7 So __@e7b* add it up yourself__
```

A lot of reports don't come from an {AI|A I} tool. They come from a query. [f0] A query has [f0b] a filter, and somebody wrote it. Panda also sells coffee to offices, on credit, so you ask for [ti1] what those customers owe. [i1] The query takes each customer and balance, [i2] from the receivables. [i3] It takes invoices [i3b] after January 1, [i4] and [i4b] active customers. So [hid] what did it [ti2] leave out? [h1] By date, it left out [h1b] [h1c] old bills that nobody has paid. [h2] And by status, it left out customers [h2b] [h2c] in a dispute. Those are the ones that may never pay, and they're gone. [h3] So read the filter, and [h4] test what happens at its edges. This one starts after January 1, so a bill from January 1 is gone, too. Then [h3b] run it yourself. [xl] And a spreadsheet can hide a mistake, too. [e1] [e2] [e3] Here are three lines of bonuses, [e4] and a total of [e4b] $840,000. [e5] But they add up to [e5b] $910,000. Somebody [ti3] typed in the total, so it never changed. [e6] It agrees with the ledger, and it's still [e6b] $70,000 too low. [e7] So [e7b] add it up yourself.

## Four questions, and four checks (recap)

```screen
# Each question has its own check
recap
- @r1 :list-checks: Complete? | __@z1* Count it__, and look at another source
- @r2 :target: Accurate? | Go back to __@z2* the signed papers__
- @r3 :fingerprint-pattern: Authentic? | Compare it with __@z3* the system's own copy__
- @r4 :scale: Biased? | See __@z4* which way the changes go__
- @r5 :globe: From outside? | Who made it, and __@z5* who touched it__?
- @r6 :filter: From a query? | __@z6 Read the filter__
```

So let's put it together. [r1] For completeness, [z1] count it, and look at another source, like the rent payments. [r2] For accuracy, go back to [z2] the signed papers. [r3] For authenticity, compare it with [z3] the system's own copy. [r4] For bias, see [z4] which way the changes go. [r5] If it comes from outside, ask who made it, and [z5] who touched it on the way. [r6] And if it comes from a query, [z6] read the filter.

## Where to go next (outro)

[links] So when a report looks perfect, find out where it came from before you use it. [next] In the next video, we'll ask a client for its payroll data, and clean it up before we test it. [date] Ready when you are.
